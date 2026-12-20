import { Octokit } from "@octokit/rest";
import { z } from "zod";

import type { ApiFailureReason } from "../../lib/api/api-error.ts";
import { downloadCountsCache } from "./constants.ts";
import {
  describeGitHubFailure,
  githubFailureReason,
  githubRateLimit,
  githubRetryDelay,
} from "./github-retry.server.ts";
import {
  type Release,
  type ReleaseAsset,
  type ReleaseHistory,
  assetDownloadUrlSchema,
  dateStringSchema,
  nonnegativeIntegerSchema,
  releaseHistorySchema,
} from "./types.ts";

const cacheDuration = downloadCountsCache.freshSeconds * 1000;
const repository = { owner: "SincerelyFaust", repo: "aftertone" } as const;

const githubAssetSchema = z.object({
  id: nonnegativeIntegerSchema,
  name: z.string(),
  size: nonnegativeIntegerSchema,
  download_count: nonnegativeIntegerSchema,
  browser_download_url: assetDownloadUrlSchema,
  state: z.string(),
  digest: z.string().nullish(),
});
const githubReleaseSchema = z.object({
  id: nonnegativeIntegerSchema,
  tag_name: z.string(),
  name: z.string().nullable(),
  body: z.string().nullable(),
  published_at: dateStringSchema.nullable(),
  draft: z.boolean(),
  prerelease: z.boolean(),
  assets: z.array(githubAssetSchema),
});
const releaseListSchema = z.array(githubReleaseSchema);
type GitHubAsset = z.infer<typeof githubAssetSchema>;
type GitHubRelease = z.infer<typeof githubReleaseSchema>;
type ReleaseSnapshot = Omit<ReleaseHistory, "stale">;

let cachedHistory: ReleaseSnapshot | undefined;
let refreshAfter = 0;
let consecutiveFailures = 0;
let unavailableReason: ApiFailureReason = "service-unavailable";

export function releaseUnavailableReason(): ApiFailureReason {
  return unavailableReason;
}

export function releaseRetryAfterSeconds(): number {
  return Math.max(downloadCountsCache.retrySeconds, Math.ceil((refreshAfter - Date.now()) / 1000));
}

function toReleaseAsset(asset: GitHubAsset): ReleaseAsset {
  return {
    id: asset.id,
    name: asset.name,
    size: asset.size,
    downloadCount: asset.download_count,
    downloadUrl: asset.browser_download_url,
    digest: asset.digest ?? null,
  };
}

function toRelease(release: GitHubRelease): Release | undefined {
  if (release.draft || !release.published_at) return undefined;
  return {
    id: release.id,
    tag: release.tag_name,
    name: release.name || release.tag_name,
    body: release.body ?? "",
    publishedAt: release.published_at,
    prerelease: release.prerelease,
    assets: release.assets.filter((asset) => asset.state === "uploaded").map(toReleaseAsset),
  };
}

async function fetchReleaseHistory(signal: AbortSignal): Promise<ReleaseSnapshot> {
  const releases = new Map<number, Release>();
  const token = process.env.GITHUB_RELEASES_TOKEN?.trim() || undefined;
  let rateLimit: ReturnType<typeof githubRateLimit> | undefined;
  const octokit = new Octokit({
    auth: token,
    userAgent: "aftertone-web",
    request: {
      fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
        const response = await fetch(input, { ...init, cache: "no-store", signal });
        rateLimit = githubRateLimit(response.headers);
        return response;
      },
    },
  });
  const options = { ...repository, headers: { "X-GitHub-Api-Version": "2022-11-28" } };
  for await (const response of octokit.paginate.iterator(octokit.rest.repos.listReleases, {
    ...options,
    per_page: 100,
  })) {
    for (const result of releaseListSchema.parse(response.data)) {
      const release = toRelease(result);
      if (release) releases.set(release.id, release);
    }
  }

  // GitHub can explicitly designate the latest stable release independently of the list order.
  let latestReleaseId: number | null = null;
  if ([...releases.values()].some((release) => !release.prerelease)) {
    try {
      const response = await octokit.rest.repos.getLatestRelease(options);
      const latest = toRelease(githubReleaseSchema.parse(response.data));
      if (latest && !latest.prerelease) {
        latestReleaseId = latest.id;
        releases.set(latest.id, latest);
      }
    } catch (error) {
      if (!(error instanceof Error && "status" in error && error.status === 404)) throw error;
    }
  }

  let android = 0;
  let ios = 0;
  for (const release of releases.values()) {
    for (const asset of release.assets) {
      const name = asset.name.toLowerCase();
      if (name.endsWith(".apk")) android += asset.downloadCount;
      if (name.endsWith(".ipa")) ios += asset.downloadCount;
    }
  }

  const history: ReleaseSnapshot = {
    releases: [...releases.values()].sort(
      (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
    ),
    latestReleaseId,
    counts: { android, ios, updatedAt: new Date().toISOString() },
  };
  releaseHistorySchema.parse({ ...history, stale: false });
  // eslint-disable-next-line no-console -- server-side operational diagnostics
  console.info("GitHub release refresh succeeded", {
    tokenConfigured: Boolean(token),
    ...rateLimit,
  });
  return history;
}

// Only resolved data is shared between Worker requests, never in-flight I/O.
export async function getReleaseHistory(): Promise<ReleaseHistory> {
  if (Date.now() < refreshAfter) {
    if (!cachedHistory) throw new Error("GitHub releases temporarily unavailable");
    return {
      ...cachedHistory,
      stale: Date.now() - Date.parse(cachedHistory.counts.updatedAt) >= cacheDuration,
    };
  }

  const previousHistory = cachedHistory;
  const previousRefreshAfter = refreshAfter;
  const signal = AbortSignal.timeout(8000);
  try {
    const history = await fetchReleaseHistory(signal);
    cachedHistory = history;
    consecutiveFailures = 0;
    unavailableReason = "service-unavailable";
    refreshAfter = Date.now() + cacheDuration;
    return { ...history, stale: false };
  } catch (error) {
    // A concurrent request may have successfully refreshed the snapshot while
    // this request was waiting. Do not mark that newer snapshot as stale.
    if (cachedHistory && cachedHistory !== previousHistory) {
      return { ...cachedHistory, stale: false };
    }
    // Octokit can wrap a timed-out fetch in a generic request error.
    const failure = describeGitHubFailure(signal.aborted ? signal.reason : error);
    // Concurrent failures from the same refresh window count as one attempt.
    const firstFailureInWindow = refreshAfter === previousRefreshAfter;
    if (firstFailureInWindow) consecutiveFailures += 1;
    const delay = githubRetryDelay(failure, consecutiveFailures);
    refreshAfter = Math.max(refreshAfter, Date.now() + delay);
    // Keep an explicit rate limit from being obscured by a concurrent failure.
    if (firstFailureInWindow || unavailableReason !== "rate-limited") {
      unavailableReason = githubFailureReason(failure);
    }
    // Log only diagnostic metadata, never the error object or request headers.
    // eslint-disable-next-line no-console -- server-side operational diagnostics
    console.warn("GitHub release refresh failed", {
      tokenConfigured: Boolean(process.env.GITHUB_RELEASES_TOKEN?.trim()),
      ...failure,
      retrySeconds: releaseRetryAfterSeconds(),
    });
    if (cachedHistory) return { ...cachedHistory, stale: true };
    throw error;
  }
}

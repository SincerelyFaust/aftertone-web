import { ApiError } from "../../lib/api/api-error.ts";
import { fetchJson } from "../../lib/api/client.ts";
import { downloadCountsCache } from "./constants.ts";
import {
  type Release,
  type ReleaseAsset,
  type ReleaseHistory,
  isAssetDownloadUrl,
  isDateString,
  isNonnegativeInteger,
  isRecord,
  isReleaseHistory,
} from "./types.ts";

const releasesUrl = "https://api.github.com/repos/SincerelyFaust/aftertone/releases";
const cacheDuration = downloadCountsCache.freshSeconds * 1000;
const retryDelay = downloadCountsCache.retrySeconds * 1000;

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "aftertone-web",
  "X-GitHub-Api-Version": "2022-11-28",
};

type GitHubAsset = {
  id: number;
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  state: string;
  digest?: string | null;
};

type GitHubRelease = {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubAsset[];
};

type ReleaseSnapshot = Omit<ReleaseHistory, "stale">;

let cachedHistory: ReleaseSnapshot | undefined;
let refreshAfter = 0;

function isGitHubAsset(value: unknown): value is GitHubAsset {
  return (
    isRecord(value) &&
    isNonnegativeInteger(value.id) &&
    typeof value.name === "string" &&
    isNonnegativeInteger(value.size) &&
    isNonnegativeInteger(value.download_count) &&
    isAssetDownloadUrl(value.browser_download_url) &&
    typeof value.state === "string" &&
    (value.digest == null || typeof value.digest === "string")
  );
}

function isGitHubRelease(value: unknown): value is GitHubRelease {
  return (
    isRecord(value) &&
    isNonnegativeInteger(value.id) &&
    typeof value.tag_name === "string" &&
    (value.name === null || typeof value.name === "string") &&
    (value.body === null || typeof value.body === "string") &&
    (value.published_at === null || isDateString(value.published_at)) &&
    typeof value.draft === "boolean" &&
    typeof value.prerelease === "boolean" &&
    Array.isArray(value.assets) &&
    value.assets.every(isGitHubAsset)
  );
}

function isReleaseList(value: unknown): value is GitHubRelease[] {
  return Array.isArray(value) && value.every(isGitHubRelease);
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

async function fetchReleaseHistory(): Promise<ReleaseSnapshot> {
  const releases = new Map<number, Release>();
  const init: RequestInit = { headers, cache: "no-store", signal: AbortSignal.timeout(8000) };

  for (let page = 1; ; page++) {
    const results = await fetchJson(
      `${releasesUrl}?per_page=100&page=${page}`,
      isReleaseList,
      init,
    );
    for (const result of results) {
      const release = toRelease(result);
      if (release) releases.set(release.id, release);
    }
    if (results.length < 100) break;
  }

  // GitHub can explicitly designate the latest stable release independently of the list order.
  let latestReleaseId: number | null = null;
  if ([...releases.values()].some((release) => !release.prerelease)) {
    try {
      const latest = toRelease(await fetchJson(`${releasesUrl}/latest`, isGitHubRelease, init));
      if (latest && !latest.prerelease) {
        latestReleaseId = latest.id;
        releases.set(latest.id, latest);
      }
    } catch (error) {
      if (!(error instanceof ApiError && error.status === 404)) throw error;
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
  if (!isReleaseHistory({ ...history, stale: false })) throw new Error("Invalid release history");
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

  try {
    const history = await fetchReleaseHistory();
    cachedHistory = history;
    refreshAfter = Date.now() + cacheDuration;
    return { ...history, stale: false };
  } catch (error) {
    refreshAfter = Date.now() + retryDelay;
    if (cachedHistory) return { ...cachedHistory, stale: true };
    throw error;
  }
}

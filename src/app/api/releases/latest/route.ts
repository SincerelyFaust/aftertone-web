import { downloadCountsCache } from "@/services/downloads/constants";
import {
  getReleaseHistory,
  releaseRetryAfterSeconds,
  releaseUnavailableReason,
} from "@/services/downloads/github-releases.server";
import {
  type DownloadsError,
  type LatestRelease,
  latestReleaseSchema,
} from "@/services/downloads/types";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  try {
    const history = await getReleaseHistory();
    const latest: LatestRelease = latestReleaseSchema.parse({
      release:
        history.latestReleaseId === null
          ? null
          : history.releases.find((release) => release.id === history.latestReleaseId),
      updatedAt: history.counts.updatedAt,
      stale: history.stale,
    });

    return Response.json(latest, {
      headers: {
        ...(latest.stale ? { "Retry-After": String(releaseRetryAfterSeconds()) } : {}),
        "Cache-Control": latest.stale
          ? `public, max-age=${downloadCountsCache.browserSeconds}, s-maxage=${downloadCountsCache.retrySeconds}`
          : `public, max-age=${downloadCountsCache.browserSeconds}, s-maxage=${downloadCountsCache.freshSeconds}, stale-while-revalidate=${downloadCountsCache.browserSeconds}`,
      },
    });
  } catch {
    return Response.json(
      {
        error: "Latest release is temporarily unavailable",
        reason: releaseUnavailableReason(),
      } satisfies DownloadsError,
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(releaseRetryAfterSeconds()),
        },
      },
    );
  }
}

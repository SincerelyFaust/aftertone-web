import { downloadCountsCache } from "@/services/downloads/constants";
import {
  getReleaseHistory,
  releaseRetryAfterSeconds,
  releaseUnavailableReason,
} from "@/services/downloads/github-releases.server";
import type { DownloadsError } from "@/services/downloads/types";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  try {
    const { counts, stale } = await getReleaseHistory();

    return Response.json(
      { ...counts, stale },
      {
        headers: {
          ...(stale ? { "Retry-After": String(releaseRetryAfterSeconds()) } : {}),
          "Cache-Control": stale
            ? `public, max-age=${downloadCountsCache.browserSeconds}, s-maxage=${downloadCountsCache.retrySeconds}`
            : `public, max-age=${downloadCountsCache.browserSeconds}, s-maxage=${downloadCountsCache.freshSeconds}, stale-while-revalidate=${downloadCountsCache.browserSeconds}`,
        },
      },
    );
  } catch {
    return Response.json(
      {
        error: "Download counts are temporarily unavailable",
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

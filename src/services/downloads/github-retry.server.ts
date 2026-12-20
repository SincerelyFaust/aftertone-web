import type { ApiFailureReason } from "../../lib/api/api-error.ts";
import { downloadCountsCache } from "./constants.ts";

type GitHubRateLimit = Readonly<{
  rateLimit?: number;
  rateRemaining?: number;
  rateReset?: number;
  retryAfter?: number;
}>;

type GitHubFailure = GitHubRateLimit &
  Readonly<{ status?: number; type: string; rateLimited: boolean }>;

function numericHeader(value: unknown): number | undefined {
  if (typeof value !== "string" && typeof value !== "number") return undefined;
  if (typeof value === "string" && !/^\d+$/.test(value.trim())) return undefined;
  const number = Number(value);
  return Number.isSafeInteger(number) && number >= 0 ? number : undefined;
}

function readRateLimit(headers: Record<string, unknown>, now: number): GitHubRateLimit {
  const retryAfter = headers["retry-after"];
  const retrySeconds = numericHeader(retryAfter);
  const retryDate =
    retrySeconds === undefined && typeof retryAfter === "string" ? Date.parse(retryAfter) : NaN;

  return {
    rateLimit: numericHeader(headers["x-ratelimit-limit"]),
    rateRemaining: numericHeader(headers["x-ratelimit-remaining"]),
    rateReset: numericHeader(headers["x-ratelimit-reset"]),
    retryAfter:
      retrySeconds ??
      (Number.isFinite(retryDate) ? Math.max(0, Math.ceil((retryDate - now) / 1000)) : undefined),
  };
}

export function githubRateLimit(headers: Headers): GitHubRateLimit {
  return readRateLimit(Object.fromEntries(headers), Date.now());
}

// Octokit errors may contain request credentials. Retain only diagnostic fields.
export function describeGitHubFailure(error: unknown, now = Date.now()): GitHubFailure {
  const failure = error && typeof error === "object" ? error : {};
  const response = "response" in failure ? failure.response : undefined;
  // REST errors expose response.headers; GraphQL response errors expose headers directly.
  const headers =
    response && typeof response === "object" && "headers" in response
      ? response.headers
      : "headers" in failure
        ? failure.headers
        : undefined;
  const status =
    "status" in failure && typeof failure.status === "number" ? failure.status : undefined;
  const rateLimit = readRateLimit(
    headers instanceof Headers
      ? Object.fromEntries(headers)
      : headers && typeof headers === "object"
        ? Object.fromEntries(Object.entries(headers))
        : {},
    now,
  );
  const rateLimited =
    status === 429 ||
    (status === 403 &&
      (rateLimit.rateRemaining === 0 ||
        rateLimit.retryAfter !== undefined ||
        (error instanceof Error && /rate limit/i.test(error.message))));
  return {
    status,
    type: error instanceof Error ? error.name : "UnknownError",
    rateLimited,
    ...rateLimit,
  };
}

export function githubFailureReason(failure: GitHubFailure): ApiFailureReason {
  if (failure.rateLimited) return "rate-limited";
  if (failure.type === "TimeoutError" || failure.status === 408 || failure.status === 504) {
    return "timeout";
  }
  return "service-unavailable";
}

export function githubRetryDelay(
  failure: GitHubFailure,
  consecutiveFailures: number,
  now = Date.now(),
): number {
  const { retrySeconds, maxRetrySeconds } = downloadCountsCache;
  const exponential = Math.min(
    retrySeconds * 2 ** Math.max(0, consecutiveFailures - 1),
    maxRetrySeconds,
  );
  const resetDelay =
    failure.rateRemaining === 0 && failure.rateReset !== undefined
      ? failure.rateReset * 1000 - now + 1000
      : 0;
  return Math.max(exponential * 1000, (failure.retryAfter ?? 0) * 1000, resetDelay);
}

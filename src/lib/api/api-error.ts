type ApiErrorKind = "http" | "invalid-response";

export type ApiFailureReason = "rate-limited" | "timeout" | "service-unavailable";

type ApiErrorOptions = {
  kind: ApiErrorKind;
  status?: number;
  reason?: ApiFailureReason;
  cause?: unknown;
};

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly reason?: ApiFailureReason;

  constructor(message: string, { kind, status, reason, cause }: ApiErrorOptions) {
    super(message, { cause });
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
    this.reason = reason;
  }
}

/** Accept only known, public failure codes from the API. */
export function readApiFailureReason(body: unknown): ApiFailureReason | undefined {
  if (!body || typeof body !== "object" || !("reason" in body)) return undefined;
  const { reason } = body;
  if (reason === "rate-limited" || reason === "timeout" || reason === "service-unavailable") {
    return reason;
  }
  return undefined;
}

export function apiErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.reason === "rate-limited" || error.status === 429) {
      return "Too many requests. Wait a moment before trying again.";
    }
    if (error.reason === "timeout" || error.status === 408 || error.status === 504) {
      return "The request timed out. Try again in a moment.";
    }
    if (
      error.reason === "service-unavailable" ||
      (error.status !== undefined && error.status >= 500 && error.status < 600)
    ) {
      return "The release service is temporarily unavailable. Try again later.";
    }
    if (error.kind === "invalid-response") {
      return "The server returned an unexpected response. Try again later.";
    }
  }
  if (error instanceof Error) {
    if (error.name === "TimeoutError") {
      return "The request timed out. Try again in a moment.";
    }
    if (error instanceof TypeError || error.name === "NetworkError") {
      return "Could not reach the service. Check your internet connection and try again.";
    }
  }
  return "Could not load content. Try again.";
}

export function shouldRetryApiRequest(failureCount: number, error: Error): boolean {
  if (failureCount >= 1) return false;
  if (error instanceof ApiError) {
    // Do not retry invalid payloads, client errors or our API's 503 backoff.
    return (
      error.kind === "http" &&
      error.reason !== "rate-limited" &&
      [500, 502, 504].includes(error.status ?? 0)
    );
  }
  return (
    error instanceof TypeError || error.name === "NetworkError" || error.name === "TimeoutError"
  );
}

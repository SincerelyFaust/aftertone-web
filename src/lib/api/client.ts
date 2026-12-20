import ky, { HTTPError, SchemaValidationError } from "ky";
import type { z } from "zod";

import { ApiError, readApiFailureReason } from "./api-error.ts";

const api = ky.create({
  headers: { Accept: "application/json" },
  retry: 0, // TanStack Query owns the retry policy.
  timeout: 8000,
});

export async function fetchJson<T>(
  input: string | URL,
  schema: z.ZodType<T>,
  signal?: AbortSignal,
): Promise<T> {
  try {
    return await api(input, { signal }).json(schema);
  } catch (cause) {
    if (signal?.aborted) throw cause;
    if (cause instanceof HTTPError) {
      throw new ApiError(`Request failed (${cause.response.status})`, {
        kind: "http",
        status: cause.response.status,
        reason: readApiFailureReason(cause.data),
        cause,
      });
    }
    if (cause instanceof SchemaValidationError || cause instanceof SyntaxError) {
      throw new ApiError("Invalid API response", { kind: "invalid-response", cause });
    }
    throw cause;
  }
}

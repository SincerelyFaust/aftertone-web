import { ApiError } from "./api-error.ts";

type ResponseGuard<T> = (value: unknown) => value is T;

// A generic return type alone cannot validate a response at runtime.
export async function fetchJson<T>(
  input: string | URL,
  validate: ResponseGuard<T>,
  init?: RequestInit,
): Promise<T> {
  const headers = new Headers(init?.headers);
  if (!headers.has("Accept")) headers.set("Accept", "application/json");

  const response = await fetch(input, { ...init, headers });
  if (!response.ok) {
    throw new ApiError(`Request failed (${response.status})`, {
      kind: "http",
      status: response.status,
    });
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch (cause) {
    // Preserve cancellation rather than misclassifying it as invalid JSON.
    if (init?.signal?.aborted) throw cause;
    throw new ApiError("Invalid JSON response", { kind: "invalid-response", cause });
  }

  if (!validate(data)) {
    throw new ApiError("Unexpected response structure", { kind: "invalid-response" });
  }

  return data;
}

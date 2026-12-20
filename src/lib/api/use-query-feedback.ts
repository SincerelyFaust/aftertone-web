"use client";

import { useState } from "react";

import type { UseQueryResult } from "@tanstack/react-query";

/** Keep the last error visible while a request with no cached data is retried. */
export function useQueryFeedback<T>(query: UseQueryResult<T>) {
  const { data, error, status, isFetching, refetch } = query;
  const [lastError, setLastError] = useState(error);

  // TanStack Query clears error and returns to pending when fetching without data.
  if (status !== "pending" && error !== lastError) setLastError(error);
  const visibleError = error ?? (status === "pending" ? lastError : null);

  return {
    data,
    error: visibleError,
    loading: data === undefined && status === "pending" && visibleError === null,
    isFetching,
    refetch,
  };
}

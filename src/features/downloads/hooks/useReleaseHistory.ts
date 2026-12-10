"use client";

import { queryOptions, useQuery } from "@tanstack/react-query";

import { fetchReleaseHistory } from "@/services/downloads/client";
import { type DownloadsQueryKey, downloadCountsCache } from "@/services/downloads/constants";

export function useReleaseHistory() {
  return useQuery(
    queryOptions({
      queryKey: ["downloads", "releases"] as const satisfies DownloadsQueryKey,
      queryFn: ({ signal }) => fetchReleaseHistory(signal),
      staleTime: downloadCountsCache.browserSeconds * 1000,
    }),
  );
}

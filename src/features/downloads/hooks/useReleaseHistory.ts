"use client";

import { queryOptions, useQuery } from "@tanstack/react-query";

import { useQueryFeedback } from "@/lib/api/use-query-feedback";

import { fetchReleaseHistory } from "@/services/downloads/client";
import { type DownloadsQueryKey, downloadCountsCache } from "@/services/downloads/constants";

export function useReleaseHistory() {
  const query = useQuery(
    queryOptions({
      queryKey: ["downloads", "releases"] as const satisfies DownloadsQueryKey,
      queryFn: ({ signal }) => fetchReleaseHistory(signal),
      staleTime: downloadCountsCache.browserSeconds * 1000,
    }),
  );
  return useQueryFeedback(query);
}

"use client";

import { queryOptions, useQuery } from "@tanstack/react-query";

import { fetchDownloadCounts } from "@/services/downloads/client";
import { type DownloadsQueryKey, downloadCountsCache } from "@/services/downloads/constants";

function downloadCountsQueryOptions() {
  return queryOptions({
    queryKey: ["downloads", "counts"] as const satisfies DownloadsQueryKey,
    queryFn: ({ signal }) => fetchDownloadCounts(signal),
    staleTime: downloadCountsCache.browserSeconds * 1000,
  });
}

export function useDownloadCounts() {
  return useQuery(downloadCountsQueryOptions());
}

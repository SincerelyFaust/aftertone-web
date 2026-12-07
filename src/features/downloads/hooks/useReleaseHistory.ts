"use client";

import { queryOptions, useQuery } from "@tanstack/react-query";

import { fetchReleaseHistory } from "@/services/downloads/client";
import { downloadCountsCache } from "@/services/downloads/constants";

export function useReleaseHistory() {
  return useQuery(
    queryOptions({
      queryKey: ["downloads", "releases"] as const,
      queryFn: ({ signal }) => fetchReleaseHistory(signal),
      staleTime: downloadCountsCache.browserSeconds * 1000,
    }),
  );
}

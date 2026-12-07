"use client";

import { Skeleton, SkeletonBlock } from "@/components/ui/skeleton";

import { useReleaseHistory } from "@/features/downloads/hooks/useReleaseHistory";

const numberFormat = new Intl.NumberFormat("en-US");

export function ReleaseSummary() {
  const { data, isPending } = useReleaseHistory();

  if (isPending) {
    return (
      <Skeleton className="mt-5 w-64 max-w-full" label="Loading download statistics">
        <SkeletonBlock className="h-5" />
      </Skeleton>
    );
  }

  if (!data) return null;

  const downloads = data.counts.android + data.counts.ios;
  const releases = data.releases.length;

  return (
    <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-muted-foreground">
      <span>
        <strong className="font-semibold text-primary tabular-nums">
          {numberFormat.format(downloads)}
        </strong>{" "}
        total app {downloads === 1 ? "download" : "downloads"}
      </span>
      <span aria-hidden="true">·</span>
      <span>
        <strong className="font-semibold text-primary tabular-nums">
          {numberFormat.format(releases)}
        </strong>{" "}
        {releases === 1 ? "release" : "releases"}
      </span>
    </p>
  );
}

"use client";

import { Skeleton, SkeletonBlock } from "@/components/ui/skeleton";

import { useReleaseHistory } from "@/features/downloads/hooks/useReleaseHistory";

const numberFormat = new Intl.NumberFormat("en-US");

export function ReleaseSummary() {
  const { data, isPending } = useReleaseHistory();

  if (!data && !isPending) return null;

  const downloads = data ? data.counts.android + data.counts.ios : undefined;
  const releases = data?.releases.length;

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
      <div className="flex items-center gap-1">
        {downloads === undefined ? (
          <Skeleton label="Loading total app downloads" className="w-6">
            <SkeletonBlock />
          </Skeleton>
        ) : (
          <strong className="font-semibold text-primary tabular-nums">
            {numberFormat.format(downloads)}
          </strong>
        )}
        <span>total app {downloads === 1 ? "download" : "downloads"}</span>
      </div>
      <span aria-hidden="true">·</span>
      <div className="flex items-center gap-1">
        {releases === undefined ? (
          <Skeleton label="Loading release count" className="w-5">
            <SkeletonBlock />
          </Skeleton>
        ) : (
          <strong className="font-semibold text-primary tabular-nums">
            {numberFormat.format(releases)}
          </strong>
        )}
        <span>{releases === 1 ? "release" : "releases"}</span>
      </div>
    </div>
  );
}

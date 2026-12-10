"use client";

import { ActivityIndicator } from "@/components/ui/activity-indicator";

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
          <ActivityIndicator className="size-4" label="Loading total app downloads" />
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
          <ActivityIndicator className="size-4" label="Loading release count" />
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

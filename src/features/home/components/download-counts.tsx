"use client";

import { ActivityIndicator } from "@/components/ui/activity-indicator";

import { useDownloadCounts } from "@/features/home/hooks/useDownloadCounts";

import type { DownloadPlatformId } from "@/services/downloads/types";

const numberFormat = new Intl.NumberFormat("en-US");

export function DownloadCountsSummary() {
  const { data: counts, isPending, isError } = useDownloadCounts();
  const total = counts ? numberFormat.format(counts.android + counts.ios) : "—";
  const countLabel = isError
    ? counts
      ? "Showing last available counts"
      : "Counts temporarily unavailable"
    : "Across all versions";
  const updatedLabel = counts
    ? `Last updated ${new Date(counts.updatedAt).toLocaleString()}`
    : undefined;

  return (
    <div className="mt-8.5 flex flex-col items-start" aria-live="polite" aria-busy={isPending}>
      {isPending ? (
        <div className="flex h-[clamp(50px,6vw,80px)] items-center">
          <ActivityIndicator className="size-12" label="Loading total downloads" />
        </div>
      ) : (
        <span
          className="max-w-full text-[clamp(50px,6vw,80px)] leading-none font-[680] tracking-[-0.065em] wrap-anywhere text-primary tabular-nums"
          title={updatedLabel}
        >
          {total}
        </span>
      )}
      <span className="mt-2.25 text-lg/normal font-semibold">Total downloads</span>
      <p className="mt-1.75 text-xs/normal text-muted-foreground">{countLabel}</p>
    </div>
  );
}

type PlatformDownloadCountProps = {
  platform: DownloadPlatformId;
};

export function PlatformDownloadCount({ platform }: PlatformDownloadCountProps) {
  const { data: counts, isPending } = useDownloadCounts();

  const count = counts?.[platform];

  return (
    <span className="mt-2.75 inline-flex items-center gap-1 text-xs/normal font-semibold text-primary tabular-nums">
      {isPending ? (
        <ActivityIndicator className="size-4" label={`Loading ${platform} download count`} />
      ) : (
        <span>{count === undefined ? "—" : numberFormat.format(count)}</span>
      )}
      {count === 1 ? "download" : "downloads"}
    </span>
  );
}

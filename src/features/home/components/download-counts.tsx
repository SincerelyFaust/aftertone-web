"use client";

import { CountUp } from "@/components/ui/count-up";

import { useDownloadCounts } from "@/features/home/hooks/useDownloadCounts";

import type { DownloadPlatformId } from "@/services/downloads/types";

export function DownloadCountsSummary() {
  const { data: counts, isPending, isError } = useDownloadCounts();
  const total = counts ? counts.android + counts.ios : isPending ? undefined : null;
  const countLabel = isPending
    ? "Loading counts…"
    : isError
      ? counts
        ? "Showing last available counts"
        : "Counts temporarily unavailable"
      : "Across all versions";
  const updatedLabel = counts
    ? `Last updated ${new Date(counts.updatedAt).toLocaleString()}`
    : undefined;

  return (
    <div className="mt-8.5 flex flex-col items-start" aria-live="polite" aria-busy={isPending}>
      <span
        className="max-w-full text-[clamp(50px,6vw,80px)] leading-none font-[680] tracking-[-0.065em] wrap-anywhere text-primary tabular-nums"
        title={updatedLabel}
      >
        <CountUp to={total} />
      </span>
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

  const count = counts ? counts[platform] : isPending ? undefined : null;

  return (
    <span
      aria-busy={isPending}
      className="mt-2.75 flex items-center gap-1 text-xs/normal font-semibold text-primary tabular-nums"
    >
      <CountUp to={count} />
      {count === 1 ? "download" : "downloads"}
    </span>
  );
}

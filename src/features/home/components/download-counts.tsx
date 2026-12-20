"use client";

import { CountUp } from "@/components/ui/count-up";
import { StatusMessage } from "@/components/ui/status-message";

import { useDownloadCounts } from "@/features/home/hooks/useDownloadCounts";

import { apiErrorMessage } from "@/lib/api/api-error";

import type { DownloadPlatformId } from "@/services/downloads/types";

export function DownloadCountsSummary() {
  const { data: counts, loading, error, isFetching, refetch } = useDownloadCounts();
  const total = counts ? counts.android + counts.ios : loading ? undefined : null;
  const updatedLabel = counts
    ? `Last updated ${new Date(counts.updatedAt).toLocaleString()}`
    : undefined;

  return (
    <div className="mt-8.5 flex flex-col items-start">
      <span
        className="max-w-full text-[clamp(50px,6vw,80px)] leading-none font-[680] tracking-[-0.065em] wrap-anywhere text-primary tabular-nums"
        title={updatedLabel}
        aria-live="polite"
        aria-busy={loading}
      >
        <CountUp to={total} />
      </span>
      <span className="mt-2.25 text-lg/normal font-semibold">Total downloads</span>
      <p className="mt-1.75 text-xs/normal text-muted-foreground">Across all versions</p>
      {(error || counts?.stale) && (
        <StatusMessage
          className="mt-3"
          title={counts ? "Showing last available counts" : "Counts unavailable"}
          description={error ? apiErrorMessage(error) : undefined}
          compact
          retrying={isFetching}
          onRetry={refetch}
          retryLabel={counts ? "Refresh" : "Try again"}
        />
      )}
    </div>
  );
}

type PlatformDownloadCountProps = {
  platform: DownloadPlatformId;
};

export function PlatformDownloadCount({ platform }: PlatformDownloadCountProps) {
  const { data: counts, loading } = useDownloadCounts();

  const count = counts ? counts[platform] : loading ? undefined : null;

  return (
    <span
      aria-busy={loading}
      className="mt-2.75 flex items-center gap-1 text-xs/normal font-semibold text-primary tabular-nums"
    >
      <CountUp to={count} />
      {count === 1 ? "download" : "downloads"}
    </span>
  );
}

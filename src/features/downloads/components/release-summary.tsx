"use client";

import { CountUp } from "@/components/ui/count-up";

import { useReleaseHistory } from "@/features/downloads/hooks/useReleaseHistory";

export function ReleaseSummary() {
  const { data, isPending, isFetching } = useReleaseHistory();
  const loading = !data && (isPending || isFetching);

  const downloads = data ? data.counts.android + data.counts.ios : loading ? undefined : null;
  const releases = data ? data.releases.length : loading ? undefined : null;

  return (
    <div
      aria-busy={loading}
      className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground"
    >
      <div className="flex items-center gap-1">
        <strong className="font-semibold text-primary tabular-nums">
          <CountUp to={downloads} />
        </strong>
        <span>total app {downloads === 1 ? "download" : "downloads"}</span>
      </div>
      <span aria-hidden="true">·</span>
      <div className="flex items-center gap-1">
        <strong className="font-semibold text-primary tabular-nums">
          <CountUp to={releases} />
        </strong>
        <span>{releases === 1 ? "release" : "releases"}</span>
      </div>
    </div>
  );
}

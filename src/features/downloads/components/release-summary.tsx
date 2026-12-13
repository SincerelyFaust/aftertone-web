"use client";

import { CountUp } from "@/components/ui/count-up";

import { useReleaseHistory } from "@/features/downloads/hooks/useReleaseHistory";

export function ReleaseSummary() {
  const { data, isPending } = useReleaseHistory();

  if (!data && !isPending) return null;

  const downloads = data ? data.counts.android + data.counts.ios : undefined;
  const releases = data?.releases.length;

  return (
    <div
      aria-busy={isPending}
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

"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { Release } from "@/services/downloads/types";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

type ReleaseVersionsProps = {
  releases: readonly Release[];
  latestReleaseId: number | null;
};

export function ReleaseVersions({ releases, latestReleaseId }: ReleaseVersionsProps) {
  const navigationRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<number | null>(null);
  const currentId = releases.some((release) => release.id === activeId)
    ? activeId
    : releases[0]?.id;

  useEffect(() => {
    let frame: number | undefined;

    function updateActiveRelease() {
      frame = undefined;
      const navigation = navigationRef.current;
      if (!navigation) return;

      const desktop = window.matchMedia("(min-width: 64rem)").matches;
      const offset = desktop ? 40 : Math.max(136, navigation.offsetHeight + 20);
      let current = releases[0]?.id ?? null;

      for (const release of releases) {
        const article = document.getElementById(`release-${release.id}`);
        if (article && article.getBoundingClientRect().top <= offset) {
          current = release.id;
        }
      }

      // The final release may be too short to reach the scroll offset before the footer.
      const last = releases.at(-1);
      if (
        last &&
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      ) {
        current = last.id;
      }

      setActiveId(current);
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = window.requestAnimationFrame(updateActiveRelease);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [releases]);

  return (
    <nav
      ref={navigationRef}
      aria-label="Release versions"
      className="sticky top-0 z-10 w-full min-w-0 self-start border-b border-border bg-background py-3 lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto lg:border-b-0 lg:py-0"
    >
      <p className="mb-2 px-2 text-xs font-semibold tracking-widest text-muted-foreground uppercase lg:mb-3">
        Versions
      </p>
      <ul className="flex gap-1 overflow-x-auto p-1 lg:flex-col lg:overflow-x-visible">
        {releases.map((release) => (
          <li key={release.id} className="min-w-0 shrink-0 lg:shrink">
            <a
              href={`#release-${release.id}`}
              aria-current={currentId === release.id ? "location" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors lg:py-2.5 lg:wrap-anywhere lg:whitespace-normal",
                currentId === release.id
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  currentId === release.id ? "bg-primary" : "bg-border",
                )}
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-semibold">{release.tag}</span>
                  {release.id === latestReleaseId && (
                    <span className="text-[11px] font-semibold text-primary">Latest</span>
                  )}
                </span>
                <time
                  dateTime={release.publishedAt}
                  className="mt-1 hidden text-xs font-normal text-muted-foreground lg:block"
                >
                  {dateFormat.format(new Date(release.publishedAt))}
                </time>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

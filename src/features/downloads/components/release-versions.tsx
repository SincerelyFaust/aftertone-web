"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useMediaQuery, useWindowEvent } from "@siberiacancode/reactuse";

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

  const desktop = useMediaQuery("(min-width: 64rem)");
  const frameRef = useRef<number | undefined>(undefined);

  const scheduleUpdate = useCallback((): void => {
    if (frameRef.current !== undefined) return;

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = undefined;
      const navigation = navigationRef.current;
      if (!navigation) return;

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
    });
  }, [desktop, releases]);

  useWindowEvent("scroll", scheduleUpdate, { passive: true });
  useWindowEvent("resize", scheduleUpdate);

  useEffect(() => {
    scheduleUpdate();
    return () => {
      if (frameRef.current !== undefined) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = undefined;
      }
    };
  }, [scheduleUpdate]);

  return (
    <nav
      ref={navigationRef}
      aria-label="Release versions"
      className="sticky top-0 z-10 w-full min-w-0 self-start border-b border-border bg-background py-3 lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto lg:border-b-0 lg:py-0"
    >
      <p className="mb-2 px-2 text-xs font-medium text-muted-foreground lg:mb-3">Versions</p>
      <ul className="flex gap-3 overflow-x-auto p-1 lg:flex-col lg:gap-0 lg:overflow-x-visible">
        {releases.map((release) => (
          <li
            key={release.id}
            className="relative min-w-0 shrink-0 lg:shrink lg:before:pointer-events-none lg:before:absolute lg:before:top-4.5 lg:before:left-3 lg:before:h-full lg:before:w-px lg:before:bg-border lg:last:before:hidden"
          >
            <a
              href={`#release-${release.id}`}
              aria-current={currentId === release.id ? "location" : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-sm px-2 py-2 text-sm font-medium whitespace-nowrap transition-colors lg:items-start lg:wrap-anywhere lg:whitespace-normal",
                currentId === release.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "relative size-2 shrink-0 rounded-full border lg:mt-1.5",
                  currentId === release.id
                    ? "border-primary bg-primary"
                    : "border-muted-foreground/50 bg-background",
                )}
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-semibold">{release.tag}</span>
                  {release.id === latestReleaseId && (
                    <span className="text-[11px] font-medium text-primary">Latest</span>
                  )}
                </span>
                <time
                  dateTime={release.publishedAt}
                  className="mt-0.5 hidden text-xs font-normal text-muted-foreground lg:block"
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

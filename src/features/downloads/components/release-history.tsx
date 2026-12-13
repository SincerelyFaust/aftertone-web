"use client";

import { useEffect, useMemo, useRef } from "react";

import { AndroidLogoIcon } from "@phosphor-icons/react/dist/csr/AndroidLogo";
import { AppleLogoIcon } from "@phosphor-icons/react/dist/csr/AppleLogo";
import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowClockwise";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { FileIcon } from "@phosphor-icons/react/dist/csr/File";

import { ActionAnchor } from "@/components/ui/action-link";
import { ActivityIndicator } from "@/components/ui/activity-indicator";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { Skeleton, SkeletonBlock } from "@/components/ui/skeleton";

import { ReleaseNotes } from "@/features/downloads/components/release-notes";
import { ReleaseVersions } from "@/features/downloads/components/release-versions";
import { useReleaseHistory } from "@/features/downloads/hooks/useReleaseHistory";

import { releaseAssetPath, sourceArchivePath } from "@/config/routes";

import type { Release, ReleaseAsset } from "@/services/downloads/types";

const numberFormat = new Intl.NumberFormat("en-US");
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
const sizeFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function formatSize(bytes: number): string {
  if (bytes >= 1_000_000) return `${sizeFormat.format(bytes / 1_000_000)} MB`;
  if (bytes >= 1_000) return `${sizeFormat.format(bytes / 1_000)} KB`;
  return `${numberFormat.format(bytes)} B`;
}

function ReleaseHistorySkeleton() {
  return (
    <div className="mt-8 flex flex-col items-stretch gap-6 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:items-start lg:gap-10">
      <div className="border-b border-border py-3 lg:border-b-0 lg:py-0">
        <p className="mb-2 px-2 text-xs font-medium text-muted-foreground lg:mb-3">Versions</p>
        <Skeleton className="p-1" label="Loading versions">
          <div className="flex items-center gap-3 px-2 py-2 lg:items-start">
            <SkeletonBlock className="size-2 shrink-0 rounded-full lg:mt-1.5" />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="h-4 w-12" />
                <SkeletonBlock className="h-3 w-9" />
              </div>
              <SkeletonBlock className="hidden h-3 w-20 lg:block" />
            </div>
          </div>
        </Skeleton>
      </div>
      <div className="min-w-0 lg:border-l lg:border-border lg:pl-10">
        <Skeleton label="Loading release details">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="h-4 w-16" />
          </div>
          <SkeletonBlock className="mt-3 h-9 w-64 max-w-full sm:h-10" />
          <div className="mt-6 max-w-3xl space-y-3">
            <SkeletonBlock className="w-11/12" />
            <SkeletonBlock className="w-3/4" />
            <SkeletonBlock className="mt-5 h-5 w-48 max-w-full" />
            <SkeletonBlock className="w-4/5" />
          </div>
        </Skeleton>
        <h4 className="mt-8 mb-3 text-lg font-semibold tracking-tight">Release files</h4>
        <div className="rounded-2xl border border-surface-border bg-surface-section">
          <Skeleton label="Loading release files">
            {Array.from({ length: 2 }, (_, index) => (
              <div
                key={index}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-b border-border p-3 last:border-b-0 sm:flex sm:gap-4 sm:p-4"
              >
                <SkeletonBlock className="size-11 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1 space-y-2">
                  <SkeletonBlock className="h-4 w-48 max-w-full" />
                  <SkeletonBlock className="h-3 w-28 max-w-full" />
                </div>
                <SkeletonBlock className="col-start-2 h-10.5 w-28 justify-self-start rounded-full sm:ml-auto" />
              </div>
            ))}
          </Skeleton>
        </div>
        <Skeleton className="mt-4" label="Loading source archives">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <SkeletonBlock className="h-4 w-24" />
            <SkeletonBlock className="h-4 w-28" />
          </div>
        </Skeleton>
      </div>
    </div>
  );
}

type ReleaseAssetRowProps = { asset: ReleaseAsset };

function ReleaseAssetRow({ asset }: ReleaseAssetRowProps) {
  const name = asset.name.toLowerCase();
  const android = name.endsWith(".apk");
  const ios = name.endsWith(".ipa");
  const platform = android ? "Android" : ios ? "iOS" : null;
  const Icon = android ? AndroidLogoIcon : ios ? AppleLogoIcon : FileIcon;
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-b border-border p-3 last:border-b-0 sm:flex sm:gap-4 sm:p-4">
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-panel text-primary">
        <Icon size={25} aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold tracking-tight wrap-anywhere">
          {platform ? (
            <>
              {platform} <span className="font-normal text-muted-foreground">{asset.name}</span>
            </>
          ) : (
            asset.name
          )}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatSize(asset.size)} ·{" "}
          <span className="font-medium tabular-nums">
            <CountUp to={asset.downloadCount} />{" "}
            {asset.downloadCount === 1 ? "download" : "downloads"}
          </span>
        </p>
        {asset.digest && (
          <details className="mt-2 text-xs text-muted-foreground">
            <summary className="cursor-pointer hover:text-primary">Checksum</summary>
            <code className="mt-1 block wrap-anywhere select-all">{asset.digest}</code>
          </details>
        )}
      </div>
      <ActionAnchor
        href={releaseAssetPath(asset.downloadUrl)}
        variant="outline"
        size="small"
        aria-label={`Download ${asset.name}`}
        className="col-start-2 justify-self-start sm:ml-auto"
      >
        Download <ArrowDownIcon size={17} aria-hidden="true" />
      </ActionAnchor>
    </div>
  );
}

type ReleaseEntryProps = {
  release: Release;
  releases: readonly Release[];
  latest: boolean;
};

function ReleaseEntry({ release, releases, latest }: ReleaseEntryProps) {
  return (
    <article
      id={`release-${release.id}`}
      className="min-w-0 scroll-mt-32 border-b border-border pb-10 last:border-b-0 last:pb-0 lg:scroll-mt-8"
    >
      {latest && <span id="latest" className="block scroll-mt-32 lg:scroll-mt-8" />}
      <header>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <time dateTime={release.publishedAt}>
            {dateFormat.format(new Date(release.publishedAt))}
          </time>
          {!release.name.toLowerCase().includes(release.tag.toLowerCase()) && (
            <span className="font-medium">{release.tag}</span>
          )}
          {latest && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              Latest release
            </span>
          )}
          {release.prerelease && <span className="text-xs font-medium">Pre-release</span>}
        </div>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight wrap-anywhere sm:text-4xl">
          {release.name}
        </h3>
      </header>
      <div className="mt-6 max-w-3xl">
        <ReleaseNotes release={release} releases={releases} />
      </div>
      <h4 className="mt-8 mb-3 text-lg font-semibold tracking-tight">Release files</h4>
      {release.assets.length ? (
        <div className="rounded-2xl border border-surface-border bg-surface-section">
          {release.assets.map((asset) => (
            <ReleaseAssetRow key={asset.id} asset={asset} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No uploaded files for this release.</p>
      )}
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <a href={sourceArchivePath(release.tag, "zip")} className="hover:text-primary">
          Source code (ZIP)
        </a>
        <a href={sourceArchivePath(release.tag, "tar.gz")} className="hover:text-primary">
          Source code (tar.gz)
        </a>
      </div>
    </article>
  );
}

export function ReleaseHistory() {
  const { data, isPending, isError, isFetching, refetch } = useReleaseHistory();
  const initialAnchorHandled = useRef(false);

  // Release anchors are rendered after the query resolves, not during the initial page load.
  useEffect(() => {
    if (!data || initialAnchorHandled.current) return;
    initialAnchorHandled.current = true;
    const anchor = window.location.hash.slice(1);
    if (anchor === "latest" || /^release-\d+$/.test(anchor)) {
      document.getElementById(anchor)?.scrollIntoView();
    }
  }, [data]);

  const releases = useMemo<readonly Release[]>(() => {
    if (!data) return [];
    const latest = data.releases.find((release) => release.id === data.latestReleaseId);
    return latest
      ? [latest, ...data.releases.filter((release) => release.id !== latest.id)]
      : data.releases;
  }, [data]);

  return (
    <section className="pt-12" aria-labelledby="release-history-title" aria-busy={isPending}>
      <h2 id="release-history-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Release history
      </h2>
      {isPending ? (
        <ReleaseHistorySkeleton />
      ) : !data ? (
        <div className="mt-8 rounded-2xl border border-border p-6" role="status">
          <h3 className="font-semibold">Release history is temporarily unavailable.</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            You can still use the download buttons above. Try loading the changelog again.
          </p>
          <Button
            className="mt-4"
            variant="outline"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            {isFetching ? (
              <ActivityIndicator className="size-4.5" label="Retrying" />
            ) : (
              <ArrowClockwiseIcon size={18} aria-hidden="true" />
            )}{" "}
            {isFetching ? "Retrying…" : "Try again"}
          </Button>
        </div>
      ) : (
        <>
          {(data.stale || isError) && (
            <p role="status" className="mt-4 text-sm text-muted-foreground">
              Showing the last available release information.{" "}
              <button
                type="button"
                className="text-primary underline underline-offset-3"
                onClick={() => void refetch()}
                disabled={isFetching}
              >
                {isFetching ? (
                  <span className="inline-flex items-center gap-1">
                    <ActivityIndicator className="size-3.5" label="Refreshing" /> Refreshing…
                  </span>
                ) : (
                  "Refresh"
                )}
              </button>
            </p>
          )}
          {releases.length === 0 ? (
            <p className="mt-8 text-muted-foreground">No releases have been published yet.</p>
          ) : (
            <div className="mt-8 flex flex-col items-stretch gap-6 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:items-start lg:gap-10">
              <ReleaseVersions releases={releases} latestReleaseId={data.latestReleaseId} />
              <div className="min-w-0 space-y-10 lg:border-l lg:border-border lg:pl-10">
                {releases.map((release) => (
                  <ReleaseEntry
                    key={release.id}
                    release={release}
                    releases={releases}
                    latest={release.id === data.latestReleaseId}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

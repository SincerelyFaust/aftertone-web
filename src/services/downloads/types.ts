export type DownloadCounts = {
  android: number;
  ios: number;
  updatedAt: string;
};

export type DownloadPlatformId = "android" | "ios";

export type DownloadsError = { error: string };

export type ReleaseAsset = {
  id: number;
  name: string;
  size: number;
  downloadCount: number;
  downloadUrl: string;
  digest: string | null;
};

export type Release = {
  id: number;
  tag: string;
  name: string;
  body: string;
  publishedAt: string;
  prerelease: boolean;
  assets: readonly ReleaseAsset[];
};

export type ReleaseHistory = {
  releases: readonly Release[];
  latestReleaseId: number | null;
  counts: DownloadCounts;
  stale: boolean;
};

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isNonnegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

export function isDateString(value: unknown): value is string {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

export function isAssetDownloadUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return (
      url.origin === "https://github.com" &&
      !url.username &&
      !url.password &&
      url.pathname.toLowerCase().startsWith("/sincerelyfaust/aftertone/releases/download/")
    );
  } catch {
    return false;
  }
}

export function isDownloadCounts(value: unknown): value is DownloadCounts {
  return (
    isRecord(value) &&
    isNonnegativeInteger(value.android) &&
    isNonnegativeInteger(value.ios) &&
    Number.isSafeInteger(value.android + value.ios) &&
    isDateString(value.updatedAt)
  );
}

function isReleaseAsset(value: unknown): value is ReleaseAsset {
  return (
    isRecord(value) &&
    isNonnegativeInteger(value.id) &&
    typeof value.name === "string" &&
    isNonnegativeInteger(value.size) &&
    isNonnegativeInteger(value.downloadCount) &&
    isAssetDownloadUrl(value.downloadUrl) &&
    (value.digest === null || typeof value.digest === "string")
  );
}

function isRelease(value: unknown): value is Release {
  return (
    isRecord(value) &&
    isNonnegativeInteger(value.id) &&
    typeof value.tag === "string" &&
    typeof value.name === "string" &&
    typeof value.body === "string" &&
    isDateString(value.publishedAt) &&
    typeof value.prerelease === "boolean" &&
    Array.isArray(value.assets) &&
    value.assets.every(isReleaseAsset)
  );
}

export function isReleaseHistory(value: unknown): value is ReleaseHistory {
  if (
    !isRecord(value) ||
    !Array.isArray(value.releases) ||
    !value.releases.every(isRelease) ||
    !isDownloadCounts(value.counts) ||
    typeof value.stale !== "boolean"
  ) {
    return false;
  }

  return (
    value.latestReleaseId === null ||
    (isNonnegativeInteger(value.latestReleaseId) &&
      value.releases.some((release) => release.id === value.latestReleaseId && !release.prerelease))
  );
}

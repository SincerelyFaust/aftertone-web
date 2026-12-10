type DownloadCountsCache = Readonly<{
  freshSeconds: number;
  retrySeconds: number;
  browserSeconds: number;
}>;

export const downloadCountsCache: DownloadCountsCache = {
  freshSeconds: 900,
  retrySeconds: 60,
  browserSeconds: 60,
};

export type DownloadsQueryKey = readonly ["downloads", "counts" | "releases"];

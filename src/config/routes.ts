export const routes = {
  home: "/",
  features: "/#features",
  shareStudio: "/#share-studio",
  about: "/#about",
  download: "/download",
} as const satisfies Readonly<Record<string, `/${string}`>>;

export type InternalRoute = (typeof routes)[keyof typeof routes];

type NavigationLink = {
  href: InternalRoute;
  label: string;
};

export const downloadNavigationLink: NavigationLink = { href: routes.download, label: "Downloads" };

export const navigationLinks: readonly NavigationLink[] = [
  { href: routes.shareStudio, label: "Share Studio" },
  { href: routes.features, label: "App preview" },
  { href: routes.about, label: "About" },
  downloadNavigationLink,
];

export const redirectRoutes = {
  repository: "/github",
  repositoryReleases: "/github/releases",
  android: "/download/android",
  ios: "/download/ios",
  releaseAssetBase: "/download/releases",
  sourceArchiveBase: "/download/source",
} as const satisfies Readonly<Record<string, `/${string}`>>;

export const externalRoutes = {
  sidestore: "https://docs.sidestore.io/docs/installation/install",
  lrclib: "https://lrclib.net/",
} as const satisfies Readonly<Record<string, `https://${string}`>>;

export const releaseAssetPathPrefix = "/SincerelyFaust/aftertone/releases/download/";
export const sourceArchivePathPrefix = "/SincerelyFaust/aftertone/archive/refs/tags/";

// The release API validates the GitHub origin and repository before exposing asset URLs.
export function releaseAssetPath(downloadUrl: string): string {
  const url = new URL(downloadUrl);
  return `${redirectRoutes.releaseAssetBase}/${url.pathname.slice(releaseAssetPathPrefix.length)}${url.search}${url.hash}`;
}

export function sourceArchivePath(tag: string, format: "zip" | "tar.gz"): string {
  return `${redirectRoutes.sourceArchiveBase}/${encodeURIComponent(tag)}.${format}`;
}

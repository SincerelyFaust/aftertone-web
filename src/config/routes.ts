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
  android: "/download/android",
  ios: "/download/ios",
} as const satisfies Readonly<Record<string, `/${string}`>>;

export const externalRoutes = {
  sidestore: "https://docs.sidestore.io/docs/installation/install",
  lrclib: "https://lrclib.net/",
} as const satisfies Readonly<Record<string, `https://${string}`>>;

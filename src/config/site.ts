export type ThemePreference = "light" | "dark" | "system";

type SiteConfig = Readonly<{
  name: string;
  shortName: string;
  title: string;
  url: `https://${string}`;
  description: string;
  language: string;
  locale: string;
  themeColor: string;
  backgroundColor: string;
  appleWebApp: boolean;
  manifestName: string;
  manifestDisplay: "browser" | "standalone" | "minimal-ui" | "fullscreen";
  vectorIcon: `/${string}` | null;
  theme: Readonly<{ defaultTheme: ThemePreference; storageKey: string }>;
  socialImage: Readonly<{
    url: `/${string}`;
    width: number;
    height: number;
    alt: string;
  }>;
  tagline: string;
  repository: `https://${string}`;
}>;

export const site = {
  name: "Aftertone",
  shortName: "Aftertone",
  title: "Aftertone | Find your words in music.",
  url: "https://aftertone.marinhedes.com",
  description:
    "An open-source lyrics app for discovering songs, saving meaningful lyrics, and creating shareable lyric cards.",
  language: "en",
  locale: "en_US",
  themeColor: "#101113",
  backgroundColor: "#101113",
  appleWebApp: false,
  manifestName: "Aftertone",
  manifestDisplay: "browser",
  vectorIcon: "/icons/favicon.svg",
  theme: { defaultTheme: "system", storageKey: "aftertone-theme" },
  socialImage: {
    url: "/images/og-image.png",
    width: 1280,
    height: 640,
    alt: "Aftertone — Find your words in music.",
  },
  tagline: "Find your words in music.",
  repository: "https://github.com/SincerelyFaust/aftertone",
} as const satisfies SiteConfig;

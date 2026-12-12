type Screenshot = {
  id: string;
  title: string;
  description: string;
  src: string;
};

export const screenshots = [
  {
    id: "home",
    title: "Home",
    description: "Return to recently viewed songs and your personal library.",
    src: "/images/screenshots/home.webp",
  },
  {
    id: "recent-searches",
    title: "Recent searches",
    description: "Revisit your search history and pick up where you left off.",
    src: "/images/screenshots/recent-searches.webp",
  },
  {
    id: "search",
    title: "Search",
    description: "Find a song by title, artist or album.",
    src: "/images/screenshots/search.webp",
  },
  {
    id: "lyrics",
    title: "Lyrics",
    description: "Read lyrics and select the lines that stay with you.",
    src: "/images/screenshots/lyrics.webp",
  },
  {
    id: "library",
    title: "Library",
    description: "Keep favourite songs and saved lines in one place.",
    src: "/images/screenshots/library.webp",
  },
  {
    id: "share-studio",
    title: "Share Studio",
    description:
      "Personalise selected lyrics with eight layouts and colour palettes, then save or share.",
    src: "/images/screenshots/share-studio.webp",
  },
  {
    id: "settings",
    title: "Settings",
    description: "Make Aftertone yours with your preferred theme and language.",
    src: "/images/screenshots/settings.webp",
  },
  {
    id: "backup-restore",
    title: "Backup",
    description: "Keep your personal library safe with backup and restore.",
    src: "/images/screenshots/backup-restore.webp",
  },
  {
    id: "about",
    title: "About",
    description: "View app information and open-source licences.",
    src: "/images/screenshots/about.webp",
  },
] as const satisfies readonly Screenshot[];

export type ScreenshotId = (typeof screenshots)[number]["id"];

export function getScreenshotIndex(id: ScreenshotId): number {
  return Math.max(
    0,
    screenshots.findIndex((screen) => screen.id === id),
  );
}

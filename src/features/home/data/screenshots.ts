type Screenshot = {
  id: string;
  title: string;
  description: string;
};

export const screenshots = [
  {
    id: "home",
    title: "Home",
    description: "Return to recently viewed songs and your personal library.",
  },
  {
    id: "recent-searches",
    title: "Recent searches",
    description: "Revisit your search history and pick up where you left off.",
  },
  {
    id: "search",
    title: "Search",
    description: "Find a song by title, artist or album.",
  },
  {
    id: "lyrics",
    title: "Lyrics",
    description: "Read lyrics and select the lines that stay with you.",
  },
  {
    id: "library",
    title: "Library",
    description: "Keep favourite songs and saved lines in one place.",
  },
  {
    id: "share-studio",
    title: "Share Studio",
    description:
      "Personalise selected lyrics with custom layouts and colour palettes, then save or share.",
  },
  {
    id: "settings",
    title: "Settings",
    description: "Make Aftertone yours with your preferred theme and language.",
  },
  {
    id: "cache",
    title: "Cache",
    description: "Manage downloaded lyrics and cached search results.",
  },
  {
    id: "backup-restore",
    title: "Backup",
    description: "Keep your personal library safe with backup and restore.",
  },
  {
    id: "backup-file",
    title: "Backup file",
    description: "Review your selected backup file before restoring your library.",
  },
  {
    id: "about",
    title: "About",
    description: "View app information and open-source licences.",
  },
] as const satisfies readonly Screenshot[];

export type ScreenshotId = (typeof screenshots)[number]["id"];

export function getScreenshotIndex(id: ScreenshotId): number {
  return Math.max(
    0,
    screenshots.findIndex((screen) => screen.id === id),
  );
}

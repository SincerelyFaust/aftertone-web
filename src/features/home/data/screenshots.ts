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
    description: "Return to the songs you were listening to.",
    src: "/images/screenshots/home.webp",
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
    description: "Read the lyrics and select the lines that stay with you.",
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
    description: "Turn selected lyrics into a card to save or share.",
    src: "/images/screenshots/share-studio.webp",
  },
  {
    id: "settings",
    title: "Settings",
    description: "Make Aftertone yours with appearance and language settings.",
    src: "/images/screenshots/settings.webp",
  },
  {
    id: "about",
    title: "About",
    description: "Explore the project, app details and open-source licences.",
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

export function getScreenshotAt(index: number): (typeof screenshots)[number] {
  const wrapped = ((index % screenshots.length) + screenshots.length) % screenshots.length;
  return screenshots[wrapped] ?? screenshots[0];
}

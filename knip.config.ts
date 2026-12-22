import type { KnipConfig } from "knip";

// Vinext discovers App Router entrypoints even without the Next.js package.
const config: KnipConfig = {
  entry: [
    "src/app/**/*.{ts,tsx}",
    "!src/app/**/_*/**",
    "cloudflare.config.ts",
    "next.config.ts",
    "vite.config.ts",
    "vite.local.config.ts",
  ],
  project: ["src/**/*.{ts,tsx}", "*.{ts,mts,mjs}"],
  // These Next.js module specifiers are provided by vinext, not an installed Next.js runtime.
  ignoreUnresolved: ["next", "next/image", "next/link", "next/font/google"],
  // shadcn supplies the Tailwind CSS preset; next is a virtual module namespace.
  ignoreDependencies: ["shadcn", "next"],
};

export default config;

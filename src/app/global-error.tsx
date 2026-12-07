"use client";

// global-error replaces the root layout, so it must load its own global styles.
import { ThemeProvider } from "@/components/providers/theme-provider";

import { site } from "@/config/site";

import { ErrorContent, type ErrorPageProps } from "./_components/error-content";

import "./globals.css";

export default function GlobalErrorPage({ reset }: ErrorPageProps) {
  return (
    <html lang={site.language} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <main id="main-content" tabIndex={-1} className="flex-1">
            <ErrorContent
              eyebrow="Aftertone"
              heading="Something went wrong."
              description="Aftertone couldn't load."
              onRetry={reset}
            />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}

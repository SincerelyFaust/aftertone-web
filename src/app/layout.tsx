import type { ReactNode } from "react";

import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NavigationScroll } from "@/components/layout/navigation-scroll";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";

import { site } from "@/config/site";

import { siteMetadata } from "@/lib/seo";

import { fontVariables } from "./fonts";

import "./globals.css";

export const metadata: Metadata = siteMetadata;

type RootLayoutProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang={site.language} className={fontVariables} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <a
            className="fixed top-2.5 left-2.5 z-100 translate-y-[-180%] rounded-xl bg-primary px-5 py-3 text-primary-foreground focus:translate-y-0"
            href="#main-content"
          >
            Skip to content
          </a>

          <QueryProvider>
            <NavigationScroll />
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <Footer />
          </QueryProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

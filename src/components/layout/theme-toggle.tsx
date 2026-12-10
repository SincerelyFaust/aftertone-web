"use client";

import { MoonIcon } from "@phosphor-icons/react/dist/csr/Moon";
import { SunIcon } from "@phosphor-icons/react/dist/csr/Sun";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-10 rounded-full border border-border bg-transparent text-foreground hover:bg-muted"
      onClick={() => {
        const dark = resolvedTheme
          ? resolvedTheme === "dark"
          : document.documentElement.classList.contains("dark");
        setTheme(dark ? "light" : "dark");
      }}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
    >
      <MoonIcon size={20} className="size-5 dark:hidden" aria-hidden="true" />
      <SunIcon size={20} className="hidden size-5 dark:block" aria-hidden="true" />
    </Button>
  );
}

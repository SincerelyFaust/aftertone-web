"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";

import { Collapsible } from "@base-ui/react/collapsible";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";

import { BrandLink } from "@/components/layout/brand-link";
import { PageShell, pageShellClassName } from "@/components/layout/page-shell";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ActionLink } from "@/components/ui/action-link";
import { Button } from "@/components/ui/button";

import { downloadNavigationLink, navigationLinks } from "@/config/routes";

import { cn } from "@/lib/utils";

export function Header() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    const desktop = window.matchMedia("(width >= 800px)");
    function onResize(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  function closeMenu(): void {
    setMenuOpen(false);
  }

  return (
    <Collapsible.Root
      open={menuOpen}
      onOpenChange={setMenuOpen}
      render={<header className="bg-background" />}
    >
      <PageShell className="flex min-h-20 items-center justify-between gap-4 max-[800px]:min-h-17.5 max-[800px]:gap-3 lg:gap-6">
        <BrandLink onNavigate={closeMenu} />
        <nav
          className="ml-auto flex items-center gap-5 max-[800px]:hidden lg:gap-8.5"
          aria-label="Main navigation"
        >
          {navigationLinks
            .filter((link) => link.href !== downloadNavigationLink.href)
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm/normal font-medium whitespace-nowrap hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
        </nav>
        <div className="flex items-center gap-3.25 max-[481px]:gap-1.25">
          <ThemeToggle />
          <ActionLink
            href={downloadNavigationLink.href}
            scroll={false}
            size="small"
            className="max-[481px]:hidden"
            onClick={closeMenu}
          >
            <ArrowDownIcon size={17} weight="bold" /> {downloadNavigationLink.label}
          </ActionLink>
          <Collapsible.Trigger
            render={<Button variant="ghost" size="icon" />}
            ref={menuButtonRef}
            className="hidden min-h-10.5 min-w-10.5 max-[800px]:inline-flex"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? (
              <XIcon size={22} className="size-5" aria-hidden="true" />
            ) : (
              <ListIcon size={22} className="size-5" aria-hidden="true" />
            )}
          </Collapsible.Trigger>
        </div>
      </PageShell>
      <Collapsible.Panel
        render={<nav />}
        className={cn(pageShellClassName, "hidden gap-1 pt-2 pb-5", menuOpen && "max-[800px]:grid")}
        aria-label="Mobile navigation"
      >
        {navigationLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            scroll={link.href !== downloadNavigationLink.href}
            onClick={closeMenu}
            className="block border-t border-border py-3 text-sm/normal font-medium hover:text-primary"
          >
            {link.label}
          </Link>
        ))}
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

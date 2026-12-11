"use client";

import { useRef, useState } from "react";

import Link from "next/link";

import { Popover } from "@base-ui/react/popover";
import type { Icon } from "@phosphor-icons/react";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight";
import { DeviceMobileIcon } from "@phosphor-icons/react/dist/csr/DeviceMobile";
import { InfoIcon } from "@phosphor-icons/react/dist/csr/Info";
import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { SparkleIcon } from "@phosphor-icons/react/dist/csr/Sparkle";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { useMediaQuery, useWindowEvent } from "@siberiacancode/reactuse";

import { BrandLink } from "@/components/layout/brand-link";
import { PageShell } from "@/components/layout/page-shell";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ActionLink } from "@/components/ui/action-link";
import { Button } from "@/components/ui/button";

import {
  type InternalRoute,
  downloadNavigationLink,
  navigationLinks,
  routes,
} from "@/config/routes";

import { cn } from "@/lib/utils";

const mobileNavigationIcons: Partial<Record<InternalRoute, Icon>> = {
  [routes.shareStudio]: SparkleIcon,
  [routes.features]: DeviceMobileIcon,
  [routes.about]: InfoIcon,
  [routes.download]: ArrowDownIcon,
};

export function Header() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const restoreFocus = useRef(true);
  const desktop = useMediaQuery("(width >= 800px)");

  // Reset the mobile popover when entering desktop navigation.
  if (desktop && menuOpen) setMenuOpen(false);

  function closeMenu(): void {
    restoreFocus.current = false;
    setMenuOpen(false);
  }

  function handleMenuChange(open: boolean): void {
    if (open) restoreFocus.current = true;
    setMenuOpen(open);
  }

  useWindowEvent("popstate", closeMenu, { enabled: menuOpen });

  return (
    <header className="bg-background">
      <PageShell className="flex min-h-20 items-center justify-between gap-3 max-[800px]:min-h-17.5 min-[800px]:grid min-[800px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] min-[901px]:gap-4 min-[1101px]:gap-6">
        <BrandLink onNavigate={closeMenu} />
        <nav
          className="flex items-center gap-4.5 justify-self-center max-[800px]:hidden min-[901px]:gap-6 min-[1101px]:gap-9"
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
        <div className="flex shrink-0 items-center gap-2.5 justify-self-end max-[800px]:hidden min-[901px]:gap-3 min-[1101px]:gap-4">
          <ThemeToggle />
          <ActionLink
            href={downloadNavigationLink.href}
            scroll={false}
            size="small"
            className="max-[901px]:gap-1.75 max-[901px]:px-3.5"
          >
            <ArrowDownIcon size={17} weight="bold" /> {downloadNavigationLink.label}
          </ActionLink>
        </div>
        <Popover.Root open={menuOpen} onOpenChange={handleMenuChange} modal={false}>
          <Popover.Trigger
            render={<Button variant="ghost" size="icon" />}
            className="hidden min-h-10.5 min-w-10.5 max-[800px]:inline-flex"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? (
              <XIcon size={22} className="size-5" aria-hidden="true" />
            ) : (
              <ListIcon size={22} className="size-5" aria-hidden="true" />
            )}
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner
              align="end"
              sideOffset={10}
              collisionPadding={16}
              className="z-60 min-[800px]:hidden"
            >
              <Popover.Popup
                className="max-h-(--available-height) w-68 max-w-(--available-width) origin-(--transform-origin) overflow-y-auto rounded-2xl border border-border bg-card p-2 text-card-foreground shadow-xl transition-[opacity,transform] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none"
                aria-label="Mobile navigation"
                finalFocus={() => restoreFocus.current && !desktop}
              >
                <nav aria-label="Mobile navigation">
                  {navigationLinks.map((link) => {
                    const Icon = mobileNavigationIcons[link.href];
                    const isDownload = link.href === downloadNavigationLink.href;

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        scroll={!isDownload}
                        onClick={closeMenu}
                        className={cn(
                          "group flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-medium outline-none hover:bg-muted focus-visible:bg-muted focus-visible:ring-1 focus-visible:ring-ring",
                          isDownload ? "text-primary" : "hover:text-primary",
                        )}
                      >
                        {Icon && (
                          <Icon
                            className={cn(
                              "size-5 shrink-0",
                              !isDownload && "text-muted-foreground",
                            )}
                            aria-hidden="true"
                          />
                        )}
                        {link.label}
                        <CaretRightIcon
                          className="ml-auto size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-1 border-t border-border pt-1">
                  <ThemeToggle variant="row" />
                </div>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </PageShell>
    </header>
  );
}

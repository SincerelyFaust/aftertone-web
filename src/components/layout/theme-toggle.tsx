"use client";

import { useSyncExternalStore } from "react";

import { Menu } from "@base-ui/react/menu";
import type { Icon } from "@phosphor-icons/react";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { DesktopIcon } from "@phosphor-icons/react/dist/csr/Desktop";
import { MoonIcon } from "@phosphor-icons/react/dist/csr/Moon";
import { SunIcon } from "@phosphor-icons/react/dist/csr/Sun";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

import { Button } from "@/components/ui/button";

import type { ThemePreference } from "@/config/site";

import { cn } from "@/lib/utils";

type ThemeOption = Readonly<{
  value: ThemePreference;
  label: string;
  icon: Icon;
}>;

const options: readonly ThemeOption[] = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: DesktopIcon },
];

// next-themes reads the saved preference on the client. Keep SSR and
// hydration consistent before displaying that preference.
const subscribe = () => () => undefined;

type ThemeToggleProps = { variant?: "icon" | "row" };

export function ThemeToggle({ variant = "icon" }: ThemeToggleProps) {
  const { theme, resolvedTheme, systemTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const selectedTheme = mounted ? (theme ?? "system") : "system";
  const activeOption = options.find(({ value }) => value === selectedTheme);
  const ActiveIcon = activeOption?.icon ?? DesktopIcon;
  const isRow = variant === "row";

  function changeTheme(nextTheme: string) {
    if (nextTheme === selectedTheme) return;

    const nextResolvedTheme = nextTheme === "system" ? systemTheme : nextTheme;

    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      nextResolvedTheme === resolvedTheme
    ) {
      setTheme(nextTheme);
      return;
    }

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });

    // A skipped or interrupted animation must not affect the selected theme.
    void transition.ready.catch(() => undefined);
  }

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        render={
          <Button
            type="button"
            variant="ghost"
            size={isRow ? "default" : "icon"}
            className={cn(
              "bg-transparent text-foreground hover:bg-muted",
              isRow
                ? "h-11 w-full justify-start gap-3 rounded-xl px-3 text-sm font-normal"
                : "size-10 rounded-full border border-border",
            )}
            aria-label={
              isRow ? `Change theme, currently ${activeOption?.label ?? "System"}` : "Change theme"
            }
          />
        }
      >
        <ActiveIcon className={cn("size-5", isRow && "text-muted-foreground")} aria-hidden="true" />
        {isRow && (
          <>
            <span className="text-muted-foreground">Theme</span>
            <span className="ml-auto text-xs">{activeOption?.label ?? "System"}</span>
          </>
        )}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className={isRow ? "z-70" : "z-60"}>
          <Menu.Popup className="min-w-36 rounded-[10px] border border-surface-border bg-surface-panel p-1 text-sm text-foreground shadow-md outline-none">
            <Menu.RadioGroup value={selectedTheme} onValueChange={changeTheme}>
              {options.map(({ value, label, icon: Icon }) => (
                <Menu.RadioItem
                  key={value}
                  value={value}
                  closeOnClick
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 outline-none select-none data-highlighted:bg-muted"
                >
                  <Icon className="size-5 shrink-0" aria-hidden="true" />
                  {label}
                  <Menu.RadioItemIndicator className="ml-auto">
                    <CheckIcon className="size-4 shrink-0" aria-hidden="true" />
                  </Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

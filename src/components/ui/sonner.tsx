"use client";

import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

export function Toaster() {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "light" || resolvedTheme === "dark" ? resolvedTheme : "system";

  return (
    <Sonner
      theme={theme}
      position="bottom-right"
      duration={3000}
      closeButton
      visibleToasts={3}
      gap={8}
      className="font-sans!"
      mobileOffset={{ left: 16, right: 16, bottom: "max(1rem, env(safe-area-inset-bottom))" }}
      icons={{
        success: <CheckCircleIcon size={20} className="text-primary" aria-hidden="true" />,
        error: <WarningCircleIcon size={20} className="text-destructive" aria-hidden="true" />,
        close: <XIcon size={14} aria-hidden="true" />,
      }}
      toastOptions={{
        style: {
          background: "var(--card)",
          color: "var(--card-foreground)",
          borderColor: "var(--surface-border)",
          borderRadius: "0.75rem",
          padding: "0.875rem 2.75rem 0.875rem 0.875rem",
        },
        classNames: {
          title: "text-sm! font-medium!",
          description: "text-xs! text-muted-foreground!",
          icon: "size-5! shrink-0!",
          closeButton:
            "top-1/2! right-3! left-auto! size-6! -translate-y-1/2! transform-none! border-0! bg-transparent! text-muted-foreground! hover:bg-muted! hover:text-foreground!",
        },
      }}
    />
  );
}

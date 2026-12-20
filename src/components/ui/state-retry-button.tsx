"use client";

import { useEffect, useRef, useState, useTransition } from "react";

import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowClockwise";

import { ActivityIndicator } from "@/components/ui/activity-indicator";
import { Button } from "@/components/ui/button";
import { stateActionClassName } from "@/components/ui/state-view";

import { cn } from "@/lib/utils";

type StateRetryButtonProps = Readonly<{
  onRetry: () => void | Promise<unknown>;
  label?: string;
  retrying?: boolean;
  compact?: boolean;
}>;

export function StateRetryButton({
  onRetry,
  label = "Try again",
  retrying = false,
  compact = false,
}: StateRetryButtonProps) {
  const [cooldown, setCooldown] = useState(false);
  const [pending, startTransition] = useTransition();
  const cooldownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const busy = retrying || pending || cooldown;

  useEffect(
    () => () => {
      if (cooldownTimer.current !== null) clearTimeout(cooldownTimer.current);
    },
    [],
  );

  function retry(): void {
    if (busy || cooldownTimer.current !== null) return;

    // Keep fast failures from flashing and prevent repeated clicks.
    setCooldown(true);
    cooldownTimer.current = setTimeout(() => {
      cooldownTimer.current = null;
      setCooldown(false);
    }, 800);
    startTransition(async () => {
      await onRetry();
    });
  }

  return (
    <Button
      type="button"
      size={compact ? "default" : "lg"}
      variant={compact ? "link" : "default"}
      className={cn(
        compact
          ? "h-auto gap-1 rounded-sm p-0 underline disabled:text-muted-foreground"
          : stateActionClassName,
        !compact && "disabled:bg-foreground/10 disabled:text-foreground/40",
        "disabled:opacity-100",
      )}
      disabled={busy}
      aria-busy={busy}
      onClick={retry}
    >
      {busy ? (
        <ActivityIndicator className={compact ? "size-3.5" : "size-4.5"} />
      ) : (
        <ArrowClockwiseIcon className={compact ? "size-3.5" : "size-4.5"} aria-hidden="true" />
      )}
      {label}
    </Button>
  );
}

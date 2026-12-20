"use client";

import type { ReactNode } from "react";

import { ErrorStateArt } from "@/components/ui/state-art";
import { StateRetryButton } from "@/components/ui/state-retry-button";
import { StateView } from "@/components/ui/state-view";

import { cn } from "@/lib/utils";

type StatusMessageProps = Readonly<{
  title: string;
  description?: string;
  compact?: boolean;
  className?: string;
  onRetry: () => void | Promise<unknown>;
  retrying?: boolean;
  retryLabel?: string;
  children?: ReactNode;
}>;

export function StatusMessage({
  title,
  description,
  compact = false,
  className,
  onRetry,
  retrying = false,
  retryLabel = "Try again",
  children,
}: StatusMessageProps) {
  if (compact) {
    return (
      <div
        className={cn(
          "flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-muted-foreground",
          className,
        )}
      >
        <p role="status">{title}</p>
        <span aria-hidden="true">·</span>
        <StateRetryButton compact onRetry={onRetry} label={retryLabel} retrying={retrying} />
        {children}
        {description && <p className="basis-full leading-relaxed">{description}</p>}
      </div>
    );
  }

  return (
    <StateView
      artwork={<ErrorStateArt />}
      title={title}
      description={description}
      className={className}
    >
      <StateRetryButton onRetry={onRetry} label={retryLabel} retrying={retrying} />
      {children}
    </StateView>
  );
}

"use client";

import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowClockwise";

import { Button } from "@/components/ui/button";

type StateRetryButtonProps = Readonly<{
  onRetry: () => void;
  label?: string;
}>;

export function StateRetryButton({ onRetry, label = "Try again" }: StateRetryButtonProps) {
  return (
    <Button
      type="button"
      size="lg"
      className="min-h-12 gap-2 rounded-[13px] px-5 text-sm font-bold"
      onClick={onRetry}
    >
      <ArrowClockwiseIcon className="size-4" aria-hidden="true" />
      {label}
    </Button>
  );
}

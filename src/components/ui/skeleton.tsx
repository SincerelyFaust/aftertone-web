import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type SkeletonProps = ComponentProps<"div"> & { label?: string };

// Like Flutter's AppSkeleton: announce once and animate the entire placeholder together.
export function Skeleton({
  className,
  children,
  label = "Loading content",
  ...props
}: SkeletonProps) {
  return (
    <div role="status" className={className} {...props}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="motion-safe:animate-loading-pulse">
        {children}
      </div>
    </div>
  );
}

type SkeletonBlockProps = ComponentProps<"div">;

export function SkeletonBlock({ className, ...props }: SkeletonBlockProps) {
  return (
    <div
      className={cn("h-3.5 w-full rounded-lg bg-skeleton", className)}
      aria-hidden="true"
      {...props}
    />
  );
}

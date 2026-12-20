import type { ReactNode } from "react";

import { EmptyStateArt } from "@/components/ui/state-art";

import { cn } from "@/lib/utils";

/** Shared shape and sizing for adjacent actions in full error and empty states. */
export const stateActionClassName = "min-h-12 gap-2 rounded-[13px] px-5 text-sm font-bold";

type StateViewProps = Readonly<{
  artwork: ReactNode;
  title: string;
  description?: string;
  headingAs?: "h1" | "p";
  className?: string;
  children?: ReactNode;
}>;

export function StateView({
  artwork,
  title,
  description,
  headingAs: Heading = "p",
  className,
  children,
}: StateViewProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center px-5 py-10 text-center sm:px-8 sm:py-14",
        className,
      )}
    >
      {artwork}
      <div className="mt-5 max-w-md" role={Heading === "p" ? "status" : undefined}>
        <Heading
          className={cn(
            "text-xl font-bold tracking-tight",
            Heading === "h1" && "text-3xl sm:text-4xl",
          )}
        >
          {title}
        </Heading>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      {children && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {children}
        </div>
      )}
    </div>
  );
}

type EmptySectionProps = Readonly<{
  icon: ReactNode;
  message: string;
}>;

// Compact empty states sit directly on the surrounding surface.
export function EmptySection({ icon, message }: EmptySectionProps) {
  return (
    <div className="@container py-2">
      <div className="flex flex-col items-center gap-3 text-center @min-[240px]:flex-row @min-[240px]:gap-4 @min-[240px]:text-left">
        <EmptyStateArt icon={icon} compact />
        <p className="min-w-0 text-sm leading-relaxed text-muted-foreground @min-[240px]:flex-1">
          {message}
        </p>
      </div>
    </div>
  );
}

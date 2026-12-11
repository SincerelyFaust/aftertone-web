import type { ReactNode } from "react";

import { PageShell } from "@/components/layout/page-shell";

import { cn } from "@/lib/utils";

type HomeSectionProps = Readonly<{
  id?: string;
  headingId: string;
  layout: "stacked" | "split";
  spacing?: "standard" | "custom";
  className?: string;
  contentClassName?: string;
  children: ReactNode;
  after?: ReactNode;
}>;

/** Common page gutters, section rhythm and responsive two-column layout. */
export function HomeSection({
  id,
  headingId,
  layout,
  spacing = "standard",
  className,
  contentClassName,
  children,
  after,
}: HomeSectionProps) {
  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <PageShell
        className={cn(
          layout === "split" &&
            "grid grid-cols-2 items-center gap-[clamp(32px,6vw,88px)] max-[800px]:grid-cols-1 max-[800px]:gap-10",
          spacing === "standard" && "py-20 max-[800px]:py-15",
          contentClassName,
        )}
      >
        {children}
      </PageShell>
      {after}
    </section>
  );
}

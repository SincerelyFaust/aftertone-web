import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  children: ReactNode;
  description?: ReactNode;
  descriptionClassName?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  children,
  description,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <>
      <p className="text-[11px] leading-normal font-bold tracking-[0.17em] text-primary uppercase">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3.25 text-[clamp(34px,3.65vw,55px)] leading-[1.08] font-[680] tracking-[-0.055em]"
      >
        {children}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4.25 text-[17px] leading-[1.65] text-muted-foreground",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </>
  );
}

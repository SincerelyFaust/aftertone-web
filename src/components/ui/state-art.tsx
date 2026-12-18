import type { ReactNode } from "react";

import { SparkleIcon } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";

import { cn } from "@/lib/utils";

type EmptyStateArtProps = Readonly<{
  icon: ReactNode;
  compact?: boolean;
}>;

const waveform = ["h-1/3", "h-2/3", "h-full", "h-1/2", "h-5/6", "h-7/12", "h-1/3"];

// Matches the vinyl sleeve illustration in the Flutter app.
export function EmptyStateArt({ icon, compact = false }: EmptyStateArtProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "@container relative aspect-[18/13] w-36 max-w-full shrink-0",
        compact && "w-21",
      )}
    >
      <div className="absolute top-[8.65%] right-[4.17%] grid aspect-square w-[55.56%] place-items-center rounded-full border border-border bg-brand-ink">
        <div className="absolute inset-[7.5%] rounded-full border border-white/25" />
        <div className="absolute inset-[13.75%] rounded-full border border-white/25" />
        <div className="absolute inset-[20%] rounded-full border border-white/25" />
        <div className="absolute inset-[26.25%] rounded-full border border-white/25" />
        <div className="grid aspect-square w-[35%] place-items-center rounded-full bg-brand-lime">
          <div className="aspect-square w-[21.43%] rounded-full bg-brand-ink" />
        </div>
      </div>
      <div className="absolute top-[16.35%] left-[9.72%] flex aspect-square w-[52.78%] -rotate-[8deg] flex-col items-center justify-center gap-[3.47cqw] rounded-[6.25cqw] border border-brand-ink/20 bg-brand-lime text-brand-ink">
        <div className="grid size-[25cqw] place-items-center [&>svg]:size-full">{icon}</div>
        <div className="flex h-[8.33cqw] items-center gap-[2.08cqw]">
          {waveform.map((height, index) => (
            <span key={index} className={cn("w-[2.08cqw] rounded-full bg-brand-ink", height)} />
          ))}
        </div>
      </div>
      <StarIcon
        weight="fill"
        className="absolute top-[2.88%] left-[1.39%] size-[10.42cqw] text-primary"
      />
      <SparkleIcon
        weight="fill"
        className="absolute right-[9.72%] bottom-[5.77%] size-[12.5cqw] text-primary"
      />
    </div>
  );
}

export function ErrorStateArt() {
  return (
    <div
      aria-hidden="true"
      className="grid size-23 shrink-0 place-items-center rounded-full bg-destructive/10 text-destructive dark:bg-destructive/15"
    >
      <WarningCircleIcon className="size-11" />
    </div>
  );
}

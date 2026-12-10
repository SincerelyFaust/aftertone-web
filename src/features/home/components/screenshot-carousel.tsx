"use client";

import { useState } from "react";

import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";

import { Button } from "@/components/ui/button";

import { PhonePreview } from "@/features/home/components/phone-preview";
import {
  type ScreenshotId,
  getScreenshotAt,
  getScreenshotIndex,
  screenshots,
} from "@/features/home/data/screenshots";

import { cn } from "@/lib/utils";

export function ScreenshotCarousel() {
  const [active, setActive] = useState<ScreenshotId>("lyrics");
  const index = getScreenshotIndex(active);
  const screen = getScreenshotAt(index);
  const previous = getScreenshotAt(index - 1);
  const next = getScreenshotAt(index + 1);

  function step(direction: -1 | 1) {
    setActive((current) => getScreenshotAt(getScreenshotIndex(current) + direction).id);
  }

  return (
    <>
      <div
        className="my-8 flex flex-wrap justify-center gap-2 max-[481px]:gap-1.5"
        role="group"
        aria-label="Choose an app screen"
      >
        {screenshots.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            aria-pressed={active === item.id}
            className={cn(
              "min-h-10.25 rounded-full px-4.25 text-[13px] leading-normal font-normal max-[481px]:min-h-9 max-[481px]:px-3.25 max-[481px]:text-xs/normal",
              active === item.id
                ? "border-brand-lime bg-brand-lime text-brand-ink hover:bg-brand-lime hover:text-brand-ink dark:hover:bg-brand-lime"
                : "border-border bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground dark:hover:bg-muted",
            )}
            onClick={() => setActive(item.id)}
          >
            {item.title}
          </Button>
        ))}
      </div>
      <div className="relative mx-auto flex max-w-225 items-center justify-center gap-[clamp(15px,5vw,58px)] bg-[radial-gradient(ellipse_at_center,var(--hero-glow),transparent_70%)] pt-3 pb-7">
        <button
          type="button"
          className="block w-[min(23vw,206px)] min-w-0 rounded-[35px] opacity-68 transition-[opacity,transform] duration-200 hover:-translate-y-1 hover:opacity-100 max-[481px]:hidden"
          onClick={() => step(-1)}
          aria-label={`View ${previous.title}`}
        >
          <PhonePreview
            src={previous.src}
            alt={`Aftertone ${previous.title} screen`}
            sizes="(max-width: 895px) 23vw, 192px"
          />
        </button>

        <PhonePreview
          src={screen.src}
          sizes="(max-width: 350px) 70vw, (max-width: 481px) 231px, 256px"
          alt={`Aftertone ${screen.title} screen`}
          className="z-2 w-67.5 shrink-0 max-[481px]:w-[min(70vw,245px)]"
        />
        <button
          type="button"
          className="block w-[min(23vw,206px)] min-w-0 rounded-[35px] opacity-68 transition-[opacity,transform] duration-200 hover:-translate-y-1 hover:opacity-100 max-[481px]:hidden"
          onClick={() => step(1)}
          aria-label={`View ${next.title}`}
        >
          <PhonePreview
            src={next.src}
            alt={`Aftertone ${next.title} screen`}
            sizes="(max-width: 895px) 23vw, 192px"
          />
        </button>
      </div>
      <div className="mx-auto flex max-w-162.5 items-center justify-center gap-7 max-[481px]:gap-2.5">
        <Button
          variant="outline"
          size="icon-lg"
          className="size-11 border-border bg-background text-foreground hover:bg-muted dark:border-border dark:bg-background dark:hover:bg-muted"
          aria-label="Previous screenshot"
          onClick={() => step(-1)}
        >
          <ArrowLeftIcon size={20} className="size-5" aria-hidden="true" />
        </Button>

        <div aria-live="polite" aria-atomic="true" className="flex-1 text-center">
          <h3 className="text-[23px] font-[650] tracking-[-0.035em]">{screen.title}</h3>
          <p className="mt-1.75 min-h-11 text-sm leading-[1.6] text-muted-foreground max-[481px]:min-h-17">
            {screen.description}
          </p>
          <span className="text-[11px] tracking-widest text-muted-foreground tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(screenshots.length).padStart(2, "0")}
          </span>
        </div>
        <Button
          variant="outline"
          size="icon-lg"
          className="size-11 border-border bg-background text-foreground hover:bg-muted dark:border-border dark:bg-background dark:hover:bg-muted"
          aria-label="Next screenshot"
          onClick={() => step(1)}
        >
          <ArrowRightIcon size={20} className="size-5" aria-hidden="true" />
        </Button>
      </div>
    </>
  );
}

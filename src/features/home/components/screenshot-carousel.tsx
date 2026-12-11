"use client";

import { useCallback, useSyncExternalStore } from "react";

import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import useEmblaCarousel from "embla-carousel-react";

import { Button } from "@/components/ui/button";

import { PhonePreview } from "@/features/home/components/phone-preview";
import { getScreenshotIndex, screenshots } from "@/features/home/data/screenshots";

import { cn } from "@/lib/utils";

export function ScreenshotCarousel() {
  const initialIndex = getScreenshotIndex("lyrics");
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    loop: true,
    startIndex: initialIndex,
    duration: 25,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const subscribe = useCallback(
    (notify: () => void): (() => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on("select", notify);
      emblaApi.on("reInit", notify);
      return () => {
        emblaApi.off("select", notify);
        emblaApi.off("reInit", notify);
      };
    },
    [emblaApi],
  );
  const index = useSyncExternalStore(
    subscribe,
    () => emblaApi?.selectedScrollSnap() ?? initialIndex,
    () => initialIndex,
  );
  const screen = screenshots[index] ?? screenshots[initialIndex] ?? screenshots[0];
  const active = screen.id;

  function step(direction: -1 | 1): void {
    if (direction === -1) emblaApi?.scrollPrev();
    else emblaApi?.scrollNext();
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
            onClick={() => emblaApi?.scrollTo(getScreenshotIndex(item.id))}
          >
            {item.title}
          </Button>
        ))}
      </div>
      <div
        ref={emblaRef}
        className="relative mx-auto max-w-225 overflow-hidden bg-[radial-gradient(ellipse_at_center,var(--hero-glow),transparent_70%)] pt-3 pb-7"
        role="region"
        aria-roledescription="carousel"
        aria-label="App screenshots"
      >
        <div
          className={cn(
            "flex touch-pan-y touch-pinch-zoom items-center",
            !emblaApi && "-translate-x-[calc(2.5*min(31vw,300px)-50%)] max-[481px]:-translate-x-[200%]",
          )}
        >
          {screenshots.map((item, slideIndex) => {
            const selected = index === slideIndex;
            const adjacent =
              (slideIndex - index + screenshots.length) % screenshots.length === 1 ||
              (index - slideIndex + screenshots.length) % screenshots.length === 1;
            return (
              <div
                key={item.id}
                className="min-w-0 flex-none basis-[min(31vw,300px)] px-2 max-[481px]:basis-full"
                inert={!selected && !adjacent}
              >
                <button
                  type="button"
                  aria-label={`View ${item.title}`}
                  aria-current={selected ? "true" : undefined}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => emblaApi?.scrollTo(slideIndex)}
                  className={cn(
                    "mx-auto block w-67.5 max-w-full rounded-[35px] transition-[opacity,transform] duration-200 motion-reduce:transition-none max-[481px]:w-[min(70vw,245px)]",
                    selected ? "opacity-100" : "scale-[0.76] opacity-68 hover:opacity-100",
                  )}
                >
                  <PhonePreview
                    src={item.src}
                    alt={`Aftertone ${item.title} screen`}
                    sizes="(max-width: 481px) 70vw, 270px"
                    eager={selected}
                  />
                </button>
              </div>
            );
          })}
        </div>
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

"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { useMediaQuery } from "@siberiacancode/reactuse";
import useEmblaCarousel from "embla-carousel-react";

import { Button } from "@/components/ui/button";

import { PhonePreview } from "@/features/home/components/phone-preview";
import { getScreenshotIndex, screenshots } from "@/features/home/data/screenshots";

import { cn } from "@/lib/utils";

type PhoneFrame = Readonly<{
  phone: Element | null;
  proximity: number;
}>;

function getClosestSlideIndex(viewport: HTMLElement, slides: readonly HTMLElement[]): number {
  const bounds = viewport.getBoundingClientRect();
  const center = bounds.left + bounds.width / 2;

  let closestIndex = 0;
  let closestDistance = Infinity;

  for (const [index, slide] of slides.entries()) {
    const rect = slide.getBoundingClientRect();
    const distance = Math.abs(rect.left + rect.width / 2 - center);

    if (distance < closestDistance) {
      closestIndex = index;
      closestDistance = distance;
    }
  }

  return closestIndex;
}

export function ScreenshotCarousel() {
  const initialIndex = getScreenshotIndex("lyrics");

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    loop: true,
    dragFree: "snap",
    startSnap: initialIndex,
    duration: 20,
    breakpoints: {
      "(prefers-reduced-motion: reduce)": {
        dragFree: false,
        duration: 0,
      },
    },
  });

  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const subscribe = useCallback(
    (notify: () => void): (() => void) => {
      if (!emblaApi) return () => {};

      emblaApi.on("scroll", notify);
      emblaApi.on("select", notify);
      emblaApi.on("settle", notify);
      emblaApi.on("reinit", notify);

      return () => {
        emblaApi.off("scroll", notify);
        emblaApi.off("select", notify);
        emblaApi.off("settle", notify);
        emblaApi.off("reinit", notify);
      };
    },
    [emblaApi],
  );

  const getSnapshot = useCallback((): number => {
    if (!emblaApi) return initialIndex;

    return getClosestSlideIndex(emblaApi.rootNode(), emblaApi.slideNodes());
  }, [emblaApi, initialIndex]);

  const index = useSyncExternalStore(subscribe, getSnapshot, () => initialIndex);

  const screen = screenshots[index] ?? screenshots[initialIndex] ?? screenshots[0];
  const active = screen.id;

  useEffect(() => {
    if (!emblaApi) return;

    const api = emblaApi;
    const viewport = api.rootNode();

    function updatePhones(): void {
      const bounds = viewport.getBoundingClientRect();
      const center = bounds.left + bounds.width / 2;
      const selectedIndex = api.selectedSnap();

      const frames: readonly PhoneFrame[] = api.slideNodes().map((slide, slideIndex) => {
        const rect = slide.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);

        const proximity = reducedMotion
          ? Number(slideIndex === selectedIndex)
          : 1 - Math.min(1, distance / Math.max(1, rect.width));

        return {
          phone: slide.firstElementChild,
          proximity,
        };
      });

      for (const { phone, proximity } of frames) {
        if (!(phone instanceof HTMLButtonElement)) continue;

        phone.style.scale = String(0.76 + 0.24 * proximity);
        phone.style.opacity = String(0.68 + 0.32 * proximity);
      }
    }

    updatePhones();

    api.on("scroll", updatePhones);
    api.on("settle", updatePhones);
    api.on("select", updatePhones);
    api.on("reinit", updatePhones);

    return () => {
      api.off("scroll", updatePhones);
      api.off("settle", updatePhones);
      api.off("select", updatePhones);
      api.off("reinit", updatePhones);

      for (const slide of api.slideNodes()) {
        const phone = slide.firstElementChild;

        if (!(phone instanceof HTMLButtonElement)) continue;

        phone.style.removeProperty("scale");
        phone.style.removeProperty("opacity");
      }
    };
  }, [emblaApi, reducedMotion]);

  function step(direction: -1 | 1): void {
    const nextIndex = (index + direction + screenshots.length) % screenshots.length;

    emblaApi?.goTo(nextIndex);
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
            onClick={() => emblaApi?.goTo(getScreenshotIndex(item.id))}
          >
            {item.title}
          </Button>
        ))}
      </div>

      <div className="relative mx-auto max-w-225 bg-[radial-gradient(ellipse_at_center,var(--hero-glow),transparent_70%)]">
        <div className="mask-[linear-gradient(to_bottom,black_calc(100%-1.75rem),transparent)]">
          <div className="overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] mask-size-[100%_100%] mask-center mask-no-repeat">
            <div
              ref={emblaRef}
              className="overflow-hidden pt-3 pb-7"
              role="region"
              aria-roledescription="carousel"
              aria-label="App screenshots"
            >
              <div
                className={cn(
                  "flex touch-pan-y touch-pinch-zoom items-center",
                  !emblaApi &&
                    "-translate-x-[calc(3.5*min(31vw,300px)-50%)] max-[481px]:translate-x-[-300%]",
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
                        onClick={() => emblaApi?.goTo(slideIndex)}
                        className={cn(
                          "mx-auto block w-67.5 max-w-full rounded-[35px] max-[481px]:w-[min(70vw,245px)]",
                          selected ? "opacity-100" : "scale-[0.76] opacity-68",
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
          </div>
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

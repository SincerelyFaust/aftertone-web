import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { QuotesIcon } from "@phosphor-icons/react/dist/ssr/Quotes";

import { PageShell } from "@/components/layout/page-shell";
import { ActionLink } from "@/components/ui/action-link";
import { AppImage } from "@/components/ui/app-image";

import { PhonePreview } from "@/features/home/components/phone-preview";
import { SectionHeading } from "@/features/home/components/section-heading";

import { routes } from "@/config/routes";

import { cn } from "@/lib/utils";

type LyricCardPreview = {
  style: "moss" | "sand" | "violet";
  className: string;
  quoteClassName: string;
  logotype: "dark" | "light";
  text: string;
};

const cards: readonly LyricCardPreview[] = [
  {
    style: "moss",
    className: "top-[12%] left-[1%] -rotate-10 bg-[#26382a] text-[#f4f7eb]",
    quoteClassName: "text-[#c9df9b]",
    logotype: "dark",
    text: "Some words stay with us long after the music ends.",
  },
  {
    style: "sand",
    className: "top-0 left-3/10 z-2 -rotate-2 bg-[#efe3ce] text-[#392a25]",
    quoteClassName: "text-[#874c38]",
    logotype: "light",
    text: "Some words stay with us long after the music ends.",
  },
  {
    style: "violet",
    className: "top-[14%] left-[58%] z-1 rotate-9 bg-[#30233d] text-[#fff3ff]",
    quoteClassName: "text-[#eacdff]",
    logotype: "dark",
    text: "Some words stay with us long after the music ends.",
  },
];

export function ShareStudio() {
  return (
    <section
      id="share-studio"
      className="overflow-hidden border-t border-border [background:radial-gradient(ellipse_at_6%_10%,var(--hero-glow),transparent_38%),var(--surface-section)]"
      aria-labelledby="studio-title"
    >
      <PageShell className="grid min-h-97.5 grid-cols-[1fr_0.95fr] items-center gap-16.25 pt-16 pb-8 max-[1101px]:gap-8 max-[800px]:grid-cols-1 max-[800px]:gap-6.25 max-[800px]:py-11.25">
        <figure
          className="min-w-0 max-[800px]:mx-auto max-[800px]:w-full max-[800px]:max-w-130"
          aria-label="Examples of Aftertone lyric cards in three colour palettes"
        >
          <div
            className="relative isolate h-[clamp(260px,28vw,395px)] max-[800px]:h-[clamp(245px,67vw,365px)]"
            aria-hidden="true"
          >
            {cards.map((card) => (
              <div
                key={card.style}
                className={cn(
                  "absolute flex aspect-4/5 w-2/5 flex-col justify-between rounded-[15px] border border-[#ffffff36] p-[clamp(13px,2.2vw,29px)] shadow-[0_14px_35px_#0003] max-[800px]:p-[clamp(14px,4vw,29px)] max-[481px]:rounded-[10px]",
                  card.className,
                )}
              >
                <QuotesIcon
                  size={36}
                  weight="fill"
                  className={cn("max-[481px]:size-6.25", card.quoteClassName)}
                />
                <p
                  className={cn(
                    "font-[Georgia,serif] text-[clamp(14px,1.95vw,28px)] leading-[1.18] tracking-[-0.035em] max-[800px]:text-[clamp(17px,4vw,27px)]",
                    card.style === "sand" && "italic",
                  )}
                >
                  {card.text}
                </p>
                <div className="flex flex-col gap-2.5">
                  <span className="h-0.5 w-6 bg-current" />
                  <AppImage
                    src={`/images/branding/aftertone-logotype-${card.logotype}.svg`}
                    alt="Aftertone"
                    width={874}
                    height={148}
                    className="h-auto w-[clamp(54px,7vw,100px)] max-w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </figure>
        <div className="max-[800px]:row-start-1">
          <SectionHeading
            id="studio-title"
            eyebrow="Share Studio"
            description="Some lines deserve more than a screenshot. Design a lyric card that feels like you, then save it or share it anywhere."
          >
            Turn your favourite
            <br className="max-[1101px]:hidden" /> lyrics into a visual.
          </SectionHeading>
          <div className="my-6.25 flex flex-wrap gap-x-4.5 gap-y-2 text-xs/normal whitespace-nowrap text-muted-foreground">
            <span>1:1 Square</span>
            <span>4:5 Portrait</span>
            <span>9:16 Story</span>
          </div>
          <ActionLink href={routes.download} variant="outline" scroll={false}>
            Get creative <ArrowRightIcon size={18} />
          </ActionLink>
        </div>
      </PageShell>
      <PageShell className="mt-10 flex items-center justify-center gap-[clamp(36px,9vw,140px)] overflow-hidden border-t border-border pt-11.5 max-[800px]:mt-0 max-[800px]:gap-7.5 max-[800px]:py-7.5 max-[481px]:flex-col max-[481px]:gap-6">
        <div className="max-w-103.75 self-center pb-8 max-[800px]:pb-0 max-[481px]:self-auto">
          <p className="text-[11px] leading-normal font-bold tracking-[0.17em] text-primary uppercase">
            Your words, your way
          </p>
          <h3 className="mt-2.5 text-[clamp(28px,3vw,42px)] font-[670] tracking-tighter">
            Make it personal.
          </h3>
          <p className="mt-3.5 leading-[1.65] text-muted-foreground">
            Choose a colour palette, adjust text size and pick the right format. Your selected
            lyrics are the centre of it all.
          </p>
        </div>
        <PhonePreview
          src="/images/screenshots/share-studio.webp"
          sizes="(max-width: 481px) 211px, (max-width: 800px) 34vw, 226px"
          alt="Aftertone Share Studio editor with card preview, colour swatches, format and text size controls"
          className="mb-9 w-[min(240px,42%)] flex-none max-[800px]:mb-0 max-[481px]:w-56.25"
        />
      </PageShell>
    </section>
  );
}

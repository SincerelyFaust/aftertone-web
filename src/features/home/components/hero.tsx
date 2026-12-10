import Link from "next/link";

import { AndroidLogoIcon } from "@phosphor-icons/react/dist/ssr/AndroidLogo";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { BookmarkSimpleIcon } from "@phosphor-icons/react/dist/ssr/BookmarkSimple";
import { MusicNotesIcon } from "@phosphor-icons/react/dist/ssr/MusicNotes";
import { ShareNetworkIcon } from "@phosphor-icons/react/dist/ssr/ShareNetwork";

import { PageShell } from "@/components/layout/page-shell";
import { ActionAnchor } from "@/components/ui/action-link";

import { PhonePreview } from "@/features/home/components/phone-preview";

import { type InternalRoute, redirectRoutes, routes } from "@/config/routes";

type HeroFeature = {
  icon: typeof MusicNotesIcon;
  title: string;
  text: string;
  href: InternalRoute;
};

const features: readonly HeroFeature[] = [
  {
    icon: MusicNotesIcon,
    title: "Lyrics",
    text: "Find the songs that speak to you.",
    href: routes.features,
  },
  {
    icon: BookmarkSimpleIcon,
    title: "Library",
    text: "Keep the words you never want to lose.",
    href: routes.features,
  },
  {
    icon: ShareNetworkIcon,
    title: "Share Studio",
    text: "Make lyrics into something worth sharing.",
    href: routes.shareStudio,
  },
];

export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden [background:radial-gradient(ellipse_at_86%_60%,var(--hero-glow),transparent_58%),var(--background)]"
      aria-labelledby="hero-title"
    >
      <PageShell className="grid min-h-161.5 grid-cols-[minmax(0,1.28fr)_minmax(0,0.8fr)] gap-8.75 max-[1101px]:min-h-152.5 max-[1101px]:grid-cols-[minmax(0,1.35fr)_minmax(0,0.75fr)] max-[1101px]:gap-2.5 max-[800px]:min-h-0 max-[800px]:grid-cols-1 max-[800px]:gap-0">
        <div className="z-2 flex flex-col justify-center pt-18.5 pb-12 max-[800px]:pt-13.5 max-[800px]:pb-6 max-[481px]:pt-10.5">
          <h1
            id="hero-title"
            className="text-[clamp(48px,5.2vw,79px)] leading-[1.02] font-[720] tracking-[-0.071em] text-balance max-[1101px]:text-[clamp(42px,5.6vw,63px)] max-[800px]:text-[clamp(42px,8.5vw,68px)] max-[481px]:text-[clamp(37px,9.7vw,48px)]"
          >
            More than lyrics.
            <br />A longer <em className="font-[720] text-primary">aftertone.</em>
          </h1>

          <p className="mt-6.5 max-w-135 text-[clamp(17px,1.5vw,22px)] leading-[1.55] text-muted-foreground max-[800px]:max-w-150 max-[481px]:mt-4.5">
            A minimal companion for lyrics, the songs you love and the moments that stay with you.
          </p>
          <div className="mt-7.5 flex flex-wrap items-center gap-x-5.5 gap-y-4.5 max-[481px]:mt-5.75 max-[481px]:gap-3.75">
            <ActionAnchor
              href={redirectRoutes.android}
              size="large"
              className="max-[481px]:min-h-13.25"
            >
              <AndroidLogoIcon size={25} weight="fill" /> Get it on Android{" "}
              <ArrowRightIcon size={20} />
            </ActionAnchor>

            <Link
              href={routes.download}
              scroll={false}
              className="inline-flex items-center gap-2 text-sm/normal font-semibold text-foreground hover:text-primary"
            >
              iOS & other downloads <ArrowRightIcon size={15} />
            </Link>
          </div>
          <p className="mt-4.75 text-xs/normal text-muted-foreground max-[481px]:text-[11px]">
            Free &amp; open source <span aria-hidden="true">·</span> No account required
          </p>

          <div className="mt-11.5 grid grid-cols-3 gap-5.5 max-[1101px]:gap-3 max-[800px]:mt-8.5">
            {features.map(({ icon: Icon, title, text, href }) => (
              <Link
                key={title}
                href={href}
                className="group min-w-0 border-r border-border pr-4.25 last:border-0 last:pr-0 max-[481px]:pr-2.25 max-[481px]:last:pr-0"
              >
                <Icon size={29} weight="regular" className="mb-3 text-primary max-[481px]:size-6" />
                <h2 className="text-base/normal font-[650] tracking-[-0.02em] group-hover:text-primary max-[481px]:text-sm/normal">
                  {title}
                </h2>
                <p className="mt-1.25 text-[13px] leading-[1.55] text-muted-foreground max-[481px]:text-xs/[1.55]">
                  {text}
                </p>
              </Link>
            ))}
          </div>
        </div>
        <div className="relative min-h-full min-w-0 max-[800px]:min-h-122.5 max-[481px]:min-h-105">
          <div className="absolute top-8.5 left-1/2 w-[min(94%,365px)] translate-x-[-49%] rotate-9 max-[1101px]:top-17.5 max-[1101px]:w-[min(105%,325px)] max-[800px]:top-5.75 max-[800px]:w-67.5 max-[800px]:-translate-x-1/2 max-[800px]:rotate-7 max-[481px]:w-57.5">
            <PhonePreview
              src="/images/screenshots/lyrics.webp"
              sizes="(max-width: 481px) 216px, (max-width: 800px) 252px, (max-width: 1101px) 307px, 347px"
              alt="Aftertone lyrics reader with selected lines ready to turn into a lyric card"
              className="rounded-[43px] p-2.25 shadow-[0_0_0_2px_#242820,15px_35px_70px_#0007,inset_0_0_0_2px_#151714] max-[481px]:rounded-4xl max-[481px]:p-1.75 [&_img]:rounded-[34px] max-[481px]:[&_img]:rounded-3xl"
              eager
            />
          </div>
        </div>
      </PageShell>
    </section>
  );
}

import type { Icon } from "@phosphor-icons/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { LockSimpleIcon } from "@phosphor-icons/react/dist/ssr/LockSimple";

import { SectionHeading } from "@/components/layout/section-heading";
import { AppImage } from "@/components/ui/app-image";

import { HomeSection } from "@/features/home/components/home-section";

import { redirectRoutes } from "@/config/routes";

type AboutFeature = Readonly<{ icon: Icon; title: string; description: string }>;

const features: readonly AboutFeature[] = [
  {
    icon: LockSimpleIcon,
    title: "Personal by design.",
    description:
      "Your library and search history stay on your device. No account needed. An internet connection is required to search and retrieve uncached lyrics.",
  },
  {
    icon: CodeIcon,
    title: "Open by nature.",
    description:
      "Built with Flutter and released under the MIT license. Contributions, bug reports and feature ideas are welcome.",
  },
];

export function About() {
  return (
    <HomeSection
      id="about"
      headingId="about-title"
      layout="split"
      className="overflow-hidden border-y border-border bg-surface-section"
      contentClassName="relative isolate grid-cols-[1fr_0.9fr]"
    >
      <div>
        <SectionHeading
          id="about-title"
          eyebrow="Built for the love of music"
          description="Aftertone is an independent, open-source project built around the simple idea that the words in a song can mean as much as the music itself."
        >
          Find your words
          <br /> in music.
        </SectionHeading>
        <a
          href={redirectRoutes.repository}
          className="mt-5.5 inline-flex items-center gap-2 text-sm/normal font-semibold text-primary"
        >
          Explore the source <ArrowUpRightIcon size={17} />
        </a>
      </div>
      <div className="grid gap-7">
        {features.map(({ icon: FeatureIcon, title, description }) => (
          <div key={title} className="border-l border-border pl-5.5">
            <FeatureIcon size={29} className="text-primary" aria-hidden="true" />
            <h3 className="mt-2.5 text-[19px] font-[650]">{title}</h3>
            <p className="mt-1.75 text-sm leading-[1.7] text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
      <AppImage
        src="/icons/favicon.svg"
        alt=""
        width={512}
        height={512}
        className="pointer-events-none absolute -right-30 -bottom-45 -z-10 h-auto w-97.5 -rotate-15 opacity-4.5"
      />
    </HomeSection>
  );
}

import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { LockSimpleIcon } from "@phosphor-icons/react/dist/ssr/LockSimple";

import { PageShell } from "@/components/layout/page-shell";
import { AppImage } from "@/components/ui/app-image";

import { SectionHeading } from "@/features/home/components/section-heading";

import { redirectRoutes } from "@/config/routes";

export function About() {
  return (
    <section
      id="about"
      className="overflow-hidden border-y border-border bg-surface-section"
      aria-labelledby="about-title"
    >
      <PageShell className="relative isolate grid grid-cols-[1fr_0.9fr] items-center gap-23.75 py-20 max-[800px]:grid-cols-1 max-[800px]:gap-10 max-[800px]:py-15">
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
          <div className="border-l border-border pl-5.5">
            <LockSimpleIcon size={29} className="text-primary" />
            <h3 className="mt-2.5 text-[19px] font-[650]">Personal by design.</h3>
            <p className="mt-1.75 text-sm leading-[1.7] text-muted-foreground">
              Your library and search history stay on your device. No account needed. An internet
              connection is required to search and retrieve uncached lyrics.
            </p>
          </div>
          <div className="border-l border-border pl-5.5">
            <CodeIcon size={29} className="text-primary" />
            <h3 className="mt-2.5 text-[19px] font-[650]">Open by nature.</h3>
            <p className="mt-1.75 text-sm leading-[1.7] text-muted-foreground">
              Built with Flutter and released under the MIT license. Contributions, bug reports and
              feature ideas are welcome.
            </p>
          </div>
        </div>
        <AppImage
          src="/icons/favicon.svg"
          alt=""
          width={512}
          height={512}
          className="pointer-events-none absolute -right-30 -bottom-45 -z-10 h-auto w-97.5 -rotate-15 opacity-4.5"
        />
      </PageShell>
    </section>
  );
}

import { AndroidLogoIcon } from "@phosphor-icons/react/dist/ssr/AndroidLogo";
import { AppleLogoIcon } from "@phosphor-icons/react/dist/ssr/AppleLogo";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";

import { PageShell } from "@/components/layout/page-shell";
import { SectionEyebrow } from "@/components/layout/section-heading";
import { ActionAnchor } from "@/components/ui/action-link";

import { ReleaseHistory } from "@/features/downloads/components/release-history";
import { ReleaseSummary } from "@/features/downloads/components/release-summary";

import { externalRoutes, redirectRoutes } from "@/config/routes";

export default function Downloads() {
  return (
    <PageShell className="pt-10 pb-24 md:pt-16">
      <header className="grid gap-8 border-b border-border pb-12 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-16">
        <div>
          <SectionEyebrow className="mb-4">Free &amp; open source</SectionEyebrow>
          <h1 className="text-[clamp(42px,6vw,76px)] leading-none font-[680] tracking-tighter">
            Downloads<span className="text-primary">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Take your words with you. Get the latest version of Aftertone or explore the complete
            release history below.
          </p>
          <ReleaseSummary />
        </div>
        <div>
          <div className="flex flex-wrap gap-3">
            <ActionAnchor href={redirectRoutes.android} size="large">
              <AndroidLogoIcon size={25} weight="fill" /> Android <ArrowDownIcon size={18} />
            </ActionAnchor>
            <ActionAnchor href={redirectRoutes.ios} variant="outline" size="large">
              <AppleLogoIcon size={25} weight="fill" /> iOS <ArrowDownIcon size={18} />
            </ActionAnchor>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Android: install the APK directly. iOS: unsigned IPA for sideloading with{" "}
            <a
              className="text-primary underline underline-offset-3"
              href={externalRoutes.sidestore}
            >
              SideStore
            </a>
            . A free Apple Account requires refreshing signed apps every seven days.
          </p>
        </div>
      </header>
      <ReleaseHistory />
    </PageShell>
  );
}

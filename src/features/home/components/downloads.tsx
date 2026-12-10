import type { ReactNode } from "react";

import Link from "next/link";

import { AndroidLogoIcon } from "@phosphor-icons/react/dist/ssr/AndroidLogo";
import { AppleLogoIcon } from "@phosphor-icons/react/dist/ssr/AppleLogo";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { PageShell } from "@/components/layout/page-shell";
import { ActionAnchor } from "@/components/ui/action-link";

import {
  DownloadCountsSummary,
  PlatformDownloadCount,
} from "@/features/home/components/download-counts";
import { SectionHeading } from "@/features/home/components/section-heading";

import { externalRoutes, redirectRoutes, routes } from "@/config/routes";

import type { DownloadPlatformId } from "@/services/downloads/types";

type DownloadPlatform = {
  id: DownloadPlatformId;
  title: string;
  format: "APK" | "IPA";
  icon: typeof AndroidLogoIcon;
  description: ReactNode;
  href: string;
  variant: "primary" | "outline";
};

const platforms: readonly DownloadPlatform[] = [
  {
    id: "android",
    title: "Android",
    format: "APK",
    icon: AndroidLogoIcon,
    description:
      "Install directly on your Android device. Allow installation from your downloading app if prompted.",
    href: redirectRoutes.android,
    variant: "primary",
  },
  {
    id: "ios",
    title: "iOS",
    format: "IPA",
    icon: AppleLogoIcon,
    description: (
      <>
        Unsigned IPA for sideloading with{" "}
        <Link href={externalRoutes.sidestore} className="text-primary underline underline-offset-3">
          SideStore
        </Link>
        . Signing and periodic refresh are required.
      </>
    ),
    href: redirectRoutes.ios,
    variant: "outline",
  },
];

type DownloadPlatformRowProps = {
  platform: DownloadPlatform;
};

function DownloadPlatformRow({ platform }: DownloadPlatformRowProps) {
  const Icon = platform.icon;

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4.5 border-t border-border py-7.5 max-[800px]:py-6 max-[481px]:grid-cols-[auto_minmax(0,1fr)] max-[481px]:gap-3.5">
      <div className="grid size-15 place-items-center self-start rounded-[17px] bg-surface-panel text-primary max-[481px]:size-12 max-[481px]:rounded-[13px]">
        <Icon size={34} weight="fill" />
      </div>
      <div>
        <div className="flex items-baseline gap-2.5">
          <h3 className="text-2xl/normal font-[650] tracking-[-0.035em]">{platform.title}</h3>
          <span className="text-[11px] tracking-[0.08em] text-muted-foreground">
            {platform.format}
          </span>
        </div>
        <p className="mt-1.75 text-sm leading-[1.6] text-muted-foreground">
          {platform.description}
        </p>
        <PlatformDownloadCount platform={platform.id} />
      </div>
      <ActionAnchor
        href={platform.href}
        variant={platform.variant}
        className="px-4.5 max-[481px]:col-start-2 max-[481px]:justify-self-stretch"
        aria-label={`Download ${platform.title} ${platform.format}`}
      >
        Download <ArrowDownIcon size={18} />
      </ActionAnchor>
    </div>
  );
}

export function Download() {
  return (
    <section id="download" className="py-24 max-[800px]:py-15" aria-labelledby="download-title">
      <PageShell className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-[clamp(32px,6vw,88px)] max-[951px]:grid-cols-1 max-[951px]:gap-8">
        <div>
          <SectionHeading
            id="download-title"
            eyebrow="Free & open source"
            description="Download Aftertone for Android or iOS. No account, no subscription."
            descriptionClassName="max-w-105"
          >
            Take the words
            <br className="max-[1101px]:hidden" /> with you.
          </SectionHeading>
          <DownloadCountsSummary />
        </div>

        <div>
          {platforms.map((platform) => (
            <DownloadPlatformRow key={platform.id} platform={platform} />
          ))}

          <div className="flex flex-wrap gap-x-6 gap-y-3.5 border-t border-border pt-5.5 text-xs/normal text-muted-foreground">
            <Link
              href={routes.download}
              scroll={false}
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              All releases, changelogs & checksums <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </PageShell>
    </section>
  );
}

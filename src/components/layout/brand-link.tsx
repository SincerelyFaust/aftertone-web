import Link from "next/link";

import { AppImage } from "@/components/ui/app-image";

import { routes } from "@/config/routes";

type BrandLinkProps = { onNavigate?: () => void };

export function BrandLink({ onNavigate }: BrandLinkProps) {
  return (
    <Link
      href={routes.home}
      onClick={onNavigate}
      className="inline-flex w-[clamp(126px,14vw,172px)] shrink-0 items-center"
      aria-label="Aftertone – home"
    >
      <AppImage
        src="/images/branding/aftertone-logotype-light.svg"
        width={874}
        height={148}
        alt="Aftertone"
        className="block h-auto w-full dark:hidden"
        loading="eager"
      />
      <AppImage
        src="/images/branding/aftertone-logotype-dark.svg"
        width={874}
        height={148}
        alt="Aftertone"
        className="hidden h-auto w-full dark:block"
        loading="eager"
      />
    </Link>
  );
}

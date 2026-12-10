import Link from "next/link";

import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";

import { BrandLink } from "@/components/layout/brand-link";
import { PageShell } from "@/components/layout/page-shell";

import { externalRoutes, navigationLinks, redirectRoutes, routes } from "@/config/routes";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <PageShell className="flex items-center justify-between gap-6 py-10 max-[800px]:flex-wrap">
        <div>
          <BrandLink />
          <p className="mt-2.5 text-xs/normal text-muted-foreground">{site.tagline}</p>
        </div>
        <nav
          className="flex flex-wrap gap-5.5 text-[13px] max-[481px]:w-full max-[481px]:gap-4"
          aria-label="Footer navigation"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              className="hover:text-primary"
              href={link.href}
              scroll={link.href !== routes.download}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          className="inline-flex items-center gap-2 text-[13px] hover:text-primary"
          href={redirectRoutes.repository}
        >
          <GithubLogoIcon size={23} aria-hidden="true" /> Source code
        </a>
      </PageShell>
      <PageShell className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-border py-4.75 text-[11px] leading-[1.6] text-muted-foreground">
        <p>© 2026 Marin Heđeš · Open source, made for music.</p>
        <p>
          Lyrics and metadata by{" "}
          <Link
            className="underline underline-offset-2 hover:text-primary"
            href={externalRoutes.lrclib}
          >
            LRCLIB
          </Link>
          . Lyrics belong to their respective rights holders.
        </p>
      </PageShell>
    </footer>
  );
}

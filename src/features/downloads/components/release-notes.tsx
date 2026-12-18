import { FileTextIcon } from "@phosphor-icons/react/dist/ssr/FileText";
import Markdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";

import { EmptySection } from "@/components/ui/state-view";

import {
  redirectRoutes,
  releaseAssetPath,
  releaseAssetPathPrefix,
  routes,
  sourceArchivePathPrefix,
} from "@/config/routes";
import { site } from "@/config/site";

import type { Release } from "@/services/downloads/types";

type ReleaseNotesProps = {
  release: Release;
  releases: readonly Release[];
};

function resolveMarkdownUrl(value: string, releases: readonly Release[]): string {
  if (value.startsWith("#")) return value;
  const safe = defaultUrlTransform(value);
  if (!safe) return "";
  try {
    const url = new URL(safe, `${site.repository}/blob/main/`);
    if (url.protocol !== "https:" && url.protocol !== "http:" && url.protocol !== "mailto:")
      return "";
    const repository = new URL(site.repository);
    const path = url.pathname.toLowerCase();
    const releasePath = `${repository.pathname.toLowerCase()}/releases`;
    if (url.origin === repository.origin) {
      const repositoryPath = repository.pathname.toLowerCase();
      if (path === repositoryPath || path === `${repositoryPath}/`)
        return `${redirectRoutes.repository}${url.search}${url.hash}`;
      if (path === `${releasePath}/latest/download/aftertone.apk`)
        return `${redirectRoutes.android}${url.search}${url.hash}`;
      if (path === `${releasePath}/latest/download/aftertone.ipa`)
        return `${redirectRoutes.ios}${url.search}${url.hash}`;
      if (path.startsWith(releaseAssetPathPrefix.toLowerCase())) return releaseAssetPath(url.href);
      if (path.startsWith(sourceArchivePathPrefix.toLowerCase())) {
        return `${redirectRoutes.sourceArchiveBase}/${url.pathname.slice(sourceArchivePathPrefix.length)}${url.search}${url.hash}`;
      }
      if (path === releasePath || path === `${releasePath}/`) return routes.download;
      if (path === `${releasePath}/latest`) return `${routes.download}#latest`;
      if (path.startsWith(`${releasePath}/tag/`)) {
        const tag = decodeURIComponent(url.pathname.slice(releasePath.length + 5));
        const release = releases.find((item) => item.tag === tag);
        return release ? `${routes.download}#release-${release.id}` : routes.download;
      }
    }
    return url.href;
  } catch {
    return "";
  }
}

export function ReleaseNotes({ release, releases }: ReleaseNotesProps) {
  if (!release.body.trim()) {
    return <EmptySection icon={<FileTextIcon />} message="No release notes were provided." />;
  }

  return (
    <div className="min-w-0 space-y-4 text-sm leading-[1.75] wrap-anywhere text-muted-foreground sm:text-base [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-3 [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:text-foreground [&_code]:rounded-sm [&_code]:bg-surface-inset [&_code]:px-1 [&_h4]:mt-6 [&_h4]:text-xl [&_h4]:font-semibold [&_h4]:tracking-tight [&_h4]:text-foreground [&_h5]:mt-5 [&_h5]:text-lg [&_h5]:font-semibold [&_h5]:tracking-tight [&_h5]:text-foreground [&_h6]:font-semibold [&_h6]:text-foreground [&_hr]:border-border [&_li]:my-1 [&_li::marker]:text-primary [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-surface-inset [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_strong]:font-semibold [&_strong]:text-foreground [&_table]:w-full [&_td]:border [&_td]:border-border [&_td]:p-2 [&_th]:border [&_th]:border-border [&_th]:p-2 [&_ul]:list-disc [&_ul]:pl-5 [&>h4:first-child]:mt-0 [&>h5:first-child]:mt-0">
      <Markdown
        remarkPlugins={[remarkGfm]}
        remarkRehypeOptions={{ clobberPrefix: `release-${release.id}-` }}
        urlTransform={(url) => resolveMarkdownUrl(url, releases)}
        components={{
          h1: ({ children }) => <h4>{children}</h4>,
          h2: ({ children }) => <h4>{children}</h4>,
          h3: ({ children }) => <h5>{children}</h5>,
          h4: ({ children }) => <h5>{children}</h5>,
          h5: ({ children }) => <h6>{children}</h6>,
          // Avoid downloading third-party images until the visitor chooses to open them.
          img: ({ src, alt }) =>
            typeof src === "string" && src ? (
              <a href={src}>{alt || "View release image"}</a>
            ) : (
              <span>{alt}</span>
            ),
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {release.body}
      </Markdown>
    </div>
  );
}

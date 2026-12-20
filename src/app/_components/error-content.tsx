import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";

import { pageShellClassName } from "@/components/layout/page-shell";
import { ActionLink } from "@/components/ui/action-link";
import { EmptyStateArt, ErrorStateArt } from "@/components/ui/state-art";
import { StateRetryButton } from "@/components/ui/state-retry-button";
import { StateView, stateActionClassName } from "@/components/ui/state-view";

import { routes } from "@/config/routes";

import { cn } from "@/lib/utils";

export type ErrorPageProps = Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>;

type ErrorContentProps = Readonly<{
  heading: string;
  description: string;
  notFound?: boolean;
  onRetry?: () => void;
}>;

export function ErrorContent({
  heading,
  description,
  notFound = false,
  onRetry,
}: ErrorContentProps) {
  return (
    <section className={cn(pageShellClassName, "grid min-h-[60vh] place-items-center py-12")}>
      <StateView
        artwork={notFound ? <EmptyStateArt icon={<MagnifyingGlassIcon />} /> : <ErrorStateArt />}
        headingAs="h1"
        title={heading}
        description={description}
      >
        {onRetry && <StateRetryButton onRetry={onRetry} />}
        <ActionLink
          href={routes.home}
          variant={onRetry ? "outline" : "primary"}
          className={stateActionClassName}
        >
          Back to home
        </ActionLink>
      </StateView>
    </section>
  );
}

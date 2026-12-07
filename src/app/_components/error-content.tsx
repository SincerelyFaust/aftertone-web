import { pageShellClassName } from "@/components/layout/page-shell";
import { ActionLink, actionVariants } from "@/components/ui/action-link";

import { routes } from "@/config/routes";

import { cn } from "@/lib/utils";

export type ErrorPageProps = Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>;

type ErrorContentProps = Readonly<{
  eyebrow: string;
  heading: string;
  description: string;
  onRetry?: () => void;
}>;

export function ErrorContent({ eyebrow, heading, description, onRetry }: ErrorContentProps) {
  return (
    <section className={cn(pageShellClassName, "min-h-[60vh] py-27.5")}>
      <p className="text-[11px] leading-normal font-bold tracking-[0.17em] text-primary uppercase">
        {eyebrow}
      </p>
      <h1 className="mt-4 text-[clamp(36px,6vw,66px)] font-bold tracking-[-0.06em]">{heading}</h1>
      <p className="mt-4 text-muted-foreground">{description}</p>
      <div className="mt-7.5 flex flex-wrap items-center gap-x-5.5 gap-y-4.5 max-[481px]:mt-5.75 max-[481px]:gap-3.75">
        <ActionLink href={routes.home}>Back to home</ActionLink>
        {onRetry && (
          <button
            type="button"
            className={actionVariants({ variant: "outline" })}
            onClick={onRetry}
          >
            Try again
          </button>
        )}
      </div>
    </section>
  );
}

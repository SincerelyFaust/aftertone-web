import { cn } from "@/lib/utils";

type ActivityIndicatorProps = {
  className?: string;
  label?: string;
};

// Matches Flutter's AppActivityIndicator: three bars, 17% width and 10% spacing.
export function ActivityIndicator({ className, label = "Loading" }: ActivityIndicatorProps) {
  return (
    <span
      role="status"
      className={cn(
        "inline-flex size-6 shrink-0 items-center justify-center align-middle text-primary",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="flex size-full items-center justify-center gap-[10%]">
        <span className="h-full w-[17%] rounded-full bg-current motion-safe:animate-activity-bar motion-reduce:scale-y-[0.42]" />
        <span className="h-full w-[17%] rounded-full bg-current motion-safe:animate-activity-bar motion-safe:[animation-delay:-600ms] motion-reduce:scale-y-[0.86]" />
        <span className="h-full w-[17%] rounded-full bg-current motion-safe:animate-activity-bar motion-safe:[animation-delay:-300ms] motion-reduce:scale-y-[0.62]" />
      </span>
    </span>
  );
}

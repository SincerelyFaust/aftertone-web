import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const pageShellClassName = "mx-auto w-full max-w-360 px-[clamp(20px,6.7vw,104px)]";

type PageShellProps = ComponentProps<"div">;

export function PageShell({ className, ...props }: PageShellProps) {
  return <div className={cn(pageShellClassName, className)} {...props} />;
}

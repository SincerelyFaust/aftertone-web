import type { ComponentProps } from "react";

import Link from "next/link";

import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const actionVariants = cva(
  "inline-flex items-center justify-center gap-3 rounded-full border border-transparent text-sm/normal font-[650] whitespace-nowrap transition-[background,color,transform] duration-200 hover:-translate-y-0.5 active:translate-y-0",
  {
    variants: {
      variant: {
        primary: "bg-brand-lime text-brand-ink hover:bg-[#d5ff96]",
        outline: "border-border bg-transparent text-foreground hover:border-primary hover:bg-muted",
        ghost: "hover:bg-muted",
      },
      size: {
        default: "min-h-12 px-5.75 py-3",
        large: "min-h-15 px-6.25 py-3.75 text-base/normal",
        small: "min-h-10.5 px-4.75 py-2.25",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ActionLinkProps = ComponentProps<typeof Link> & VariantProps<typeof actionVariants>;

export function ActionLink({ className, variant, size, ...props }: ActionLinkProps) {
  return <Link className={cn(actionVariants({ variant, size }), className)} {...props} />;
}

type ActionAnchorProps = ComponentProps<"a"> & VariantProps<typeof actionVariants>;

export function ActionAnchor({ className, variant, size, ...props }: ActionAnchorProps) {
  return <a className={cn(actionVariants({ variant, size }), className)} {...props} />;
}

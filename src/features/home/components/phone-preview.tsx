import { AppImage } from "@/components/ui/app-image";

import type { ScreenshotId } from "@/features/home/data/screenshots";

import { cn } from "@/lib/utils";

type PhonePreviewProps = {
  screenshot: ScreenshotId;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

const themes = ["light", "dark"] as const;

export function PhonePreview({
  screenshot,
  alt,
  sizes,
  className,
  eager = false,
}: PhonePreviewProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[34px] border border-[#676b60] bg-[linear-gradient(145deg,#42453d,#101113_45%,#2d302a)] p-1.75 shadow-[0_0_0_2px_#1c2019,0_24px_55px_#0005,inset_0_0_0_2px_#151714] [&_img]:rounded-[27px]",
        className,
      )}
    >
      {themes.map((theme) => (
        <AppImage
          key={theme}
          src={`/images/screenshots/${theme}/${screenshot}.webp`}
          alt={alt}
          width={1206}
          height={2622}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className={cn(
            "h-auto w-full bg-background",
            theme === "light" ? "block dark:hidden" : "hidden dark:block",
          )}
        />
      ))}
    </div>
  );
}

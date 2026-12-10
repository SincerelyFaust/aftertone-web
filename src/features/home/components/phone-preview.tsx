import { AppImage } from "@/components/ui/app-image";

import { cn } from "@/lib/utils";

type PhonePreviewProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

export function PhonePreview({ src, alt, sizes, className, eager = false }: PhonePreviewProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[34px] border border-[#676b60] bg-[linear-gradient(145deg,#42453d,#101113_45%,#2d302a)] p-1.75 shadow-[0_0_0_2px_#1c2019,0_24px_55px_#0005,inset_0_0_0_2px_#151714] [&_img]:rounded-[27px]",
        className,
      )}
    >
      <AppImage
        src={src}
        alt={alt}
        width={1284}
        height={2778}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className="block h-auto w-full bg-brand-ink"
      />
    </div>
  );
}

import { PageShell } from "@/components/layout/page-shell";

import { ScreenshotCarousel } from "@/features/home/components/screenshot-carousel";
import { SectionHeading } from "@/features/home/components/section-heading";

export function ScreenshotGallery() {
  return (
    <section
      id="features"
      className="border-t border-border pt-22 pb-19.5 max-[800px]:py-15"
      aria-labelledby="gallery-title"
    >
      <PageShell>
        <div className="mx-auto max-w-190 text-center">
          <SectionHeading
            id="gallery-title"
            eyebrow="Inside Aftertone"
            description="Discover, read, collect and share. Everything you need, nothing you don’t."
          >
            Less noise. More music.
          </SectionHeading>
        </div>
        <ScreenshotCarousel />
      </PageShell>
    </section>
  );
}

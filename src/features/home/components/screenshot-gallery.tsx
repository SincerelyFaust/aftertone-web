import { SectionHeading } from "@/components/layout/section-heading";

import { HomeSection } from "@/features/home/components/home-section";
import { ScreenshotCarousel } from "@/features/home/components/screenshot-carousel";

export function ScreenshotGallery() {
  return (
    <HomeSection
      id="features"
      headingId="gallery-title"
      layout="stacked"
      className="border-t border-border"
    >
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
    </HomeSection>
  );
}

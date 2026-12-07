import { About } from "@/features/home/components/about";
import { Download } from "@/features/home/components/downloads";
import { Hero } from "@/features/home/components/hero";
import { ScreenshotGallery } from "@/features/home/components/screenshot-gallery";
import { ShareStudio } from "@/features/home/components/share-studio";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ShareStudio />
      <ScreenshotGallery />
      <About />
      <Download />
    </>
  );
}

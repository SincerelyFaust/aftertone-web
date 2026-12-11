import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";

import { HomeSection } from "@/features/home/components/home-section";
import { PhonePreview } from "@/features/home/components/phone-preview";

import { routes } from "@/config/routes";

const steps = [
  {
    title: "Select your lines",
    description: "Choose the lyrics you want to keep from the lyrics reader or your library.",
  },
  {
    title: "Make them yours",
    description:
      "Explore eight layouts, eight colour palettes and three formats. Adjust text size, style and album attribution.",
  },
  {
    title: "Save or share",
    description: "Preview your design, save it to your photo library or share it as an image.",
  },
] as const;

export function ShareStudio() {
  return (
    <HomeSection
      id="share-studio"
      headingId="studio-title"
      layout="split"
      spacing="custom"
      className="overflow-hidden border-t border-border [background:radial-gradient(ellipse_at_6%_10%,var(--hero-glow),transparent_38%),var(--surface-section)]"
      contentClassName="grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-16 py-16 max-[1101px]:gap-10 max-[800px]:grid-cols-1 max-[800px]:gap-10 max-[800px]:py-12"
    >
      <div>
        <SectionHeading
          id="studio-title"
          eyebrow="Share Studio"
          description="Some lines deserve more than a screenshot. Turn the lyrics that stay with you into a card that feels like you."
        >
          Turn your favourite lyrics into a visual.
        </SectionHeading>
        <ol className="mt-8 divide-y divide-border border-y border-border">
          {steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-4 py-4">
              <span
                aria-hidden="true"
                className="pt-0.5 text-xs font-semibold text-primary tabular-nums"
              >
                0{index + 1}
              </span>
              <div>
                <h3 className="font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <ActionLink href={routes.download} variant="outline" scroll={false} className="mt-7">
          Get creative <ArrowRightIcon size={18} />
        </ActionLink>
      </div>
      <div className="flex min-w-0 items-center justify-center">
        <PhonePreview
          src="/images/screenshots/share-studio.webp"
          sizes="(max-width: 481px) 220px, (max-width: 800px) 246px, 262px"
          alt="Aftertone Share Studio editor showing a square lyric card preview, colour swatches, format and text size controls"
          className="w-70 max-w-full max-[800px]:w-65 max-[481px]:w-58.5"
        />
      </div>
    </HomeSection>
  );
}

import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";

export function PricingTeaser() {
  return (
    <Section id="pricing" tone="white" aria-labelledby="pricing-teaser-title" className="lg:py-28">
      <Container className="flex flex-col items-start gap-7 rounded-card bg-ink px-5.5 py-7 sm:px-9 sm:py-10 md:flex-row md:items-end md:justify-between md:gap-10 lg:px-12 lg:py-11">
        <div>
          <p className="text-[15px] text-cream/80">Pricing</p>
          <h2 id="pricing-teaser-title" className="mt-2 max-w-[22ch] font-display text-[clamp(1.875rem,1.4rem+1.8vw,2.75rem)] leading-[1.02] text-cream">
            A one-time setup, then a monthly price per location.
          </h2>
          <p className="mt-3.5 max-w-[520px] text-base leading-normal text-cream/85 md:text-[17px]">
            We visit your restaurant and turn the way your team already works into your first courses. Then your whole
            team trains in baysics.
          </p>
        </div>
        <ButtonLink href="/pricing" variant="white" arrow className="flex-none">
          See pricing
        </ButtonLink>
      </Container>
    </Section>
  );
}

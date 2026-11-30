import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { Cta } from "@/components/landing/Cta";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { PricingTeaser } from "@/components/landing/PricingTeaser";
import { Problems } from "@/components/landing/Problems";
import { Security } from "@/components/landing/Security";
import { Setup } from "@/components/landing/Setup";
import { Turnover } from "@/components/landing/Turnover";
import { JsonLd } from "@/components/site/JsonLd";
import { FaqSection } from "@/components/ui/FaqSection";
import { landingFaqs } from "@/lib/content";
import { faqSchema, softwareSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Features />
      <Turnover />
      <Security />
      <Setup />
      <PricingTeaser />
      <FaqSection
        title={
          <>
            Questions
            <br />
            owners ask.
          </>
        }
        items={landingFaqs}
      />
      <Cta />
      <JsonLd data={[softwareSchema, faqSchema(landingFaqs)]} />
    </>
  );
}

import type { ReactNode } from "react";
import { Faq } from "@/components/ui/Faq";
import { Container, Section } from "@/components/ui/Section";
import type { Faq as FaqItem } from "@/lib/content";
import { site } from "@/lib/site";

type Props = { title: ReactNode; items: FaqItem[]; tone?: "paper" | "white"; id?: string };

export function FaqSection({ title, items, tone = "paper", id = "faq" }: Props) {
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-title`}>
      <Container className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-18">
        <div>
          <h2 id={`${id}-title`} className="font-display text-h2">
            {title}
          </h2>
          <p className="mt-4.5 text-lead text-ink-soft">
            Something else?{" "}
            <a href={site.whatsapp} className="text-ink underline underline-offset-4 hover:text-tomato">
              Message us on WhatsApp
            </a>{" "}
            and a person answers.
          </p>
        </div>
        <Faq items={items} />
      </Container>
    </Section>
  );
}

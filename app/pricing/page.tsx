import { pageMetadata } from "@/lib/metadata";
import { Icon, type IconName } from "@/components/icons/Icon";
import { JsonLd } from "@/components/site/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { ButtonA, ButtonLink } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { FaqSection } from "@/components/ui/FaqSection";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { SetupTimeline } from "@/components/ui/SetupTimeline";
import { pricingFaqs } from "@/lib/content";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Pricing for restaurant training software",
  socialTitle: "baysics pricing · One setup, then one price per location",
  description:
    "baysics pricing: a one-time setup fee where we visit your restaurant and build your first courses, then one monthly price per location for your whole team. No per-user fees.",
  path: "/pricing",
});

const plans = [
  {
    step: 1,
    kicker: "Once, to get started",
    name: "Setup",
    unit: "one time, per restaurant",
    body: "We come to your restaurant and build your first courses from what your team already does.",
    items: [
      "We watch how your shifts run, front and back of house",
      "Your recipes and routines become courses for each role",
      "Quizzes, read-and-sign policies and due dates set up",
      "Your team invited and ready on day one",
    ],
  },
  {
    step: 2,
    kicker: "Every month after",
    name: "baysics",
    unit: "per location, per month",
    body: "Everything your team needs to learn your standards and keep them.",
    items: [
      "Recipes and procedures, step by step",
      "Courses with short videos and quizzes",
      "Read-and-sign policies",
      "Progress by person, role and location",
    ],
  },
];

const included: { icon: IconName; title: string; body: string }[] = [
  { icon: "globe", title: "English and Spanish", body: "Every screen and recipe" },
  { icon: "lock", title: "Private recipes", body: "Access by role, copying blocked" },
  { icon: "users", title: "Every role", body: "Kitchen, floor, bar and managers" },
  { icon: "chat", title: "A real person", body: "Help on WhatsApp and email" },
];

function Plan({ plan }: { plan: (typeof plans)[number] }) {
  return (
    <div className="px-5.5 py-7 sm:px-8 lg:px-11 lg:pt-11 lg:pb-10">
      <p className="inline-flex items-center gap-2.5 text-sm text-ink-soft">
        <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-ink text-[13px] text-cream">
          {plan.step}
        </span>
        {plan.kicker}
      </p>
      <h2 className="mt-4 text-[28px] leading-tight">{plan.name}</h2>
      <p className="mt-5.5 flex flex-wrap items-baseline gap-x-2.5 rounded-2xl bg-paper px-5.5 py-5">
        <span className="text-4xl leading-none tracking-[-0.01em] sm:text-[44px]">[$X]</span>
        <span className="text-[15px] text-ink-soft">{plan.unit}</span>
      </p>
      <p className="mt-4.5 text-base leading-normal text-ink-soft">{plan.body}</p>
      <CheckList items={plan.items} size="sm" className="mt-4.5" />
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <section aria-labelledby="pricing-title" className="px-5 pt-14 sm:px-7 md:pt-20 lg:px-10 lg:pt-24">
        <Container className="grid items-end gap-5 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <h1 id="pricing-title" className="font-display text-[clamp(2.75rem,1.6rem+4vw,4.75rem)] leading-[0.95]">
            Simple pricing.
            <br />
            We build it with you.
          </h1>
          <p className="text-lead text-ink-soft">
            One setup fee to turn the way your restaurant already works into training. Then one monthly price per
            location, for your whole team.
          </p>
        </Container>
      </section>

      <section aria-label="What you pay" className="mt-10 px-5 sm:px-7 md:mt-14 lg:px-10">
        <Container className="overflow-hidden rounded-panel bg-white shadow-[0_0_0_1px_var(--color-line),0_40px_80px_-60px_rgb(55_8_8/0.45)]">
          <div className="grid md:grid-cols-[1fr_64px_1fr]">
            <Plan plan={plans[0]} />
            <div aria-hidden="true" className="relative grid h-14 place-items-center md:h-auto">
              <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-line-strong md:inset-x-auto md:inset-y-0 md:left-1/2 md:border-t-0 md:border-l" />
              <span className="relative grid size-12 place-items-center rounded-full bg-yolk text-ink">
                <Icon name="plus" size={22} />
              </span>
            </div>
            <Plan plan={plans[1]} />
          </div>
          <div className="flex flex-col items-start gap-4 border-t border-line bg-paper px-5.5 py-5.5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-11">
            <p className="text-[15px] text-ink-soft">
              Prices in [currency], before tax. Not sure yet? See it with your own recipe first.
            </p>
            <ButtonLink href="/demo" arrow className="flex-none">
              Book a demo
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section aria-labelledby="included-title" className="mt-6 px-5 sm:px-7 lg:px-10">
        <Container>
          <h2 id="included-title" className="sr-only">
            Included with every plan
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((it) => (
              <li key={it.title} className="flex items-center gap-3.5 rounded-card border border-line bg-white p-5 text-[15px] leading-snug">
                <span className="grid size-10 flex-none place-items-center rounded-full bg-paper text-ink">
                  <Icon name={it.icon} size={20} weight={1.7} />
                </span>
                <span>
                  <span className="block">{it.title}</span>
                  <span className="block text-sm text-ink-soft">{it.body}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-[15px] text-ink-soft">
            <Badge>Coming soon</Badge>
            Scheduling, attendance and payroll.
          </p>
        </Container>
      </section>

      <Section aria-labelledby="setup-title">
        <Container>
          <SectionHeading
            id="setup-title"
            title="What the setup looks like."
            lead="You keep running the restaurant. We turn it into training, in about a week from our visit."
          />
          <SetupTimeline />
        </Container>
      </Section>

      <FaqSection
        tone="white"
        title={
          <>
            Pricing
            <br />
            questions.
          </>
        }
        items={pricingFaqs}
      />

      <section aria-labelledby="pricing-cta-title" className="px-3 py-18 sm:px-7 md:py-24 lg:px-10 lg:py-28">
        <Container className="flex flex-col items-start gap-8 rounded-panel bg-ink px-5.5 py-11 text-cream md:px-12 md:py-14 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-16">
          <div>
            <h2 id="pricing-cta-title" className="font-display text-[clamp(2.375rem,1.6rem+2.6vw,3.5rem)] leading-none">
              See it with your
              <br />
              own recipe.
            </h2>
            <p className="mt-3.5 max-w-[480px] text-lg leading-normal text-cream/85">
              A 30-minute call. We show you baysics for your team and walk you through setup and pricing.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <ButtonLink href="/demo" variant="white" arrow>
              Book a demo
            </ButtonLink>
            <ButtonA href={site.whatsapp} variant="ghost">
              WhatsApp us
            </ButtonA>
          </div>
        </Container>
      </section>

      <JsonLd
        data={[
          faqSchema(pricingFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
        ]}
      />
    </>
  );
}

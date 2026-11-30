import { pageMetadata } from "@/lib/metadata";
import { DemoForm } from "@/components/demo/DemoForm";
import { JsonLd } from "@/components/site/JsonLd";
import { FaqSection } from "@/components/ui/FaqSection";
import { demoFaqs } from "@/lib/content";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Book a demo of the restaurant LMS",
  socialTitle: "Book a 30-minute baysics demo",
  description:
    "Book a free 30-minute demo of baysics. See your own recipe or process as restaurant training, in English and Spanish. We reply within one working day.",
  path: "/demo",
});

const steps = [
  { title: "Tell us about your restaurant", body: "Just the basics, in the form." },
  { title: "Pick a time", body: "We email you a few times that suit you." },
  { title: "30 minutes on video", body: "We show baysics for your team and walk you through setup and pricing." },
];

export default function DemoPage() {
  return (
    <>
      <section
        aria-labelledby="demo-title"
        className="mx-auto grid max-w-[75rem] items-start gap-8 px-5 pt-8 pb-18 sm:px-7 md:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-18 lg:px-10 lg:pt-20 lg:pb-28"
      >
        <div>
          <p className="mb-5.5 inline-flex h-7.5 items-center gap-2 rounded-full bg-white px-3 text-[13px] shadow-ring">
            <span aria-hidden="true" className="size-2 rounded-full bg-agave" />
            We reply within one working day
          </p>
          <h1 id="demo-title" className="font-display text-[clamp(2.75rem,1.6rem+4vw,4.5rem)] leading-[0.95]">
            Book a 30-minute demo.
          </h1>
          <p className="mt-5 max-w-[470px] text-lead text-ink-soft">
            See baysics with one of your own recipes or processes. Nothing to prepare and nothing to install.
          </p>
          <ol className="mt-9 hidden md:block">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[40px_1fr] gap-3.5 border-t border-line py-4.5">
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-ink text-sm text-cream">
                  {i + 1}
                </span>
                <div>
                  <h2 className="text-lg">{s.title}</h2>
                  <p className="mt-1 text-[15px] leading-normal text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <DemoForm />
      </section>

      <FaqSection
        tone="white"
        title={
          <>
            Before you
            <br />
            book.
          </>
        }
        items={demoFaqs}
      />

      <JsonLd
        data={[
          faqSchema(demoFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Book a demo", path: "/demo" },
          ]),
        ]}
      />
    </>
  );
}

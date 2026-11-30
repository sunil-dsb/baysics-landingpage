import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center md:py-36">
      <h1 className="font-display text-h2">We couldn&apos;t find that page.</h1>
      <p className="mt-4 text-lead text-ink-soft">The link may be old, or the page moved. Try the home page or book a demo.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <ButtonLink href="/" variant="outline">
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/demo" arrow>
          Book a demo
        </ButtonLink>
      </div>
    </section>
  );
}

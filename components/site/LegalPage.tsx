import type { ReactNode } from "react";

/** Simple text page used for the privacy policy and terms. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-[42rem] px-5 py-16 md:py-24">
      <h1 className="font-display text-h2">{title}</h1>
      <div className="mt-8 space-y-4 text-base leading-relaxed text-ink-soft [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-h4 [&_h2]:text-ink">
        {children}
      </div>
    </article>
  );
}

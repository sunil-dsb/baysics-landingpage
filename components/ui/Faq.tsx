import type { Faq as FaqItem } from "@/lib/content";

/**
 * Accordion built on native <details>/<summary>: it works without
 * JavaScript, is announced correctly by screen readers, and answers stay
 * in the HTML for search engines and find-in-page. `name` makes the group
 * exclusive (opening one closes the others) in current browsers.
 */
export function Faq({ items, name = "faq" }: { items: FaqItem[]; name?: string }) {
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => (
        <details key={item.q} name={name} open={i === 0} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 rounded-xl border border-line bg-white px-4.5 py-4 text-left text-base text-ink transition-colors hover:border-line-strong md:px-6.5 md:py-5 md:text-xl [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span aria-hidden="true" className="relative grid size-8 flex-none place-items-center rounded-full bg-sand">
              <span className="absolute h-px w-3 bg-ink" />
              <span className="absolute h-3 w-px bg-ink transition-transform duration-300 group-open:scale-y-0 motion-reduce:transition-none" />
            </span>
          </summary>
          <p className="mx-4.5 mt-3 mb-4.5 text-base leading-normal text-ink-soft md:mx-6.5">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

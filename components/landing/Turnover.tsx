import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Section";
import { stats } from "@/lib/content";
import { cn } from "@/lib/cn";

const without = [
  "A manager re-teaches the basics, shift after shift",
  "Mistakes during service while the new hire learns",
  "Remakes and wasted food",
  "Guests notice the dish or the service is different",
];
const withBaysics = [
  "Training is ready on day one, so managers teach less",
  "New hires are ready before their first shift",
  "Fewer remakes and less food waste",
  "The same quality on every shift",
];

const tickerItems = [
  { label: "Recipes", img: "/images/food-avocado.webp", w: 360, h: 257 },
  { label: "Courses", img: "/images/food-egg.webp", w: 360, h: 206 },
  { label: "Read and sign", img: "/images/food-broccoli.webp", w: 360, h: 313 },
  { label: "Progress", img: "/images/food-orange.webp", w: 360, h: 246 },
  { label: "Ask anything", img: "/images/food-chicken.webp", w: 360, h: 310 },
  { label: "English and Spanish", img: "/images/food-banana.webp", w: 360, h: 280 },
];

export function Turnover() {
  return (
    <>
      <section aria-labelledby="turnover-title" className="bg-ink px-5 py-16 text-cream sm:px-7 md:py-20 lg:px-10">
        <Container>
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-14">
            <div>
              <h2 id="turnover-title" className="font-display text-h2 text-balance-safe">
                Turnover is the real cost.
              </h2>
              <p className="mt-4 max-w-[28rem] text-base leading-snug text-cream/80 md:text-lg">
                Every time someone leaves, the next person learns your standards from scratch. In Canada, that happens
                a lot.
              </p>
            </div>
            <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-3">
              {stats.map((s, i) => (
                <Reveal key={s.value} delay={i * 0.04} className="flex flex-col">
                  <dt className="order-2 mt-2.5 text-[15px] leading-snug">{s.label}</dt>
                  <dd className="order-1 font-display text-[2.5rem] leading-[0.95] text-yolk md:text-[3.25rem]">
                    {s.value}
                  </dd>
                  <dd className="order-3 mt-2 text-xs text-cream/80">{s.source}</dd>
                </Reveal>
              ))}
            </dl>
          </div>

          <div className="mt-8 grid gap-3 md:mt-11 md:grid-cols-2">
            {[
              { title: "Every time someone leaves", items: without, on: false },
              { title: "With baysics", items: withBaysics, on: true },
            ].map((col) => (
              <div
                key={col.title}
                className={cn(
                  "rounded-card border px-5.5 py-5 md:px-6.5 md:py-5.5",
                  col.on ? "border-cream bg-cream text-ink" : "border-cream/15 bg-cream/5",
                )}
              >
                <h3 className="text-[15px] opacity-90">{col.title}</h3>
                <ul className="mt-3">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className={cn(
                        "border-t py-2.25 text-base leading-snug",
                        col.on ? "border-line" : "border-cream/15",
                      )}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Decorative marquee. Everything it says is said elsewhere on the page. */}
      <div aria-hidden="true" className="overflow-hidden bg-tomato py-5 text-cream md:py-6.5">
        <div className="flex w-max animate-marquee items-center font-display text-[26px] leading-none whitespace-nowrap motion-reduce:animate-none md:text-4xl">
          {[0, 1].map((copy) =>
            tickerItems.map((t) => (
              <span key={`${copy}-${t.label}`} className="flex items-center">
                <span className="mr-7.5">{t.label}</span>
                <Image
                  src={t.img}
                  alt=""
                  width={t.w}
                  height={t.h}
                  sizes="56px"
                  loading="lazy"
                  className="mr-7.5 h-7.5 w-auto drop-shadow-[0_6px_6px_rgb(0_0_0/0.18)] md:h-10"
                />
              </span>
            )),
          )}
        </div>
      </div>
    </>
  );
}

import Image from "next/image";
import { ButtonA, ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

const notes = [
  { big: "On-site", small: "we visit and build your first courses with you" },
  { big: "EN + ES", small: "for every recipe, course and screen" },
  { big: "Private", small: "only your team can open your recipes" },
];

export function Cta() {
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-18 sm:px-7 md:pb-24 lg:px-10 lg:pb-28">
      <div className="relative isolate mx-auto grid max-w-[80rem] items-center gap-7 overflow-hidden rounded-[20px] bg-tomato px-5.5 py-11 text-white md:rounded-[28px] md:px-10 md:py-14 lg:grid-cols-[1.3fr_1fr] lg:gap-14 lg:px-16 lg:py-18">
        <Image
          src="/images/cta-crew.jpg"
          alt=""
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="-z-20 object-cover object-[62%_100%] md:object-[60%_70%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-tomato/95 via-tomato/88 to-tomato/60 lg:bg-linear-to-r lg:from-[rgb(184_52_26/0.96)] lg:via-tomato/90 lg:via-42% lg:to-tomato/35"
        />
        <div>
          <h2 id="cta-title" className="font-display text-h2">
            Ready for a smoother
            <br />
            Friday night?
          </h2>
          <p className="mt-5 max-w-[480px] text-lead text-white/90">
            Bring one recipe or one process to the demo. We&apos;ll show it to you inside baysics, in English and
            Spanish.
          </p>
          <div className="mt-7.5 flex flex-col gap-2.5 sm:flex-row">
            <ButtonLink href="/demo" variant="white" arrow>
              Book a demo
            </ButtonLink>
            <ButtonA href={site.whatsapp} variant="ghost">
              Message us on WhatsApp
            </ButtonA>
          </div>
        </div>
        <ul className="grid gap-3 md:grid-cols-3 lg:grid-cols-1">
          {notes.map((n) => (
            <li
              key={n.big}
              className="flex items-baseline gap-3.5 rounded-2xl bg-white px-4.5 py-4 text-ink md:flex-col md:gap-1.5 md:px-6.5 md:py-5.5 lg:flex-row lg:gap-4.5"
            >
              <span className="min-w-24 text-2xl leading-tight text-tomato lg:min-w-28">
                {n.big}
              </span>
              <span className="text-base leading-snug text-ink-soft">{n.small}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

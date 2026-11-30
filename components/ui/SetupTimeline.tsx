import { Icon } from "@/components/icons/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { timeline } from "@/lib/content";
import { cn } from "@/lib/cn";

const tones = { lavender: "bg-lavender", sky: "bg-sky", lime: "bg-lime" } as const;

/** Three-stage setup timeline, shared by the landing and pricing pages. */
export function SetupTimeline() {
  return (
    <ol className="relative mt-14 grid gap-7 md:grid-cols-3 md:gap-5 md:before:absolute md:before:inset-x-0 md:before:top-14 md:before:border-t md:before:border-line">
      {timeline.map((stage, i) => (
        <Reveal as="li" key={stage.title} delay={i * 0.05} className="flex flex-col items-start md:items-center">
          <span className="inline-flex h-8.5 items-center rounded-full bg-white px-4 text-sm shadow-ring">
            {stage.when}
          </span>
          <span
            aria-hidden="true"
            className="relative my-4 hidden size-3 rounded-full bg-ink shadow-[0_0_0_4px_var(--color-paper)] md:mb-5.5 md:block"
          />
          <div className={cn("mt-3 w-full flex-1 rounded-panel p-7 md:mt-0", tones[stage.tone])}>
            <h3 className="text-[22px] leading-tight">{stage.title}</h3>
            <ul className="mt-4.5">
              {stage.items.map((item) => (
                <li key={item} className="grid grid-cols-[28px_1fr] items-start gap-2.5 py-2 text-base leading-snug">
                  <span className="mt-px grid size-5.5 place-items-center rounded-full bg-ink text-white">
                    <Icon name="check" size={14} weight={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

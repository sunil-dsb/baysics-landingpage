import Image from "next/image";
import { Icon } from "@/components/icons/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { problems } from "@/lib/content";
import { cn } from "@/lib/cn";

const badge = {
  peach: "bg-peach text-peach-ink",
  sky: "bg-sky text-sky-ink",
  butter: "bg-butter text-butter-ink",
  lime: "bg-lime text-lime-ink",
} as const;

const grid = "md:grid md:grid-cols-[1fr_40px_1fr] md:gap-3 lg:grid-cols-[200px_1fr_56px_1fr]";

export function Problems() {
  return (
    <Section id="problems" aria-labelledby="problems-title">
      <Container>
        <SectionHeading
          id="problems-title"
          title={
            <>
              Your problems.
              <br />
              Fixed with baysics.
            </>
          }
          lead="Kitchen, floor or bar, everyone learns the same way of doing their job. Managers see who is ready before their first shift."
        />

        <div className="mx-auto mt-14 max-w-[70rem]">
          <div aria-hidden="true" className={cn("hidden pb-3 text-[15px] lg:grid", "lg:grid-cols-[200px_1fr_56px_1fr] lg:gap-3")}>
            <span />
            <span className="inline-flex items-center gap-2.5 pl-6 text-peach-ink">
              <span className="grid size-6 place-items-center rounded-full bg-tomato text-white">
                <Icon name="close" size={14} weight={2.6} />
              </span>
              Your problem
            </span>
            <span />
            <span className="inline-flex items-center gap-2.5 pl-6 text-agave">
              <span className="grid size-6 place-items-center rounded-full bg-agave text-white">
                <Icon name="check" size={14} weight={2.6} />
              </span>
              We fix it with baysics
            </span>
          </div>

          <ul className="space-y-3 md:space-y-2.5">
            {problems.map((p) => (
              <Reveal
                as="li"
                key={p.role}
                className={cn("grid gap-2 rounded-[20px] bg-white p-3.5 shadow-ring md:items-stretch md:rounded-none md:bg-transparent md:p-0 md:shadow-none", grid)}
              >
                <div className="flex items-center gap-3.5 pb-1 md:col-span-3 md:mt-4 md:pb-0 lg:col-span-1 lg:mt-0">
                  <span className="relative size-11 flex-none md:size-15">
                    <Image
                      src={p.photo}
                      alt={p.photoAlt}
                      width={60}
                      height={60}
                      sizes="60px"
                      className="size-11 rounded-full object-cover md:size-15"
                    />
                    <span
                      className={cn(
                        "absolute -right-1 -bottom-1 grid size-6.5 place-items-center rounded-full shadow-[0_0_0_3px_var(--color-paper)]",
                        badge[p.tone],
                      )}
                    >
                      <Icon name={p.icon} size={14} />
                    </span>
                  </span>
                  <h3 className="text-[17px]">{p.role}</h3>
                </div>

                <div className="rounded-[14px] bg-rose px-4 py-3.5 md:rounded-card md:px-6 md:py-5.5">
                  <p className="mb-1 text-xs text-peach-ink md:text-[13px] lg:sr-only">Your problem</p>
                  <p className="text-[17px] leading-snug text-rose-ink md:text-xl">{p.problem}</p>
                  <p className="mt-1.5 text-sm leading-normal text-ink-soft md:text-[15px]">{p.problemDetail}</p>
                </div>

                <div aria-hidden="true" className="hidden place-items-center text-ink md:grid">
                  <Icon name="arrow" size={22} />
                </div>

                <div className="rounded-[14px] bg-mint px-4 py-3.5 md:rounded-card md:px-6 md:py-5.5">
                  <p className="mb-1 text-xs text-agave md:text-[13px] lg:sr-only">We fix it with baysics</p>
                  <p className="text-[17px] leading-snug text-mint-ink md:text-xl">{p.fix}</p>
                  <p className="mt-1.5 text-sm leading-normal text-ink-soft md:text-[15px]">{p.fixDetail}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

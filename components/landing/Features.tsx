import { Icon, type IconName } from "@/components/icons/Icon";
import { Badge } from "@/components/ui/Badge";
import { CheckList } from "@/components/ui/CheckList";
import { ProductPreview } from "@/components/landing/ProductPreview";
import { Reveal } from "@/components/motion/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import type { DesktopKey, PhoneKey } from "@/lib/content";
import { cn } from "@/lib/cn";

type Feature = {
  id: string;
  name: string;
  icon: IconName;
  iconTone: string;
  question: string;
  title: [string, string];
  body: string;
  points: string[];
  panel: { tone: "blue" | "agave" | "tomato"; screens: DesktopKey[]; phone?: PhoneKey };
  flip?: boolean;
};

const features: Feature[] = [
  {
    id: "recipes",
    name: "recipes",
    icon: "book",
    iconTone: "bg-sky text-sky-ink",
    question: "What's the standard?",
    title: ["Write it once.", "Everyone does it the same."],
    body: "Recipes, service standards, food-safety rules and checklists in one library, step by step, with photos and video.",
    points: [
      "Recipes, food safety, cleaning, opening and closing",
      "Anyone can search or ask by voice, mid-shift",
      "New and updated recipes are marked for the team",
    ],
    panel: { tone: "blue", screens: ["procedures", "training", "home"], phone: "procedures" },
  },
  {
    id: "training",
    name: "training",
    icon: "cap",
    iconTone: "bg-lime text-lime-ink",
    question: "Who's learned it?",
    title: ["Train every new hire", "the same way."],
    body: "Assign courses and policies. Each person sees what is due for their role, picks up where they left off and signs when it is done.",
    points: [
      "Courses with chapters, short videos and a quiz",
      "Policies to read and sign, again when they change",
      "Due dates on every assignment",
    ],
    panel: { tone: "agave", screens: ["training", "procedures", "home"], phone: "training" },
    flip: true,
  },
  {
    id: "progress",
    name: "manager",
    icon: "chart",
    iconTone: "bg-peach text-peach-ink",
    question: "What needs me today?",
    title: ["See who is ready", "before service starts."],
    body: "One screen for the whole restaurant: training, people and recipes at a glance, by person, course and location.",
    points: [
      "Complete, due and overdue, at a glance",
      "Who has joined and who is still invited",
      "Which recipes are current or due for review",
    ],
    panel: { tone: "tomato", screens: ["home", "team", "training"] },
  },
];

const soon = [
  {
    title: "Attendance",
    body: "Your team clocks in from the same app they train in. Late and missing show up right away.",
  },
  {
    title: "Payroll and scheduling",
    body: "Hours add up as your team clocks in and out, ready to check and export when the pay period closes.",
  },
];

export function Features() {
  return (
    <Section tone="white" aria-labelledby="features-title">
      <Container>
        <SectionHeading
          id="features-title"
          title={
            <>
              Everything your team relies on,
              <br className="hidden md:inline" /> in one app.
            </>
          }
          lead="Real screens from baysics. Use the tabs on each preview to click through it yourself."
        />

        {features.map((f) => (
          <article
            key={f.id}
            id={f.id}
            aria-labelledby={`${f.id}-title`}
            className={cn(
              "mt-16 grid items-center gap-8 md:mt-20 lg:mt-28 lg:gap-18",
              f.flip ? "lg:grid-cols-[1fr_1.25fr]" : "lg:grid-cols-[1.25fr_1fr]",
            )}
          >
            <Reveal variant="scale" className={cn("min-w-0", f.flip && "lg:order-2")}>
              <ProductPreview name={f.name} {...f.panel} />
            </Reveal>
            <Reveal className="min-w-0 md:max-w-xl lg:max-w-none">
              <span className={cn("grid size-13 place-items-center rounded-[14px]", f.iconTone)}>
                <Icon name={f.icon} size={24} weight={1.7} />
              </span>
              <p className="mt-6 text-[15px] text-ink-soft">{f.question}</p>
              <h3 id={`${f.id}-title`} className="mt-2.5 font-display text-h3">
                {f.title[0]}
                <br />
                {f.title[1]}
              </h3>
              <p className="mt-4.5 max-w-[30em] text-base leading-normal text-ink-soft md:text-lg">{f.body}</p>
              <CheckList items={f.points} className="mt-6" />
            </Reveal>
          </article>
        ))}

        <div className="mt-14 grid gap-3 md:mt-24 md:grid-cols-2">
          {soon.map((s) => (
            <div key={s.title} className="rounded-card border border-dashed border-line-strong bg-paper px-7.5 py-7">
              <Badge>Coming soon</Badge>
              <h3 className="mt-3 text-2xl leading-tight">{s.title}</h3>
              <p className="mt-2.5 max-w-[440px] text-base leading-normal text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

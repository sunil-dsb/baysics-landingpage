import { Icon, type IconName } from "@/components/icons/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";

const items: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "lock",
    title: "Private to your restaurant",
    body: "Your recipes and procedures are never public. Only people you invite can sign in and open them.",
  },
  {
    icon: "userCheck",
    title: "Access by role",
    body: "Each person sees only what their role needs. A server does not see private kitchen recipes unless you allow it.",
  },
  { icon: "noCopy", title: "Copying turned off", body: "Recipe and procedure screens block copying and text selection." },
  { icon: "clock", title: "Every change logged", body: "Who edited a recipe, who signed a policy, and when." },
  {
    icon: "logout",
    title: "Access ends when someone leaves",
    body: "Deactivate a person and they lose access at once. Their training record stays with you.",
  },
  { icon: "download", title: "Your recipes stay yours", body: "Export your recipes and training records any time." },
];

export function Security() {
  return (
    <Section id="safe" tone="white" aria-labelledby="safe-title">
      <Container>
        <SectionHeading
          id="safe-title"
          title={
            <>
              How we keep
              <br />
              your recipes safe.
            </>
          }
          lead="Your recipes are what make your restaurant yours. Here is who can see them, and how we protect them."
        />
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 md:mt-14 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={(i % 3) * 0.04} className="rounded-card border border-line bg-paper p-4 sm:p-7">
              <span className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-ring">
                <Icon name={it.icon} size={22} weight={1.7} />
              </span>
              <h3 className="mt-3 text-base sm:mt-4.5 sm:text-xl">{it.title}</h3>
              <p className="mt-2 text-sm leading-normal text-ink-soft sm:text-base">{it.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

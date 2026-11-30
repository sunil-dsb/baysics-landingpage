import { ButtonLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { SetupTimeline } from "@/components/ui/SetupTimeline";

export function Setup() {
  return (
    <Section aria-labelledby="setup-title">
      <Container>
        <SectionHeading
          id="setup-title"
          title="From our visit to your first shift."
          lead="You keep running the restaurant. We turn the way you already work into training."
        />
        <div className="mt-7 text-center">
          <ButtonLink href="/demo" arrow>
            Book a demo
          </ButtonLink>
        </div>
        <SetupTimeline />
      </Container>
    </Section>
  );
}

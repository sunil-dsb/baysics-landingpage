import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/site/LegalPage";

// Kept out of search until the real policy is published.
export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How baysics collects and uses personal information.",
  path: "/privacy",
  index: false,
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>[To confirm: the full privacy policy, reviewed for PIPEDA and BC PIPA.]</p>
      <h2>What the demo form collects</h2>
      <p>
        Your name, work email, restaurant, phone (optional), number of locations and the roles you would train. We use
        them only to set up your demo. We only send updates if you ticked the box, and every update has an unsubscribe
        link.
      </p>
      <h2>Contact</h2>
      <p>[Privacy contact name, email and mailing address.]</p>
    </LegalPage>
  );
}

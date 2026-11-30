import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata = pageMetadata({
  title: "Terms",
  description: "baysics terms of service.",
  path: "/terms",
  index: false,
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms">
      <p>[To confirm: terms of service, contract length and cancellation terms.]</p>
    </LegalPage>
  );
}

import type { Faq } from "@/lib/content";
import { site } from "@/lib/site";

const orgId = `${site.url}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": orgId,
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  description: site.shortDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  areaServed: "CA",
  knowsLanguage: ["en", "es"],
  parentOrganization: { "@type": "Organization", name: site.maker },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "en-CA",
  publisher: { "@id": orgId },
};

export const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "baysics",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Learning management system (LMS) for restaurants",
  operatingSystem: "Web, iOS, Android",
  url: site.url,
  description: site.description,
  inLanguage: ["en", "es"],
  audience: { "@type": "BusinessAudience", name: "Restaurant owners and managers" },
  featureList: [
    "Recipes and procedures, step by step, with photos and video",
    "Courses with short videos and quizzes",
    "Read-and-sign policies",
    "Progress by person, role and location",
    "English and Spanish",
    "Access by role, copying blocked on recipe screens",
  ],
  publisher: { "@id": orgId },
  // Add "offers" here once prices are confirmed.
};

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => !f.a.startsWith("["))
      .map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

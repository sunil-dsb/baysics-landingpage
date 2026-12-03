/**
 * Site-wide settings. Anything in [brackets] is a placeholder that still
 * needs a real value before launch (see README.md › Before launch).
 */
export const site = {
  name: "baysics",
  url: "https://baysics.app",
  title: "baysics · The training app for restaurant teams",
  shortDescription:
    "Restaurant LMS for recipes, service standards and staff training, in English and Spanish.",
  description:
    "baysics is the restaurant LMS that turns your recipes, service standards and food-safety rules into training for every role. Kitchen, servers, bar and managers learn the same way, in English and Spanish.",
  locale: "en_CA",
  city: "Vancouver",
  region: "BC",
  country: "CA",
  maker: "Designing Solutions",
  makerUrl: "https://www.designingsolutions.co.in/",
  makerLogo: "https://www.designingsolutions.co.in/logo.png",
  /** WhatsApp click-to-chat link. Replace with https://wa.me/<number> */
  whatsapp: "https://wa.me/",
  /** The baysics app sign-in. */
  login: "http://lms.baysics.app/en/login",
  /** Support and accessibility contact. */
  accessibilityEmail: "support@baysics.app",
  privacyUrl: "/privacy",
  termsUrl: "/terms",
  keywords: [
    "restaurant LMS",
    "restaurant training software",
    "restaurant staff training app",
    "LMS for restaurants",
    "hospitality LMS",
    "restaurant onboarding software",
    "recipe management software",
    "restaurant SOP software",
    "kitchen training app",
    "server training app",
    "food safety training",
    "allergen training for servers",
    "bilingual staff training English Spanish",
    "restaurant training Canada",
    "restaurant training Vancouver",
  ],
} as const;

export const nav = [
  { label: "Features", href: "/#recipes" },
  { label: "Security", href: "/#safe" },
  { label: "Pricing", href: "/demo#demo-form" },
  { label: "FAQ", href: "/#faq" },
] as const;

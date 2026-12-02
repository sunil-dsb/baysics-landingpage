# baysics.app — marketing site

Next.js 16.4.6 (App Router, Turbopack) · React 19.3 · Tailwind CSS 4.3 · Framer Motion 14

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
pnpm lint
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing page |
| `/pricing` | Pricing |
| `/demo` | Book a demo (form with a server action) |
| `/privacy`, `/terms` | Placeholders, set to `noindex` until the real text is in |

Every page is pre-rendered as static HTML at build time.

## Project structure

```
app/
  layout.tsx          fonts, base metadata, header/footer, Organization + WebSite JSON-LD
  globals.css         the design system: @theme tokens (colours, type, radii, shadows, motion)
  page.tsx            landing (composition only)
  pricing/page.tsx
  demo/page.tsx  demo/actions.ts   form + "use server" validation
  sitemap.ts robots.ts manifest.ts icon.svg apple-icon.png not-found.tsx
components/
  ui/        Button, Section/Container/SectionHeading, Badge, CheckList, Faq, FaqSection, SetupTimeline
  site/      Header, Footer, Logo, JsonLd, LegalPage
  motion/    MotionProvider (LazyMotion + reduced motion), Reveal
  landing/   Hero, HeroVideo, HeroMoments(+Lazy), Problems, Features, ProductPreview, Turnover, Security, Setup, PricingTeaser, Cta
  demo/      DemoForm
  icons/     Icon (one inline SVG icon set)
lib/
  site.ts      site settings, nav, SEO keywords, placeholders
  content.ts   all copy and data (FAQs, problems, timeline, stats, screens)
  metadata.ts  pageMetadata() — canonical + Open Graph + X card for every page
  schema.ts    JSON-LD builders (SoftwareApplication, FAQPage, BreadcrumbList)
```

## Design system

All styling uses Tailwind utilities generated from the tokens in `app/globals.css`. There is no
hand-written inline CSS in the components.

- Colours: `paper`, `white`, `ink`, `ink-soft`, `ink-muted`, `sand`, `tomato`, `agave`, `blue`, `yolk`, plus
  pastels (`lavender`, `sky`, `lime`, `butter`, `peach`, `rose`, `mint`), each with a matching `*-ink` text colour
  that passes 4.5:1 on it.
- Type: `font-display` (Roslindale) for page and section headings only (H1, H2, section H3); `font-sans` (Suisse) for everything else, including titles inside cards; fluid sizes `text-display`, `text-h2`, `text-h3`,
  `text-h4` and `text-lead`.
- Radii `rounded-card` and `rounded-panel`; shadows `shadow-ring`, `shadow-pop` and `shadow-soft`; animation
  `animate-marquee`.

The only `style` attributes in the output are the ones Next.js and Framer Motion write themselves
(image `fill` positioning and animation transforms).

## Performance

- Static HTML, server components by default. Client JavaScript only for the header menu, FAQ, previews,
  hero, reveals and form.
- Framer Motion is loaded through `LazyMotion` + `domAnimation` with the `m` component, not the full bundle.
- The hero poster is a preloaded `next/image` with `fetchPriority="high"`, so it is the LCP element.
  - The video loads only after page load, when the browser is idle.
  - It does not load with reduced motion or data saver, and it pauses when off screen.
  - Phones get a 340 KB, 640px file.
- The hero pop-ups are code-split and only downloaded on screens 1280px and wider.
- Images are served as AVIF/WebP with `sizes` on every image.
- Fonts are self-hosted with `next/font/local`, subset to Latin (covers English, Spanish and French): 59 KB in total.
- Scroll reveals are progressive. Everything is visible in the server HTML, and only elements below the fold
  animate after hydration.
- Measured with Lighthouse on a local production build:
  - Desktop: 100 for performance, accessibility, best practices and SEO on all pages.
  - Mobile: 84–97 for performance (simulated slow phone), with an observed LCP of about 0.3 s and CLS 0.

## SEO and social

- Title template, description, keywords, canonical URL and robots tags on every page, through `pageMetadata()`.
- Open Graph and X/Twitter large cards on every page, using `/public/og.jpg` (1200×630).
- JSON-LD:
  - Organization and WebSite on every page.
  - SoftwareApplication and FAQPage on the home page.
  - FAQPage and BreadcrumbList on the pricing and demo pages.
- Other files: `sitemap.xml`, `robots.txt`, a web manifest, an SVG icon and an Apple touch icon.

## Accessibility (WCAG 2.2 AA: ACA / EN 301 549, AODA)

The site passes axe-core with no violations at 1440, 1024, 768, 390 and 320 px. It includes:

- skip link, landmarks and one H1 per page
- visible focus, and targets of at least 24px
- labelled form fields; errors use `aria-invalid` and `role="alert"`, and focus moves to them
- respects reduced motion (no video, no hero pop-ups, no marquee)
- the hero pop-ups pause on hover and focus
- FAQ answers are in the HTML; closed ones are `inert`

Still to do by hand: a screen reader pass with NVDA or VoiceOver.

## Before launch

- [ ] `[$X]` prices and `[currency]` in `app/pricing/page.tsx`. Then add `offers` to `softwareSchema` in `lib/schema.ts`.
- [ ] Contract terms (pricing FAQ) and the real privacy policy and terms. Then remove `index: false`.
- [ ] WhatsApp number (`lib/site.ts` › `whatsapp`).
- [x] Support / accessibility email: support@baysics.app (`lib/site.ts`).
- [x] Log in links to https://lms.dsbitteam.in/en/login (`lib/site.ts` › `login`).
- [ ] Connect the demo form to an inbox or CRM (`app/demo/actions.ts`, see the TODO there). Under CASL, only
      subscribe people who ticked the updates box, and include a mailing address and an unsubscribe link in every email.
- [ ] Confirm the "about a week" setup timeline and the "copying blocked" claim.
- [ ] Submit `https://baysics.app/sitemap.xml` in Google Search Console.

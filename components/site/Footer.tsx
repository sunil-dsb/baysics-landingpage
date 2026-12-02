import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

const foods = [
  { src: "/images/food-broccoli.webp", w: 360, h: 313, className: "left-[3%] top-[8%] w-[12%] -rotate-[14deg]" },
  { src: "/images/food-strawberry.webp", w: 324, h: 264, className: "left-[24%] -top-[6%] w-[7%] rotate-[10deg]" },
  { src: "/images/food-steak.webp", w: 360, h: 178, className: "left-[41%] top-[52%] w-[13%] -rotate-[4deg]" },
  { src: "/images/food-banana.webp", w: 360, h: 280, className: "right-[22%] -top-[4%] w-[10%] rotate-[12deg]" },
  { src: "/images/food-avocado.webp", w: 360, h: 257, className: "right-[3%] top-[26%] w-[11%] -rotate-[8deg]" },
];

const linkClass = "inline-flex min-h-11 items-center transition-colors hover:text-tomato";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line px-5 pt-12 sm:px-7 md:pt-18 lg:px-10">
      <div className="mx-auto max-w-[90rem]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 text-base leading-normal md:grid-cols-[2fr_1.2fr_1fr_1fr] md:gap-10">
          <p className="col-span-2 max-w-80 text-base leading-snug md:col-span-1">
            Recipes, procedures and training for restaurant teams.
          </p>
          <div className="flex flex-col">
            <h2 className="text-ink-soft">Product</h2>
            <Link href="/#recipes" className={linkClass}>Recipes</Link>
            <Link href="/#training" className={linkClass}>Training</Link>
            <span className="inline-flex min-h-11 items-center">Attendance (soon)</span>
            <span className="inline-flex min-h-11 items-center">Payroll (soon)</span>
          </div>
          <div className="flex flex-col">
            <h2 className="text-ink-soft">Company</h2>
            <Link href="/pricing" className={linkClass}>Pricing</Link>
            <Link href="/#safe" className={linkClass}>Security</Link>
            <a href={site.whatsapp} className={linkClass}>WhatsApp us</a>
            <Link href="/demo" className={linkClass}>Book a demo</Link>
          </div>
          <div className="flex flex-col">
            <h2 className="text-ink-soft">Legal</h2>
            <Link href={site.privacyUrl} className={linkClass}>Privacy</Link>
            <Link href={site.termsUrl} className={linkClass}>Terms</Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-1.5 text-sm text-ink-soft md:mt-15 md:flex-row md:justify-between md:gap-6">
          <p id="accessibility">
            © 2026 baysics. Accessibility: we design to WCAG 2.2 AA. Found a barrier? Email{" "}
            <a
              href={`mailto:${site.accessibilityEmail}`}
              className="text-ink underline underline-offset-3 transition-colors hover:text-tomato"
            >
              {site.accessibilityEmail}
            </a>
            .
          </p>
          <a
            href={site.makerUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 self-start underline underline-offset-3 transition-colors hover:text-tomato md:self-auto"
          >
            <Image src={site.makerLogo} alt="" width={20} height={20} className="size-5 object-contain" />
            A {site.maker} product
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <div className="pointer-events-none relative select-none" aria-hidden="true">
          <p className="-mb-[1.5vw] mt-6 text-center font-display text-[clamp(7rem,30vw,27.5rem)] leading-[0.78] font-normal tracking-[-0.02em] md:mt-8">
            baysics
          </p>
          <div className="pointer-events-none absolute inset-0">
            {foods.map((f) => (
              <Image
                key={f.src}
                src={f.src}
                width={f.w}
                height={f.h}
                alt=""
                sizes="(min-width: 768px) 12vw, 16vw"
                className={cn("absolute h-auto drop-shadow-[0_14px_14px_rgb(55_8_8/0.2)]", f.className)}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

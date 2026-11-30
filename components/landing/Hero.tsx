import { HeroMoments } from "@/components/landing/HeroMoments";
import { HeroVideo } from "@/components/landing/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex w-full min-w-0 min-h-[460px] flex-col justify-end overflow-hidden bg-black text-cream sm:min-h-[500px] md:h-[560px] md:min-h-0 xl:h-[650px]"
    >
      <HeroVideo />
      <div
        aria-hidden="true"  
        className="absolute inset-0 -z-10 bg-linear-to-b from-black/30 via-black/10 via-40% to-black/80 xl:to-black/65"
      />

      <div className="mx-auto w-full min-w-0 max-w-[90rem] px-4 pt-16 pb-7 sm:px-7 sm:pt-24 sm:pb-8 md:pb-12 lg:px-10 xl:flex xl:items-stretch xl:justify-between xl:gap-10 xl:pb-12">
        <div className="min-w-0">
          <h1
            id="hero-title"
            className="max-w-[540px] font-display text-display text-balance-safe xl:max-w-[760px]"
          >
            Train your whole team to do it your way.
          </h1>
          <div className="mt-5 max-w-[32.5rem]">
            <p className="text-base leading-snug md:text-lg">
              The training app for restaurants. Recipes, service standards and
              courses for every role, in one private place, so the experience
              doesn&apos;t change when the shift does.
            </p>
            <div className="mt-5.5 flex flex-wrap gap-2.5">
              <ButtonLink href="/demo" variant="white" arrow>
                Book a demo
              </ButtonLink>
              <ButtonLink href="#recipes" variant="ghost">
                See the product
              </ButtonLink>
            </div>
          </div>
        </div>
        <HeroMoments />
      </div>
    </section>
  );
}

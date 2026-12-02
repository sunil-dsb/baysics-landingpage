import { HeroMomentsLazy } from "@/components/landing/HeroMomentsLazy";
import { HeroVideo } from "@/components/landing/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";


export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[500px] flex-col justify-end overflow-hidden bg-black text-cream md:h-[560px] md:min-h-0 xl:h-[600px]"
    >
      <HeroVideo />
      {/* Two scrims: dark at the bottom and on the left, where the text sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-black/25 via-transparent via-30% to-black/75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-black/55 via-black/20 via-55% to-transparent"
      />
      

      <div className="mx-auto w-full max-w-[90rem] px-5 pt-24 pb-8 sm:px-7 md:pb-12 lg:px-10 xl:flex xl:items-stretch xl:justify-between xl:gap-10 xl:pb-12">
        <div className="min-w-0">
          <h1 id="hero-title" className="max-w-[540px] font-display text-display text-balance-safe xl:max-w-[760px]">
            Train your whole team to do it your way.
          </h1>
          <div className="mt-5 max-w-[32.5rem]">
            <p className="text-lead">
              The training app for restaurants. Recipes, service standards and courses for every role, in one private
              place, so the experience doesn&apos;t change when the shift does.
            </p>
            <div className="mt-5.5 flex flex-wrap gap-2.5">
              <ButtonLink href="/demo" arrow>
                Book a demo
              </ButtonLink>
              <ButtonLink href="#recipes" variant="ghost">
                See the product
              </ButtonLink>
            </div>
           
          </div>
        </div>
        <HeroMomentsLazy />
      </div>
    </section>
  );
}

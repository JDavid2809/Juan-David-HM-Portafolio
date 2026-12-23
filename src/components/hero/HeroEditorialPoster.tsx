import { HeroTopEditorial } from "@/components/hero/HeroTopEditorial";
import { HeroSpotlightCard } from "@/components/hero/HeroSpotlightCard";
import { HeroWordmark } from "@/components/hero/HeroWordmark";

export function HeroEditorialPoster() {
  return (
    <div
      data-portal-stage
      className="hero-portal-stage relative flex h-full w-full flex-col justify-between pt-14 sm:pt-16 will-change-transform"
    >
      <HeroTopEditorial />

      <div className="relative z-20 mx-auto my-auto flex w-full max-w-[1440px] justify-center px-5 py-2 sm:px-10 md:py-4 md:justify-end">
        <HeroSpotlightCard />
      </div>

      <div className="relative z-10 pb-2 sm:pb-4">
        <HeroWordmark />
      </div>
    </div>
  );
}

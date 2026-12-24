import { ArrowRight } from "lucide-react";
import { HERO_BULLETS, HERO_EDITORIAL } from "@/config/hero";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroTopEditorial() {
  return (
    <div
      data-hero-top
      className="relative z-20 mx-auto w-full max-w-[1440px] px-5 pt-2 sm:px-10 md:pt-5 lg:pt-6 flex flex-col gap-3.5 md:gap-6 md:flex-row md:items-start md:justify-between"
    >
      {/* Left: Condensed 2-line display headline + 3-item vertical bullet list */}
      <div className="space-y-2.5 md:space-y-5 max-w-2xl">
        <h1 className="font-display font-bold uppercase text-fg tracking-[-0.02em] leading-[1.04] text-[clamp(1.75rem,7.6vw,4.75rem)] md:text-[clamp(2.55rem,5.4vw,4.75rem)]">
          <span className="block overflow-hidden pt-[0.16em] -mt-[0.12em]">
            <span data-hero-line className="block will-change-transform">
              <span className="text-fg">{HERO_EDITORIAL.lineOneLead}</span>{" "}
              <span className="wordmark-letter text-accent dark:text-accent/95">
                {HERO_EDITORIAL.lineOneAccent}
              </span>
            </span>
          </span>
          <span className="block overflow-hidden pt-[0.16em] -mt-[0.12em]">
            <span data-hero-line className="block will-change-transform">
              <span className="wordmark-letter text-accent dark:text-accent/95">
                {HERO_EDITORIAL.lineTwoAccent}
              </span>{" "}
              <span className="text-fg">{HERO_EDITORIAL.lineTwoEnd}</span>
            </span>
          </span>
        </h1>

        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] sm:text-xs md:block md:space-y-1.5 md:text-sm text-muted">
          {HERO_BULLETS.map((item) => (
            <li
              key={item}
              data-hero-bullet
              className="flex items-center gap-2"
            >
              <span
                className="size-1.5 rounded-full bg-accent shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Short personal intro + primary pill CTA */}
      <div
        data-hero-intro
        className="max-w-sm md:max-w-sm space-y-2.5 md:space-y-5 md:pt-1 md:text-left"
      >
        <p className="text-xs sm:text-sm text-muted leading-relaxed">
          {HERO_EDITORIAL.intro}
        </p>

        <MagneticButton>
          <a
            href={HERO_EDITORIAL.ctaHref}
            className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 md:px-5 md:py-2.5 text-xs font-medium text-bg transition-colors hover:bg-accent hover:text-accent-fg"
          >
            <span>{HERO_EDITORIAL.ctaLabel}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </MagneticButton>
      </div>
    </div>
  );
}

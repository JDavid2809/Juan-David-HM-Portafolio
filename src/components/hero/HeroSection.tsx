"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HeroTopBar } from "@/components/layout/HeroTopBar";
import { HeroParticles } from "@/components/hero/HeroParticles";
import { HeroOpeningTitle } from "@/components/hero/HeroOpeningTitle";
import { HeroOpeningRails } from "@/components/hero/HeroOpeningRails";
import { HeroEditorialPoster } from "@/components/hero/HeroEditorialPoster";
import { useInViewport } from "@/hooks/useInViewport";
import { usePointerPosition } from "@/hooks/usePointerPosition";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInViewport = useInViewport(sectionRef, {
    threshold: 0.01,
    rootMargin: "80px",
  });
  const pointerRef = usePointerPosition(sectionRef);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-opening-line]", {
          yPercent: 108,
          opacity: 0,
          duration: 0.9,
          stagger: 0.09,
          ease: "power4.out",
          clearProps: "transform",
        });

        const buildPortalTimeline = (
          fromClip: string,
          fromScale: number,
          origin: string
        ) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=135%",
              scrub: 1.0,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            "[data-portal-window]",
            { clipPath: fromClip },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              duration: 0.85,
            },
            0
          )
            .fromTo(
              "[data-portal-stage]",
              { scale: fromScale, transformOrigin: origin },
              {
                scale: 1,
                transformOrigin: origin,
                ease: "none",
                duration: 0.85,
              },
              0
            )
            .fromTo(
              "[data-opening-title]",
              { y: 0, autoAlpha: 1 },
              { y: -56, autoAlpha: 0, ease: "power2.out", duration: 0.45 },
              0
            )
            .fromTo(
              "[data-portal-ring]",
              { scale: 1, autoAlpha: 1 },
              { scale: 1.06, autoAlpha: 0, ease: "power2.out", duration: 0.4 },
              0
            )
            .fromTo(
              "[data-opening-left]",
              { x: 0, autoAlpha: 1 },
              { x: -44, autoAlpha: 0, ease: "power2.out", duration: 0.38 },
              0
            )
            .fromTo(
              "[data-opening-right]",
              { x: 0, autoAlpha: 1 },
              { x: 44, autoAlpha: 0, ease: "power2.out", duration: 0.38 },
              0
            )
            .fromTo(
              "[data-opening-mobile]",
              { y: 0, autoAlpha: 1 },
              { y: 24, autoAlpha: 0, ease: "power2.out", duration: 0.35 },
              0
            )
            .fromTo(
              "[data-portal-corners]",
              { scale: 1, autoAlpha: 1 },
              { scale: 1.06, autoAlpha: 0, ease: "power2.out", duration: 0.38 },
              0
            )
            .to(
              "[data-portal-wash]",
              { opacity: 0.1, ease: "none", duration: 0.8 },
              0
            )
            .fromTo(
              "[data-hero-spotlight]",
              { y: 28 },
              { y: 0, ease: "power2.out", duration: 0.85 },
              0
            )
            .fromTo(
              "[data-hero-wordmark]",
              { y: -12 },
              { y: 0, ease: "power2.out", duration: 0.85 },
              0
            );

          return tl;
        };

        mm.add("(min-width: 768px)", () => {
          buildPortalTimeline(
            "inset(22% 16% 8% 16% round 24px)",
            0.64,
            "50% 63%"
          );
        });

        mm.add("(max-width: 767px)", () => {
          buildPortalTimeline(
            "inset(19% 4% 10% 4% round 20px)",
            0.76,
            "50% 56%"
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-svh w-full overflow-hidden bg-bg text-fg"
    >
      <HeroParticles pointerRef={pointerRef} isInViewport={isInViewport} />

      <HeroOpeningTitle />

      <HeroOpeningRails />

      <div
        data-portal-window
        className="hero-portal-window absolute inset-0 z-20 overflow-hidden bg-transparent will-change-[clip-path]"
      >
        <div
          data-portal-wash
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 bg-[radial-gradient(ellipse_at_50%_0%,var(--accent-soft)_0%,transparent_65%)]"
        />

        <HeroEditorialPoster />
      </div>

      <div
        data-portal-ring
        aria-hidden="true"
        className="pointer-events-none motion-reduce:hidden absolute inset-[19%_4%_10%_4%] md:inset-[22%_16%_8%_16%] z-30 rounded-[20px] md:rounded-[24px] shadow-[0_32px_90px_-24px_rgba(15,23,42,0.14)] dark:shadow-[0_36px_96px_-20px_rgba(0,0,0,0.65)]"
      />

      <HeroTopBar />
    </section>
  );
}

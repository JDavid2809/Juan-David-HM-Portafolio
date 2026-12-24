"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SKILL_LANES, SKILLS_HEADING } from "@/config/skills";
import { SkillMarqueeLane } from "@/components/sections/skills/SkillMarqueeLane";
import { useInViewport } from "@/hooks/useInViewport";
import { useDocumentVisible } from "@/hooks/useDocumentVisible";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tweensRef = useRef<gsap.core.Tween[]>([]);
  const hoverScalesRef = useRef<{ value: number }[]>(
    SKILL_LANES.map(() => ({ value: 1 }))
  );
  const scrollBoostRef = useRef({ value: 1 });

  const isInViewport = useInViewport(sectionRef, {
    threshold: 0.01,
    rootMargin: "120px",
  });
  const isTabVisible = useDocumentVisible();
  const reducedMotion = useReducedMotion();

  const shouldAnimate = isInViewport && isTabVisible && !reducedMotion;

  const syncTimeScales = useCallback(() => {
    const boost = scrollBoostRef.current.value;
    tweensRef.current.forEach((tween, idx) => {
      const hoverFactor = hoverScalesRef.current[idx]?.value ?? 1;
      tween.timeScale(boost * hoverFactor);
    });
  }, []);

  const handleLaneHover = useCallback(
    (laneIndex: number, hovered: boolean) => {
      const proxy = hoverScalesRef.current[laneIndex];
      if (!proxy) return;

      gsap.to(proxy, {
        value: hovered ? 0.15 : 1,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
        onUpdate: syncTimeScales,
      });
    },
    [syncTimeScales]
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || reducedMotion) return;

      const tracks = Array.from(
        section.querySelectorAll<HTMLDivElement>("[data-skills-track]")
      );
      if (tracks.length === 0) return;

      const boostProxy = scrollBoostRef.current;
      boostProxy.value = 1;
      hoverScalesRef.current.forEach((item) => {
        item.value = 1;
      });

      const createdTweens = tracks.map((el) => {
        const direction = el.dataset.direction === "right" ? "right" : "left";
        const duration = Number(el.dataset.duration) || 32;

        return direction === "left"
          ? gsap.fromTo(
              el,
              { xPercent: 0 },
              { xPercent: -50, duration, ease: "none", repeat: -1 }
            )
          : gsap.fromTo(
              el,
              { xPercent: -50 },
              { xPercent: 0, duration, ease: "none", repeat: -1 }
            );
      });

      tweensRef.current = createdTweens;
      syncTimeScales();

      if (!isInViewport || !isTabVisible) {
        createdTweens.forEach((tween) => tween.pause());
      }

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const targetBoost = 1 + Math.min(2.4, velocity / 750);

          if (targetBoost > boostProxy.value) {
            boostProxy.value = targetBoost;
            syncTimeScales();
          }

          gsap.to(boostProxy, {
            value: 1,
            duration: 0.7,
            ease: "power3.out",
            overwrite: "auto",
            onUpdate: syncTimeScales,
          });
        },
      });

      return () => {
        st.kill();
        gsap.killTweensOf(boostProxy);
        hoverScalesRef.current.forEach((item) => gsap.killTweensOf(item));
        tweensRef.current = [];
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  useEffect(() => {
    const tweens = tweensRef.current;
    if (tweens.length === 0) return;

    if (shouldAnimate) {
      tweens.forEach((tween) => tween.play());
    } else {
      tweens.forEach((tween) => tween.pause());
    }
  }, [shouldAnimate]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      data-animation-active={shouldAnimate ? "true" : "false"}
      className="relative bg-transparent text-fg py-24 sm:py-32 lg:py-36 overflow-x-clip"
    >
      {/* Soft atmospheric #90e0ef mist behind the open canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[78vw] max-w-[960px] rounded-full blur-3xl opacity-35 dark:opacity-15"
        style={{
          background:
            "radial-gradient(ellipse at center, #90E0EF 0%, transparent 70%)",
        }}
      />

      <div data-scroll-focus className="relative z-10">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-3xl px-5 sm:px-10 text-center space-y-4 mb-14 sm:mb-20">
          <h2
            id="skills-heading"
            className="font-display font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[clamp(2.6rem,6.5vw,5.4rem)] pt-[0.14em]"
          >
            <span className="text-fg">{SKILLS_HEADING.lineOne}</span>{" "}
            <span className="wordmark-letter text-accent dark:text-accent/95">
              {SKILLS_HEADING.lineTwo}
            </span>
          </h2>
          <p className="mx-auto max-w-[46ch] text-sm sm:text-base leading-relaxed text-muted">
            {SKILLS_HEADING.subtitle}
          </p>
        </div>

        {/* 3 Full-Bleed Open-Canvas Marquee Lanes */}
        <div className="space-y-6 sm:space-y-8">
          {SKILL_LANES.map((lane, idx) => (
            <SkillMarqueeLane
              key={lane.id}
              lane={lane}
              reducedMotion={reducedMotion}
              onHoverChange={(hovered) => handleLaneHover(idx, hovered)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useGSAP } from "@gsap/react";
import { HERO_OPENING_PHRASES } from "@/config/hero";
import { useDocumentVisible } from "@/hooks/useDocumentVisible";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrambleTextPlugin, useGSAP);

const HOLD_DURATION_SEC = 2.4;
const SCRAMBLE_DURATION_SEC = 1.65;

export function HeroOpeningTitle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const indexRef = useRef(0);

  const isInViewport = useInViewport(containerRef, {
    threshold: 0.01,
    rootMargin: "80px",
  });
  const isTabVisible = useDocumentVisible();
  const reducedMotion = useReducedMotion();

  const shouldAnimate = isInViewport && isTabVisible && !reducedMotion;

  useGSAP(
    () => {
      const target = textRef.current;
      if (!target || !shouldAnimate) return;

      let delayedCall: gsap.core.Tween | null = null;
      let activeTween: gsap.core.Tween | null = null;

      const scheduleNext = () => {
        delayedCall = gsap.delayedCall(HOLD_DURATION_SEC, () => {
          indexRef.current =
            (indexRef.current + 1) % HERO_OPENING_PHRASES.length;
          const nextPhrase = HERO_OPENING_PHRASES[indexRef.current];

          activeTween = gsap.to(target, {
            scrambleText: {
              text: nextPhrase,
              chars: "upperCase",
              revealDelay: 0.2,
              speed: 0.45,
              tweenLength: true,
            },
            ease: "power2.inOut",
            overwrite: "auto",
            duration: SCRAMBLE_DURATION_SEC,
            onComplete: scheduleNext,
          });
        });
      };

      scheduleNext();

      return () => {
        delayedCall?.kill();
        activeTween?.kill();
      };
    },
    { scope: containerRef, dependencies: [shouldAnimate] }
  );

  return (
    <div
      ref={containerRef}
      data-opening-title
      aria-hidden="true"
      className="pointer-events-none motion-reduce:hidden absolute inset-x-0 top-[5.6svh] sm:top-[5svh] z-10 px-4 text-center will-change-transform"
    >
      <p className="mx-auto font-display font-bold uppercase text-fg tracking-[-0.02em] leading-[1.12] text-[clamp(1.7rem,5.4vw,4.8rem)]">
        <span className="inline-block overflow-hidden align-top pt-[0.22em] pb-[0.06em]">
          <span
            ref={textRef}
            data-opening-line
            className="inline-block min-h-[1.08em] whitespace-nowrap will-change-transform"
          >
            {HERO_OPENING_PHRASES[0]}
          </span>
        </span>
      </p>
    </div>
  );
}

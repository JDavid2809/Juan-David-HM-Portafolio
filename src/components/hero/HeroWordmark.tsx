"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { HERO_IDENTITY } from "@/config/hero";

gsap.registerPlugin(useGSAP);

const CHARS = Array.from(HERO_IDENTITY.wordmark);

export function HeroWordmark() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const container = containerRef.current;
      if (!container) return;

      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (coarse || reduced || !contextSafe) return;

      const letters = Array.from(
        container.querySelectorAll<HTMLSpanElement>("[data-wordmark-letter]")
      );
      if (letters.length === 0) return;

      const setActiveAttr = (activeIdx: number | null) => {
        letters.forEach((el, i) => {
          if (activeIdx === i) {
            el.setAttribute("data-active", "true");
          } else {
            el.removeAttribute("data-active");
          }
        });
      };

      const onEnter = (idx: number) =>
        contextSafe(() => {
          setActiveAttr(idx);

          letters.forEach((el, i) => {
            const dist = Math.abs(i - idx);

            if (dist === 0) {
              gsap.to(el, {
                y: -20,
                scaleY: 1.16,
                scaleX: 1.03,
                duration: 0.34,
                ease: "power3.out",
                overwrite: "auto",
              });
            } else if (dist === 1) {
              gsap.to(el, {
                y: -7,
                scaleY: 1.06,
                scaleX: 1,
                duration: 0.38,
                ease: "power3.out",
                overwrite: "auto",
              });
            } else {
              gsap.to(el, {
                y: 0,
                scaleY: 1,
                scaleX: 1,
                duration: 0.4,
                ease: "power3.out",
                overwrite: "auto",
              });
            }
          });
        });

      const onLeave = contextSafe(() => {
        setActiveAttr(null);

        letters.forEach((el) => {
          gsap.to(el, {
            y: 0,
            scaleY: 1,
            scaleX: 1,
            duration: 0.44,
            ease: "power3.out",
            overwrite: "auto",
          });
        });
      });

      const cleanups: (() => void)[] = [];

      letters.forEach((el, idx) => {
        const handler = onEnter(idx);
        el.addEventListener("pointerenter", handler);
        cleanups.push(() => el.removeEventListener("pointerenter", handler));
      });

      container.addEventListener("pointerleave", onLeave);
      cleanups.push(() =>
        container.removeEventListener("pointerleave", onLeave)
      );

      return () => {
        cleanups.forEach((fn) => fn());
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      data-hero-wordmark
      aria-hidden="true"
      className="select-none cursor-default w-full px-2 sm:px-5 pt-6 sm:pt-8 text-center will-change-transform"
    >
      <div className="inline-flex w-full items-end justify-center whitespace-nowrap origin-bottom scale-y-[1.16] font-display font-bold uppercase leading-[0.86] tracking-[-0.035em] text-[clamp(1.95rem,8.45vw,9.4rem)]">
        {CHARS.map((char, idx) =>
          char === " " ? (
            <span
              key={`space-${idx}`}
              className="inline-block w-[0.26em] shrink-0"
            />
          ) : (
            <span
              key={`${char}-${idx}`}
              data-wordmark-letter
              className="wordmark-letter relative inline-block origin-bottom text-accent/80 dark:text-accent/75 will-change-transform hover:z-10"
            >
              {char}
            </span>
          )
        )}
      </div>
    </div>
  );
}

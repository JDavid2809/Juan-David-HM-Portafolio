"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  CONTACT_CONFIG,
  type FooterSpineItem,
} from "@/config/contact";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SpineCardProps {
  spine: FooterSpineItem;
}

function SpineCard({ spine }: SpineCardProps) {
  return (
    <span
      data-footer-spine
      className="relative z-10 inline-flex shrink-0 items-center justify-center mx-[0.015em] will-change-transform"
    >
      <a
        href={spine.href}
        aria-label={`Explorar ${spine.label}`}
        style={{ transform: `rotate(${spine.tilt}deg)` }}
        className={`flex h-[0.76em] w-[0.17em] items-center justify-center overflow-hidden rounded-[2px] ${spine.bgClass} ${spine.textClass} shadow-[0_10px_22px_-8px_rgba(6,19,26,0.55)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06131A]`}
      >
        <span className="[writing-mode:vertical-rl] font-display font-bold uppercase tracking-[0.06em] text-[max(7px,0.078em)] leading-none whitespace-nowrap overflow-hidden text-ellipsis px-0.5 py-1.5">
          {spine.label}
        </span>
      </a>
    </span>
  );
}

export function FooterWordmark() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const spines = CONTACT_CONFIG.wordmarkSpines;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-footer-spine]", {
          y: -22,
          opacity: 0,
          stagger: 0.07,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: "top 82%",
            once: true,
            refreshPriority: -3,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: wordmarkRef }
  );

  return (
    <div
      ref={wordmarkRef}
      aria-label="Juan David"
      className="flex items-center justify-center font-display font-bold uppercase leading-[0.82] tracking-[-0.03em] text-[#06131A] select-none text-[13.5vw] sm:text-[13.8vw] lg:text-[min(13.6vw,13rem)] whitespace-nowrap"
    >
      <span>J</span>
      <SpineCard spine={spines[0]} />
      <span>UA</span>
      <SpineCard spine={spines[1]} />
      <span>N</span>
      <span className="mx-[0.06em] inline-flex items-center">
        <SpineCard spine={spines[2]} />
      </span>
      <span>DA</span>
      <SpineCard spine={spines[3]} />
      <span>VI</span>
      <SpineCard spine={spines[4]} />
      <span>D</span>
    </div>
  );
}

"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  scrollFocus?: boolean;
  scrollFocusEnd?: string;
}

export function SectionReveal({
  children,
  className,
  scrollFocus = false,
  scrollFocusEnd,
}: SectionRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = containerRef.current?.querySelectorAll("[data-reveal]");
        if (!targets || targets.length === 0) return;

        gsap.fromTo(
          targets,
          { y: 18, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      data-scroll-focus={scrollFocus ? "" : undefined}
      data-scroll-focus-end={scrollFocusEnd}
      className={className}
    >
      {children}
    </div>
  );
}

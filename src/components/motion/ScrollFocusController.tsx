"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollFocusController() {
  const veilRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const main = document.querySelector("main");
      if (!main) return;

      // Pure GPU compositor entrances (transform + opacity only — zero blur lag)
      const targets = Array.from(
        main.querySelectorAll<HTMLElement>("[data-scroll-focus]")
      );

      targets.forEach((el) => {
        const trigger = el.closest("section") ?? el;
        const end = el.dataset.scrollFocusEnd || "top 46%";

        gsap.fromTo(
          el,
          { opacity: 0.25, y: 30 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top 95%",
              end,
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Single constant-radius progressive blur curtain gated by autoAlpha
      const veil = veilRef.current;
      const aboutSection = document.querySelector("#about");
      const skillsSection = document.querySelector("#skills");
      const projectsSection = document.querySelector("#projects");
      const certificatesSection = document.querySelector("#certificates");
      const contactSection = document.querySelector("#contact");

      if (!veil) return;

      gsap.set(veil, { autoAlpha: 0 });

      // 1. Fade in while #about scrolls into view
      if (aboutSection) {
        gsap.fromTo(
          veil,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: aboutSection,
              start: "top 98%",
              end: "top 72%",
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );

        // 2. Fade out before #about pins so 3D carousel & mobile dots stay sharp
        gsap.fromTo(
          veil,
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: aboutSection,
              start: "top 34%",
              end: "top 6%",
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 3. Re-enable across #skills and incoming #projects
      if (skillsSection) {
        gsap.fromTo(
          veil,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: skillsSection,
              start: "top 98%",
              end: "top 72%",
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 4. Fade out before #projects pins so curved carousel & bottom info bar stay sharp
      if (projectsSection) {
        gsap.fromTo(
          veil,
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: projectsSection,
              start: "top 34%",
              end: "top 6%",
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 5. Re-enable briefly while #certificates scrolls into view, then clear before it pins
      if (certificatesSection) {
        gsap.fromTo(
          veil,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: certificatesSection,
              start: "top 98%",
              end: "top 72%",
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.fromTo(
          veil,
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: certificatesSection,
              start: "top 34%",
              end: "top 6%",
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 6. Re-enable as #contact enters, then clear at bottom so footer is 100% sharp
      if (contactSection) {
        gsap.fromTo(
          veil,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: contactSection,
              start: "top 98%",
              end: "top 72%",
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.fromTo(
          veil,
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: contactSection,
              start: "bottom bottom+=160px",
              end: "bottom bottom",
              scrub: 0.35,
              refreshPriority: -3,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  });

  return (
    <div
      ref={veilRef}
      aria-hidden="true"
      className="scroll-bottom-veil motion-reduce:hidden pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[28svh] max-h-[220px] md:h-[34svh] md:max-h-[320px] invisible opacity-0 bg-gradient-to-t from-bg/75 via-bg/30 to-transparent will-change-[opacity]"
    />
  );
}

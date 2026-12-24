"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Award, BadgeCheck } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  CERTIFICATES,
  CERTIFICATES_HEADING,
  type CertificateItem,
} from "@/config/certificates";
import { CertificatesSphere } from "@/components/sections/certificates/CertificatesSphere";
import { CertificatePreviewModal } from "@/components/sections/certificates/CertificatePreviewModal";
import { useInViewport } from "@/hooks/useInViewport";
import { useDocumentVisible } from "@/hooks/useDocumentVisible";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CertificatesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollSpinRef = useRef(0);
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  const isInViewport = useInViewport(sectionRef, {
    threshold: 0.01,
    rootMargin: "120px",
  });
  const isTabVisible = useDocumentVisible();
  const reducedMotion = useReducedMotion();

  const isSphereActive =
    isInViewport && isTabVisible && !selected && !reducedMotion;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const buildTimeline = (
        leftSpread: string,
        rightSpread: string,
        endDistance: string
      ) => {
        const spinProxy = { value: 0 };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: endDistance,
            pin: true,
            anticipatePin: 1,
            scrub: 0.75,
            refreshPriority: -2,
            invalidateOnRefresh: true,
          },
        });

        // 0.00 -> 0.28: Part words outward & lift the 3D certificate sphere into view
        tl.fromTo(
          "[data-cert-word-left]",
          { x: 0 },
          { x: `-${leftSpread}`, ease: "power2.out", duration: 0.28 },
          0
        )
          .fromTo(
            "[data-cert-word-right]",
            { x: 0 },
            { x: rightSpread, ease: "power2.out", duration: 0.28 },
            0
          )
          .fromTo(
            "[data-cert-hint]",
            { autoAlpha: 1 },
            { autoAlpha: 0, ease: "power2.out", duration: 0.16 },
            0
          )
          .fromTo(
            "[data-cert-sphere]",
            { yPercent: 78, scale: 0.72, autoAlpha: 0 },
            {
              yPercent: 0,
              scale: 1,
              autoAlpha: 1,
              ease: "power2.out",
              duration: 0.28,
            },
            0
          )
          // 0.28 -> 0.72: Spin the centered 3D sphere smoothly while words stay parted
          .fromTo(
            spinProxy,
            { value: 0 },
            {
              value: Math.PI * 1.4,
              ease: "none",
              duration: 0.44,
              onUpdate: () => {
                scrollSpinRef.current = spinProxy.value;
              },
            },
            0.28
          )
          // 0.72 -> 1.00: Lift sphere upward & reunite both words cleanly
          .to(
            "[data-cert-sphere]",
            {
              yPercent: -82,
              scale: 0.76,
              autoAlpha: 0,
              ease: "power2.in",
              duration: 0.28,
            },
            0.72
          )
          .to(
            "[data-cert-word-left]",
            { x: 0, ease: "power2.inOut", duration: 0.28 },
            0.72
          )
          .to(
            "[data-cert-word-right]",
            { x: 0, ease: "power2.inOut", duration: 0.28 },
            0.72
          )
          .to(
            "[data-cert-hint]",
            { autoAlpha: 1, ease: "power2.out", duration: 0.18 },
            0.82
          );

        return () => {
          scrollSpinRef.current = 0;
        };
      };

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => buildTimeline("20vw", "20vw", "+=260%")
      );

      mm.add(
        "(min-width: 640px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => buildTimeline("16vw", "16vw", "+=220%")
      );

      mm.add(
        "(max-width: 639px) and (prefers-reduced-motion: no-preference)",
        () => buildTimeline("12vw", "12vw", "+=200%")
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [CERTIFICATES.length], revertOnUpdate: true }
  );

  if (reducedMotion) {
    return (
      <section
        id="certificates"
        aria-labelledby="certificates-heading"
        className="relative bg-transparent text-fg px-5 py-24 sm:px-10 sm:py-32"
      >
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <h2
              id="certificates-heading"
              className="font-display font-bold uppercase text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-[-0.03em]"
            >
              <span className="inline-block origin-center scale-x-[0.9] scale-y-[1.36] sm:scale-y-[1.45] text-fg">
                {CERTIFICATES_HEADING.wordLeft}
              </span>{" "}
              <span className="inline-block origin-center scale-x-[0.9] scale-y-[1.36] sm:scale-y-[1.45] wordmark-letter text-accent dark:text-accent/95">
                {CERTIFICATES_HEADING.wordRight}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATES.map((item) => {
              const Icon =
                item.category === "Reconocimientos" ? Award : BadgeCheck;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group overflow-hidden rounded-lg border border-border bg-surface text-left transition-colors hover:border-accent cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-bg">
                    {item.imageSrc ? (
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 340px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Icon
                          className="size-8 text-accent-ink"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </div>
                    )}
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {item.category} · {item.year}
                    </p>
                    <h3 className="text-base font-semibold text-fg group-hover:text-accent-ink transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted">{item.issuer}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <CertificatePreviewModal
          items={CERTIFICATES}
          activeItem={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      </section>
    );
  }

  return (
    <section
      id="certificates"
      ref={sectionRef}
      aria-labelledby="certificates-heading"
      className="relative bg-transparent text-fg h-svh w-full overflow-hidden flex items-center justify-center"
    >
      {/* Parting 2-word monumental title */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <h2
          id="certificates-heading"
          className="flex items-center justify-center gap-3 sm:gap-5 lg:gap-6 font-display font-bold uppercase leading-[0.88] tracking-[-0.035em] text-[clamp(1.85rem,6vw,5.6rem)] whitespace-nowrap"
        >
          <span
            data-cert-word-left
            className="inline-block text-fg will-change-transform"
          >
            <span className="inline-block origin-center scale-x-[0.9] scale-y-[1.36] sm:scale-y-[1.45]">
              {CERTIFICATES_HEADING.wordLeft}
            </span>
          </span>
          <span
            data-cert-word-right
            className="inline-block wordmark-letter text-accent dark:text-accent/95 will-change-transform"
          >
            <span className="inline-block origin-center scale-x-[0.9] scale-y-[1.36] sm:scale-y-[1.45]">
              {CERTIFICATES_HEADING.wordRight}
            </span>
          </span>
        </h2>

        <p
          data-cert-hint
          className="mt-7 sm:mt-9 font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-muted will-change-[opacity]"
        >
          {CERTIFICATES_HEADING.hint}
        </p>
      </div>

      {/* Interactive 3D sphere of certificate covers */}
      <div
        data-cert-sphere
        className="relative z-20 flex h-full w-full items-center justify-center opacity-0 will-change-transform"
      >
        <CertificatesSphere
          items={CERTIFICATES}
          isActive={isSphereActive}
          scrollSpinRef={scrollSpinRef}
          onSelect={setSelected}
        />
      </div>

      {/* Editorial 2-column detail modal */}
      <CertificatePreviewModal
        items={CERTIFICATES}
        activeItem={selected}
        onSelect={setSelected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}

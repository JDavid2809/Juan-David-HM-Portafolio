"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ABOUT_CHAPTERS, ABOUT_INTRO } from "@/config/about";
import {
  AboutObjectCarousel,
  type AboutObjectCarouselHandle,
} from "@/components/sections/about/AboutObjectCarousel";
import {
  AboutKineticArc,
  type AboutKineticArcHandle,
} from "@/components/sections/about/AboutKineticArc";
import { AboutChapterInfo } from "@/components/sections/about/AboutChapterInfo";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PIN_MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

function subscribePinMotion(callback: () => void) {
  const mql = window.matchMedia(PIN_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getPinMotionSnapshot() {
  return window.matchMedia(PIN_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<AboutObjectCarouselHandle>(null);
  const arcRef = useRef<AboutKineticArcHandle>(null);
  const progressProxyRef = useRef({ value: 0 });
  const prevIndexRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const isScrollPinned = useSyncExternalStore(
    subscribePinMotion,
    getPinMotionSnapshot,
    getServerSnapshot
  );

  const totalChapters = ABOUT_CHAPTERS.length;
  const maxStep = Math.max(1, totalChapters - 1);

  const syncVisuals = useCallback(
    (normalizedProgress: number) => {
      const p = Math.max(0, Math.min(1, normalizedProgress));
      carouselRef.current?.setProgress(p * maxStep);
      arcRef.current?.setProgress(p);

      const nextIndex = Math.min(
        totalChapters - 1,
        Math.max(0, Math.round(p * maxStep))
      );
      if (nextIndex !== prevIndexRef.current) {
        prevIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    },
    [maxStep, totalChapters]
  );

  useEffect(() => {
    const proxy = progressProxyRef.current;
    return () => {
      gsap.killTweensOf(proxy);
    };
  }, []);

  const handleSelectChapter = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalChapters - 1, index));
      const targetProgress = clamped / maxStep;
      const st = scrollTriggerRef.current;

      if (isScrollPinned && st) {
        const targetY = st.start + (st.end - st.start) * targetProgress;
        window.scrollTo({ top: targetY, behavior: "smooth" });
        return;
      }

      prevIndexRef.current = clamped;
      setActiveIndex(clamped);

      if (reducedMotion) {
        progressProxyRef.current.value = targetProgress;
        carouselRef.current?.setProgress(targetProgress * maxStep);
        arcRef.current?.setProgress(targetProgress);
        return;
      }

      gsap.to(progressProxyRef.current, {
        value: targetProgress,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: () => {
          const p = progressProxyRef.current.value;
          carouselRef.current?.setProgress(p * maxStep);
          arcRef.current?.setProgress(p);
        },
      });
    },
    [isScrollPinned, maxStep, reducedMotion, totalChapters]
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const createScrollTimeline = (
        endDistance: string,
        scrubValue: number
      ) => {
        const proxy = progressProxyRef.current;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: endDistance,
            pin: true,
            anticipatePin: 1,
            scrub: scrubValue,
            refreshPriority: 0,
            invalidateOnRefresh: true,
          },
        });

        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        tl.fromTo(
          proxy,
          { value: 0 },
          {
            value: 1,
            ease: "none",
            duration: 1,
            onUpdate: () => {
              syncVisuals(proxy.value);
            },
          },
          0
        );

        return () => {
          scrollTriggerRef.current = null;
          proxy.value = 0;
          syncVisuals(0);
        };
      };

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => createScrollTimeline("+=220%", 0.85)
      );

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => createScrollTimeline("+=165%", 0.7)
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-transparent text-fg h-svh motion-reduce:h-auto motion-reduce:min-h-svh flex flex-col justify-between px-5 pt-5 pb-5 sm:px-10 sm:pt-12 sm:pb-10 lg:pt-20 lg:pb-10 overflow-hidden"
    >
      <div
        data-scroll-focus
        data-scroll-focus-end="top 22%"
        className="mx-auto flex h-full w-full max-w-6xl flex-col justify-between gap-2 sm:gap-5"
      >
        {/* Top Band: Horizontal single-line SOBRE MÍ + bio */}
        <div className="shrink-0 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-1.5 sm:gap-4 pb-1 sm:pb-3 lg:pb-4">
          <h2
            id="about-heading"
            className="font-display font-bold uppercase leading-[1.0] tracking-[-0.02em] text-[clamp(2.25rem,6.2vw,5.5rem)] pt-[0.14em] whitespace-nowrap"
          >
            <span className="text-fg">{ABOUT_INTRO.lineOne}</span>{" "}
            <span className="wordmark-letter text-accent dark:text-accent/95">
              {ABOUT_INTRO.lineTwo}
            </span>
          </h2>

          <p className="max-w-[48ch] lg:max-w-[56ch] text-[11px] sm:text-sm lg:text-[15px] leading-snug sm:leading-relaxed text-muted">
            {ABOUT_INTRO.bio}
          </p>
        </div>

        {/* Middle Stage: Side-by-side 3D rotating carousel + kinetic semi-arc & description */}
        <div className="flex-1 min-h-0 flex flex-col justify-center gap-2 sm:gap-5 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-7 flex items-center justify-center">
            <AboutObjectCarousel
              ref={carouselRef}
              chapters={ABOUT_CHAPTERS}
              activeIndex={activeIndex}
              onSelectChapter={handleSelectChapter}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-2 sm:gap-6">
            <AboutKineticArc
              ref={arcRef}
              chapters={ABOUT_CHAPTERS}
              activeIndex={activeIndex}
              onSelectChapter={handleSelectChapter}
            />
            <AboutChapterInfo
              chapters={ABOUT_CHAPTERS}
              activeIndex={activeIndex}
              onSelectChapter={handleSelectChapter}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS } from "@/config/projects";
import { HeroProjectThumb } from "@/components/hero/HeroProjectThumb";
import { HeroProjectDetailsCard } from "@/components/hero/HeroProjectDetailsCard";
import { useDocumentVisible } from "@/hooks/useDocumentVisible";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const AUTO_ADVANCE_MS = 4200;

export function HeroSpotlightCard() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const isInViewport = useInViewport(containerRef, {
    threshold: 0.01,
    rootMargin: "80px",
  });
  const isTabVisible = useDocumentVisible();
  const reducedMotion = useReducedMotion();

  const total = PROJECTS.length;
  const shouldAutoPlay =
    isInViewport && isTabVisible && !isPaused && !reducedMotion && total > 1;

  useEffect(() => {
    if (!shouldAutoPlay) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [shouldAutoPlay, total]);

  const activeProject = PROJECTS[activeIndex];
  const nextIndex = (activeIndex + 1) % total;
  const nextProject = PROJECTS[nextIndex];

  return (
    <aside
      ref={containerRef}
      data-hero-spotlight
      aria-label="Proyectos destacados"
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      className="relative z-20 grid w-full max-w-[740px] grid-cols-1 gap-2 sm:gap-3 sm:grid-cols-3 will-change-transform"
    >
      {/* Left: 2-card synchronized image carousel */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 sm:col-span-2 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={`active-${activeProject.id}`}
            initial={{ opacity: 0, x: 26, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -26, scale: 0.96 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <HeroProjectThumb
              project={activeProject}
              isActive
              onSelect={() => setActiveIndex(activeIndex)}
            />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={`next-${nextProject.id}`}
            initial={{ opacity: 0, x: 26, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -26, scale: 0.96 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <HeroProjectThumb
              project={nextProject}
              isActive={false}
              onSelect={() => setActiveIndex(nextIndex)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right: Synchronized details card */}
      <div className="min-w-0 sm:col-span-1">
        <HeroProjectDetailsCard
          project={activeProject}
          total={total}
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
        />
      </div>
    </aside>
  );
}

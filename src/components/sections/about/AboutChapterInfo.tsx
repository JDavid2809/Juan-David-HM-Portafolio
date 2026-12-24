"use client";

import { AnimatePresence, motion } from "motion/react";
import type { AboutChapter } from "@/config/about";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AboutChapterInfoProps {
  chapters: readonly AboutChapter[];
  activeIndex: number;
  onSelectChapter: (index: number) => void;
}

export function AboutChapterInfo({
  chapters,
  activeIndex,
  onSelectChapter,
}: AboutChapterInfoProps) {
  const reducedMotion = useReducedMotion();
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  return (
    <div className="w-full space-y-1.5 sm:space-y-4 text-center">
      <div className="min-h-[64px] sm:min-h-[88px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeChapter.id}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{
              duration: reducedMotion ? 0.16 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-1.5 sm:space-y-2"
          >
            <div className="flex items-center justify-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full shadow-[0_0_10px_currentColor]"
                style={{
                  backgroundColor: activeChapter.dotColor,
                  color: activeChapter.dotColor,
                }}
              />
              <h3 className="text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-fg">
                {activeChapter.title}
              </h3>
            </div>
            <p className="mx-auto max-w-[36ch] text-xs sm:text-sm lg:text-base leading-relaxed text-muted">
              {activeChapter.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Centered capsule progress indicators directly below the description */}
      <div
        role="group"
        aria-label="Progreso de capítulos"
        className="flex items-center justify-center gap-2 pt-0.5 sm:pt-1.5"
      >
        {chapters.map((chapter, idx) => {
          const isActive = idx === activeIndex;

          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelectChapter(idx)}
              aria-pressed={isActive}
              aria-label={chapter.title}
              className="group py-2 px-0.5 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-8 bg-accent shadow-[0_0_10px_rgba(144,224,239,0.55)]"
                    : "w-2.5 bg-border group-hover:bg-muted"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ProjectItem } from "@/config/projects";

interface HeroProjectDetailsCardProps {
  project: ProjectItem;
  total: number;
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function HeroProjectDetailsCard({
  project,
  total,
  activeIndex,
  onSelectIndex,
}: HeroProjectDetailsCardProps) {
  return (
    <div className="flex h-[138px] sm:h-[180px] w-full flex-col justify-between rounded-lg border border-border bg-surface/88 p-3 sm:p-4 backdrop-blur-md shadow-[0_16px_40px_-14px_rgba(7,9,14,0.18)]">
      <div className="min-h-0 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-1.5"
          >
            <h3 className="text-sm sm:text-[15px] font-semibold leading-snug tracking-tight text-fg line-clamp-2">
              {project.title}
            </h3>
            <p className="text-xs text-muted leading-relaxed line-clamp-4">
              {project.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="flex items-center justify-center gap-1.5 pt-2"
        role="group"
        aria-label="Seleccionar proyecto destacado"
      >
        {Array.from({ length: total }).map((_, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-label={`Ir al proyecto ${idx + 1}`}
              aria-pressed={isCurrent}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                isCurrent ? "w-5 bg-accent" : "w-1.5 bg-border hover:bg-muted"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

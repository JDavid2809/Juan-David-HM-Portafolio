"use client";

import { AnimatePresence, motion } from "motion/react";
import { Box, Layers, LayoutGrid } from "lucide-react";
import type { ProjectItem } from "@/config/projects";

interface HeroProjectDetailsCardProps {
  project: ProjectItem;
  total: number;
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

function getCategoryIcon(category: ProjectItem["category"]) {
  if (category === "3D & Motion") {
    return <Box className="size-4 shrink-0 text-accent" aria-hidden="true" />;
  }
  if (category === "Sistemas") {
    return <Layers className="size-4 shrink-0 text-accent" aria-hidden="true" />;
  }
  return <LayoutGrid className="size-4 shrink-0 text-accent" aria-hidden="true" />;
}

export function HeroProjectDetailsCard({
  project,
  total,
  activeIndex,
  onSelectIndex,
}: HeroProjectDetailsCardProps) {
  return (
    <div className="flex h-[138px] sm:h-[180px] w-full flex-col justify-between rounded-2xl border border-border bg-surface/88 p-3 sm:p-5 backdrop-blur-md shadow-[0_16px_40px_-14px_rgba(7,9,14,0.18)]">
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
            <div className="flex items-center gap-2 min-w-0">
              {getCategoryIcon(project.category)}
              <h3 className="truncate text-sm sm:text-base font-semibold tracking-tight text-fg">
                {project.title}
              </h3>
            </div>
            <p className="text-xs text-muted leading-relaxed line-clamp-2">
              {project.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="space-y-2 sm:space-y-2.5 pt-1.5 sm:pt-2">
        <div className="flex items-center justify-center gap-1.5" role="group" aria-label="Seleccionar proyecto destacado">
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
                  isCurrent
                    ? "w-5 bg-accent"
                    : "w-1.5 bg-border hover:bg-muted"
                }`}
              />
            );
          })}
        </div>

        <a
          href="#projects"
          className="inline-flex h-8 sm:h-9 w-full items-center justify-center rounded-full bg-fg px-4 text-xs font-medium text-bg transition-colors hover:bg-accent hover:text-accent-fg"
        >
          Ver detalles
        </a>
      </div>
    </div>
  );
}

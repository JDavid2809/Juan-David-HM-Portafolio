"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { ProjectItem } from "@/config/projects";

interface ProjectRowProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectRow({ project, onSelect }: ProjectRowProps) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group w-full py-7 sm:py-9 text-left flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer transition-colors"
      >
        <div className="flex items-baseline gap-4 sm:gap-7 min-w-0 lg:max-w-[52%]">
          <span className="font-mono text-xs tabular-nums text-muted shrink-0">
            {project.index}
          </span>
          <div className="space-y-1.5 min-w-0">
            <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight text-fg group-hover:text-accent group-hover:translate-x-1.5 transition-all">
              {project.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed line-clamp-2">
              {project.summary}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 sm:gap-6 pl-8 lg:pl-0 shrink-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span>{project.category}</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>
          <span className="inline-flex size-10 items-center justify-center rounded-full border border-border text-fg group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg transition-colors">
            <ArrowUpRight
              className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </span>
        </div>
      </button>
    </motion.li>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  PROJECTS_HEADING,
  type ProjectCategory,
  type ProjectItem,
} from "@/config/projects";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { ProjectRow } from "@/components/sections/ProjectRow";
import { ProjectDetailDrawer } from "@/components/sections/ProjectDetailDrawer";

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory>("Todos");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered =
    category === "Todos"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-bg text-fg border-t border-border px-5 py-24 sm:px-10 sm:py-36"
    >
      <SectionReveal className="mx-auto max-w-6xl space-y-12 sm:space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2
            id="projects-heading"
            data-reveal
            className="font-display font-bold uppercase text-3xl sm:text-5xl tracking-[-0.015em] leading-[0.98] text-balance"
          >
            {PROJECTS_HEADING.lead}{" "}
            <span className="text-accent">{PROJECTS_HEADING.accent}</span>
          </h2>

          <div
            data-reveal
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          >
            {PROJECT_CATEGORIES.map((item) => {
              const isActive = item === category;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(item)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive ? "text-accent-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="active-project-filter"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ul
          data-reveal
          className="divide-y divide-border border-t border-b border-border"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project) => (
              <ProjectRow
                key={project.id}
                project={project}
                onSelect={setSelected}
              />
            ))}
          </AnimatePresence>
        </ul>
      </SectionReveal>

      <ProjectDetailDrawer
        project={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}

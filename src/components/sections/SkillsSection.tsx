"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SKILL_DISCIPLINES, SKILLS_HEADING } from "@/config/skills";
import { SectionReveal } from "@/components/motion/SectionReveal";

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>(SKILL_DISCIPLINES[0].id);
  const active =
    SKILL_DISCIPLINES.find((item) => item.id === activeId) ??
    SKILL_DISCIPLINES[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-surface text-fg border-t border-border px-5 py-24 sm:px-10 sm:py-36"
    >
      <SectionReveal className="mx-auto max-w-6xl space-y-12 sm:space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2
            id="skills-heading"
            data-reveal
            className="font-display font-bold uppercase text-3xl sm:text-5xl tracking-[-0.015em] leading-[0.98] max-w-[18ch] text-balance"
          >
            {SKILLS_HEADING.lead}{" "}
            <span className="text-accent">{SKILLS_HEADING.accent}</span>{" "}
            {SKILLS_HEADING.end}
          </h2>

          <div
            data-reveal
            role="tablist"
            aria-label="Disciplinas técnicas"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          >
            {SKILL_DISCIPLINES.map((discipline) => {
              const isSelected = discipline.id === active.id;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`skills-panel-${discipline.id}`}
                  onClick={() => setActiveId(discipline.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected ? "text-accent-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="active-skill-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{discipline.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`skills-panel-${active.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 pt-2"
          >
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-fg">
                {active.label}
              </h3>
              <p className="text-base text-muted leading-relaxed max-w-[44ch]">
                {active.summary}
              </p>
            </div>

            <ul className="lg:col-span-7 divide-y divide-border border-t border-b border-border">
              {active.items.map((skill) => (
                <li
                  key={skill.name}
                  className="group py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
                >
                  <span className="text-base sm:text-lg font-medium tracking-tight text-fg group-hover:text-accent transition-colors shrink-0">
                    {skill.name}
                  </span>
                  <span className="text-sm text-muted sm:text-right">
                    {skill.role}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </SectionReveal>
    </section>
  );
}

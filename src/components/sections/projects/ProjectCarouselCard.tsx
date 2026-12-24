"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/config/projects";

interface ProjectCarouselCardProps {
  project: ProjectItem;
  isActive: boolean;
  onActivate: () => void;
}

export function ProjectCarouselCard({
  project,
  isActive,
  onActivate,
}: ProjectCarouselCardProps) {
  return (
    <button
      type="button"
      onClick={onActivate}
      aria-label={
        isActive
          ? `Ver detalles de ${project.title}`
          : `Enfocar proyecto ${project.title}`
      }
      aria-pressed={isActive}
      className={`group relative h-[168px] w-[260px] sm:h-[212px] sm:w-[340px] lg:h-[268px] lg:w-[440px] overflow-hidden rounded-md border text-left transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
        isActive
          ? "border-accent/80 shadow-[0_14px_28px_-12px_rgba(15,23,42,0.24)] dark:shadow-[0_18px_36px_-12px_rgba(0,0,0,0.78)]"
          : "border-white/20 dark:border-white/15 shadow-[0_10px_22px_-12px_rgba(15,23,42,0.16)] dark:shadow-[0_12px_26px_-12px_rgba(0,0,0,0.65)] hover:border-accent/55"
      }`}
    >
      <Image
        src={project.imageSrc}
        alt={project.imageAlt}
        fill
        priority={isActive}
        sizes="(max-width: 639px) 260px, (max-width: 1023px) 340px, 440px"
        draggable={false}
        className="object-cover object-top select-none pointer-events-none transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Subtle top & bottom dark scrims for guaranteed legibility */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#07090E]/70 via-[#07090E]/22 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#07090E]/92 via-[#07090E]/42 to-transparent"
      />

      {/* Fast GPU focal contrast veil for flanking cards (zero blur lag) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-bg/25 dark:bg-[#07090E]/35 transition-opacity duration-300 ${
          isActive ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Top row: category dot + label on left, project index on right */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-3.5 sm:p-4">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(144,224,239,0.85)]"
          />
          {project.category}
        </span>
        <span className="font-mono text-[11px] font-semibold tabular-nums text-white/85">
          {project.index}
        </span>
      </div>

      {/* Bottom row: condensed title + stack preview + circular translucent button */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 sm:p-5">
        <div className="min-w-0 space-y-1">
          <h3 className="font-display font-bold uppercase text-base sm:text-xl lg:text-2xl leading-[1.04] tracking-[-0.01em] text-white line-clamp-2">
            {project.title}
          </h3>
          {project.stack.length > 0 ? (
            <p className="truncate font-mono text-[10px] sm:text-[11px] text-white/75">
              {project.stack.slice(0, 3).join(" · ")}
            </p>
          ) : null}
        </div>

        <span
          aria-hidden="true"
          className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-sm text-white transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg"
        >
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}

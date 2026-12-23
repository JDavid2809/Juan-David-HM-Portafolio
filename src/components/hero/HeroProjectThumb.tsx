"use client";

import Image from "next/image";
import type { ProjectItem } from "@/config/projects";

interface HeroProjectThumbProps {
  project: ProjectItem;
  isActive: boolean;
  onSelect: () => void;
}

const PREVIEW_THEMES: Record<string, string> = {
  "01": "from-[#0B1C4D] via-[#1D4ED8] to-[#60A5FA]",
  "02": "from-[#0F172A] via-[#1E3A8A] to-[#3B82F6]",
  "03": "from-[#172554] via-[#2563EB] to-[#93C5FD]",
  "04": "from-[#0C1428] via-[#1E40AF] to-[#38BDF8]",
};

export function HeroProjectThumb({
  project,
  isActive,
  onSelect,
}: HeroProjectThumbProps) {
  const gradient =
    PREVIEW_THEMES[project.index] ?? "from-[#0B1C4D] via-[#1D4ED8] to-[#60A5FA]";

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Mostrar proyecto ${project.title}`}
      aria-pressed={isActive}
      className={`group relative h-[104px] sm:h-[180px] w-full overflow-hidden rounded-2xl border p-1.5 backdrop-blur-md shadow-[0_14px_34px_-12px_rgba(7,9,14,0.18)] transition-all cursor-pointer text-left ${
        isActive
          ? "border-accent/60 bg-surface/85"
          : "border-border/80 bg-surface/65 opacity-85 hover:opacity-100 hover:border-accent/40"
      }`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-xl">
        {project.imageSrc ? (
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 639px) 46vw, 240px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className={`relative h-full w-full bg-gradient-to-br ${gradient} p-3 flex flex-col justify-between`}
          >
            {/* Minimal app-screen mockup chrome while user adds real screenshots */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="size-1.5 rounded-full bg-white/55" />
                <span className="size-1.5 rounded-full bg-white/35" />
                <span className="size-1.5 rounded-full bg-white/25" />
              </div>
              <span className="font-mono text-[10px] tracking-wider text-white/75 tabular-nums">
                {project.index}
              </span>
            </div>

            <div className="space-y-1.5" aria-hidden="true">
              <div className="h-2 w-3/4 rounded-full bg-white/30" />
              <div className="h-1.5 w-1/2 rounded-full bg-white/20" />
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                <div className="h-7 rounded-md bg-white/15" />
                <div className="h-7 rounded-md bg-white/20" />
                <div className="h-7 rounded-md bg-white/12" />
              </div>
            </div>
          </div>
        )}

        {/* Active subtle bottom bar */}
        {isActive ? (
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-0.5 bg-white/80"
          />
        ) : null}
      </div>
    </button>
  );
}

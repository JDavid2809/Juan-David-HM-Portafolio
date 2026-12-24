"use client";

import Image from "next/image";
import type { ProjectItem } from "@/config/projects";

interface HeroProjectThumbProps {
  project: ProjectItem;
  isActive: boolean;
  onSelect: () => void;
}

export function HeroProjectThumb({
  project,
  isActive,
  onSelect,
}: HeroProjectThumbProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Mostrar proyecto ${project.title}`}
      aria-pressed={isActive}
      className={`group relative h-[104px] sm:h-[180px] w-full overflow-hidden rounded-lg border bg-surface/90 p-1.5 backdrop-blur-md shadow-[0_14px_34px_-12px_rgba(7,9,14,0.18)] transition-all cursor-pointer text-left ${
        isActive
          ? "border-accent/70 ring-1 ring-accent/35"
          : "border-border/80 opacity-85 hover:opacity-100 hover:border-accent/45"
      }`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[6px]">
        <Image
          src={project.imageSrc}
          alt={project.imageAlt}
          fill
          priority={isActive}
          sizes="(max-width: 639px) 46vw, 240px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
    </button>
  );
}

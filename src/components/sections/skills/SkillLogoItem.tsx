"use client";

import Image from "next/image";
import type { SkillToolItem } from "@/config/skills";

interface SkillLogoItemProps {
  tool: SkillToolItem;
}

export function SkillLogoItem({ tool }: SkillLogoItemProps) {
  const darkClass =
    tool.darkVariant === "invert-hue"
      ? "dark:invert dark:hue-rotate-180"
      : tool.darkVariant === "invert"
        ? "dark:invert"
        : "";

  if (tool.isWordmark) {
    return (
      <div className="group inline-flex items-center shrink-0 select-none transition-transform duration-300 hover:scale-[1.06]">
        <span className="relative flex h-8 w-24 sm:h-10 sm:w-28 lg:h-11 lg:w-32 shrink-0 items-center justify-center">
          <Image
            src={tool.logoSrc}
            alt={tool.name}
            fill
            sizes="128px"
            draggable={false}
            className={`object-contain select-none pointer-events-none ${darkClass}`}
          />
        </span>
      </div>
    );
  }

  return (
    <div className="group inline-flex items-center gap-3.5 sm:gap-4 shrink-0 select-none transition-transform duration-300 hover:scale-[1.05]">
      <span className="relative flex size-9 sm:size-11 lg:size-12 shrink-0 items-center justify-center">
        <Image
          src={tool.logoSrc}
          alt={tool.name}
          fill
          sizes="48px"
          draggable={false}
          className={`object-contain select-none pointer-events-none ${darkClass}`}
        />
      </span>

      <span className="text-xl sm:text-2xl lg:text-[1.9rem] font-medium tracking-[-0.025em] text-fg/90 group-hover:text-fg transition-colors whitespace-nowrap">
        {tool.name}
      </span>
    </div>
  );
}

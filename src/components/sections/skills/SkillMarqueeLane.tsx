"use client";

import type { SkillLane } from "@/config/skills";
import { SkillLogoItem } from "@/components/sections/skills/SkillLogoItem";

interface SkillMarqueeLaneProps {
  lane: SkillLane;
  reducedMotion: boolean;
  onHoverChange: (hovered: boolean) => void;
}

export function SkillMarqueeLane({
  lane,
  reducedMotion,
  onHoverChange,
}: SkillMarqueeLaneProps) {
  const halfItems =
    lane.items.length < 8
      ? [
          ...lane.items.map((tool) => ({ tool, copyIdx: 0 })),
          ...lane.items.map((tool) => ({ tool, copyIdx: 1 })),
        ]
      : lane.items.map((tool) => ({ tool, copyIdx: 0 }));

  return (
    <div aria-label={lane.label} className="w-full">

      {reducedMotion ? (
        <div className="mx-auto max-w-5xl px-5 sm:px-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12 sm:gap-y-6">
          {lane.items.map((tool) => (
            <SkillLogoItem key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div
          className="skills-marquee-mask w-full overflow-hidden py-2"
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
        >
          <div
            data-skills-track
            data-direction={lane.direction}
            data-duration={lane.durationSeconds}
            className="flex w-max will-change-transform"
          >
            <div className="flex shrink-0 items-center gap-10 sm:gap-14 lg:gap-16 pr-10 sm:pr-14 lg:pr-16">
              {halfItems.map(({ tool, copyIdx }) => (
                <SkillLogoItem key={`${tool.id}-${copyIdx}`} tool={tool} />
              ))}
            </div>

            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-10 sm:gap-14 lg:gap-16 pr-10 sm:pr-14 lg:pr-16"
            >
              {halfItems.map(({ tool, copyIdx }) => (
                <SkillLogoItem key={`dup-${tool.id}-${copyIdx}`} tool={tool} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

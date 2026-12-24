"use client";

import { useCallback, useImperativeHandle, useRef, type Ref } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { AboutChapter } from "@/config/about";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface AboutKineticArcHandle {
  setProgress: (normalizedProgress: number) => void;
}

interface AboutKineticArcProps {
  ref?: Ref<AboutKineticArcHandle>;
  chapters: readonly AboutChapter[];
  activeIndex: number;
  onSelectChapter: (index: number) => void;
}

const VIEW_W = 240;
const VIEW_H = 146;
const CX = 120;
const CY = 106;
const RADIUS = 92;
const START_DEG = -110;
const END_DEG = 110;
const SWEEP_DEG = END_DEG - START_DEG;

function round2(value: number) {
  return Number(value.toFixed(2));
}

function arcPoint(deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: round2(CX + Math.cos(rad) * RADIUS),
    y: round2(CY + Math.sin(rad) * RADIUS),
  };
}

const START_PT = arcPoint(START_DEG);
const END_PT = arcPoint(END_DEG);
const ARC_PATH = `M ${START_PT.x} ${START_PT.y} A ${RADIUS} ${RADIUS} 0 1 1 ${END_PT.x} ${END_PT.y}`;
const ARC_LENGTH = round2((SWEEP_DEG / 360) * 2 * Math.PI * RADIUS);

export function AboutKineticArc({
  ref,
  chapters,
  activeIndex,
  onSelectChapter,
}: AboutKineticArcProps) {
  const reducedMotion = useReducedMotion();
  const progressPathRef = useRef<SVGPathElement>(null);
  const pointerGroupRef = useRef<SVGGElement>(null);

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  const isLongTitle = activeChapter.coreTitle.length > 12;
  const total = chapters.length;

  const setProgress = useCallback((normalizedProgress: number) => {
    const p = Math.max(0, Math.min(1, normalizedProgress));

    if (progressPathRef.current) {
      progressPathRef.current.style.strokeDashoffset = String(
        round2(ARC_LENGTH * (1 - p))
      );
    }

    if (pointerGroupRef.current) {
      const pt = arcPoint(START_DEG + p * SWEEP_DEG);
      pointerGroupRef.current.setAttribute(
        "transform",
        `translate(${pt.x} ${pt.y})`
      );
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      setProgress,
    }),
    [setProgress]
  );

  return (
    <div className="relative mx-auto w-[192px] sm:w-[270px] lg:w-[340px] xl:w-[360px] aspect-[240/146] select-none">
      {/* Open 220° minimalist kinetic semi-arc */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        {/* Subtle base track */}
        <path
          d={ARC_PATH}
          stroke="currentColor"
          className="text-border"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Active sweeping arc in #90E0EF */}
        <path
          ref={progressPathRef}
          d={ARC_PATH}
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={ARC_LENGTH}
          strokeDashoffset={ARC_LENGTH}
          style={{
            filter: "drop-shadow(0 0 6px rgba(144, 224, 239, 0.55))",
          }}
        />

        {/* Sliding luminous pointer */}
        <g
          ref={pointerGroupRef}
          transform={`translate(${START_PT.x} ${START_PT.y})`}
        >
          <circle r="10" fill="var(--accent)" fillOpacity="0.28" />
          <circle
            r="5"
            fill="var(--accent)"
            stroke="var(--surface)"
            strokeWidth="2"
          />
        </g>
      </svg>

      {/* Accessible waypoint dot triggers (no numbers) */}
      {chapters.map((chapter, idx) => {
        const fraction = total > 1 ? idx / (total - 1) : 0;
        const pt = arcPoint(START_DEG + fraction * SWEEP_DEG);
        const isReached = idx <= activeIndex;
        const isActive = idx === activeIndex;

        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => onSelectChapter(idx)}
            aria-label={chapter.title}
            aria-pressed={isActive}
            style={{
              left: `${round2((pt.x / VIEW_W) * 100)}%`,
              top: `${round2((pt.y / VIEW_H) * 100)}%`,
            }}
            className="absolute z-20 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <span
              aria-hidden="true"
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "h-2.5 w-2.5 opacity-0"
                  : isReached
                    ? "h-2 w-2 bg-accent shadow-[0_0_8px_rgba(144,224,239,0.65)]"
                    : "h-1.5 w-1.5 bg-muted/60 hover:bg-accent-ink hover:scale-125"
              }`}
            />
          </button>
        );
      })}

      {/* Open editorial centerpiece inside the arch (no closed circle) */}
      <div
        style={{ left: 0, right: 0, top: "63%" }}
        className="pointer-events-none absolute w-full -translate-y-1/2 px-3 sm:px-5 flex items-center justify-center text-center"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeChapter.id}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }
            }
            transition={{
              duration: reducedMotion ? 0.16 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full text-center flex items-center justify-center"
          >
            <span
              className={`font-display font-bold uppercase leading-none tracking-[-0.015em] text-fg whitespace-nowrap ${
                isLongTitle
                  ? "text-[0.98rem] sm:text-[1.28rem] lg:text-[1.72rem]"
                  : "text-[1.18rem] sm:text-2xl lg:text-[2.05rem]"
              }`}
            >
              {activeChapter.coreTitle}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

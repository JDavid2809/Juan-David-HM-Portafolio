"use client";

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type Ref,
} from "react";
import Image from "next/image";
import { gsap } from "gsap";
import type { AboutChapter } from "@/config/about";

export interface AboutObjectCarouselHandle {
  setProgress: (chapterProgress: number) => void;
}

interface AboutObjectCarouselProps {
  ref?: Ref<AboutObjectCarouselHandle>;
  chapters: readonly AboutChapter[];
  activeIndex: number;
  onSelectChapter: (index: number) => void;
}

const DEFAULT_RADIUS_X = 196;

function getResponsiveRadius(width: number) {
  if (width >= 1024) return 196;
  if (width >= 640) return 156;
  return 108;
}

function round2(value: number) {
  return Number(value.toFixed(2));
}

function computeOrbit(index: number, chapterProgress: number, radiusX: number) {
  const theta = (index - chapterProgress) * (Math.PI / 2);
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  const depth = (cos + 1) / 2;

  const x = round2(sin * radiusX);
  const y = round2((1 - depth) * 18 - 6);
  const scale = round2(0.52 + depth * 0.48);
  const rotateY = round2(-sin * 26);
  const vis = Math.max(0, (cos + 0.7) / 1.7);
  const opacity = round2(Math.pow(vis, 0.62));
  const zIndex = Math.round(depth * 30);

  const shadowScale = round2(0.48 + depth * 0.56);
  const shadowOpacity = round2(opacity * (0.38 + depth * 0.52));

  return {
    x,
    y,
    scale,
    rotateY,
    opacity,
    zIndex,
    shadowScale,
    shadowOpacity,
  };
}

export function AboutObjectCarousel({
  ref,
  chapters,
  activeIndex,
  onSelectChapter,
}: AboutObjectCarouselProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const progressRef = useRef(0);
  const radiusXRef = useRef(DEFAULT_RADIUS_X);

  const applyOrbit = useCallback(
    (chapterProgress: number) => {
      progressRef.current = chapterProgress;
      const radiusX = radiusXRef.current;

      chapters.forEach((_, idx) => {
        const itemEl = itemRefs.current[idx];
        const shadowEl = shadowRefs.current[idx];
        const o = computeOrbit(idx, chapterProgress, radiusX);

        if (itemEl) {
          gsap.set(itemEl, {
            xPercent: -50,
            yPercent: -50,
            x: o.x,
            y: o.y,
            scale: o.scale,
            rotationY: o.rotateY,
            opacity: o.opacity,
            zIndex: o.zIndex,
            pointerEvents: o.opacity < 0.15 ? "none" : "auto",
          });
        }

        if (shadowEl) {
          gsap.set(shadowEl, {
            xPercent: -50,
            x: o.x,
            scaleX: o.shadowScale,
            scaleY: round2(0.68 + o.shadowScale * 0.32),
            opacity: o.shadowOpacity,
            zIndex: Math.max(0, o.zIndex - 1),
          });
        }
      });
    },
    [chapters]
  );

  useImperativeHandle(
    ref,
    () => ({
      setProgress: applyOrbit,
    }),
    [applyOrbit]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const syncRadius = () => {
      radiusXRef.current = getResponsiveRadius(window.innerWidth);
      applyOrbit(progressRef.current);
    };

    syncRadius();

    const observer = new ResizeObserver(() => {
      syncRadius();
    });
    observer.observe(stage);

    return () => {
      observer.disconnect();
    };
  }, [applyOrbit]);

  const activeChapter = chapters[activeIndex] ?? chapters[0];

  return (
    <div
      ref={stageRef}
      className="relative mx-auto flex h-[146px] sm:h-[248px] lg:h-[320px] w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[580px] items-center justify-center select-none"
      style={{ perspective: "1000px" }}
    >
      {/* Subtle ambient glow strictly beneath the active front object */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-2 sm:bottom-5 lg:bottom-7 h-10 sm:h-12 w-32 sm:w-44 -translate-x-1/2 rounded-full blur-2xl opacity-30 dark:opacity-25 transition-colors duration-500"
        style={{ backgroundColor: activeChapter.dotColor }}
      />

      {/* Minimalist floating shadows (one per object, scaled by orbit depth) */}
      {chapters.map((chapter, idx) => {
        const init = computeOrbit(idx, 0, DEFAULT_RADIUS_X);
        return (
          <span
            key={`shadow-${chapter.id}`}
            ref={(el) => {
              shadowRefs.current[idx] = el;
            }}
            aria-hidden="true"
            style={{
              transform: `translate(-50%, 0) translate3d(${init.x}px, 0, 0) scale(${init.shadowScale}, ${round2(
                0.68 + init.shadowScale * 0.32
              )})`,
              opacity: init.shadowOpacity,
              zIndex: Math.max(0, init.zIndex - 1),
            }}
            className="pointer-events-none absolute left-1/2 bottom-3 sm:bottom-6 lg:bottom-8 h-4 sm:h-5 w-24 sm:w-32 lg:w-36 rounded-[100%] bg-slate-900/20 dark:bg-black/70 blur-md will-change-transform"
          />
        );
      })}

      {/* 3D horizontal orbital carousel of borderless floating 3D illustrations */}
      {chapters.map((chapter, idx) => {
        const init = computeOrbit(idx, 0, DEFAULT_RADIUS_X);
        const isActive = idx === activeIndex;

        return (
          <button
            key={chapter.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => onSelectChapter(idx)}
            aria-label={chapter.title}
            aria-pressed={isActive}
            style={{
              transform: `translate(-50%, -50%) translate3d(${init.x}px, ${init.y}px, 0) scale(${init.scale}) rotateY(${init.rotateY}deg)`,
              opacity: init.opacity,
              zIndex: init.zIndex,
              pointerEvents: init.opacity < 0.15 ? "none" : "auto",
              transformStyle: "preserve-3d",
            }}
            className="group absolute left-1/2 top-[44%] flex items-center justify-center rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent cursor-pointer will-change-transform"
          >
            <div className="relative h-24 w-28 sm:h-36 sm:w-44 lg:h-48 lg:w-56">
              <Image
                src={chapter.imageSrc}
                alt={chapter.imageAlt}
                fill
                sizes="(max-width: 639px) 128px, (max-width: 1023px) 176px, 224px"
                priority={idx === 0}
                draggable={false}
                className={`object-contain select-none pointer-events-none transition-[filter] duration-300 ${
                  isActive
                    ? "drop-shadow-[0_18px_28px_rgba(0,119,182,0.22)] dark:drop-shadow-[0_22px_34px_rgba(144,224,239,0.18)]"
                    : "drop-shadow-[0_12px_20px_rgba(15,23,42,0.14)] dark:drop-shadow-[0_14px_22px_rgba(0,0,0,0.45)]"
                }`}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}

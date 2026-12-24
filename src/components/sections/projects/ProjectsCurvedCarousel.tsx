"use client";

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type Ref,
} from "react";
import { gsap } from "gsap";
import type { ProjectItem } from "@/config/projects";
import { ProjectCarouselCard } from "@/components/sections/projects/ProjectCarouselCard";

export interface ProjectsCurvedCarouselHandle {
  setProgress: (projectProgress: number) => void;
}

interface ProjectsCurvedCarouselProps {
  ref?: Ref<ProjectsCurvedCarouselHandle>;
  projects: readonly ProjectItem[];
  activeIndex: number;
  onFocusProject: (index: number) => void;
  onOpenDetails: (project: ProjectItem) => void;
}

const DEFAULT_RADIUS_X = 490;

function getResponsiveRadius(width: number) {
  if (width >= 1024) return 490;
  if (width >= 640) return 375;
  return 275;
}

function round2(value: number) {
  return Number(value.toFixed(2));
}

function computeCylinder(
  index: number,
  projectProgress: number,
  radiusX: number,
  total: number
) {
  const stepAngle = (2 * Math.PI) / Math.max(1, total);
  const theta = (index - projectProgress) * stepAngle;
  const sin = Math.sin(theta);
  const cos = Math.cos(theta);
  const depth = (cos + 1) / 2;

  const x = round2(sin * radiusX);
  const y = 0;
  const z = round2((cos - 1) * 140);
  const rotateY = round2(-sin * 26);
  const scale = round2(0.72 + depth * 0.28);
  const vis = Math.max(0, (cos + 0.65) / 1.65);
  const opacity = round2(Math.pow(vis, 0.7));
  const zIndex = Math.round(depth * 30);

  return { x, y, z, rotateY, scale, opacity, zIndex };
}

export function ProjectsCurvedCarousel({
  ref,
  projects,
  activeIndex,
  onFocusProject,
  onOpenDetails,
}: ProjectsCurvedCarouselProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef(0);
  const radiusRef = useRef(DEFAULT_RADIUS_X);

  const applyCylinder = useCallback(
    (projectProgress: number) => {
      progressRef.current = projectProgress;
      const radiusX = radiusRef.current;

      projects.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        const c = computeCylinder(idx, projectProgress, radiusX, projects.length);

        gsap.set(el, {
          xPercent: -50,
          yPercent: -50,
          x: c.x,
          y: c.y,
          z: c.z,
          rotationY: c.rotateY,
          scale: c.scale,
          opacity: c.opacity,
          zIndex: c.zIndex,
          pointerEvents: c.opacity < 0.15 ? "none" : "auto",
        });
      });
    },
    [projects]
  );

  useImperativeHandle(
    ref,
    () => ({
      setProgress: applyCylinder,
    }),
    [applyCylinder]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const syncRadius = () => {
      radiusRef.current = getResponsiveRadius(window.innerWidth);
      applyCylinder(progressRef.current);
    };

    syncRadius();

    const observer = new ResizeObserver(() => {
      syncRadius();
    });
    observer.observe(stage);

    return () => {
      observer.disconnect();
    };
  }, [applyCylinder]);

  return (
    <div
      ref={stageRef}
      className="skills-marquee-mask relative h-[210px] sm:h-[276px] lg:h-[344px] w-full overflow-x-clip select-none"
      style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
    >
      {projects.map((project, idx) => {
        const init = computeCylinder(idx, 0, DEFAULT_RADIUS_X, projects.length);
        const isActive = idx === activeIndex;

        return (
          <div
            key={project.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{
              transform: `translate(-50%, -50%) translate3d(${init.x}px, ${init.y}px, ${init.z}px) rotateY(${init.rotateY}deg) scale(${init.scale})`,
              opacity: init.opacity,
              zIndex: init.zIndex,
              pointerEvents: init.opacity < 0.15 ? "none" : "auto",
            }}
            className="absolute left-1/2 top-1/2 will-change-transform"
          >
            <ProjectCarouselCard
              project={project}
              isActive={isActive}
              onActivate={() =>
                isActive ? onOpenDetails(project) : onFocusProject(idx)
              }
            />
          </div>
        );
      })}
    </div>
  );
}

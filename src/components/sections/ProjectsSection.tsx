"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS, PROJECTS_HEADING, type ProjectItem } from "@/config/projects";
import {
  ProjectsCurvedCarousel,
  type ProjectsCurvedCarouselHandle,
} from "@/components/sections/projects/ProjectsCurvedCarousel";
import { ProjectDetailDrawer } from "@/components/sections/ProjectDetailDrawer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PIN_MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const SWEEP_START = 0.04;
const SWEEP_DURATION = 0.84;

function subscribePinMotion(callback: () => void) {
  const mql = window.matchMedia(PIN_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getPinMotionSnapshot() {
  return window.matchMedia(PIN_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<ProjectsCurvedCarouselHandle>(null);
  const progressProxyRef = useRef({ value: 0 });
  const prevIndexRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const reducedMotion = useReducedMotion();
  const isScrollPinned = useSyncExternalStore(
    subscribePinMotion,
    getPinMotionSnapshot,
    getServerSnapshot
  );

  const totalProjects = PROJECTS.length;
  const maxStep = Math.max(1, totalProjects - 1);
  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  const syncVisuals = useCallback(
    (normalizedProgress: number) => {
      const p = Math.max(0, Math.min(1, normalizedProgress));
      carouselRef.current?.setProgress(p * maxStep);

      const nextIndex = Math.min(
        totalProjects - 1,
        Math.max(0, Math.round(p * maxStep))
      );
      if (nextIndex !== prevIndexRef.current) {
        prevIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    },
    [maxStep, totalProjects]
  );

  useEffect(() => {
    const proxy = progressProxyRef.current;
    return () => {
      gsap.killTweensOf(proxy);
    };
  }, []);

  const handleSelectProject = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalProjects - 1, index));
      const targetProgress = clamped / maxStep;
      const st = scrollTriggerRef.current;

      if (isScrollPinned && st) {
        const targetScrollProgress =
          SWEEP_START + (clamped / maxStep) * SWEEP_DURATION;
        const targetY = st.start + (st.end - st.start) * targetScrollProgress;
        window.scrollTo({ top: targetY, behavior: "smooth" });
        return;
      }

      prevIndexRef.current = clamped;
      setActiveIndex(clamped);

      if (reducedMotion) {
        progressProxyRef.current.value = targetProgress;
        carouselRef.current?.setProgress(targetProgress * maxStep);
        return;
      }

      gsap.to(progressProxyRef.current, {
        value: targetProgress,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: () => {
          carouselRef.current?.setProgress(
            progressProxyRef.current.value * maxStep
          );
        },
      });
    },
    [isScrollPinned, maxStep, reducedMotion, totalProjects]
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const createScrollTimeline = (
        endDistance: string,
        scrubValue: number
      ) => {
        const proxy = progressProxyRef.current;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: endDistance,
            pin: true,
            anticipatePin: 1,
            scrub: scrubValue,
            refreshPriority: -1,
            invalidateOnRefresh: true,
          },
        });

        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        tl.fromTo(
          proxy,
          { value: 0 },
          {
            value: 1,
            ease: "none",
            duration: SWEEP_DURATION,
            onUpdate: () => {
              syncVisuals(proxy.value);
            },
          },
          SWEEP_START
        ).to(
          {},
          { duration: 1 - SWEEP_START - SWEEP_DURATION },
          SWEEP_START + SWEEP_DURATION
        );

        return () => {
          scrollTriggerRef.current = null;
          proxy.value = 0;
          syncVisuals(0);
        };
      };

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => createScrollTimeline("+=340%", 0.55)
      );

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => createScrollTimeline("+=260%", 0.5)
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [syncVisuals], revertOnUpdate: true }
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative bg-transparent text-fg h-svh motion-reduce:h-auto motion-reduce:min-h-svh flex flex-col justify-between overflow-hidden pt-6 pb-5 sm:pt-12 sm:pb-8 lg:pt-14 lg:pb-10"
    >
      <div
        data-scroll-focus
        data-scroll-focus-end="top 22%"
        className="flex h-full w-full flex-col justify-between gap-4"
      >
        {/* Unified centerpiece: giant 2-line display title overlapping behind the curved strip */}
        <div className="my-auto flex w-full flex-col items-start">
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-4 lg:gap-8 px-5 sm:px-10">
            <h2
              id="projects-heading"
              className="font-display font-bold uppercase leading-[0.96] tracking-[-0.02em] text-[clamp(2.5rem,7.2vw,6.2rem)] pt-[0.14em]"
            >
              <span className="block text-fg">{PROJECTS_HEADING.lineOne}</span>
              <span className="block wordmark-letter text-accent dark:text-accent/95 pt-[0.06em]">
                {PROJECTS_HEADING.lineTwo}
              </span>
            </h2>

            <div className="max-w-[38ch] lg:text-right space-y-3 lg:pb-2">
              <p className="text-[11px] sm:text-sm leading-snug sm:leading-relaxed text-muted">
                {PROJECTS_HEADING.subtitle}
              </p>

              <div className="hidden sm:flex items-center lg:justify-end gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg/80">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(144,224,239,0.85)]"
                  />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeProject.category}
                      initial={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }
                      }
                      animate={
                        reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                      }
                      exit={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: reducedMotion ? 0.14 : 0.22 }}
                    >
                      {activeProject.category}
                    </motion.span>
                  </AnimatePresence>
                </span>

                <span
                  aria-hidden="true"
                  className="h-1 w-24 overflow-hidden rounded-full bg-border/80"
                >
                  <span
                    className="block h-full rounded-full bg-accent transition-all duration-300"
                    style={{
                      width: `${((activeIndex + 1) / totalProjects) * 100}%`,
                    }}
                  />
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-20 -mt-1 sm:-mt-2 lg:-mt-6 w-full">
            <ProjectsCurvedCarousel
              ref={carouselRef}
              projects={PROJECTS}
              activeIndex={activeIndex}
              onFocusProject={handleSelectProject}
              onOpenDetails={setSelected}
            />
          </div>
        </div>

        {/* Bottom Editorial Footer Bar */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl shrink-0 flex-col lg:flex-row lg:items-end justify-between gap-4 px-5 sm:px-10">
          <div className="min-h-[64px] sm:min-h-[72px] min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: reducedMotion ? 0.16 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-3.5 sm:gap-5"
              >
                <span className="font-display font-bold text-3xl sm:text-5xl leading-none tabular-nums text-accent-ink dark:text-accent shrink-0">
                  {activeProject.index}
                </span>

                <div className="min-w-0 space-y-1">
                  <h3 className="font-display font-bold uppercase text-lg sm:text-2xl leading-tight tracking-tight text-fg">
                    {activeProject.title}
                  </h3>
                  <p className="max-w-[46ch] text-xs sm:text-sm leading-relaxed text-muted line-clamp-2">
                    {activeProject.summary}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 sm:gap-5 shrink-0">
            <div
              role="group"
              aria-label="Seleccionar proyecto"
              className="flex items-center gap-1.5"
            >
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => handleSelectProject(idx)}
                    aria-label={`Ir a ${project.title}`}
                    aria-pressed={isActive}
                    className="group py-2 px-0.5 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-accent shadow-[0_0_10px_rgba(144,224,239,0.55)]"
                          : "w-2.5 bg-border group-hover:bg-muted"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
              {activeProject.liveUrl ? (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/85 px-4 py-2 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent-ink whitespace-nowrap"
                >
                  <span>Visitar sitio</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={() => setSelected(activeProject)}
                className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-xs font-medium text-bg transition-colors hover:bg-accent hover:text-accent-fg cursor-pointer whitespace-nowrap"
              >
                <span>Ver detalles</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectDetailDrawer
        project={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}

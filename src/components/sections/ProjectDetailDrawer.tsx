"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/config/projects";
import { ProjectTechIcon } from "@/components/sections/projects/ProjectTechIcon";

interface ProjectDetailDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailDrawer({
  project,
  onClose,
}: ProjectDetailDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07090E]/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="no-scrollbar overscroll-contain relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto bg-bg text-fg border-l border-border p-6 sm:p-10"
          >
            <div className="space-y-8">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs tabular-nums text-muted">
                  {project.index} · {project.category} · {project.year}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar detalle del proyecto"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-fg hover:border-accent hover:text-accent-ink transition-colors cursor-pointer"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3">
                <h3
                  id="project-drawer-title"
                  className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight text-balance"
                >
                  {project.title}
                </h3>
                <p className="text-base text-muted leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface">
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 496px"
                  className="object-cover object-top"
                />
              </div>

              <div className="divide-y divide-border border-t border-b border-border">
                <div className="py-5 space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-accent-ink">
                    Desafío
                  </h4>
                  <p className="text-sm sm:text-base text-fg/90 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="py-5 space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-accent-ink">
                    Solución técnica
                  </h4>
                  <p className="text-sm sm:text-base text-fg/90 leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                {project.stack.length > 0 ? (
                  <div className="py-5 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-muted">
                      Tecnologías
                    </h4>
                    <ul className="flex flex-wrap items-center gap-4 sm:gap-5">
                      {project.stack.map((tech) => (
                        <ProjectTechIcon key={tech} name={tech} />
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              {project.isTemplateData ? (
                <p className="text-xs text-muted leading-relaxed">
                  Entrada de ejemplo lista para reemplazar con tu caso real, capturas y enlaces en <code className="font-mono text-fg">src/config/projects.ts</code>.
                </p>
              ) : null}
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  onClick={project.liveUrl.startsWith("#") ? onClose : undefined}
                  target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                  rel={project.liveUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-accent-fg transition-transform hover:-translate-y-0.5"
                >
                  <span>Ver proyecto</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-accent-fg transition-transform hover:-translate-y-0.5"
                >
                  <span>Solicitar detalles</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-medium text-fg hover:border-accent transition-colors"
                >
                  <span>Código fuente</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

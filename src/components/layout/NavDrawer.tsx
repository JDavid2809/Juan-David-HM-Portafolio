"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { HERO_IDENTITY, HERO_NAV_LINKS } from "@/config/hero";

interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function NavDrawer({ open, onClose }: NavDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Navegación principal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-bg/96 backdrop-blur-xl px-6 py-6 sm:px-10 sm:py-8"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-fg">
              {HERO_IDENTITY.mark}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar menú"
              className="inline-flex items-center gap-2 h-9 px-3 rounded-full border border-border bg-surface text-xs font-medium text-fg hover:border-accent transition-colors cursor-pointer"
            >
              <X className="size-3.5" aria-hidden="true" />
              <span>Cerrar</span>
            </button>
          </div>

          <nav className="my-auto max-w-2xl" aria-label="Secciones del portafolio">
            <ul className="divide-y divide-border border-t border-b border-border">
              {HERO_NAV_LINKS.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.04 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-5 sm:py-6 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-fg hover:text-accent-ink transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="size-6 sm:size-8 text-muted group-hover:text-accent-ink group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <span>{HERO_IDENTITY.role}</span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              {HERO_IDENTITY.status}
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

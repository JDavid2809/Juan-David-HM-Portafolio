"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  X,
} from "lucide-react";
import type { CertificateItem } from "@/config/certificates";

interface CertificatePreviewModalProps {
  items: readonly CertificateItem[];
  activeItem: CertificateItem | null;
  onSelect: (item: CertificateItem) => void;
  onClose: () => void;
}

export function CertificatePreviewModal({
  items,
  activeItem,
  onSelect,
  onClose,
}: CertificatePreviewModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  const currentIndex = activeItem
    ? items.findIndex((entry) => entry.id === activeItem.id)
    : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < items.length - 1;

  useEffect(() => {
    if (!activeItem) return;

    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && hasPrev) {
        onSelect(items[currentIndex - 1]);
      } else if (event.key === "ArrowRight" && hasNext) {
        onSelect(items[currentIndex + 1]);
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
  }, [activeItem, currentIndex, hasNext, hasPrev, items, onClose, onSelect]);

  const PlaceholderIcon =
    activeItem?.category === "Reconocimientos" ? Award : BadgeCheck;

  const actionHref = activeItem?.pdfSrc ?? activeItem?.credentialUrl;
  const actionLabel = activeItem?.pdfSrc ? "ABRIR PDF" : "VER CERTIFICADO";
  const hasExternalVerify = Boolean(
    activeItem?.pdfSrc &&
      activeItem?.credentialUrl &&
      activeItem.credentialUrl.startsWith("https://")
  );

  return (
    <AnimatePresence>
      {activeItem ? (
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07090E]/72 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="no-scrollbar overscroll-contain relative z-10 max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-lg border border-border bg-fg text-bg dark:bg-[#0D121B] dark:text-fg shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Left Column: Framed certificate cover showcase */}
            <div className="md:col-span-7 bg-surface/95 dark:bg-[#07090E] p-4 sm:p-6 flex items-center justify-center">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-border/70 bg-bg">
                {activeItem.imageSrc ? (
                  <Image
                    src={activeItem.imageSrc}
                    alt={activeItem.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, 520px"
                    className="object-contain p-2 select-none"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center bg-[radial-gradient(ellipse_at_center,var(--accent-soft)_0%,transparent_72%)]">
                    <span className="flex size-14 items-center justify-center rounded-xl border border-accent/45 bg-surface/90">
                      <PlaceholderIcon
                        className="size-7 text-accent-ink"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="space-y-1 max-w-xs">
                      <p className="font-display font-bold uppercase text-lg leading-tight text-fg">
                        {activeItem.title}
                      </p>
                      <p className="text-xs text-muted">{activeItem.issuer}</p>
                    </div>
                    <p className="font-mono text-[10px] text-muted/85">
                      Sube tus PDF a public/certificados/
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: High-contrast editorial details */}
            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-75">
                  <span>{activeItem.category}</span>{" "}
                  <span className="text-accent font-semibold">/</span>{" "}
                  <span className="tabular-nums">{activeItem.year}</span>
                </p>

                <h3
                  id="certificate-modal-title"
                  className="font-display font-bold uppercase text-2xl sm:text-3xl leading-[0.98] tracking-[-0.015em]"
                >
                  {activeItem.title}
                </h3>

                <p className="text-xs font-mono uppercase tracking-[0.1em] opacity-70">
                  {activeItem.issuer}
                </p>

                <p className="text-sm leading-relaxed opacity-85">
                  {activeItem.summary}
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  {actionHref ? (
                    <a
                      href={actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent-fg transition-opacity hover:opacity-90 whitespace-nowrap"
                    >
                      <span>{actionLabel}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {hasExternalVerify ? (
                    <a
                      href={activeItem?.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 px-3 py-2.5 font-mono text-xs uppercase tracking-[0.08em] opacity-90 transition-colors hover:border-accent hover:text-accent whitespace-nowrap"
                    >
                      <span>VERIFICAR</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar detalle del certificado"
                    className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs uppercase tracking-[0.1em] opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <span>CERRAR</span>
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

                {items.length > 1 ? (
                  <div className="flex items-center gap-2 pt-2 border-t border-white/15">
                    <button
                      type="button"
                      onClick={() => hasPrev && onSelect(items[currentIndex - 1])}
                      disabled={!hasPrev}
                      aria-label="Anterior certificado"
                      className="inline-flex size-8 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowLeft className="size-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => hasNext && onSelect(items[currentIndex + 1])}
                      disabled={!hasNext}
                      aria-label="Siguiente certificado"
                      className="inline-flex size-8 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

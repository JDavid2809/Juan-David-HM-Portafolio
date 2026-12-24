"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-transparent text-fg px-5 pt-24 pb-12 sm:px-10 sm:pt-36 sm:pb-14"
    >
      <SectionReveal
        scrollFocus
        scrollFocusEnd="top 58%"
        className="mx-auto max-w-6xl space-y-16 sm:space-y-24"
      >
        <div className="space-y-8">
          <h2
            id="contact-heading"
            data-reveal
            className="font-display font-bold uppercase text-4xl sm:text-6xl lg:text-[4.8rem] tracking-[-0.02em] leading-[0.94] max-w-[14ch] text-balance"
          >
            {CONTACT_CONFIG.headingLead}{" "}
            <span className="text-accent-ink">{CONTACT_CONFIG.headingAccent}</span>
          </h2>

          <p
            data-reveal
            className="text-base sm:text-lg text-muted leading-relaxed max-w-[54ch]"
          >
            {CONTACT_CONFIG.availability}
          </p>

          <div data-reveal className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-92"
              >
                <Mail className="size-4" aria-hidden="true" />
                <span>{CONTACT_CONFIG.primaryCta}</span>
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent cursor-pointer"
            >
              {copied ? (
                <Check className="size-4 text-accent-ink" aria-hidden="true" />
              ) : (
                <Copy className="size-4 text-muted" aria-hidden="true" />
              )}
              <span>
                {copied ? CONTACT_CONFIG.copiedLabel : CONTACT_CONFIG.copyLabel}
              </span>
            </button>
          </div>
        </div>

        <footer className="border-t border-border pt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {CONTACT_CONFIG.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-sm font-medium text-fg hover:text-accent-ink transition-colors"
              >
                <span>{social.label}</span>
                <ArrowUpRight
                  className="size-3.5 text-muted group-hover:text-accent-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-6 text-xs text-muted">
            <span className="font-mono tabular-nums">
              © 2026 {CONTACT_CONFIG.copyright}
            </span>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 font-medium text-fg hover:text-accent-ink transition-colors"
            >
              <span>Arriba</span>
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </footer>
      </SectionReveal>
    </section>
  );
}

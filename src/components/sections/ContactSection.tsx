"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import {
  CONTACT_CONFIG,
  type FooterSocialIcon,
} from "@/config/contact";
import { HERO_NAV_LINKS } from "@/config/hero";
import { FooterWave } from "@/components/sections/contact/FooterWave";
import { FooterWordmark } from "@/components/sections/contact/FooterWordmark";

function SocialGlyph({ icon }: { icon: FooterSocialIcon }) {
  if (icon === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4 sm:size-[18px]"
        aria-hidden="true"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }

  if (icon === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4 sm:size-[18px]"
        aria-hidden="true"
      >
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  }

  return <Mail className="size-4 sm:size-[18px]" aria-hidden="true" />;
}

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
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full overflow-x-clip bg-transparent text-[#06131A]"
    >
      <h2 id="contact-heading" className="sr-only">
        {CONTACT_CONFIG.heading}
      </h2>

      <FooterWave />

      <div className="w-full bg-accent px-5 pt-8 pb-10 sm:px-10 sm:pt-10 sm:pb-12 lg:px-14 lg:pt-12 lg:pb-14">
        {/* Band 1: Top navigation bar */}
        <nav
          aria-label="Navegación del pie de página"
          className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-6 gap-y-2.5 sm:justify-between font-display font-bold uppercase text-sm sm:text-base lg:text-lg tracking-[0.04em] text-[#06131A]"
        >
          {HERO_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-opacity hover:opacity-70 focus-visible:underline focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Band 2: Monumental wordmark with tilted vertical project spines */}
        <div className="mx-auto my-10 max-w-[1520px] sm:my-14 lg:my-16">
          <FooterWordmark />
        </div>

        {/* Band 3: 3-column contact row */}
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-4 text-center md:grid-cols-3 md:gap-6 md:text-left font-display font-bold uppercase text-base sm:text-lg lg:text-[1.2rem] tracking-[0.02em] text-[#06131A]">
          <div className="md:text-left">
            <a
              href={CONTACT_CONFIG.phoneHref}
              className="tabular-nums transition-opacity hover:opacity-70 focus-visible:underline focus-visible:outline-none"
            >
              {CONTACT_CONFIG.phone}
            </a>
          </div>

          <div className="md:text-center">{CONTACT_CONFIG.location}</div>

          <div className="flex items-center justify-center gap-2 md:justify-end">
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="transition-opacity hover:opacity-70 focus-visible:underline focus-visible:outline-none break-all sm:break-normal"
            >
              {CONTACT_CONFIG.email.toUpperCase()}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={
                copied ? CONTACT_CONFIG.copiedLabel : CONTACT_CONFIG.copyLabel
              }
              title={
                copied ? CONTACT_CONFIG.copiedLabel : CONTACT_CONFIG.copyLabel
              }
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[#06131A]/30 text-[#06131A] transition-colors hover:bg-[#06131A] hover:text-accent hover:border-[#06131A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06131A]"
            >
              {copied ? (
                <Check className="size-3.5" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Band 4: Centered circular social icon buttons with hover profile pill */}
        <div className="mt-8 flex items-center justify-center gap-3.5 sm:mt-10">
          {CONTACT_CONFIG.socials.map((social) => {
            const isExternal = social.href.startsWith("http");
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={`${social.label}: ${social.handle}`}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group relative inline-flex size-11 sm:size-12 items-center justify-center rounded-full border border-[#06131A]/35 text-[#06131A] transition-colors hover:bg-[#06131A] hover:text-accent hover:border-[#06131A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06131A]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2.5 -translate-x-1/2 translate-y-1.5 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <span className="relative block whitespace-nowrap rounded-full bg-[#06131A] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.02em] text-[#F8FAFC] shadow-lg">
                    {social.handle}
                    <span className="absolute left-1/2 top-full -mt-1 size-2 -translate-x-1/2 rotate-45 bg-[#06131A]" />
                  </span>
                </span>
                <SocialGlyph icon={social.icon} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

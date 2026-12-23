"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { HERO_IDENTITY } from "@/config/hero";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { NavDrawer } from "@/components/layout/NavDrawer";

export function HeroTopBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 pt-5 sm:px-10 sm:pt-6">
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-fg"
          aria-label={`${HERO_IDENTITY.fullName} — Inicio`}
        >
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          <span>{HERO_IDENTITY.mark}</span>
          <span className="hidden sm:inline font-normal tracking-normal normal-case text-muted">
            {HERO_IDENTITY.status}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú de navegación"
            aria-expanded={menuOpen}
            className="inline-flex items-center gap-2 h-9 px-3 rounded-full border border-border bg-surface/80 backdrop-blur-md text-xs font-medium text-fg transition-colors hover:border-accent cursor-pointer"
          >
            <Menu className="size-3.5" aria-hidden="true" />
            <span>Menú</span>
          </button>
        </div>
      </header>

      <NavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

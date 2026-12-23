import { ArrowDown, Mail } from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function HeroOpeningRails() {
  const github = CONTACT_CONFIG.socials.find((s) => s.label === "GitHub");
  const linkedin = CONTACT_CONFIG.socials.find((s) => s.label === "LinkedIn");

  return (
    <>
      {/* Bottom-left: compact circular quick links */}
      <aside
        data-opening-left
        aria-label="Enlaces rápidos"
        className="motion-reduce:hidden hidden md:flex absolute left-5 lg:left-7 bottom-[8%] z-30 flex-col items-center gap-2.5 will-change-transform"
      >
        {github ? (
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-surface/75 backdrop-blur-sm text-muted transition-colors hover:border-fg/40 hover:text-fg"
          >
            <GitHubIcon className="size-3.5" />
          </a>
        ) : null}
        {linkedin ? (
          <a
            href={linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-surface/75 backdrop-blur-sm text-muted transition-colors hover:border-fg/40 hover:text-fg"
          >
            <LinkedInIcon className="size-3.5" />
          </a>
        ) : null}
        <a
          href={`mailto:${CONTACT_CONFIG.email}`}
          aria-label="Enviar correo"
          title={CONTACT_CONFIG.email}
          className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-surface/75 backdrop-blur-sm text-muted transition-colors hover:border-fg/40 hover:text-fg"
        >
          <Mail className="size-3.5" aria-hidden="true" />
        </a>
      </aside>

      {/* Top-right: scroll cue in Oswald display font */}
      <aside
        data-opening-right
        aria-label="Indicador para deslizar"
        className="motion-reduce:hidden hidden md:flex absolute right-5 lg:right-7 top-[22%] z-30 flex-col items-center gap-3 will-change-transform"
      >
        <a
          href="#about"
          aria-label="Deslizar hacia abajo"
          className="group flex flex-col items-center gap-3 text-muted hover:text-fg transition-colors"
        >
          <span className="[writing-mode:vertical-rl] font-display font-bold uppercase text-xs tracking-[0.22em] select-none">
            Desliza
          </span>
          <span className="relative h-8 w-px overflow-hidden bg-border" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 h-3 bg-fg/55 group-hover:bg-accent transition-colors" />
          </span>
          <ArrowDown
            className="size-3.5 transition-transform group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </aside>

      {/* Neutral architectural viewfinder corner ticks */}
      <div
        data-portal-corners
        aria-hidden="true"
        className="pointer-events-none motion-reduce:hidden absolute inset-[21%_3.5%_7%_3.5%] md:inset-[21%_15%_7%_15%] z-30 will-change-transform"
      >
        <span className="absolute top-0 left-0 size-3.5 border-t border-l border-fg/25" />
        <span className="absolute top-0 right-0 size-3.5 border-t border-r border-fg/25" />
        <span className="absolute bottom-0 left-0 size-3.5 border-b border-l border-fg/25" />
        <span className="absolute bottom-0 right-0 size-3.5 border-b border-r border-fg/25" />
      </div>
    </>
  );
}

import {
  EXPERIENCE_HEADING,
  EXPERIENCE_ITEMS,
  PROCESS_STEPS,
} from "@/config/experience";
import { SectionReveal } from "@/components/motion/SectionReveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-surface text-fg border-t border-border px-5 py-24 sm:px-10 sm:py-36"
    >
      <SectionReveal className="mx-auto max-w-6xl space-y-16 sm:space-y-24">
        <div className="space-y-10 sm:space-y-14">
          <h2
            id="experience-heading"
            data-reveal
            className="font-display font-bold uppercase text-3xl sm:text-5xl tracking-[-0.015em] leading-[0.98] max-w-[18ch] text-balance"
          >
            {EXPERIENCE_HEADING.lead}{" "}
            <span className="text-accent">{EXPERIENCE_HEADING.accent}</span>
          </h2>

          <ol
            data-reveal
            className="divide-y divide-border border-t border-b border-border"
          >
            {EXPERIENCE_ITEMS.map((item) => (
              <li
                key={item.period}
                className="py-7 sm:py-8 grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-8"
              >
                <span className="md:col-span-3 font-mono text-xs tabular-nums text-muted pt-1">
                  {item.period}
                </span>
                <div className="md:col-span-4 space-y-1">
                  <h3 className="text-lg font-medium tracking-tight text-fg">
                    {item.role}
                  </h3>
                  <p className="text-sm text-muted">{item.place}</p>
                </div>
                <p className="md:col-span-5 text-sm sm:text-base text-muted leading-relaxed">
                  {item.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div
          data-reveal
          className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10 pt-2"
        >
          {PROCESS_STEPS.map((step) => (
            <div key={step.title} className="space-y-2 border-t border-border pt-5">
              <h3 className="text-base font-semibold tracking-tight text-fg">
                {step.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed max-w-[38ch]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

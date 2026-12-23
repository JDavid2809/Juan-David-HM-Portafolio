import { ABOUT_COPY } from "@/config/about";
import { SectionReveal } from "@/components/motion/SectionReveal";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-bg text-fg border-t border-border px-5 py-24 sm:px-10 sm:py-36"
    >
      <SectionReveal className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-8">
            <h2
              id="about-heading"
              data-reveal
              className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[3.5rem] tracking-[-0.015em] leading-[0.98] text-balance"
            >
              {ABOUT_COPY.headingLead}{" "}
              <span className="text-accent">{ABOUT_COPY.headingAccent}</span>{" "}
              {ABOUT_COPY.headingEnd}
            </h2>

            <div className="space-y-5 max-w-[60ch]">
              {ABOUT_COPY.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  data-reveal
                  className="text-base sm:text-lg text-muted leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-3 space-y-10">
            <dl
              data-reveal
              className="divide-y divide-border border-t border-b border-border"
            >
              {ABOUT_COPY.meta.map((item) => (
                <div
                  key={item.label}
                  className="py-4 flex items-baseline justify-between gap-4"
                >
                  <dt className="text-xs font-mono uppercase tracking-[0.14em] text-muted shrink-0">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-fg text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div data-reveal className="space-y-5">
              {ABOUT_COPY.principles.map((principle) => (
                <div key={principle.title} className="space-y-1">
                  <h3 className="text-sm font-semibold tracking-tight text-fg">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

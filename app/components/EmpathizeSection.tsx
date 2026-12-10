import { portfolioData } from "../data/portfolio-data";
import { MediaSlot } from "./MediaSlot";
import { Reveal } from "./Reveal";

export function EmpathizeSection() {
  const { empathize } = portfolioData;

  return (
    <section
      id="empathize"
      className="bg-subtle-grid scroll-mt-20 border-t border-border-subtle py-20 transition-colors sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul & Pengantar 1. Empathize */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {empathize.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {empathize.subtitle}
          </p>
        </Reveal>

        {/* Slot Embed Interaktif FigJam / Figma */}
        <Reveal delayMs={70} className="mt-10">
          <MediaSlot
            slot={empathize.researchBoard}
            heightClassName="h-[460px] sm:h-[540px] lg:h-[580px]"
            variant="figma-canvas"
          />
        </Reveal>

        {/* 2 Kartu: Metodologi Riset & Key Interview Insights */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl border border-border-subtle bg-surface-card p-7 transition-colors sm:p-9">
            <h3 className="text-xl font-bold text-text-primary">
              {empathize.methodologyTitle}
            </h3>
            <ul className="mt-5 list-disc space-y-3.5 pl-5 text-base leading-relaxed text-text-secondary marker:text-text-primary">
              {empathize.methodologies.map((item) => (
                <li key={item.label}>
                  <strong className="font-semibold text-text-primary">
                    {item.label}:
                  </strong>{" "}
                  {item.description}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delayMs={80}
            className="rounded-2xl border border-border-subtle bg-surface-card p-7 transition-colors sm:p-9"
          >
            <h3 className="text-xl font-bold text-text-primary">
              {empathize.insightsTitle}
            </h3>
            <div className="mt-5 space-y-4">
              {empathize.insights.map((insight) => (
                <div key={insight.category}>
                  <p className="text-base font-semibold text-label-accent">
                    {insight.category}
                  </p>
                  <p className="mt-0.5 text-base leading-relaxed text-text-secondary">
                    {insight.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

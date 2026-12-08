import { portfolioData } from "../data/portfolio-data";
import { MediaSlot } from "./MediaSlot";

export function EmpathizeSection() {
  const { empathize } = portfolioData;

  return (
    <section
      id="empathize"
      className="scroll-mt-20 border-t border-border-subtle bg-[#fcfbf9] py-20 sm:py-24"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(61, 37, 22, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(61, 37, 22, 0.04) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul & Pengantar 1. Empathize */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
            {empathize.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {empathize.subtitle}
          </p>
        </div>

        {/* Slot Embed Interaktif FigJam / Figma (Zoom +/-, Fullscreen, Canvas seperti contoh) */}
        <div className="mt-10">
          <MediaSlot
            slot={empathize.researchBoard}
            heightClassName="h-[460px] sm:h-[540px] lg:h-[580px]"
            variant="figma-canvas"
          />
        </div>

        {/* 2 Kartu: Metodologi Riset & Key Interview Insights */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Metodologi Riset */}
          <div className="rounded-2xl border border-border-subtle bg-white p-7 sm:p-9">
            <h3 className="text-xl font-bold text-brand-dark">
              {empathize.methodologyTitle}
            </h3>
            <ul className="mt-5 list-disc space-y-3.5 pl-5 text-base leading-relaxed text-text-secondary marker:text-brand-dark">
              {empathize.methodologies.map((item) => (
                <li key={item.label}>
                  <strong className="font-semibold text-brand-dark">
                    {item.label}:
                  </strong>{" "}
                  {item.description}
                </li>
              ))}
            </ul>
          </div>

          {/* Key Interview Insights */}
          <div className="rounded-2xl border border-border-subtle bg-white p-7 sm:p-9">
            <h3 className="text-xl font-bold text-brand-dark">
              {empathize.insightsTitle}
            </h3>
            <div className="mt-5 space-y-4">
              {empathize.insights.map((insight) => (
                <div key={insight.category}>
                  <p className="text-base font-semibold text-[#c48600]">
                    {insight.category}
                  </p>
                  <p className="mt-0.5 text-base leading-relaxed text-text-secondary">
                    {insight.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

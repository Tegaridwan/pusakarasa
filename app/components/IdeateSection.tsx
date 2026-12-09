import { portfolioData } from "../data/portfolio-data";
import { MediaSlot } from "./MediaSlot";

export function IdeateSection() {
  const { ideate } = portfolioData;

  return (
    <section
      id="ideate"
      className="scroll-mt-20 border-t border-border-subtle bg-[#fcfbf9] py-20 sm:py-24"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(61, 37, 22, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(61, 37, 22, 0.04) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul & Pengantar 3. Ideate */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
            {ideate.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {ideate.subtitle}
          </p>
        </div>

        {/* 5 Kartu Visual: Crazy 8's, Low-Fi Sketches, User Flow, Information Architecture, UI Kit */}
        <div className="mt-12 space-y-8">
          {ideate.items.map((item) => {
            const hasExternalLink = Boolean(
              item.externalLink &&
                item.externalLink.trim() &&
                item.externalLink !== "#"
            );

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-brand-dark">
                    {item.title}
                  </h3>

                  {hasExternalLink && (
                    <a
                      href={item.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c48600] transition-colors hover:text-brand-dark"
                    >
                      <span>Lihat di Figma</span>
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M7 17L17 7M17 7H8M17 7V16" />
                      </svg>
                    </a>
                  )}
                </div>

                <div className="mt-5">
                  <MediaSlot
                    slot={item}
                    heightClassName="h-[420px] sm:h-[500px] lg:h-[540px]"
                    variant="figma-canvas"
                    imageFit="natural"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

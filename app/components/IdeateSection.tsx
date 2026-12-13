import { portfolioData } from "../data/portfolio-data";
import { MediaSlot, resolveFigmaDirectUrl } from "./MediaSlot";
import { Reveal } from "./Reveal";

export function IdeateSection() {
  const { ideate } = portfolioData;

  return (
    <section
      id="ideate"
      className="bg-subtle-grid scroll-mt-20 border-t border-border-subtle py-20 transition-colors sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul & Pengantar 3. Ideate */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {ideate.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {ideate.subtitle}
          </p>
        </Reveal>

        {/* 5 Kartu Visual: Crazy 8's, Low-Fi Sketches, User Flow, Information Architecture, UI Kit */}
        <div className="mt-12 space-y-8">
          {ideate.items.map((item) => {
            const figmaHref = resolveFigmaDirectUrl(
              item.externalLink,
              item.figmaEmbedUrl
            );
            const hasFigmaLink = figmaHref.startsWith("http");

            return (
              <Reveal
                key={item.id}
                className="rounded-2xl border border-border-subtle bg-surface-card p-6 transition-colors sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-text-primary">
                    {item.title}
                  </h3>

                  {hasFigmaLink && (
                    <a
                      href={figmaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-alt px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-brand-accent hover:text-label-accent sm:text-sm"
                    >
                      <span>Buka di Figma</span>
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
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

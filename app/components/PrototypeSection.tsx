import { portfolioData } from "../data/portfolio-data";
import { MediaSlot, resolveFigmaDirectUrl } from "./MediaSlot";
import { Reveal } from "./Reveal";

export function PrototypeSection() {
  const { prototype } = portfolioData;
  const fullScreenHref = resolveFigmaDirectUrl(
    prototype.fullScreenCta.href,
    prototype.embed.figmaEmbedUrl
  );
  const opensNewTab = fullScreenHref.startsWith("http");

  return (
    <section
      id="prototype"
      className="scroll-mt-20 border-t border-white/10 bg-brand-dark py-20 text-white transition-colors sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul & Pengantar 4. Prototype */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {prototype.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
            {prototype.subtitle}
          </p>
        </Reveal>

        {/* Kontainer Interactive Figma Prototype Embed */}
        <Reveal delayMs={70} className="mt-10">
          <MediaSlot
            slot={prototype.embed}
            heightClassName="h-[480px] sm:h-[580px] lg:h-[640px]"
            variant="figma-canvas"
            tone="dark"
          />
        </Reveal>

        {/* Tombol Buka di Figma (Full Screen) */}
        <Reveal delayMs={100} className="mt-10 flex justify-center">
          <a
            href={fullScreenHref}
            target={opensNewTab ? "_blank" : undefined}
            rel={opensNewTab ? "noopener noreferrer" : undefined}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-accent px-7 py-3.5 text-base font-semibold text-brand-on-accent transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-accent-hover"
          >
            <span>{prototype.fullScreenCta.label}</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M7 17L17 7M17 7H8M17 7V16" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

import { portfolioData } from "../data/portfolio-data";
import { MediaSlot, resolveFigmaDirectUrl } from "./MediaSlot";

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
      className="scroll-mt-20 bg-brand-dark py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul & Pengantar 4. Prototype */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {prototype.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
            {prototype.subtitle}
          </p>
        </div>

        {/* Kontainer Interactive Figma Prototype Embed */}
        <div className="mt-10">
          <MediaSlot
            slot={prototype.embed}
            heightClassName="h-[480px] sm:h-[580px] lg:h-[640px]"
            variant="figma-canvas"
            tone="dark"
          />
        </div>

        {/* Tombol Buka di Figma (Full Screen) */}
        <div className="mt-10 flex justify-center">
          <a
            href={fullScreenHref}
            target={opensNewTab ? "_blank" : undefined}
            rel={opensNewTab ? "noopener noreferrer" : undefined}
            className="inline-flex items-center justify-center rounded-xl bg-brand-accent px-7 py-3.5 text-base font-semibold text-brand-dark transition-colors hover:bg-brand-accent-hover"
          >
            {prototype.fullScreenCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { portfolioData } from "../data/portfolio-data";

export function HeroSection() {
  const { brand, hero } = portfolioData;

  return (
    <section className="bg-brand-dark py-20 text-white transition-colors sm:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <div className="animate-open-1 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <Image
            src={brand.logoSrc}
            alt={`Logo ${brand.name}`}
            width={77}
            height={77}
            className="h-14 w-14 rounded-full object-contain sm:h-16 sm:w-16"
            priority
          />
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-[68px]">
            <span>{hero.titlePrefix}</span>
            <span className="text-brand-accent">{hero.titleAccent}</span>
          </h1>
        </div>

        <p className="animate-open-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
          {hero.subtitle}
        </p>

        <div className="animate-open-3 mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={hero.primaryCta.href}
            className="inline-flex items-center justify-center rounded-xl bg-brand-accent px-7 py-3.5 text-base font-semibold text-brand-on-accent transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-accent-hover"
          >
            {hero.primaryCta.label}
          </a>

          <a
            href={hero.secondaryCta.href}
            target={
              hero.secondaryCta.href.startsWith("http") ? "_blank" : undefined
            }
            rel={
              hero.secondaryCta.href.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            className="inline-flex items-center justify-center rounded-xl bg-brand-dark-card px-7 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
          >
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}

import { portfolioData } from "../data/portfolio-data";

export function HeroSection() {
  const { hero } = portfolioData;

  return (
    <section className="bg-brand-dark py-20 text-white transition-colors sm:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h1 className="animate-open-1 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-[68px]">
          <span>{hero.titlePrefix}</span>
          <span className="text-brand-accent">{hero.titleAccent}</span>
        </h1>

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

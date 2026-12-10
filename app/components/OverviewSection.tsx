import { portfolioData, type DesignGoalItem } from "../data/portfolio-data";
import { Reveal } from "./Reveal";

function GoalIcon({ type }: { type: DesignGoalItem["icon"] }) {
  if (type === "catalog") {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    );
  }
  if (type === "detail") {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 8h10M7 12h6M7 16h8" />
      </svg>
    );
  }
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  );
}

export function OverviewSection() {
  const { overview } = portfolioData;

  return (
    <section className="bg-background py-20 transition-colors sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Headline & Ringkasan (masuk lembut saat halaman pertama dibuka) */}
        <div className="animate-open-4 mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[42px]">
            {overview.headlineStart}
            {overview.headlineMiddle}
            <span className="text-brand-accent">
              {overview.headlineHighlight}
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
            {overview.summary}
          </p>
        </div>

        {/* 2 Kartu Info: Timeline & Tools */}
        <Reveal className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          {overview.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface-alt px-6 py-8 text-center transition-colors"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-brand-accent/20 text-text-primary dark:text-brand-accent">
                {stat.icon === "clock" ? (
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                ) : (
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                )}
              </div>
              <p className="text-sm font-medium text-text-secondary">
                {stat.label}
              </p>
              <p className="mt-1 text-xl font-bold text-text-primary">
                {stat.value}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Blok Kenapa PusakaRasa? & Design Goals */}
        <Reveal delayMs={80} className="mt-14">
          <div className="rounded-3xl bg-brand-dark p-8 text-white transition-colors sm:p-12 lg:p-14 dark:border dark:border-border-subtle">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Kiri: Kenapa PusakaRasa? */}
              <div className="lg:col-span-6">
                <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {overview.whyProject.headingPrefix}{" "}
                  <span className="text-brand-accent">
                    {overview.whyProject.headingHighlight}
                  </span>
                </h3>

                <div className="mt-6 space-y-5 text-base leading-relaxed text-white/85 sm:text-[17px]">
                  {overview.whyProject.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Kanan: Design Goals */}
              <div className="lg:col-span-6">
                <h3 className="font-display text-2xl font-bold text-white sm:text-[26px]">
                  Design Goals
                </h3>

                <div className="mt-6 space-y-4">
                  {overview.designGoals.map((goal) => (
                    <div
                      key={goal.id}
                      className="flex items-start gap-4 rounded-2xl bg-brand-dark-card p-5 transition-colors"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-brand-on-accent">
                        <GoalIcon type={goal.icon} />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white sm:text-lg">
                          {goal.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-white/80 sm:text-[15px]">
                          {goal.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

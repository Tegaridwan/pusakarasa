import { portfolioData } from "../data/portfolio-data";

export function DefineSection() {
  const { define } = portfolioData;

  return (
    <section
      id="define"
      className="scroll-mt-20 border-t border-border-subtle bg-surface-alt py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul & Pengantar 2. Define */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
            {define.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {define.subtitle}
          </p>
        </div>

        {/* Baris Atas: Problem Statement & How Might We */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Problem Statement */}
          <div className="rounded-2xl border border-border-subtle bg-white p-7 sm:p-9">
            <p className="text-xs font-bold tracking-wider text-[#c48600] uppercase sm:text-sm">
              {define.problemStatement.label}
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-dark sm:text-[17px]">
              {define.problemStatement.quote}
            </p>
          </div>

          {/* How Might We (HMW) */}
          <div className="rounded-2xl border border-border-subtle bg-white p-7 sm:p-9">
            <p className="text-xs font-bold tracking-wider text-[#c48600] uppercase sm:text-sm">
              {define.howMightWe.label}
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-text-secondary marker:font-semibold marker:text-brand-dark">
              {define.howMightWe.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          </div>
        </div>

        {/* Baris Bawah: Prioritas Masalah */}
        <div className="mt-6 rounded-2xl border border-border-subtle bg-white p-7 sm:p-9">
          <p className="text-xs font-bold tracking-wider text-[#c48600] uppercase sm:text-sm">
            {define.priorities.label}
          </p>
          <p className="mt-3 text-base leading-relaxed text-text-secondary">
            {define.priorities.summary}
          </p>

          <p className="mt-5 text-base font-bold text-brand-dark">
            {define.priorities.subheading}
          </p>
          <ul className="mt-2.5 list-disc space-y-2 pl-5 text-base leading-relaxed text-text-secondary marker:text-brand-dark">
            {define.priorities.items.map((priority) => (
              <li key={priority.title}>
                <strong className="font-semibold text-brand-dark">
                  {priority.title}:
                </strong>{" "}
                {priority.description}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { portfolioData } from "../data/portfolio-data";
import { MediaSlot } from "./MediaSlot";
import { Reveal } from "./Reveal";

export function TestSection() {
  const { test } = portfolioData;

  return (
    <section
      id="test"
      className="bg-subtle-grid scroll-mt-20 border-t border-border-subtle py-20 transition-colors sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul, Pengantar & Kotak Contoh Task */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {test.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {test.subtitle}
          </p>

          <div className="mt-6 rounded-2xl border border-border-subtle bg-surface-card px-6 py-4 text-base leading-relaxed text-text-secondary transition-colors">
            <strong className="font-semibold text-text-primary">
              {test.exampleTaskLabel}
            </strong>{" "}
            <span className="italic">{test.exampleTaskQuote}</span>
          </div>
        </Reveal>

        {/* Grid Utama: Dokumentasi Responden (Kiri) + Metode & Tabel Hasil (Kanan) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Kartu Dokumentasi & Profil Responden (2 foto tersusun atas-bawah) */}
          <Reveal className="flex flex-col rounded-2xl border border-border-subtle bg-surface-card p-4 transition-colors sm:p-5 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3.5">
              {test.respondent.photos.map((photo) => (
                <MediaSlot
                  key={photo.id}
                  slot={photo}
                  variant="standard"
                  imageFit="cover"
                  heightClassName="aspect-[4/3]"
                />
              ))}
            </div>

            <div className="mt-5 px-1">
              <h3 className="text-lg font-bold text-text-primary">
                {test.respondent.name}
              </h3>
              <p className="mt-0.5 text-sm text-text-secondary">
                {test.respondent.profile}
              </p>
              <p className="mt-2 text-base italic leading-relaxed text-text-secondary">
                {test.respondent.quote}
              </p>
            </div>
          </Reveal>

          {/* Kolom Kanan: Metode Testing & Tabel Hasil Pengujian Task */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal
              delayMs={60}
              className="rounded-2xl border border-border-subtle bg-surface-card p-6 transition-colors sm:p-8"
            >
              <h3 className="text-xl font-bold text-text-primary">
                {test.methodCard.title}
              </h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-text-secondary marker:text-text-primary">
                {test.methodCard.items.map((item) => (
                  <li key={item.label}>
                    <strong className="font-semibold text-text-primary">
                      {item.label}:
                    </strong>{" "}
                    {item.value}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delayMs={110}
              className="rounded-2xl border border-border-subtle bg-surface-card p-6 transition-colors sm:p-8"
            >
              <h3 className="text-xl font-bold text-text-primary">
                {test.resultsTable.title}
              </h3>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-border-subtle text-text-primary">
                      <th className="pb-3 pr-4 font-semibold">Task</th>
                      <th className="pb-3 pr-4 font-semibold">Status</th>
                      <th className="pb-3 font-semibold">Catatan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle/70 text-text-secondary">
                    {test.resultsTable.rows.map((row) => (
                      <tr key={row.task}>
                        <td className="py-3.5 pr-4 font-medium text-text-primary">
                          {row.task}
                        </td>
                        <td className="py-3.5 pr-4">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--status-ok-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--status-ok-text)] sm:text-sm">
                            <svg
                              className="h-3.5 w-3.5 shrink-0"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{row.status}</span>
                          </span>
                        </td>
                        <td className="py-3.5">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Baris Feedback Pengguna & Hasil Perbaikan (Improvement) */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl border border-border-subtle bg-surface-card p-7 transition-colors sm:p-8">
            <p className="text-sm font-bold text-label-accent">
              {test.feedbackCard.label}
            </p>
            <div className="mt-4 space-y-5">
              {test.feedbackCard.questions.map((item) => (
                <div key={item.question}>
                  <p className="text-base font-bold text-text-primary">
                    {item.question}
                  </p>
                  <blockquote className="mt-2 border-l-2 border-brand-accent pl-4 text-base italic leading-relaxed text-text-secondary">
                    {item.answer}
                  </blockquote>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal
            delayMs={80}
            className="rounded-2xl border border-border-subtle bg-surface-card p-7 transition-colors sm:p-8"
          >
            <p className="text-sm font-bold text-label-accent">
              {test.improvementCard.label}
            </p>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-text-secondary">
              <p>
                <strong className="font-bold text-[#b91c1c] dark:text-[#f87171]">
                  Before:
                </strong>{" "}
                {test.improvementCard.before}
              </p>
              <p>
                <strong className="font-bold text-[#15803d] dark:text-[#4ade80]">
                  After:
                </strong>{" "}
                {test.improvementCard.after}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Kartu Kesimpulan */}
        <Reveal
          delayMs={100}
          className="mt-6 rounded-2xl border border-[var(--conclusion-border)] bg-[var(--conclusion-bg)] p-7 transition-colors sm:p-8"
        >
          <h3 className="text-lg font-bold text-text-primary">
            {test.conclusionCard.title}
          </h3>
          <p className="mt-2.5 text-base leading-relaxed text-text-secondary">
            {test.conclusionCard.description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { portfolioData } from "../data/portfolio-data";
import { MediaSlot } from "./MediaSlot";

export function TestSection() {
  const { test } = portfolioData;

  return (
    <section
      id="test"
      className="scroll-mt-20 border-t border-border-subtle bg-[#fcfbf9] py-20 sm:py-24"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(61, 37, 22, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(61, 37, 22, 0.04) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Judul, Pengantar & Kotak Contoh Task */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
            {test.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {test.subtitle}
          </p>

          <div className="mt-6 rounded-2xl border border-border-subtle bg-white px-6 py-4 text-base leading-relaxed text-text-secondary">
            <strong className="font-semibold text-brand-dark">
              {test.exampleTaskLabel}
            </strong>{" "}
            <span className="italic">{test.exampleTaskQuote}</span>
          </div>
        </div>

        {/* Grid Utama: Dokumentasi Responden (Kiri) + Metode & Tabel Hasil (Kanan) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Kartu Dokumentasi & Profil Responden */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 sm:p-7 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {test.respondent.photos.map((photo) => (
                <MediaSlot
                  key={photo.id}
                  slot={photo}
                  variant="standard"
                  imageFit="cover"
                  heightClassName="aspect-[3/4]"
                />
              ))}
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-bold text-brand-dark">
                {test.respondent.name}
              </h3>
              <p className="mt-0.5 text-sm text-text-secondary">
                {test.respondent.profile}
              </p>
              <p className="mt-2.5 text-base italic leading-relaxed text-text-secondary">
                {test.respondent.quote}
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Metode Testing & Tabel Hasil Pengujian Task */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Metode Testing */}
            <div className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-brand-dark">
                {test.methodCard.title}
              </h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-text-secondary marker:text-brand-dark">
                {test.methodCard.items.map((item) => (
                  <li key={item.label}>
                    <strong className="font-semibold text-brand-dark">
                      {item.label}:
                    </strong>{" "}
                    {item.value}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tabel Hasil Pengujian Task */}
            <div className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-brand-dark">
                {test.resultsTable.title}
              </h3>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-border-subtle text-brand-dark">
                      <th className="pb-3 pr-4 font-semibold">Task</th>
                      <th className="pb-3 pr-4 font-semibold">Status</th>
                      <th className="pb-3 font-semibold">Catatan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle/70 text-text-secondary">
                    {test.resultsTable.rows.map((row) => (
                      <tr key={row.task}>
                        <td className="py-3.5 pr-4 font-medium text-brand-dark">
                          {row.task}
                        </td>
                        <td className="py-3.5 pr-4">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ecfdf3] px-2.5 py-1 text-xs font-semibold text-[#166534] sm:text-sm">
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
            </div>
          </div>
        </div>

        {/* Baris Feedback Pengguna & Hasil Perbaikan (Improvement) */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Feedback Pengguna */}
          <div className="rounded-2xl border border-border-subtle bg-white p-7 sm:p-8">
            <p className="text-sm font-bold text-[#c48600]">
              {test.feedbackCard.label}
            </p>
            <div className="mt-4 space-y-5">
              {test.feedbackCard.questions.map((item) => (
                <div key={item.question}>
                  <p className="text-base font-bold text-brand-dark">
                    {item.question}
                  </p>
                  <blockquote className="mt-2 border-l-2 border-brand-accent pl-4 text-base italic leading-relaxed text-text-secondary">
                    {item.answer}
                  </blockquote>
                </div>
              ))}
            </div>
          </div>

          {/* Hasil & Perbaikan (Improvement) */}
          <div className="rounded-2xl border border-border-subtle bg-white p-7 sm:p-8">
            <p className="text-sm font-bold text-[#c48600]">
              {test.improvementCard.label}
            </p>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-text-secondary">
              <p>
                <strong className="font-bold text-[#b91c1c]">Before:</strong>{" "}
                {test.improvementCard.before}
              </p>
              <p>
                <strong className="font-bold text-[#15803d]">After:</strong>{" "}
                {test.improvementCard.after}
              </p>
            </div>
          </div>
        </div>

        {/* Kartu Kesimpulan */}
        <div className="mt-6 rounded-2xl border border-[#ebd594] bg-[#fffcf2] p-7 sm:p-8">
          <h3 className="text-lg font-bold text-brand-dark">
            {test.conclusionCard.title}
          </h3>
          <p className="mt-2.5 text-base leading-relaxed text-text-secondary">
            {test.conclusionCard.description}
          </p>
        </div>
      </div>
    </section>
  );
}

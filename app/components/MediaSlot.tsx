import type { MediaSlotConfig } from "../data/portfolio-data";

/**
 * Mengubah berbagai format input Figma / FigJam menjadi URL resmi `embed.figma.com`
 * sehingga tampil interaktif lengkap dengan kontrol Zoom (+/-), Fullscreen, dan footer bar Figma:
 * - Kode HTML utuh `<iframe ... src="https://embed.figma.com/..." ...></iframe>`
 * - URL `https://embed.figma.com/...`
 * - Link Share standar `https://www.figma.com/board/...`, `/design/...`, `/proto/...`, `/file/...`
 */
export function resolveFigmaEmbedUrl(rawInput?: string): string | null {
  if (!rawInput || !rawInput.trim()) return null;
  let candidate = rawInput.trim();

  if (candidate.startsWith("<iframe")) {
    const srcMatch = candidate.match(/src=["']([^"']+)["']/i);
    if (srcMatch?.[1]) {
      candidate = srcMatch[1].replace(/&amp;/g, "&");
    }
  }

  if (
    candidate.includes("embed.figma.com/") ||
    candidate.includes("figma.com/embed")
  ) {
    return candidate;
  }

  try {
    const parsed = new URL(candidate);
    if (
      parsed.hostname === "www.figma.com" ||
      parsed.hostname === "figma.com"
    ) {
      const supportedDirectPaths = [
        "/board/",
        "/design/",
        "/proto/",
        "/slides/",
      ];
      const canUseModernEmbedHost = supportedDirectPaths.some((prefix) =>
        parsed.pathname.startsWith(prefix)
      );

      if (canUseModernEmbedHost) {
        parsed.hostname = "embed.figma.com";
        if (!parsed.searchParams.has("embed-host")) {
          parsed.searchParams.set("embed-host", "share");
        }
        return parsed.toString();
      }

      return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(
        candidate
      )}`;
    }
  } catch {
    // Jika bukan URL valid, kembalikan apa adanya
  }

  return candidate;
}

/**
 * Mengambil URL langsung ke halaman Figma (untuk tombol "Buka di Figma (Full Screen)")
 * meskipun pengguna hanya mengisi `figmaEmbedUrl` atau kode `<iframe>`.
 */
export function resolveFigmaDirectUrl(
  explicitHref?: string,
  figmaEmbedInput?: string
): string {
  if (explicitHref && explicitHref.trim() && explicitHref.trim() !== "#") {
    return explicitHref.trim();
  }

  const embedUrl = resolveFigmaEmbedUrl(figmaEmbedInput);
  if (!embedUrl) return "#";

  try {
    const parsed = new URL(embedUrl);
    if (parsed.hostname === "embed.figma.com") {
      parsed.hostname = "www.figma.com";
      parsed.searchParams.delete("embed-host");
      return parsed.toString();
    }
    const wrappedUrl = parsed.searchParams.get("url");
    if (wrappedUrl) {
      return wrappedUrl;
    }
  } catch {
    // Abaikan error parsing
  }

  return embedUrl;
}

interface MediaSlotProps {
  slot: MediaSlotConfig;
  /** Kelas tinggi untuk iframe/placeholder, misal "h-[460px] sm:h-[540px]" */
  heightClassName?: string;
  /** Mode tampilan placeholder saat belum diisi */
  variant?: "figma-canvas" | "standard";
  tone?: "light" | "dark";
  /** Cara menampilkan gambar jika diisi imageSrc: 'natural' menjaga rasio utuh tanpa terpotong */
  imageFit?: "natural" | "cover";
}

export function MediaSlot({
  slot,
  heightClassName = "h-[460px] sm:h-[540px] lg:h-[580px]",
  variant = "figma-canvas",
  tone = "light",
  imageFit = "natural",
}: MediaSlotProps) {
  const embedUrl = resolveFigmaEmbedUrl(slot.figmaEmbedUrl);
  const hasImage = Boolean(slot.imageSrc && slot.imageSrc.trim().length > 0);
  const isDark = tone === "dark";

  // Jika menggunakan gambar dengan rasio natural, biarkan tinggi mengikuti proporsi asli gambar agar diagram/sketsa tidak terpotong
  const containerSizeClass =
    !embedUrl && hasImage && imageFit === "natural" ? "" : heightClassName;

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        isDark
          ? "border-white/15 bg-brand-dark-card"
          : "border-border-subtle bg-white shadow-xs"
      }`}
    >
      <div className={`relative w-full ${containerSizeClass}`}>
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={slot.title}
            className="h-full w-full border-0"
            allowFullScreen
            loading="lazy"
          />
        ) : hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={slot.imageSrc}
            alt={slot.title}
            className={
              imageFit === "natural"
                ? "block h-auto w-full"
                : "h-full w-full object-cover object-top"
            }
          />
        ) : variant === "figma-canvas" ? (
          <div className="flex h-full w-full flex-col justify-between">
            <div
              className={`relative flex flex-1 flex-col items-center justify-center p-6 text-center ${
                isDark
                  ? "bg-brand-dark-card text-white/85"
                  : "bg-[#fafafa] text-brand-dark"
              }`}
              style={{
                backgroundImage: isDark
                  ? "radial-gradient(rgba(255, 255, 255, 0.12) 1.1px, transparent 1.1px)"
                  : "radial-gradient(#d8d2ca 1.1px, transparent 1.1px)",
                backgroundSize: "18px 18px",
              }}
            >
              {/* Indikator ikon Fullscreen di pojok kanan atas seperti embed asli Figma */}
              <div
                aria-hidden="true"
                className={`absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-md border ${
                  isDark
                    ? "border-white/15 bg-brand-dark text-white/60"
                    : "border-border-subtle bg-white text-text-secondary"
                }`}
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </div>

              <div
                className={`max-w-lg rounded-2xl border px-6 py-5 ${
                  isDark
                    ? "border-white/15 bg-brand-dark"
                    : "border-border-subtle bg-white"
                }`}
              >
                <p className="text-base font-bold sm:text-lg">
                  {slot.placeholderHint || slot.title}
                </p>
                {slot.subtitle && (
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDark ? "text-white/70" : "text-text-secondary"
                    }`}
                  >
                    {slot.subtitle}
                  </p>
                )}
              </div>

              {/* Indikator tombol Zoom +/- di pojok kanan bawah seperti embed asli Figma */}
              <div
                aria-hidden="true"
                className={`absolute right-4 bottom-4 flex flex-col overflow-hidden rounded-md border ${
                  isDark
                    ? "border-white/15 bg-brand-dark text-white/60"
                    : "border-border-subtle bg-white text-text-secondary"
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center border-b border-inherit text-sm font-medium">
                  +
                </span>
                <span className="flex h-7 w-7 items-center justify-center text-sm font-medium">
                  −
                </span>
              </div>
            </div>

            {/* Footer Bar ala Embed Figma / FigJam */}
            <div
              className={`flex items-center justify-between border-t px-4 py-2.5 text-xs ${
                isDark
                  ? "border-white/10 bg-brand-dark text-white/70"
                  : "border-border-subtle bg-white text-text-secondary"
              }`}
            >
              <div className="flex items-center gap-2 font-medium">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="5" y="2" width="14" height="20" rx="3" />
                  <line x1="9" y1="7" x2="15" y2="7" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                </svg>
                <span className="truncate">{slot.title}</span>
              </div>
              <span className="shrink-0 opacity-75">
                Gambar / Figma Embed
              </span>
            </div>
          </div>
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center p-6 text-center ${
              isDark ? "text-white/75" : "text-text-secondary"
            }`}
          >
            <p className="text-base font-semibold">
              {slot.placeholderHint || slot.title}
            </p>
            {slot.subtitle && (
              <p className="mt-1 text-sm opacity-80">{slot.subtitle}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

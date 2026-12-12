"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * PENGELOLA MEMORI TUNGGAL EMBED FIGMA
 * ------------------------------------
 * Setiap iframe Figma/FigJam menjalankan mesin WebAssembly + WebGL (~500MB–1GB RAM).
 * Membatasi maksimal 1 iframe Figma aktif pada satu waktu mencegah tab browser kehabisan RAM / crash,
 * meskipun halaman memiliki 7+ link embed Figma sekaligus.
 */
let currentActiveEmbedId: string | null = null;
const subscribers = new Set<() => void>();

function subscribeActiveEmbed(callback: () => void) {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
}

function getActiveEmbedSnapshot() {
  return currentActiveEmbedId;
}

function getServerEmbedSnapshot() {
  return null;
}

function setActiveEmbed(id: string | null) {
  if (currentActiveEmbedId === id) return;
  currentActiveEmbedId = id;
  for (const sub of subscribers) {
    sub();
  }
}

function detectFigmaKind(embedUrl: string): {
  badge: string;
  actionLabel: string;
} {
  if (embedUrl.includes("/proto/")) {
    return {
      badge: "Figma Interactive Prototype",
      actionLabel: "Jalankan Prototype Interaktif",
    };
  }
  if (embedUrl.includes("/board/")) {
    return {
      badge: "FigJam Research Board",
      actionLabel: "Muat Papan FigJam Interaktif",
    };
  }
  return {
    badge: "Figma Design Canvas",
    actionLabel: "Muat Kanvas Figma Interaktif",
  };
}

interface FigmaEmbedFrameProps {
  id: string;
  title: string;
  embedUrl: string;
  directUrl: string;
  previewImageSrc?: string;
  heightClassName: string;
  isDark: boolean;
}

export function FigmaEmbedFrame({
  id,
  title,
  embedUrl,
  directUrl,
  previewImageSrc,
  heightClassName,
  isDark,
}: FigmaEmbedFrameProps) {
  const activeId = useSyncExternalStore(
    subscribeActiveEmbed,
    getActiveEmbedSnapshot,
    getServerEmbedSnapshot
  );
  const isActive = activeId === id;
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const isIframeLoaded = isActive && loadedUrl === embedUrl;
  const containerRef = useRef<HTMLDivElement>(null);

  const { badge, actionLabel } = detectFigmaKind(embedUrl);
  const hasPreviewImage = Boolean(
    previewImageSrc && previewImageSrc.trim().length > 0
  );

  // Otomatis nonaktifkan (hibernate) iframe jika sudah digulir jauh keluar layar selama 5 detik
  // supaya RAM & WebGL langsung dibebaskan saat pengguna lanjut membaca bagian lain.
  useEffect(() => {
    if (!isActive) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let hibernateTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (!entry.isIntersecting) {
          hibernateTimer = setTimeout(() => {
            if (currentActiveEmbedId === id) {
              setActiveEmbed(null);
            }
          }, 5000);
        } else if (hibernateTimer) {
          clearTimeout(hibernateTimer);
          hibernateTimer = null;
        }
      },
      {
        rootMargin: "600px 0px 600px 0px",
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (hibernateTimer) clearTimeout(hibernateTimer);
    };
  }, [id, isActive]);

  return (
    <div ref={containerRef} className="flex w-full flex-col">
      {/* Bar Kontrol Ringkas saat Embed Sedang Aktif */}
      {isActive && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs ${
            isDark
              ? "border-white/10 bg-brand-dark text-white/80"
              : "border-border-subtle bg-surface-alt text-text-secondary"
          }`}
        >
          <span className="truncate font-medium">{title}</span>
          <div className="flex items-center gap-3">
            {directUrl !== "#" && (
              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-label-accent hover:underline"
              >
                <span>Buka Tab Baru</span>
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </a>
            )}
            <button
              type="button"
              onClick={() => setActiveEmbed(null)}
              className={`cursor-pointer rounded-md border px-2.5 py-1 font-medium transition-colors ${
                isDark
                  ? "border-white/15 bg-white/10 text-white hover:bg-white/20"
                  : "border-border-subtle bg-surface-card text-text-primary hover:bg-surface-alt"
              }`}
            >
              Tutup Kanvas
            </button>
          </div>
        </div>
      )}

      <div className={`relative w-full ${heightClassName}`}>
        {isActive ? (
          <>
            {!isIframeLoaded && (
              <div
                className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 p-6 text-center ${
                  isDark
                    ? "bg-brand-dark-card text-white/85"
                    : "bg-[var(--canvas-bg)] text-text-primary"
                }`}
              >
                <span className="h-7 w-7 animate-spin rounded-full border-2 border-brand-accent border-t-transparent" />
                <p className="text-sm font-medium">
                  Memuat kanvas interaktif Figma...
                </p>
              </div>
            )}

            <iframe
              src={embedUrl}
              title={title}
              onLoad={() => setLoadedUrl(embedUrl)}
              className="h-full w-full border-0"
              allowFullScreen
            />
          </>
        ) : (
          /* Mode Pratinjau Ringan (0 MB WebAssembly / 0 WebGL saat halaman dibuka) */
          <div className="flex h-full w-full flex-col justify-between">
            <div
              className={`relative flex flex-1 flex-col items-center justify-center overflow-hidden p-6 text-center transition-colors ${
                isDark
                  ? "bg-brand-dark-card text-white"
                  : "bg-[var(--canvas-bg)] text-text-primary"
              }`}
              style={
                !hasPreviewImage
                  ? {
                      backgroundImage: isDark
                        ? "radial-gradient(rgba(255, 255, 255, 0.12) 1.1px, transparent 1.1px)"
                        : "radial-gradient(var(--canvas-dot) 1.1px, transparent 1.1px)",
                      backgroundSize: "18px 18px",
                    }
                  : undefined
              }
            >
              {hasPreviewImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewImageSrc}
                  alt={title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top opacity-35"
                />
              )}

              <div
                className={`relative z-10 max-w-md rounded-2xl border px-6 py-6 transition-colors ${
                  isDark
                    ? "border-white/15 bg-brand-dark/95"
                    : "border-border-subtle bg-surface-card/95 shadow-xs"
                }`}
              >
                <span
                  className={`inline-block rounded-md px-2.5 py-1 text-xs font-semibold ${
                    isDark
                      ? "bg-white/10 text-brand-accent"
                      : "bg-surface-alt text-label-accent"
                  }`}
                >
                  {badge}
                </span>

                <p className="mt-3 text-base font-bold sm:text-lg">{title}</p>
                <p
                  className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                    isDark ? "text-white/70" : "text-text-secondary"
                  }`}
                >
                  Klik untuk membuka tampilan interaktif langsung di halaman ini
                  (zoom, geser kanvas, &amp; layar penuh).
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setLoadedUrl(null);
                      setActiveEmbed(id);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-accent px-5 py-2.5 text-sm font-semibold text-brand-on-accent transition-transform duration-150 hover:-translate-y-0.5 hover:bg-brand-accent-hover"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                    <span>{actionLabel}</span>
                  </button>

                  {directUrl !== "#" && (
                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                        isDark
                          ? "border-white/15 bg-white/5 text-white/90 hover:bg-white/15"
                          : "border-border-subtle bg-surface-alt text-text-primary hover:bg-border-subtle/50"
                      }`}
                    >
                      <span>Buka di Figma</span>
                      <svg
                        className="h-3.5 w-3.5"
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
              </div>
            </div>

            {/* Footer Bar ala Kanvas Figma */}
            <div
              className={`flex items-center justify-between border-t px-4 py-2.5 text-xs transition-colors ${
                isDark
                  ? "border-white/10 bg-brand-dark text-white/70"
                  : "border-border-subtle bg-surface-card text-text-secondary"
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
                <span className="truncate">{title}</span>
              </div>
              <span className="shrink-0 opacity-75">Mode Hemat Memori</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

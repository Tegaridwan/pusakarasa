"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/**
 * VIRTUALISASI VIEWPORT OTOMATIS EMBED FIGMA (ANTI-STUCK & HEMAT MEMORI)
 * ----------------------------------------------------------------------
 * - Maksimal 3 iframe aktif bersamaan (aman untuk layar zoom 80% yang menampilkan 2-3 kartu sekaligus,
 *   tetap jauh di bawah batas crash 7 iframe).
 * - Melacak `visibleSet` (kartu yang sedang benar-benar berada di layar): jika ada kartu aktif yang
 *   keluar layar dan di-unmount, kartu yang masih terlihat di layar otomatis dipromosikan sehingga
 *   tidak pernah ada kartu yang terjebak status "Memuat..." selamanya.
 */
const MAX_ACTIVE_EMBEDS = 3;
let activeEmbedQueue: string[] = [];
let sessionSeed = 1;
const activeSessionById = new Map<string, number>();
const visibleEmbedIds = new Set<string>();
const subscribers = new Set<() => void>();

function notifySubscribers() {
  for (const sub of subscribers) {
    sub();
  }
}

function subscribeEmbedQueue(callback: () => void) {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
}

function activateEmbed(id: string) {
  const existingIndex = activeEmbedQueue.indexOf(id);
  if (existingIndex !== -1) {
    if (existingIndex === activeEmbedQueue.length - 1) return;
    const next = activeEmbedQueue.filter((item) => item !== id);
    next.push(id);
    activeEmbedQueue = next;
    notifySubscribers();
    return;
  }

  const next = [...activeEmbedQueue, id];
  activeSessionById.set(id, sessionSeed++);

  while (next.length > MAX_ACTIVE_EMBEDS) {
    // Prioritaskan melepas embed yang SUDAH TIDAK terlihat di layar terlebih dahulu
    const offscreenIdx = next.findIndex(
      (item) => item !== id && !visibleEmbedIds.has(item)
    );
    const evictIdx = offscreenIdx !== -1 ? offscreenIdx : 0;
    const [evictedId] = next.splice(evictIdx, 1);
    if (evictedId) {
      activeSessionById.delete(evictedId);
    }
  }

  activeEmbedQueue = next;
  notifySubscribers();
}

function deactivateEmbed(id: string) {
  const wasActive = activeSessionById.has(id);
  if (wasActive) {
    activeSessionById.delete(id);
    activeEmbedQueue = activeEmbedQueue.filter((item) => item !== id);
  }

  // Jika ada slot tersedia dan ada kartu di layar yang sempat mengantre, langsung aktifkan
  if (activeEmbedQueue.length < MAX_ACTIVE_EMBEDS) {
    for (const visId of visibleEmbedIds) {
      if (!activeSessionById.has(visId)) {
        activeEmbedQueue = [...activeEmbedQueue, visId];
        activeSessionById.set(visId, sessionSeed++);
        notifySubscribers();
        return;
      }
    }
  }

  if (wasActive) {
    notifySubscribers();
  }
}

interface FigmaEmbedFrameProps {
  id: string;
  title: string;
  embedUrl: string;
  directUrl?: string;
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
  const getSnapshot = useCallback(
    () => activeSessionById.get(id) ?? 0,
    [id]
  );
  const activeSession = useSyncExternalStore(
    subscribeEmbedQueue,
    getSnapshot,
    () => 0
  );

  const isActive = activeSession > 0;
  const [loadedSession, setLoadedSession] = useState(0);
  const isIframeLoaded = isActive && loadedSession === activeSession;
  const containerRef = useRef<HTMLDivElement>(null);

  const hasPreviewImage = Boolean(
    previewImageSrc && previewImageSrc.trim().length > 0
  );
  const hasDirectUrl = Boolean(
    directUrl && directUrl.trim() && directUrl !== "#"
  );

  // Fallback keamanan: apabila sub-resource Figma lambat menembakkan onLoad >7 detik,
  // tetap buka tirai loading agar kanvas tidak tertutup.
  useEffect(() => {
    if (!isActive || isIframeLoaded) return;
    const fallbackTimer = setTimeout(() => {
      setLoadedSession(activeSession);
    }, 7000);
    return () => clearTimeout(fallbackTimer);
  }, [isActive, isIframeLoaded, activeSession]);

  // 1. Observer Masuk Layar: otomatis muat saat bagian ini masuk viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let enterTimer: ReturnType<typeof setTimeout> | null = null;

    const enterObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          visibleEmbedIds.add(id);
          if (!enterTimer) {
            enterTimer = setTimeout(() => {
              enterTimer = null;
              if (visibleEmbedIds.has(id)) {
                activateEmbed(id);
              }
            }, 240);
          }
        } else {
          visibleEmbedIds.delete(id);
          if (enterTimer) {
            clearTimeout(enterTimer);
            enterTimer = null;
          }
        }
      },
      {
        rootMargin: "60px 0px 60px 0px",
        threshold: 0.08,
      }
    );

    enterObserver.observe(el);
    return () => {
      enterObserver.disconnect();
      visibleEmbedIds.delete(id);
      if (enterTimer) clearTimeout(enterTimer);
      deactivateEmbed(id);
    };
  }, [id]);

  // 2. Observer Keluar Jauh dari Layar: bebaskan RAM & WebGL saat embed ditinggal >450px selama 1.5 detik
  useEffect(() => {
    if (!isActive) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let exitTimer: ReturnType<typeof setTimeout> | null = null;

    const exitObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (!entry.isIntersecting) {
          if (!exitTimer) {
            exitTimer = setTimeout(() => {
              exitTimer = null;
              deactivateEmbed(id);
            }, 1500);
          }
        } else if (exitTimer) {
          clearTimeout(exitTimer);
          exitTimer = null;
        }
      },
      {
        rootMargin: "450px 0px 450px 0px",
      }
    );

    exitObserver.observe(el);
    return () => {
      exitObserver.disconnect();
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, [id, isActive]);

  return (
    <div ref={containerRef} className={`relative w-full ${heightClassName}`}>
      {(!isActive || !isIframeLoaded) && (
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 overflow-hidden p-6 text-center transition-opacity duration-300 ${
            isDark
              ? "bg-brand-dark-card text-white/80"
              : "bg-[var(--canvas-bg)] text-text-secondary"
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
              className="absolute inset-0 h-full w-full object-cover object-top opacity-40"
            />
          )}

          <div
            className={`relative z-10 flex flex-col items-center gap-2.5 rounded-2xl border px-5 py-3.5 text-xs font-medium sm:text-sm ${
              isDark
                ? "border-white/15 bg-brand-dark/90 text-white/85"
                : "border-border-subtle bg-surface-card/95 text-text-secondary shadow-xs"
            }`}
          >
            <div className="inline-flex items-center gap-2.5">
              {isActive ? (
                <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-brand-accent border-t-transparent" />
              ) : (
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-accent/70" />
              )}
              <span className="max-w-[240px] truncate sm:max-w-xs">
                {isActive ? `Memuat ${title}...` : `Menyiapkan ${title}...`}
              </span>
            </div>

            {hasDirectUrl && (
              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-label-accent hover:underline"
              >
                <span>Buka langsung di Figma</span>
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
      )}

      {isActive && (
        <iframe
          key={activeSession}
          src={embedUrl}
          title={title}
          onLoad={() => setLoadedSession(activeSession)}
          className="h-full w-full border-0"
          allowFullScreen
        />
      )}
    </div>
  );
}

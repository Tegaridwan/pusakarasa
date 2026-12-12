import type { MediaSlotConfig } from "../data/portfolio-data";
import { FigmaEmbedFrame } from "./FigmaEmbedFrame";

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
  heightClassName?: string;
  variant?: "figma-canvas" | "standard";
  tone?: "light" | "dark";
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

  const containerSizeClass =
    !embedUrl && hasImage && imageFit === "natural" ? "" : heightClassName;

  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors ${
        isDark
          ? "border-white/15 bg-brand-dark-card"
          : "border-border-subtle bg-surface-card shadow-xs"
      }`}
    >
      {embedUrl ? (
        <FigmaEmbedFrame
          id={slot.id}
          title={slot.title}
          embedUrl={embedUrl}
          directUrl={resolveFigmaDirectUrl(
            slot.externalLink,
            slot.figmaEmbedUrl
          )}
          previewImageSrc={slot.imageSrc}
          heightClassName={heightClassName}
          isDark={isDark}
        />
      ) : (
        <div className={`relative w-full ${containerSizeClass}`}>
          {hasImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={slot.imageSrc}
              alt={slot.title}
              loading="lazy"
              className={
                imageFit === "natural"
                  ? "block h-auto w-full"
                  : "h-full w-full object-cover object-top"
              }
            />
          ) : variant === "figma-canvas" ? (
            <div className="flex h-full w-full flex-col justify-between">
              <div
                className={`relative flex flex-1 flex-col items-center justify-center p-6 text-center transition-colors ${
                  isDark
                    ? "bg-brand-dark-card text-white/85"
                    : "bg-[var(--canvas-bg)] text-text-primary"
                }`}
                style={{
                  backgroundImage: isDark
                    ? "radial-gradient(rgba(255, 255, 255, 0.12) 1.1px, transparent 1.1px)"
                    : "radial-gradient(var(--canvas-dot) 1.1px, transparent 1.1px)",
                  backgroundSize: "18px 18px",
                }}
              >
                <div
                  className={`max-w-lg rounded-2xl border px-6 py-5 transition-colors ${
                    isDark
                      ? "border-white/15 bg-brand-dark"
                      : "border-border-subtle bg-surface-card"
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
              </div>

              <div
                className={`flex items-center justify-between border-t px-4 py-2.5 text-xs transition-colors ${
                  isDark
                    ? "border-white/10 bg-brand-dark text-white/70"
                    : "border-border-subtle bg-surface-card text-text-secondary"
                }`}
              >
                <span className="truncate font-medium">{slot.title}</span>
                <span className="shrink-0 opacity-75">
                  Gambar / Figma Embed
                </span>
              </div>
            </div>
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center p-6 text-center transition-colors ${
                isDark
                  ? "text-white/75"
                  : "bg-surface-alt text-text-secondary"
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
      )}
    </div>
  );
}

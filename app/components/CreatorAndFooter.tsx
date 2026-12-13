import { portfolioData, type SocialLinkItem } from "../data/portfolio-data";
import { Reveal } from "./Reveal";

function SocialIcon({ platform }: { platform: SocialLinkItem["platform"] }) {
  if (platform === "linkedin") {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export function CreatorAndFooter() {
  const { creator, footer } = portfolioData;
  const hasAvatar = Boolean(
    creator.avatarSrc && creator.avatarSrc.trim().length > 0
  );

  return (
    <>
      {/* Bagian Creator Profile */}
      <section className="border-t border-border-subtle bg-surface-alt py-20 transition-colors sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              {creator.sectionTitle}
            </h2>

            <div className="mx-auto mt-10 max-w-sm rounded-3xl border border-border-subtle bg-surface-card p-8 transition-colors">
              <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-surface-alt text-text-secondary">
                {hasAvatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={creator.avatarSrc}
                    alt={creator.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-2 text-center">
                    <svg
                      className="h-9 w-9 opacity-50"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="mt-1 text-[11px] font-medium opacity-75">
                      Foto Profil
                    </span>
                  </div>
                )}
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-text-primary">
                {creator.name}
              </h3>
              <p className="mt-1 text-base text-text-secondary">
                {creator.roleOrId}
              </p>

              <div className="mt-5 flex items-center justify-center gap-4">
                {creator.socials.map((social) => {
                  const isExternal = social.href.startsWith("http");
                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      aria-label={social.label}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface-alt hover:text-text-primary"
                    >
                      <SocialIcon platform={social.platform} />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer dengan Watermark Tipografi Besar */}
      <footer className="overflow-hidden border-t border-white/10 bg-brand-dark pt-12 text-center text-white transition-colors">
        <p className="px-5 text-sm text-white/65">{footer.creditText}</p>

        <div
          aria-hidden="true"
          className="mt-6 w-full select-none font-display text-[12.5vw] leading-[0.84] font-bold tracking-tight text-white/[0.08]"
        >
          {footer.watermarkText}
        </div>
      </footer>
    </>
  );
}

import { portfolioData } from "../data/portfolio-data";

export function Navbar() {
  const { brand, navigation } = portfolioData;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-brand-dark">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-white focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-accent text-brand-dark">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3L21 12L12 21L3 12L12 3Z" />
            </svg>
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            {brand.name}
          </span>
        </a>

        <nav aria-label="Menu Utama">
          <ul className="flex items-center gap-5 overflow-x-auto sm:gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-white/80 transition-colors hover:text-brand-accent sm:text-base"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

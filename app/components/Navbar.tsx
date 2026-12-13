import Image from "next/image";
import { portfolioData } from "../data/portfolio-data";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { brand, navigation } = portfolioData;

  return (
    <header className="animate-nav-enter sticky top-0 z-50 w-full border-b border-white/10 bg-brand-dark transition-colors">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-3 text-white focus:outline-none"
        >
          <Image
            src={brand.logoSrc}
            alt={`Logo ${brand.name}`}
            width={40}
            height={40}
            className="h-9 w-9 rounded-full object-contain sm:h-10 sm:w-10"
            priority
          />
          <span className="font-display text-xl font-bold tracking-tight">
            {brand.name}
          </span>
        </a>

        <div className="flex min-w-0 items-center gap-3 sm:gap-6">
          <nav
            aria-label="Menu Utama"
            className="min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex items-center gap-3.5 sm:gap-7">
              {navigation.map((item) => (
                <li key={item.href} className="shrink-0">
                  <a
                    href={item.href}
                    className="whitespace-nowrap text-sm font-medium text-white/80 transition-colors hover:text-brand-accent sm:text-base"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

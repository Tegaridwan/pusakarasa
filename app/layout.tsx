import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "PusakaRasa — Studi Kasus UI/UX Katalog Oleh-Oleh Khas Madiun",
  description:
    "Portofolio Studi Kasus Desain UI/UX PusakaRasa: katalog digital oleh-oleh khas Madiun yang dirancang dengan pendekatan Design Thinking (Empathize, Define, Ideate, Prototype, Test).",
  authors: [{ name: "Tegar Ridwan Prayitno" }],
  keywords: [
    "PusakaRasa",
    "UI/UX Case Study",
    "Portofolio UI/UX",
    "Design Thinking",
    "Oleh-Oleh Khas Madiun",
    "Figma",
  ],
  icons: {
    icon: "/images/logo-pusakarasa.png",
    apple: "/images/logo-pusakarasa.png",
  },
  openGraph: {
    title: "PusakaRasa — Studi Kasus UI/UX",
    description:
      "Portofolio Studi Kasus Desain UI/UX Katalog Oleh-Oleh Khas Madiun menggunakan pendekatan Design Thinking.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/logo-pusakarasa.png",
        width: 512,
        height: 512,
        alt: "Logo PusakaRasa",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "PusakaRasa — Studi Kasus UI/UX",
    description:
      "Portofolio Studi Kasus Desain UI/UX Katalog Oleh-Oleh Khas Madiun.",
    images: ["/images/logo-pusakarasa.png"],
  },
};

// Script ringan sebelum render pertama untuk mencegah kilatan putih (FOUC) saat mode gelap aktif
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('pusakarasa-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://embed.figma.com" />
        <link rel="preconnect" href="https://www.figma.com" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

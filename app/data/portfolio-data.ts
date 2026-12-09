/**
 * PUSAT DATA PORTOFOLIO UI/UX — PUSAKARASA
 * -----------------------------------------
 * Cara mengisi slot Figma / FigJam / Gambar:
 * 1. Tampil Interaktif Persis Seperti Contoh (Zoom +/-, Fullscreen, Canvas Figma):
 *    Buka file Figma / FigJam Anda -> Klik "Share" -> "Copy link" (atau "Get embed code"),
 *    lalu tempel langsung ke properti `figmaEmbedUrl`.
 *    (Mendukung link share biasa `https://www.figma.com/board/...`, `https://www.figma.com/design/...`,
 *     URL `https://embed.figma.com/...`, maupun kode utuh `<iframe ...></iframe>`).
 *
 * 2. Menggunakan Gambar Statis (Opsional, jika tidak memakai embed):
 *    Simpan gambar di `public/images/` lalu isi `imageSrc: "/images/nama-file.png"`.
 */

export interface MediaSlotConfig {
  id: string;
  title: string;
  subtitle?: string;
  imageSrc?: string;
  figmaEmbedUrl?: string;
  externalLink?: string;
  placeholderHint?: string;
}

export interface DesignGoalItem {
  id: string;
  title: string;
  description: string;
  icon: "catalog" | "detail" | "heritage";
}

export interface MethodologyItem {
  label: string;
  description: string;
}

export interface InsightItem {
  category: string;
  description: string;
}

export interface PriorityItem {
  title: string;
  description: string;
}

export const portfolioData = {
  brand: {
    name: "PusakaRasa",
  },

  navigation: [
    { label: "Empathize", href: "#empathize" },
    { label: "Define", href: "#define" },
    { label: "Ideate", href: "#ideate" },
    { label: "Prototype", href: "#prototype" },
    { label: "Test", href: "#test" },
  ],

  hero: {
    titlePrefix: "Pusaka",
    titleAccent: "Rasa",
    subtitle:
      "Solusi katalog digital yang menghubungkan wisatawan dengan ragam oleh-oleh autentik khas Madiun secara praktis, jelas, dan informatif.",
    primaryCta: {
      label: "Coba Prototype",
      href: "#prototype",
    },
    secondaryCta: {
      label: "Kunjungi Projek",
      // Ganti "#" dengan link file Figma desain UI/UX Anda
      href: "#",
    },
  },

  overview: {
    headlineStart: "Cari Oleh-Oleh,",
    headlineMiddle: " Jelas, ",
    headlineHighlight: "Tanpa Bingung.",
    summary:
      "PusakaRasa hadir untuk menyederhanakan pencarian oleh-oleh khas Madiun. Tanpa informasi yang berantakan, fokus pada satu hal: membantu pembeli menemukan produk dan toko yang tepat dengan cepat.",
    stats: [
      {
        label: "Timeline",
        value: "4 Weeks",
        icon: "clock" as const,
      },
      {
        label: "Tools",
        value: "Figma & FigJam",
        icon: "layers" as const,
      },
    ],
    whyProject: {
      headingPrefix: "Kenapa",
      headingHighlight: "PusakaRasa?",
      paragraphs: [
        "Proyek ini berfokus pada identifikasi dan penyelesaian kendala (pain points) yang sering dialami wisatawan maupun pembeli lokal ketika mencari informasi pusat oleh-oleh khas Madiun beserta detail produknya.",
        "Tujuannya adalah merancang antarmuka web katalog yang bersih, ramah pengguna, dan informatif—mulai dari pencarian toko, penyaringan harga dan rasa, hingga kejelasan komposisi, berat, serta masa simpan produk.",
      ],
    },
    designGoals: [
      {
        id: "goal-1",
        title: "Pencarian Cepat",
        description:
          "Memudahkan pengguna menyaring produk berdasarkan rasa, jenis oleh-oleh, dan kisaran harga secara langsung.",
        icon: "catalog",
      },
      {
        id: "goal-2",
        title: "Informasi Produk Jelas",
        description:
          "Menyajikan detail komposisi, masa simpan, berat kemasan, hingga peta lokasi toko tanpa membingungkan pengguna.",
        icon: "detail",
      },
      {
        id: "goal-3",
        title: "Visual Hangat & Ramah",
        description:
          "Tampilan katalog yang bersih dan nyaman dibaca oleh berbagai kalangan usia pembeli.",
        icon: "heritage",
      },
    ] as DesignGoalItem[],
  },

  // ==========================================
  // TAHAP 2: 1. EMPATHIZE & 2. DEFINE
  // ==========================================
  empathize: {
    title: "1. Empathize",
    subtitle:
      "Untuk memahami kebutuhan dan kendala pengguna saat mencari oleh-oleh khas Madiun, dilakukan wawancara kualitatif serta observasi terhadap wisatawan dan pembeli lokal.",
    researchBoard: {
      id: "empathize-figjam",
      title: "Papan Riset FigJam — User Persona, Affinity Diagram & HMW",
      subtitle:
        "Tempel link share FigJam/Figma atau kode <iframe> Anda pada bagian empathize.researchBoard.figmaEmbedUrl di app/data/portfolio-data.ts",
      // TEMPEL LINK FIGJAM / FIGMA ANDA DI SINI AGAR TAMPIL INTERAKTIF SEPERTI CONTOH:
      // figmaEmbedUrl: "https://www.figma.com/board/47mpVjuDHdbwX7Y0tcTzng/Kelompok-4?node-id=0-1&t=lBJwtSg9LYtn8jcL-1",
      // Opsional jika ingin memakai gambar statis:
      imageSrc: "",
    } as MediaSlotConfig,
    methodologyTitle: "Metodologi Riset",
    methodologies: [
      {
        label: "Wawancara",
        description:
          "Dilakukan terhadap wisatawan dan pembeli yang mencari rekomendasi oleh-oleh khas Madiun.",
      },
      {
        label: "Observasi",
        description:
          "Mengamati langsung cara pengguna mencari lokasi toko, harga, dan varian produk secara daring.",
      },
      {
        label: "Kuesioner Singkat",
        description:
          "Validasi kebutuhan informasi detail produk seperti varian rasa, berat, dan masa simpan.",
      },
    ] as MethodologyItem[],
    insightsTitle: "Key Interview Insights",
    insights: [
      {
        category: "Informasi Toko Terpencar:",
        description:
          "Kesulitan menemukan daftar pusat oleh-oleh khas Madiun beserta alamat dan rute lokasi dalam satu platform.",
      },
      {
        category: "Detail Produk Kurang Jelas:",
        description:
          "Pembeli sering ragu karena minimnya informasi komposisi, berat kemasan, dan masa simpan produk untuk perjalanan jauh.",
      },
      {
        category: "Sulit Menyaring Pilihan:",
        description:
          "Membutuhkan fitur filter berdasarkan rasa, jenis produk, dan kisaran harga agar sesuai anggaran.",
      },
      {
        category: "Ekspektasi Visual:",
        description:
          "Menginginkan tampilan katalog yang bersih, mudah dipahami, dan langsung menampilkan informasi inti tanpa alur berbelit.",
      },
    ] as InsightItem[],
  },

  define: {
    title: "2. Define",
    subtitle:
      "Berdasarkan hasil empati, permasalahan utama pengguna dirumuskan untuk menentukan arah solusi desain yang paling relevan.",
    problemStatement: {
      label: "PROBLEM STATEMENT",
      quote:
        "“Wisatawan dan pembeli oleh-oleh khas Madiun membutuhkan katalog informasi yang mudah diakses dan terstruktur karena saat ini informasi daftar toko, kisaran harga, varian rasa, hingga masa simpan produk masih tersebar, sehingga menyulitkan mereka menentukan pilihan sebelum berkunjung ke toko.”",
    },
    howMightWe: {
      label: "HOW MIGHT WE (HMW)",
      items: [
        "Bagaimana cara menyederhanakan tampilan katalog toko dan produk agar mudah dijelajahi oleh pengunjung baru?",
        "Bagaimana cara menyajikan detail komposisi, masa simpan, berat kemasan, dan varian produk secara jelas dalam satu halaman?",
        "Bagaimana cara membantu pembeli menyaring produk sesuai rasa, jenis, dan kisaran harga serta melihat peta lokasi toko dengan cepat?",
      ],
    },
    priorities: {
      label: "PRIORITAS MASALAH",
      summary:
        "Saya memprioritaskan fitur dengan dampak tertinggi bagi kebutuhan pencarian pembeli (High Impact) dengan struktur antarmuka web yang ringkas dan mudah dipahami.",
      subheading: "Top Priorities:",
      items: [
        {
          title: "Katalog Toko & Integrasi Peta",
          description:
            "Menampilkan pilihan pusat oleh-oleh khas Madiun lengkap dengan alamat jelas dan petunjuk lokasi.",
        },
        {
          title: "Filter Produk Multi-Kriteria",
          description:
            "Penyaringan praktis berdasarkan rasa, jenis produk, dan kisaran harga.",
        },
        {
          title: "Informasi Detail Produk Terstruktur",
          description:
            "Pemisahan informasi komposisi, masa simpan, berat, dan varian agar mudah dibaca.",
        },
      ] as PriorityItem[],
    },
  },

  // ==========================================
  // TAHAP 3: 3. IDEATE & 4. PROTOTYPE
  // ==========================================
  ideate: {
    title: "3. Ideate",
    subtitle:
      "Tahap eksplorasi ide solusi, mulai dari brainstorming kasar hingga penyusunan alur pengguna, arsitektur informasi, dan sistem desain yang matang.",
    items: [
      {
        id: "ideate-crazy8",
        title: "Crazy 8's & Brainstorming",
        placeholderHint: "Slot Gambar / Embed Figma — Crazy 8's & Brainstorming",
        subtitle:
          "Isi imageSrc (misal \"/images/crazy8.jpg\") atau tempel link Figma/FigJam pada figmaEmbedUrl di app/data/portfolio-data.ts",
        imageSrc: "",
        figmaEmbedUrl: "",
        externalLink: "",
      },
      {
        id: "ideate-lofi",
        title: "Low-Fidelity Sketches",
        placeholderHint: "Slot Gambar / Embed Figma — Low-Fidelity Sketches",
        subtitle:
          "Isi imageSrc (misal \"/images/low-fidelity.png\") atau tempel link wireframe Figma pada figmaEmbedUrl",
        imageSrc: "",
        figmaEmbedUrl: "",
        externalLink: "",
      },
      {
        id: "ideate-userflow",
        title: "User Flow",
        placeholderHint: "Slot Gambar / Embed FigJam — User Flow",
        subtitle:
          "Isi imageSrc (misal \"/images/user-flow.png\") atau tempel link diagram alur FigJam/Figma pada figmaEmbedUrl",
        imageSrc: "",
        figmaEmbedUrl: "",
        externalLink: "",
      },
      {
        id: "ideate-ia",
        title: "Information Architecture",
        placeholderHint: "Slot Gambar / Embed FigJam — Information Architecture",
        subtitle:
          "Isi imageSrc (misal \"/images/information-architecture.png\") atau tempel link FigJam/Figma pada figmaEmbedUrl",
        imageSrc: "",
        figmaEmbedUrl: "",
        externalLink: "",
      },
      {
        id: "ideate-uikit",
        title: "UI Kit & Design System",
        placeholderHint: "Slot Gambar / Embed Figma — UI Kit & Design System",
        subtitle:
          "Isi imageSrc (misal \"/images/ui-kit.png\") atau tempel link halaman UI Kit Figma Anda pada figmaEmbedUrl",
        imageSrc: "",
        figmaEmbedUrl: "",
        externalLink: "",
      },
    ] as MediaSlotConfig[],
  },

  prototype: {
    title: "4. Prototype",
    subtitle:
      "Saya membangun prototipe high-fidelity di Figma yang mencakup perjalanan pengguna utama: Homepage, Katalog Toko, Katalog & Filter Produk, Detail Produk (Komposisi, Masa Simpan, Berat, Varian), hingga Peta Lokasi Toko.",
    embed: {
      id: "prototype-figma",
      title: "Interactive Prototype — PusakaRasa Web UI/UX",
      placeholderHint: "Slot Interactive Prototype Figma",
      subtitle:
        "Buka mode Prototype di Figma -> Klik Share prototype -> Copy link (atau Get embed code), lalu tempel pada prototype.embed.figmaEmbedUrl di app/data/portfolio-data.ts",
      // TEMPEL LINK PROTOTYPE FIGMA ANDA DI SINI:
      figmaEmbedUrl: "",
      imageSrc: "",
    } as MediaSlotConfig,
    fullScreenCta: {
      label: "Buka di Figma (Full Screen)",
      // Opsional: jika dikosongkan ("#"), otomatis menggunakan link dari prototype.embed.figmaEmbedUrl
      href: "#",
    },
  },
};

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

export interface TestTaskResult {
  task: string;
  status: string;
  note: string;
}

export interface FeedbackQuestionItem {
  question: string;
  answer: string;
}

export interface SocialLinkItem {
  platform: "linkedin" | "instagram" | "github";
  label: string;
  href: string;
}

export const portfolioData = {
  brand: {
    name: "PusakaRasa",
    logoSrc: "/images/logo-pusakarasa.png",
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
      "Solusi digital yang menghubungkan wisatawan dengan toko dan ragam oleh-oleh khas Madiun secara praktis, jelas, dan informatif.",
    primaryCta: {
      label: "Coba Prototype",
      href: "#prototype",
    },
    secondaryCta: {
      label: "Kunjungi Projek",
      // Ganti "#" dengan link file Figma desain UI/UX Anda
      href: "https://www.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=87-267&t=PzE9FVXcIIwGWj5d-1",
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
      "Untuk memahami kebutuhan dan kendala pengguna saat mencari oleh-oleh khas Madiun, dilakukan wawancara kualitatif serta observasi terhadap wisatawan dan pembeli lokal: Kak Khaisya zahra a, Ibu Sundari dan Kak Gendis Cesa Faliha",
    researchBoard: {
      id: "empathize-figjam",
      title: "Papan Riset FigJam — User Persona, Affinity Diagram & HMW",
      subtitle:
        "Tempel link share FigJam/Figma atau kode <iframe> Anda pada bagian empathize.researchBoard.figmaEmbedUrl di app/data/portfolio-data.ts",
      // TEMPEL LINK FIGJAM / FIGMA ANDA DI SINI AGAR TAMPIL INTERAKTIF SEPERTI CONTOH:
      figmaEmbedUrl: "https://www.figma.com/board/47mpVjuDHdbwX7Y0tcTzng/Kelompok-4?node-id=0-1&t=lBJwtSg9LYtn8jcL-1",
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
      // {
      //   label: "Kuesioner Singkat",
      //   description:
      //     "Validasi kebutuhan informasi detail produk seperti varian rasa, berat, dan masa simpan.",
      // },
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
      "Berdasarkan temuan observasi dari ketiga narasumber, permasalahan utama pengguna dirumuskan untuk menentukan fokus dan prioritas solusi desain.",
    problemStatement: {
      label: "PROBLEM STATEMENT",
      quote:
        "“Pembeli oleh-oleh khas Madiun kesulitan memperoleh informasi toko dan katalog produk yang akurat serta terkini di internet—mulai dari titik lokasi peta dan jam operasional yang sering tidak sesuai kenyataan hingga belum tersedianya daftar harga, komposisi, masa simpan, dan status stok—sehingga pengguna membuang waktu dan harus bekerja dua kali sebelum berbelanja.”",
    },
    howMightWe: {
      label: "HOW MIGHT WE (HMW)",
      items: [
        "Bagaimana membantu pengguna memastikan keakuratan lokasi dan jam operasional toko sebelum berangkat?",
        "Bagaimana membantu pengguna mengetahui ketersediaan stok produk dengan cepat tanpa menunggu balasan admin?",
        "Bagaimana membantu pengguna memahami harga, komposisi, dan masa simpan produk agar yakin dalam memilih?",
        "Bagaimana memudahkan pengguna menemukan produk sesuai kebutuhan dan budget lewat tampilan katalog yang rapi dan jelas?",
      ],
    },
    priorities: {
      label: "PRIORITAS MASALAH",
      summary:
        "Berdasarkan pemetaan Prioritization Idea (Impact vs Effort), prioritas utama difokuskan pada solusi berdampak tinggi dengan implementasi yang efisien (Dampak Tinggi, Low Effort).",
      subheading: "Top Priorities:",
      items: [
        {
          title: "Informasi Toko & Integrasi Google Maps",
          description:
            "Menampilkan kontak, jam operasional, dan lokasi toko secara konsisten beserta tombol langsung “Buka di Google Maps”.",
        },
        {
          title: "Harga & Badge Status Stok di Katalog",
          description:
            "Menampilkan harga langsung di daftar katalog serta badge stok (“Tersedia”, “Terbatas”, atau “Habis”) pada setiap kartu produk.",
        },
        {
          title: "Detail Komposisi & Masa Simpan Produk",
          description:
            "Mencantumkan informasi bahan komposisi, variasi berat/kemasan, serta masa simpan (expired date) pada halaman detail produk.",
        },
        {
          title: "Filter Kategori, Rasa & Rentang Harga",
          description:
            "Menyediakan penyaringan praktis berdasarkan kategori rasa (manis/asin), bentuk produk, dan kisaran harga sesuai budget.",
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
        figmaEmbedUrl: "https://www.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=576-99&t=PzE9FVXcIIwGWj5d-1",
        externalLink: "",
      },
      {
        id: "ideate-lofi",
        title: "Low-Fidelity Sketches",
        placeholderHint: "Slot Gambar / Embed Figma — Low-Fidelity Sketches",
        subtitle:
          "Isi imageSrc (misal \"/images/low-fidelity.png\") atau tempel link wireframe Figma pada figmaEmbedUrl",
        imageSrc: "",
        figmaEmbedUrl: "https://www.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=83-150&t=PzE9FVXcIIwGWj5d-1",
        externalLink: "",
      },
      {
        id: "ideate-userflow",
        title: "User Flow",
        placeholderHint: "Slot Gambar / Embed FigJam — User Flow",
        subtitle:
          "Isi imageSrc (misal \"/images/user-flow.png\") atau tempel link diagram alur FigJam/Figma pada figmaEmbedUrl",
        imageSrc: "",
        figmaEmbedUrl: "https://www.figma.com/board/DzAjlL9DjjbMC1N3jSt1Rr/Wireflow-Kelompok-4?node-id=42-586&t=4ZAL7MPZSgBhEwbT-1",
        externalLink: "",
      },
      {
        id: "ideate-ia",
        title: "Information Architecture",
        placeholderHint: "Slot Gambar / Embed FigJam — Information Architecture",
        subtitle:
          "Isi imageSrc (misal \"/images/information-architecture.png\") atau tempel link FigJam/Figma pada figmaEmbedUrl",
        imageSrc: "",
        figmaEmbedUrl: "https://www.figma.com/board/DzAjlL9DjjbMC1N3jSt1Rr/Wireflow-Kelompok-4?node-id=42-468&t=4ZAL7MPZSgBhEwbT-1",
        externalLink: "",
      },
      {
        id: "ideate-uikit",
        title: "UI Kit & Design System",
        placeholderHint: "Slot Gambar / Embed Figma — UI Kit & Design System",
        subtitle:
          "Isi imageSrc (misal \"/images/ui-kit.png\") atau tempel link halaman UI Kit Figma Anda pada figmaEmbedUrl",
        imageSrc: "",
        figmaEmbedUrl: "https://www.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=576-264&t=PzE9FVXcIIwGWj5d-1",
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
      figmaEmbedUrl: "https://www.figma.com/proto/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=156-259&p=f&t=uRDO5SJTXlJAVeTZ-1&scaling=min-zoom&content-scaling=fixed&page-id=87%3A267&starting-point-node-id=156%3A259",
      imageSrc: "",
    } as MediaSlotConfig,
    fullScreenCta: {
      label: "Buka di Figma (Full Screen)",
      // Opsional: jika dikosongkan ("#"), otomatis menggunakan link dari prototype.embed.figmaEmbedUrl
      href: "#",
    },
  },

  // ==========================================
  // TAHAP 4: 5. TEST, CREATOR PROFILE & FOOTER
  // ==========================================
  test: {
    title: "5. Test",
    subtitle:
      "Pengujian dilakukan untuk memvalidasi kemudahan eksplorasi katalog toko, penggunaan filter produk, serta kejelasan informasi detail oleh-oleh dan peta lokasi.",
    exampleTaskLabel: "Contoh Task:",
    exampleTaskQuote:
      "“Anda ingin mencari oleh-oleh Brem khas Madiun dengan kisaran harga tertentu, memeriksa informasi komposisi, masa simpan, berat, dan variannya, lalu melihat alamat serta peta lokasi tokonya.”",

    respondent: {
      name: "Leo Rahmanata",
      profile: "Mahasiswa, 20 Tahun",
      quote: "“Sering mencari referensi oleh-oleh daerah sebelum bepergian”",
      // 2 Slot Foto Dokumentasi Pengujian (simpan di public/images/ lalu isi path-nya)
      photos: [
        {
          id: "test-photo-1",
          title: "Foto Dokumentasi 1",
          placeholderHint: "Foto Dokumentasi 1",
          subtitle: "Isi imageSrc di portfolio-data.ts",
          imageSrc: "/images/user1.jpg",
        },
        {
          id: "test-photo-2",
          title: "Foto Dokumentasi 2",
          placeholderHint: "Foto Dokumentasi 2",
          subtitle: "Isi imageSrc di portfolio-data.ts",
          imageSrc: "/images/user2.jpg",
        },
      ] as MediaSlotConfig[],
    },

    methodCard: {
      title: "Metode Testing",
      items: [
        { label: "Metode", value: "Qualitative Usability Testing" },
        { label: "Teknik", value: "Task-based testing + wawancara singkat" },
        { label: "Jumlah Responden", value: "1–3 orang" },
      ],
    },

    resultsTable: {
      title: "Hasil Pengujian Task",
      rows: [
        {
          task: "Membuka Homepage & Katalog Toko",
          status: "Berhasil",
          note: "Mudah dipahami",
        },
        {
          task: "Menyaring Produk (Rasa, Jenis & Harga)",
          status: "Berhasil",
          note: "Filter jelas",
        },
        {
          task: "Melihat Detail Komposisi & Masa Simpan",
          status: "Berhasil",
          note: "Informasi lengkap",
        },
        {
          task: "Memilih Berat & Varian Produk",
          status: "Berhasil",
          note: "Sempat mencari dropdown",
        },
        {
          task: "Melihat Alamat & Peta Lokasi Toko",
          status: "Berhasil",
          note: "Konsisten & lancar",
        },
      ] as TestTaskResult[],
    },

    feedbackCard: {
      label: "Feedback Pengguna",
      questions: [
        {
          question:
            "Q1: (Skala 1-5) Seberapa mudah menemukan informasi toko dan produk oleh-oleh?",
          answer:
            "“Cukup mudah (4.5/5), pembagian katalog toko dan katalog produknya rapi sehingga informasi inti langsung terlihat.”",
        },
        {
          question: "Q2: Bagian mana yang sempat membingungkan?",
          answer:
            "“Pada halaman detail produk, pilihan perpindahan kategori informasi (komposisi, masa simpan, berat, varian) perlu dibuat lebih menonjol.”",
        },
      ] as FeedbackQuestionItem[],
    },

    improvementCard: {
      label: "Hasil & Perbaikan (Improvement)",
      before:
        "Pilihan kategori informasi pada halaman Detail Produk kurang terlihat kontras saat pertama kali dibuka.",
      after:
        "Memperjelas tampilan dropdown/pilihan informasi Detail Produk (Komposisi, Masa Simpan, Berat, dan Varian) serta tombol navigasi pada halaman Maps toko agar lebih cepat dikenali.",
    },

    conclusionCard: {
      title: "Kesimpulan",
      description:
        "Prototipe katalog web “PusakaRasa” berhasil menjawab kebutuhan pencarian informasi oleh-oleh khas Madiun secara terstruktur dan mudah digunakan. Pengembangan berikutnya dapat difokuskan pada penambahan fitur ulasan pelanggan terverifikasi serta integrasi kontak langsung ke toko.",
    },
  },

  creator: {
    sectionTitle: "Creator Profile",
    name: "Tegar Ridwan Prayitno",
    roleOrId: "254311021 / UI/UX Designer",
    // Simpan foto profil di public/images/ lalu isi misal "/images/profil.png"
    avatarSrc: "/images/profil.png",
    socials: [
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/tegar-ridwan-prayitno/",
      },
      {
        platform: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/tegrrp",
      },
      {
        platform: "github",
        label: "GitHub",
        href: "https://github.com/Tegaridwan",
      },
    ] as SocialLinkItem[],
  },

  footer: {
    creditText: "Designed & Built for UI/UX Case Study Portfolio",
    watermarkText: "PusakaRasa",
  },
};

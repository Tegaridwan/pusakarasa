# PusakaRasa — UI/UX Case Study Portfolio

Website portofolio studi kasus desain UI/UX **PusakaRasa** (*Katalog Digital Oleh-Oleh Khas Madiun*) yang dibangun dengan **Next.js 16**, **React 19**, dan **Tailwind CSS v4**.

## Fitur Utama
- **Struktur Design Thinking Lengkap:** *Overview*, *1. Empathize*, *2. Define*, *3. Ideate*, *4. Prototype*, *5. Test*, dan *Creator Profile*.
- **Embed Interaktif Figma & FigJam Hemat Memori:** Pemuatan otomatis berbasis *viewport virtualization* agar ringan dan anti-crash meski memuat banyak kanvas Figma/FigJam.
- **Mode Terang & Gelap (Dark Mode):** Palet warna hangat `#FFB703` & `#3D2516` dengan penyimpanan preferensi otomatis.
- **Konfigurasi Konten Terpusat:** Seluruh teks, gambar, dan tautan Figma dikelola melalui `app/data/portfolio-data.ts`.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Deploy ke Vercel
1. Pastikan seluruh perubahan sudah di-push ke repositori GitHub (`main`).
2. Buka [vercel.com/new](https://vercel.com/new) dan pilih repositori `pusakarasa`.
3. Biarkan pengaturan default (*Framework Preset: Next.js*, *Build Command: `npm run build`*) lalu klik **Deploy**.

# VenDev — Portfolio

Portofolio pribadi Roven Angger Djuha Al Haq, mahasiswa Mechatronics & AI di Universitas Pendidikan Indonesia. Berfokus pada full-stack web development, machine learning, dan IoT.

Live: https://rovenangger.vercel.app/

## Stack

- Astro 7 (static site)
- TypeScript di script komponen Astro
- CSS vanilla dengan custom properties dan design tokens (light/dark)
- Aset WebP dan ikon SVG
- Deploy: Vercel

## Menjalankan

Butuh Node.js >= 22.23.4 dan npm.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output ke dist/
npm run preview  # pratinjau hasil build
```

## Struktur

- `src/pages/index.astro` — halaman utama
- `src/components/` — section dan komponen UI
- `src/layouts/Layout.astro` — head, meta, Open Graph
- `src/styles/` — design tokens dan style global
- `public/` — aset statis (favicon, `og-image.png`, gambar, CV)
- `originals/` — gambar proyek resolusi penuh (gitignored)

## Dokumen

- `DESIGN.md` — keputusan visual dan motion
- `CONTENT.md` — teks dan tautan

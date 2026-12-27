# DESIGN.md — VenDev Portfolio (AI & Software)

Sumber kebenaran tunggal dari file FigCraft `Portfolio VenDev.figcraft`:
- Halaman **`00 · Design System`** (id `3`)
- Halaman **`01 · Mockup`** (id `4294968837`)
- Halaman **`Archive`** (id `4294969729`) — menyimpan Hero mobile v1 yang diarsipkan (tidak dihapus)
- Halaman **`Backup Page`** (id `4294967755`)

> Semua nilai di dokumen ini diambil langsung dari file desain. Jika suatu nilai tidak tercatat di file, ditandai sebagai **`belum ada`**.

---

## 1. Arah Visual

- **Produk:** Portofolio AI & Software (`VenDev`)
- **Latar belakang pemilik:** Mahasiswa Mechatronics & Artificial Intelligence (`AI`, `TinyML`, dan pengembangan `software`).
- **Audiens:** Dosen, rekan lab, dan perekrut teknik.
- **Bahasa UI:** **Seluruh teks UI wajib Bahasa Inggris.** Role Hero: **`"Mechatronics & AI Student"`**.
- **Platform:** Web — Desktop `1440 px` dan Mobile `390 px`, mode **Light** dan **Dark**.
- **Estetika:** Minimalis, teknis, bersih, tanpa emoji, fokus pada tipografi kuat (`League Spartan` untuk heading), aksen hijau-teal (`Primary`) dan terakota (`Accent`), serta efek **glass** terbatas hanya pada navbar.

> **Keputusan terbaru yang berlaku (berbeda dari file mockup FigCraft):**
> - **Poin 4 (Bahasa & Role):** Semua teks UI kini **100% Bahasa Inggris** dengan role **`"Mechatronics & AI Student"`** *(berbeda dari mockup Hero mobile v2 di FigCraft yang masih tertulis `"Mahasiswa Mechatronics & Artificial Intelligence"`).*
> - **Poin 5 (Ukuran Teks):** `Body small` dinaikkan ke **`14 px`** dan `Caption` ke **`12 px`** *(berbeda dari text style di FigCraft yang masih `13 px` dan `10 px`).*
> - **Heading font:** Tetap **`League Spartan`** — abaikan sebutan `Space Grotesk` pada teks guidelines lama di FigCraft.
> - **`DESIGN.md` ini berlaku sebagai acuan implementasi.**

---

## 2. Token Warna (Light & Dark)

### 2.1 Semantic Theme Tokens (`Collection: Theme`)

| Token | Light | Dark | Alias / Sumber |
|---|---|---|---|
| `Background` | `#FFFFFF` | `#0E1211` | — |
| `Surface` | `#F4F5F7` | `#161B1A` | Light: `Neutral/50` |
| `Surface raised` | `#FFFFFF` | `#1F2524` | — |
| `Text` | `#25292F` | `#E7EEEA` | Light: `Neutral/900` |
| `Text muted` | `#626A74` | `#A8B4AE` | Light: `Neutral/600` |
| `Border` | `#D0D5DB` | `#2A3331` | Light: `Neutral/200` |
| `Border strong` | `#8A939C` | `#647470` | — |
| `Primary` | `#0F6E6A` | `#4FB8B0` | Light: `Primary/600`, Dark: `Primary/400` |
| `Primary hover` | `#165E5B` | `#8DC7C3` | Light: `Primary/700`, Dark: `Primary/300` |
| `On primary` | `#FFFFFF` | `#0E1211` | — |
| `Primary subtle` | `#EDF8F7` | `#00302E` | Light: `Primary/50`, Dark: `Primary/900` |
| `On primary subtle` | `#165E5B` | `#E7EEEA` | Light: `Primary/700` |
| `Accent` | `#A84C1C` | `#E89A71` | Light: `Accent/600`, Dark: `Accent/400` |
| `Accent hover` | `#843911` | `#F1A684` | Light: `Accent/700`, Dark: `Accent/300` |
| `On accent` | `#FFFFFF` | `#0E1211` | — |
| `Accent subtle` | `#FFF2ED` | `#471800` | Light: `Accent/50`, Dark: `Accent/900` |
| `On accent subtle` | `#652807` | `#E7EEEA` | Light: `Accent/800` |
| `Focus` | `#40938E` | `#4FB8B0` | Light: `Primary/500`, Dark: `Primary/400` |
| `Success` | `#1F7A4D` | `#5CC08B` | — |
| `Warning` | `#A15C12` | `#F0B06E` | — |
| `Danger` | `#B42318` | `#F87A6E` | — |
| `Info` | `#1D5F8A` | `#7AB0F0` | — |
| `Glass` | `#FFFFFF` (`88%`) | `#161B1A` (`88%`) | Alpha `88%` (`0xE0`) |
| `Glass fallback` | `#FFFFFF` | `#161B1A` | Solid opaque |

### 2.2 Warna Brand Logo (Marquee & Social Icons)

- **Marquee default:** `Text muted` (`#626A74` Light / `#A8B4AE` Dark)
- **Marquee hover (warna asli):**
  - `HTML`: `#E34F26`
  - `CSS`: `#1572B6` (Light) / `#3B93D6` (Dark)
  - `JavaScript`: `#D4B400` (Light) / `#F7DF1E` (Dark)
  - `React`: `#61DAFB`
  - `Vue.js`: `#4FC08D`
  - `Python`: `#3776AB` (Light) / `#4B8BBE` (Dark)
  - `Go`: `#00ADD8`
  - `Next.js`: `#111111` (Light) / `#FFFFFF` (Dark)
  - `Docker`: `#2496ED`
  - `GitHub`: `#181717` (Light) / `#FFFFFF` (Dark)
  - `PostgreSQL`: `#4169E1`
  - `Supabase`: `#3FCF8E`
  - `TinyML` (Lucide `brain`): `#0F6E6A` (Light) / `#4FB8B0` (Dark)
- **Hero social icons (`pluginData`):**
  - Default: `Text muted` (`#626A74` Light / `#A8B4AE` Dark)
  - Hover `GitHub`: `#181717` (Light) / `#FFFFFF` (Dark)
  - Hover `LinkedIn`: `#0A66C2` (Light & Dark)
  - Hover `Gmail`: `#EA4335` (Light & Dark)

---

## 3. Tipografi (Sesuai Text Style di File)

| Style | Font Family | Style / Weight | Size | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| `Display` (`S:1`) | `League Spartan` | `Bold` | `49 px` | `56 px` | `0%` |
| `Heading 1` (`S:2`) | `League Spartan` | `Bold` | `39 px` | `46 px` | `0%` |
| `Heading 2` (`S:3`) | `League Spartan` | `Bold` | `31 px` | `38 px` | `0%` |
| `Heading 3` (`S:4`) | `League Spartan` | `SemiBold` | `25 px` | `30 px` | `0%` |
| `Body large` (`S:5`) | `IBM Plex Sans` | `Regular` | `20 px` | `30 px` | `0%` |
| `Body` (`S:6`) | `IBM Plex Sans` | `Regular` | `16 px` | `24 px` | `0%` |
| `Body small` (`S:7`) | `IBM Plex Sans` | `Regular` | `14 px` | `20 px` | `0%` |
| `Caption` (`S:8`) | `IBM Plex Sans` | `Regular` | `12 px` | `16 px` | `0%` |
| `Label` (`S:9`) | `IBM Plex Sans` | `Regular` | `13 px` | `20 px` | `0%` |
| `Code` (`S:10`) | `IBM Plex Mono` | `Regular` | `13 px` | `20 px` | `0%` |

- **Catatan heading:** Seluruh heading memakai **`League Spartan`** (abaikan sebutan `Space Grotesk` di guidelines lama FigCraft).
- **Catatan skala kecil:** `Body small` (`14 px`) dan `Caption` (`12 px`) ditetapkan ulang di `DESIGN.md` dan **berbeda** dari nilai text style FigCraft (`13 px` / `10 px`).
- **Penggunaan khusus di Hero Mobile v2:**
  - Nama: `League Spartan Bold`, `24 px / 28 px` (override lokal, tanpa membuat style baru).
  - Kata aksen headline (`"intelligent"`): warna `Accent` (`#A84C1C` Light / `#E89A71` Dark).
  - Nama teknologi di deskripsi (`Python`, `Go`, `Next.js`, `Supabase`, `TinyML`): `SemiBold` dengan warna `Text`.

---

## 4. Spacing, Radius, Border, Shadow, dan Blur (`Collection: Sizes` & Effect Styles)

### 4.1 Spacing
`Space/8` (`8`), `Space/16` (`16`), `Space/24` (`24`), `Space/32` (`32`), `Space/40` (`40`), `Space/48` (`48`), `Space/64` (`64`), `Space/80` (`80`), `Space/96` (`96`), `Space/128` (`128`).

### 4.2 Radius & Border
- `Radius/S`: `4 px`
- `Radius/M`: `8 px`
- `Radius/L`: `12 px`
- `Radius/Full`: `9999 px` (navbar pill desktop, toggle, badge logo `32×32`, foto bulat hero mobile v2)
- `Border/Default`: `1 px`
- `Border/Focus`: `2 px`

### 4.3 Shadow (Effect Styles)
| Style | Offset (x, y) | Blur Radius | Spread | Color |
|---|---|---|---|---|
| `Shadow/S` (`S:11`) | `0, 1` | `2 px` | `0` | `#0E172A` (~`6%` alpha: `a=0.0588`) |
| `Shadow/M` (`S:12`) | `0, 4` | `10 px` | `-2` | `#0E172A` (~`8%` alpha: `a=0.0784`) |
| `Shadow/L` (`S:13`) | `0, 12` | `28 px` | `-6` | `#0E172A` (~`11%` alpha: `a=0.1098`) |

### 4.4 Blur & Fade
- `Blur/Glass`: `16 px` (`backgroundBlur`) — **hanya di navbar (`Desktop`, `Mobile`)**.
- `Blur/None`: `0 px` — fallback tanpa blur.
- `Marquee/Fade`: `32 px` — gradient kiri & kanan mengikuti warna background tema (`#FFFFFF` Light / `#161B1A` Dark).

---

## 5. Komponen dan State (`00 · Design System` — 43 Main `COMPONENT`)

| Komponen | Varian State | Ukuran / Detail Utama |
|---|---|---|
| `Button/Primary` | `Default`, `Hover`, `Focus`, `Active`, `Disabled` | Fill `Primary`, teks `On primary` (`#FFFFFF` Light / `#0E1211` Dark), radius `8` |
| `Button/Secondary` | `Default`, `Hover`, `Focus`, `Active`, `Disabled` | Fill `Surface raised`, border `Border strong`/`Border`, radius `8` |
| `Button/Ghost` | `Default`, `Hover`, `Focus`, `Active`, `Disabled` | Fill transparan di Dark, teks `Primary`/`On primary subtle` |
| `Input` | `Default`, `Hover`, `Focus`, `Active`, `Error` | Tinggi `48 px`, lebar `280 px` (fill di form), radius `8` |
| `Badge` | `Default` (`AI`), `Hover` (`TinyML`), `Focus` (`Python`), `Active` (`Go`) | **Logo-only `32×32`**, ikon `20 px` (`sparkles`, `brain`, Simple Icons SVG), `tooltip`/`ariaLabel` di `pluginData` |
| `Icon button` | `Default`, `Hover`, `Focus`, `Active` | **`44×44`**, ikon Lucide `22×22` dalam frame `24×24` (`x:1, y:1`) |
| `Theme toggle` | `Light`, `Dark`, `Focus` | `56×32` dalam wrapper sentuh `56×44`, ikon **matahari** (Light) / **bulan** (Dark) |
| `Nav link` | `Default`, `Active` | Tinggi `40`, padding horizontal `16`, radius `8` |
| `Navbar` | `Desktop`, `Mobile`, `Menu open` | Desktop `668×64` (`pad [8,16,8,16]`, `gap 32`, `Menu` `gap 8`); Mobile `358×64` (`pad [8,12,8,12]`, `VenDev` kiri, toggle+hamburger kanan `gap 8`); `Menu open` solid `#FFFFFF` / `#161B1A` |
| `Marquee` | `Default`, `Hover` | 2 baris berlawanan arah (baris 1 ke kiri: `HTML`, `CSS`, `JavaScript`, `React`, `Vue`, `Python`; baris 2 ke kanan: `Go`, `Next.js`, `Docker`, `GitHub`, `PostgreSQL`, `Supabase`, `TinyML`), ikon `28×28` dalam slot `32×32`, jarak antar-baris `16`, fade `32` di ujung tiap baris, `overflow: hidden`; tiap baris diulang sampai lebar penuh |
| `Portrait` | `Rest`, `Hover`, `Tap`, `Focus` | Default `224×280`, di Hero desktop `320×400`, di Hero mobile v2 bulat **`116×116`** (`radius 9999`) |
| `Project item` | `Default`, `Hover`, `Focus` | Tanpa kotak kartu luar. Gambar 16:10 radius `16` + border `1 px` (screenshot `cover` dari atas, poster `contain` dengan latar `Surface`), judul + link `Live ↗` (hanya jika ada URL), deskripsi ringkas maks 3 baris, deretan logo stack Simple Icons `24 px` (tanpa teks, gap `12`) |

---

## 6. Layout Tiap Section (`01 · Mockup`)

> Container bersama `.section-container` (`max-width 1440`, `margin auto`, padding horizontal `120` / `48` / `16`) dipakai About, Skills, Projects. Jarak antar section `96 px` desktop, `56 px` mobile.

### Desktop (`1440 px`, Light & Dark)
1. **Navbar floating:** `absolute`, `x: 386, y: 24`, tinggi `64 px`, logo `VenDev`, menu `About / Skills / Projects / Experience / Contact`, toggle kapsul (matahari Light / bulan Dark).
2. **Hero (`01 · Hero`):** Horizontal (`gap 64`, padding `[144,120,96,120]`). Kiri: kicker, nama (`Display`), headline (`Heading 2`), intro, 2 tombol (`View Resume` → PDF CV di tab baru, `Contact Me` → `#contact`), baris ikon sosial `GitHub`, `LinkedIn`, `Gmail` (`44×44`, `gap 12`). Kanan: `Portrait` (`320×400`).
3. **About (`02 · About`):** Borderless dengan garis tipis atas & bawah (`strokeSides [1,0,1,0]`, padding `[80,120,80,120]`, `gap 36`). Header row (`About` kiri, `View Experience →` kanan) → 1 paragraf bio (`width 820`) → baris **4 metrik** (`gap 24`, tanpa border/card).
4. **Skills (`03 · Skills`):** Vertikal (`padding [88,120,88,120]`), header + `Marquee` 2 baris berlawanan arah, lebar penuh area konten.
5. **Projects (`04 · Projects`):** Grid **2 kolom** desktop (`gap 32`), tanpa geser horizontal. Tiap proyek: gambar 16:10 radius `16` + border `1 px` (screenshot `cover` dari atas, poster `contain` dengan latar `Surface`), judul + `Live ↗` (hanya jika ada URL), deskripsi ringkas maks 3 baris, deretan logo stack `24 px` gap `12` (tanpa teks). Tampil 2 proyek awal + tombol `View 3 More Projects` / `Show Less` (`aria-expanded`). Data final dari `CONTENT.md` (5 proyek).
6. **Experience (`05 · Experience`):** 2 kolom (`gap 48`): `Experience` dan `Certifications`.
7. **Contact & Footer (`06 · Contact & Footer`):** Desktop grid 2 kolom (`gap 64`): kiri: `VenDev` + deskripsi 2 baris + ikon GitHub/LinkedIn/Gmail; kanan: tombol bulat back-to-top + link navigasi (Home, About, Skills, Projects, Experience, Contact). Atas: "Let's work together" rata tengah. Bawah: divider + copyright `© 2026 Roven Angger Djuha Al Haq. All rights reserved`. Mobile: satu kolom vertikal, rata tengah. Tidak ada formular Contact/Formspree.

### Mobile (`390 px`, Light & Dark)
1. **Navbar floating:** `absolute`, `x: 16, y: 24`, lebar `358 px` (margin `16`), tinggi `64 px`. Logo `VenDev` di kiri; toggle + hamburger di kanan (`gap 8`, area sentuh min `44×44`).
2. **Hero v2 (`01 · Hero`):** Vertikal (`padding [112,20,48,20]`, `gap 24`):
   - **Baris profil (1 baris, `gap 16`):** Kiri: foto bulat `116×116` (`tap` untuk ganti foto). Kanan: nama (`League Spartan Bold 24/28`, boleh 2 baris), role **`"Mechatronics & AI Student"`** *(diperbarui dari `"Mahasiswa Mechatronics & Artificial Intelligence"` di mockup)*, ikon `GitHub`, `LinkedIn`, `Gmail` (`44×44`, `gap 12`).
   - **Headline besar (`Heading 1`):** `"Turning ideas into "` + **`"intelligent"`** (`Accent`) + `" software."`
   - **Deskripsi (maks 4 baris):** `Python`, `Go`, `Next.js`, `Supabase`, dan `TinyML` ditebalkan (`SemiBold`).
   - **Tombol utama:** `View Resume` (primary, PDF CV `public/CV - Roven Angger Djuha Al Haq.pdf` di tab baru) & `Contact Me` (secondary, `#contact`) — kedua tombol tampil, boleh wrap.
   - Tanpa kotak statistik dan tanpa tombol melayang.
3. **About (`02 · About`):** Padding `[56,16,56,16]`, garis atas & bawah, header row, paragraf bio, **grid metrik 2×2** (`gap 16`).
4. **Skills (`03 · Skills`):** Padding `[56,16,56,16]`, `Marquee` 2 baris berlawanan arah, auto-scroll loop `30s` (bukan scroll manual), `overflow: hidden`.
5. **Projects (`04 · Projects`):** Padding `[56,16,56,16]`, grid **1 kolom**, tanpa geser horizontal, gambar 16:10 radius `16` + border `1 px`, deskripsi maks 3 baris, logo stack `24 px`. Tampil 2 proyek awal + tombol `View 3 More Projects` / `Show Less`.
6. **Experience (`05 · Experience`):** Padding `[56,16,56,16]`, stack vertikal (`Experience` lalu `Certifications`).
7. **Contact & Footer (`06 · Contact & Footer`):** Padding `[56,16,40,16]`, stack vertikal: "Let's work together" rata tengah, `VenDev` + deskripsi 2 baris + ikon GitHub/LinkedIn/Gmail, tombol back-to-top + link navigasi, divider, copyright `© 2026 Roven Angger Djuha Al Haq. All rights reserved`. Tidak ada formular Contact/Formspree.

---

## 7. Motion & Interaksi

- **Toggle tema:** knob geser `200ms ease-out`.
- **Reveal tema (View Transitions API):** menggunakan **View Transitions API** — lingkaran menyebar dari posisi toggle, durasi **`600ms ease-in-out`**, tepi **feathered `40px`**.
- **Foto profil:** ganti foto saat `hover` (desktop) / `tap` (mobile) dengan **crossfade `250ms ease-out`**.
- **Marquee (desktop & mobile):** **auto-scroll loop `30s`**, 2 baris berlawanan arah, kecepatan sama, **pause baris itu saja saat `hover` / `tap` / `focus`**, ujung fade `32 px`.

---

## 8. Fallback

- **`prefers-reduced-motion`:** tanpa animasi reveal lingkaran (ganti tema langsung), marquee diam dan semua logo tampil (tanpa duplikat), foto profil tetap dapat diganti.
- **Browser tanpa dukungan View Transitions API:** pergantian warna tema langsung terjadi tanpa animasi reveal.
- **Tanpa `backdrop-filter`:** gunakan `Glass fallback` solid opaque (`#FFFFFF` Light / `#161B1A` Dark) dan `Blur/None` (`0 px`).
- **Menu mobile terbuka:** selalu memakai background solid (`#FFFFFF` Light / `#161B1A` Dark), bukan glass transparan.

---

## 9. Aksesibilitas

- **Kontras warna (WCAG AA):**
  - `On primary` di Dark: `#0E1211` di atas `#4FB8B0` (`7.92:1`) dan `#8DC7C3` (`9.96:1`).
  - `On accent` di Dark: `#0E1211` di atas `#E89A71` (`8.35:1`).
  - `Text` di Background: Light (`#25292F` / `#FFFFFF`), Dark (`#E7EEEA` / `#0E1211` — `16.00:1`).
  - `Info` dark: `#7AB0F0` di `#0E1211` (`8.35:1`).
- **Focus ring:** `2 px` warna `Focus` (`#40938E` Light / `#4FB8B0` Dark), selalu terlihat pada navigasi keyboard (`:focus-visible`).
- **Area sentuh minimum:** `44×44 px` untuk semua tombol ikon, toggle wrapper, hamburger/close, logo navbar, dan ikon sosial Hero.
- **Label aksesibilitas / tooltip:** setiap badge logo-only `32×32` dan ikon sosial Hero menyimpan `ariaLabel` & `tooltip` di `pluginData` / `description`.
- **Skip link:** sediakan link **"Skip to content"** di awal DOM (tampil saat fokus keyboard) yang langsung mengarah ke `#main`.
- **Navigasi keyboard:** semua link, tombol, toggle tema, hamburger/close menu mobile (termasuk `Escape` untuk menutup), ikon sosial, dan kartu proyek harus dapat dijangkau & dioperasikan dengan `Tab` / `Shift+Tab` / `Enter` / `Space`.

---

## 10. Daftar Larangan

1. **Jangan** pakai efek glass / `backdrop-filter` di luar navbar.
2. **Jangan** pakai background transparan untuk menu mobile terbuka (wajib solid `#FFFFFF` / `#161B1A`).
3. **Jangan** pakai emoji pada UI maupun copy.
4. **Jangan** pakai kotak placeholder kosong untuk ikon; pakai Lucide outline (`1.5 px`) untuk ikon UI dan SVG resmi Simple Icons untuk logo teknologi/sosial.
5. **Jangan** pakai teks putih di atas `Primary` / `Accent` pada mode Dark (wajib `#0E1211`).
6. **Jangan** menambah kotak statistik atau tombol melayang tambahan di Hero mobile.
7. **Jangan** memakai geser horizontal untuk Projects (wajib grid 2 kolom desktop / 1 kolom mobile) dan **jangan** membungkus tiap proyek dengan kotak kartu tambahan di luar gambar.
8. **Jangan** mengarang pencapaian, angka, IPK, pengalaman, atau sertifikasi — gunakan `[PLACEHOLDER]`.

---

## 11. Daftar `[PLACEHOLDER]` yang Masih Kosong

Berikut seluruh bagian yang masih berisi `[PLACEHOLDER]` di `01 · Mockup` dan perlu diisi dengan data asli sebelum produksi:

- **Identitas / Hero:**
  - `VENDEV · [PLACEHOLDER]` (kicker desktop)
  - `[PLACEHOLDER: Full Name]`
  - `[PLACEHOLDER: brief 1–2 sentence summary of your project focus.]` / `[PLACEHOLDER]` (deskripsi Hero)
  - `[PLACEHOLDER: Profile photo]` (Foto A & Foto B)
   - **CV Link:** `public/CV - Roven Angger Djuha Al Haq.pdf` (tombol `View Resume` di Hero)
- **Tautan Sosial:**
  - GitHub: **`https://github.com/venever1`** *(sudah terisi di Hero)* — di section Contact masih `GitHub: [PLACEHOLDER]`
  - LinkedIn: `[PLACEHOLDER]`
  - Gmail: `mailto:[PLACEHOLDER]`
- **About & Metrik (4 item):**
  - Paragraf bio tambahan (`[PLACEHOLDER: Short 2–3 sentence summary...]`)
  - Metrik 1: `[PLACEHOLDER]` — `GPA · Mechatronics Engineering`
  - Metrik 2: `[PLACEHOLDER]` — `AI & Software Projects`
  - Metrik 3: `[PLACEHOLDER]` — `Certifications`
  - Metrik 4: `[PLACEHOLDER]` — `Languages`
- **Projects (5 proyek, data final di `CONTENT.md`):**
  - Auto 2000 Cikampek, GrainSense, Smart Chair, JEJAKBACA, SUNEDU
  - Tautan `Live` / repo belum diisi (link disembunyikan bila URL kosong)
- **Experience & Certifications:**
  - Experience item 1 & 2: `[PLACEHOLDER: Role / Organization / Lab]`, `[PLACEHOLDER: Role / Campus Project]`, periode/tahun, deskripsi
  - Certification item 1 & 2: `[PLACEHOLDER: Certification Name]`, penerbit & tahun, ID kredensial / tautan verifikasi
- **Contact & Footer:**
  - **Formspree endpoint:** `[PLACEHOLDER: https://formspree.io/f/...]` (wajib mendukung state `loading`, `success`, dan `error`)
  - Kalimat ajakan (`[PLACEHOLDER: Brief invitation...]`)
  - Email (`[PLACEHOLDER: email@domain.com]`)
  - Tautan GitHub & LinkedIn di Contact
  - Placeholder input form (`Your Name`, `email@domain.com`, `Write your message...`)
  - Copyright footer (`[PLACEHOLDER: Year · Full Name]`)
- **Catatan kecil untuk implementasi kode:**
  - Pada tampilan Mobile `About` 2×2 di mockup, teks `[PLACEHOLDER]` (gaya `Heading 3` `25 px`) sedikit turun baris pada tanda `]` — saat nilai asli diisi (angka singkat seperti GPA/jumlah), hal ini akan teratasi otomatis.

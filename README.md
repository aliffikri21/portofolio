# Portofolio Pribadi — Alif Fikri

Website portofolio pribadi **Alif Fikri** (Multimedia / Web Developer) yang dibangun menggunakan **Astro**, **TypeScript**, dan **Tailwind CSS** dengan arah visual **Playful Minimalist Editorial**.

---

## Fitur Utama

- **Tema Dark & Light Mode**: Tema utama *warm near-black* (`#12110F`) dengan dukungan *Light Mode* (`#F5F5F3`), tersimpan di `localStorage`, mengikuti `prefers-color-scheme`, dan bebas *flash of wrong theme*.
- **Hero Editorial & Bento Arc**:
  - Animasi masuk per kata dan per elemen saat halaman dimuat.
  - Tab peran otomatis berganti kategori (`Web Developer`, `Multimedia`, `Graphic Designer`, `UI/UX Designer`) dengan transisi lebar halus.
  - Dua *sticker pill* interaktif pada headline (`antarmuka web` dan `multimedia`) yang dapat diklik untuk mengganti teks serta warna aksen.
  - Empat kartu Bento dalam susunan melengkung (*arc*) pada desktop dan grid responsif pada tablet/seluler.
- **Karya Pilihan (Proyek Web)**:
  - Tata letak editorial 2 kolom dengan bingkai pratinjau browser, *tech stack*, status (`Live` / `WIP`), dan modal *lightbox* untuk melihat pratinjau layar penuh.
  - Menampilkan **RUANGTEMU**, **Himpunan Teknologi Rekayasa Multimedia**, dan **Undangan Digital**.
- **Galeri Karya Desain Grafis**:
  - Kontainer geser horizontal (*horizontal scroll*) dengan tombol navigasi kiri/kanan, filter kategori (`Poster`, `Apparel`, `Branding`, `UI/UX`, `Lainnya`), serta rasio gambar seragam `4:5` dalam format **WebP**.
- **Tentang, Keahlian & Pengalaman**:
  - Biografi ringkas, informasi pendidikan (**D4 Teknologi Rekayasa Multimedia — Politeknik Dewantara**), kelompok **Tools & Technologies**, serta lini masa pengalaman kerja dan organisasi.
- **Navigasi Responsif & Scroll Halus**:
  - Navbar desktop di atas dan *floating bottom dock* ala macOS di tampilan seluler lengkap dengan indikator titik aktif yang bergeser mengikuti posisi gulir.
  - *Damped smooth wheel scrolling* dan *eased anchor scrolling* yang menghormati `prefers-reduced-motion`.
- **Kontak**:
  - Tautan email (`mailto:`) dengan tombol salin email serta tautan WhatsApp, Instagram, Behance, dan LinkedIn.

---

## Teknologi yang Digunakan

- **[Astro](https://astro.build/)** — Framework utama & *Static Site Generation*
- **[TypeScript](https://www.typescriptlang.org/)** — Pengetikan data dan komponen
- **[Tailwind CSS v4](https://tailwindcss.com/)** (`@tailwindcss/vite`) — Styling berbasis utility & CSS tokens
- **[Lucide](https://lucide.dev/)** — Referensi ikon SVG

---

## Struktur Proyek

```text
porto-alip/
├── public/
│   ├── favicon.png                 # Ikon tab browser (crop lingkaran 1:1)
│   ├── favicon.svg
│   └── images/
│       ├── alip-profile.webp       # Foto profil
│       ├── designs/                # Aset gambar karya desain grafis (.webp)
│       └── projects/               # Screenshot proyek website (.webp)
├── src/
│   ├── components/
│   │   ├── About.astro             # Biografi, Tools & Technologies, Pengalaman
│   │   ├── Contact.astro           # Bagian kontak & tombol salin email
│   │   ├── DesignGallery.astro     # Galeri horizontal & filter karya desain
│   │   ├── Footer.astro            # Footer dengan tahun dinamis
│   │   ├── Header.astro            # Navbar desktop & floating dock seluler
│   │   ├── Hero.astro              # Headline interaktif & Bento Arc
│   │   ├── ProjectCard.astro       # Kartu proyek web dengan frame browser
│   │   ├── ProjectShowcase.astro   # Section Karya Pilihan & modal lightbox
│   │   ├── SectionHeading.astro    # Komponen judul section editorial
│   │   └── ThemeToggle.astro       # Tombol pengubah tema Dark / Light
│   ├── data/
│   │   ├── designs.ts              # Data karya desain grafis
│   │   ├── profile.ts              # Data identitas, skill, pengalaman, kontak, SEO
│   │   └── projects.ts             # Data proyek website
│   ├── layouts/
│   │   └── BaseLayout.astro        # Layout dasar, metadata SEO, & skrip global
│   ├── pages/
│   │   └── index.astro             # Halaman utama portofolio
│   └── styles/
│       └── global.css              # Design tokens, dot-grid background, & animasi
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Perintah Lokal

Pastikan **Node.js** dan **npm** sudah terpasang, lalu jalankan:

```powershell
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan lokal
npm run dev

# 3. Periksa tipe TypeScript & diagnostik Astro
npm run check

# 4. Build output statis ke folder dist/
npm run build

# 5. Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Pembaruan Konten

- **Profil, Pengalaman, Kontak & SEO**: Edit di [`src/data/profile.ts`](src/data/profile.ts).
- **Proyek Website**: Edit di [`src/data/projects.ts`](src/data/projects.ts) dan simpan gambar ke `public/images/projects/`.
- **Karya Desain Grafis**: Edit di [`src/data/designs.ts`](src/data/designs.ts) dan simpan gambar ke `public/images/designs/`.

---

## Deployment (Cloudflare Pages)

Proyek ini dikonfigurasi untuk deploy langsung ke **Cloudflare Pages** (`porto-alip`) menggunakan Wrangler CLI tanpa koneksi GitHub:

```powershell
npm run deploy
```

Perintah di atas akan menjalankan `astro build` lalu mengunggah folder `dist/` melalui `npx wrangler pages deploy dist --project-name=porto-alip`.

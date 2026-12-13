# AllKos Landing & Legal Site

Situs resmi dan halaman legal untuk **AllKos (All for Anak Kos)**, aplikasi pengelola kehidupan harian lokal-first untuk mahasiswa dan pekerja awal karier yang tinggal di kos.

Dibangun dengan **Astro (static output)**, **TypeScript (strict)**, dan **Tailwind CSS**, mengikuti bahasa desain **Ethereal UI (`claude blu 2`)** dari aplikasi mobile AllKos.

## Fitur & Halaman

- `/` (`index.astro`): Halaman utama berisi hero dengan pratinjau layar Light/Dark, enam modul inti (`Duit`, `Karier`, `Celengan & Trip`, `Kamar & Agenda`, `Makan & Habit`, `Brankas & Aset`), ringkasan arsitektur Local-First & Rust Core, callout komunitas, FAQ, CTA rilis, dan schema `SoftwareApplication` JSON-LD.
- `/about` (`about.astro`): Cerita pengembangan independen, prinsip produk, dan tumpukan teknologi (Rust Core, SQLite WAL, Jetpack Compose, SwiftUI).
- `/community` (`community.astro`): Saluran diskusi, pelaporan bug, peta jalan terbuka, dan catatan rilis.
- `/privacy` (`privacy.astro`): Kebijakan Privasi sesuai standar Google Play Data Safety dan Google OAuth `drive.appdata` (`appDataFolder` / Limited Use Policy).
- `/terms` (`terms.astro`): Syarat dan Ketentuan penggunaan aplikasi dan situs.

## Struktur Folder

```text
public/
  allkos-icon-512.png
  favicon.svg
  og-cover.png
  robots.txt
  screenshots/
    today-light.png
    today-dark.png
src/
  components/   # Komponen UI reusable (Navbar, Footer, PhoneMockup, FeatureBento, ThemeToggle, AmbientAura)
  data/         # Konten terstruktur (navigation.ts, modules.ts, faq.ts, community.ts)
  domain/       # Model TypeScript (FeatureModule, FaqItem, ChangelogEntry, SiteMeta, dll.)
  layouts/      # BaseLayout.astro (SEO, OpenGraph, JSON-LD, script tema anti-FOUC)
  pages/        # Halaman statis Astro
  styles/       # global.css (token warna Ethereal UI Light/Dark, tipografi Plus Jakarta Sans)
```

## Menjalankan Secara Lokal

Prasyarat: Node.js 20+ dan npm.

```bash
npm install
npm run dev
```

Perintah lain yang tersedia:

```bash
npm run check    # Menjalankan astro check (validasi TypeScript & Astro)
npm run build    # Menjalankan astro check && astro build ke folder dist/
npm run preview  # Mempratinjau hasil build statis dari dist/
```

## Penggantian Aset Screenshot

Ganti dua file placeholder berikut dengan tangkapan layar asli aplikasi AllKos (rasio 9:19.5, direkomendasikan `780x1688` px):

- `public/screenshots/today-light.png`
- `public/screenshots/today-dark.png`

Komponen `PhoneMockup.astro` otomatis menampilkan versi terang atau gelap sesuai tema aktif tanpa JavaScript tambahan.

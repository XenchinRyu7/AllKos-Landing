"use client";

import SummitTeamsTemplate, {
  type SttLogo,
  type SttScreenshot,
  type SttStep,
} from "./SummitTeamsTemplate";
import { SITE_INFO } from "@data/navigation";

const U = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const ALLKOS_PILLARS: SttLogo[] = [
  { name: "Jatah Jajan Harian", glyph: "ring", style: "bold" },
  { name: "Tagihan Kos", glyph: "bolt", style: "light" },
  { name: "Patungan Makan", glyph: "wave", style: "bold" },
  { name: "Pipeline Lamaran", glyph: "burst", style: "caps" },
  { name: "Celengan Target", glyph: "drop", style: "light" },
  { name: "Brankas Pribadi", glyph: "s", style: "bold" },
];

const ALLKOS_STEPS: SttStep[] = [
  {
    title: "Masukkin gajian & tagihan tetap",
    text: "Catat uang bulanan serta biaya rutin seperti sewa kos, listrik, dan Wi-Fi sekali saja di awal siklus.",
    card: "invite",
  },
  {
    title: "Pantau jatah jajan harian otomatis",
    text: "AllKos langsung hitung batas aman jajan per hari dari sisa uang bulan ini tanpa perlu hitung manual di kalkulator.",
    card: "metrics",
  },
  {
    title: "Kelola lamaran & jadwal interview",
    text: "Geser progres lamaran kerja atau magang dari Saved sampai Offer, lengkap dengan pengingat tanggal interview.",
    card: "roles",
  },
  {
    title: "Simpan semua urusan kos dengan aman",
    text: "Atur celengan target, stok kamar, habit harian, dan dokumen penting di brankas yang terkunci kunci layar HP.",
    card: "access",
  },
];

const ALLKOS_SCREENSHOTS: SttScreenshot[] = [
  {
    id: "today",
    label: "Today",
    title: "Satu layar untuk tahu aman jajan berapa hari ini",
    summary:
      "Buka aplikasi di pagi hari dan langsung lihat sisa uang bulan ini, batas harian otomatis, ringkasan tagihan, serta tren pengeluaran 7 hari terakhir.",
    bullets: [
      "Perhitungan jatah harian otomatis dari sisa siklus gajian",
      "Breakdown proporsi Keluar, Tagihan tetap, dan Sisa bulanan",
      "Grafik tren 7 hari dengan garis batas pengeluaran harian",
    ],
    src: "/screenshots/home-dark.webp",
    alt: "Layar Today AllKos menampilkan sisa uang bulanan, jatah jajan harian, dan grafik tren 7 hari",
  },
  {
    id: "duit",
    label: "Duit",
    title: "Mutasi per tanggal ala bank, tagihan tetap, & patungan",
    summary:
      "Filter riwayat transaksi berdasarkan rentang tanggal (Hari Ini, 7 Hari, Bulan Ini, atau Pilih Tanggal), cari catatan, catat cepat dengan preset 1-tap, sampai hitung split bill.",
    bullets: [
      "Filter rentang tanggal mutasi, pencarian cepat, grup per tanggal, dan ringkasan keluar/masuk",
      "Preset nominal 1-tap (10rb–100rb) saat catat transaksi biar makin cepat",
      "Checklist tagihan tetap bulanan dan kalkulator patungan siap kirim ke WhatsApp",
    ],
    src: "/screenshots/duit-dark.webp",
    alt: "Layar Duit AllKos menampilkan laporan bulanan, pengeluaran terbesar, dan daftar mutasi",
  },
  {
    id: "karier",
    label: "Karier",
    title: "Pipeline lamaran kerja dan log jam magang",
    summary:
      "Lacak setiap lamaran dari Saved, Applied, Tes, Interview, sampai Offer tanpa berantakan di spreadsheet.",
    bullets: [
      "Pipeline interaktif yang bisa digeser manual sesuai tahap rekrutmen",
      "Jadwal interview dengan pengingat notifikasi dan catatan posisi",
      "Tab khusus log kerja atau magang beserta catatan lembur",
    ],
    src: "/screenshots/career-dark.webp",
    alt: "Layar Karier AllKos menampilkan pipeline lamaran kerja dan filter status",
  },
  {
    id: "kos",
    label: "Ruang Kos",
    title: "Celengan, stok kamar, makan & habit, sampai brankas",
    summary:
      "Empat kebutuhan harian anak kos dikelompokkan rapi supaya urusan kamar, tabungan barang impian, dan dokumen penting tidak tercecer.",
    bullets: [
      "Celengan & Trip untuk menabung target barang atau liburan secara bertahap",
      "Kamar & Agenda untuk stok habis pakai dan jadwal pengingat garansi/servis",
      "Brankas & Aset untuk info penting yang dilindungi kunci layar HP",
    ],
    src: "/screenshots/kos-dark.webp",
    alt: "Layar Ruang Kos AllKos menampilkan empat modul harian anak kos",
  },
];

export default function AllKosSummitLanding() {
  return (
    <SummitTeamsTemplate
      accent="#6ba8ff"
      brand={{
        name: "AllKos",
        tagline: "All for Anak Kos. Satu aplikasi lokal untuk duit, karier, dan urusan kos.",
      }}
      brandIconSrc="/images/allkos-icon.png"
      nav={[
        { label: "Beranda", to: "top" },
        { label: "Download", href: "/download" },
        { label: "Tentang", href: "/about" },
        { label: "Komunitas", href: "/community" },
        { label: "Privasi", href: "/privacy" },
      ]}
      login="Discord"
      loginHref={SITE_INFO.discordUrl}
      waitlistHref="/download"
      hero={{
        eyebrow: "Rilis v0.10.8",
        eyebrowTag: "Android & iOS",
        eyebrowFaces: [],
        title: ["Satu aplikasi untuk", "hidup anak kos."],
        text: "Kelola jatah jajan harian, mutasi per tanggal, tagihan kos, lamaran kerja, dan cadangan Google Drive pribadi dalam bahasa Indonesia & English.",
        cta: "Unduh Sekarang",
        photo: {
          src: U("1519681393784-d120267933ba", 2400),
          alt: "Pegunungan bersalju di bawah langit malam berbintang",
          focus: "50% 68%",
        },
      }}
      logos={ALLKOS_PILLARS}
      how={{
        label: "Cara Kerja",
        title: "Empat langkah biar hidup kos lebih tenang",
        text: "Tidak perlu akun rumit atau server berlangganan. Install, masukkan angka bulananmu, dan langsung pakai setiap hari.",
        cta: "Lihat layar aplikasi",
        photo: {
          src: U("1464822759023-fed622ff2c3b", 2200),
          alt: "Puncak gunung biru di bawah cahaya pagi",
          focus: "50% 50%",
        },
      }}
      steps={ALLKOS_STEPS}
      features={{
        label: "Fitur Utama",
        title: "Lihat langsung tampilan asli AllKos",
        text: "Empat ruang utama yang saling terhubung, dirancang bersih untuk dipakai cepat tiap hari di Android.",
        photo: {
          src: U("1500534314209-a25ddb2bd429", 2200),
          alt: "Lembah pegunungan berkabut biru",
          focus: "50% 55%",
        },
      }}
      screenshots={ALLKOS_SCREENSHOTS}
      hidePricing={true}
      hideTestimonials={true}
      cta={{
        title: "Unduh AllKos v0.10.8 sekarang",
        text: "Tersedia untuk Android (APK & Google Play) dan iPhone (IPA). Gratis, pribadi, dan bebas iklan.",
        primary: "Unduh Sekarang",
        secondary: "Masuk Discord AllKos",
        photo: {
          src: U("1506905925346-21bda4d32df4", 2200),
          alt: "Puncak gunung di atas lautan awan saat matahari terbit",
          focus: "50% 45%",
        },
        flags: false,
      }}
      onCta={(which) => {
        if (which === "primary") {
          window.location.href = "/download";
        } else {
          window.open(SITE_INFO.discordUrl, "_blank", "noopener,noreferrer");
        }
      }}
      footer={{
        text: "Satu aplikasi untuk mengatur keuangan harian, lamaran kerja, dan urusan kos kamu. Gratis, pribadi, dan bebas iklan.",
        columns: [
          {
            title: "AllKos",
            links: [
              { label: "Beranda", href: "/" },
              { label: "Download Android & iOS", href: "/download" },
              { label: "Tentang", href: "/about" },
              { label: "Komunitas", href: "/community" },
            ],
          },
          {
            title: "Legal & Kontak",
            links: [
              { label: "Kebijakan Privasi", href: "/privacy" },
              { label: "Syarat & Ketentuan", href: "/terms" },
              { label: "Discord AllKos", href: SITE_INFO.discordUrl },
              { label: SITE_INFO.contactEmail, href: `mailto:${SITE_INFO.contactEmail}` },
            ],
          },
        ],
        social: [],
        legal: "All for Anak Kos.",
        photo: {
          src: U("1519681393784-d120267933ba", 2200),
          alt: "Siluet pegunungan biru gelap di malam hari",
          focus: "50% 75%",
        },
      }}
    />
  );
}

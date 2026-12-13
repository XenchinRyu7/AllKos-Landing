import type { ChangelogEntry, CommunityChannel, RoadmapItem } from '@domain/index';
import { SITE_INFO } from './navigation';

export const COMMUNITY_CHANNELS: readonly CommunityChannel[] = [
  {
    id: 'github-discussions',
    name: 'GitHub Discussions',
    role: 'Forum utama fitur & tanya jawab',
    description:
      'Tempat mengusulkan perbaikan alur Duit, Karier, atau pengingat kamar, serta berdiskusi langsung dengan pengembang soal rilis terbaru.',
    href: SITE_INFO.discussionsUrl,
    ctaLabel: 'Buka GitHub Discussions',
    external: true,
  },
  {
    id: 'github-issues',
    name: 'Pelaporan Bug & Peta Jalan',
    role: 'Pelacakan kendala teknis terbuka',
    description:
      'Menemukan tampilan terpotong, perhitungan split bill janggal, atau kendala ekspor CSV? Laporkan langsung dengan detail perangkat agar cepat ditangani.',
    href: SITE_INFO.issuesUrl,
    ctaLabel: 'Kirim Laporan di GitHub',
    external: true,
  },
  {
    id: 'email-langsung',
    name: 'Email Pengembang',
    role: 'Kontak privat & pertanyaan privasi',
    description:
      'Untuk pertanyaan seputar privasi data, verifikasi Google OAuth, atau masukan pribadi yang tidak ingin ditulis di forum publik.',
    href: `mailto:${SITE_INFO.contactEmail}`,
    ctaLabel: `Kirim ke ${SITE_INFO.contactEmail}`,
    external: false,
  },
];

export const PUBLIC_ROADMAP: readonly RoadmapItem[] = [
  {
    id: 'rm-core',
    status: 'Selesai',
    title: 'Rust Core dengan SQLite WAL & AES-256-GCM',
    detail:
      'Skema database lokal untuk enam modul inti, migrasi versi otomatis, serta lapisan enkripsi cadangan.',
  },
  {
    id: 'rm-android',
    status: 'Sedang dikerjakan',
    title: 'Stabilisasi rilis Android (Jetpack Compose)',
    detail:
      'Penyempurnaan alur Patungan WhatsApp, widget ringkas batas harian, dan pengujian backup Google Drive appDataFolder.',
  },
  {
    id: 'rm-ios',
    status: 'Sedang dikerjakan',
    title: 'Antarmuka iOS (SwiftUI) & cadangan iCloud',
    detail:
      'Menyamakan seluruh layar modul dengan bahasa desain Ethereal UI di iOS serta dukungan Face ID untuk Brankas.',
  },
  {
    id: 'rm-export',
    status: 'Direncanakan',
    title: 'Impor kembali CSV & ringkasan tahunan kos',
    detail:
      'Memudahkan pengguna memigrasikan catatan lama dari spreadsheet ke AllKos dan melihat pola pengeluaran tahunan.',
  },
];

export const CHANGELOG_ENTRIES: readonly ChangelogEntry[] = [
  {
    version: 'v0.9.0-beta',
    date: 'Desember 2026',
    channel: 'Beta',
    title: 'Enam modul inti dan cadangan terenkripsi Google Drive',
    items: [
      'Menambahkan perhitungan safe-to-spend harian beserta tagihan tetap kos bulanan.',
      'Menambahkan Split Bill (Patungan) dengan format ringkasan siap kirim ke WhatsApp.',
      'Menambahkan pembaca Job Description offline dan template follow-up HR (ID/EN) di modul Karier.',
      'Menambahkan backup harian terenkripsi AES-256-GCM ke Google Drive appDataFolder.',
    ],
  },
  {
    version: 'v0.8.0-alpha',
    date: 'November 2026',
    channel: 'Pra-rilis',
    title: 'Brankas biometrik dan pengingat stok kamar',
    items: [
      'Mengunci modul Brankas & Aset dengan biometrik atau lockscreen bawaan perangkat.',
      'Menambahkan pengingat rutin token listrik, air galon, laundry, dan servis motor.',
      'Menyediakan ekspor CSV dan salinan database SQLite dalam satu ketukan.',
    ],
  },
];

import type { ChangelogEntry, CommunityChannel, RoadmapItem } from '@domain/index';
import { SITE_INFO } from './navigation';

export const COMMUNITY_CHANNELS: readonly CommunityChannel[] = [
  {
    id: 'github-discussions',
    name: 'GitHub Discussions',
    role: 'Diskusi fitur & masukan',
    description:
      'Tempat mengusulkan ide perbaikan fitur Duit, Karier, atau pengingat kamar bersama pengguna lain.',
    href: SITE_INFO.discussionsUrl,
    ctaLabel: 'Buka GitHub Discussions',
    external: true,
  },
  {
    id: 'github-issues',
    name: 'Laporan Bug',
    role: 'Pelaporan kendala aplikasi',
    description:
      'Menemukan tampilan terpotong atau kendala di perangkatmu? Kirim laporan singkat agar cepat diperbaiki.',
    href: SITE_INFO.issuesUrl,
    ctaLabel: 'Kirim Laporan',
    external: true,
  },
  {
    id: 'email-langsung',
    name: 'Email Pengembang',
    role: 'Kontak langsung',
    description:
      'Untuk pertanyaan privasi, bantuan data, atau masukan pribadi di luar forum publik.',
    href: `mailto:${SITE_INFO.contactEmail}`,
    ctaLabel: `Kirim ke ${SITE_INFO.contactEmail}`,
    external: false,
  },
];

export const PUBLIC_ROADMAP: readonly RoadmapItem[] = [
  {
    id: 'rm-core',
    status: 'Selesai',
    title: 'Fondasi lokal & cadangan terenkripsi',
    detail:
      'Enam fitur utama berjalan lokal di HP dengan opsi backup otomatis ke Google Drive pribadi.',
  },
  {
    id: 'rm-android',
    status: 'Sedang dikerjakan',
    title: 'Penyempurnaan rilis Android',
    detail:
      'Perapian alur Patungan WhatsApp, widget ringkas batas jajan, dan stabilitas rilis beta.',
  },
  {
    id: 'rm-ios',
    status: 'Sedang dikerjakan',
    title: 'Persiapan rilis iOS (TestFlight)',
    detail:
      'Menyamakan tampilan dan fitur AllKos untuk pengguna iPhone lengkap dengan kunci Face ID.',
  },
  {
    id: 'rm-export',
    status: 'Direncanakan',
    title: 'Impor CSV & ringkasan tahunan',
    detail:
      'Memudahkan pindahan catatan lama dari spreadsheet serta melihat rangkuman pengeluaran setahun.',
  },
];

export const CHANGELOG_ENTRIES: readonly ChangelogEntry[] = [
  {
    version: 'v0.9.0-beta',
    date: 'Desember 2026',
    channel: 'Beta',
    title: 'Enam fitur utama & backup Google Drive',
    items: [
      'Batas jajan harian otomatis beserta catatan tagihan kos bulanan.',
      'Patungan (Split Bill) dengan ringkasan teks siap kirim ke WhatsApp.',
      'Pembaca deskripsi pekerjaan offline dan template follow-up HR di fitur Karier.',
      'Opsi cadangan harian otomatis ke Google Drive pribadi.',
    ],
  },
  {
    version: 'v0.8.0-alpha',
    date: 'November 2026',
    channel: 'Pra-rilis',
    title: 'Brankas terkunci biometrik & pengingat kamar',
    items: [
      'Kunci sidik jari dan layar perangkat untuk fitur Brankas & Aset.',
      'Pengingat token listrik, air galon, laundry, dan jadwal servis motor.',
      'Ekspor data ke CSV dalam satu ketukan.',
    ],
  },
];

import type { ChangelogEntry, CommunityChannel, RoadmapItem } from '@domain/index';
import { SITE_INFO } from './navigation';

export const COMMUNITY_CHANNELS: readonly CommunityChannel[] = [
  {
    id: 'discord-allkos',
    name: 'Discord AllKos',
    role: 'Komunitas, beta tester & masukan',
    description:
      'Gabung bareng pengguna lain untuk coba versi beta, usul fitur baru, lapor bug, dan ngobrol santai soal hidup anak kos.',
    href: SITE_INFO.discordUrl,
    ctaLabel: 'Gabung Discord',
    external: true,
  },
  {
    id: 'email-langsung',
    name: 'Bantuan & Kontak',
    role: 'Kontak langsung',
    description:
      'Untuk pertanyaan privasi, kendala aplikasi, atau bantuan pemulihan cadangan data.',
    href: `mailto:${SITE_INFO.contactEmail}`,
    ctaLabel: `Email ke ${SITE_INFO.contactEmail}`,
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
    status: 'Selesai',
    title: 'Rilis Beta Android (Pengujian Tertutup Google Play)',
    detail:
      'Versi v0.10.7 aktif di Google Play Closed Testing dengan logo baru, mutasi rentang tanggal ala bank, switcher Indonesia/English, dan proteksi konflik Google Drive.',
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
    version: 'v0.10.7',
    date: 'Desember 2026',
    channel: 'Beta',
    title: 'Logo baru, mutasi per tanggal ala bank, & bahasa English',
    items: [
      'Identitas logo baru AllKos lengkap dengan animasi splash screen Android 12+.',
      'Filter rentang tanggal mutasi (Hari Ini, 7 Hari, Bulan Ini, & Pilih Tanggal), pencarian cepat, grup per tanggal, dan ringkasan keluar/masuk di tab Duit.',
      'Pilihan bahasa Indonesia & English langsung di Pengaturan tanpa perlu restart.',
      'Deteksi konflik cadangan Google Drive (pilihan Pulihkan vs Timpa saat pertama kali login di perangkat baru).',
      'Preset nominal 1-tap saat catat transaksi & peningkatan haptic feedback.',
    ],
  },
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

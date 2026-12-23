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
      'Versi v0.10.8 aktif di Google Play Closed Testing dengan Home Screen Widget, pengingat otomatis H-3/H-0, analitik kategori pengeluaran, dan input ketik cepat 0 MB.',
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
    version: 'v0.10.8',
    date: 'Desember 2026',
    channel: 'Beta',
    title: 'Home Screen Widget, pengingat otomatis H-3/H-0, analitik kategori, & ketik cepat',
    items: [
      'Home Screen Widget 4x2 untuk memantau Sisa Jatah Aman Hari Ini langsung dari layar utama lengkap dengan tombol + catat cepat.',
      'Notifikasi pengingat otomatis lokal (H-3 & H-0) untuk Tagihan Tetap, Rutinitas Kamar, dan Jadwal Interview dengan ikon notifikasi monokrom AllKos.',
      'Kartu Analitik Pengeluaran di tab Duit dengan grafik breakdown persentase per kategori dan perbandingan pengeluaran Bulan Ini vs Bulan Lalu.',
      'Mode Ketik Cepat natural (0 MB, 100% offline) untuk mencatat banyak transaksi sekaligus seperti "kopi 25rb, nasi padang 22rb, parkir 3rb".',
    ],
  },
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

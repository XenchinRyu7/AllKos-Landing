import type { AppScreen, BenefitCard, EngineeringPillar, FeatureModule } from '@domain/index';

export const APP_SCREENS: readonly AppScreen[] = [
  {
    id: 'home',
    label: 'Beranda',
    lightSrc: '/screenshots/home-light.webp',
    darkSrc: '/screenshots/home-dark.webp',
    alt: 'Tangkapan layar Beranda aplikasi AllKos',
  },
  {
    id: 'duit',
    label: 'Duit',
    lightSrc: '/screenshots/duit-light.webp',
    darkSrc: '/screenshots/duit-dark.webp',
    alt: 'Tangkapan layar fitur Duit aplikasi AllKos',
  },
  {
    id: 'karier',
    label: 'Karier',
    lightSrc: '/screenshots/career-light.webp',
    darkSrc: '/screenshots/career-dark.webp',
    alt: 'Tangkapan layar fitur Karier aplikasi AllKos',
  },
  {
    id: 'kos',
    label: 'Kos',
    lightSrc: '/screenshots/kos-light.webp',
    darkSrc: '/screenshots/kos-dark.webp',
    alt: 'Tangkapan layar fitur Kamar dan Kos aplikasi AllKos',
  },
];

export const FEATURE_MODULES: readonly FeatureModule[] = [
  {
    id: 'duit',
    title: 'Duit',
    summary: 'Hitung batas jajan harian, tagihan kos bulanan, laporan 6 bulan, dan patungan WhatsApp.',
    illustration: '/images/illustrations/illus_duit.webp',
    illustrationAlt: 'Ilustrasi fitur Duit AllKos',
  },
  {
    id: 'karier',
    title: 'Karier',
    summary: 'Pantau lamaran kerja, baca JD offline, dan simpan template follow-up HR.',
    illustration: '/images/illustrations/illus_karier.webp',
    illustrationAlt: 'Ilustrasi fitur Karier AllKos',
  },
  {
    id: 'celengan',
    title: 'Celengan & Trip',
    summary: 'Kumpulkan target tabungan gadget atau liburan tanpa mengganggu uang makan bulanan.',
    illustration: '/images/illustrations/illus_celengan.webp',
    illustrationAlt: 'Ilustrasi fitur Celengan dan Trip AllKos',
  },
  {
    id: 'kamar',
    title: 'Kamar & Agenda',
    summary: 'Pengingat token listrik, air galon, dan jadwal laundry sebelum stok benar-benar habis.',
    illustration: '/images/illustrations/illus_kamar.webp',
    illustrationAlt: 'Ilustrasi fitur Kamar dan Agenda AllKos',
  },
  {
    id: 'makan',
    title: 'Makan & Habit',
    summary: 'Bangun kebiasaan harian lewat streak sederhana dan simpan daftar warung hemat favorit.',
    illustration: '/images/illustrations/illus_makan.webp',
    illustrationAlt: 'Ilustrasi fitur Makan dan Habit AllKos',
  },
  {
    id: 'brankas',
    title: 'Brankas & Aset',
    summary: 'Simpan catatan penting terkunci biometrik lengkap dengan pengingat servis motor dan garansi.',
    illustration: '/images/illustrations/illus_brankas.webp',
    illustrationAlt: 'Ilustrasi fitur Brankas dan Aset AllKos',
  },
];

export const PRIVACY_BENEFITS: readonly BenefitCard[] = [
  {
    id: 'offline',
    title: 'Tetap jalan tanpa sinyal',
    summary: 'Catat pengeluaran di warung atau baca catatan wawancara di kereta tanpa menunggu loading.',
    illustration: '/images/empty/empty_wallet.webp',
    illustrationAlt: 'Ilustrasi dompet AllKos',
  },
  {
    id: 'backup',
    title: 'Cadangan Google Drive pribadi',
    summary: 'Aktifkan backup otomatis terenkripsi ke akun Google Drive atau iCloud milikmu sendiri.',
    illustration: '/images/empty/empty_vault.webp',
    illustrationAlt: 'Ilustrasi brankas pribadi AllKos',
  },
  {
    id: 'export',
    title: 'Ekspor data dalam satu ketukan',
    summary: 'Unduh seluruh catatan ke file CSV kapan pun kamu mau tanpa biaya tambahan.',
    illustration: '/images/empty/empty_files.webp',
    illustrationAlt: 'Ilustrasi ekspor berkas AllKos',
  },
];

export const ENGINEERING_PILLARS: readonly EngineeringPillar[] = [
  {
    code: 'RUST CORE',
    title: 'Satu mesin inti Rust untuk Android dan iOS',
    detail:
      'Seluruh perhitungan budget, pipeline karier, dan enkripsi berjalan di pustaka Rust yang sama. Hasil perhitungan konsisten di Jetpack Compose maupun SwiftUI.',
  },
  {
    code: 'SQLITE WAL',
    title: 'Baca-tulis cepat langsung di penyimpanan HP',
    detail:
      'Database SQLite dengan mode Write-Ahead Logging membuat pencatatan pengeluaran dan pencarian catatan terasa instan bahkan tanpa koneksi internet.',
  },
  {
    code: 'AES-256-GCM',
    title: 'Enkripsi lokal dan cadangan pribadi milikmu',
    detail:
      'Tidak ada server AllKos yang menyimpan datamu. Cadangan harian bersifat opsional dan dikirim terenkripsi ke folder pribadi Google Drive (appDataFolder) atau iCloud milikmu sendiri.',
  },
  {
    code: 'PORTABILITAS',
    title: 'Ekspor CSV dan salinan database dalam satu ketukan',
    detail:
      'Datamu tidak dikunci di dalam aplikasi. Kapan pun kamu ingin olah ulang di spreadsheet atau pindah perangkat, ekspor langsung tersedia tanpa biaya tambahan.',
  },
];

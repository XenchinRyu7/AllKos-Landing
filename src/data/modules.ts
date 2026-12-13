import type { EngineeringPillar, FeatureModule } from '@domain/index';

export const FEATURE_MODULES: readonly FeatureModule[] = [
  {
    id: 'duit',
    index: '01',
    label: 'DUIT',
    title: 'Batas jajan harian yang hitungannya selalu jujur',
    summary:
      'Catat uang kos, listrik, internet, dan biaya tetap di awal bulan. AllKos langsung menghitung nominal aman yang boleh kamu pakai hari ini, lengkap dengan laporan 6 bulan dan Patungan yang bisa dibagikan ke WhatsApp.',
    highlights: [
      'Nominal safe-to-spend harian otomatis dari sisa hari bulan berjalan',
      'Tagihan tetap bulanan kos tercatat terpisah dari pengeluaran harian',
      'Laporan tren pengeluaran 6 bulan dalam angka tabular yang mudah dibaca',
      'Split Bill (Patungan) dengan ringkasan teks siap tempel ke WhatsApp',
    ],
    span: 'featured',
    metricNote: 'Semua nominal disimpan lokal dalam mata uang Rupiah tanpa sinkronisasi rekening bank.',
  },
  {
    id: 'karier',
    index: '02',
    label: 'KARIER',
    title: 'Pipeline lamaran kerja dari Saved sampai Offer',
    summary:
      'Pantau setiap lamaran magang atau kerja penuh waktu tanpa file spreadsheet berantakan. Simpan deskripsi pekerjaan untuk dibaca saat offline sebelum wawancara.',
    highlights: [
      'Tahapan jelas: Saved, Applied, Tes, Interview, dan Offer',
      'Template pesan follow-up HR dalam Bahasa Indonesia dan Inggris',
      'Pembaca Job Description offline agar tetap bisa dipelajari tanpa sinyal',
      'Log aktivitas magang dan kerja harian untuk bahan evaluasi atau portofolio',
    ],
    span: 'wide',
    metricNote: 'Cocok untuk mahasiswa tingkat akhir, fresh graduate, dan pekerja awal karier.',
  },
  {
    id: 'celengan',
    index: '03',
    label: 'CELENGAN & TRIP',
    title: 'Target tabungan dengan batas setoran wajar',
    summary:
      'Sisihkan dana untuk ganti gawai, pulang kampung, atau self-reward tanpa mengganggu uang makan bulan ini.',
    highlights: [
      'Target terpisah untuk gadget, perjalanan, dan dana cadangan',
      'Batas setoran per transaksi agar arus kas harian tetap aman',
    ],
    span: 'standard',
    metricNote: 'Progres tabungan dihitung langsung di perangkat.',
  },
  {
    id: 'kamar',
    index: '04',
    label: 'KAMAR & AGENDA',
    title: 'Pengingat stok kamar sebelum benar-benar habis',
    summary:
      'Token listrik bunyi tengah malam atau galon habis saat hujan bisa dicegah dengan pengingat rutin yang ringan.',
    highlights: [
      'Catat siklus token listrik, air galon, dan jadwal laundry',
      'Notifikasi lokal di perangkat tanpa perlu akun cloud',
    ],
    span: 'standard',
    metricNote: 'Notifikasi dijadwalkan langsung oleh sistem operasi Android dan iOS.',
  },
  {
    id: 'makan',
    index: '05',
    label: 'MAKAN & HABIT',
    title: 'Kebiasaan harian dan daftar warung hemat andalan',
    summary:
      'Jaga rutinitas kecil setiap hari lewat streak sederhana, sekaligus simpan daftar warung makan favorit lengkap dengan kisaran harga.',
    highlights: [
      'Pelacak kebiasaan harian dengan hitungan streak yang jernih',
      'Direktori warung hemat pribadi berdasarkan menu dan harga',
    ],
    span: 'standard',
    metricNote: 'Daftar warung sepenuhnya milik kamu dan bisa diakses offline.',
  },
  {
    id: 'brankas',
    index: '06',
    label: 'BRANKAS & ASET',
    title: 'Catatan sensitif terkunci biometrik plus jadwal servis motor',
    summary:
      'Simpan nomor penting, kontrak kos, atau catatan pribadi di balik kunci sidik jari dan Face ID. Catat juga jadwal ganti oli dan masa garansi barang.',
    highlights: [
      'Terkunci biometrik atau lockscreen bawaan perangkat',
      'Pengingat servis motor berkala dan tanggal habis garansi elektronik',
    ],
    span: 'standard',
    metricNote: 'Isi brankas dienkripsi dengan AES-256-GCM sebelum ditulis ke penyimpanan.',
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

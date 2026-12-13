import type { FaqItem } from '@domain/index';

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'butuh-akun',
    question: 'Apakah saya harus membuat akun atau login untuk memakai AllKos?',
    answer:
      'Tidak. AllKos langsung bisa dipakai setelah terpasang. Seluruh data disimpan secara lokal di perangkat kamu. Login Google atau iCloud hanya diminta jika kamu memilih mengaktifkan fitur cadangan otomatis terenkripsi.',
  },
  {
    id: 'akses-google-drive',
    question: 'Jika saya menyalakan backup Google Drive, apakah AllKos bisa membaca file Drive saya yang lain?',
    answer:
      'Tidak bisa. AllKos hanya meminta cakupan Google OAuth drive.appdata (appDataFolder), yaitu ruang tersembunyi khusus aplikasi. AllKos tidak memiliki izin melihat, mengubah, atau menghapus dokumen, foto, maupun folder lain di Google Drive kamu.',
  },
  {
    id: 'tanpa-internet',
    question: 'Apakah semua fitur tetap berjalan tanpa koneksi internet?',
    answer:
      'Ya. Pencatatan pengeluaran, laporan 6 bulan, pipeline lamaran kerja, pembaca Job Description, pengingat stok kamar, sampai Brankas berjalan 100% offline. Internet hanya dibutuhkan saat kamu menyinkronkan cadangan ke Google Drive atau iCloud.',
  },
  {
    id: 'ganti-hp',
    question: 'Bagaimana jika saya ganti HP atau ingin memindahkan data ke spreadsheet?',
    answer:
      'Kamu punya dua cara: memulihkan cadangan terenkripsi dari Google Drive (appDataFolder) atau iCloud milikmu sendiri, atau menggunakan fitur ekspor 1 ketukan untuk mengunduh file CSV dan salinan database lokal secara manual.',
  },
  {
    id: 'platform-dukungan',
    question: 'Di sistem operasi apa saja AllKos tersedia?',
    answer:
      'AllKos dibangun secara native untuk Android (Jetpack Compose) dan iOS (SwiftUI) dengan satu Rust Core yang sama. Rilis publik awal difokuskan untuk Android terlebih dahulu, disusul versi iOS melalui TestFlight dan App Store.',
  },
  {
    id: 'hapus-data',
    question: 'Bagaimana cara menghapus seluruh data saya secara permanen?',
    answer:
      'Karena AllKos tidak memiliki server pengguna, menghapus aplikasi dari perangkat langsung menghapus database lokal di HP kamu. Jika sebelumnya kamu mengaktifkan backup Google Drive, kamu juga bisa menghapus file cadangan dari pengaturan aplikasi AllKos atau mencabut akses aplikasi di halaman Keamanan Akun Google.',
  },
];

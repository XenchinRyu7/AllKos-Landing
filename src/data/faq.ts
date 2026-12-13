import type { FaqItem } from '@domain/index';

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'butuh-akun',
    question: 'Apakah harus buat akun dulu untuk memakai AllKos?',
    answer:
      'Tidak perlu. AllKos langsung bisa dipakai setelah terpasang. Login hanya diminta jika kamu ingin menyalakan cadangan otomatis ke Google Drive atau iCloud.',
  },
  {
    id: 'akses-google-drive',
    question: 'Apakah AllKos bisa membaca file lain di Google Drive saya?',
    answer:
      'Tidak bisa. AllKos hanya memakai folder khusus aplikasi (appDataFolder) dan tidak punya izin melihat atau mengubah file lain di Google Drive kamu.',
  },
  {
    id: 'tanpa-internet',
    question: 'Apakah semua fitur tetap jalan saat offline?',
    answer:
      'Ya. Semua catatan jajan, lamaran kerja, stok kamar, habit, dan brankas berjalan lancar tanpa koneksi internet.',
  },
  {
    id: 'ganti-hp',
    question: 'Bagaimana kalau saya ganti HP atau ingin ekspor ke Excel?',
    answer:
      'Kamu bisa memulihkan cadangan dari Google Drive atau iCloud milikmu, atau mengekspor seluruh data ke file CSV dalam satu ketukan.',
  },
];

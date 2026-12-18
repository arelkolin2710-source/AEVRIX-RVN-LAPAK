/* Konfigurasi admin (email admin dibaca dari sini) */
export const ADMIN_EMAIL = 'linggareel@gmail.com';

/* Upload video reels (Cloudinary gratis, lihat README). Isi cloud + preset agar bisa upload file; maxMB = batas ukuran per video. */
export const CLOUDINARY = { cloud: '', preset: '', maxMB: 50 };

/* QRIS statis toko (dibaca dari gambar QRIS). Dipakai untuk membuat QRIS dinamis per nominal (Premium). Jangan ubah kecuali ganti merchant. */
export const QRIS = '00020101021126570011ID.DANA.WWW011893600915302454492202090245449220303UMI51440014ID.CO.QRIS.WWW0215ID10265217699700303UMI5204581253033605802ID5913Kedai Raveena6012Kab. Bandung61054062363045D79';
export const QRIS_MERCHANT = 'Kedai Raveena';

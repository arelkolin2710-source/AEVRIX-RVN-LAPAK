# RVNOISE - Lapak Community

## Setup Firebase (project rvnoise-lapak)
1. Authentication > Sign-in method: aktifkan Email/Password dan Google.
2. Authentication > Settings > Authorized domains: tambahkan domain hosting kamu (tanpa https://).
3. Firestore Database: buat database, tab Rules > tempel isi firestore.rules > Publish.
4. Deploy folder ini ke Netlify/Vercel/Firebase Hosting (harus HTTPS).

## Dashboard staff
Buka https://DOMAINMU/#rvnoiseadmin (login sendiri, terpisah dari aplikasi).
- Admin = Gmail areelkolin@gmail.com yang sudah terverifikasi. Cara paling mudah: tombol "Masuk dengan Google".
- Username staff: rvnois. Untuk login dengan sandi, tekan "Atur / lupa sandi" (link dikirim ke Gmail admin), lalu masuk dengan rvnois + sandi baru.
- Sandi tidak ditanam di kode. Atur sendiri lewat Firebase.
- Pertama kali dashboard dibuka, akun official @rvnoise dibuat otomatis (dikelola dari tab Official).

## Catatan
- Menghapus data pengguna dari dashboard tidak menghapus akun loginnya di Firebase Authentication (hapus manual di Console > Authentication > Users).
- Live baru kamera + status; siaran ke penonton butuh server WebRTC.

## Versi 4
- Dashboard staff: buka tab "Hadiah dan aset" sekali agar katalog (hadiah dan aset investasi) terbentuk di Firestore. Harga bisa diubah di sana.
- Hadiah dibeli dengan noisevn dan masuk inventaris (bukan saldo). Aset investasi tampil sebagai lencana profil.
- Musik postingan hanya menerima link Spotify, diputar otomatis 30 detik saat postingan terlihat.
- Lencana Artis (diberikan admin) membuka unggah lagu di ikon Musik.

## Versi 5 (musik latar)
- Info musik tampil otomatis di bawah username (ikon equalizer + judul lagu), tanpa banner dan tanpa ketuk.
- Musik Spotify diputar otomatis saat postingan berada di tengah layar, berhenti sendiri setelah 30 detik atau saat postingan lewat.
- Ketuk baris musik untuk jeda manual. Kalau browser memblokir suara, muncul ajakan "Ketuk layar", ketukan pertama di mana saja langsung memutar.

## Versi 6 (fitur besar)
Berkas baru: `features.js` (wajib ikut diunggah bersama app.js). Rules Firestore berubah, **publish ulang `firestore.rules`**.

- Chat: tab Semua / Permintaan / Arsip, jam tiap pesan, pemisah tanggal (Hari ini, Kemarin), grup dan Family (nama, foto, anggota), stiker dan GIF pribadi.
- Game RVNMATCH (ikon controller di halaman Pesan): cari pacar, besti, atau relationship. Saling suka langsung terbuka chat.
- RVNREELS: ikon film di sebelah tombol +, tontonan vertikal ala IG/TikTok, unggah video maks 100 MB.
- Profil: sorotan dari arsip story (nama + cover), kotak Valuasi Kekayaan, banner Spotify lagu favorit, status hubungan.
- Pengaturan (ikon di profil): warna aplikasi, status hubungan, Spotify, privasi pesan, info akun, hapus akun mandiri, keluar.
- Komentar berbalas di postingan, tweet, carousel, dan story (semua orang bisa melihat).
- Live: video + suara lewat WebRTC (satu host ke maks 12 penonton).
- Keamanan otomatis: filter kata kasar (di aplikasi dan di rules Firestore), tombol laporan, tab Moderasi di dashboard staf.
- Akun resmi / admin bisa menyematkan postingan di semua beranda (ikon pin di kartu postingan).
- Beranda: tarik ke bawah atau ketuk ikon segarkan untuk mengacak ulang urutan, banner "postingan baru".
- Foto carousel otomatis dipotong persegi 1:1.

### Mengaktifkan upload video reels (Cloudinary, gratis)
Firestore tidak bisa menyimpan video, jadi video diunggah ke Cloudinary (paket gratis, maks 100 MB per video).
1. Daftar di cloudinary.com (gratis). Catat **Cloud name** di Dashboard.
2. Settings, Upload, Upload presets, Add upload preset. Ubah **Signing mode** menjadi **Unsigned**, lalu simpan. Catat nama preset.
3. Buka `app.js`, cari `const CLOUDINARY={cloud:'',preset:''}` lalu isi, contoh `{cloud:'namaanda',preset:'rvnoise_unsigned'}`.
4. Deploy ulang. Tanpa langkah ini, reels tetap bisa diposting memakai link .mp4 atau YouTube.

### Catatan
- Live memakai server STUN gratis. Sebagian jaringan seluler yang ketat bisa gagal tersambung tanpa server TURN.
- Hapus akun mandiri menghapus postingan, story, koleksi, dan profil. Riwayat chat tidak ikut terhapus.


## Pembaruan v7
- **Penting:** tempel ulang isi `firestore.rules` terbaru ke Firebase Console > Firestore > Rules, lalu Publish. Tanpa ini grup, family, Spotify di pengaturan, game baru dll akan menampilkan "Ditolak aturan keamanan". Aplikasi menampilkan banner merah jika rules masih usang.
- Live: penonton melihat kamera host dan mendengar suara (STUN + TURN publik, tombol "Nyalakan suara", tombol coba lagi, host bisa matikan mic/kamera).
- Reels layar penuh: tab Untuk Kamu / Mengikuti, ikuti (+), suka, komentar, simpan, bagikan, mute, jumlah tayangan.
- RVNMATCH: pilih hobi (emoji), introvert/ekstrovert, akhir pekan, bahasa cinta, persentase kecocokan.
- Game baru: Dinding Kejujuran, Kata RVN, Roda Truth or Dare, Kuis Kepribadian, Tebak Emoji.


## Pembaruan v8: unduh aplikasi (APK)
- Tombol "Pasang/tambah ke layar utama" dihapus. Sebagai gantinya, saat file `rvnoise.apk` ada di website, pengguna Android melihat tombol Unduh aplikasi (di layar masuk dan di beranda). Tombol hilang otomatis di dalam aplikasi itu sendiri.
- Cara membuat file APK: lihat `PANDUAN-APK.md`.
- `vercel.json` mengatur agar `rvnoise.apk` terunduh dengan benar dan `assetlinks.json` terbaca.


## Pembaruan v9
- Bagikan postingan ke teman/grup (kartu postingan di chat), ke cerita, salin tautan, atau aplikasi lain.
- Notifikasi menampilkan preview konten; ketuk membuka postingannya (bukan profil). Tautan `#post=ID` juga membuka postingan.
- Admin: tab Pengguna dengan tombol Hapus pengguna per orang, tab baru Fitur & Harga (harga promosi like, minimal pengikut eksklusif, tambah item dengan ikon otomatis dari nama).
- Notifikasi melayang karena rules/login gagal dihilangkan (error login tampil di dalam form).
- Musik menampilkan nama artis. Pengguna baru mendapat popup Centang Biru sekali.
- Konten eksklusif (Centang Biru atau minimal pengikut sesuai admin), promosi like (default 20.000 per 1.000 like, diatur admin), streak chat harian.
- Catatan: konten eksklusif dikunci di tampilan aplikasi. Karena aplikasi tidak memakai server, data postingan tetap bisa dibaca lewat API Firestore oleh pengguna yang paham teknis.
- **Publikasikan ulang firestore.rules terbaru.**

## Pembaruan v12
- Tombol "Unduh aplikasi" tetap ada, tapi memasang lewat pintasan PWA (tanpa file APK). Lihat `PANDUAN-APK.md`.
- Zoom, seleksi teks, dan menu salin/Google dimatikan; notifikasi bergaya Instagram.

## Pembaruan v15 (tahap 1)
- Mode terang/gelap/otomatis + warna kustom (aksen & latar), akun pribadi, sembunyikan valuasi.
- Suntik like (menggantikan promosi), pesan suara, tema chat (wallpaper/banner/emoji/warna), kotak kejutan, undang kolaborator.
- Upload reels maksimal 20 MB. Publish ulang firestore.rules.

## v16
Tahap 2: musik ala Spotify (chart, artis, disukai, pencapaian, hadiah 10 noisevn / 100 like). Tahap 3: undang nonton & live bareng, call suara/video, tukar aset jadi uang RVN (90%). Setelah upload, paste ulang `firestore.rules` lalu Publish.

## v17
Pusat Bantuan (ikon headphone), foto postingan bebas rasio, Dashboard sidebar + Saklar Fitur + harga suntik like, tombol Dashboard otomatis untuk areelkolin@gmail.com, install lebih mulus, aplikasi lebih ringan. Paste ulang `firestore.rules` lalu Publish.

## v18 - AEVRIX RVN COMMUNITY
- Rebrand: logo kucing + wordmark AEVRIX, splash animasi, mode tamu, tampilan web vs app beda, watermark unduhan, Studio teks, Arcade baru, About (Ranny Carnita - Reelzx).
- RVN = Role Voice Note. Tab belanja = "Store"; marketplace warga = "Lapak RVN".
- Wajib upload juga cfg.js dan folder assets/. Publish ulang firestore.rules.

## v19
- Create Studio: komposer + editor foto (Atur/Potong/Teks/Stiker/Layer, undo/redo, carousel urut ulang).
- Header: Pesan - logo - Notifikasi. Pengaturan lewat garis tiga di profil.
- Menu titik tiga post: DM, bagikan, salin link, edit, sunting carousel, sematkan, arsipkan, hapus, laporkan, blokir.
- Pesan: tab Grup + Mini Games. Pengaturan: privasi, notifikasi, tampilan, data.
- Publish ulang firestore.rules (edit/arsip/sematkan post).

## v19b
- Akun resmi = akun admin (Gmail di cfg.js: linggareel@gmail.com). Saat admin login pertama kali, akun otomatis jadi @aevrix (AEVRIX, centang biru) dan data akun resmi lama dipindahkan.
- Badge centang biru baru (satu saja). Dashboard: tab Pengumuman. Publish ulang firestore.rules.

## v19d
- Login admin terpisah (#rvnoiseadmin / #aevrixadmin) dihapus. Akun resmi hanya lewat Google, dikelola dari Pengaturan di app.

## v19e
- Logo dipindah ke root (logo-cat.png, logo-wordmark.png, logo-cat-w.png, logo-wordmark-w.png). Tidak ada folder assets lagi, jadi aman upload satu per satu ke GitHub.

## v19g — QR profil, Moots, Polling, Teman dekat, Reels upload
- Profil: ikon QR (bagikan profil, link `#u=username`), dompet, gear pengaturan.
- Tab **Moots**: postingan berisi kata kunci moots/f4b/mutual/saling follow/like. Tidak muncul di Untuk Kamu & Mengikuti.
- Composer: galeri = foto, kamera = foto langsung, video = upload Reels (file/link), 📊 polling (bisa di carousel), 👥 kolaborasi, ⭐ hijau = teman dekat saja.
- Upload file video butuh Cloudinary gratis: isi `cloud`, `preset`, `maxMB` di `cfg.js`. Tanpa itu, pakai link.
- Teman dekat bersifat sisi-klien (bukan jaminan keamanan penuh).
- Rules Firestore berubah (poll/friends/votes): publish ulang `firestore.rules`.

## v20 — mulus & backend
- Firestore pakai cache lokal permanen (IndexedDB): refresh tidak lagi menampilkan loading, data tampil instan lalu disegarkan diam-diam.
- Feed digambar ulang cerdas: like/komentar diperbarui di tempat, tidak ada kedip atau muat ulang.
- Hapus postingan = hapus tuntas (like, komentar, suara polling, tayangan) + hilang seketika. Arsip = langsung hilang dari beranda/profil orang lain.
- Dialog konfirmasi dalam aplikasi, toast lebih sedikit & kecil.
- cfg.js: maxMB video = 50. Isi cloud & preset Cloudinary sendiri.
- Rules berubah (votes & rviews bisa dihapus pemilik postingan): publish ulang firestore.rules.

## v21
- **Premium** (Plus ±Rp50rb / Full ±Rp100rb, harga bisa diubah admin di Dashboard → Premium). Bayar lewat QRIS dinamis per nominal (dibuat dari QRIS statis di `cfg.js`: Kedai Raveena, NMID ID1026521769970). Setelah bayar, pengguna kirim nomor referensi + jam + foto bukti; admin cek manual (nominal, jam, referensi, penerima "Kedai Raveena") baru setujui. Tidak ada aktivasi otomatis.
- Tema profil premium (12 tema + emoji animasi), tema chat premium + animasi bubble (Full).
- Chat ala WhatsApp/Telegram (ringkas), panggilan ala WhatsApp tanpa tombol Bagikan, ikon aksi ala Instagram.
- Tanpa gradasi di seluruh tampilan (hanya bayangan gelap tipis di atas foto agar teks terbaca).
- Beranda: pintasan Premium, Service Center, Lagu Artis. Tambah lagu tetap khusus lencana Artis.
- File baru: `prem.js`. Rules Firestore berubah: orders (type premium), users (prem, ptp, pemo).

## v22
- Template chat (WhatsApp, Telegram, Instagram, X gratis; 6 template tambahan Premium) di Tema chat.
- Logo & ikon hitam di latar putih; tampilan lebih datar; splash hanya sekali.
- Live dipindah dari Jelajah ke Create Studio. Reels punya tab LIVE, Teman, Mengikuti, Untuk Anda.

## v23
- 24 tema Premium (chat + profil): 3 tema Plus (Pill Gloss, Outline Krem, Barbie Pink), sisanya Full. Template chat gratis: WhatsApp, Telegram, Instagram, X.
- Live tampil seperti TikTok di Reels (Untuk Anda dan tab LIVE), dua panel kalau ada tamu.

## v24
- Tema Premium bergaya 3D (tombol bantal, bubble mengilap, cincin avatar, emoji bayangan). Hanya untuk tema Premium.
- Kartu Live di Reels ala TikTok, ruang Live ala TikTok LIVE.
- VC grup sampai 6 orang (undang dari yang diikuti). **Rules berubah: koleksi `gcalls`.** File baru `gc.js`.

## v25
- Live: ruang live fullscreen (overlay body) ala TikTok: pill host + LIVE + Ikuti, penonton, komentar beserta avatar, bar bawah (hati, input, kirim, gift, share).
- Tema premium: dekor vektor SVG (tanpa emoji), wallpaper pola, tema seluruh aplikasi untuk Full.
- Template chat iPhone WhatsApp (bubble berekor). Kolom chat menempel di bawah (tidak melayang).
- Hashtag & mention bisa diklik (halaman tag: Postingan/Reels), repost tag story.
- UI polos ala IG/X tanpa gradasi (kecuali tema premium).
- Rules baru: `tags` di posts, `ref` di stories (publish ulang firestore.rules).

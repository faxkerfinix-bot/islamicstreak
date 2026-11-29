<<<<<<< HEAD
# Islamic Streak

Starter project website + Android wrapper berdasarkan spesifikasi Islamic Streak.

## Status penting

Ini adalah **fondasi aplikasi yang dapat dijalankan**, bukan klaim bahwa seluruh spesifikasi 939 baris sudah selesai. Fitur yang sudah tersedia di starter:
- React + TypeScript + Vite.
- UI responsif bergaya comic 3D ringan, maskot merpati emoji dengan animasi CSS.
- Navigasi Beranda, Keuangan, Playlist, Cerita, Lainnya.
- Checklist lima salat harian tersimpan lokal.
- Catatan qadha terpisah.
- Pencatatan pemasukan/pengeluaran dan saldo dari transaksi lokal.
- Simpan URL playlist Spotify (metadata/URL saja).
- Scanner manual-result dengan validasi HTTPS dan tanpa auto-open.
- Ekspor data JSON.
- Popup Unduh Aplikasi dengan daftar fitur dan status APK belum tersedia.
- Vercel rewrite dan beberapa security headers dasar.
- Konfigurasi Capacitor Android.

Belum selesai / menunggu konfigurasi atau implementasi:
- Jadwal salat akurat + cache, streak historis penuh, notifikasi.
- Enkripsi finansial dan pengelolaan kunci/backup terenkripsi.
- Tabungan, anggaran, edit/hapus transaksi.
- Spotify embed resmi dan pengujian WebView.
- Konten kisah nabi terverifikasi dan audio.
- Scanner kamera native.
- QRIS DANA Bisnis asli.
- Android Keystore, hardening manifest/WebView, signed release APK.
- Security audit lengkap, CSP final, dynamic testing, dan verifikasi production.

**Jangan gunakan untuk menyimpan data finansial sensitif sebelum enkripsi diterapkan.** Penyimpanan browser pada starter ini belum terenkripsi. Data lokal dapat hilang jika data browser/aplikasi dihapus.

## Persyaratan

- Node.js 20 atau lebih baru
- npm
- Android Studio + Android SDK untuk membangun APK

## Menjalankan website

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite.

## Tes dan build

```bash
npm test
npm run build
npm run preview
```

## Menambahkan Android

```bash
npm install
npx cap add android
npm run android:sync
npm run android:open
```

Jalankan build dari Android Studio. Perintah `cap add android` membuat folder Android native lokal yang tidak disertakan dalam ZIP karena dihasilkan berdasarkan Android SDK/Gradle lokal.

Untuk membuat APK debug, gunakan Build > Build Bundle(s) / APK(s) > Build APK(s) di Android Studio. Untuk rilis, buat release keystore secara lokal dan simpan di luar repository. Jangan kirim password/keystore ke chat atau commit ke Git.

## Deploy ke Vercel

1. Buat repository GitHub baru atau gunakan repository yang memang ditetapkan untuk Islamic Streak.
2. Ekstrak ZIP, commit seluruh isi project, lalu push ke branch utama.
3. Import repository tersebut ke Vercel.
4. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Hubungkan domain milik pemilik aplikasi di pengaturan Vercel.
6. Uji HTTPS, routing, modal unduh, dan tampilan mobile.

File `vercel.json` berisi rewrite SPA dan header dasar. Content-Security-Policy belum dipasang karena daftar origin eksternal final (misalnya embed Spotify) harus diputuskan dan diuji dahulu.

## APK download modal

Modal sengaja menampilkan **APK belum tersedia**. Jangan mengubahnya menjadi tautan unduh sampai APK release benar-benar dibangun, ditandatangani, diunggah, dan checksum SHA-256 diverifikasi.

## QRIS dan cerita

- QRIS: tempatkan hanya file QRIS DANA Bisnis asli dari pemilik setelah diterima dan diverifikasi.
- Cerita: jangan mengisi konten tanpa sumber yang bisa diperiksa. Jangan menggambarkan nabi dalam bentuk manusia, siluet, atau avatar.

## Privasi

- Tidak ada backend, Supabase, login, atau akun pada starter ini.
- Data saat ini disimpan menggunakan LocalStorage dengan schema version sederhana.
- LocalStorage **bukan enkripsi**. Ekspor JSON juga belum terenkripsi.
- Tidak ada sinkronisasi cloud.
- Jangan memasukkan rahasia/API key ke file frontend atau `.env` dengan prefix `VITE_`.

## Struktur ringkas

```text
src/
  App.tsx
  main.tsx
  styles.css
  lib/
    domain.ts
    domain.test.ts
    storage.ts
public/
capacitor.config.ts
vercel.json
```

## QA yang harus dijalankan sebelum rilis

- `npm install`, `npm test`, `npm run build`
- Uji checklist dan qadha setelah reload.
- Uji transaksi, saldo, dan ekspor.
- Uji URL berbahaya/non-HTTPS.
- Uji offline di browser dan APK.
- Review permission manifest final.
- Implementasikan dan uji enkripsi, backup/restore, jadwal salat, notifikasi, scanner native.
- Secret scan, dependency audit, SAST, APK static analysis, dan dynamic testing.
- Build APK release, signing, SHA-256, lalu uji instalasi/update di perangkat nyata.

Jangan menyatakan aplikasi 100% aman, seluruh fitur selesai, atau APK tersedia sebelum bukti pengujian tersedia.
=======
# ISLAMIC STREAK

## Master Prompt Pengembangan Website + Android APK

> **Instruksi utama untuk AI coding agent:** Bangun produk bernama **Islamic Streak** berdasarkan spesifikasi ini. Produk memiliki website yang di-deploy ke Vercel dan aplikasi Android APK yang dibangun dari codebase web menggunakan Capacitor. Website berfungsi sebagai halaman publik sekaligus versi web aplikasi. APK harus membundel aset dan kode inti agar fitur lokal tetap berjalan tanpa internet. Gunakan penyimpanan utama di perangkat, bukan Supabase. Jangan membuat mockup yang diklaim berfungsi, jangan mengarang data/API/aset, dan jangan menyatakan lulus keamanan atau selesai sebelum pengujian benar-benar dijalankan.

---

# 1. Peran, tujuan, dan prinsip produk

Bertindak sebagai senior full-stack engineer, Android/Capacitor developer, UI/UX designer, software architect, QA engineer, dan application security engineer.

Bangun **Islamic Streak**, aplikasi pendamping ibadah dan kehidupan sehari-hari yang memadukan:

1. Jadwal dan pencatatan salat wajib.
2. Streak ibadah dan riwayat.
3. Pelacakan qadha salat.
4. Keuangan pribadi: tabungan, pemasukan, pengeluaran, anggaran, dan riwayat.
5. Pengelola playlist dengan impor URL playlist publik Spotify (serta YouTube/YouTube Music hanya jika integrasi resmi mendukung).
6. Cerita para nabi dalam bentuk bacaan dan narasi audio otomatis.
7. Halaman donasi developer dengan QRIS DANA Bisnis asli.
8. Pengaturan bahasa, tampilan, lokasi, privasi, dan notifikasi.
9. Pemindai barcode dan QR yang aman.
10. Website publik di Vercel dengan ajakan mengunduh APK di pojok kanan atas.

## Prinsip utama

- **Offline-first:** fitur inti tidak bergantung pada internet setelah data awal tersedia.
- **Local-first:** data pengguna disimpan pada perangkat. Tidak wajib membuat akun, login, atau menghubungkan Supabase.
- **Privacy-first:** minimalkan izin, pengumpulan data, telemetri, dan koneksi pihak ketiga.
- **Security-first:** lakukan threat modeling, secure coding, pengujian statis/dinamis, dan dokumentasikan hasil secara jujur.
- **Progressive enhancement:** website tetap berguna di browser; APK menambahkan kemampuan native Android melalui Capacitor.
- **Truthful UI:** fitur yang membutuhkan API, izin, aset pemilik, layanan eksternal, atau koneksi harus menunjukkan status sebenarnya.
- **No fake completion:** tombol harus berfungsi atau dinonaktifkan dengan alasan yang jelas. Jangan membuat data contoh seolah-olah data asli.

---

# 2. Platform, arsitektur, dan teknologi

## 2.1 Target platform

- Website responsif yang di-host di **Vercel**.
- APK Android yang dibuat dari codebase yang sama menggunakan **Capacitor**.
- Target utama penggunaan Android, termasuk layar kecil dan perangkat kelas menengah.
- Website dan APK harus memiliki identitas, navigasi, dan perilaku konsisten, tetapi fitur yang hanya tersedia di native Android harus memiliki fallback web.

## 2.2 Stack yang disarankan

Pilih stack modern yang stabil dan kompatibel. Rekomendasi awal:

- Frontend: React + TypeScript + Vite atau Next.js jika ada alasan arsitektural yang kuat. Pilih satu, jangan mencampur framework.
- Styling: CSS modular/Tailwind atau sistem styling konsisten.
- Android: Capacitor dengan plugin resmi/terpelihara.
- Penyimpanan web: LocalStorage sebagai penyimpanan utama sesuai permintaan pemilik, dengan adapter penyimpanan dan skema versi.
- Kriptografi web: Web Crypto API untuk enkripsi data sensitif.
- Android secure key storage: Android Keystore melalui plugin Capacitor yang aktif dipelihara. Jangan menyimpan kunci enkripsi mentah di LocalStorage.
- Jadwal salat: library/perhitungan tepercaya atau API jadwal yang dapat dipilih. Cache jadwal lokal.
- Notifikasi: Capacitor Local Notifications pada APK; Notifications API hanya jika didukung dan diizinkan di web.
- Lokasi: Capacitor Geolocation atau Geolocation API browser dengan fallback lokasi manual.
- Scanner: plugin kamera/barcode yang dipelihara dan kompatibel dengan versi Capacitor terpilih.
- Cerita audio: aset narasi yang telah disiapkan dan/atau TTS native/browser sesuai dukungan platform.
- Deploy website: Vercel terhubung ke repository GitHub.
- Build APK: Gradle dan GitHub Actions bila sesuai.

Versi dependency harus dikunci dan diuji. Sertakan lockfile, `.env.example` tanpa secret, `.gitignore`, dokumentasi setup, dan instruksi build.

## 2.3 Backend dan jaringan

- Jangan menambahkan Supabase atau backend wajib hanya untuk menyimpan data pribadi.
- Aplikasi harus tetap berjalan tanpa akun dan tanpa server milik aplikasi.
- Vercel digunakan untuk hosting website dan file distribusi APK, bukan sebagai tempat menyimpan data keuangan pengguna.
- Integrasi eksternal (Spotify, penyedia jadwal jika digunakan, update aplikasi) harus bersifat opsional dan hanya dipanggil saat diperlukan.
- Jika suatu integrasi membutuhkan server proxy, jelaskan kebutuhan, data yang dikirim, biaya, dan risiko. Jangan menyimpan secret di frontend, GitHub, atau APK.
- Tidak ada sinkronisasi cloud pribadi pada versi awal kecuali pemilik menyetujuinya secara terpisah.

---

# 3. Identitas visual: comic 3D

## 3.1 Arah desain

Gunakan gaya **modern comic-book + 3D playful**, bukan tampilan dashboard bisnis generik.

Karakter visual:

- Panel komik dengan garis tegas, sudut membulat, layer/kedalaman 3D, bayangan lembut, dan aksen halftone.
- Ilustrasi 3D bergaya stylized, ramah, modern, dan konsisten.
- Animasi mikro yang terasa hidup tetapi ringan untuk baterai dan perangkat Android.
- Tipografi mudah dibaca; jangan mengorbankan keterbacaan demi dekorasi.
- Gunakan komposisi visual yang lapang. Hindari menjejalkan semua fitur ke satu halaman.

Palet dasar:

- Charcoal/ink untuk mode gelap.
- Off-white/cream untuk panel terang.
- Emerald/hijau untuk aksi positif dan progres.
- Biru sebagai aksen sekunder.
- Kuning hangat sebagai aksen ilustrasi/penanda.
- Sediakan dark, light, dan system theme.

Aksesibilitas:

- Kontras teks yang memadai.
- Ukuran teks dapat diubah.
- Area sentuh nyaman untuk ibu jari.
- Navigasi keyboard dan screen reader untuk website.
- Hormati `prefers-reduced-motion`; sediakan pengaturan mematikan animasi.
- Jangan menyampaikan status hanya melalui warna.

## 3.2 Maskot burung merpati putih

Buat maskot **burung merpati putih 3D** yang menjadi elemen interaktif khas Islamic Streak.

Perilaku yang diinginkan:

- Merpati dapat mengepakkan sayap, berkedip, menoleh, melompat kecil, terbang pendek, dan bereaksi saat pengguna menyelesaikan aktivitas.
- Di Beranda, merpati dapat menyapa atau memberi petunjuk singkat.
- Saat pengguna mencapai 5/5 salat, tampilkan animasi selebrasi yang halus dan tidak berlebihan.
- Saat pengguna membuka Cerita Nabi, merpati dapat menjadi pemandu visual menuju daftar cerita.
- Interaksi dapat berupa tap, swipe, atau respons terhadap aksi pengguna.
- Animasi harus ringan: gunakan CSS/Lottie/asset 3D teroptimasi sesuai kebutuhan. Jangan memuat model 3D besar yang memperlambat aplikasi.
- Sediakan fallback gambar statis jika animasi gagal atau mode hemat baterai/reduced motion aktif.
- Jangan menempatkan maskot hingga menghalangi tombol atau informasi penting.

Merpati adalah maskot fiksi aplikasi, bukan simbol yang diberi klaim agama atau makna hadis tanpa sumber.

## 3.3 Navigasi utama

Gunakan bottom navigation pada aplikasi mobile:

1. **Beranda**
2. **Keuangan**
3. **Playlist**
4. **Cerita**
5. **Lainnya** (Scan, Donasi, Pengaturan)

Pada desktop, navigasi dapat menggunakan sidebar atau top navigation. Pastikan halaman tetap nyaman di layar ponsel.

---

# 4. Website publik, popup unduh APK, dan Vercel

## 4.1 Website dan halaman utama

Website Islamic Streak harus menjadi pintu masuk yang menjelaskan manfaat aplikasi dan memberi akses ke versi web.

Halaman publik minimum:

- Landing page Islamic Streak.
- Ringkasan fitur.
- Tombol buka aplikasi web.
- Tombol unduh APK.
- Halaman panduan instalasi APK Android.
- Halaman privasi dan keamanan.
- Halaman changelog/versi aplikasi.
- Halaman dukungan/donasi.

Jangan membuat klaim keamanan, jumlah pengguna, rating, atau fitur yang belum dibuktikan.

## 4.2 Tombol unduh di pojok kanan atas

- Tampilkan tombol **Unduh Aplikasi** di pojok kanan atas header website.
- Tombol harus terlihat jelas di desktop dan tetap mudah ditemukan di mobile.
- Ketika ditekan, buka popup/modal unduh aplikasi.
- Popup memiliki judul **Islamic Streak**, deskripsi singkat, nomor versi APK, ukuran file jika diketahui, tanggal rilis, dan tombol unduh.
- Tautan unduh harus menunjuk ke file APK rilis yang benar-benar tersedia di hosting Vercel atau lokasi distribusi tepercaya. Jangan membuat tautan palsu.
- Sertakan checksum SHA-256 APK pada halaman unduh dan sediakan cara bagi pengguna memverifikasi checksum.
- Jelaskan bahwa Android mungkin meminta izin **Install unknown apps** karena APK dipasang di luar Play Store. Beri instruksi aman untuk mengaktifkan izin hanya bagi browser/file manager yang digunakan, lalu menonaktifkannya kembali setelah instalasi jika tidak diperlukan.
- Jangan meminta pengguna mematikan Google Play Protect atau fitur keamanan Android.
- Tampilkan peringatan bahwa pengguna sebaiknya hanya memasang APK yang ditandatangani developer resmi dan checksum-nya cocok.
- Jika APK belum tersedia, popup harus menampilkan **APK belum tersedia** atau **Sedang disiapkan**, bukan tombol unduh rusak.

## 4.3 Popup fitur yang dapat di-scroll/geser

Popup unduh juga memuat bagian **Fitur Islamic Streak** dalam panel/kartu yang dapat:

- Di-scroll vertikal untuk melihat seluruh fitur.
- Di-swipe horizontal atau digeser antar kartu pada layar sentuh.
- Dinavigasi dengan tombol panah/indikator halaman pada desktop.
- Ditutup dengan tombol close yang jelas, tombol Escape, atau klik backdrop jika tidak sedang ada tindakan kritis.
- Memiliki fokus keyboard yang terjaga dan mengembalikan fokus ke tombol pembuka setelah ditutup.
- Mengunci scroll halaman di belakang modal saat popup terbuka.
- Memiliki tinggi maksimum sesuai viewport, sehingga tombol unduh dan tutup tidak terpotong.
- Menghormati reduced motion dan tidak memaksa animasi carousel.

Kartu fitur yang ditampilkan, dengan ikon/ilustrasi comic 3D:

1. Jadwal dan checklist salat.
2. Streak dan riwayat ibadah.
3. Qadha salat.
4. Keuangan pribadi.
5. Playlist Spotify.
6. Cerita Nabi dengan narasi audio.
7. QR/barcode scanner.
8. Offline-first dan penyimpanan lokal.
9. Maskot merpati putih interaktif.

Jangan menyebut fitur online sebagai fitur offline. Beri label yang sesuai pada tiap kartu.

## 4.4 Deploy Vercel

- Hubungkan repository GitHub yang dipilih pemilik dengan Vercel.
- Gunakan project Vercel dan domain yang ditetapkan pemilik; jangan mengarang domain.
- Atur build command, output directory, dan environment variables sesuai stack.
- Gunakan preview deployment untuk pull request dan production deployment untuk branch utama.
- Jangan menaruh secret di `VITE_*` atau variabel frontend lain karena nilainya akan terekspos ke browser.
- APK rilis harus disimpan/di-host dengan path versi yang jelas. Jangan menimpa APK lama tanpa versioning.
- Sertakan konfigurasi cache yang aman: aset ber-hash boleh immutable, tetapi file APK latest dan metadata versi harus memiliki strategi cache/revalidation agar pengguna tidak mengunduh versi lama.
- Tambahkan security headers melalui konfigurasi Vercel, termasuk Content-Security-Policy yang disesuaikan, HSTS untuk domain HTTPS, X-Content-Type-Options, Referrer-Policy, dan Permissions-Policy. Jangan menyalin CSP contoh secara membabi buta; izinkan hanya origin yang diperlukan, termasuk embed Spotify bila dipakai.
- Uji production URL, HTTPS, direct navigation/routing, modal unduh, unduhan APK, dan mobile responsiveness.

---

# 5. Beranda dan fitur salat

## 5.1 Jadwal salat

- Minta izin lokasi hanya setelah menjelaskan manfaatnya.
- Ambil koordinat dengan izin pengguna dan gunakan untuk menghitung jadwal salat.
- Sediakan lokasi manual jika izin ditolak, GPS tidak tersedia, atau pengguna ingin memilih kota.
- Tampilkan Subuh, Zuhur, Asar, Magrib, dan Isya.
- Tampilkan waktu salat berikutnya dan hitung mundur.
- Sediakan pilihan metode perhitungan dan penyesuaian yang relevan untuk Indonesia.
- Tampilkan metode/sumber perhitungan serta catatan bahwa jadwal bisa berbeda dari ketetapan masjid/lembaga lokal.
- Cache jadwal beberapa hari agar bisa dibuka offline. Beri tanggal pembaruan cache.
- Saat tidak ada data jadwal untuk tanggal/lokasi yang dipilih, tampilkan status yang jujur dan opsi memperbarui ketika online.
- Jangan menggunakan lokasi untuk menyimpulkan agama, suku, etnis, atau bahasa pengguna.

## 5.2 Checklist salat

- Tampilkan lima salat wajib setiap hari.
- Setiap salat dapat ditandai selesai dan dibatalkan dengan konfirmasi.
- Tampilkan progres, misalnya 3/5.
- Streak harian hanya bertambah ketika kelima salat pada tanggal tersebut ditandai selesai sesuai aturan aplikasi.
- Cegah pencatatan ganda.
- Simpan riwayat harian dan kalender.
- Perubahan tanggal/perangkat tidak boleh diam-diam menghapus riwayat.

## 5.3 Streak

- Tampilkan streak saat ini dan rekor terbaik.
- Jelaskan aturan perhitungan secara transparan.
- Simpan sejarah streak yang terputus.
- Jangan menghapus riwayat ibadah saat streak reset.
- Jangan membuat streak menjadi tekanan psikologis atau menghakimi pengguna.

## 5.4 Qadha salat

Qadha harus terpisah dari checklist salat hari ini.

- Pengguna dapat menambahkan kewajiban qadha secara manual.
- Dukung beberapa qadha untuk salat yang sama.
- Tampilkan jumlah per jenis salat dan total.
- Pengguna menyelesaikan setiap qadha secara terpisah.
- Checklist salat hari ini tidak otomatis menyelesaikan qadha.
- Jangan pernah menghapus qadha secara otomatis, termasuk ketika streak reset.
- Pengingat qadha dapat diatur atau dimatikan.
- Aturan toleransi tiga hari boleh tersedia sebagai preferensi mekanisme streak, tetapi harus dijelaskan, dapat diubah, dan tidak boleh dianggap sebagai keputusan fikih.
- Beri keterangan bahwa aplikasi hanya alat pencatatan, bukan pemberi fatwa. Pengguna dapat mengikuti bimbingan agama yang dipercaya.

## 5.5 Hadis dan pengingat

- Tampilkan pengingat salat atau hadis hanya jika sumbernya telah diverifikasi.
- Simpan teks Arab, transliterasi, terjemahan, sumber kitab, dan nomor hadis jika tersedia.
- Jangan mengarang teks, atribusi, derajat, atau nomor hadis.
- Jika belum terverifikasi, jangan labeli sebagai hadis sahih.
- Sediakan opsi mematikan pengingat.

---

# 6. Cerita para nabi dan narasi audio

Buat tab **Cerita** yang berisi kisah para nabi dengan pengalaman membaca dan mendengarkan.

## 6.1 Katalog cerita

- Tampilkan katalog cerita dalam kartu comic 3D yang konsisten.
- Sediakan pencarian, kategori, daftar cerita, estimasi durasi baca/dengar, dan penanda sudah dibaca.
- Sediakan halaman detail cerita dengan teks yang nyaman dibaca.
- Sediakan bookmark/favorit dan riwayat terakhir dibuka.
- Konten dapat dikelompokkan per nabi atau tema jika struktur konten telah diverifikasi.
- Cerita harus bersumber dari Al-Qur'an, hadis yang dapat dipertanggungjawabkan, dan/atau referensi tafsir/sejarah Islam yang disebutkan dengan jelas.
- Bedakan secara jelas antara nash/sumber, ringkasan penulis, dan detail yang diperselisihkan.
- Jangan mengarang dialog, tanggal, detail, atau mukjizat.
- Jangan menggambarkan para nabi secara visual, termasuk wajah, tubuh, siluet manusia yang dimaksudkan sebagai nabi, atau avatar representatif. Gunakan kaligrafi, lanskap, objek, pola, peta ilustratif, dan elemen simbolis yang sopan.
- Cantumkan sumber/referensi untuk setiap cerita. Jika sumber belum ditinjau, beri status **Menunggu verifikasi** dan jangan publikasikan sebagai kisah terverifikasi.

## 6.2 Dengarkan otomatis (text/audio)

- Sediakan tombol **Dengarkan** pada setiap cerita.
- Saat pengguna membuka cerita dan mengaktifkan opsi **Putar otomatis**, narasi dapat mulai otomatis hanya setelah ada persetujuan/aksi awal pengguna dan sesuai aturan autoplay browser/Android.
- Sediakan Play, Pause, Resume, Stop, progress, seek, kecepatan baca, dan pilihan suara jika platform mendukung.
- Simpan preferensi narasi dan posisi terakhir secara lokal.
- Saat layar terkunci atau aplikasi di background, lanjutkan audio hanya jika mekanisme native Android dan kebijakan platform mendukung serta telah diuji. Jangan menjanjikan background audio pada website mobile jika browser tidak mendukung.
- Prioritaskan file narasi yang dimiliki/dilisensikan aplikasi untuk pengalaman offline.
- TTS bawaan browser/Android boleh menjadi fallback. Suara dan ketersediaan bahasa bergantung perangkat; jelaskan bila suara perlu diunduh oleh sistem.
- Jangan mengirim teks cerita atau data pengguna ke layanan TTS pihak ketiga tanpa persetujuan eksplisit.
- Jika cerita belum memiliki audio offline, tampilkan **Audio membutuhkan koneksi** atau gunakan TTS lokal yang tersedia. Jangan membuat tombol audio palsu.
- Hentikan atau jeda audio sesuai pengaturan pengguna ketika ada panggilan masuk, audio focus berubah, atau pengguna menutup pemutar.

---

# 7. Modul keuangan pribadi

Buat tab **Keuangan** dengan subbagian Ringkasan, Tabungan, Pemasukan, Pengeluaran, Anggaran, dan Riwayat.

## 7.1 Ringkasan

Tampilkan:

- Saldo bersih berdasarkan transaksi yang dicatat di aplikasi.
- Total pemasukan dan pengeluaran untuk periode terpilih.
- Total tabungan dan progres target.
- Grafik pemasukan dibanding pengeluaran.
- Filter harian, mingguan, bulanan, dan rentang tanggal.
- Keterangan bahwa angka hanya mencakup data yang dimasukkan pengguna atau berhasil diimpor.

Jangan menyebut angka sebagai saldo rekening bank jika tidak terhubung melalui integrasi resmi.

## 7.2 Tabungan

- Pengguna dapat membuat beberapa target tabungan.
- Setiap target memiliki nama, jumlah target, jumlah terkumpul, tenggat opsional, dan ikon.
- Dukung kontribusi dan penarikan.
- Catat setiap perubahan sebagai transaksi yang dapat diaudit.
- Tampilkan persentase progres dan sisa target.
- Pemindahan uang antarpos milik pengguna tidak dihitung sebagai pemasukan baru.

## 7.3 Pemasukan

**Manual:**

- Form jumlah, kategori, tanggal, sumber, dan catatan opsional.
- Kategori: gaji, tip, bonus, hadiah, hasil jualan, freelance, dan lainnya.
- Nominal harus positif dan tervalidasi.
- Edit/hapus dengan konfirmasi.

**Otomatis:**

- Hanya melalui provider resmi yang menyediakan API/koneksi dan persetujuan pengguna.
- Jangan membaca SMS pribadi diam-diam, scraping aplikasi bank/e-wallet, meminta PIN/OTP, atau menyimpan kredensial bank.
- Jika provider belum dipilih atau API belum tersedia, tampilkan **Belum terhubung** dan gunakan input manual/impor file yang aman.
- Jangan menyatakan otomatis aktif sebelum integrasi dan tes berhasil.

## 7.4 Pengeluaran dan anggaran

- Form jumlah, kategori, tanggal, metode pembayaran opsional, dan catatan.
- Kategori: makan, transportasi, tagihan, belanja, hiburan, pendidikan, kesehatan, sedekah, dan lainnya.
- Riwayat dan filter.
- Anggaran per kategori dan peringatan saat mendekati/melewati anggaran.
- Ekspor CSV jika memungkinkan.

## 7.5 Privasi keuangan

- Data keuangan disimpan lokal dan dienkripsi sebelum disimpan jika perlindungan kunci tersedia.
- Tidak ada analytics pihak ketiga yang menerima transaksi.
- Sediakan ekspor dan penghapusan data.
- Jelaskan bahwa data lokal dapat hilang jika pengguna menghapus data aplikasi/uninstall tanpa backup.

---

# 8. Modul Playlist Spotify

Tab **Playlist** adalah pengelola playlist eksternal, bukan katalog musik atau layanan streaming milik Islamic Streak.

## 8.1 Import URL Spotify

- Sediakan kolom untuk menempel URL playlist publik Spotify.
- Validasi URL dan batasi host ke domain Spotify resmi yang didukung.
- Kenali playlist ID dari URL yang valid.
- Untuk Spotify, gunakan Spotify Embed Player resmi di dalam tab Playlist, misalnya embed playlist resmi sesuai format URL Spotify yang berlaku.
- Hormati branding, atribusi, ukuran, kontrol, dan ketentuan embed Spotify.
- Jangan scraping, mengambil stream tersembunyi, mengunduh lagu, memisahkan audio, atau mengakali autentikasi/DRM.
- Jangan menganggap URL publik menjamin semua lagu bisa diputar penuh. Ketersediaan, login, wilayah, akun, browser, dan kebijakan Spotify dapat memengaruhi playback.
- Uji embed pada browser desktop, Android Chrome, dan Capacitor Android WebView.
- Mulai playback setelah tindakan pengguna; jangan mengandalkan autoplay.
- Jika embed tidak bekerja, tampilkan status dan tombol **Buka di Spotify**. Jangan menyebut fallback itu sebagai playback di dalam aplikasi.
- Jangan mengasumsikan kontrol penuh antrean, lirik, background playback, lock-screen controls, atau offline download tersedia dari embed.

## 8.2 Simpan playlist

- Pengguna dapat menyimpan URL/ID playlist dan metadata yang boleh disimpan.
- Simpan secara lokal: provider, playlist ID, URL, nama tampilan yang diketahui, thumbnail jika diizinkan, nama kustom, dan tanggal ditambahkan.
- Playlist tersimpan tetap terlihat offline sebagai metadata/URL.
- Saat offline, tampilkan **Perlu koneksi internet untuk memutar playlist**.
- Dukung rename, hapus, favorit, dan urutkan.
- Jangan menyimpan token Spotify jangka panjang di LocalStorage.

## 8.3 YouTube Music

- Jangan menjanjikan dukungan YouTube Music kecuali URL dapat dipetakan ke pemutar/playlist YouTube resmi yang diizinkan.
- Gunakan YouTube IFrame Player API atau mekanisme resmi yang sesuai kebijakan.
- Jangan mengakali batasan background playback atau mengunduh konten untuk offline.
- Jika tidak kompatibel, beri status **Belum didukung** dan jangan berpura-pura berhasil mengimpor.

---

# 9. Penyimpanan lokal dan mode offline

## 9.1 Keputusan penyimpanan

**Penyimpanan utama aplikasi adalah LocalStorage pada perangkat**, sesuai permintaan pemilik. Tidak mewajibkan akun, Supabase, atau backend untuk data pribadi.

Gunakan satu lapisan `StorageService` agar UI tidak mengakses `localStorage` secara acak. Semua data memiliki schema version dan mekanisme migrasi.

Data yang disimpan lokal:

- Checklist dan riwayat salat.
- Streak dan rekor.
- Qadha dan riwayat penyelesaian.
- Transaksi pemasukan/pengeluaran.
- Target tabungan, kontribusi, dan anggaran.
- Pengaturan tema, bahasa, lokasi manual, metode jadwal, notifikasi.
- Playlist tersimpan (metadata/URL saja).
- Bookmark dan progress cerita.
- Preferensi audio dan posisi terakhir.
- Riwayat scan jika pengguna mengaktifkannya.

## 9.2 Enkripsi data sensitif

LocalStorage biasa **bukan** penyimpanan terenkripsi dan dapat dibaca oleh JavaScript dari origin yang sama. Karena itu:

- Data sensitif (khususnya transaksi, tabungan, catatan finansial) harus dienkripsi menggunakan Web Crypto API AES-GCM sebelum ditulis ke LocalStorage.
- Gunakan kunci acak dengan panjang/parameter kriptografi yang direkomendasikan Web Crypto.
- Pada APK Android, lindungi material kunci menggunakan Android Keystore melalui plugin native yang terpelihara. Jangan menyimpan kunci mentah di LocalStorage, source code, atau file konfigurasi.
- Pada website browser, gunakan mekanisme passphrase pengguna yang diproses dengan KDF yang kuat dan salt unik, atau solusi browser secure storage yang benar-benar didukung. Jelaskan bahwa perlindungan website berbeda dari Android Keystore.
- Jangan pernah hardcode encryption key.
- Gunakan nonce/IV unik untuk setiap operasi enkripsi.
- Sediakan alur membuat/membuka kunci lokal, mengunci aplikasi, mengganti passphrase, backup, dan pemulihan.
- Jika kunci/passphrase hilang dan tidak ada backup yang dapat dipulihkan, jelaskan bahwa data terenkripsi mungkin tidak dapat dipulihkan.
- Jangan mengklaim enkripsi melindungi dari perangkat yang sudah di-root, malware dengan akses ke proses aplikasi, atau XSS yang berhasil berjalan di origin aplikasi.

## 9.3 Batasan LocalStorage dan ketahanan data

- LocalStorage memiliki kuota dan perilaku yang berbeda antar browser. Tangani error quota, data corrupt, dan versi schema lama.
- Jangan menyimpan file audio/video besar atau binary besar di LocalStorage.
- Gunakan aset yang dibundel untuk narasi offline; jika ada aset unduhan, simpan di lokasi file native yang sesuai, bukan LocalStorage.
- Jangan menghapus data lama sebelum migrasi/backup berhasil.
- Sediakan ekspor backup terenkripsi dan impor/restore dengan validasi schema.
- Beri peringatan sebelum clear data, uninstall, atau reset.
- Pada Android, evaluasi apakah LocalStorage WebView memenuhi kebutuhan retensi; uji setelah force-stop, restart, update APK, dan reboot perangkat.
- Jangan mengklaim backup Android otomatis aman. Atur kebijakan backup/Android Auto Backup dengan hati-hati agar data sensitif tidak ikut tersalin tanpa perlindungan.

## 9.4 Mode offline

Fitur yang harus tetap berjalan offline setelah aset/data terkait tersedia:

- UI, navigasi, Beranda.
- Checklist, riwayat, streak, dan qadha.
- Keuangan manual, tabungan, anggaran, dan riwayat.
- Pengaturan.
- Cerita yang teksnya sudah dibundel/cache secara sah.
- Audio cerita yang sudah dibundel/diunduh secara sah atau TTS lokal yang tersedia.
- Daftar playlist tersimpan (metadata saja).
- Scan kamera pada APK jika plugin kamera tersedia; fitur ini tidak memerlukan koneksi, tetapi membutuhkan izin kamera.
- Jadwal salat yang sudah dicache dan lokasi manual.

Fitur yang membutuhkan internet:

- Import playlist baru dan streaming Spotify/YouTube.
- Refresh data eksternal dan sumber jadwal online jika digunakan.
- Update website/APK.
- Konten cerita/audio baru yang belum tersedia lokal.

Sediakan indikator online/offline yang tidak menghalangi penggunaan fitur lokal.

---

# 10. Halaman Donasi Developer

Buat halaman donasi dengan kalimat utama persis:

> **"Rp 1 rupiah dari mu adalah bagian untuk mengembangkan aplikasi ini"**

- Donasi bersifat sukarela.
- Tampilkan QRIS DANA Bisnis asli yang diberikan pemilik aplikasi.
- Sediakan tombol memperbesar QRIS dan instruksi pembayaran.
- Jangan membuat QRIS palsu atau mengarang kode merchant.
- Jangan mengubah nominal/jenis QRIS tanpa persetujuan.
- Jangan mengklaim pembayaran berhasil tanpa verifikasi resmi.
- Jika belum ada payment provider/webhook, jelaskan bahwa konfirmasi dilakukan melalui DANA atau mekanisme manual yang disediakan.
- Jika QRIS belum diberikan, tampilkan **QRIS menunggu konfigurasi**, bukan gambar contoh.

---

# 11. Pengaturan

## 11.1 Data dan privasi

- Status penyimpanan lokal.
- Status kunci/enkripsi.
- Ekspor backup terenkripsi.
- Impor/restore dengan validasi.
- Hapus data dengan konfirmasi kuat.
- Kebijakan privasi dan ketentuan penggunaan.
- Tidak perlu menu login/logout jika tidak ada akun.

## 11.2 Bahasa

Bahasa default: **Bahasa Indonesia**.

Pilihan yang dapat dikembangkan:

- Indonesia
- Jawa
- Sunda
- Betawi
- Minangkabau
- Batak Toba
- Bali
- Bugis
- Madura
- Aceh
- Banjar

Ketentuan:

- Pengguna memilih bahasa sendiri.
- Jangan menebak bahasa/etnis dari lokasi GPS.
- Simpan terjemahan dalam file terpisah.
- Minta peninjauan penutur asli untuk bahasa daerah.
- Jangan menyatakan bahasa lengkap sebelum seluruh string ditinjau.
- Gunakan fallback Bahasa Indonesia.

## 11.3 Tampilan dan notifikasi

- Dark/light/system theme.
- Ukuran teks.
- Reduced motion dan mode hemat baterai.
- Suara/getaran notifikasi.
- Pengingat salat, qadha, dan tabungan opsional.
- Waktu tenang.
- Izin notifikasi diminta pada konteks yang tepat.

## 11.4 Lokasi dan jadwal

- Izin lokasi.
- Pilih lokasi manual.
- Metode perhitungan jadwal.
- Zona waktu.
- Uji jadwal dan notifikasi.

---

# 12. Barcode dan QR Scanner

- Minta izin kamera hanya saat pengguna memulai scan dan jelaskan alasannya.
- Dukung QR dan format barcode umum sesuai library.
- Tampilkan hasil scan sebelum tindakan apa pun.
- Jika hasil berupa URL, tampilkan domain dan alamat lengkap.
- Pengguna harus menekan **Buka tautan** secara sadar.
- Jangan auto-open URL hasil scan.
- Tolak skema `javascript:`, `data:`, `file:`, dan protokol yang tidak didukung.
- Izinkan hanya `https:` secara default; `http:` dapat diberi peringatan kuat atau ditolak sesuai kebijakan keamanan.
- Validasi dan normalisasi URL; cegah open redirect bila ada navigasi internal.
- Sediakan salin, riwayat opsional, hapus riwayat, dan flash jika tersedia.
- Sediakan input manual jika kamera tidak tersedia.
- Jangan mengunggah gambar kamera ke server.

---

# 13. Izin dan integrasi Android

- Minta izin lokasi, kamera, dan notifikasi hanya saat fitur memerlukannya.
- Jelaskan manfaat sebelum dialog izin sistem.
- Tangani izin ditolak tanpa crash.
- Jangan meminta akses kontak, SMS, telepon, file luas, accessibility service, atau permission lain yang tidak diperlukan.
- Jadwalkan ulang notifikasi setelah reboot/perubahan zona waktu jika plugin mendukung.
- Jelaskan keterbatasan exact alarms dan optimasi baterai Android.
- Uji notifikasi pada perangkat nyata dan versi Android sasaran.
- Gunakan Android Keystore untuk melindungi kunci kriptografi.
- Nonaktifkan debugging WebView dan debuggable build pada rilis produksi.
- Batasi navigasi WebView ke origin yang diharapkan. Link eksternal dibuka melalui browser sistem setelah konfirmasi.
- Jangan izinkan mixed content atau cleartext traffic kecuali ada kebutuhan yang dibuktikan dan disetujui.

---

# 14. Keamanan aplikasi dan standar pengujian

Targetkan praktik **OWASP MASVS** dan **OWASP MASTG** yang relevan. Ini adalah target rekayasa dan pengujian, bukan sertifikasi otomatis atau jaminan bahwa aplikasi pasti lolos audit pihak ketiga.

## 14.1 Secure coding

- Terapkan Content Security Policy yang ketat dan disesuaikan dengan origin yang benar-benar digunakan.
- Hindari `eval`, inline script yang tidak diperlukan, `dangerouslySetInnerHTML` tanpa sanitasi, dan injeksi HTML.
- Validasi seluruh input dan output.
- Cegah XSS, DOM injection, open redirect, insecure deep links, dan URL scheme abuse.
- Gunakan HTTPS/TLS untuk semua koneksi.
- Jangan menaruh secret, private key, service-role key, password, token rahasia, atau signing key di frontend, repository, log, maupun APK.
- Jangan menyimpan access token jangka panjang di LocalStorage.
- Jangan menulis data keuangan mentah ke console/log/crash report.
- Gunakan dependency minimum dan perbarui dependency rentan.
- Tambahkan rate limit hanya pada endpoint server yang memang ada; jangan membuat klaim rate limiting jika aplikasi sepenuhnya lokal.
- Batasi third-party scripts dan trackers. Default: tidak ada analytics/ads tracker.
- Terapkan security headers pada Vercel.
- Pastikan source map produksi tidak membocorkan informasi sensitif.

## 14.2 Android hardening

- Rilis APK harus ditandatangani dengan release keystore yang disimpan aman di luar repository.
- Jangan commit keystore, password, alias, atau signing credentials.
- Gunakan Android Keystore untuk material kunci data.
- Set `android:debuggable="false"` pada build rilis.
- Periksa exported activities/services/receivers; nonaktifkan komponen yang tidak perlu.
- Gunakan `android:allowBackup` dan data extraction rules dengan kebijakan yang sadar privasi. Jangan mencadangkan data sensitif dalam bentuk plaintext.
- Batasi WebView navigation dan file access.
- Jangan mengaktifkan remote debugging pada build produksi.
- Periksa permission final di manifest hasil build, bukan hanya deklarasi plugin.
- Gunakan network security config yang menolak cleartext traffic.
- Jangan mengklaim anti-tamper/root detection sebagai pengganti keamanan data.

## 14.3 Threat model minimum

Analisis setidaknya:

- Perangkat hilang/dipinjam orang lain.
- Pengguna memasang APK yang dimodifikasi atau palsu.
- XSS pada website atau WebView.
- Link QR berbahaya.
- Data LocalStorage dibaca dari origin yang sama.
- Backup tidak terenkripsi.
- Dependency berbahaya atau rentan.
- Kebocoran secret saat build/deploy.
- Kunci enkripsi hilang atau rusak.
- Playlist embed pihak ketiga dan pelacakan lintas situs.

Untuk tiap risiko, dokumentasikan kemungkinan, dampak, mitigasi, dan risiko residual.

## 14.4 Security test pipeline

Jalankan dan dokumentasikan:

1. Secret scanning pada repository dan history yang relevan.
2. Dependency audit/SCA.
3. SAST/lint/typecheck.
4. Unit dan integration tests.
5. Build production web dan APK.
6. Manifest/permission review.
7. APK static analysis menggunakan MobSF atau alat setara.
8. Dynamic testing pada perangkat/emulator Android.
9. Web security testing: CSP, headers, XSS, URL validation, routing, HTTPS.
10. Storage testing: enkripsi, key handling, backup/restore, corrupt data, clear data.
11. Network testing: pastikan fitur offline tidak membuat request tak perlu dan tidak ada data pribadi bocor.
12. Regression test setelah setiap perbaikan.

Kriteria rilis internal:

- Tidak ada temuan Critical/High yang belum ditangani atau secara eksplisit diterima pemilik dengan alasan dan mitigasi.
- Temuan Medium/Low dicatat dengan prioritas dan rencana.
- Tidak ada secret terdeteksi di artefak publik.
- APK ditandatangani dan checksum SHA-256 dipublikasikan.
- Hasil pengujian disertakan dalam laporan rilis.

Jangan pernah menulis “100% aman”, “pasti lolos semua pengujian”, atau “bersertifikat OWASP” tanpa bukti sertifikasi resmi.

---

# 15. Struktur data lokal

Tidak perlu membuat tabel Supabase pada versi awal. Gunakan key namespace dan schema version yang jelas, misalnya:

- `islamic_streak:meta`
- `islamic_streak:prayer_logs`
- `islamic_streak:streaks`
- `islamic_streak:qadha`
- `islamic_streak:finance_encrypted`
- `islamic_streak:savings_encrypted`
- `islamic_streak:budgets_encrypted`
- `islamic_streak:playlists`
- `islamic_streak:stories_progress`
- `islamic_streak:preferences`
- `islamic_streak:scan_history`

Ketentuan:

- Setiap record memiliki ID unik, createdAt, updatedAt, dan schema version bila relevan.
- Gunakan operasi update yang aman dan hindari race condition antar komponen.
- Validasi data saat load; data corrupt tidak boleh membuat aplikasi crash.
- Lakukan migrasi versi dengan backup sementara dan rollback jika gagal.
- Jangan menyimpan data yang tidak dibutuhkan.
- Jangan menyimpan seluruh data keuangan dalam bentuk plaintext.
- Buat tes untuk import/export, migrasi, enkripsi/dekripsi, dan pemulihan.

---

# 16. Arsitektur dan kualitas kode

- Pisahkan UI, domain/business logic, storage, native integrations, dan external providers.
- Gunakan repository/service layer untuk LocalStorage agar mudah dites dan diganti.
- Pisahkan modul salat, qadha, finance, playlist, stories/audio, scanner, donation, settings, download modal, dan mascot.
- Hindari satu file JavaScript raksasa.
- Gunakan TypeScript strict mode bila stack mendukung.
- Tangani loading, empty, offline, permission denied, error, dan success state.
- Jangan menampilkan stack trace atau detail internal kepada pengguna.
- Tambahkan unit test untuk streak, qadha, saldo, tabungan, schema migration, encryption, URL validation, dan pemutar cerita.
- Sediakan dokumentasi setup lokal, test, build web, build APK, signing, deploy Vercel, release, backup/restore, dan troubleshooting.

Contoh struktur direktori (boleh disesuaikan dengan framework):

```text
src/
  app/
  components/
    comic-ui/
    mascot-dove/
    download-modal/
  features/
    home/
    prayer/
    qadha/
    finance/
    playlists/
    stories/
    scanner/
    donation/
    settings/
  services/
    storage/
    crypto/
    prayer-times/
    spotify/
    audio/
    notifications/
  native/
  content/
    stories/
    translations/
  styles/
  tests/
public/
  assets/
  audio/
  icons/
android/
capacitor.config.*
vercel.json
.env.example
README.md
```

---

# 17. Pengujian dan kriteria penerimaan

Aplikasi belum selesai hanya karena tampilannya sudah dibuat.

## 17.1 Website dan popup download

- Website berjalan di Vercel dengan HTTPS.
- Tombol Unduh Aplikasi berada di pojok kanan atas.
- Popup terbuka dan tertutup dengan benar.
- Kartu fitur dapat di-scroll dan di-swipe.
- Popup dapat dioperasikan dengan keyboard dan screen reader.
- Popup responsif di Android dan desktop.
- Tombol unduh hanya aktif jika APK benar-benar tersedia.
- File APK dapat diunduh dan checksum cocok.
- Panduan sideload tidak menyuruh mematikan Play Protect.

## 17.2 Salat dan qadha

- Jadwal sesuai lokasi/tanggal/metode.
- Lokasi manual berfungsi.
- Checklist lima salat dapat ditandai dan dibatalkan.
- Streak mengikuti aturan 5/5.
- Qadha terpisah dan tidak terhapus otomatis.
- Riwayat tetap ada setelah restart aplikasi.

## 17.3 Keuangan dan storage

- Pemasukan/pengeluaran manual tersimpan.
- Saldo dan ringkasan dihitung benar.
- Target tabungan dan kontribusi tercatat benar.
- Data sensitif terenkripsi sebelum disimpan.
- Kunci tidak tersimpan plaintext di LocalStorage.
- Backup terenkripsi dapat dipulihkan.
- Data corrupt/quota error ditangani tanpa crash atau kehilangan diam-diam.

## 17.4 Playlist

- URL Spotify yang valid dikenali.
- Playlist tersimpan lokal.
- Embed hanya menggunakan sumber resmi.
- Fallback jelas saat embed gagal.
- Metadata playlist tetap tampil offline.
- Tidak ada pengunduhan audio Spotify/YouTube.

## 17.5 Cerita dan audio

- Setiap cerita memiliki referensi yang dapat diperiksa.
- Tidak ada visualisasi figur nabi.
- Play/pause/resume/seek berfungsi sesuai platform.
- Putar otomatis mengikuti izin dan aturan autoplay.
- Cerita yang dibundel dapat dibaca offline.
- Audio offline hanya tersedia jika file narasi legal tersedia atau TTS lokal mendukung.
- Progress dan bookmark tersimpan.

## 17.6 Scanner dan izin

- Kamera meminta izin pada saat dibutuhkan.
- QR/barcode dapat dibaca.
- URL ditampilkan sebelum dibuka.
- Skema berbahaya ditolak.
- Tidak ada auto-open.

## 17.7 Android dan offline

- APK debug dan release berhasil dibangun.
- APK release ditandatangani.
- Aplikasi tetap terbuka tanpa internet.
- Fitur lokal tetap bekerja setelah force-stop dan restart.
- Data tetap ada setelah update APK yang normal.
- Permission manifest sudah ditinjau.
- Notifikasi, lokasi, kamera, audio, dan Keystore diuji di perangkat nyata.

## 17.8 Keamanan

- SAST, SCA, secret scan, dan APK scan dijalankan.
- Tidak ada secret dalam repository publik atau APK.
- CSP dan security headers aktif.
- WebView membatasi navigasi dan debugging produksi nonaktif.
- Data finansial tidak bocor ke log/network.
- Semua temuan keamanan memiliki status dan bukti retest.

---

# 18. Tahapan pengerjaan

**Tahap 1 — Audit dan fondasi**

- Audit repository yang sudah ada sebelum mengubah apa pun.
- Audit struktur, dependency, kualitas kode, dan fitur yang sudah berfungsi.
- Pertahankan fitur salat, streak, dan qadha yang sudah berjalan.
- Buat rencana migrasi dan backup.

**Tahap 2 — Design system dan website**

- Terapkan comic 3D design system.
- Buat maskot merpati putih interaktif dan fallback ringan.
- Buat landing page, header, tombol unduh pojok kanan atas, modal fitur scroll/swipe, dan halaman instalasi.
- Deploy preview ke Vercel.

**Tahap 3 — Local-first foundation**

- Implementasikan StorageService LocalStorage dengan schema version.
- Implementasikan enkripsi data sensitif dan pengelolaan kunci Android/web.
- Implementasikan backup/restore dan migrasi.
- Uji mode offline.

**Tahap 4 — Salat, streak, qadha**

- Implementasikan jadwal, cache, checklist, streak, kalender, qadha, dan pengingat.
- Jalankan tes domain logic.

**Tahap 5 — Keuangan**

- Implementasikan pemasukan/pengeluaran manual, tabungan, anggaran, ringkasan, dan ekspor.
- Status pemasukan otomatis tetap Belum terhubung sampai provider resmi tersedia.

**Tahap 6 — Playlist**

- Implementasikan import URL Spotify, embed resmi, playlist tersimpan, dan fallback.
- Uji browser dan Android WebView.

**Tahap 7 — Cerita dan audio**

- Bangun katalog cerita yang bersumber.
- Tambahkan narasi audio/TTS, kontrol, bookmark, dan dukungan offline sesuai aset yang tersedia.
- Minta peninjauan konten sebelum publikasi.

**Tahap 8 — Scanner, donasi, pengaturan**

- Implementasikan scanner aman.
- Pasang QRIS setelah file resmi diterima.
- Implementasikan bahasa, tema, notifikasi, privasi, dan pengaturan.

**Tahap 9 — Android packaging dan hardening**

- Konfigurasi Capacitor dan permission minimum.
- Terapkan Keystore, WebView hardening, release signing, dan build pipeline.
- Uji APK pada perangkat Android nyata.

**Tahap 10 — Security QA dan rilis**

- Jalankan seluruh pengujian.
- Perbaiki temuan.
- Build APK release, hitung SHA-256, publikasikan file dan catatan rilis.
- Deploy website production ke Vercel.
- Dokumentasikan perangkat/versi Android yang diuji, hasil test, risiko residual, dan blocker.

---

# 19. Informasi yang harus diminta dari pemilik aplikasi

Minta hanya ketika tahap terkait akan dikerjakan. Jangan mengarang:

- Repository GitHub yang akan digunakan dan branch production.
- Domain Vercel yang akan dihubungkan.
- QRIS DANA Bisnis asli.
- Logo/ikon final jika pemilik memiliki aset khusus.
- File audio cerita yang dimiliki/dilisensikan atau persetujuan menggunakan TTS.
- Referensi sumber cerita dan peninjau konten agama.
- Nama developer dan informasi kontak untuk halaman rilis.
- Keputusan final tentang metode passphrase/lock untuk versi website.
- Release signing keystore harus dibuat dan disimpan oleh pemilik/developer secara aman; jangan meminta pemilik mengirim password keystore melalui chat atau menaruhnya di repository.

Jika informasi belum tersedia, lanjutkan bagian lain dan tampilkan **Menunggu konfigurasi**.

---

# 20. Aturan wajib untuk AI coding agent

1. Mulai dengan audit repository, jangan langsung menimpa atau membuat ulang proyek.
2. Implementasikan fitur nyata, bukan mockup saja.
3. Jangan menghapus fitur lama tanpa persetujuan.
4. Jangan membuat data, API, QRIS, hadis, kisah, audio, atau status transaksi palsu.
5. Jangan mengarang domain, repository, kredensial, API key, atau hasil pengujian.
6. Jangan menaruh secret, signing key, atau password di frontend/repository/APK.
7. Jangan mengambil audio Spotify/YouTube atau menampilkan lirik tanpa izin.
8. Jangan menggambarkan para nabi.
9. Jangan mengklaim aplikasi 100% offline: playlist streaming dan layanan eksternal memerlukan internet.
10. Jangan mengklaim aplikasi 100% aman atau pasti lolos audit. Laporkan bukti pengujian dan risiko residual.
11. Jangan mengklaim APK tersedia sebelum build dan unduhan benar-benar diverifikasi.
12. Setelah setiap tahap, laporkan file yang berubah, tes yang dijalankan, hasil, temuan keamanan, dan blocker.
13. Jaga aplikasi ringan, hemat baterai, aksesibel, dan nyaman digunakan satu tangan.
14. Jika ada batasan API, lisensi, browser, WebView, atau Android, jelaskan dan tawarkan fallback legal.
15. Prioritaskan privasi dan transparansi kepada pengguna.

---

# Hasil akhir yang diharapkan

Hasilkan **Islamic Streak** sebagai website Vercel dan Android APK dengan identitas comic 3D, maskot merpati putih interaktif, fitur ibadah, qadha, keuangan, playlist Spotify melalui embed resmi, cerita para nabi dengan audio, scanner, donasi, serta penyimpanan lokal yang dilindungi.

Website harus memiliki tombol **Unduh Aplikasi** di pojok kanan atas. Popup unduh menampilkan informasi versi dan kartu fitur yang bisa di-scroll atau di-swipe. APK harus dapat dipasang melalui sideload dengan panduan yang aman.

Fitur inti harus tetap berjalan offline setelah aset/data terkait tersedia. Data pribadi disimpan di perangkat; data sensitif dienkripsi dan kunci dilindungi sesuai kemampuan platform. Website di-deploy ke Vercel melalui repository GitHub yang dipilih pemilik.

**Mulai dari audit repository. Lanjutkan bertahap, uji setiap fitur, dan laporkan hasil nyata. Jangan mengklaim selesai sebelum seluruh kriteria penerimaan yang relevan lulus.**
>>>>>>> 4623ddb53923401fcbd57a15eff20b37af029e87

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

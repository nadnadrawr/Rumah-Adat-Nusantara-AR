# Rumah Adat Nusantara AR — Kartu Edukasi Interaktif

Versi adaptasi dari proyek UTS **Rumah Adat Nusantara VR** menjadi **Augmented Reality (AR) berbasis kartu untuk edukasi**, sesuai studi kasus Project B/PB-01. Proyek UTS asli tidak diubah.

## Yang sudah tersedia

- **4 kartu edukasi**: Joglo (01), Gadang (02), Baduy (03), Honai (04).
- **Pelacakan keempat kartu** melalui berkas `assets/cards/targets.mind` yang *sudah dikompilasi* dari gambar kartu terlampir. Urutan target: Joglo=0, Gadang=1, Baduy=2, Honai=3.
- **Kamera belakang HP** untuk mengenali kartu dan menampilkan model 3D mengikuti posisi kartu nyata.
- **Interaksi**: putar model ke kiri/kanan, perbesar model 1,45× atau kembalikan ke ukuran awal dengan tombol Zoom, baca informasi sejarah/karakteristik, dan pindai kartu berbeda. Tiga kontrol objek ditampilkan dalam satu baris; tombol **Pelajari rumah** berada satu baris penuh di bawahnya.
- **Tipografi**: Inter sebagai font UI dan judul utama, Relationship of Melodrame sebagai aksen kata *Nusantara*. Ukuran/padding antarelemen menggunakan jarak konsisten; titik-titik dekoratif pada kartu telah dihapus.
- **Tampilan terbaru**: judul dan tombol di tengah; empat kartu hijau ditampilkan dalam grid diam, sedikit redup pada desktop dan membesar serta menjadi terang secara halus ketika diarahkan kursor atau difokuskan dengan keyboard. Pada ponsel kartu tetap jelas dalam susunan dua kolom. Teks nomor kartu tanpa pemisah garis miring. Pada halaman kartu, tautan kembali memakai panah di kiri atas.
- **Aset UTS digunakan ulang**: model Gadang dan Baduy asli; Joglo disusun dari bentuk dasar A-Frame seperti proyek awal.
- **Model Honai dioptimalkan** dari ±55 MB menjadi ±8,8 MB melalui penyederhanaan mesh Blender. Berkas model asli tetap ada dalam ZIP UTS terpisah.
- **Kartu siap cetak** melalui `cards.html`, berikut PNG kartu masing-masing.
- **PDF A4 satu lembar** tersedia sebagai `Kartu_AR_Rumah_Adat_A4.pdf` (empat kartu dalam dua kolom).

## Menjalankan aplikasi

> **Penting:** Kamera pada browser memerlukan **HTTPS** atau **localhost**. Membuka `index.html` langsung dari File Explorer (`file://`) tidak cukup. Pada HP lain di jaringan lokal, alamat `http://192.168...` biasa juga tidak memenuhi persyaratan kamera.

**Cara cepat di komputer (uji awal):**

1. Buka terminal di folder ini.
2. Jalankan `python -m http.server 8000` atau `python3 -m http.server 8000`. Jika Windows menolak port 8000 (WinError 10013), coba `python -m http.server 8765 --bind 127.0.0.1`.
3. Buka `http://localhost:8000` di browser.
4. Kunjungi `http://localhost:8000/cards.html` pada jendela/perangkat lain untuk menampilkan kartu.

**Untuk uji di HP:**

1. Unggah **seluruh folder** aplikasi sebagai situs statis ke penyedia hosting HTTPS seperti GitHub Pages, Netlify, atau Cloudflare Pages.
2. Buka alamat HTTPS di Chrome Android / Safari iPhone.
3. Tekan **Mulai Pindai Kartu**, lalu izinkan penggunaan kamera.
4. Cetak kartu dari menu **Kartu AR**, atau tampilkan halaman kartu pada laptop/HP kedua.
5. Arahkan kamera hingga satu kartu terlihat utuh; objek 3D muncul mengikuti permukaan kartu.
6. Gunakan tombol putar dan **Pelajari rumah**. Coba kartu lain untuk mengganti objek.

**Tips:** sediakan cahaya cukup, hindari pantulan layar/kertas, dan gunakan gambar kartu asli tanpa mengubah crop atau tata letaknya. Jika kartu dicetak terlalu kecil, coba mendekatkan kamera sampai detail rumah terlihat.

## Struktur penting

| Berkas | Fungsi |
|---|---|
| `index.html` | Scene AR dengan empat target gambar dan tampilan kamera. |
| `app.js` | Deteksi target, pengelolaan model 3D, UI, dan informasi edukasi. |
| `style.css` | Tampilan responsif untuk smartphone. |
| `cards.html` | Galeri, unduh PNG, dan pencetakan empat kartu A4. |
| `assets/cards/kartu_*.png` | Gambar kartu yang **harus cocok** dengan target kompilasi. |
| `assets/cards/targets.mind` | File target MindAR yang terkompilasi dari keempat gambar kartu. |
| `assets/models/*.glb` | Model 3D rumah dari UTS (Honai versi mobile). |
| `vendor/` | A-Frame 1.6.0 dan MindAR 1.2.5 untuk menjalankan AR tanpa bergantung pada CDN. |

## Pemetaan dengan PB-01

| Bagian laporan dosen | Penerapan dalam aplikasi |
|---|---|
| Judul / deskripsi / manfaat | Media pembelajaran rumah adat Indonesia dengan kartu interaktif AR. |
| Cara kerja umum | Kamera menerima citra, MindAR mengenali kartu, A-Frame memunculkan rumah 3D serta informasi. |
| Storyboard | Beranda → mulai → izin kamera → pindai kartu → model AR → info → ganti kartu / selesai. |
| Context persona | Misal siswa SMP yang mempelajari keberagaman rumah adat dengan smartphone. |
| Kebutuhan fungsional | Izin kamera, pendeteksian empat kartu, pemunculan model 3D, rotasi model, info edukasi, pindah kartu, keluar. |
| User Flow / System Flow | Alur pengguna dan alur sistem mengikuti interaksi kamera-kartu-model, bukan lagi navigasi panorama VR. |
| Reality Sequence | Interaksi dunia nyata (kartu, kamera) → pengenalan target digital → overlay objek virtual 3D. |

Untuk PB-01 tetap diperlukan bagian **daftar anggota/peran, one slide profil anggota, pembagian tugas/jadwal, dan dokumentasi rapat tim**, karena itu merupakan bagian penilaian laporan yang tidak tersedia di kode aplikasi.

## Batasan & pengujian

- Ini adalah **prototipe fungsional WebAR**, bukan aplikasi Unity/Vuforia native. Gunakan hanya bila dosen tidak mewajibkan framework tertentu.
- Pelacakan image target telah dikompilasi untuk empat kartu; hasil visual AR dan kelancaran kamera tetap **perlu diuji langsung pada HP nyata**.
- Card/image tracking tetap membutuhkan izin kamera serta browser yang mendukung WebGL dan kamera.
- Model Honai dioptimalkan otomatis melalui Blender; periksa detail hasilnya saat pengujian di smartphone.
- Gambar rumah dari panorama UTS adalah aset edukasi yang dipakai kembali, bukan foto dokumentasi lapangan.
- Desain kartu dan `assets/cards/targets.mind` adalah satu set yang saling sesuai; desain kartu versi lama tidak otomatis dapat dipakai bersama target baru.
- Berkas font Relationship of Melodrame yang diberikan pengguna menyertakan `assets/fonts/Agreement.txt` dengan ketentuan **personal use only**. Periksa perizinannya sebelum penggunaan promosi/komersial atau distribusi publik.

## Lisensi dependensi

Library sumber terbuka yang disertakan: A-Frame (`https://aframe.io/`) dan MindAR (`https://github.com/hiukim/mind-ar-js`).

Dokumentasi teknis MindAR: `https://hiukim.github.io/mind-ar-js-doc/`.

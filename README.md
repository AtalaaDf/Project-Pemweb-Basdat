# 🛍️ Digimart

### Sistem Informasi Penjualan Online

Digimart adalah website penjualan online yang dibuat oleh kelompok kami untuk memenuhi tugas mata kuliah Pemrograman Web dan Basis Data.

Melalui website ini, pengguna dapat melihat katalog dan informasi produk serta melakukan pemesanan. Selain itu, tersedia halaman admin yang digunakan untuk mengelola data pelanggan, kategori, produk, pesanan, pembayaran, dan laporan penjualan.

---

## Daftar Isi

1. [Deskripsi Proyek](#deskripsi-proyek)
2. [Fitur Utama](#fitur-utama)
3. [Arsitektur Proyek](#arsitektur-proyek)
4. [Teknologi yang Digunakan](#teknologi-yang-digunakan)
5. [Prasyarat](#prasyarat)
6. [Instalasi dan Konfigurasi](#instalasi-dan-konfigurasi)
7. [Menjalankan Proyek](#menjalankan-proyek)
8. [Struktur Database](#struktur-database)
9. [Dokumentasi Fitur](#dokumentasi-fitur)
10. [Catatan Pengembangan](#catatan-pengembangan)
11. [Anggota Kelompok](#anggota-kelompok)

---

## Deskripsi Proyek

Digimart merupakan website penjualan online yang terdiri dari dua bagian utama:

- **Frontend (Fe):** Bagian website yang digunakan oleh pengunjung. Di dalamnya terdapat halaman beranda, katalog produk, detail produk, kontak, dan pemesanan.
- **Backend (Be):** Bagian yang menangani pengelolaan data dan administrasi website. Backend dikembangkan menggunakan PHP Native dan MySQLi.

Frontend dan backend memiliki fungsi yang berbeda, tetapi saling terhubung untuk menjalankan sistem penjualan Digimart.

---

## Fitur Utama

### 1. Frontend (User)

| Fitur | Keterangan |
|---|---|
| Beranda | Menampilkan halaman utama Digimart |
| Katalog Produk | Menampilkan daftar produk yang tersedia |
| Detail Produk | Menampilkan informasi produk secara lengkap |
| Kontak | Menampilkan informasi kontak |
| Pemesanan | Halaman untuk melakukan pemesanan produk |

### 2. Backend (Admin)

| Fitur | Keterangan |
|---|---|
| Dashboard | Menampilkan ringkasan informasi penjualan |
| Pelanggan | Menambah, melihat, mengubah, dan menghapus data pelanggan |
| Kategori | Menambah dan mengelola kategori produk |
| Produk | Mengelola data produk |
| Pesanan | Mengelola data pesanan |
| Pembayaran | Mengelola data pembayaran |
| Laporan | Menampilkan ringkasan laporan penjualan |

---

## Arsitektur Proyek

Repository Digimart dibagi menjadi dua folder utama, yaitu `Fe/` dan `Be/`. Folder `Fe/` berisi file frontend, sedangkan `Be/` berisi file backend.

### Struktur Frontend

```text
Fe/
├── admin/
│   ├── dashboard.html
│   ├── kategori.html
│   ├── laporan.html
│   ├── pelanggan.html
│   ├── pembayaran.html
│   ├── pesanan.html
│   └── produk.html
│
├── assets/
│   ├── css/
│   │   └── custom.css
│   │
│   └── js/
│       ├── admin/
│       ├── core/
│       └── pages/
│
├── detail-produk.html
├── index.html
├── katalog.html
├── kontak.html
├── pesan.html
└── test-komponen.html
```

**Keterangan folder:**

- `admin/` berisi halaman pengelolaan data untuk admin.
- `assets/css/` berisi file CSS untuk mengatur tampilan website.
- `assets/js/admin/` berisi JavaScript untuk halaman admin.
- `assets/js/core/` berisi fungsi-fungsi utama yang digunakan aplikasi.
- `assets/js/pages/` berisi JavaScript untuk halaman frontend.

### Struktur Backend

```text
Be/
├── admin/
│   └── index.php
│
├── api/
│   ├── cors.php
│   ├── dashboard.php
│   ├── kategori.php
│   ├── laporan.php
│   ├── pelanggan.php
│   ├── pembayaran.php
│   ├── pesanan.php
│   └── produk.php
│
├── assets/
│   ├── css/
│   │   ├── custom.css
│   │   └── style.css
│   │
│   └── js/
│       ├── api.js
│       ├── cart.js
│       ├── config.js
│       ├── format.js
│       ├── script.js
│       ├── ui.js
│       └── validate.js
│
├── config/
│   └── koneksi.php
│
├── includes/
│   ├── footer.php
│   └── header.php
│
├── kategori/
│   ├── edit.php
│   ├── form.php
│   ├── hapus.php
│   ├── index.php
│   └── tambah.php
│
├── pelanggan/
├── pembayaran/
├── pesanan/
├── produk/
│
├── database.sql
├── index.php
└── README.txt
```

Folder `kategori/`, `pelanggan/`, `pembayaran/`, `pesanan/`, dan `produk/` digunakan untuk menangani pengelolaan data masing-masing bagian. File di dalam modul tersebut digunakan untuk menampilkan, menambahkan, mengubah, dan menghapus data.

Sementara itu, folder `api/` berisi file PHP yang menangani kebutuhan data seperti dashboard, kategori, laporan, pelanggan, pembayaran, pesanan, dan produk.

---

## Teknologi yang Digunakan

Berikut teknologi yang digunakan dalam pengembangan Digimart:

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Membuat struktur halaman website |
| CSS3 | Mengatur tampilan website |
| JavaScript | Menambahkan interaksi pada halaman |
| PHP Native | Menangani proses backend |
| MySQLi | Menghubungkan PHP dengan database |
| MySQL/MariaDB | Menyimpan dan mengelola data |
| Bootstrap 5 | Membantu pembuatan tampilan backend |
| phpMyAdmin | Mengelola database melalui browser |
| XAMPP/Laragon | Menjalankan server lokal |
| Git & GitHub | Menyimpan kode dan mengelola perubahan proyek |

**Catatan:** Bootstrap 5 menggunakan CDN, sehingga koneksi internet diperlukan agar file CSS dan JavaScript dapat dimuat.

---

## Prasyarat

Sebelum menjalankan proyek, siapkan beberapa aplikasi berikut:

- PHP
- MySQL atau MariaDB
- Apache Web Server
- XAMPP atau Laragon
- phpMyAdmin
- Web browser
- Git (opsional, jika ingin melakukan clone repository)

---

## Instalasi dan Konfigurasi

### 1. Clone Repository

Buka terminal atau Command Prompt, lalu jalankan perintah berikut:

```bash
git clone https://github.com/AtalaaDf/Project-Pemweb-Basdat.git
```

Setelah selesai, masuk ke folder proyek:

```bash
cd Project-Pemweb-Basdat
```

### 2. Pindahkan Folder Proyek

Jika menggunakan XAMPP, letakkan folder proyek di dalam:

```text
C:\xampp\htdocs\Project-Pemweb-Basdat
```

Jika menggunakan Laragon, letakkan folder proyek di dalam:

```text
D:\laragon\www\Project-Pemweb-Basdat
```

### 3. Jalankan XAMPP

Buka XAMPP Control Panel, kemudian jalankan:

- Apache
- MySQL

Pastikan kedua layanan tersebut sudah aktif sebelum membuka website.

### 4. Import Database

File database Digimart tersedia di dalam folder `Be/` dengan nama `database.sql`.

Cara import database melalui phpMyAdmin:

1. Buka browser.
2. Masuk ke `http://localhost/phpmyadmin`.
3. Pilih menu **Import**.
4. Klik **Choose File**.
5. Pilih file `Be/database.sql` dari folder proyek.
6. Klik **Import** atau **Go**.
7. Tunggu sampai proses import selesai.

### 5. Atur Koneksi Database

Buka file berikut melalui VS Code:

```text
Be/config/koneksi.php
```

Periksa pengaturan koneksi database. Konfigurasi default yang digunakan adalah:

| Pengaturan | Nilai |
|---|---|
| Host | `localhost` |
| Username | `root` |
| Password | Kosong |
| Database | `penjualan_online` |

Jika konfigurasi MySQL/MariaDB di komputer berbeda, sesuaikan nilainya pada file `koneksi.php`.

---

## Menjalankan Proyek

Setelah database berhasil di-import dan koneksi sudah diatur, Digimart dapat dijalankan melalui browser.

Pastikan Apache dan MySQL masih dalam keadaan aktif, kemudian buka alamat berikut:

**Frontend:**

```text
http://localhost/Project-Pemweb-Basdat/Fe/
```

**Backend:**

```text
http://localhost/Project-Pemweb-Basdat/Be/
```

Alamat tersebut digunakan jika folder proyek disimpan di dalam `htdocs` XAMPP. Jika menggunakan Laragon, sesuaikan dengan lokasi folder proyek.

---

## Struktur Database

Digimart menggunakan MySQL/MariaDB untuk menyimpan data yang dibutuhkan dalam proses penjualan. Database dapat dikelola melalui phpMyAdmin.

File database berada di:

```text
Be/database.sql
```

### Tabel yang Digunakan

| Nama Tabel | Keterangan |
|---|---|
| `pelanggan` | Menyimpan data pelanggan |
| `kategori` | Menyimpan kategori produk |
| `produk` | Menyimpan data produk |
| `pesanan` | Menyimpan data pesanan |
| `pembayaran` | Menyimpan data pembayaran |

### Relasi Antar Tabel

Beberapa ketentuan relasi yang digunakan dalam database:

- Satu pesanan menyimpan satu `id_produk`.
- Satu pesanan dapat memiliki maksimal satu data pembayaran (`1:0..1`).
- Data pelanggan atau produk yang masih digunakan dalam pesanan tidak dapat dihapus.
- Jika kategori dihapus, nilai `id_kategori` pada produk yang terkait akan menjadi `NULL`.

### Urutan Pengisian Data

Agar data yang dimasukkan saling terhubung dengan benar, pengisian data dilakukan dengan urutan berikut:

1. Tambahkan data pelanggan.
2. Tambahkan kategori produk.
3. Tambahkan produk.
4. Buat pesanan menggunakan data pelanggan dan produk yang sudah tersedia.
5. Tambahkan pembayaran berdasarkan pesanan yang telah dibuat.

---

## Dokumentasi Fitur

### Frontend (User)

Bagian frontend berisi halaman yang dapat diakses oleh pengunjung website.

| Halaman | Keterangan |
|---|---|
| Beranda | Halaman utama Digimart |
| Katalog Produk | Halaman untuk melihat daftar produk |
| Detail Produk | Halaman informasi produk yang dipilih |
| Kontak | Halaman informasi kontak |
| Pemesanan | Halaman untuk melakukan pemesanan produk |

### Backend (Admin)

Bagian backend digunakan untuk mengelola data yang berkaitan dengan aktivitas penjualan.

| Modul | Keterangan |
|---|---|
| Dashboard | Melihat ringkasan penjualan |
| Pelanggan | Mengelola data pelanggan |
| Kategori | Mengelola kategori produk |
| Produk | Mengelola data produk |
| Pesanan | Mengelola transaksi pesanan |
| Pembayaran | Mengelola pembayaran |
| Laporan | Melihat laporan penjualan |

---

## Catatan Pengembangan

Proyek Digimart dibuat sebagai bagian dari pembelajaran mata kuliah Pemrograman Web dan Basis Data. Pengembangan dilakukan menggunakan PHP, JavaScript, CSS, dan MySQL/MariaDB.

Untuk pengembangan selanjutnya, masih terdapat beberapa fitur yang dapat ditambahkan, seperti:

- Login dan pengaturan hak akses pengguna.
- CSRF token untuk keamanan formulir.
- Upload gambar produk.
- Cetak invoice pesanan.
- Integrasi payment gateway.

---

## Anggota Kelompok

Proyek Digimart dikerjakan secara berkelompok oleh:

| No. | Nama | NIM |
|---|---|---|
| 1 | Nayla Sahara | `09021182530032` |
| 2 | M. Atala Daffa Alfaris | `09021282530070` |
| 3 | Sabil Alaudin | `09021382530121` |

---

**Digimart | Sistem Informasi Penjualan Online**

*Proyek mata kuliah Pemrograman Web dan Basis Data.*
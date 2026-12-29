# Harianku

Catatan gaya hidup harian yang rasanya seperti menu game. Setiap hari adalah satu lantai menara, dan bulannya makin penuh setiap kali catatan diisi.

Project ini dibuat untuk belajar Vue dan Nuxt.

![Halaman Hari ini](docs/hari-ini.png)

![Halaman Kalender](docs/kalender.png)

_Gambar memakai data contoh._

## Fitur

- Mencatat olahraga, tidur, mood, me time, minum air, dan makan
- Fase bulan yang mengikuti kelengkapan catatan hari itu
- Menara satu lantai per hari, dengan satu jendela untuk tiap kategori
- Kalender fase bulan dengan ringkasan bulanan
- Mengisi atau memperbaiki catatan hari sebelumnya
- Tampilan berubah hijau pada pukul 00.00 sampai 05.00, lengkap dengan animasinya
- Catatan tersimpan otomatis di browser

## Dibuat dengan

- Nuxt 4 dan Vue 3
- SVG dan CSS tanpa library tampilan

## Menjalankan

```bash
npm install
npm run dev
```

Lalu buka http://localhost:3000.

## Struktur folder

| Folder            | Isi                                               |
| ----------------- | ------------------------------------------------- |
| `app/pages`       | Halaman hari ini, kalender, dan detail hari       |
| `app/layouts`     | Bingkai halaman: langit, air, dan menu atas       |
| `app/components`  | Bulan, menara, menu, dan animasi pergantian waktu |
| `app/composables` | Data catatan yang dipakai bersama                 |
| `app/utils`       | Hitungan tanggal, tidur, dan kategori             |

## Penyimpanan data

Catatan disimpan di `localStorage` browser dan tidak dikirim ke mana pun. Kalau data browser dihapus, catatannya ikut hilang.

## Rencana berikutnya

- [ ] Backend dan database
- [ ] Login
- [ ] Versi online

# Harianku

Catatan gaya hidup harian: olahraga, tidur, mood, dan me time. Setiap hari digambar sebagai bunga dengan 4 kelopak, dan kelopaknya berwarna kalau catatannya diisi.

Project ini dibuat untuk belajar Vue dan Nuxt.

<p>
  <img src="docs/hari-ini.png" alt="Halaman Hari ini" width="280">
  <img src="docs/kalender.png" alt="Halaman Kalender" width="280">
</p>

_Gambar memakai data contoh._

## Fitur

- Mencatat olahraga, tidur, mood, dan me time
- Menghitung lama tidur, termasuk yang melewati tengah malam
- Menyimpan catatan otomatis di browser
- Kalender bulanan yang bisa dipindah bulannya
- Halaman detail untuk setiap tanggal

## Dibuat dengan

- Nuxt 4
- Vue 3

## Menjalankan

```bash
npm install
npm run dev
```

Lalu buka http://localhost:3000.

## Struktur folder

| Folder            | Isi                                         |
| ----------------- | ------------------------------------------- |
| `app/pages`       | Halaman hari ini, kalender, dan detail hari |
| `app/components`  | Kartu tiap kategori dan bunga kalender      |
| `app/composables` | Data catatan yang dipakai bersama           |

## Penyimpanan data

Catatan disimpan di `localStorage` browser dan tidak dikirim ke mana pun. Kalau data browser dihapus, catatannya ikut hilang.

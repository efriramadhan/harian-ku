export const daftarKategori = [
    { nama: 'Olahraga', terisi: (isi) => isi.durasi > 0 },
    { nama: 'Tidur', terisi: (isi) => Boolean(isi.jamTidur && isi.jamBangun) },
    { nama: 'Mood', terisi: (isi) => Boolean(isi.mood) },
    { nama: 'Me time', terisi: (isi) => isi.meTime.length > 0 },
    { nama: 'Minum air', terisi: (isi) => isi.airMl > 0 },
    { nama: 'Makan', terisi: (isi) => isi.makan.length > 0 },
]

// Berapa kategori yang sudah terisi, dari 0 sampai 6
export function jumlahTerisi(isi) {
    if (!isi) return 0
    return daftarKategori.filter((kategori) => kategori.terisi(isi)).length
}
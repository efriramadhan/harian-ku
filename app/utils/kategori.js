// nilai: angka yang tampil di menu, dan satuannya
// rincian: tulisan kecil yang tampil di kalender
export const daftarKategori = [
    {
        nama: "Olahraga",
        terisi: (isi) => isi.durasi > 0 || isi.olahraga.length > 0,
        nilai: (isi) =>
            isi.durasi === 0 && isi.olahraga.length > 0
                ? [isi.olahraga.length, "jenis"]
                : [isi.durasi, "menit"],
        rincian: (isi) => isi.olahraga.join(", "),
    },
    {
        nama: "Tidur",
        terisi: (isi) => Boolean(isi.jamTidur && isi.jamBangun),
        nilai: (isi) => {
            const menit = hitungTidur(isi.jamTidur, isi.jamBangun);
            return menit === null ? ["Belum", ""] : [`${Math.floor(menit / 60)}j ${menit % 60}m`, ""];
        },
    },
    {
        nama: "Mood",
        terisi: (isi) => Boolean(isi.mood),
        nilai: (isi) => [isi.mood || "Belum", ""],
        rincian: (isi) => isi.ceritaMood,
    },
    {
        nama: "Me time",
        terisi: (isi) => isi.meTime.length > 0,
        nilai: (isi) => [isi.meTime.length, "kegiatan"],
        rincian: (isi) => isi.meTime.join(", "),
    },
    {
        nama: "Minum air",
        terisi: (isi) => isi.airMl > 0,
        nilai: (isi) => [keLiter(isi.airMl), "liter"],
    },
    {
        nama: "Makan",
        terisi: (isi) => isi.makan.length > 0,
        nilai: (isi) => [`${isi.makan.length}/4`, ""],
        rincian: (isi) => isi.makan.join(", "),
    },
];

// Berapa kategori yang sudah terisi, dari 0 sampai 6
export function jumlahTerisi(isi) {
    if (!isi) return 0;
    return daftarKategori.filter((kategori) => kategori.terisi(isi)).length;
}
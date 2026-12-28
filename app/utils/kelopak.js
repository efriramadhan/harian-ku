export function daftarKelopak(isi) {
    return [
        { nama: 'olahraga', warna: '#ff7a68', terisi: isi?.durasi > 0 },
        { nama: 'tidur', warna: '#2f3ea8', terisi: Boolean(isi?.jamTidur && isi?.jamBangun) },
        { nama: 'mood', warna: '#ffc62e', terisi: Boolean(isi?.mood) },
        { nama: 'me time', warna: '#46d19a', terisi: isi?.meTime.length > 0 },
    ]
}
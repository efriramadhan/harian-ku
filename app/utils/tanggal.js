// geserTanggal('2026-12-29', -1) menghasilkan '2026-12-28'
export function geserTanggal(kunci, jumlah) {
    const [tahun, bulan, hari] = kunci.split('-').map(Number)
    return new Date(Date.UTC(tahun, bulan - 1, hari + jumlah)).toISOString().slice(0, 10)
}
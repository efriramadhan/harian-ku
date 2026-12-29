// Berapa hari berturut-turut yang ada catatannya
export function hitungBeruntun(semua, hariIni) {
    // Kalau hari ini belum diisi, hitung mulai dari kemarin
    let tanggal = jumlahTerisi(semua[hariIni]) > 0 ? hariIni : geserTanggal(hariIni, -1)
    let jumlah = 0

    while (jumlahTerisi(semua[tanggal]) > 0) {
        jumlah++
        tanggal = geserTanggal(tanggal, -1)
    }

    return jumlah
}
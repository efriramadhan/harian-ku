const ZONA = 'Asia/Jakarta'

// Hasilnya seperti 2026-12-29
export function tanggalSekarang() {
    return new Date().toLocaleDateString('en-CA', { timeZone: ZONA })
}

// true dari jam 00.00 sampai 04.59
export function cekTengahMalam() {
    const jam = new Date().toLocaleTimeString('en-GB', { timeZone: ZONA }).slice(0, 2)
    return Number(jam) < 5
}

// Hasilnya seperti 00.00
export function jamSekarang() {
    return new Date()
        .toLocaleTimeString('en-GB', { timeZone: ZONA })
        .slice(0, 5)
        .replace(':', '.')
}
function keMenit(jam) {
    const [j, m] = jam.split(':').map(Number)
    return j * 60 + m
}

export function hitungTidur(jamTidur, jamBangun) {
    if (!jamTidur || !jamBangun) return null

    let selisih = keMenit(jamBangun) - keMenit(jamTidur)
    if (selisih < 0) selisih += 24 * 60

    return selisih
}

export function teksDurasi(menit) {
    const jam = Math.floor(menit / 60)
    const sisa = menit % 60

    if (jam === 0) return `${sisa} menit`
    if (sisa === 0) return `${jam} jam`
    return `${jam} jam ${sisa} menit`
}
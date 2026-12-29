const KUNCI = 'harian-ku'

function catatanKosong() {
    return {
        durasi: 0,
        jamTidur: '',
        jamBangun: '',
        mood: '',
        ceritaMood: '',
        meTime: [],
        airMl: 0,
        makan: [],
    }
}

export function useCatatan() {
    // Hasilnya seperti 2026-12-28
    const hariIni = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })

    const semua = useState('catatan', () => ({ [hariIni]: catatanKosong() }))
    const catatan = computed(() => semua.value[hariIni])

    function muat() {
        const tersimpan = JSON.parse(localStorage.getItem(KUNCI) || '{}')
        const hasil = { [hariIni]: catatanKosong() }

        for (const tanggal in tersimpan) {
            hasil[tanggal] = { ...catatanKosong(), ...tersimpan[tanggal] }
        }

        semua.value = hasil
    }

    function simpan() {
        localStorage.setItem(KUNCI, JSON.stringify(semua.value))
    }

    return { hariIni, semua, catatan, muat, simpan }
}
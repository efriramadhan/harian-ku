const KUNCI = 'harian-ku'

function catatanKosong() {
    return {
        durasi: 0,
        olahraga: [],
        jamTidur: '',
        jamBangun: '',
        mood: '',
        ceritaMood: '',
        meTime: [],
        airMl: 0,
        makan: [],
    }
}

export function useCatatan(pilihan) {
    // Hasilnya seperti 2026-12-28
    const hariIni = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })

    // Tanggal yang diisi: dari halaman, atau hari ini kalau tidak ada
    const tanggal = pilihan || inject('tanggal', hariIni)

    const semua = useState('catatan', () => ({}))
    if (!semua.value[tanggal]) semua.value[tanggal] = catatanKosong()

    const catatan = computed(() => semua.value[tanggal])

    function muat() {
        const tersimpan = JSON.parse(localStorage.getItem(KUNCI) || '{}')
        const hasil = { ...semua.value }

        for (const kunci in tersimpan) {
            hasil[kunci] = { ...catatanKosong(), ...tersimpan[kunci] }
        }

        semua.value = hasil
    }

    function simpan() {
        localStorage.setItem(KUNCI, JSON.stringify(semua.value))
    }

    return { hariIni, semua, catatan, muat, simpan }
}
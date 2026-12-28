const KUNCI = 'harian-ku'

function catatanKosong() {
    return {
        durasi: 0,
        jamTidur: '',
        jamBangun: '',
        mood: '',
        ceritaMood: '',
        meTime: [],
    }
}

export function useCatatan() {
    // Hasilnya seperti 2026-12-28
    const hariIni = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })

    const semua = useState('catatan', () => ({ [hariIni]: catatanKosong() }))
    const catatan = computed(() => semua.value[hariIni])

    function muat() {
        const tersimpan = JSON.parse(localStorage.getItem(KUNCI) || '{}')
        semua.value = { [hariIni]: catatanKosong(), ...tersimpan }
    }

    function simpan() {
        localStorage.setItem(KUNCI, JSON.stringify(semua.value))
    }

    return { semua, catatan, muat, simpan }
}
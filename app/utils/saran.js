// Mengumpulkan tulisan yang pernah dipakai, dari yang paling sering
export function kumpulkanSaran(semua, kunci, bawaan) {
    const hitung = {};

    for (const isi of Object.values(semua)) {
        for (const item of isi[kunci]) hitung[item] = (hitung[item] || 0) + 1;
    }

    const seringDipakai = Object.keys(hitung).sort((a, b) => hitung[b] - hitung[a]);
    return [...new Set([...seringDipakai, ...bawaan])];
}
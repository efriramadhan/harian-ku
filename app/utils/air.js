export const TARGET_AIR = 2000

export function keLiter(ml) {
    return (ml / 1000).toLocaleString('id-ID', { maximumFractionDigits: 2 })
}
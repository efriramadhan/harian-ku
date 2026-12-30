<script setup>
const props = defineProps({
  // Contoh: 2026-12-29
  tanggal: { type: String, required: true },
});

const { hariIni, semua } = useCatatan();

const TINGGI = 16.5;
const DASAR = 530;

// Supaya menaranya tidak lurus kaku
const variasiLebar = [0, 7, -5, 4, -8];
const geserKelompok = [0, 16, -12, 10, -16, 6, 0];

const hariKe = computed(() => Number(props.tanggal.slice(8)));

const daftarLantai = computed(() => {
  const [tahun, bulan] = props.tanggal.split("-").map(Number);
  const jumlahHari = new Date(tahun, bulan, 0).getDate();
  const daftar = [];

  for (let nomor = 1; nomor <= jumlahHari; nomor++) {
    const kelompok = Math.floor((nomor - 1) / 5);
    const urutan = (nomor - 1) % 5;

    const separuh = 118 - kelompok * 13 + variasiLebar[urutan];
    const kiri = 150 + geserKelompok[kelompok] - separuh;
    const kanan = 150 + geserKelompok[kelompok] + separuh;
    const atas = DASAR - nomor * TINGGI;
    const bawah = atas + TINGGI;

    const kunci = props.tanggal.slice(0, 8) + String(nomor).padStart(2, "0");
    const isi = semua.value[kunci];
    const lebarJendela = (separuh * 2 - 20) / 6;

    daftar.push({
      nomor,
      kunci,
      kanan,
      tengah: atas + TINGGI / 2,
      bentuk: `M${kiri} ${bawah}L${kiri + 5} ${atas}H${kanan + 5}L${kanan} ${bawah}Z`,
      // Atap kecil setiap 5 lantai
      atap:
        urutan === 0 && nomor > 1
          ? `M${kiri - 20} ${bawah}H${kanan + 26}L${kanan + 12} ${bawah + 6}H${kiri - 8}Z`
          : "",
      jendela: daftarKategori.map((kategori, i) => ({
        nama: kategori.nama,
        x: kiri + 13 + i * lebarJendela,
        y: atas + 4,
        lebar: lebarJendela - 4,
        nyala: Boolean(isi && kategori.terisi(isi)),
      })),
    });
  }

  return daftar;
});

const lantaiKini = computed(() => daftarLantai.value[hariKe.value - 1]);

// Penanda lantai 10 dan 20, kecuali kalau terlalu dekat dengan lantai hari ini
const penanda = computed(() =>
  [10, 20]
    .filter((nomor) => Math.abs(nomor - hariKe.value) > 2)
    .map((nomor) => daftarLantai.value[nomor - 1]),
);
</script>
<template>
  <svg
    viewBox="0 0 500 540"
    role="img"
    :aria-label="`Menara bulan ini, lantai ${hariKe}`">
    <g
      v-for="lantai in daftarLantai"
      :key="lantai.nomor"
      class="lantai"
      :style="{ '--nomor': lantai.nomor }"
      :class="{ kini: lantai.nomor === hariKe, nanti: lantai.kunci > hariIni }">
      <path v-if="lantai.atap" class="atap" :d="lantai.atap" />
      <path class="dinding" :d="lantai.bentuk" />
      <rect
        v-for="j in lantai.jendela"
        :key="j.nama"
        class="jendela"
        :class="{ nyala: j.nyala }"
        :x="j.x"
        :y="j.y"
        :width="j.lebar"
        height="8" />
    </g>

    <g v-for="lantai in penanda" :key="lantai.nomor" class="penanda">
      <path :d="`M${lantai.kanan + 12} ${lantai.tengah}h34`" />
      <text :x="lantai.kanan + 54" :y="lantai.tengah + 6">
        Lantai {{ lantai.nomor }}
      </text>
    </g>

    <g
      class="papan"
      :transform="`translate(${lantaiKini.kanan + 10} ${lantaiKini.tengah})`">
      <path d="M0 0L24 -24H180L166 24H24Z" />
      <text x="36" y="9">Lantai {{ hariKe }}</text>
    </g>
  </svg>
</template>
<style scoped>
svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.dinding,
.atap {
  fill: var(--tinta);
}

.jendela {
  fill: white;
  fill-opacity: 0.12;
  transform: skewX(-12deg);
  transform-box: fill-box;
  transition:
    fill 0.4s,
    fill-opacity 0.4s;
}

.jendela.nyala {
  fill: var(--jendela);
  fill-opacity: 1;
}

.kini .dinding {
  fill: white;
}

.kini .jendela {
  fill: var(--tinta);
  fill-opacity: 0.15;
}

.kini .jendela.nyala {
  fill: var(--langit);
  fill-opacity: 1;
}

/* Lantai yang belum sampai cuma berupa garis */
.nanti .dinding {
  fill: none;
  stroke: var(--tinta);
  stroke-width: 1.5;
  stroke-dasharray: 5 4;
}

.nanti .jendela,
.nanti .atap {
  display: none;
}

.penanda path {
  stroke: white;
  stroke-width: 2;
}

text {
  fill: white;
  font-size: 16px;
  font-style: italic;
  font-weight: 700;
}

.papan path {
  fill: white;
}

.papan text {
  fill: var(--tinta);
  font-size: 26px;
  font-weight: 800;
}

/* Saat halaman dibuka, lantainya menumpuk satu per satu dari bawah */
.lantai {
  animation: tumpuk 0.4s cubic-bezier(0.2, 0.9, 0.3, 1.2) backwards;
  animation-delay: calc(0.2s + var(--nomor) * 28ms);
}

@keyframes tumpuk {
  from {
    opacity: 0;
    translate: 60px -50px;
  }
}

.papan path,
.papan text,
.penanda {
  animation: masuk-kanan 0.4s 1.2s cubic-bezier(0.2, 0.9, 0.3, 1.2) backwards;
}

@keyframes masuk-kanan {
  from {
    opacity: 0;
    translate: 90px 0;
  }
}

/* Jendela lantai ini berkilat saat baru menyala */
.kini .jendela.nyala {
  transform-origin: center;
  animation: kilat 0.7s ease-out;
}

@keyframes kilat {
  from {
    fill: var(--kilau);
    scale: 1.6 7;
  }
}
</style>

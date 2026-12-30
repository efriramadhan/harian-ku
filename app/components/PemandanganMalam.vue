<script setup>
const props = defineProps({
  tanggal: { type: String, required: true },
});

const { hariIni, semua } = useCatatan();

const terisi = computed(() => jumlahTerisi(semua.value[props.tanggal]));
const penuh = computed(() => terisi.value / 6);

// Momen khusus saat kategori terakhir baru saja diisi
const purnama = ref(false);

watch(terisi, (baru, lama) => {
  if (lama !== 5 || baru !== 6) return;
  purnama.value = true;
  setTimeout(() => (purnama.value = false), 3200);
});

// Hari ini: jumlah hari beruntun. Hari lain: nama bulannya.
const keterangan = computed(() => {
  if (props.tanggal !== hariIni) {
    return new Date(`${props.tanggal}T00:00:00`).toLocaleDateString("id-ID", {
      month: "long",
      year: "numeric",
    });
  }

  const beruntun = hitungBeruntun(semua.value, hariIni);
  return beruntun > 0 ? `${beruntun} lantai beruntun` : "";
});

const namaHari = computed(() =>
  new Date(`${props.tanggal}T00:00:00`).toLocaleDateString("id-ID", {
    weekday: "long",
  }),
);

// Garis pantulan: lebar dan geserannya, dalam persen
const pantulan = [
  { lebar: 80, geser: 0 },
  { lebar: 64, geser: 8 },
  { lebar: 74, geser: -6 },
  { lebar: 44, geser: 5 },
  { lebar: 54, geser: -2 },
  { lebar: 30, geser: 6 },
];
</script>

<template>
  <div>
    <div class="pemandangan">
      <template v-if="purnama">
        <i class="cincin" />
        <i class="cincin kedua" />
      </template>
      <FaseBulan class="bulan" :penuh="penuh" />

      <div class="tanggal" :class="{ gelap: penuh < 0.5 }">
        <strong>{{ Number(tanggal.slice(8)) }}</strong>
        <p>{{ namaHari }}</p>
        <p class="keterangan">{{ keterangan }}</p>
      </div>

      <MenaraBulan class="menara" :tanggal="tanggal" />

      <div
        class="pantulan"
        :style="{ opacity: 0.15 + penuh * 0.7 }"
        aria-hidden="true">
        <i
          v-for="(garis, i) in pantulan"
          :key="i"
          :style="{
            width: `${garis.lebar}%`,
            marginLeft: `${50 - garis.lebar / 2 + garis.geser}%`,
            opacity: 1 - i * 0.14,
            animationDelay: `${i * -0.9}s`,
          }" />
      </div>
    </div>

    <MomenPurnama :tampil="purnama" :lantai="Number(tanggal.slice(8))" />
  </div>
</template>

<style scoped>
.pemandangan {
  position: absolute;
  right: 0;
  bottom: 19%;
  width: min(46vw, 88vh);
  aspect-ratio: 708 / 564;
  container-type: inline-size;
}

.bulan {
  position: absolute;
  top: 0;
  left: 0;
  width: 74%;
}

.menara {
  position: absolute;
  bottom: 0;
  left: 40%;
  width: 70.6%;
}

.tanggal {
  position: absolute;
  top: 20%;
  left: 7%;
  color: var(--tinta);
  font-style: italic;
}

.tanggal strong {
  display: block;
  margin-bottom: 3.5cqw;
  font-size: 32cqw;
  font-weight: 800;
  font-stretch: 62%;
  line-height: 0.74;
  letter-spacing: -0.05em;
}

.tanggal p {
  margin: 0 0 0 2cqw;
  font-size: 4.2cqw;
  font-weight: 800;
  line-height: 1.3;
}

.tanggal .keterangan {
  font-size: 2.7cqw;
  font-weight: 600;
}

/* Bulan masih gelap: tulisan putih dengan garis tepi supaya tetap terbaca */
.gelap {
  color: white;
  -webkit-text-stroke: 1.6cqw var(--tinta);
  paint-order: stroke fill;
}

.gelap p {
  -webkit-text-stroke-width: 1cqw;
}

.pantulan {
  position: absolute;
  top: calc(100% + 2cqw);
  left: 0;
  width: 74%;
  transition: opacity 0.6s;
}

.pantulan i {
  display: block;
  height: 1.2cqw;
  margin-bottom: 2cqw;
  background: var(--bulan);
  transform: skewX(-30deg);
  animation: riak 5s ease-in-out infinite alternate;
}

@keyframes riak {
  from {
    translate: -1.5cqw 0;
  }
  to {
    translate: 1.5cqw 0;
  }
}

@media (max-width: 899px) {
  .pemandangan {
    position: relative;
    bottom: auto;
    width: 94%;
    margin: 8px 0 0 20px;
  }

  .pantulan {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pantulan i {
    animation: none;
  }
}

/* Saat halaman dibuka, bulannya terbit */
.bulan {
  animation: terbit 1s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
}

.tanggal {
  animation: terbit 0.7s 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
}

@keyframes terbit {
  from {
    opacity: 0;
    translate: 0 40%;
  }
}

/* Cincin cahaya saat purnama */
.cincin {
  position: absolute;
  top: 0;
  left: 0;
  width: 74%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--bulan);
  opacity: 0;
  animation: memancar 1.4s ease-out;
}

.kedua {
  animation-delay: 0.35s;
}

@keyframes memancar {
  from {
    opacity: 0.6;
  }
  to {
    opacity: 0;
    scale: 1.9;
  }
}
</style>

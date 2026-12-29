<script setup>
definePageMeta({ layout: "malam" });

const { hariIni, semua } = useCatatan();

const namaHari = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const [tahunIni, bulanIni] = hariIni.split("-").map(Number);

// 0 = bulan ini, -1 = bulan lalu, dan seterusnya
const geser = useState("geser-bulan", () => 0);

const tanggalSatu = computed(
  () => new Date(tahunIni, bulanIni - 1 + geser.value, 1),
);
const tahun = computed(() => tanggalSatu.value.getFullYear());
const bulan = computed(() => tanggalSatu.value.getMonth() + 1);

const judul = computed(() =>
  tanggalSatu.value.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  }),
);

useHead({ title: judul });

const jumlahHari = computed(() =>
  new Date(tahun.value, bulan.value, 0).getDate(),
);
const kotakKosong = computed(() => (tanggalSatu.value.getDay() + 6) % 7);

function keKunci(angka) {
  const b = String(bulan.value).padStart(2, "0");
  const h = String(angka).padStart(2, "0");
  return `${tahun.value}-${b}-${h}`;
}

// Semua catatan di bulan yang sedang dibuka
const isiBulan = computed(() => {
  const daftar = [];
  for (let n = 1; n <= jumlahHari.value; n++) {
    const isi = semua.value[keKunci(n)];
    if (isi) daftar.push(isi);
  }
  return daftar;
});

const hariTercatat = computed(
  () => isiBulan.value.filter((isi) => jumlahTerisi(isi) > 0).length,
);

function jumlahkan(angka) {
  return angka.reduce((total, n) => total + n, 0);
}

function palingSering(daftar) {
  const hitung = {};
  for (const nama of daftar) hitung[nama] = (hitung[nama] || 0) + 1;
  return Object.keys(hitung).sort((a, b) => hitung[b] - hitung[a])[0];
}

const ringkasan = computed(() => {
  const olahraga = jumlahkan(isiBulan.value.map((isi) => isi.durasi));
  const tidur = isiBulan.value
    .map((isi) => hitungTidur(isi.jamTidur, isi.jamBangun))
    .filter((menit) => menit !== null);
  const mood = isiBulan.value.map((isi) => isi.mood).filter(Boolean);
  const meTime = isiBulan.value.flatMap((isi) => isi.meTime);
  const air = isiBulan.value.map((isi) => isi.airMl).filter((ml) => ml > 0);
  const buahSayur = isiBulan.value.filter((isi) =>
    isi.makan.includes("Buah/sayur"),
  ).length;

  return [
    { nama: "Total olahraga", teks: olahraga > 0 ? teksDurasi(olahraga) : "" },
    {
      nama: "Rata-rata tidur",
      teks:
        tidur.length > 0
          ? teksDurasi(Math.round(jumlahkan(tidur) / tidur.length))
          : "",
    },
    { nama: "Mood paling sering", teks: palingSering(mood) },
    { nama: "Me time favorit", teks: palingSering(meTime) },
    {
      nama: "Rata-rata minum",
      teks:
        air.length > 0 ? `${keLiter(jumlahkan(air) / air.length)} liter` : "",
    },
    {
      nama: "Makan buah/sayur",
      teks: buahSayur > 0 ? `${buahSayur} hari` : "",
    },
  ];
});

// Bulan ini: lantai hari ini. Bulan lalu: lantai paling atas.
const lantaiMenara = computed(() =>
  geser.value === 0 ? hariIni : keKunci(jumlahHari.value),
);
</script>

<template>
  <div class="halaman">
    <div class="kiri">
      <h1>{{ judul }}</h1>

      <div class="pindah">
        <button aria-label="Bulan sebelumnya" @click="geser--">←</button>
        <button
          aria-label="Bulan berikutnya"
          :disabled="geser === 0"
          @click="geser++">
          →
        </button>
        <p>{{ hariTercatat }} hari tercatat</p>
      </div>

      <dl>
        <div v-for="item in ringkasan" :key="item.nama">
          <dt>{{ item.nama }}</dt>
          <dd>{{ item.teks || "Belum ada" }}</dd>
        </div>
      </dl>
    </div>

    <div class="kalender">
      <p v-for="nama in namaHari" :key="nama" class="nama-hari">{{ nama }}</p>

      <span v-for="n in kotakKosong" :key="'kosong-' + n" />

      <NuxtLink
        v-for="n in jumlahHari"
        :key="n"
        :to="`/hari/${keKunci(n)}`"
        class="hari"
        :class="{ kini: keKunci(n) === hariIni, nanti: keKunci(n) > hariIni }">
        <FaseBulan :penuh="jumlahTerisi(semua[keKunci(n)]) / 6" />
        <span>{{ n }}</span>
      </NuxtLink>
    </div>

    <MenaraBulan class="menara" :tanggal="lantaiMenara" />
  </div>
</template>

<style scoped>
.halaman {
  --s: min(1.25px, 100dvh / 800, 100vw / 1536);
  position: relative;
  display: grid;
  grid-template-columns: calc(430 * var(--s)) calc(560 * var(--s));
  gap: calc(56 * var(--s));
  padding: calc(18 * var(--s)) 48px;
  font-style: italic;
}

h1 {
  margin: 0;
  font-size: calc(116 * var(--s));
  font-weight: 800;
  font-stretch: 64%;
  line-height: 0.86;
  letter-spacing: -0.03em;
  word-spacing: 0.1em;
}

.pindah {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: calc(28 * var(--s)) 0 calc(36 * var(--s));
}

.pindah p {
  margin: 0 0 0 10px;
}

.pindah button {
  padding: 8px 18px;
  border-radius: 0;
  background: white;
  color: var(--tinta);
  font-size: 20px;
  font-weight: 800;
  transform: skewX(-12deg);
}

.pindah button:disabled {
  opacity: 0.3;
  cursor: default;
}

dl {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(20 * var(--s)) 20px;
  margin: 0;
}

dt {
  color: var(--teks-lembut);
  font-size: max(14px, calc(17 * var(--s)));
}

dd {
  margin: 0;
  font-size: max(20px, calc(31 * var(--s)));
  font-weight: 800;
  font-stretch: 80%;
  line-height: 1.1;
}

.kalender {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: calc(12 * var(--s)) calc(24 * var(--s));
  align-content: start;
}

.nama-hari {
  margin: 0;
  color: var(--teks-lembut);
  font-size: max(14px, calc(16 * var(--s)));
  text-align: center;
}

.hari {
  color: white;
  font-size: max(14px, calc(17 * var(--s)));
  font-weight: 700;
  text-align: center;
  text-decoration: none;
  transition: translate 0.2s;
}

.hari:hover {
  translate: 0 -5px;
}

.hari span {
  display: inline-block;
  margin-top: calc(6 * var(--s));
  padding: 0 9px;
  line-height: 1.35;
}

.kini span {
  background: white;
  color: var(--tinta);
  font-weight: 800;
  transform: skewX(-12deg);
}

.nanti {
  opacity: 0.4;
}

.menara {
  position: fixed;
  right: 0;
  bottom: 19vh;
  width: calc(400 * var(--s));
  pointer-events: none;
}

@media (max-width: 899px) {
  .halaman {
    --s: calc(100vw / 690);
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    padding: 12px 20px 40px;
  }

  .menara {
    display: none;
  }

  /* Di HP: judul, kalender, lalu ringkasan */
  .kiri {
    display: contents;
  }

  h1,
  .pindah {
    order: 0;
    margin: 0;
  }

  .kalender {
    order: 1;
    gap: 14px 12px;
  }

  dl {
    order: 2;
  }
}
</style>

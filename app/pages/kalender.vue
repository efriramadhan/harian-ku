<script setup>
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

const hariTercatat = computed(() => isiBulan.value.filter(adaCatatan).length);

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
    {
      nama: "Total olahraga",
      warna: "#ff7a68",
      teks: olahraga > 0 ? teksDurasi(olahraga) : "",
    },
    {
      nama: "Rata-rata tidur",
      warna: "#2f3ea8",
      teks:
        tidur.length > 0
          ? teksDurasi(Math.round(jumlahkan(tidur) / tidur.length))
          : "",
    },
    { nama: "Mood paling sering", warna: "#ffc62e", teks: palingSering(mood) },
    { nama: "Me time favorit", warna: "#46d19a", teks: palingSering(meTime) },
    {
      nama: "Rata-rata minum",
      warna: "#5cc8f2",
      teks:
        air.length > 0 ? `${keLiter(jumlahkan(air) / air.length)} liter` : "",
    },
    {
      nama: "Makan buah/sayur",
      warna: "#1b7d52",
      teks: buahSayur > 0 ? `${buahSayur} hari` : "",
    },
  ];
});
</script>

<template>
  <div class="halaman">
    <div class="kepala">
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
    </div>

    <div class="kalender">
      <p v-for="nama in namaHari" :key="nama" class="nama-hari">{{ nama }}</p>

      <span v-for="n in kotakKosong" :key="'kosong-' + n" />

      <NuxtLink
        v-for="n in jumlahHari"
        :key="n"
        :to="`/hari/${keKunci(n)}`"
        class="tautan">
        <BungaHari
          :angka="n"
          :isi="semua[keKunci(n)]"
          :hari-ini="keKunci(n) === hariIni" />
      </NuxtLink>
    </div>

    <ul class="ringkasan">
      <li v-for="item in ringkasan" :key="item.nama">
        <span :style="{ background: item.warna }" />
        <div>
          <p>{{ item.nama }}</p>
          <strong>{{ item.teks || "Belum ada" }}</strong>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.halaman {
  display: grid;
  gap: 32px;
}

.kepala h1 {
  margin: 0 0 20px;
}

.pindah {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pindah button {
  width: 48px;
  height: 48px;
  padding: 0;
  font-size: 22px;
}

.pindah button:disabled {
  opacity: 0.3;
  cursor: default;
}

.pindah p {
  margin: 0 0 0 8px;
}

.kalender {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 12px 10px;
}

.nama-hari {
  margin: 0;
  font-size: 14px;
  text-align: center;
}

.tautan {
  color: #151f4d;
  text-decoration: none;
  transition: transform 0.2s;
}

.tautan:hover {
  transform: scale(1.1);
}

.ringkasan {
  display: grid;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ringkasan li {
  display: flex;
  align-items: center;
  gap: 16px;
}

.ringkasan span {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 0 100% 0 100%;
}

.ringkasan p {
  margin: 0;
  font-size: 16px;
}

.ringkasan strong {
  font-size: 24px;
  font-weight: 800;
  line-height: 1.1;
}

@media (min-width: 900px) {
  .halaman {
    grid-template-columns: 340px minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "kepala kalender"
      "ringkasan kalender";
    gap: 48px 64px;
  }

  .kepala {
    grid-area: kepala;
  }

  .kalender {
    grid-area: kalender;
    gap: 16px 18px;
  }

  .ringkasan {
    grid-area: ringkasan;
    align-content: start;
  }
}
</style>

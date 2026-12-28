<script setup>
const { hariIni, semua } = useCatatan();

const namaHari = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const [tahunIni, bulanIni] = hariIni.split("-").map(Number);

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

const jumlahHari = computed(() =>
  new Date(tahun.value, bulan.value, 0).getDate(),
);
const kotakKosong = computed(() => (tanggalSatu.value.getDay() + 6) % 7);

function keKunci(angka) {
  const b = String(bulan.value).padStart(2, "0");
  const h = String(angka).padStart(2, "0");
  return `${tahun.value}-${b}-${h}`;
}
</script>

<template>
  <div class="sempit">
    <h1>{{ judul }}</h1>

    <div class="pindah">
      <button @click="geser--">← Sebelumnya</button>
      <button :disabled="geser === 0" @click="geser++">Berikutnya →</button>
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

    <ul class="keterangan">
      <li><span style="background: #ff7a68" />Olahraga</li>
      <li><span style="background: #2f3ea8" />Tidur</li>
      <li><span style="background: #ffc62e" />Mood</li>
      <li><span style="background: #46d19a" />Me time</li>
    </ul>
  </div>
</template>

<style scoped>
.pindah {
  display: flex;
  justify-content: space-between;
  margin-bottom: 28px;
}

.pindah button:disabled {
  opacity: 0.3;
  cursor: default;
}

.kalender {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 12px 10px;
}

.nama-hari {
  margin: 0;
  font-size: 14px;
  text-align: center;
}

.keterangan {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
}

.tautan {
  color: #151f4d;
  text-decoration: none;
  transition: transform 0.2s;
}

.tautan:hover {
  transform: scale(1.15);
}

.keterangan li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.keterangan span {
  width: 16px;
  height: 16px;
  border-radius: 0 100% 0 100%;
}
</style>

<script setup>
const { hariIni, semua } = useCatatan();

const namaHari = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const [tahun, bulan] = hariIni.split("-").map(Number);

const judul = new Date(tahun, bulan - 1, 1).toLocaleDateString("id-ID", {
  month: "long",
  year: "numeric",
});

const jumlahHari = new Date(tahun, bulan, 0).getDate();
const kotakKosong = (new Date(tahun, bulan - 1, 1).getDay() + 6) % 7;

function keKunci(angka) {
  const b = String(bulan).padStart(2, "0");
  const h = String(angka).padStart(2, "0");
  return `${tahun}-${b}-${h}`;
}
</script>

<template>
  <div>
    <h1>{{ judul }}</h1>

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

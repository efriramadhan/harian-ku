<script setup>
const { hariIni, semua } = useCatatan();

// 7 hari terakhir, dari yang paling lama sampai hari ini
const minggu = computed(() => {
  const daftar = [];
  for (let mundur = 6; mundur >= 0; mundur--) {
    const tanggal = geserTanggal(hariIni, -mundur);
    daftar.push({
      tanggal,
      nama: new Date(`${tanggal}T00:00:00`).toLocaleDateString("id-ID", {
        weekday: "short",
      }),
      isi: semua.value[tanggal],
    });
  }
  return daftar;
});

const hariIniTerisi = computed(() => adaCatatan(semua.value[hariIni]));

const beruntun = computed(() => {
  // Kalau hari ini belum diisi, hitung mulai dari kemarin
  let tanggal = hariIniTerisi.value ? hariIni : geserTanggal(hariIni, -1);
  let jumlah = 0;

  while (adaCatatan(semua.value[tanggal])) {
    jumlah++;
    tanggal = geserTanggal(tanggal, -1);
  }

  return jumlah;
});
</script>

<template>
  <section class="taman">
    <div class="judul">
      <h2>Taman minggu ini</h2>
      <p v-if="beruntun === 0">Isi satu kartu untuk mulai menanam.</p>
      <p v-else>
        <strong>{{ beruntun }} hari berturut-turut.</strong>
        <template v-if="!hariIniTerisi">
          Isi hari ini supaya lanjut, ya.</template
        >
      </p>
    </div>

    <div class="barisan">
      <NuxtLink
        v-for="hari in minggu"
        :key="hari.tanggal"
        :to="hari.tanggal === hariIni ? '/' : `/hari/${hari.tanggal}`"
        class="tanaman">
        <BungaHari :isi="hari.isi" class="mahkota" />
        <TangkaiBunga :jumlah="hari.isi?.makan.length || 0" class="batang" />
        <span :class="{ sekarang: hari.tanggal === hariIni }">{{
          hari.nama
        }}</span>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.taman {
  margin-top: 64px;
}

.judul {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px 24px;
  margin-bottom: 32px;
}

h2 {
  margin: 0;
  font-size: 36px;
  font-weight: 800;
  line-height: 1;
}

.judul p {
  margin: 0;
}

.barisan {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
  padding: 0 12px;
  border-radius: 0 0 32px 32px;
  /* Tanah setinggi 64px di bagian bawah */
  background: linear-gradient(#1b7d52, #1b7d52) bottom / 100% 64px no-repeat;
}

.tanaman {
  color: white;
  text-align: center;
  text-decoration: none;
  transform-origin: bottom;
  transition: transform 0.3s;
}

.tanaman:hover {
  transform: rotate(3deg);
}

.mahkota {
  position: relative;
  z-index: 1;
}

.batang {
  margin-top: -50%;
}

span {
  display: inline-block;
  margin: 16px 0;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 15px;
  line-height: 24px;
}

.sekarang {
  background: white;
  color: #1b7d52;
  font-weight: 800;
}

@media (min-width: 900px) {
  .barisan {
    gap: 48px;
    padding: 0 40px;
  }
}
</style>

<script setup>
const { semua } = useCatatan();

const route = useRoute();
const tanggal = route.params.tanggal;

const judul = new Date(`${tanggal}T00:00:00`).toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

useHead({ title: judul });

const ringkasan = computed(() => {
  const isi = semua.value[tanggal];
  if (!isi) return [];

  const daftar = [
    {
      nama: "Olahraga",
      warna: "#ff7a68",
      teks: isi.durasi > 0 ? `${isi.durasi} menit` : "",
    },
    {
      nama: "Tidur",
      warna: "#2f3ea8",
      tulisan: "white",
      teks:
        isi.jamTidur && isi.jamBangun
          ? `${isi.jamTidur} sampai ${isi.jamBangun}`
          : "",
    },
    {
      nama: "Mood",
      warna: "#ffc62e",
      teks: isi.mood,
      cerita: isi.ceritaMood,
    },
    {
      nama: "Me time",
      warna: "#46d19a",
      teks: isi.meTime.join(", "),
    },
  ];

  return daftar.filter((item) => item.teks || item.cerita);
});
</script>

<template>
  <div>
    <NuxtLink to="/kalender" class="kembali">← Kalender</NuxtLink>
    <h1>{{ judul }}</h1>

    <section
      v-for="item in ringkasan"
      :key="item.nama"
      class="kartu"
      :style="{ background: item.warna, color: item.tulisan }">
      <h2>{{ item.nama }}</h2>
      <p v-if="item.teks" class="teks">{{ item.teks }}</p>
      <p v-if="item.cerita">{{ item.cerita }}</p>
    </section>

    <p v-if="ringkasan.length === 0">Belum ada catatan di tanggal ini.</p>
  </div>
</template>

<style scoped>
.kembali {
  display: inline-block;
  margin-bottom: 16px;
  color: #151f4d;
}

.kartu {
  margin-bottom: 16px;
}

.kartu p {
  margin: 8px 0 0;
}

.kartu .teks {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.2;
}
</style>

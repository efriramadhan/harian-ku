<script setup>
definePageMeta({
  // Alamat selain format 2026-12-28 dianggap tidak ada
  validate: (route) => /^\d{4}-\d{2}-\d{2}$/.test(route.params.tanggal),
});

const route = useRoute();
const tanggal = route.params.tanggal;

const { hariIni, catatan } = useCatatan(tanggal);

// Semua kartu di halaman ini ikut memakai tanggal ini
provide("tanggal", tanggal);

const judul = new Date(`${tanggal}T00:00:00`).toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

useHead({ title: judul });
</script>

<template>
  <div>
    <NuxtLink to="/kalender" class="kembali">← Kalender</NuxtLink>

    <div v-if="tanggal > hariIni">
      <h1>{{ judul }}</h1>
      <p>Hari ini belum sampai. Balik lagi nanti, ya.</p>
    </div>
    <PapanHari
      v-else
      :catatan="catatan"
      :judul="judul"
      keterangan="Lengkapi atau perbaiki catatan" />
  </div>
</template>

<style scoped>
.kembali {
  display: inline-block;
  margin-bottom: 24px;
  color: #151f4d;
}
</style>

<script setup>
definePageMeta({
  // Alamat selain format 2026-12-28 dianggap tidak ada
  validate: (route) => /^\d{4}-\d{2}-\d{2}$/.test(route.params.tanggal),
});

const route = useRoute();
const tanggal = route.params.tanggal;

const { hariIni } = useCatatan(tanggal);

// Menu di halaman ini ikut memakai tanggal ini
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
    <PemandanganMalam :tanggal="tanggal" />

    <div v-if="tanggal > hariIni" class="belum">
      <h1>Lantai ini belum sampai</h1>
      <NuxtLink to="/">Kembali ke hari ini</NuxtLink>
    </div>
    <MenuHarian v-else />
  </div>
</template>

<style scoped>
.belum {
  position: relative;
  max-width: 520px;
  padding: 60px 48px;
  font-style: italic;
}

h1 {
  margin: 0 0 28px;
  font-size: clamp(48px, 6vw, 88px);
  font-weight: 800;
  font-stretch: 64%;
  line-height: 0.9;
  letter-spacing: -0.02em;
  word-spacing: 0.1em;
}

a {
  color: white;
  font-size: 20px;
  text-decoration-color: var(--jendela);
  text-decoration-thickness: 3px;
  text-underline-offset: 6px;
}

@media (max-width: 899px) {
  .belum {
    padding: 28px 20px 48px;
  }
}
</style>

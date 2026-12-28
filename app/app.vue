<script setup>
const tanggal = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Jakarta",
});

const { semua, muat, simpan } = useCatatan();

onMounted(() => {
  muat();
  watch(semua, simpan, { deep: true });
});
</script>

<template>
  <main>
    <p class="tanggal">{{ tanggal }}</p>
    <h1>Hari ini ngapain aja?</h1>

    <KartuOlahraga />
    <KartuTidur />
    <KartuMood />
    <KartuMeTime />
  </main>
</template>

<style>
body {
  margin: 0;
  background: #e9eefa;
  color: #151f4d;
  font-family: system-ui, sans-serif;
}

main {
  max-width: 480px;
  margin: 0 auto;
  padding: 48px 20px;
}

h1 {
  margin: 4px 0 28px;
  font-size: 44px;
  line-height: 1;
}

.tanggal {
  margin: 0;
}

.kartu {
  padding: 28px;
  border-radius: 32px;
}

.kartu h2 {
  margin: 0;
  font-size: 22px;
}

button {
  padding: 12px 20px;
  border: 0;
  border-radius: 999px;
  background: #151f4d;
  color: white;
  font: inherit;
  cursor: pointer;
}
</style>

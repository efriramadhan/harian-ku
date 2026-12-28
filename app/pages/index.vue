<script setup>
const tanggal = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Jakarta",
});
</script>

<template>
  <div>
    <p class="tanggal">{{ tanggal }}</p>
    <h1>Hari ini ngapain aja?</h1>

    <KartuOlahraga />
    <KartuTidur />
    <KartuMood />
    <KartuMeTime />
  </div>
</template>

<style scoped>
.tanggal {
  margin: 0;
}
</style>

<script setup>
const { semua } = useCatatan();

function isiContoh() {
  const contoh = {};
  for (let i = 1; i <= 28; i++) {
    contoh[`2026-12-${String(i).padStart(2, "0")}`] = {
      durasi: i % 3 ? 45 : 0,
      jamTidur: i % 5 ? "23:00" : "",
      jamBangun: i % 5 ? "06:15" : "",
      mood: i % 6 ? "Baik" : "",
      ceritaMood: i % 6 ? "Lari pagi dulu, badan enak." : "",
      meTime: i % 2 ? [] : ["Main game", "Baca"],
    };
  }
  semua.value = contoh;
  navigateTo("/kalender");
}
</script>

<template>
  <button @click="isiContoh">Isi data contoh</button>
</template>

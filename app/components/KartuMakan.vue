<script setup>
const daftarMakan = ["Pagi", "Siang", "Malam", "Buah/sayur"];

const { catatan } = useCatatan();

function pilih(makan) {
  if (catatan.value.makan.includes(makan)) {
    catatan.value.makan = catatan.value.makan.filter((item) => item !== makan);
  } else {
    catatan.value.makan.push(makan);
  }
}
</script>

<template>
  <section class="kartu makan">
    <h2>Makan</h2>

    <div class="pilihan">
      <button
        v-for="makan in daftarMakan"
        :key="makan"
        :class="{ aktif: catatan.makan.includes(makan) }"
        :aria-pressed="catatan.makan.includes(makan)"
        @click="pilih(makan)">
        {{ makan }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.makan {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  background: #1b7d52;
  color: white;
}

.pilihan {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

button {
  border: 2px solid white;
  background: transparent;
}

.aktif {
  background: white;
  color: #1b7d52;
}

@media (min-width: 900px) {
  .makan {
    grid-column: 1 / -1;
  }
}
</style>

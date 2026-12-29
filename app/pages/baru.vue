<script setup>
const { catatan } = useCatatan();

const coba = ref(0);
</script>

<template>
  <div class="layar">
    <div>
      <FaseBulan :penuh="jumlahTerisi(catatan) / 6" />
      <p>Hari ini: {{ jumlahTerisi(catatan) }} dari 6</p>
    </div>

    <div>
      <FaseBulan :penuh="coba / 6" />
      <input
        v-model.number="coba"
        type="range"
        min="0"
        max="6"
        aria-label="Coba fase bulan" />
      <p>Percobaan: {{ coba }} dari 6</p>
    </div>
  </div>
</template>

<style scoped>
.layar {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  max-width: 640px;
  margin: 0 auto;
  padding: 40px;
  background: var(--langit);
  color: white;
  text-align: center;
}

input {
  width: 100%;
  margin-top: 20px;
  accent-color: white;
}
</style>

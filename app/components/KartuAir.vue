<script setup>
const { catatan } = useCatatan();

const persen = computed(() =>
  Math.min((catatan.value.airMl / TARGET_AIR) * 100, 100),
);

function ubah(ml) {
  catatan.value.airMl = Math.max(catatan.value.airMl + ml, 0);
}

function keLiter(ml) {
  return (ml / 1000).toLocaleString("id-ID", { maximumFractionDigits: 2 });
}
</script>

<template>
  <section class="kartu air">
    <div class="isi-air" :style="{ width: `${persen}%` }" />

    <div>
      <h2>Minum air</h2>
      <p>{{ keLiter(catatan.airMl) }} dari {{ keLiter(TARGET_AIR) }} liter</p>
    </div>

    <div class="tombol">
      <button :disabled="catatan.airMl === 0" @click="ubah(-250)">−250</button>
      <button @click="ubah(250)">+250 ml</button>
      <button @click="ubah(600)">+600 ml</button>
    </div>
  </section>
</template>

<style scoped>
.air {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  overflow: hidden;
  background: #bfe8fb;
}

.air > * {
  position: relative;
}

.air .isi-air {
  position: absolute;
  inset: 0 auto 0 0;
  background: #5cc8f2;
  transition: width 0.6s cubic-bezier(0.3, 1.3, 0.5, 1);
}

p {
  margin: 8px 0 0;
}

.tombol {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

button:disabled {
  opacity: 0.3;
  cursor: default;
}

@media (min-width: 900px) {
  .air {
    grid-column: 1 / -1;
  }
}
</style>

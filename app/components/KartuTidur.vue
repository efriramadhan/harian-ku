<script setup>
const { catatan } = useCatatan();

const totalMenit = computed(() =>
  hitungTidur(catatan.value.jamTidur, catatan.value.jamBangun),
);

const lamaTidur = computed(() =>
  totalMenit.value === null ? null : teksDurasi(totalMenit.value),
);
</script>

<template>
  <section class="kartu tidur">
    <h2>Tidur</h2>

    <div class="jam">
      <label>
        Tidur semalam
        <input v-model="catatan.jamTidur" type="time" />
      </label>
      <label>
        Bangun
        <input v-model="catatan.jamBangun" type="time" />
      </label>
    </div>

    <p v-if="lamaTidur" class="hasil">{{ lamaTidur }}</p>
    <p v-else>Isi dua jamnya dulu, ya.</p>
    <p v-if="totalMenit >= 7 * 60">Tidurmu cukup!</p>
  </section>
</template>
<style scoped>
.tidur {
  background: #2f3ea8;
  color: white;
}

.jam {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

label {
  flex: 1;
  min-width: 0;
}

input {
  box-sizing: border-box;
  width: 100%;
  margin-top: 6px;
  padding: 12px;
  border: 2px solid white;
  border-radius: 16px;
  background: transparent;
  color: white;
  color-scheme: dark;
  font: inherit;
}

.hasil {
  margin-bottom: 0;
  font-size: 32px;
  font-weight: 800;
}
</style>

<script setup>
const { catatan } = useCatatan();

function keMenit(jam) {
  const [j, m] = jam.split(":").map(Number);
  return j * 60 + m;
}

const totalMenit = computed(() => {
  const { jamTidur, jamBangun } = catatan.value;
  if (!jamTidur || !jamBangun) return null;

  let selisih = keMenit(jamBangun) - keMenit(jamTidur);
  if (selisih < 0) selisih += 24 * 60;

  return selisih;
});

const lamaTidur = computed(() => {
  if (totalMenit.value === null) return null;

  return `${Math.floor(totalMenit.value / 60)} jam ${totalMenit.value % 60} menit`;
});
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
    <p v-if="totalMenit >= 7 * 60">Tidurmu cukup!"</p>
  </section>
</template>
<style scoped>
.tidur {
  margin-top: 16px;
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

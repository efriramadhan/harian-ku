<script setup>
const props = defineProps({
  petunjuk: { type: String, default: "" },
  // Tulisan yang pernah dipakai, untuk pilihan cepat
  saran: { type: Array, default: () => [] },
});

const daftar = defineModel({ type: Array, default: () => [] });

const tulisan = ref("");

// Makin banyak yang sudah diisi, makin sedikit saran yang tampil
const saranTampil = computed(() =>
  props.saran
    .filter((item) => !daftar.value.includes(item))
    .slice(0, Math.max(3 - daftar.value.length, 0)),
);

function tambah(teks) {
  const bersih = teks.trim();
  if (!bersih) return;

  // "baca" dan "Baca" dianggap sama
  const rapi = bersih[0].toUpperCase() + bersih.slice(1);
  if (!daftar.value.includes(rapi)) daftar.value = [...daftar.value, rapi];
  tulisan.value = "";
}

function hapus(item) {
  daftar.value = daftar.value.filter((lain) => lain !== item);
}
</script>

<template>
  <form class="isian" @submit.prevent="tambah(tulisan)">
    <input
      v-model="tulisan"
      type="text"
      maxlength="30"
      :placeholder="petunjuk"
      :aria-label="petunjuk" />
    <button v-if="tulisan.trim()" type="submit">Tambah</button>

    <button
      v-for="item in daftar"
      :key="item"
      type="button"
      class="dipilih"
      :aria-label="`Hapus ${item}`"
      @click="hapus(item)">
      {{ item }} ×
    </button>

    <button
      v-for="item in saranTampil"
      :key="'saran-' + item"
      type="button"
      class="saran"
      @click="tambah(item)">
      + {{ item }}
    </button>
  </form>
</template>

<style scoped>
.isian {
  display: flex;
  flex: 1 1 100%;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

input {
  flex: 0 1 190px;
  min-width: 0;
  padding: 5px 10px;
  border: 0;
  border-bottom: 3px solid var(--jendela);
  background: rgb(255 255 255 / 0.1);
  color: white;
  font: inherit;
}

input::placeholder {
  color: var(--teks-lembut);
}

button {
  padding: 5px 10px;
  border-bottom: 3px solid var(--jendela);
  border-radius: 0;
  background: none;
  font-weight: 800;
  transform: skewX(-8deg);
}

.dipilih {
  border-color: white;
  background: white;
  color: var(--tinta);
}

.saran {
  border-color: transparent;
  color: var(--teks-lembut);
}
</style>

<script setup>
defineProps({
  nama: { type: String, required: true },
});

const { semua, catatan } = useCatatan();

const daftarMood = ["Berat", "Kurang", "Biasa", "Baik", "Senang"];
const daftarMakan = ["Pagi", "Siang", "Malam", "Buah/sayur"];

// Pilihan cepat, diambil dari yang pernah kamu tulis
const saranOlahraga = computed(() =>
  kumpulkanSaran(semua.value, "olahraga", ["Lari", "Jalan kaki", "Push up"]),
);
const saranMeTime = computed(() =>
  kumpulkanSaran(semua.value, "meTime", ["Main game", "Baca", "Nonton"]),
);

// Dipakai untuk pilihan yang boleh lebih dari satu
function saklar(kunci, item) {
  const daftar = catatan.value[kunci];
  catatan.value[kunci] = daftar.includes(item)
    ? daftar.filter((lain) => lain !== item)
    : [...daftar, item];
}

function ubahAir(ml) {
  catatan.value.airMl = Math.max(catatan.value.airMl + ml, 0);
}
</script>

<template>
  <div class="kontrol">
    <template v-if="nama === 'Olahraga'">
      <button
        v-for="menit in [5, 15, 30]"
        :key="menit"
        @click="catatan.durasi += menit">
        +{{ menit }}
      </button>
      <button @click="catatan.durasi = 0">Ulang</button>
      <IsianBebas
        v-model="catatan.olahraga"
        petunjuk="Olahraga apa?"
        :saran="saranOlahraga" />
    </template>

    <template v-else-if="nama === 'Tidur'">
      <label>Tidur <input v-model="catatan.jamTidur" type="time" /></label>
      <label>Bangun <input v-model="catatan.jamBangun" type="time" /></label>
    </template>

    <template v-else-if="nama === 'Mood'">
      <button
        v-for="mood in daftarMood"
        :key="mood"
        :class="{ dipilih: catatan.mood === mood }"
        :aria-pressed="catatan.mood === mood"
        @click="catatan.mood = mood">
        {{ mood }}
      </button>
      <input
        v-model="catatan.ceritaMood"
        class="cerita"
        type="text"
        placeholder="Hari ini rasanya..."
        aria-label="Catatan singkat" />
    </template>

    <template v-else-if="nama === 'Me time'">
      <IsianBebas
        v-model="catatan.meTime"
        petunjuk="Ngapain aja?"
        :saran="saranMeTime" />
    </template>

    <template v-else-if="nama === 'Minum air'">
      <button :disabled="catatan.airMl === 0" @click="ubahAir(-250)">
        Kurangi
      </button>
      <button @click="ubahAir(250)">+250 ml</button>
      <button @click="ubahAir(600)">+600 ml</button>
    </template>

    <template v-else>
      <button
        v-for="item in daftarMakan"
        :key="item"
        :class="{ dipilih: catatan.makan.includes(item) }"
        :aria-pressed="catatan.makan.includes(item)"
        @click="saklar('makan', item)">
        {{ item }}
      </button>
    </template>
  </div>
</template>

<style scoped>
.kontrol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  padding: calc(34 * var(--s)) calc(60 * var(--s)) calc(16 * var(--s))
    calc(68 * var(--s));
  font-size: max(16px, calc(20 * var(--s)));
  font-style: italic;
}

button {
  padding: 7px 12px;
  border-bottom: 3px solid var(--jendela);
  border-radius: 0;
  background: none;
  font-weight: 800;
  transform: skewX(-8deg);
}

button:active {
  transform: skewX(-8deg) scale(0.94);
}

button:disabled {
  opacity: 0.4;
  cursor: default;
}

.dipilih {
  border-color: white;
  background: white;
  color: var(--tinta);
}

input {
  padding: 7px 10px;
  border: 0;
  border-bottom: 3px solid var(--jendela);
  background: rgb(255 255 255 / 0.1);
  color: white;
  color-scheme: dark;
  font: inherit;
}

label input {
  margin-left: 6px;
}

.cerita {
  flex: 1 1 100%;
  min-width: 0;
}

.cerita::placeholder {
  color: var(--teks-lembut);
}

@media (max-width: 899px) {
  .kontrol {
    padding: 24px 32px 14px 20px;
  }
}
</style>

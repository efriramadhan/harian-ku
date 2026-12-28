<script setup>
const daftarMood = [
  { nama: "Berat", mulut: "M14 34 Q24 22 34 34" },
  { nama: "Kurang", mulut: "M16 33 Q24 27 32 33" },
  { nama: "Biasa", mulut: "M16 31 L32 31" },
  { nama: "Baik", mulut: "M16 29 Q24 36 32 29" },
  { nama: "Senang", mulut: "M13 27 Q24 43 35 27 Z" },
];

const { catatan } = useCatatan();
</script>

<template>
  <section class="kartu mood">
    <h2>Mood</h2>

    <div class="pilihan">
      <button
        v-for="mood in daftarMood"
        :key="mood.nama"
        :class="{ aktif: catatan.mood === mood.nama }"
        :aria-pressed="catatan.mood === mood.nama"
        @click="catatan.mood = mood.nama">
        <svg viewBox="0 0 48 48">
          <circle class="wajah" cx="24" cy="24" r="22" />
          <circle class="mata" cx="17" cy="19" r="2.5" />
          <circle class="mata" cx="31" cy="19" r="2.5" />
          <path class="mulut" :d="mood.mulut" />
        </svg>
        {{ mood.nama }}
      </button>
    </div>

    <p v-if="catatan.mood">Mood hari ini: {{ catatan.mood }}</p>

    <label>
      Catatan singkat
      <textarea
        v-model="catatan.ceritaMood"
        rows="2"
        placeholder="Hari ini rasanya..." />
    </label>
  </section>
</template>

<style scoped>
.mood {
  margin-top: 16px;
  background: #ffc62e;
}

.pilihan {
  display: flex;
  gap: 4px;
  margin: 20px 0;
}

button {
  flex: 1;
  padding: 0;
  background: transparent;
  color: #151f4d;
  font-size: 14px;
}

svg {
  display: block;
  width: 100%;
  max-width: 56px;
  margin: 0 auto 6px;
  fill: none;
  stroke: #151f4d;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.2s;
}

.mata {
  fill: #151f4d;
  stroke: none;
}

.aktif {
  font-weight: 800;
}

.aktif svg {
  stroke: #ffc62e;
  transform: scale(1.1);
}

.aktif .wajah {
  fill: #151f4d;
  stroke: #151f4d;
}

.aktif .mata {
  fill: #ffc62e;
}

textarea {
  box-sizing: border-box;
  display: block;
  width: 100%;
  margin-top: 6px;
  padding: 12px;
  border: 2px solid #151f4d;
  border-radius: 16px;
  background: transparent;
  color: #151f4d;
  font: inherit;
  resize: vertical;
}

textarea::placeholder {
  color: #151f4d;
  opacity: 0.7;
}
</style>

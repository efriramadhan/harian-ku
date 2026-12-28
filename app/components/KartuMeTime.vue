<script setup>
const daftarKegiatan = [
  "Main game",
  "Baca",
  "Nonton",
  "Musik",
  "Jalan-jalan",
  "Kumpul teman",
];

const dipilih = ref([]);

function pilih(kegiatan) {
  if (dipilih.value.includes(kegiatan)) {
    dipilih.value = dipilih.value.filter((item) => item !== kegiatan);
  } else {
    dipilih.value.push(kegiatan);
  }
}
</script>

<template>
  <section class="kartu me-time">
    <h2>Me time</h2>

    <div class="pilihan">
      <button
        v-for="kegiatan in daftarKegiatan"
        :key="kegiatan"
        :class="{ aktif: dipilih.includes(kegiatan) }"
        :aria-pressed="dipilih.includes(kegiatan)"
        @click="pilih(kegiatan)">
        {{ kegiatan }}
      </button>
    </div>

    <p v-if="dipilih.length > 0">
      {{ dipilih.length }} kegiatan: {{ dipilih.join(", ") }}
    </p>
    <p v-else>Boleh pilih lebih dari satu.</p>

    <button v-if="dipilih.length > 0" class="kosongkan" @click="dipilih = []">
      Kosongkan
    </button>
  </section>
</template>

<style scoped>
.me-time {
  margin-top: 16px;
  background: #46d19a;
}

.pilihan {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

button {
  border: 2px solid #151f4d;
  background: transparent;
  color: #151f4d;
}

.aktif {
  background: #151f4d;
  color: white;
}

p {
  margin-bottom: 0;
}

.kosongkan {
  margin-top: 16px;
}
</style>

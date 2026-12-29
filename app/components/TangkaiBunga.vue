<script setup>
defineProps({
  jumlah: Number,
});

// d = bentuk daun, pangkal = titik daun menempel di tangkai
const daftarDaun = [
  {
    d: "M100 145A40 40 0 0 1 60 105A40 40 0 0 1 100 145",
    pangkal: "100px 145px",
  },
  {
    d: "M100 160A40 40 0 0 0 140 120A40 40 0 0 0 100 160",
    pangkal: "100px 160px",
  },
  {
    d: "M100 190A40 40 0 0 1 60 150A40 40 0 0 1 100 190",
    pangkal: "100px 190px",
  },
  {
    d: "M100 205A40 40 0 0 0 140 165A40 40 0 0 0 100 205",
    pangkal: "100px 205px",
  },
];
</script>

<template>
  <svg viewBox="0 0 200 215" aria-hidden="true">
    <path class="tangkai" :class="{ tumbuh: jumlah > 0 }" d="M100 0V212" />
    <path
      v-for="(daun, urutan) in daftarDaun"
      :key="daun.d"
      class="daun"
      :class="{ tumbuh: urutan < jumlah }"
      :style="{ transformOrigin: daun.pangkal }"
      :d="daun.d" />
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
}

.tangkai {
  stroke: #d5dcf0;
  stroke-width: 5;
  stroke-linecap: round;
  transition: stroke 0.3s;
}

.tangkai.tumbuh {
  stroke: #1b7d52;
}

.daun {
  fill: #d5dcf0;
  transform: scale(0.7);
  transition:
    transform 0.5s cubic-bezier(0.3, 1.8, 0.5, 1),
    fill 0.3s;
}

.daun.tumbuh {
  fill: #1b7d52;
  transform: scale(1);
}
</style>

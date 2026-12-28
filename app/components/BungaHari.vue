<script setup>
const props = defineProps({
  angka: Number,
  isi: Object,
  hariIni: Boolean,
});

const kelopak = computed(() => [
  { nama: "olahraga", warna: "#ff7a68", terisi: props.isi?.durasi > 0 },
  {
    nama: "tidur",
    warna: "#2f3ea8",
    terisi: props.isi?.jamTidur && props.isi?.jamBangun,
  },
  { nama: "mood", warna: "#ffc62e", terisi: props.isi?.mood },
  { nama: "me time", warna: "#46d19a", terisi: props.isi?.meTime.length > 0 },
]);
</script>

<template>
  <div class="hari" :class="{ sekarang: hariIni }">
    <div class="bunga">
      <span
        v-for="k in kelopak"
        :key="k.nama"
        :style="{ background: k.terisi ? k.warna : '#d5dcf0' }" />
    </div>
    <p>{{ angka }}</p>
  </div>
</template>

<style scoped>
.bunga {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
}

.bunga span {
  aspect-ratio: 1;
  border-radius: 0 100% 0 100%;
}

.bunga span:nth-child(2),
.bunga span:nth-child(3) {
  border-radius: 100% 0 100% 0;
}

p {
  width: 28px;
  margin: 4px auto 0;
  border-radius: 999px;
  font-size: 14px;
  line-height: 24px;
  text-align: center;
}

.sekarang p {
  background: #151f4d;
  color: white;
  font-weight: 800;
}
</style>

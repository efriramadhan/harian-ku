<script setup>
const props = defineProps({
  angka: Number,
  isi: Object,
  hariIni: Boolean,
});

const kelopak = computed(() => daftarKelopak(props.isi));

// 0 sampai 1, mengikuti jumlah air
const ukuranPusat = computed(() =>
  Math.min((props.isi?.airMl || 0) / TARGET_AIR, 1),
);
</script>

<template>
  <div class="hari" :class="{ sekarang: hariIni }">
    <div class="bunga">
      <span
        v-for="k in kelopak"
        :key="k.nama"
        :class="{ mekar: k.terisi }"
        :style="{ background: k.terisi ? k.warna : '#d5dcf0' }" />
      <div class="pusat" :style="{ transform: `scale(${ukuranPusat})` }" />
    </div>
    <p v-if="angka">{{ angka }}</p>
  </div>
</template>

<style scoped>
.bunga {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2%;
}

.bunga span {
  aspect-ratio: 1;
  border-radius: 0 100% 0 100%;
  transform: scale(0.8);
  transition:
    transform 0.5s cubic-bezier(0.3, 1.8, 0.5, 1),
    background 0.3s;
}

.bunga span:nth-child(2),
.bunga span:nth-child(3) {
  border-radius: 100% 0 100% 0;
}

.bunga .mekar {
  transform: scale(1);
}

.pusat {
  position: absolute;
  inset: 33%;
  border-radius: 50%;
  background: #5cc8f2;
  box-shadow: 0 0 0 2px #e9eefa;
  transition: transform 0.5s cubic-bezier(0.3, 1.8, 0.5, 1);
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

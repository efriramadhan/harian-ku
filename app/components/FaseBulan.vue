<script setup>
const props = defineProps({
  // 0 = gelap, 1 = purnama
  penuh: { type: Number, default: 0 },
});

const lebar = computed(() => Math.abs(1 - 2 * props.penuh));
const warna = computed(() =>
  props.penuh > 0.5 ? "var(--bulan)" : "var(--bulan-gelap)",
);
</script>

<template>
  <svg viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="100" fill="var(--bulan-gelap)" />
    <path d="M100 0A100 100 0 0 0 100 200Z" fill="var(--bulan)" />
    <circle
      class="batas"
      cx="100"
      cy="100"
      r="100"
      :fill="warna"
      :style="{ transform: `scaleX(${lebar})` }" />
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.batas {
  transform-origin: 100px 100px;
  transition: transform 0.6s cubic-bezier(0.3, 1.2, 0.5, 1);
}
</style>

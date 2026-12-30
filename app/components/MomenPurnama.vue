<script setup>
defineProps({
  tampil: Boolean,
  lantai: { type: Number, default: 1 },
});
</script>

<template>
  <Transition name="sabet" :duration="{ enter: 700, leave: 600 }">
    <div v-if="tampil" class="momen" role="status">
      <i class="pita bayangan" />
      <div class="pita utama">
        <strong>Purnama!</strong>
        <p>Lantai {{ lantai }} lengkap</p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.momen {
  position: fixed;
  inset: 0;
  z-index: 5;
  overflow: hidden;
  font-style: italic;
  pointer-events: none;
}

.pita {
  position: absolute;
  right: -10vw;
  left: -10vw;
  height: 34vh;
  rotate: -5deg;
}

.bayangan {
  top: 37vh;
  background: var(--tinta);
}

.utama {
  top: 32vh;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3vw;
  background: white;
  color: var(--tinta);
}

strong {
  font-size: min(16vw, 34vh);
  font-weight: 800;
  font-stretch: 64%;
  line-height: 0.8;
  letter-spacing: -0.03em;
}

p {
  margin: 0;
  color: var(--langit);
  font-size: max(20px, 2.6vw);
  font-weight: 800;
  line-height: 1.1;
}

/* Pita masuk dari kanan, lalu keluar ke kiri */
.sabet-enter-active .pita {
  transition: translate 0.45s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.sabet-enter-active .utama {
  transition-delay: 0.1s;
}

.sabet-enter-from .pita {
  translate: 110% 0;
}

.sabet-leave-active .pita {
  transition: translate 0.4s cubic-bezier(0.7, 0, 0.9, 0.3);
}

.sabet-leave-active .bayangan {
  transition-delay: 0.1s;
}

.sabet-leave-to .pita {
  translate: -110% 0;
}
</style>

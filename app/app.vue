<script setup>
const { semua, muat, simpan } = useCatatan();
useHead({
  titleTemplate: (judul) => (judul ? `${judul} | Harianku` : "Harianku"),
});

onMounted(() => {
  muat();
  watch(semua, simpan, { deep: true });
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
body {
  margin: 0;
  background: var(--langit);
  font-family: "Archivo Variable", sans-serif;
  font-size: 18px;
}

button {
  border: 0;
  color: white;
  font: inherit;
  cursor: pointer;
  transition: transform 0.15s;
}

.muncul-enter-active,
.muncul-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}

.muncul-enter-from {
  opacity: 0;
  transform: translateX(-24px);
}

.muncul-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
</style>

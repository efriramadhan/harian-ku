<script setup>
const { hariIni, semua, muat, simpan } = useCatatan();

const tengahMalam = useState("tengah-malam", cekTengahMalam);

useHead({
  titleTemplate: (judul) => (judul ? `${judul} | Harianku` : "Harianku"),
  htmlAttrs: {
    class: () => (tengahMalam.value ? "tengah-malam" : ""),
  },
});

function cekWaktu() {
  tengahMalam.value = cekTengahMalam();

  // Kalau harinya sudah ganti, muat ulang supaya naik ke lantai baru
  if (tanggalSekarang() !== hariIni) location.reload();
}

let pengingat;

onMounted(() => {
  muat();
  watch(semua, simpan, { deep: true });

  cekWaktu();
  pengingat = setInterval(cekWaktu, 60 * 1000);
});

onUnmounted(() => clearInterval(pengingat));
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

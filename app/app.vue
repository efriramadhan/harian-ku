<script setup>
const { semua, muat, simpan } = useCatatan();

const tengahMalam = useState("tengah-malam", cekTengahMalam);
const hari = useState("hari", tanggalSekarang);

// Layar yang tampil saat waktunya berganti
const pergantian = reactive({
  tampil: false,
  malam: false,
  jam: "",
  lantai: 1,
});

useHead({
  titleTemplate: (judul) => (judul ? `${judul} | Harianku` : "Harianku"),
  htmlAttrs: {
    class: () => (tengahMalam.value ? "tengah-malam" : "siang"),
  },
});

function tunggu(ms) {
  return new Promise((selesai) => setTimeout(selesai, ms));
}

function terapkanWaktu() {
  tengahMalam.value = cekTengahMalam();
  hari.value = tanggalSekarang();
}

async function mainkanPergantian() {
  const kurangiGerakan = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (kurangiGerakan) return terapkanWaktu();

  pergantian.malam = cekTengahMalam();
  pergantian.jam = jamSekarang();
  pergantian.lantai = Number(tanggalSekarang().slice(8));
  pergantian.tampil = true;

  // Warnanya diganti saat layar sudah tertutup air
  await tunggu(2400);
  terapkanWaktu();

  await tunggu(2000);
  pergantian.tampil = false;
}

function cekWaktu() {
  const berubah =
    cekTengahMalam() !== tengahMalam.value || tanggalSekarang() !== hari.value;
  if (berubah && !pergantian.tampil) mainkanPergantian();
}

let pengingat;

onMounted(() => {
  muat();
  watch(semua, simpan, { deep: true });

  // Pertama kali dibuka malam ini, mainkan animasinya sekali
  if (tengahMalam.value && !sessionStorage.getItem("malam-dibuka"))
    mainkanPergantian();
  if (tengahMalam.value) sessionStorage.setItem("malam-dibuka", "ya");

  pengingat = setInterval(cekWaktu, 5 * 1000);
});

onUnmounted(() => clearInterval(pengingat));
</script>

<template>
  <div>
    <!-- key berubah saat ganti hari, jadi semua halaman memakai tanggal baru -->
    <NuxtLayout :key="hari">
      <NuxtPage />
    </NuxtLayout>

    <PergantianWaktu v-bind="pergantian" />
  </div>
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
    animation: none !important;
  }
}
</style>

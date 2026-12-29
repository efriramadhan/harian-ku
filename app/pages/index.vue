<script setup>
const { catatan } = useCatatan();

const tanggal = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Jakarta",
});
</script>

<template>
  <div>
    <PapanHari
      :catatan="catatan"
      :keterangan="tanggal"
      judul="Hari ini ngapain aja?" />
    <TamanMinggu />
  </div>
</template>

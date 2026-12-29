<script setup>
definePageMeta({ layout: "malam" });

const { hariIni } = useCatatan();
</script>

<template>
  <div>
    <PemandanganMalam :tanggal="hariIni" />
    <MenuHarian />
  </div>
</template>

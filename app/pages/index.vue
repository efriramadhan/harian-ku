<script setup>
const { hariIni } = useCatatan();
</script>

<template>
  <div>
    <PemandanganMalam :tanggal="hariIni" />
    <MenuHarian />
  </div>
</template>

<script setup>
const { hariIni, catatan } = useCatatan();
</script>

<template>
  <div class="layar">
    <FaseBulan class="bulan" :penuh="jumlahTerisi(catatan) / 6" />
    <MenaraBulan class="menara" :tanggal="hariIni" />
  </div>
</template>

<style scoped>
.layar {
  position: relative;
  max-width: 760px;
  aspect-ratio: 760 / 600;
  margin: 0 auto;
  overflow: hidden;
  background: linear-gradient(var(--langit) 92%, var(--air) 92%);
}

.bulan {
  position: absolute;
  top: 6%;
  left: 5%;
  width: 65%;
}

.menara {
  position: absolute;
  bottom: 6%;
  left: 40%;
  width: 60%;
}
</style>

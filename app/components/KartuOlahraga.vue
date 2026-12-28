<script setup>
const { catatan } = useCatatan();

function tambah(menit) {
  catatan.value.durasi += menit;
}
</script>

<template>
  <section class="kartu olahraga">
    <h2>Olahraga</h2>
    <p class="angka">{{ catatan.durasi }}<span>menit</span></p>

    <div class="tombol">
      <button @click="tambah(5)">+5</button>
      <button @click="tambah(15)">+15</button>
      <button @click="tambah(30)">+30</button>
      <button @click="catatan.durasi = 0">Ulang</button>
    </div>

    <p v-if="catatan.durasi >= 30">Mantap, sudah 30 menit lebih!</p>
  </section>
</template>

<style scoped>
.olahraga {
  background: #ff7a68;
}

.angka {
  margin: 12px 0 20px;
  font-size: 88px;
  font-weight: 800;
  line-height: 1;
}

.angka span {
  margin-left: 8px;
  font-size: 22px;
}

.tombol {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>

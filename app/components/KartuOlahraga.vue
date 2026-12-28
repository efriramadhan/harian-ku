<script setup>
const durasi = ref(0);

function tambah(menit) {
  durasi.value += menit;
}
</script>

<template>
  <section class="kartu olahraga">
    <h2>Olahraga</h2>
    <p class="angka">{{ durasi }}<span>menit</span></p>

    <div class="tombol">
      <button @click="tambah(5)">+5</button>
      <button @click="tambah(15)">+15</button>
      <button @click="tambah(30)">+30</button>
      <button @click="durasi = 0">Ulang</button>
    </div>

    <p v-if="durasi >= 30">Mantap, sudah 30 menit lebih!</p>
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
  gap: 8px;
}
</style>

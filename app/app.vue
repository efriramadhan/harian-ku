<script setup>
const tanggal = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Jakarta",
});

const durasi = ref(0);

function tambah(menit) {
  durasi.value += menit;
}
</script>

<template>
  <main>
    <p class="tanggal">{{ tanggal }}</p>
    <h1>Hari ini ngapain aja?</h1>

    <section class="kartu">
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
    <KartuTidur />
    <KartuMood />
  </main>
</template>

<style>
body {
  margin: 0;
  background: #e9eefa;
  color: #151f4d;
  font-family: system-ui, sans-serif;
}

main {
  max-width: 480px;
  margin: 0 auto;
  padding: 48px 20px;
}

h1 {
  margin: 4px 0 28px;
  font-size: 44px;
  line-height: 1;
}

.tanggal {
  margin: 0;
}

.kartu {
  padding: 28px;
  border-radius: 32px;
  background: #ff7a68;
}

.kartu h2 {
  margin: 0;
  font-size: 22px;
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

button {
  padding: 12px 20px;
  border: 0;
  border-radius: 999px;
  background: #151f4d;
  color: white;
  font: inherit;
  cursor: pointer;
}
</style>

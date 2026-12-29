<script setup>
const { catatan } = useCatatan();

const tanggal = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Jakarta",
});

const jumlahTerisi = computed(
  () => daftarKelopak(catatan.value).filter((k) => k.terisi).length,
);
</script>

<template>
  <div>
    <div class="beranda">
      <div class="pembuka">
        <div>
          <p class="tanggal">{{ tanggal }}</p>
          <h1>Hari ini ngapain aja?</h1>
          <p class="jumlah">{{ jumlahTerisi }} dari 4 kelopak sudah mekar</p>
        </div>
        <div class="tanaman">
          <BungaHari :isi="catatan" class="mahkota" />
          <TangkaiBunga :jumlah="catatan.makan.length" class="batang" />
        </div>
      </div>

      <div class="daftar-kartu">
        <KartuOlahraga />
        <KartuTidur />
        <KartuMood />
        <KartuMeTime />
        <KartuAir />
        <KartuMakan />
      </div>
    </div>

    <TamanMinggu />
  </div>
</template>

<style scoped>
.pembuka {
  display: grid;
  grid-template-columns: 1fr 112px;
  gap: 16px;
  align-items: center;
  margin-bottom: 28px;
}

.pembuka h1 {
  margin: 8px 0 12px;
}

.tanggal,
.jumlah {
  margin: 0;
}

.tanaman {
  max-width: 220px;
}

.mahkota {
  position: relative;
  z-index: 1;
}

.batang {
  margin-top: -50%;
}

.daftar-kartu {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

@media (min-width: 900px) {
  .beranda {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 48px;
    align-items: start;
  }

  .pembuka {
    position: sticky;
    top: 40px;
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .daftar-kartu {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>

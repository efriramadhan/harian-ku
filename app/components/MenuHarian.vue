<script setup>
const { catatan } = useCatatan();

const aktif = ref("Olahraga");
</script>

<template>
  <ul class="menu">
    <li
      v-for="(kategori, urutan) in daftarKategori"
      :key="kategori.nama"
      :class="{ aktif: kategori.nama === aktif }"
      :style="{ '--urutan': urutan }">
      <button
        class="baris"
        :aria-expanded="kategori.nama === aktif"
        @click="aktif = kategori.nama">
        <span class="nama">{{ kategori.nama }}</span>
        <span :key="kategori.nilai(catatan)[0]" class="nilai">
          {{ kategori.nilai(catatan)[0] }}
          <small>{{ kategori.nilai(catatan)[1] }}</small>
        </span>
      </button>

      <div class="laci">
        <div class="laci-isi">
          <KontrolKategori
            v-if="kategori.nama === aktif"
            :nama="kategori.nama" />
        </div>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.menu {
  /* Satuan ukuran yang mengikuti besar layar */
  --s: min(1.25px, 100dvh / 800, 100vw / 1536);
  position: relative;
  z-index: 1;
  width: calc(880 * var(--s));
  margin: 0;
  padding: calc(12 * var(--s)) 0 calc(8 * var(--s));
  list-style: none;
}

.baris {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: calc(20 * var(--s));
  width: 100%;
  height: calc(80 * var(--s));
  padding: 0 0 0 calc((212 - var(--urutan) * 32) * var(--s));
  border-radius: 0;
  background: none;
  color: white;
  font-style: italic;
  text-align: left;
  transition:
    height 0.35s,
    padding 0.35s,
    color 0.2s;
}

.baris:active {
  transform: none;
}

/* Panel putih yang meluncur dari kiri */
.baris::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: white;
  clip-path: polygon(0 0, 86% 0, 100% 100%, 0 86%);
  transform: translateX(-101%);
  transition: transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1);
}

.nama {
  font-size: calc(88 * var(--s));
  font-weight: 800;
  font-stretch: 64%;
  line-height: 0.95;
  letter-spacing: -0.02em;
  word-spacing: 0.12em;
  white-space: nowrap;
  transition:
    font-size 0.35s,
    translate 0.2s;
}

li:not(.aktif) .baris:hover .nama {
  translate: calc(14 * var(--s)) 0;
}

.nilai {
  padding-top: calc(26 * var(--s));
  color: var(--teks-lembut);
  font-size: max(16px, calc(26 * var(--s)));
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}

.nilai small {
  font-size: 1em;
}

.aktif .baris {
  height: calc(134 * var(--s));
  padding-left: calc(68 * var(--s));
  color: var(--tinta);
}

.aktif .baris::before {
  transform: none;
}

.aktif .nama {
  font-size: calc(126 * var(--s));
}

.aktif .nilai {
  padding: 0 0 0 calc(24 * var(--s));
  color: var(--langit);
  font-size: calc(92 * var(--s));
  font-weight: 800;
  font-stretch: 66%;
  letter-spacing: -0.03em;
}

.aktif .nilai small {
  color: var(--tinta);
  font-size: max(15px, calc(21 * var(--s)));
  font-stretch: 100%;
  letter-spacing: 0;
}

/* Laci tombol yang membuka ke bawah */
.laci {
  display: grid;
  grid-template-rows: 0fr;
  width: 86%;
  margin-top: 0;
  background: var(--tinta);
  clip-path: polygon(0 0, 100% 0, 95% 100%, 0 100%);
  transition: grid-template-rows 0.35s;
}

.laci-isi {
  min-height: 0;
  overflow: hidden;
}

.aktif .laci {
  grid-template-rows: 1fr;
  margin: calc(-20 * var(--s)) 0 calc(14 * var(--s));
}

@media (max-width: 899px) {
  .menu {
    --s: calc(100vw / 690);
    width: 100%;
    padding: 24px 0 32px;
  }

  .baris {
    justify-content: space-between;
    padding: 0 20px;
  }

  .aktif .baris {
    padding: 0 48px 0 20px;
  }

  .laci {
    width: 96%;
  }
}

/* Saat halaman dibuka, menunya meluncur masuk bergantian */
li {
  animation: meluncur 0.5s cubic-bezier(0.2, 0.9, 0.3, 1) backwards;
  animation-delay: calc(0.1s + var(--urutan) * 80ms);
}

@keyframes meluncur {
  from {
    translate: -110% 0;
  }
}

/* Angkanya melompat setiap kali berubah */
.nilai {
  animation: lompat 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.4);
}

@keyframes lompat {
  from {
    scale: 1.35;
    translate: 0 -10px;
  }
}
</style>

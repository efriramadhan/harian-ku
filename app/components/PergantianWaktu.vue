<script setup>
defineProps({
  tampil: Boolean,
  malam: Boolean,
  jam: { type: String, default: "" },
  lantai: { type: Number, default: 1 },
});
</script>

<template>
  <Transition name="ombak" :duration="{ enter: 2300, leave: 2300 }">
    <div
      v-if="tampil"
      class="tirai"
      :class="malam ? 'tengah-malam' : 'siang'"
      role="status">
      <i class="lapis satu" />
      <i class="lapis dua" />
      <i class="lapis tiga" />

      <div class="teks">
        <strong>{{ jam }}</strong>
        <p>Lantai {{ lantai }}</p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.tirai {
  position: fixed;
  inset: 0;
  z-index: 10;
  overflow: hidden;
  color: white;
  font-style: italic;
}

/* Tiga lapis air yang naik bergantian */
.lapis {
  position: absolute;
  inset: -12vh -10vw;
  border-radius: 50% 50% 50% 50% / 8vh 8vh 8vh 8vh;
}

.satu {
  background: var(--kilau);
}

.dua {
  background: var(--langit);
}

.tiga {
  background: var(--air);
}

.teks {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  text-align: center;
}

strong {
  font-size: min(34vw, 58vh);
  font-weight: 800;
  font-stretch: 62%;
  line-height: 0.8;
  letter-spacing: -0.04em;
}

p {
  margin: 4vh 0 0;
  color: var(--jendela);
  font-size: max(24px, 3vw);
  font-weight: 800;
}

/* Naik dari bawah */
.ombak-enter-active .lapis {
  transition: transform 1.6s cubic-bezier(0.6, 0, 0.2, 1);
}

.ombak-enter-from .lapis {
  transform: translateY(125%);
}

/* Lanjut naik sampai keluar layar */
.ombak-leave-active .lapis {
  transition: transform 1.6s cubic-bezier(0.6, 0, 0.2, 1);
}

.ombak-leave-to .lapis {
  transform: translateY(-125%);
}

.ombak-enter-active .dua,
.ombak-leave-active .dua {
  transition-delay: 0.3s;
}

.ombak-enter-active .tiga,
.ombak-leave-active .satu {
  transition-delay: 0.6s;
}

.ombak-enter-active .teks {
  transition:
    opacity 0.6s 1.5s,
    transform 0.8s 1.5s cubic-bezier(0.2, 0.9, 0.3, 1);
}

.ombak-enter-from .teks {
  opacity: 0;
  transform: translateX(-80px);
}

.ombak-leave-active .teks {
  transition:
    opacity 0.4s,
    transform 0.4s;
}

.ombak-leave-to .teks {
  opacity: 0;
  transform: translateX(80px);
}
</style>

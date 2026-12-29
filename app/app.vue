<script setup>
const { semua, muat, simpan } = useCatatan();
useHead({
  titleTemplate: (judul) => (judul ? `${judul} | Harianku` : "Harianku"),
});

onMounted(() => {
  muat();
  watch(semua, simpan, { deep: true });
});
</script>

<template>
  <header>
    <NuxtLink to="/" class="merek">
      <img src="/favicon.svg" alt="" width="28" height="28" />
      Harianku
    </NuxtLink>
    <nav>
      <NuxtLink to="/">Hari ini</NuxtLink>
      <NuxtLink to="/kalender">Kalender</NuxtLink>
    </nav>
  </header>

  <main>
    <NuxtPage />
  </main>
</template>

<style>
body {
  margin: 0;
  background: #e9eefa;
  color: #151f4d;
  font-family: "Gabarito Variable", sans-serif;
  font-size: 18px;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1080px;
  margin: 0 auto;
  padding: 20px 20px 0;
}

header a {
  color: #151f4d;
  text-decoration: none;
}

.merek {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 800;
}

nav {
  display: flex;
  gap: 4px;
}

nav a {
  padding: 10px 16px;
  border-radius: 999px;
}

nav a.router-link-exact-active {
  background: #151f4d;
  color: white;
}

main {
  max-width: 1080px;
  margin: 0 auto;
  padding: 40px 20px;
}

h1 {
  margin: 4px 0 28px;
  font-size: clamp(44px, 6vw, 68px);
  font-weight: 800;
  line-height: 0.95;
}

.kartu {
  padding: 28px;
  border-radius: 32px;
}

.kartu h2 {
  margin: 0;
  font-size: 28px;
  line-height: 1;
}

button {
  padding: 12px 20px;
  border: 0;
  border-radius: 999px;
  background: #151f4d;
  color: white;
  font: inherit;
  cursor: pointer;
  transition: transform 0.15s;
}

button:active {
  transform: scale(0.94);
}

.sempit {
  max-width: 560px;
  margin: 0 auto;
}

.muncul-enter-active,
.muncul-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}

.muncul-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.muncul-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
</style>

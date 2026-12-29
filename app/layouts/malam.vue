<template>
  <div class="layar">
    <!-- Pecahan cahaya di langit -->
    <svg
      class="langit"
      viewBox="0 0 1536 800"
      preserveAspectRatio="none"
      aria-hidden="true">
      <path d="M0 0H760L500 800H0Z" fill="var(--langit-tua)" />
      <path
        d="M620 0H1010L560 800H360Z"
        fill="var(--langit-muda)"
        opacity="0.55" />
      <path d="M1536 0V330L1280 0Z" fill="var(--kilau)" />
    </svg>
    <div class="air" />

    <div class="kepala">
      <NuxtLink to="/baru" class="nama">Harianku</NuxtLink>
      <nav>
        <NuxtLink to="/baru">Hari ini</NuxtLink>
        <NuxtLink to="/kalender">Kalender</NuxtLink>
      </nav>
    </div>

    <slot />
  </div>
</template>

<style scoped>
.layar {
  position: relative;
  min-height: 100dvh;
  overflow: hidden;
  background: var(--langit);
  color: white;
  font-family: "Archivo Variable", sans-serif;
  font-weight: 600;
}

.langit {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.air {
  position: absolute;
  inset: auto -5% 0;
  height: 20%;
  border-radius: 50% 50% 0 0 / 14px 14px 0 0;
  background: var(--air);
}

.kepala {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 48px;
  font-style: italic;
}

.kepala a {
  color: white;
  text-decoration: none;
}

.nama {
  font-size: 26px;
  font-weight: 800;
  font-stretch: 80%;
}

nav {
  display: flex;
  gap: 28px;
}

.kepala nav a {
  padding: 4px 0;
  border-bottom: 3px solid transparent;
  border-radius: 0;
  background: none;
}

.kepala nav a.router-link-exact-active {
  border-color: white;
  font-weight: 800;
}

@media (max-width: 899px) {
  .kepala {
    padding: 16px 20px;
  }

  nav {
    gap: 18px;
  }
}
</style>

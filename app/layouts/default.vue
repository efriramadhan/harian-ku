<template>
  <div>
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
      <slot />
    </main>
  </div>
</template>

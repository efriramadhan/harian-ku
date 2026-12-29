// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: [
    "@fontsource-variable/gabarito",
    "@fontsource-variable/archivo/standard.css",
    "@fontsource-variable/archivo/standard-italic.css",
    "~/assets/css/warna.css",
  ],
  app: {
    head: {
      htmlAttrs: { lang: "id" },
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    },
    pageTransition: { name: "muncul", mode: "out-in" },
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
});

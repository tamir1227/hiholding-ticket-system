export default defineNuxtConfig({
  // 1. Модулиуд
  modules: ['@nuxt/ui'],
  devtools: { enabled: true },

  ssr: false,

  // 2. CSS-ээ бүртгүүлэх
  css: ['~/assets/css/main.css'],

  // 3. Таны файлууд 'app/' хавтсанд байгааг Nuxt-д мэдэгдэх
  future: {
    compatibilityVersion: 4,
  },
})

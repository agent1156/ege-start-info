import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  modules: [
    '@nuxt/image', 
    '@nuxtjs/seo'
  ],
  compatibilityDate: '2026-08-30',
  devtools: { enabled: true },
  css: ['~/assets/styles/main.scss'],
  
  // Объясняем Nuxt, куда ведет тильда
  alias: {
    '~': fileURLToPath(new URL('./', import.meta.url)),
    '@': fileURLToPath(new URL('./', import.meta.url))
  },

  // --- НАСТРОЙКИ ДЛЯ SEO ---
  site: {
    url: 'http://111.88.115.235', // Позже замените на реальный домен (например, https://it-start.ru)
    name: 'IT START',
    description: 'Онлайн-платформа для подготовки к ЕГЭ и ОГЭ по информатике.',
    defaultLocale: 'ru',
  },

  // Закрываем служебные страницы от индексации
  routeRules: {
    '/admin/**': { robots: 'noindex, nofollow' },
    '/api/**': { robots: 'noindex, nofollow' },
  },

  // НАСТРОЙКИ API
  runtimeConfig: {
    public: {
      apiBase: 'http://111.88.115.235'
    },
  },
})
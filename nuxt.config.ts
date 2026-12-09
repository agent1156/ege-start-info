import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  modules: [
    '@nuxt/image', 
    '@nuxtjs/seo'
  ],
  compatibilityDate: '2026-08-30',
  devtools: { enabled: true },
  css: ['~/assets/styles/main.scss'],
  
  alias: {
    '~': fileURLToPath(new URL('./', import.meta.url)),
    '@': fileURLToPath(new URL('./', import.meta.url))
  },

  // --- НАСТРОЙКИ ДЛЯ SEO ---
  site: {
    url: 'http://111.88.115.235',
    name: 'IT START',
    description: 'Онлайн-платформа для подготовки к ЕГЭ и ОГЭ по информатике.',
    defaultLocale: 'ru',
  },

  // --- ГЕНЕРАЦИЯ SITEMAP (ДИНАМИЧЕСКИЕ СТРАНИЦЫ) ---
  sitemap: {
    urls: async () => {
      try {
        // 1. Запрашиваем у Django список всех номеров заданий
        const response = await $fetch<any[]>('http://111.88.115.235/api/task-numbers/')
        
        // 2. Формируем пути для карты сайта
        return response.map((task) => ({
          loc: `/tasks/${task.slug}`, // Ссылка на конкретную задачу
          changefreq: 'weekly',
          priority: 0.8
        }))
      } catch (error) {
        console.error('Ошибка при генерации sitemap:', error)
        return [] // Если API упал, отдаем пустой массив
      }
    }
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
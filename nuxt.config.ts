import { fileURLToPath } from 'node:url'

// Адрес API для серверных запросов (sitemap, SSR)
const API_URL = 'http://127.0.0.1:8000'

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
    url: 'https://techiev.ru',
    name: 'Подготовка к ЕГЭ по информатике - Виталий Течиев',
    description: 'Онлайн-платформа для подготовки к ЕГЭ и ОГЭ по информатике.',
    defaultLocale: 'ru',
  },

  // --- ГЕНЕРАЦИЯ SITEMAP ---
  sitemap: {
    urls: async () => {
      try {
        const tasksResponse = await fetch(`${API_URL}/api/task-numbers/`)
        let taskUrls: any[] = []
        if (tasksResponse.ok) {
          const tasks = await tasksResponse.json()
          taskUrls = tasks.map((task: any) => ({
            loc: `/tasks/${task.slug}`,
            changefreq: 'weekly',
            priority: 0.8
          }))
        }

        const ogeResponse = await fetch(`${API_URL}/api/oge/task-numbers/`)
        let ogeUrls: any[] = []
        if (ogeResponse.ok) {
          const ogeTasks = await ogeResponse.json()
          ogeUrls = ogeTasks.map((task: any) => ({
            loc: `/taskoge/${task.slug}`,
            changefreq: 'weekly',
            priority: 0.8
          }))
        }

        const newsResponse = await fetch(`${API_URL}/api/news/`)
        let newsUrls: any[] = []
        if (newsResponse.ok) {
          const news = await newsResponse.json()
          const newsArray = Array.isArray(news) ? news : (news.results || [])
          newsUrls = newsArray.map((item: any) => ({
            loc: `/news/${item.slug}`,
            changefreq: 'monthly',
            priority: 0.6
          }))
        }

        return [...taskUrls, ...ogeUrls, ...newsUrls]
      } catch (error) {
        console.error('ОШИБКА SITEMAP:', error)
        return []
      }
    }
  },

  // --- ROUTE RULES ---
  routeRules: {
    '/admin/**': { robots: 'noindex, nofollow' },
    // Проксируем /api на Django для SSR-запросов Nuxt
    '/api/**': { proxy: 'http://127.0.0.1:8000/api/**' },
  },

  // --- RUNTIME CONFIG ---
  runtimeConfig: {
    public: {
      // Пусто в production → запросы идут на /api/... через proxy/nginx.
      // В dev можно задать NUXT_PUBLIC_API_BASE=http://127.0.0.1:8000
      apiBase: process.env.NUXT_PUBLIC_API_BASE || ''
    },
  }
})
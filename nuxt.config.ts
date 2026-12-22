import { fileURLToPath } from 'node:url'

// 1. Адрес API для серверных запросов (sitemap, SSR).
// Django всегда на локальном порту — и в dev, и в production.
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
        // 1. Запрашиваем номера заданий ЕГЭ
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

        // 2. Запрашиваем номера заданий ОГЭ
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

        // 3. Запрашиваем новости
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

        // Объединяем всё
        return [...taskUrls, ...ogeUrls, ...newsUrls]

      } catch (error) {
        console.error('ОШИБКА SITEMAP:', error)
        return []
      }
    }
  },

  // Закрываем служебные страницы от индексации
  routeRules: {
    '/admin/**': { robots: 'noindex, nofollow' },
    '/api/**': { robots: 'noindex, nofollow' },
  },

  // НАСТРОЙКИ API ДЛЯ ФРОНТЕНДА
  runtimeConfig: {
    public: {
      // В production запросы идут на тот же домен через Nginx (/api/...),
      // В development — напрямую на локальный Django.
      // apiBase = '' — потому что в коде страниц уже есть '/api/...'
      apiBase: process.env.NODE_ENV === 'production'
        ? ''
        : 'http://127.0.0.1:8000'
    },
  }
})
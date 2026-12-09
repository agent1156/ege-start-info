import { fileURLToPath } from 'node:url'

// 1. Выносим адрес API наверх (до defineNuxtConfig)
const API_URL = process.env.NODE_ENV === 'production' 
  ? 'http://127.0.0.1:8000' 
  : 'http://111.88.115.235'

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

  // --- ГЕНЕРАЦИЯ SITEMAP ---
  sitemap: {
    urls: async () => {
      try {
        // 1. Запрашиваем задачи
        const tasksResponse = await fetch(`${API_URL}/api/task-numbers/`)
        let taskUrls = []
        if (tasksResponse.ok) {
          const tasks = await tasksResponse.json()
          taskUrls = tasks.map((task: any) => ({
            loc: `/tasks/${task.slug}`,
            changefreq: 'weekly',
            priority: 0.8
          }))
        }

        // 2. Запрашиваем новости
        const newsResponse = await fetch(`${API_URL}/api/news/`)
        let newsUrls = []
        if (newsResponse.ok) {
          const news = await newsResponse.json()
          // Если API возвращает объект с массивом (например, { results: [...] })
          const newsArray = Array.isArray(news) ? news : (news.results || [])
          
          newsUrls = newsArray.map((item: any) => ({
            loc: `/news/${item.slug}`, // Проверьте, что у новости есть поле slug
            changefreq: 'monthly',
            priority: 0.6
          }))
        }

        // Объединяем задачи и новости
        return [...taskUrls, ...newsUrls]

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
      apiBase: process.env.NODE_ENV === 'production' ? '/api' : 'http://111.88.115.235'
    },
  },
})
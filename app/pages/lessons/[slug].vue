<template>
  <div class="lesson-detail-page">
    <div class="container">
      
      <!-- Хлебные крошки -->
      <nav aria-label="breadcrumb" class="breadcrumbs">
        <ol class="breadcrumbs__list">
          <li class="breadcrumbs__item">
            <NuxtLink to="/" class="breadcrumbs__link">Главная</NuxtLink>
          </li>
          <li class="breadcrumbs__item">
            <NuxtLink to="/classes" class="breadcrumbs__link">Классы</NuxtLink>
          </li>
          <li class="breadcrumbs__item">
            <NuxtLink :to="`/classes/${classSlug}`" class="breadcrumbs__link">
              {{ cls?.title || 'Класс' }}
            </NuxtLink>
          </li>
          <li class="breadcrumbs__item breadcrumbs__item--current" aria-current="page">
            {{ lesson?.title || 'Загрузка...' }}
          </li>
        </ol>
      </nav>

      <!-- Состояние загрузки -->
      <div v-if="pending" class="state">Загрузка урока...</div>
      
      <!-- Ошибка -->
      <div v-else-if="error" class="state state--error">Урок не найден.</div>

      <!-- Контент урока -->
      <div v-else-if="lesson">
        
        <!-- Шапка урока -->
        <header class="lesson-header">
          <div class="lesson-header__top">
            <div class="lesson-num">{{ String(lesson.number).padStart(2, '0') }}</div>
            <div class="lesson-type">Модуль · {{ cls?.title || 'Обучение' }}</div>
          </div>
          <h1>{{ lesson.title }}</h1>
          <div class="lesson-tags">
            <span v-if="lesson.topic" class="tag">Тема: {{ lesson.topic.title }}</span>
            <span v-if="lesson.difficulty" class="tag">Сложность: {{ lesson.difficulty.title }}</span>
            <span v-if="lesson.exam_type" class="tag">Экзамен: {{ lesson.exam_type.title }}</span>
            <span class="tag">Формат: PDF</span>
          </div>
        </header>

        <!-- Контент -->
        <div class="lesson-content">
          
          <!-- Блок с PDF -->
          <div class="pdf-container">
            <div class="pdf-header">
              <span class="pdf-title">Конспект урока (PDF)</span>
            </div>
            
            <iframe 
              v-if="lesson.download_file"
              :src="lesson.download_file" 
              class="pdf-iframe"
              title="PDF документ"
            ></iframe>
            
            <div v-else class="pdf-placeholder">
              <p>Файл с конспектом еще не загружен.</p>
            </div>
          </div>

          <!-- Боковая панель -->
          <aside class="lesson-sidebar">
            
            <!-- Кнопка скачать -->
            <div class="sidebar-widget">
              <h3>Материалы урока</h3>
              
              <a 
                v-if="lesson.download_file" 
                :href="lesson.download_file" 
                class="btn-download" 
                target="_blank" 
                download
              >
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                </svg>
                Скачать PDF
              </a>
              <p v-else class="text-muted" style="font-size: 13px;">Файл недоступен</p>
            </div>

            <!-- Информация об уроке (ИСПРАВЛЕНО) -->
            <div class="sidebar-widget">
              <h3>Информация</h3>
              <ul>
                <li>
                  <span class="label">Тема</span>
                  <span class="value">{{ lesson.topic?.title || '—' }}</span>
                </li>
                <li>
                  <span class="label">Сложность</span>
                  <span class="value">{{ lesson.difficulty?.title || '—' }}</span>
                </li>
                <li>
                  <span class="label">Тип</span>
                  <span class="value">{{ lesson.exam_type?.title || '—' }}</span>
                </li>
              </ul>
            </div>

            <!-- Кнопка перехода к практике -->
            <a href="#" class="btn-practice">Перейти к практике</a>

          </aside>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const route = useRoute()

// Получаем оба слага из URL (класс и урок)
const classSlug = route.params.classSlug
const lessonSlug = route.params.lessonSlug

// Описываем интерфейс данных
interface LessonPlan {
  id: number
  title: string
  number: number
  description: string
  slug: string
  download_file: string | null
  topic: { title: string } | null
  difficulty: { title: string } | null
  exam_type: { title: string } | null
}

// 1. Запрашиваем данные урока
const { data: lesson, pending, error } = await useFetch<LessonPlan>(
  `${config.public.apiBase}/api/lessons/${lessonSlug}/`
)

// 2. Запрашиваем инфу о классе для хлебных крошек
const { data: cls } = await useFetch<any>(
  `${config.public.apiBase}/api/classes/${classSlug}/`
)
useSeoMeta({
  title: () => lesson.value ? `${lesson.value.title} — План урока | IT START` : 'План урока',
  description: () => lesson.value ? `${lesson.value.description}` : '',
  ogTitle: () => lesson.value ? lesson.value.title : '',
})
</script>

<style scoped>
/* =========================================
   ПЕРЕМЕННЫЕ И БАЗОВЫЕ СТИЛИ
   ========================================= */
.lesson-detail-page {
  --bg: #ffffff;
  --bg-soft: #f8fafc;
  --card: #ffffff;
  --border: #e2e8f0;
  --border-strong: #cbd5e1;
  --ink: #0f172a;
  --ink-soft: #475569;
  --muted: #94a3b8;
  --accent: #2563eb;
  --accent-light: #eff6ff;
  --font-mono: 'IBM Plex Mono', ui-monospace, 'Courier New', monospace;

  background-color: var(--bg-soft);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px 80px;
}

/* =========================================
   ХЛЕБНЫЕ КРОШКИ
   ========================================= */
.breadcrumbs { margin-bottom: 32px; }
.breadcrumbs__list { display: flex; flex-wrap: wrap; align-items: center; list-style: none; gap: 10px; padding: 0; margin: 0; }
.breadcrumbs__item { display: inline-flex; align-items: center; font-size: 14px; color: var(--ink-soft); }
.breadcrumbs__item:not(:last-child)::after { content: '·'; margin-left: 10px; color: var(--ink-soft); font-weight: 700; font-size: 16px; line-height: 1; }
.breadcrumbs__link { color: var(--ink-soft); text-decoration: none; transition: color 0.2s ease; }
.breadcrumbs__link:hover { color: var(--ink); }
.breadcrumbs__item--current { color: var(--muted); }

/* =========================================
   ШАПКА УРОКА
   ========================================= */
.lesson-header {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 40px;
  margin-bottom: 32px;
}

.lesson-header__top { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
.lesson-num { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; background: var(--accent-light); color: var(--accent); font-size: 20px; font-weight: 700; border-radius: 8px; }
.lesson-type { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted); }
.lesson-header h1 { font-size: 32px; font-weight: 700; line-height: 1.2; margin-bottom: 20px; color: var(--ink); }
.lesson-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tag { display: inline-block; padding: 6px 12px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 4px; font-size: 13px; color: var(--ink-soft); font-weight: 500; }

/* =========================================
   СЕТКА КОНТЕНТА
   ========================================= */
.lesson-content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
  align-items: start;
}

/* =========================================
   PDF БЛОК
   ========================================= */
.pdf-container {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 800px;
}

.pdf-header {
  padding: 16px 24px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-soft);
}

.pdf-title { font-size: 14px; font-weight: 600; color: var(--ink); }
.pdf-iframe { width: 100%; height: 100%; border: none; flex-grow: 1; }

.pdf-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  color: var(--muted);
  background: var(--bg-soft);
}

/* =========================================
   САЙДБАР
   ========================================= */
.lesson-sidebar {
  position: sticky;
  top: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar-widget {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
}

.sidebar-widget h3 { font-size: 15px; font-weight: 700; margin-bottom: 16px; color: var(--ink); }

/* ИСПРАВЛЕННЫЕ СТИЛИ СПИСКА */
.sidebar-widget ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-widget li {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 16px;
  font-size: 14px;
}

.sidebar-widget li:last-child {
  margin-bottom: 0;
}

.sidebar-widget .label {
  color: var(--ink);
  font-weight: 500;
  flex-shrink: 0;
}

.sidebar-widget .value {
  color: var(--muted);
  text-align: right;
  line-height: 1.4;
}

/* Кнопки */
.btn-download {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 14px;
  text-align: center;
  background: var(--card);
  color: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-download:hover { background: var(--accent-light); }
.btn-download svg { width: 18px; height: 18px; }

.btn-practice {
  display: block;
  width: 100%;
  padding: 14px;
  text-align: center;
  background: var(--accent);
  color: #fff;
  border: 1px solid var(--accent);
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease;
}
.btn-practice:hover { background: #1d4ed8; }

/* =========================================
   СОСТОЯНИЯ
   ========================================= */
.state { padding: 40px; text-align: center; background: var(--card); border-radius: 8px; border: 1px dashed var(--border); }
.state--error { color: #ef4444; border-color: #fca5a5; background: #fef2f2; }

/* =========================================
   МОБИЛЬНАЯ АДАПТАЦИЯ
   ========================================= */
@media (max-width: 960px) {
  .container { padding: 32px 16px 60px; }
  .lesson-content { grid-template-columns: 1fr; }
  .lesson-sidebar { position: static; }
  .lesson-header { padding: 24px; }
  .lesson-header h1 { font-size: 24px; }
  .pdf-container { height: 600px; }
}
</style>
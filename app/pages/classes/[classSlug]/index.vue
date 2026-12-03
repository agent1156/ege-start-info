<template>
  <div class="class-detail-page">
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
          <li class="breadcrumbs__item breadcrumbs__item--current" aria-current="page">
            {{ cls?.title || 'Загрузка...' }}
          </li>
        </ol>
      </nav>

      <!-- Состояние загрузки -->
      <div v-if="pending" class="state">Загрузка информации о классе...</div>
      
      <!-- Ошибка -->
      <div v-else-if="error" class="state state--error">Класс не найден.</div>

      <!-- Контент -->
      <div v-else-if="cls" class="class-content">
        <header class="page-head">
          <div class="kicker">Класс</div>
          <h1>{{ cls.title }}</h1>
          <p>{{ cls.description || 'Описание пока не добавлено' }}</p>
        </header>

        <div class="lessons-section">
          <h2>Планы уроков</h2>
          
          <!-- Загрузка уроков -->
          <div v-if="lessonsPending" class="state">Загрузка уроков...</div>
          
          <!-- Уроков нет -->
          <div v-else-if="!lessons || lessons.length === 0" class="lessons-placeholder">
            <p>Для этого класса пока нет планов уроков.</p>
          </div>

          <!-- Список уроков -->
          <div v-else class="lessons-list">
            <NuxtLink 
              v-for="lesson in lessons" 
              :key="lesson.id" 
              :to="`/classes/${classSlug}/${lesson.slug}`"
              class="lesson-card"
            >
              <div class="lesson-card__num">{{ String(lesson.number).padStart(2, '0') }}</div>
              
              <div class="lesson-card__content">
                <div class="lesson-card__title">{{ lesson.title }}</div>
                <div class="lesson-card__desc">{{ lesson.description }}</div>
                
                <div class="lesson-card__meta">
                  <span v-if="lesson.topic" class="tag tag--primary">{{ lesson.topic.title }}</span>
                  <span v-if="lesson.difficulty" class="tag">{{ lesson.difficulty.title }}</span>
                  <span v-if="lesson.exam_type" class="tag">{{ lesson.exam_type.title }}</span>
                </div>
              </div>
              
              <div class="lesson-card__arrow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const route = useRoute()

// Получаем слаг класса из URL
const classSlug = route.params.classSlug

// 1. Запрашиваем информацию о классе
const { data: cls, pending, error } = await useFetch<any>(
  `${config.public.apiBase}/api/classes/${classSlug}/`
)

// 2. Запрашиваем уроки для этого класса
const { data: lessons, pending: lessonsPending } = await useFetch<any[]>(
  `${config.public.apiBase}/api/lessons/`, 
  { query: { school_class: classSlug } }
)
</script>

<style scoped>
/* =========================================
   СТИЛИ СТРАНИЦЫ
   ========================================= */
.class-detail-page {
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
  min-height: 100vh;
}

.container { max-width: 1120px; margin: 0 auto; padding: 48px 24px 80px; }

.breadcrumbs { margin-bottom: 32px; }
.breadcrumbs__list { display: flex; align-items: center; list-style: none; gap: 10px; padding: 0; margin: 0; }
.breadcrumbs__item { display: inline-flex; align-items: center; font-size: 14px; color: var(--ink-soft); }
.breadcrumbs__item:not(:last-child)::after { content: '·'; margin-left: 10px; color: var(--ink-soft); font-weight: 700; font-size: 16px; }
.breadcrumbs__link { color: var(--ink-soft); text-decoration: none; transition: color 0.2s ease; }
.breadcrumbs__link:hover { color: var(--ink); }
.breadcrumbs__item--current { color: var(--muted); }

.page-head { margin-bottom: 40px; padding-bottom: 24px; border-bottom: 1px solid var(--border); }
.page-head .kicker { font-size: 12px; font-weight: 600; text-transform: uppercase; color: var(--accent); margin-bottom: 12px; }
.page-head h1 { font-size: 34px; font-weight: 700; margin-bottom: 12px; }
.page-head p { color: var(--ink-soft); font-size: 15px; }

.state { padding: 40px; text-align: center; background: var(--card); border-radius: 8px; border: 1px dashed var(--border); }
.state--error { color: #ef4444; border-color: #fca5a5; background: #fef2f2; }

.lessons-section h2 { font-size: 22px; font-weight: 700; margin-bottom: 20px; }

.lessons-placeholder { padding: 40px; text-align: center; background: var(--card); border: 1px solid var(--border); border-radius: 8px; color: var(--muted); }

.lessons-list { display: flex; flex-direction: column; gap: 16px; }

.lesson-card {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 24px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 8px;
  transition: all 0.2s ease;
  text-decoration: none;
  color: inherit;
}

.lesson-card:hover { border-color: var(--border-strong); background: var(--bg-soft); transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04); }

.lesson-card__num { flex-shrink: 0; width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; background: var(--accent-light); color: var(--accent); font-size: 20px; font-weight: 700; border-radius: 8px; }
.lesson-card__content { flex-grow: 1; }
.lesson-card__title { font-size: 18px; font-weight: 600; color: var(--ink); margin-bottom: 8px; }
.lesson-card__desc { font-size: 14px; color: var(--ink-soft); margin-bottom: 12px; }
.lesson-card__meta { display: flex; flex-wrap: wrap; gap: 8px; }

.tag { display: inline-block; padding: 4px 10px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 4px; font-size: 12px; color: var(--ink-soft); font-weight: 500; }
.tag--primary { background: var(--accent-light); border-color: #bfdbfe; color: var(--accent); }

.lesson-card__arrow { flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: var(--muted); transition: color 0.2s ease; }
.lesson-card:hover .lesson-card__arrow { color: var(--accent); }

@media (max-width: 600px) {
  .container { padding: 32px 16px 60px; }
  .page-head h1 { font-size: 26px; }
  .lesson-card { flex-direction: column; gap: 16px; padding: 20px; }
  .lesson-card__num { width: 36px; height: 36px; font-size: 16px; }
  .lesson-card__arrow { display: none; }
}
</style>
<template>
  <div class="classes-page">
    <div class="container">
      
      <!-- Хлебные крошки -->
      <nav aria-label="breadcrumb" class="breadcrumbs">
        <ol class="breadcrumbs__list">
          <li class="breadcrumbs__item">
            <NuxtLink to="/" class="breadcrumbs__link">Главная</NuxtLink>
          </li>
          <li class="breadcrumbs__item breadcrumbs__item--current" aria-current="page">
            Классы
          </li>
        </ol>
      </nav>

      <!-- Шапка -->
      <header class="page-head">
        <div class="kicker">Информатика · Обучение</div>
        <h1>Классы</h1>
        <p>Выберите класс, чтобы посмотреть доступные темы и планы уроков</p>
      </header>

      <!-- Состояние загрузки -->
      <div v-if="pending" class="state">
        Загрузка классов...
      </div>

      <!-- Ошибка -->
      <div v-else-if="error" class="state state--error">
        Ошибка загрузки данных. Проверьте, запущен ли Django.
      </div>

      <!-- Сетка классов -->
      <div v-else class="classes-grid">
        <NuxtLink 
          v-for="cls in classes" 
          :key="cls.id" 
          :to="`/classes/${cls.slug}`" 
          class="class-card"
        >
          <!-- Большая цифра на фоне (используем поле number) -->
          <div class="class-card__num">{{ cls.number }}</div>
          
          <div class="class-card__content">
            <h2 class="class-card__title">{{ cls.title }}</h2>
            <p class="class-card__desc">{{ cls.description || 'Описание пока не добавлено' }}</p>
          </div>
          
          <div class="class-card__footer">
            <!-- В реальном проекте сюда можно вывести количество уроков, если API их отдает -->
            <span class="class-card__lessons">Перейти к урокам</span>
            <span class="class-card__arrow">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </span>
          </div>
        </NuxtLink>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
// 1. Получаем настройки API
const config = useRuntimeConfig()

// 2. Описываем интерфейс, который приходит от Django
interface SchoolClass {
  id: number
  title: string
  number: number
  description: string
  slug: string
  preview_image: string | null
}

// 3. Делаем запрос к API
const { data: classes, pending, error } = await useFetch<SchoolClass[]>(
  `${config.public.apiBase}/api/classes/`
)
</script>

<style scoped>
/* =========================================
   ПЕРЕМЕННЫЕ И БАЗОВЫЕ СТИЛИ
   ========================================= */
.classes-page {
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
  max-width: 1120px;
  margin: 0 auto;
  padding: 48px 24px 80px;
}

/* =========================================
   ХЛЕБНЫЕ КРОШКИ
   ========================================= */
.breadcrumbs {
  margin-bottom: 32px;
}

.breadcrumbs__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
  gap: 10px;
  padding: 0;
  margin: 0;
}

.breadcrumbs__item {
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  color: var(--ink-soft);
}

.breadcrumbs__item:not(:last-child)::after {
  content: '·';
  margin-left: 10px;
  color: var(--ink-soft);
  font-weight: 700;
  font-size: 16px;
  line-height: 1;
}

.breadcrumbs__link {
  color: var(--ink-soft);
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumbs__link:hover {
  color: var(--ink);
}

.breadcrumbs__item--current {
  color: var(--muted);
}

/* =========================================
   ШАПКА СТРАНИЦЫ
   ========================================= */
.page-head {
  margin-bottom: 40px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.page-head .kicker {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 12px;
}

.page-head h1 {
  font-size: 34px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 12px;
  color: var(--ink);
}

.page-head p {
  color: var(--ink-soft);
  font-size: 15px;
}

/* =========================================
   СОСТОЯНИЯ ЗАГРУЗКИ
   ========================================= */
.state {
  padding: 40px;
  text-align: center;
  color: var(--ink-soft);
  background: var(--card);
  border-radius: 8px;
  border: 1px dashed var(--border);
}
.state--error {
  color: #ef4444;
  border-color: #fca5a5;
  background: #fef2f2;
}

/* =========================================
   СЕТКА КЛАССОВ
   ========================================= */
.classes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

/* Карточка класса */
.class-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
  text-decoration: none;
  color: inherit;
  position: relative;
  overflow: hidden;
}

.class-card:hover {
  border-color: var(--border-strong);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
}

/* Номер класса (большая цифра на фоне) */
.class-card__num {
  position: absolute;
  top: -10px;
  right: 10px;
  font-size: 100px;
  font-weight: 700;
  color: var(--bg-soft);
  line-height: 1;
  z-index: 0;
  transition: color 0.2s ease;
  user-select: none;
}

.class-card:hover .class-card__num {
  color: var(--accent-light);
}

/* Контент карточки (поверх цифры) */
.class-card__content {
  position: relative;
  z-index: 1;
  flex-grow: 1;
}

.class-card__title {
  font-size: 22px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 12px;
}

.class-card__desc {
  font-size: 14px;
  color: var(--ink-soft);
  margin-bottom: 24px;
  line-height: 1.5;
}

/* Футер карточки */
.class-card__footer {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px dashed var(--border);
  margin-top: auto;
}

.class-card__lessons {
  font-size: 13px;
  color: var(--muted);
  font-weight: 500;
}

.class-card__arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  width: 32px;
  height: 32px;
  background: var(--accent-light);
  border-radius: 50%;
  transition: background 0.2s ease, color 0.2s ease;
}

.class-card:hover .class-card__arrow {
  background: var(--accent);
  color: #fff;
}

.class-card__arrow svg {
  width: 16px;
  height: 16px;
}

/* =========================================
   МОБИЛЬНАЯ АДАПТАЦИЯ
   ========================================= */
@media (max-width: 600px) {
  .container {
    padding: 32px 16px 60px;
  }
  .page-head h1 {
    font-size: 26px;
  }
  .classes-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .class-card {
    padding: 20px;
  }
  .class-card__num {
    font-size: 80px;
  }
} 
</style>
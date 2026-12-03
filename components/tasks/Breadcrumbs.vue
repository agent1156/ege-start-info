<template>
  <nav aria-label="breadcrumb" class="breadcrumbs">
    <ol class="breadcrumbs__list">
      <li class="breadcrumbs__item">
        <NuxtLink to="/" class="breadcrumbs__link">Главная</NuxtLink>
      </li>
      <li class="breadcrumbs__item">
        <NuxtLink to="/tasks" class="breadcrumbs__link">Задания</NuxtLink>
      </li>
      <li class="breadcrumbs__item breadcrumbs__item--current" aria-current="page">
        {{ currentTitle || 'Задание' }}
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  currentTitle?: string
}>()
</script>

<style scoped>
/* =========================================
   ХЛЕБНЫЕ КРОШКИ (в стиле подзаголовка)
   ========================================= */
.breadcrumbs {
  margin-bottom: 24px;
  font-family: 'IBM Plex Mono', ui-monospace, 'Courier New', monospace;
}

.breadcrumbs__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 10px; 
}

.breadcrumbs__item {
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  color: #475569; /* --ink-soft */
}

/* Разделитель-точка (·) */
.breadcrumbs__item:not(:last-child)::after {
  content: '·';
  margin-left: 10px;
  color: #475569;
  font-weight: 700;
  font-size: 16px;
  line-height: 1;
}

/* Ссылки */
.breadcrumbs__link {
  color: #475569;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumbs__link:hover {
  color: #0f172a; /* --ink */
}

/* Текущая страница */
.breadcrumbs__item--current {
  color: #94a3b8; /* --muted */
}
</style>
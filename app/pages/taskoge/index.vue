<template>
  <main class="page">
    <div class="container">
      <header class="page-head">
        <div class="kicker">ОГЭ · Информатика · 2026</div>
        <h1>Задания ОГЭ по информатике</h1>
        <p>Выберите номер задания для просмотра задач</p>
      </header>

      <div v-if="pending" class="state">Загрузка данных...</div>
      <div v-else-if="error" class="state state--error">Ошибка загрузки.</div>

      <div v-else class="grid">
        <NuxtLink
          v-for="t in tasks"
          :key="t.number"
          class="task-card"
          :to="`/taskoge/${t.slug}`" 
        >
          <div class="card__top">
            <div class="card__num">{{ String(t.number).padStart(2, '0') }}</div>
          </div>
          <div class="card__topic">{{ t.tema || 'Задание ' + t.number }}</div>
        </NuxtLink>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()

// Запрашиваем номера заданий ОГЭ
const { data: tasks, pending, error } = await useFetch<any[]>(
  `${config.public.apiBase}/api/oge/task-numbers/`
)

useSeoMeta({
  title: 'Задания ОГЭ по информатике',
  description: 'Список всех заданий ОГЭ по информатике. Подготовка к экзамену.',
})
</script>

<style scoped>
.page { background-color: #fff; color: #0f172a; min-height: 100vh; font-family: 'IBM Plex Mono', monospace; }
.container { max-width: 1120px; margin: 0 auto; padding: 48px 24px 72px; }
.page-head { margin-bottom: 40px; padding-bottom: 24px; border-bottom: 1px solid #e2e8f0; }
.kicker { font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #2563eb; margin-bottom: 12px; }
.page-head h1 { font-size: 34px; font-weight: 700; margin-bottom: 12px; }
.state { padding: 40px; text-align: center; background: #f8fafc; border-radius: 8px; border: 1px dashed #e2e8f0; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 16px; }
.task-card { aspect-ratio: 1 / 1; padding: 18px 16px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; text-decoration: none; color: inherit; transition: all .2s ease; display: flex; flex-direction: column; justify-content: space-between; }
.task-card:hover { border-color: #cbd5e1; transform: translateY(-2px); box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06); }
.card__top { display: flex; justify-content: space-between; padding-bottom: 12px; border-bottom: 1px dashed #e2e8f0; margin-bottom: 12px; }
.card__num { font-size: 28px; font-weight: 700; color: #2563eb; }
.card__topic { font-size: 13px; color: #475569; line-height: 1.45; }
</style>
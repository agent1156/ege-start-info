<template>
  <TasksBreadcrumbs
    :current-title="task ? `Задание №${task.taskNumber}` : 'Задание ЕГЭ'"
  />

  <div class="tasks-page">
    <div class="container">
      <NuxtLink to="/tasks" class="back-link">← Назад ко всем заданиям</NuxtLink>

      <header v-if="task" class="task-page-header">
        <h1>Задание №{{ task.taskNumber }}</h1>
        <p>{{ task.taskTopic }}</p>
      </header>

      <div v-if="pending" class="empty-state">Загрузка задач...</div>

      <div v-else class="tasks-list">
        <div v-if="tasks.length === 0" class="empty-state">
          По выбранным фильтрам задач не найдено.
        </div>

        <TaskCard v-for="t in tasks" :key="t.id" :task="t" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TaskCard from '~/components/tasks/TaskCard.vue'

const route = useRoute()

// Один и тот же относительный путь для SSR и клиента.
// /api/** проксируется в nuxt.config.ts на Django (127.0.0.1:8000).
const { data, pending } = await useFetch('/api/tasks/', {
  query: { task_slug: route.params.slug },
  key: `task-${route.params.slug}`,
})

const tasks = computed(() => {
  const raw = data.value
  const list = Array.isArray(raw) ? raw : (raw?.results || [])
  return list.map((t: any) => ({
    id: t.id,
    externalId: t.external_id,
    taskNumber: t.task_number,
    taskTopic: t.task_topic,
    examType: t.type_name || '—',
    year: t.year,
    difficulty: t.difficulty_name || 'Средний',
    text: t.text,
    image: t.image,
    answer: t.answer,
    attachment: t.attachment,
  }))
})

const task = computed(() => tasks.value[0] || null)

useSeoMeta({
  title: () => task.value ? `Задание №${task.value.taskNumber} — ${task.value.taskTopic}` : 'Задание ЕГЭ',
  description: () => task.value ? `Задание №${task.value.taskNumber} ЕГЭ по информатике на тему: ${task.value.taskTopic}. Условие, решение и ответ.` : '',
  ogTitle: () => task.value ? `Задание №${task.value.taskNumber} | IT START` : 'IT START',
  ogDescription: () => task.value ? `Тема: ${task.value.taskTopic}` : '',
})
</script>

<style scoped lang="scss">
@import '~/assets/styles/variables';

.tasks-page {
  padding: 40px 0;
  background: #f8f9fa;
  min-height: 80vh;
}

.back-link {
  display: inline-block;
  margin-bottom: 20px;
  font-family: $font-heading;
  font-size: 14px;
  color: #2563eb;
  text-decoration: none;
}

.task-page-header {
  margin-bottom: 30px;
  h1 {
    font-family: $font-heading;
    font-size: 32px;
    margin: 0 0 8px;
    color: #0f172a;
  }
  p {
    font-size: 16px;
    color: #475569;
    margin: 0;
  }
}

.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.empty-state {
  text-align: center;
  padding: 40px;
  background: #fff;
  border-radius: 8px;
  color: #666;
  border: 1px solid #e2e8f0;
  font-family: $font-text;
}
</style>
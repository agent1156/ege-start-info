<template>
  <div class="oge-page">
    <div class="container">
      <NuxtLink to="/taskoge" class="back-link">← Назад к заданиям ОГЭ</NuxtLink>

      <header v-if="tasks.length > 0" class="page-head">
        <h1>Задание №{{ tasks[0].taskNumber }}</h1>
        <p>{{ tasks[0].taskTopic }}</p>
      </header>

      <div v-if="pending" class="state">Загрузка задач...</div>
      <div v-else-if="tasks.length === 0" class="state">Задач пока нет.</div>

      <div v-else class="tasks-list">
        <div v-for="task in tasks" :key="task.id" class="task-card">
          <div class="task-header">
            <span class="task-id">ID: {{ task.externalId }}</span>
          </div>
          
          <div class="task-text" v-html="formatText(task.text)"></div>
          
          <div v-if="task.image" class="task-image">
            <img :src="task.image" alt="Изображение к задаче" />
          </div>

          <details class="task-answer">
            <summary>Показать ответ</summary>
            <p>{{ task.answer }}</p>
          </details>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const slug = computed(() => route.params.slug)

const { data, pending, error } = await useFetch<any[]>(
  `${config.public.apiBase}/api/oge/tasks/?task_slug=${slug.value}`
)

const tasks = computed(() => {
  if (!data.value) return []
  const rawTasks = Array.isArray(data.value) ? data.value : (data.value.results || [])
  
  return rawTasks.map((t: any) => ({
    id: t.id,
    externalId: t.external_id,
    taskNumber: t.task_number, 
    taskTopic: t.task_topic,
    text: t.text,
    image: t.image,
    answer: t.answer
  }))
})

const formatText = (text: string) => {
  if (!text) return ''
  return text.replace(/\n/g, '<br>')
}

useSeoMeta({
  title: () => tasks.value.length > 0 ? `Задание №${tasks.value[0].taskNumber} ОГЭ` : 'Задание ОГЭ',
})
</script>

<style scoped>
.oge-page { padding: 40px 0; background: #f8f9fa; min-height: 80vh; }
.container {  margin: 0 auto; padding: 0 20px; }
.back-link { display: inline-block; margin-bottom: 20px; color: #2563eb; text-decoration: none; }
.page-head { margin-bottom: 30px; }
.page-head h1 { font-size: 32px; margin: 0 0 8px; }
.page-head p { color: #475569; margin: 0; }
.tasks-list { display: flex; flex-direction: column; gap: 20px; }
.task-card { background: #fff; padding: 24px; border-radius: 8px; border: 1px solid #e2e8f0; }
.task-header { margin-bottom: 12px; }
.task-id { font-size: 12px; color: #94a3b8; font-family: monospace; }
.task-text { font-size: 16px; line-height: 1.6; color: #1e293b; margin-bottom: 16px; white-space: pre-wrap; }
.task-image img { max-width: 100%; border-radius: 4px; margin-bottom: 16px; border: 1px solid #e2e8f0; }
.task-answer { margin-top: 16px; padding-top: 16px; border-top: 1px dashed #e2e8f0; }
.task-answer summary { cursor: pointer; color: #2563eb; font-weight: 600; outline: none; }
.task-answer p { margin-top: 10px; font-weight: bold; color: #059669; font-size: 18px; }
.state { padding: 40px; text-align: center; background: #fff; border-radius: 8px; border: 1px dashed #e2e8f0; }
</style>
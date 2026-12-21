<template>
  <div class="container">
    <div v-if="pending" class="state">Загрузка видеоуроков...</div>
    <div v-else-if="error" class="state state--error">
      Ошибка загрузки. Проверьте API.
    </div>
    <VideoLessonsList v-else :videos="videos" />
  </div>
</template>

<script setup lang="ts">
import VideoLessonsList from '~/components/video/VideoLessonsList.vue'
import type { VideoLesson } from '~/components/video/VideoLessonsList.vue'

const config = useRuntimeConfig()

const { data, pending, error } = await useFetch<any>(
  `${config.public.apiBase}/api/video-lessons/`
)

const videos = computed<VideoLesson[]>(() => {
  if (!data.value) return []
  const raw = Array.isArray(data.value) ? data.value : (data.value.results || [])
  return raw.map((v: any) => ({
    id: v.id,
    title: v.title,
    description: v.description,
    task_number: v.task_number,
    video_code: v.video_code,
    slug: v.slug,
  }))
})

useSeoMeta({
  title: 'Видеоуроки для подготовки к ЕГЭ по информатике',
  description: 'Разборы всех 27 заданий ЕГЭ по информатике в видеоформате: теория, алгоритмы и практика.',
  ogTitle: 'Видеоуроки ЕГЭ по информатике',
  ogDescription: 'Все задания ЕГЭ в видеоформате.',
})
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px 80px;
}

.state {
  padding: 60px 40px;
  text-align: center;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px dashed #e2e8f0;
  color: #64748b;
}

.state--error {
  color: #ef4444;
  border-color: #fca5a5;
  background: #fef2f2;
}
</style>
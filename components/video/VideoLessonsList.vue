<template>
  <section class="video-lessons">
    <!-- Шапка -->
    <header class="page-head">
      <div class="kicker">ЕГЭ · Информатика · Видеоуроки</div>
      <h1>Видеоуроки для подготовки к ЕГЭ</h1>
      <p>Разборы всех 27 заданий: теория, алгоритмы и практика</p>
    </header>

    <!-- Поиск -->
    <div class="search-box">
      <input
        v-model="searchQuery"
        type="text"
        class="search-input"
        placeholder="Поиск по теме или номеру задания..."
      />
    </div>

    <!-- Состояние: пусто -->
    <div v-if="filteredVideos.length === 0" class="state">
      По запросу ничего не найдено.
    </div>

    <!-- Сетка карточек -->
    <div v-else class="video-grid">
      <article
        v-for="video in filteredVideos"
        :key="video.id"
        class="video-card"
      >
        <!-- Видео (iframe из video_code) -->
        <div class="video-card__preview">
          <div class="video-card__embed" v-html="video.video_code"></div>
        </div>

        <!-- Контент -->
        <div class="video-card__body">
          <div class="video-card__meta">
            <span class="badge">Задание №{{ video.task_number }}</span>
          </div>
          <h3 class="video-card__title">{{ video.title }}</h3>
          <p class="video-card__desc">{{ video.description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

export interface VideoLesson {
  id: number
  title: string
  description: string
  task_number: number
  video_code: string
  slug: string
}

const props = defineProps<{
  videos: VideoLesson[]
}>()

const searchQuery = ref('')

const filteredVideos = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return props.videos

  return props.videos.filter(v =>
    v.title.toLowerCase().includes(q) ||
    v.description.toLowerCase().includes(q) ||
    String(v.task_number).includes(q)
  )
})
</script>

<style scoped lang="scss">
@import '~/assets/styles/variables';

.video-lessons {
  background: #fff;
  font-family: $font-text;
  color: #0f172a;
}

/* ===== ШАПКА ===== */
.page-head {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid #e2e8f0;

  .kicker {
    font-family: $font-heading;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #2563eb;
    margin-bottom: 12px;
  }

  h1 {
    font-family: $font-heading;
    font-size: 36px;
    font-weight: 800;
    margin: 0 0 12px;
    color: #0f172a;
    line-height: 1.2;
  }

  p {
    color: #475569;
    font-size: 16px;
    margin: 0;
  }
}

/* ===== ПОИСК ===== */
.search-box {
  margin-bottom: 32px;
}

.search-input {
  width: 100%;
  max-width: 480px;
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-family: $font-text;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
}

/* ===== СЕТКА ===== */
.video-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
}

/* ===== КАРТОЧКА ===== */
.video-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.25s ease;

  &:hover {
    border-color: #cbd5e1;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    transform: translateY(-3px);
  }

  &__preview {
    position: relative;
    aspect-ratio: 16 / 9;
    background: #0f172a;
    overflow: hidden;
  }

  &__embed {
    width: 100%;
    height: 100%;

    :deep(iframe) {
      width: 100%;
      height: 100%;
      border: none;
      display: block;
    }

    :deep(video) {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__body {
    padding: 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  &__meta {
    margin-bottom: 10px;
  }

  &__title {
    font-family: $font-heading;
    font-size: 18px;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 8px;
    line-height: 1.3;
  }

  &__desc {
    font-size: 14px;
    color: #64748b;
    line-height: 1.5;
    margin: 0;
    flex: 1;
  }
}

.badge {
  display: inline-block;
  padding: 3px 10px;
  background: #eff6ff;
  color: #2563eb;
  font-family: $font-heading;
  font-size: 12px;
  font-weight: 600;
  border-radius: 4px;
}

/* ===== СОСТОЯНИЯ ===== */
.state {
  padding: 60px 40px;
  text-align: center;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px dashed #e2e8f0;
  color: #64748b;
}

/* ===== АДАПТИВ ===== */
@media (max-width: 640px) {
  .page-head h1 { font-size: 26px; }
  .video-grid { grid-template-columns: 1fr; }
}
</style>
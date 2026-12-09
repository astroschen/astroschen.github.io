<script setup lang="ts">
import { VPLink } from 'vitepress/theme'
import type { Work } from '../../data/works.data'

defineProps<{ work: Work }>()
</script>

<template>
  <article class="work-card">
    <h3 class="work-card__title">
      <span v-if="work.icon" class="work-card__icon" aria-hidden="true">{{ work.icon }}</span>
      <VPLink :href="work.url">{{ work.title }}</VPLink>
    </h3>

    <p v-if="work.description" class="work-card__desc">{{ work.description }}</p>

    <ul v-if="work.tags.length" class="tag-list">
      <li v-for="tag in work.tags" :key="tag" class="tag">{{ tag }}</li>
    </ul>

    <div class="work-card__links">
      <a v-if="work.link" :href="work.link" target="_blank" rel="noopener">在线体验 ↗</a>
      <a v-if="work.repo" :href="work.repo" target="_blank" rel="noopener">源码 ↗</a>
    </div>
  </article>
</template>

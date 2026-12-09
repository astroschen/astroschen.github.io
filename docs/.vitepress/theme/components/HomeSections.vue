<script setup lang="ts">
import { VPLink } from 'vitepress/theme'
import { data as works } from '../../data/works.data'
import { data as posts } from '../../data/posts.data'
import WorksGrid from './WorksGrid.vue'
import PostList from './PostList.vue'

const hasWorks = works.some((work) => work.featured)
const hasPosts = posts.length > 0
</script>

<template>
  <div v-if="hasWorks || hasPosts" class="home-sections">
    <section v-if="hasWorks" class="home-section">
      <header class="home-section__head">
        <h2>作品</h2>
        <VPLink href="/works/">全部作品 →</VPLink>
      </header>
      <WorksGrid featured :limit="4" />
    </section>

    <section v-if="hasPosts" class="home-section">
      <header class="home-section__head">
        <h2>文章</h2>
        <VPLink href="/posts/">全部文章 →</VPLink>
      </header>
      <PostList :limit="5" />
    </section>
  </div>
</template>

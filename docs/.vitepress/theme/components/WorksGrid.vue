<script setup lang="ts">
import { computed } from 'vue'
import { VPLink } from 'vitepress/theme'
import { data as works } from '../../data/works.data'
import WorkCard from './WorkCard.vue'

const props = defineProps<{
  /** 只显示标记为 featured 的作品 */
  featured?: boolean
  /** 最多显示几个 */
  limit?: number
}>()

const list = computed(() => {
  let result = props.featured ? works.filter((work) => work.featured) : works
  if (props.limit) result = result.slice(0, props.limit)
  return result
})
</script>

<template>
  <div v-if="list.length" class="works-grid">
    <WorkCard v-for="work in list" :key="work.url" :work="work" />
  </div>
  <p v-else class="empty-hint">还没有作品，去 <VPLink href="/about">关于</VPLink> 认识一下作者吧。</p>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { VPLink } from 'vitepress/theme'
import { data as posts } from '../../data/posts.data'
import type { Post } from '../../data/posts.data'

const props = defineProps<{
  /** 最多显示几篇 */
  limit?: number
}>()

const activeTag = ref<string | null>(null)

const list = computed(() => (props.limit ? posts.slice(0, props.limit) : posts))

const tags = computed(() => {
  const all = list.value.flatMap((post) => post.tags)
  return [...new Set(all)]
})

const filtered = computed(() =>
  activeTag.value ? list.value.filter((post) => post.tags.includes(activeTag.value!)) : list.value,
)

/** 按年份倒序分组，没有日期的归到「其他」 */
const groups = computed(() => {
  const map = new Map<string, Post[]>()
  for (const post of filtered.value) {
    const year = post.date.slice(0, 4) || '其他'
    const group = map.get(year)
    if (group) group.push(post)
    else map.set(year, [post])
  }
  return [...map.entries()].map(([year, items]) => ({ year, items }))
})

function toggleTag(tag: string) {
  activeTag.value = activeTag.value === tag ? null : tag
}
</script>

<template>
  <p v-if="!list.length" class="empty-hint">还没有文章，第一篇正在路上。</p>

  <template v-else>
    <ul v-if="tags.length > 1" class="tag-filter">
      <li>
        <button type="button" class="tag" :class="{ 'is-active': !activeTag }" @click="activeTag = null">
          全部
        </button>
      </li>
      <li v-for="tag in tags" :key="tag">
        <button
          type="button"
          class="tag"
          :class="{ 'is-active': activeTag === tag }"
          @click="toggleTag(tag)"
        >
          {{ tag }}
        </button>
      </li>
    </ul>

    <section v-for="group in groups" :key="group.year" class="post-group">
      <h3 class="post-group__year">{{ group.year }}</h3>
      <ul class="post-list">
        <li v-for="post in group.items" :key="post.url" class="post-item">
          <div class="post-item__head">
            <VPLink class="post-item__title" :href="post.url">{{ post.title }}</VPLink>
            <time v-if="post.date" class="post-item__date" :datetime="post.date">{{ post.date }}</time>
          </div>
          <p v-if="post.summary" class="post-item__summary">{{ post.summary }}</p>
        </li>
      </ul>
    </section>
  </template>
</template>

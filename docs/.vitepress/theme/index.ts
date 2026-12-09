import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import HomeSections from './components/HomeSections.vue'
import WorksGrid from './components/WorksGrid.vue'
import PostList from './components/PostList.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 这样在 Markdown 里可以直接写 <WorksGrid /> 和 <PostList />
    app.component('WorksGrid', WorksGrid)
    app.component('PostList', PostList)
  },
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      // 首页 hero 下方追加「精选作品」和「最新文章」
      'home-features-after': () => h(HomeSections),
    }),
} satisfies Theme

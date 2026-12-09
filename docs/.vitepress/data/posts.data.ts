import { createContentLoader } from 'vitepress'
import { toDateString, toTags } from './utils'

export interface Post {
  url: string
  title: string
  date: string
  tags: string[]
  summary: string
}

declare const data: Post[]
export { data }

export default createContentLoader('posts/*.md', {
  transform(raw): Post[] {
    return raw
      .filter((page) => page.url !== '/posts/')
      .map((page) => {
        const fm = page.frontmatter
        return {
          url: page.url,
          title: fm.title ?? '未命名文章',
          date: toDateString(fm.date),
          tags: toTags(fm.tags),
          summary: fm.summary ?? '',
        }
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  },
})

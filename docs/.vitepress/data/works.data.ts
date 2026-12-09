import { createContentLoader } from 'vitepress'
import { toDateString, toTags } from './utils'

export interface Work {
  url: string
  title: string
  description: string
  date: string
  tags: string[]
  /** 在线体验地址 */
  link?: string
  /** 源码仓库地址 */
  repo?: string
  /** 卡片图标（emoji） */
  icon?: string
  /** 是否在首页展示 */
  featured: boolean
}

declare const data: Work[]
export { data }

export default createContentLoader('works/*.md', {
  transform(raw): Work[] {
    return raw
      .filter((page) => page.url !== '/works/')
      .map((page) => {
        const fm = page.frontmatter
        return {
          url: page.url,
          title: fm.title ?? '未命名作品',
          description: fm.description ?? '',
          date: toDateString(fm.date),
          tags: toTags(fm.tags),
          link: fm.link,
          repo: fm.repo,
          icon: fm.icon,
          featured: fm.featured === true,
        }
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  },
})

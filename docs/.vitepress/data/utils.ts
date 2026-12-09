/** 把 frontmatter 里的日期统一成 YYYY-MM-DD；无效或缺失时返回空串 */
export function toDateString(value: unknown): string {
  if (!value) return ''
  const date = new Date(value as string)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

/** 把 frontmatter 里的标签统一成字符串数组 */
export function toTags(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String)
  if (typeof value === 'string' && value.trim()) return [value.trim()]
  return []
}

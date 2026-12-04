export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function readingTime(blog) {
  if (!blog) return 1
  if (typeof blog.readingTime === 'number') return blog.readingTime
  const words = String(blog.content || '').trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

export function excerptOf(blog, limit = 180) {
  const source = blog?.excerpt?.trim() || blog?.content?.trim() || ''
  if (source.length <= limit) return source
  return `${source.slice(0, limit).trimEnd()}…`
}

const httpUrl = /^https?:\/\/[^\s]+$/i
const localPath = /^\/[^\s]*$/
const isImageRef = (value) => httpUrl.test(value) || localPath.test(value)

export function parseTags(value) {
  return String(value || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export function validatePost(values) {
  const errors = {}
  const title = values.title.trim()
  const content = values.content.trim()
  const author = values.author.trim()
  const excerpt = values.excerpt.trim()
  const coverImage = values.coverImage.trim()
  const tags = parseTags(values.tags)

  if (!title) errors.title = 'Title is required'
  else if (title.length < 3) errors.title = 'Title must be at least 3 characters'
  else if (title.length > 120) errors.title = 'Title cannot be longer than 120 characters'

  if (!content) errors.content = 'Content is required'
  else if (content.length < 20) errors.content = 'Content must be at least 20 characters'
  else if (content.length > 20000) errors.content = 'Content cannot be longer than 20000 characters'

  if (!author) errors.author = 'Author is required'
  else if (author.length < 2) errors.author = 'Author must be at least 2 characters'
  else if (author.length > 60) errors.author = 'Author cannot be longer than 60 characters'

  if (excerpt.length > 220) errors.excerpt = 'Excerpt cannot be longer than 220 characters'

  if (coverImage && !isImageRef(coverImage)) {
    errors.coverImage = 'Cover image must be a valid http or https URL'
  }

  if (tags.length > 5) errors.tags = 'A post can have at most 5 tags'
  else if (tags.some((tag) => tag.length > 20)) errors.tags = 'Each tag must be 20 characters or fewer'

  return errors
}

export function toPayload(values) {
  return {
    title: values.title.trim(),
    content: values.content.trim(),
    author: values.author.trim(),
    excerpt: values.excerpt.trim(),
    coverImage: values.coverImage.trim(),
    tags: parseTags(values.tags),
  }
}

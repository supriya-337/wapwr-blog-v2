const httpUrl = /^https?:\/\/[^\s]+$/i
const localPath = /^\/[^\s]*$/

const isImageRef = (value) => httpUrl.test(value) || localPath.test(value)

const asText = (value) => (typeof value === 'string' ? value.trim() : '')

/**
 * Returns { valid, errors, value }. Errors are keyed by field so the React form
 * can show the message under the right input.
 */
export function validateBlogInput(body = {}) {
  const errors = {}

  const title = asText(body.title)
  const content = asText(body.content)
  const author = asText(body.author)
  const excerpt = asText(body.excerpt)
  const coverImage = asText(body.coverImage)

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

  let tags = []
  if (body.tags !== undefined && body.tags !== null) {
    if (!Array.isArray(body.tags)) {
      errors.tags = 'Tags must be a list'
    } else {
      tags = body.tags.map((tag) => asText(tag)).filter(Boolean)
      if (tags.length > 5) errors.tags = 'A post can have at most 5 tags'
      else if (tags.some((tag) => tag.length > 20)) errors.tags = 'Each tag must be 20 characters or fewer'
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    value: { title, content, author, excerpt, coverImage, tags },
  }
}

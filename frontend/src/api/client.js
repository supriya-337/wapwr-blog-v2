const runtimeConfig = typeof window !== 'undefined' ? window.__APP_CONFIG__ || {} : {}

export const API_URL = String(
  runtimeConfig.API_URL || import.meta.env.VITE_API_URL || 'http://localhost:5000',
).replace(/\/+$/, '')

export class ApiRequestError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new ApiRequestError(
      `Could not reach the API at ${API_URL}. Is the backend running?`,
      0,
    )
  }

  let payload = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    throw new ApiRequestError(
      payload?.message || `Request failed with status ${response.status}`,
      response.status,
      payload?.errors || {},
    )
  }

  return payload
}

export const api = {
  listBlogs({ limit = 20, skip = 0 } = {}) {
    return request(`/api/blogs?limit=${limit}&skip=${skip}`)
  },
  getBlog(id) {
    return request(`/api/blogs/${id}`)
  },
  createBlog(post) {
    return request('/api/blogs', { method: 'POST', body: JSON.stringify(post) })
  },
  health() {
    return request('/api/health')
  },
}

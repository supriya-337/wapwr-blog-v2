import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import mongoose from 'mongoose'
import request from 'supertest'
import { app } from '../src/app.js'
import { config } from '../src/config/env.js'
import { Blog } from '../src/models/Blog.js'

const validPost = {
  title: 'Deploying a MERN app with Docker Compose',
  excerpt: 'What I learned while wiring three containers together.',
  content:
    'Docker Compose lets me describe the database, the API and the frontend in one file, then start them in the right order with a single command.',
  author: 'Supriya Mandal',
  tags: ['docker', 'compose', 'mern'],
  coverImage: 'https://images.example.com/compose.png',
}

beforeAll(async () => {
  await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 10000 })
})

afterAll(async () => {
  await mongoose.connection.dropDatabase()
  await mongoose.disconnect()
})

beforeEach(async () => {
  await Blog.deleteMany({})
})

describe('GET /api/health', () => {
  it('reports the API and database state', async () => {
    const res = await request(app).get('/api/health')

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.status).toBe('ok')
    expect(res.body.data.database).toBe('connected')
  })
})

describe('POST /api/blogs', () => {
  it('creates a post and returns it with an id', async () => {
    const res = await request(app).post('/api/blogs').send(validPost)

    expect(res.status).toBe(201)
    expect(res.body.success).toBe(true)
    expect(res.body.data.id).toBeTruthy()
    expect(res.body.data.title).toBe(validPost.title)
    expect(res.body.data.readingTime).toBeGreaterThanOrEqual(1)
  })

  it('rejects a missing title', async () => {
    const res = await request(app)
      .post('/api/blogs')
      .send({ ...validPost, title: '   ' })

    expect(res.status).toBe(400)
    expect(res.body.errors.title).toMatch(/required/i)
  })

  it('rejects content that is too short', async () => {
    const res = await request(app)
      .post('/api/blogs')
      .send({ ...validPost, content: 'too short' })

    expect(res.status).toBe(400)
    expect(res.body.errors.content).toMatch(/at least 20/i)
  })

  it('rejects a cover image that is not a URL', async () => {
    const res = await request(app)
      .post('/api/blogs')
      .send({ ...validPost, coverImage: 'not-a-url' })

    expect(res.status).toBe(400)
    expect(res.body.errors.coverImage).toMatch(/http/i)
  })

  it('rejects tags that are not a list', async () => {
    const res = await request(app)
      .post('/api/blogs')
      .send({ ...validPost, tags: 'docker' })

    expect(res.status).toBe(400)
    expect(res.body.errors.tags).toMatch(/list/i)
  })
})

describe('GET /api/blogs', () => {
  it('returns an empty list when there are no posts', async () => {
    const res = await request(app).get('/api/blogs')

    expect(res.status).toBe(200)
    expect(res.body.data).toEqual([])
    expect(res.body.meta.total).toBe(0)
  })

  it('returns the newest post first', async () => {
    await Blog.create({ ...validPost, title: 'Older post' })
    await new Promise((resolve) => setTimeout(resolve, 25))
    await Blog.create({ ...validPost, title: 'Newer post' })

    const res = await request(app).get('/api/blogs')

    expect(res.status).toBe(200)
    expect(res.body.data).toHaveLength(2)
    expect(res.body.data[0].title).toBe('Newer post')
    expect(res.body.meta.total).toBe(2)
  })

  it('respects the limit parameter', async () => {
    await Blog.create(validPost)
    await Blog.create({ ...validPost, title: 'Second post' })

    const res = await request(app).get('/api/blogs?limit=1')

    expect(res.body.data).toHaveLength(1)
    expect(res.body.meta.returned).toBe(1)
    expect(res.body.meta.total).toBe(2)
  })
})

describe('GET /api/blogs/:id', () => {
  it('returns one post by id', async () => {
    const created = await Blog.create(validPost)

    const res = await request(app).get(`/api/blogs/${created.id}`)

    expect(res.status).toBe(200)
    expect(res.body.data.id).toBe(created.id)
  })

  it('returns 400 for a malformed id', async () => {
    const res = await request(app).get('/api/blogs/not-an-object-id')

    expect(res.status).toBe(400)
    expect(res.body.message).toMatch(/invalid blog id/i)
  })

  it('returns 404 when the post does not exist', async () => {
    const res = await request(app).get(`/api/blogs/${new mongoose.Types.ObjectId()}`)

    expect(res.status).toBe(404)
    expect(res.body.message).toMatch(/not found/i)
  })
})

describe('unknown routes', () => {
  it('returns a JSON 404 instead of HTML', async () => {
    const res = await request(app).get('/api/does-not-exist')

    expect(res.status).toBe(404)
    expect(res.body.success).toBe(false)
  })
})

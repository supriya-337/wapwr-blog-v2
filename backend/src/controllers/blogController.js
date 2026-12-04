import mongoose from 'mongoose'
import { Blog } from '../models/Blog.js'
import { validateBlogInput } from '../utils/validation.js'
import { ApiError } from '../utils/ApiError.js'

const MAX_LIMIT = 50

const parseNumber = (value, fallback) => {
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback
}

export async function listBlogs(req, res) {
  const limit = Math.min(parseNumber(req.query.limit, 10), MAX_LIMIT)
  const skip = parseNumber(req.query.skip, 0)

  const [blogs, total] = await Promise.all([
    Blog.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
    Blog.countDocuments(),
  ])

  res.json({
    success: true,
    data: blogs,
    meta: { total, limit, skip, returned: blogs.length },
  })
}

export async function getBlog(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid blog id')
  }

  const blog = await Blog.findById(req.params.id)
  if (!blog) throw new ApiError(404, 'Blog post not found')

  res.json({ success: true, data: blog })
}

export async function createBlog(req, res) {
  const { valid, errors, value } = validateBlogInput(req.body)
  if (!valid) {
    throw new ApiError(400, 'Please fix the highlighted fields', errors)
  }

  const blog = await Blog.create(value)

  res.status(201).json({ success: true, data: blog })
}

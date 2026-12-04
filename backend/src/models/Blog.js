import mongoose from 'mongoose'

const httpUrl = /^https?:\/\/[^\s]+$/i
const localPath = /^\/[^\s]*$/
const isImageRef = (value) => httpUrl.test(value) || localPath.test(value)

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [120, 'Title cannot be longer than 120 characters'],
    },
    excerpt: {
      type: String,
      trim: true,
      default: '',
      maxlength: [220, 'Excerpt cannot be longer than 220 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
      minlength: [20, 'Content must be at least 20 characters'],
      maxlength: [20000, 'Content cannot be longer than 20000 characters'],
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
      minlength: [2, 'Author must be at least 2 characters'],
      maxlength: [60, 'Author cannot be longer than 60 characters'],
    },
    tags: {
      type: [String],
      default: [],
      validate: [
        {
          validator: (tags) => tags.length <= 5,
          message: 'A post can have at most 5 tags',
        },
        {
          validator: (tags) => tags.every((tag) => String(tag).trim().length > 0 && String(tag).trim().length <= 20),
          message: 'Each tag must be between 1 and 20 characters',
        },
      ],
    },
    coverImage: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: (value) => !value || isImageRef(value),
        message: 'Cover image must be a valid http or https URL',
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        ret.id = ret._id.toString()
        delete ret._id
        delete ret.__v
        return ret
      },
    },
  },
)

blogSchema.index({ createdAt: -1 })

blogSchema.virtual('readingTime').get(function readingTime() {
  const words = this.content ? this.content.trim().split(/\s+/).length : 0
  return Math.max(1, Math.ceil(words / 200))
})

export const Blog = mongoose.model('Blog', blogSchema)

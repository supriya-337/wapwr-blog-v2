import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { config } from './config/env.js'
import blogRoutes from './routes/blogRoutes.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { ApiError } from './utils/ApiError.js'

export const app = express()

app.disable('x-powered-by')
app.use(helmet())
app.use(express.json({ limit: config.bodyLimit }))
app.use(
  cors({
    origin(origin, callback) {
      const allowed = config.corsOrigins
      if (!origin || allowed.includes('*') || allowed.includes(origin)) {
        return callback(null, true)
      }
      return callback(new ApiError(403, `Origin ${origin} is not allowed`))
    },
  }),
)

app.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      service: 'wapwr-blog-api',
      version: '1.0.0',
      endpoints: ['GET /api/health', 'GET /api/blogs', 'GET /api/blogs/:id', 'POST /api/blogs'],
    },
  })
})

app.use('/api', blogRoutes)
app.use(notFound)
app.use(errorHandler)

export default app

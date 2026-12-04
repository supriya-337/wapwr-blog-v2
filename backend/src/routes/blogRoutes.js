import { Router } from 'express'
import mongoose from 'mongoose'
import { createBlog, getBlog, listBlogs } from '../controllers/blogController.js'

const router = Router()

router.get('/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting']
  res.json({
    success: true,
    data: {
      status: 'ok',
      uptime: Math.round(process.uptime()),
      database: states[mongoose.connection.readyState] || 'unknown',
      timestamp: new Date().toISOString(),
    },
  })
})

router.get('/blogs', listBlogs)
router.get('/blogs/:id', getBlog)
router.post('/blogs', createBlog)

export default router

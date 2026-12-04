import { app } from './app.js'
import { config } from './config/env.js'
import { connectDatabase, disconnectDatabase } from './config/db.js'

async function start() {
  await connectDatabase()

  const server = app.listen(config.port, () => {
    console.log(`[api] listening on port ${config.port} (${config.nodeEnv})`)
  })

  const shutdown = async (signal) => {
    console.log(`[api] ${signal} received, shutting down`)
    server.close(async () => {
      await disconnectDatabase()
      process.exit(0)
    })
    setTimeout(() => process.exit(1), 10000).unref()
  }

  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('SIGINT', () => shutdown('SIGINT'))
}

start().catch((error) => {
  console.error('[api] failed to start', error)
  process.exit(1)
})

import mongoose from 'mongoose'
import { config } from './env.js'

const RETRY_DELAY_MS = 3000
const MAX_ATTEMPTS = 10

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * MongoDB in Docker Compose can take a few seconds to accept connections.
 * Retrying here avoids the classic "backend started before the database" crash.
 */
export async function connectDatabase(uri = config.mongoUri) {
  mongoose.set('strictQuery', true)

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
      console.log(`[db] connected to ${mongoose.connection.name}`)
      return mongoose.connection
    } catch (error) {
      console.error(`[db] attempt ${attempt}/${MAX_ATTEMPTS} failed: ${error.message}`)
      if (attempt === MAX_ATTEMPTS) throw error
      await wait(RETRY_DELAY_MS)
    }
  }

  return mongoose.connection
}

export async function disconnectDatabase() {
  await mongoose.connection.close()
}

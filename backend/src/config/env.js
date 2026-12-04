import 'dotenv/config'

const toList = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/wapwr_blog',
  corsOrigins: toList(process.env.CORS_ORIGIN || '*'),
  bodyLimit: process.env.BODY_LIMIT || '1mb',
}

export const isProduction = config.nodeEnv === 'production'

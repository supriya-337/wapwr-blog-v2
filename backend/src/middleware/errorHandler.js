export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} does not exist`,
  })
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, next) {
  if (error.name === 'ValidationError' && error.errors) {
    const errors = Object.fromEntries(
      Object.entries(error.errors).map(([field, detail]) => [field, detail.message]),
    )
    return res.status(400).json({ success: false, message: 'Validation failed', errors })
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ success: false, message: `Invalid value for ${error.path}` })
  }

  const statusCode = error.statusCode || 500
  if (statusCode >= 500) {
    console.error('[error]', error)
  }

  return res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'Something went wrong on the server' : error.message,
    ...(error.details ? { errors: error.details } : {}),
  })
}

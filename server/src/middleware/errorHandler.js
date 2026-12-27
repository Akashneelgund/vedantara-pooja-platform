export function errorHandler(err, _req, res, _next) {
  console.error('[API ERROR]', err.message);

  if (err.code === 'ECONNREFUSED' || err.code === '57P01' || err.code === 'ENOTFOUND') {
    return res.status(503).json({
      error: 'Database is currently unreachable. Please verify DATABASE_URL and ensure PostgreSQL is running.',
      code: 'DB_UNAVAILABLE',
    });
  }

  if (err.code === '23505') {
    return res.status(409).json({ error: 'A record with that value already exists.', code: 'DUPLICATE_ENTRY' });
  }

  if (err.name === 'ZodError') {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
    });
  }

  const status = err.statusCode || 500;
  return res.status(status).json({
    error: status >= 500 ? 'Internal server error' : err.message,
  });
}

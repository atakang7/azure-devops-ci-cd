// Terminal handlers: JSON 404 for unknown routes and a JSON error handler
// that hides details of server-side (5xx) errors.
export function notFound(_req, res) {
  return res.status(404).json({ message: 'Route not found' });
}

// Express recognises error handlers by their 4-argument signature, so _next stays.
export function errorHandler(err, _req, res, _next) {
  console.error('Request failed:', err);
  res.status(err.status || 500).json({ message: err.status && err.status < 500 ? err.message : 'Internal server error' });
}

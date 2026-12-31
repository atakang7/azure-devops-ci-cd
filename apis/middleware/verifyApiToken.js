import { timingSafeEqual } from 'node:crypto';
import config from '../../config/config.js';

// Accept either "Bearer <API_TOKEN>" or HTTP Basic "operator:<API_TOKEN>".
// Comparison is constant-time; with no token configured every request is rejected.
export function verifyApiToken(req, res, next) {
  const secret = config.security.apiToken;
  const supplied = req.get('authorization') || '';
  const bearer = secret ? `Bearer ${secret}` : '';
  const basic = secret ? 'Basic ' + Buffer.from('operator:' + secret).toString('base64') : '';
  const equal = (value) => supplied.length === value.length &&
    timingSafeEqual(Buffer.from(supplied), Buffer.from(value));
  if (!secret || (!equal(bearer) && !equal(basic))) {
    res.set('WWW-Authenticate', 'Basic realm="Local demo"');
    return res.status(401).json({ message: 'Authorization required' });
  }
  return next();
}

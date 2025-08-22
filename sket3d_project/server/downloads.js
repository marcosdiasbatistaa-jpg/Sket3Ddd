const jwt = require('jsonwebtoken');
const path = require('path');
const SECRET = process.env.DOWNLOAD_SECRET || 'dev-secret';
function signedDownloadUrl(sessionId, filename) {
  const token = jwt.sign({ sessionId, filename }, SECRET, { expiresIn: '1h' });
  return `${process.env.BASE_URL || 'http://localhost:4000'}/files/${filename}?token=${token}`;
}
// Middleware example for protecting /files route (not used by static server here but provided)
function validateTokenMiddleware(req, res, next) {
  const token = req.query.token || req.headers['x-download-token'];
  if (!token) return res.status(401).send('token required');
  try {
    const payload = jwt.verify(token, SECRET);
    // optionally check payload.sessionId payment status here
    req.download = payload;
    next();
  } catch (err) {
    return res.status(401).send('invalid token');
  }
}
module.exports = { signedDownloadUrl, validateTokenMiddleware };

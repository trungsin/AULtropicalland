// Stateless admin auth: HMAC-SHA256 signed token `<base64url(payload)>.<base64url(sig)>`.
// Payload: { role: 'admin', exp: <unix seconds> }. No session store; rotate ADMIN_TOKEN_SECRET to revoke all tokens.
const crypto = require('crypto');

const TOKEN_TTL_SECONDS = 12 * 60 * 60;

const getSecret = () => {
  const secret = process.env.ADMIN_TOKEN_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('ADMIN_TOKEN_SECRET must be set (>= 32 chars)');
  }
  return secret;
};

const sign = (data) => crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');

// Constant-time compare on fixed-length digests so neither length nor content leaks timing.
const safeEqual = (a, b) => {
  const da = crypto.createHash('sha256').update(String(a)).digest();
  const db = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(da, db);
};

const issueToken = () => {
  const payload = Buffer.from(JSON.stringify({
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS,
  })).toString('base64url');
  return `${payload}.${sign(payload)}`;
};

const verifyToken = (token) => {
  const [payload, sig] = String(token || '').split('.');
  if (!payload || !sig || !safeEqual(sig, sign(payload))) return false;
  try {
    const { role, exp } = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return role === 'admin' && typeof exp === 'number' && exp > Date.now() / 1000;
  } catch {
    return false;
  }
};

const checkPassword = (email, password) => {
  const configuredEmail = process.env.ADMIN_EMAIL;
  const expected = process.env.ADMIN_PASSWORD;
  if (!configuredEmail || !expected || typeof email !== 'string' || typeof password !== 'string') return false;
  const emailMatches = safeEqual(email.toLowerCase(), configuredEmail.toLowerCase());
  const passwordMatches = safeEqual(password, expected);
  return emailMatches && passwordMatches;
};

const requireAdmin = (req, res, next) => {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!verifyToken(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

module.exports = { getSecret, issueToken, verifyToken, checkPassword, requireAdmin };

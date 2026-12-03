import { timingSafeEqual } from 'crypto';

const isValidAdminKey = (providedKey) => {
  const expectedKey = process.env.ADMIN_API_KEY;
  if (!expectedKey || typeof providedKey !== 'string') return false;

  const providedBuffer = Buffer.from(providedKey);
  const expectedBuffer = Buffer.from(expectedKey);
  return providedBuffer.length === expectedBuffer.length
    && timingSafeEqual(providedBuffer, expectedBuffer);
};

export const authenticateAdmin = (req, res) => {
  if (!process.env.ADMIN_API_KEY) {
    return res.status(503).json({
      success: false,
      message: 'Admin access is not configured. Set ADMIN_API_KEY on the server.',
    });
  }

  if (!isValidAdminKey(req.body?.key)) {
    return res.status(401).json({ success: false, message: 'Invalid admin key.' });
  }

  return res.json({ success: true });
};

export const requireAdmin = (req, res, next) => {
  if (!process.env.ADMIN_API_KEY) {
    return res.status(503).json({
      success: false,
      message: 'Admin access is not configured. Set ADMIN_API_KEY on the server.',
    });
  }

  if (!isValidAdminKey(req.get('X-Admin-Key'))) {
    return res.status(401).json({ success: false, message: 'Admin access required.' });
  }

  return next();
};

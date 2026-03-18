const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'optimind_secret_2024';

function authMiddleware(req, res, next) {
  const header = req.headers['authorization'];
  if (!header) return res.status(401).json({ error: 'Yetkilendirme basigi eksik' });

  const token = header.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token bulunamadi' });

  try {
    req.userId = jwt.verify(token, SECRET).userId;
    next();
  } catch {
    return res.status(401).json({ error: 'Gecersiz veya suresi dolmus token' });
  }
}

module.exports = { authMiddleware, SECRET };

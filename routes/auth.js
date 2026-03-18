/* POST /auth/register  |  POST /auth/login */

const express  = require('express');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const { v4: uuid } = require('uuid');
const db       = require('../db');
const { SECRET } = require('../middleware/auth');

const router = express.Router();

/* ── Kayit Ol ── */
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: 'Ad, e-posta ve sifre zorunludur' });
    if (password.length < 6)
      return res.status(400).json({ error: 'Sifre en az 6 karakter olmalidir' });

    // E-posta kontrolu
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0)
      return res.status(409).json({ error: 'Bu e-posta zaten kayitli' });

    const id           = uuid();
    const passwordHash = await bcrypt.hash(password, 10);

    await db.query(
      'INSERT INTO users (id, name, email, password_hash, bio, avatar) VALUES (?, ?, ?, ?, ?, ?)',
      [id, name, email, passwordHash, '', 'astro']
    );

    const token = jwt.sign({ userId: id }, SECRET, { expiresIn: '7d' });
    res.status(201).json({
      message: 'Kayit basarili', token,
      user: { id, name, email, bio: '', avatar: 'astro' }
    });
  } catch (err) {
    res.status(500).json({ error: 'Sunucu hatasi: ' + err.message });
  }
});

/* ── Giris Yap ── */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'E-posta ve sifre zorunludur' });

    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0)
      return res.status(401).json({ error: 'E-posta veya sifre hatali' });

    const user  = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid)
      return res.status(401).json({ error: 'E-posta veya sifre hatali' });

    const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: '7d' });
    res.json({
      message: 'Giris basarili', token,
      user: { id: user.id, name: user.name, email: user.email, bio: user.bio, avatar: user.avatar }
    });
  } catch (err) {
    res.status(500).json({ error: 'Sunucu hatasi: ' + err.message });
  }
});

module.exports = router;

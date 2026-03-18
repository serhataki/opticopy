/* GET /users/profile | PUT /users/profile | PUT /users/password | DELETE /users/profile */

const express = require('express');
const bcrypt  = require('bcryptjs');
const db      = require('../db');

const router = express.Router();

/* GET /users/profile */
router.get('/profile', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, email, bio, avatar, created_at FROM users WHERE id = ?',
      [req.userId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Kullanici bulunamadi' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* PUT /users/profile */
router.put('/profile', async (req, res) => {
  try {
    const { name, bio, avatar, email } = req.body;

    if (email) {
      const [check] = await db.query(
        'SELECT id FROM users WHERE email = ? AND id != ?', [email, req.userId]
      );
      if (check.length) return res.status(409).json({ error: 'Bu e-posta zaten kayitli' });
    }

    await db.query(
      `UPDATE users SET
        name   = COALESCE(?, name),
        bio    = COALESCE(?, bio),
        avatar = COALESCE(?, avatar),
        email  = COALESCE(?, email)
       WHERE id = ?`,
      [name || null, bio !== undefined ? bio : null, avatar || null, email || null, req.userId]
    );

    const [rows] = await db.query(
      'SELECT id, name, email, bio, avatar FROM users WHERE id = ?', [req.userId]
    );
    res.json({ message: 'Profil guncellendi', user: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* PUT /users/password */
router.put('/password', async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword)
      return res.status(400).json({ error: 'Mevcut ve yeni sifre zorunludur' });
    if (newPassword.length < 6)
      return res.status(400).json({ error: 'Yeni sifre en az 6 karakter olmalidir' });

    const [rows] = await db.query('SELECT password_hash FROM users WHERE id = ?', [req.userId]);
    const valid  = await bcrypt.compare(currentPassword, rows[0].password_hash);
    if (!valid) return res.status(401).json({ error: 'Mevcut sifre yanlis' });

    const hash = await bcrypt.hash(newPassword, 10);
    await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [hash, req.userId]);
    res.json({ message: 'Sifre basariyla degistirildi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* DELETE /users/profile */
router.delete('/profile', async (req, res) => {
  try {
    // ON DELETE CASCADE ile goals ve categories otomatik silinir
    await db.query('DELETE FROM users WHERE id = ?', [req.userId]);
    res.json({ message: 'Hesap ve tum veriler silindi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

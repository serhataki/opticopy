/* GET/POST /categories | PUT/DELETE /categories/:id */

const express = require('express');
const { v4: uuid } = require('uuid');
const db      = require('../db');

const router = express.Router();

/* GET /categories */
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM categories WHERE user_id = ? ORDER BY created_at ASC',
      [req.userId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* POST /categories */
router.post('/', async (req, res) => {
  try {
    const { name, icon, color } = req.body;
    if (!name) return res.status(400).json({ error: 'Kategori adi zorunludur' });

    const id = uuid();
    await db.query(
      'INSERT INTO categories (id, user_id, name, icon, color) VALUES (?, ?, ?, ?, ?)',
      [id, req.userId, name, icon || 'saglik', color || '#6C63FF']
    );

    const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [id]);
    res.status(201).json({ message: 'Kategori olusturuldu', category: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* PUT /categories/:id */
router.put('/:id', async (req, res) => {
  try {
    const { name, icon, color } = req.body;
    const [result] = await db.query(
      `UPDATE categories SET
        name  = COALESCE(?, name),
        icon  = COALESCE(?, icon),
        color = COALESCE(?, color)
       WHERE id = ? AND user_id = ?`,
      [name || null, icon || null, color || null, req.params.id, req.userId]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Kategori bulunamadi' });

    const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    res.json({ message: 'Kategori guncellendi', category: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* DELETE /categories/:id */
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM categories WHERE id = ? AND user_id = ?', [req.params.id, req.userId]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Kategori bulunamadi' });
    res.json({ message: 'Kategori silindi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

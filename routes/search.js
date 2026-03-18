/* GET /search?q=&status=&category= */

const express = require('express');
const db      = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { q = '', status, category } = req.query;

    let sql    = 'SELECT * FROM goals WHERE user_id = ?';
    const params = [req.userId];

    if (q) {
      sql += ' AND (title LIKE ? OR description LIKE ?)';
      params.push(`%${q}%`, `%${q}%`);
    }
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    if (category) {
      sql += ' AND category_id = ?';
      params.push(category);
    }

    sql += ' ORDER BY created_at DESC';

    const [rows] = await db.query(sql, params);
    res.json({ query: q, count: rows.length, results: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

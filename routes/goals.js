/* GET/POST /goals | GET/PUT/DELETE /goals/:id | GET /goals/:id/completion-rate */

const express = require('express');
const { v4: uuid } = require('uuid');
const db      = require('../db');

const router = express.Router();

/* GET /goals */
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, user_id, title, description AS desc, category_id AS category,
              end_date AS date, start_date AS startDate, emoji, progress, status,
              completed_early AS completedEarly, was_abandoned AS wasAbandoned,
              created_at AS createdAt, completed_at AS completedAt
       FROM goals WHERE user_id = ? ORDER BY created_at DESC`,
      [req.userId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* POST /goals */
router.post('/', async (req, res) => {
  try {
    const { title, desc, category, date, startDate, emoji, progress } = req.body;
    if (!title) return res.status(400).json({ error: 'Hedef basligi zorunludur' });

    const prog  = parseInt(progress) || 0;
    const today = new Date(); today.setHours(0,0,0,0);
    const isFuture = startDate && new Date(startDate) > today;
    const status   = isFuture ? 'future' : prog === 100 ? 'completed' : 'active';
    const completedAt = prog === 100 ? new Date() : null;
    const id = uuid();

    await db.query(
      `INSERT INTO goals
        (id, user_id, title, description, category_id, end_date, start_date, emoji, progress, status, completed_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, req.userId, title, desc || null, category || null,
       date || null, startDate || null, emoji || 'hedef', prog, status, completedAt]
    );

    const [rows] = await db.query('SELECT * FROM goals WHERE id = ?', [id]);
    res.status(201).json({ message: 'Hedef olusturuldu', goal: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* GET /goals/:id */
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM goals WHERE id = ? AND user_id = ?', [req.params.id, req.userId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Hedef bulunamadi' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* GET /goals/:id/completion-rate */
router.get('/:id/completion-rate', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, title, progress, status FROM goals WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Hedef bulunamadi' });
    const g = rows[0];
    res.json({ goalId: g.id, title: g.title, completionRate: g.progress, status: g.status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* PUT /goals/:id */
router.put('/:id', async (req, res) => {
  try {
    const [exists] = await db.query(
      'SELECT * FROM goals WHERE id = ? AND user_id = ?', [req.params.id, req.userId]
    );
    if (!exists.length) return res.status(404).json({ error: 'Hedef bulunamadi' });
    const g = exists[0];

    const { title, desc, category, date, startDate, emoji, progress, status } = req.body;

    let newStatus  = status !== undefined ? status : g.status;
    let completedAt = g.completed_at;
    let completedEarly = g.completed_early;
    const prog = progress !== undefined ? parseInt(progress) : g.progress;

    if (prog === 100 && g.status !== 'completed') {
      newStatus   = 'completed';
      completedAt = new Date();
      if (g.end_date && new Date() < new Date(g.end_date)) completedEarly = 1;
    }

    await db.query(
      `UPDATE goals SET
        title           = COALESCE(?, title),
        description     = COALESCE(?, description),
        category_id     = ?,
        end_date        = ?,
        start_date      = ?,
        emoji           = COALESCE(?, emoji),
        progress        = ?,
        status          = ?,
        completed_at    = ?,
        completed_early = ?
       WHERE id = ? AND user_id = ?`,
      [
        title || null, desc !== undefined ? desc : null,
        category !== undefined ? category : g.category_id,
        date !== undefined ? date : g.end_date,
        startDate !== undefined ? startDate : g.start_date,
        emoji || null, prog, newStatus, completedAt, completedEarly,
        req.params.id, req.userId
      ]
    );

    const [updated] = await db.query('SELECT * FROM goals WHERE id = ?', [req.params.id]);
    res.json({ message: 'Hedef guncellendi', goal: updated[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* DELETE /goals/:id */
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM goals WHERE id = ? AND user_id = ?', [req.params.id, req.userId]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Hedef bulunamadi' });
    res.json({ message: 'Hedef silindi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

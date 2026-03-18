/* GET /progress */

const express = require('express');
const db      = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const uid = req.userId;

    const [[totals]] = await db.query(
      `SELECT
        COUNT(*) AS total,
        SUM(status = 'completed') AS done,
        SUM(status = 'active')    AS active,
        SUM(status = 'future')    AS future
       FROM goals WHERE user_id = ?`,
      [uid]
    );

    const total     = totals.total || 0;
    const doneCount = totals.done  || 0;

    const [[weekly]] = await db.query(
      `SELECT
        SUM(created_at  >= DATE_SUB(NOW(), INTERVAL 7 DAY)) AS newGoals,
        SUM(completed_at >= DATE_SUB(NOW(), INTERVAL 7 DAY) AND status = 'completed') AS completedGoals
       FROM goals WHERE user_id = ?`,
      [uid]
    );

    const [[monthly]] = await db.query(
      `SELECT SUM(completed_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) AND status = 'completed') AS completedGoals
       FROM goals WHERE user_id = ?`,
      [uid]
    );

    const [cats] = await db.query(
      'SELECT * FROM categories WHERE user_id = ?', [uid]
    );

    const categoryProgress = await Promise.all(cats.map(async (c) => {
      const [[cStats]] = await db.query(
        `SELECT COUNT(*) AS total, SUM(status = 'completed') AS done
         FROM goals WHERE user_id = ? AND category_id = ?`,
        [uid, c.id]
      );
      const pct = cStats.total > 0 ? Math.round((cStats.done / cStats.total) * 100) : 0;
      return {
        categoryId:   c.id,
        categoryName: c.name,
        icon:         c.icon,
        color:        c.color,
        total:        cStats.total,
        completed:    cStats.done || 0,
        percentage:   pct,
      };
    }));

    res.json({
      totalGoals:     total,
      completedGoals: doneCount,
      activeGoals:    totals.active  || 0,
      futureGoals:    totals.future  || 0,
      successRate:    total > 0 ? Math.round(doneCount / total * 100) : 0,
      weekly:  { newGoals: weekly.newGoals || 0,  completedGoals: weekly.completedGoals  || 0 },
      monthly: { completedGoals: monthly.completedGoals || 0 },
      categoryProgress,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

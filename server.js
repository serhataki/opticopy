/*
 * OptiMind - Backend API (MySQL)
 * Gelistirici : Serhat Akin
 *
 * Kurulum:
 *   1. XAMPP'ta MySQL'i baslat
 *   2. database.sql dosyasini phpMyAdmin'de calistir
 *   3. .env dosyasini duzenle
 *   4. npm install && npm run dev
 */

require('dotenv').config();

const express = require('express');
const cors    = require('cors');

const authRoutes     = require('./routes/auth');
const userRoutes     = require('./routes/users');
const goalRoutes     = require('./routes/goals');
const categoryRoutes = require('./routes/categories');
const progressRoutes = require('./routes/progress');
const badgeRoutes    = require('./routes/badges');
const searchRoutes   = require('./routes/search');

const { authMiddleware } = require('./middleware/auth');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

/* ── API Rotalari ── */
app.use('/auth',       authRoutes);
app.use('/users',      authMiddleware, userRoutes);
app.use('/goals',      authMiddleware, goalRoutes);
app.use('/categories', authMiddleware, categoryRoutes);
app.use('/progress',   authMiddleware, progressRoutes);
app.use('/badges',     authMiddleware, badgeRoutes);
app.use('/search',     authMiddleware, searchRoutes);

/* ── 404 ── */
app.use((req, res) => res.status(404).json({ error: 'Endpoint bulunamadi' }));

/* ── Sunucu Baslat ── */
app.listen(PORT, () => {
  console.log('\n ================================');
  console.log('  OptiMind Backend (MySQL)');
  console.log('  http://localhost:' + PORT);
  console.log(' ================================\n');
});

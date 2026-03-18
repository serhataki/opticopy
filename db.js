/*
 * OptiMind - MySQL Baglantisi
 * mysql2/promise ile async/await destegi
 */

require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  port:               process.env.DB_PORT     || 3306,
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'optimind',
  waitForConnections: true,
  connectionLimit:    10,
  charset:            'utf8mb4',
});

// Baglanti testi
pool.getConnection()
  .then(conn => {
    console.log(' MySQL baglantisi basarili!');
    conn.release();
  })
  .catch(err => {
    console.error(' MySQL BASARISIZ:', err.message);
    console.error(' .env dosyasini kontrol edin!');
  });

module.exports = pool;

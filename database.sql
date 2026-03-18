-- ============================================================
--  OptiMind - MySQL Veritabani Kurulum Dosyasi
--  Gelistirici : Serhat Akin
--
--  Kullanim:
--    1. XAMPP'i ac, MySQL'i baslat
--    2. http://localhost/phpmyadmin adresine git
--    3. "SQL" sekmesine tikla
--    4. Bu dosyanin tumunu kopyalayip yapiştir
--    5. "Git" butonuna bas
-- ============================================================

-- Veritabanini olustur
CREATE DATABASE IF NOT EXISTS optimind
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE optimind;

-- ── KULLANICILAR ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id            VARCHAR(36)   PRIMARY KEY,
  name          VARCHAR(100)  NOT NULL,
  email         VARCHAR(150)  UNIQUE NOT NULL,
  password_hash VARCHAR(255)  NOT NULL,
  bio           TEXT,
  avatar        VARCHAR(50)   DEFAULT 'astro',
  created_at    DATETIME      DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ── KATEGORILER ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categories (
  id         VARCHAR(36)  PRIMARY KEY,
  user_id    VARCHAR(36)  NOT NULL,
  name       VARCHAR(100) NOT NULL,
  icon       VARCHAR(50)  DEFAULT 'saglik',
  color      VARCHAR(20)  DEFAULT '#6C63FF',
  created_at DATETIME     DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ── HEDEFLER ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS goals (
  id              VARCHAR(36)   PRIMARY KEY,
  user_id         VARCHAR(36)   NOT NULL,
  title           VARCHAR(255)  NOT NULL,
  description     TEXT,
  category_id     VARCHAR(36)   DEFAULT NULL,
  end_date        DATE          DEFAULT NULL,
  start_date      DATE          DEFAULT NULL,
  emoji           VARCHAR(50)   DEFAULT 'hedef',
  progress        INT           DEFAULT 0,
  status          ENUM('active','completed','pending','future') DEFAULT 'active',
  completed_early TINYINT(1)    DEFAULT 0,
  was_abandoned   TINYINT(1)    DEFAULT 0,
  created_at      DATETIME      DEFAULT CURRENT_TIMESTAMP,
  completed_at    DATETIME      DEFAULT NULL,
  FOREIGN KEY (user_id)     REFERENCES users(id)      ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- ── INDEKSLER (Sorgu hizlandirma) ─────────────────────────
CREATE INDEX idx_goals_user_id     ON goals(user_id);
CREATE INDEX idx_goals_status      ON goals(user_id, status);
CREATE INDEX idx_categories_user   ON categories(user_id);

-- ── ORNEK VERI (Isteğe bagli - test icin) ────────────────
-- INSERT INTO users (id, name, email, password_hash, bio, avatar)
-- VALUES ('test-uuid-1234', 'Serhat Akin', 'serhat@mail.com',
--         '$2a$10$...', 'Hedef odakli yasiyorum', 'astro');

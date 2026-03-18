# OptiMind - Akilli Hedef Takip Uygulamasi (MySQL)
**Gelistirici:** Serhat Akin

---

## Kurulum Adimlari

### 1. XAMPP Kur ve Calistir
- https://www.apachefriends.org → XAMPP indir, kur
- XAMPP Control Panel → **Apache** Start, **MySQL** Start

### 2. Veritabanini Olustur
- Tarayicida `http://localhost/phpmyadmin` ac
- Sol ust: **Yeni** → Veritabani adi: `optimind` → Olustur
- **SQL** sekmesine tikla → `database.sql` dosyasinin icerigini yapistir → Git

### 3. .env Dosyasini Duzenle
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=        ← XAMPP icin bos birak
DB_NAME=optimind
JWT_SECRET=optimind_super_secret_2024
PORT=3000
```

### 4. Backend'i Baslat
```bash
cd backend
npm install
npm run dev
```
→ `http://localhost:3000` adresinde calısır

### 5. Frontend'i Ac
`frontend/index.html` → tarayicida cift tikla

---

## Dosya Yapisi
```
OptiMind/
├── database.sql          ← Tabloları oluşturan SQL
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
└── backend/
    ├── .env              ← Veritabani ayarlari
    ├── server.js
    ├── db.js             ← MySQL baglantisi
    ├── package.json
    ├── middleware/auth.js
    └── routes/
        ├── auth.js
        ├── users.js
        ├── goals.js
        ├── categories.js
        ├── progress.js
        ├── badges.js
        └── search.js
```

## API Endpoint'leri
| Metot  | Endpoint                   | Aciklama            |
|--------|----------------------------|---------------------|
| POST   | /auth/register             | Kayit ol            |
| POST   | /auth/login                | Giris yap           |
| GET    | /users/profile             | Profil goruntule    |
| PUT    | /users/profile             | Profil guncelle     |
| PUT    | /users/password            | Sifre degistir      |
| DELETE | /users/profile             | Hesap sil           |
| GET    | /goals                     | Hedefleri listele   |
| POST   | /goals                     | Hedef ekle          |
| GET    | /goals/:id                 | Hedef detayi        |
| PUT    | /goals/:id                 | Hedef guncelle      |
| DELETE | /goals/:id                 | Hedef sil           |
| GET    | /goals/:id/completion-rate | Tamamlanma orani    |
| GET    | /categories                | Kategoriler         |
| POST   | /categories                | Kategori olustur    |
| PUT    | /categories/:id            | Kategori guncelle   |
| DELETE | /categories/:id            | Kategori sil        |
| GET    | /progress                  | Ilerleme raporu     |
| GET    | /badges                    | 30 rozet            |
| GET    | /search                    | Arama & filtreleme  |

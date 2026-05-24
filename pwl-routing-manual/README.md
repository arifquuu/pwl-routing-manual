# pwl-routing-manual

Implementasi **HTTP Routing secara Manual** menggunakan **Node.js built-in `http` module** + **TypeScript** — tanpa Express, tanpa framework apapun.

## 📁 Struktur Folder

```
pwl-routing-manual/
├── src/
│   ├── routes/
│   │   ├── home.ts      → Handler GET / (HTML)
│   │   ├── about.ts     → Handler GET /about (JSON)
│   │   └── users.ts     → Handler GET /users & /users/:id (JSON)
│   ├── router.ts        → Logic routing manual (dispatch URL ke handler)
│   └── server.ts        → Entry point, membuat Node.js HTTP server
├── package.json
└── tsconfig.json
```

## 🚀 Cara Menjalankan

### Prasyarat
- [Node.js](https://nodejs.org) versi 18+ sudah terinstall

### Install & Jalankan
```bash
# Clone repository
git clone https://github.com/Kings-Bilbil/pwl-routing-manual.git
cd pwl-routing-manual

# Install dependencies
npm install

# Jalankan server (mode development)
npm start
```

Server akan berjalan di **http://localhost:3000**

## 🛣️ Daftar Route

| Method | Route        | Deskripsi                     | Response |
|--------|-------------|-------------------------------|----------|
| GET    | `/`         | Halaman utama                 | HTML     |
| GET    | `/about`    | Informasi aplikasi            | JSON     |
| GET    | `/users`    | Daftar semua user             | JSON     |
| GET    | `/users/:id`| Detail user berdasarkan ID   | JSON     |

## 📌 Contoh Response

### GET /users
```json
{
  "success": true,
  "total": 4,
  "data": [
    { "id": 1, "nama": "Budi Santoso", "email": "budi@mahasiswa.ac.id", ... }
  ]
}
```

### GET /users/2
```json
{
  "success": true,
  "data": {
    "id": 2,
    "nama": "Siti Rahayu",
    "email": "siti@mahasiswa.ac.id",
    "jurusan": "Sistem Informasi",
    "angkatan": 2021,
    "aktif": true
  }
}
```

### GET /users/99 (tidak ditemukan → 404)
```json
{
  "success": false,
  "message": "User dengan ID 99 tidak ditemukan."
}
```

### GET /halaman-sembarang (404)
```json
{
  "success": false,
  "status": 404,
  "message": "Route [GET] '/halaman-sembarang' tidak ditemukan.",
  "routes_tersedia": ["GET /", "GET /about", "GET /users", "GET /users/:id"]
}
```

## 🧠 Konsep yang Dipelajari

- **`http.createServer(callback)`** — membuat HTTP server Node.js native
- **`req.url` & `req.method`** — membaca URL dan metode HTTP dari request
- **`new URL(req.url, base)`** — parsing URL untuk mendapatkan pathname bersih
- **Regex untuk dynamic route** — `/^\/users\/([^/]+)$/` menangkap `:id`
- **`res.writeHead(statusCode, headers)`** — set status & header response
- **`res.end(body)`** — mengirim response body ke client
- **Modularisasi TypeScript** — memisahkan handler ke file terpisah dengan CommonJS

## ⚖️ Perbandingan dengan pwl-routing-bun.js

| Fitur | pwl-routing-manual | pwl-routing-bun.js |
|---|---|---|
| Runtime | Node.js | Bun.js |
| HTTP Module | `http` (built-in Node) | `Bun.serve()` |
| Module System | CommonJS (`require`) | ESModule (`import`) |
| Entry Point | `src/server.ts` | `index.ts` |
| TypeScript Runner | `ts-node` | Bun native |

## 📚 Mata Kuliah

Pemrograman Web Lanjut (PWL)

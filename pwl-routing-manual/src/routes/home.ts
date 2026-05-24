// src/routes/home.ts
// Handler untuk route GET /
// Menggunakan Node.js IncomingMessage & ServerResponse (bukan Bun/Express)

import { IncomingMessage, ServerResponse } from "http";

export function homeHandler(req: IncomingMessage, res: ServerResponse): void {
  const html = `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>PWL Routing Manual - Node.js</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      background: #f0f2f5;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .container {
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      max-width: 600px;
      width: 90%;
    }
    h1 { color: #1a1a2e; margin-bottom: 10px; font-size: 1.8rem; }
    p { color: #555; margin-bottom: 24px; line-height: 1.6; }
    .badge {
      display: inline-block;
      background: #e8f4fd;
      color: #1a73e8;
      border-radius: 20px;
      padding: 4px 12px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 20px;
    }
    .nav { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
    .nav a {
      padding: 10px 20px;
      background: #1a73e8;
      color: white;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 500;
      transition: background 0.2s;
    }
    .nav a:hover { background: #1558b0; }
    .nav a.secondary { background: #6c757d; }
    .nav a.secondary:hover { background: #545b62; }
    .info {
      margin-top: 28px;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid #1a73e8;
      font-size: 0.9rem;
      color: #444;
    }
  </style>
</head>
<body>
  <div class="container">
    <span class="badge">🟢 Node.js + TypeScript</span>
    <h1>PWL Routing Manual</h1>
    <p>
      Implementasi HTTP Routing secara <strong>manual</strong> menggunakan 
      modul <code>http</code> bawaan Node.js — tanpa Express, tanpa framework apapun.
    </p>
    <div class="nav">
      <a href="/">🏠 Home</a>
      <a href="/about" class="secondary">ℹ️ About</a>
      <a href="/users" class="secondary">👥 Users</a>
      <a href="/users/1" class="secondary">👤 User #1</a>
      <a href="/users/3" class="secondary">👤 User #3</a>
      <a href="/notada" class="secondary">❌ 404 Test</a>
    </div>
    <div class="info">
      💡 <strong>Cara kerja:</strong> Setiap request masuk diperiksa oleh router manual
      menggunakan <code>req.url</code> dan <code>req.method</code>, lalu diteruskan ke 
      handler yang sesuai.
    </div>
  </div>
</body>
</html>
  `.trim();

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}

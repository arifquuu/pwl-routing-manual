// src/routes/about.ts
// Handler untuk route GET /about
// Mengembalikan informasi aplikasi dalam format JSON

import { IncomingMessage, ServerResponse } from "http";

export function aboutHandler(req: IncomingMessage, res: ServerResponse): void {
  const info = {
    success: true,
    aplikasi: {
      nama: "PWL Routing Manual",
      deskripsi: "Implementasi HTTP Routing manual menggunakan Node.js built-in http module",
      versi: "1.0.0",
      dibuat_oleh: "Mahasiswa PWL",
      tahun: 2024,
    },
    teknologi: {
      runtime: "Node.js",
      bahasa: "TypeScript",
      module_system: "CommonJS",
      framework: "Tidak ada (manual routing)",
      http_module: "Node.js built-in 'http'",
    },
    routes: [
      { method: "GET", path: "/",          deskripsi: "Halaman utama (HTML)" },
      { method: "GET", path: "/about",     deskripsi: "Info aplikasi (JSON)" },
      { method: "GET", path: "/users",     deskripsi: "Daftar semua user (JSON)" },
      { method: "GET", path: "/users/:id", deskripsi: "Detail user by ID (JSON)" },
    ],
  };

  const body = JSON.stringify(info, null, 2);

  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

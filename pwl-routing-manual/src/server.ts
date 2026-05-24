// src/server.ts
// Entry point utama aplikasi
// Membuat HTTP server menggunakan modul 'http' bawaan Node.js

import http from "http";
import { router } from "./router";

const PORT = 3000;
const HOST = "localhost";

// http.createServer() menerima callback yang dipanggil untuk setiap request
const server = http.createServer((req, res) => {
  // Semua request diteruskan ke router untuk diproses
  router(req, res);
});

// Mulai server dan dengarkan koneksi di port yang ditentukan
server.listen(PORT, HOST, () => {
  console.log("========================================");
  console.log("🚀  Server PWL Routing Manual berjalan!");
  console.log(`📡  URL: http://${HOST}:${PORT}`);
  console.log(`⚙️   Runtime: Node.js ${process.version}`);
  console.log("========================================");
  console.log("Routes yang tersedia:");
  console.log(`  GET  /           → Halaman utama (HTML)`);
  console.log(`  GET  /about      → Info aplikasi (JSON)`);
  console.log(`  GET  /users      → Semua user (JSON)`);
  console.log(`  GET  /users/:id  → User by ID (JSON)`);
  console.log("========================================");
});

// Tangani error server (misalnya port sudah dipakai)
server.on("error", (err: NodeJS.ErrnoException) => {
  if (err.code === "EADDRINUSE") {
    console.error(`❌ Error: Port ${PORT} sudah digunakan! Ganti PORT-nya.`);
  } else {
    console.error("❌ Server error:", err.message);
  }
  process.exit(1);
});

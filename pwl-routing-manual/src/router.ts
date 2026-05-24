// src/router.ts
// Router manual: menerima setiap request dan mencocokkan ke handler yang sesuai
// Tidak pakai library apapun — murni logika if-else + regex

import { IncomingMessage, ServerResponse } from "http";
import { homeHandler } from "./routes/home";
import { aboutHandler } from "./routes/about";
import { getAllUsersHandler, getUserByIdHandler } from "./routes/users";

export function router(req: IncomingMessage, res: ServerResponse): void {
  // Ambil URL path (tanpa query string) dan method
  const rawUrl = req.url || "/";
  const parsedUrl = new URL(rawUrl, `http://${req.headers.host || "localhost"}`);
  const path = parsedUrl.pathname;
  const method = req.method || "GET";

  // Log setiap request yang masuk ke console
  const timestamp = new Date().toLocaleTimeString("id-ID");
  console.log(`[${timestamp}] ${method} ${path}`);

  // ============================================
  // Pencocokan Route (Manual Routing)
  // ============================================

  // Route 1: GET / → halaman utama HTML
  if (method === "GET" && path === "/") {
    return homeHandler(req, res);
  }

  // Route 2: GET /about → info aplikasi JSON
  if (method === "GET" && path === "/about") {
    return aboutHandler(req, res);
  }

  // Route 3: GET /users → daftar semua user JSON
  if (method === "GET" && path === "/users") {
    return getAllUsersHandler(req, res);
  }

  // Route 4: GET /users/:id → detail user by ID
  // Gunakan regex untuk menangkap segment ID dari URL
  const userDetailPattern = /^\/users\/([^/]+)$/;
  const userMatch = path.match(userDetailPattern);
  if (method === "GET" && userMatch) {
    const id = userMatch[1]; // capture group pertama = ID-nya
    return getUserByIdHandler(req, res, id);
  }

  // ============================================
  // Fallback: 404 Not Found
  // ============================================
  const notFound = JSON.stringify(
    {
      success: false,
      status: 404,
      message: `Route [${method}] '${path}' tidak ditemukan.`,
      routes_tersedia: [
        "GET /",
        "GET /about",
        "GET /users",
        "GET /users/:id",
      ],
    },
    null,
    2
  );

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(notFound);
}

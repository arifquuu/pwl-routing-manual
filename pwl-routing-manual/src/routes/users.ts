// src/routes/users.ts
// Handler untuk route GET /users dan GET /users/:id
// Menggunakan Node.js IncomingMessage & ServerResponse

import { IncomingMessage, ServerResponse } from "http";

// Tipe data User
interface User {
  id: number;
  nama: string;
  email: string;
  jurusan: string;
  angkatan: number;
  aktif: boolean;
}

// Simulasi data dari database
const users: User[] = [
  {
    id: 1,
    nama: "Budi Santoso",
    email: "budi@mahasiswa.ac.id",
    jurusan: "Teknik Informatika",
    angkatan: 2022,
    aktif: true,
  },
  {
    id: 2,
    nama: "Siti Rahayu",
    email: "siti@mahasiswa.ac.id",
    jurusan: "Sistem Informasi",
    angkatan: 2021,
    aktif: true,
  },
  {
    id: 3,
    nama: "Ahmad Fauzi",
    email: "ahmad@mahasiswa.ac.id",
    jurusan: "Teknik Informatika",
    angkatan: 2023,
    aktif: false,
  },
  {
    id: 4,
    nama: "Dewi Lestari",
    email: "dewi@mahasiswa.ac.id",
    jurusan: "Manajemen Informatika",
    angkatan: 2022,
    aktif: true,
  },
];

// Helper: kirim JSON response
function sendJSON(res: ServerResponse, statusCode: number, data: object): void {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

// Handler GET /users → tampilkan semua user
export function getAllUsersHandler(
  req: IncomingMessage,
  res: ServerResponse
): void {
  sendJSON(res, 200, {
    success: true,
    total: users.length,
    data: users,
  });
}

// Handler GET /users/:id → tampilkan user berdasarkan ID
export function getUserByIdHandler(
  req: IncomingMessage,
  res: ServerResponse,
  id: string
): void {
  // Konversi string id ke angka
  const userId = parseInt(id, 10);

  // Validasi: harus angka valid
  if (isNaN(userId) || userId <= 0) {
    sendJSON(res, 400, {
      success: false,
      message: `ID '${id}' tidak valid. ID harus berupa angka positif.`,
    });
    return;
  }

  // Cari user berdasarkan ID
  const user = users.find((u) => u.id === userId);

  if (!user) {
    sendJSON(res, 404, {
      success: false,
      message: `User dengan ID ${userId} tidak ditemukan.`,
      total_user_tersedia: users.length,
    });
    return;
  }

  sendJSON(res, 200, {
    success: true,
    data: user,
  });
}

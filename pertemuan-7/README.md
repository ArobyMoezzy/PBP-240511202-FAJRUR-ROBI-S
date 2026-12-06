# LKP 4B — Integrasi API dengan MongoDB Atlas

## Setup MongoDB Atlas
1. Buat akun di MongoDB Atlas.
2. Buat cluster Free Tier (M0).
3. Buat Database User dan password.
4. Atur Network Access sesuai IP pengembangan. Untuk tugas lokal, sebaiknya tambahkan IP sendiri; `0.0.0.0/0` hanya dipakai sementara bila benar-benar diperlukan.
5. Ambil connection string aplikasi.

## Konfigurasi lokal
Salin `.env.example` menjadi `.env`, lalu isi `MONGODB_URI` dengan connection string Atlas milik sendiri. Jangan bagikan file `.env` dan jangan commit ke GitHub.

## Instalasi dan menjalankan
```bash
npm install
npm run dev
```

## Endpoint
| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/items` | Semua item |
| GET | `/api/items/:id` | Detail item |
| POST | `/api/items` | Tambah item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Hapus item |

Contoh POST:
```json
{ "nama": "Laptop", "harga": 8000000, "kategori": "Elektronik" }
```

## Pengujian dan luaran
Ulangi lima request CRUD melalui Postman. Pastikan data tetap ada setelah server dihentikan dan dijalankan kembali. Ambil 5 screenshot Postman dan screenshot MongoDB Atlas pada collection `items`.

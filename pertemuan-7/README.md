# LKP 4B — Integrasi API dengan MongoDB Atlas

## Identitas Mahasiswa
- **Nama:** Fajrur Robi
- **NIM:** 240511202
- **Program Studi:** Teknik Informatika
- **Universitas:** Universitas Muhammadiyah Cirebon

## Deskripsi
Project REST API menggunakan Express.js dan MongoDB Atlas dengan Mongoose untuk mengelola data item.

## Teknologi
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Postman

## Struktur Folder
```text
pertemuan-7/
├── models/
│   └── Item.js
├── routes/
│   └── items.js
├── screenshot/
├── server.js
├── package.json
├── package-lock.json
├── .env
└── README.md
```

## Cara Menjalankan

1. Install dependency:

   `npm install`

2. Buat file `.env` dan isi konfigurasi:
   - PORT=3001
   - MONGODB_URI=connection_string_mongodb_atlas

3. Jalankan server:

   `npm run dev`

4. Buka API:

   `http://localhost:3001`

## API Endpoints

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/items | Menampilkan semua item |
| GET | /api/items/:id | Menampilkan item berdasarkan ID |
| POST | /api/items | Menambahkan item |
| PUT | /api/items/:id | Mengubah item |
| DELETE | /api/items/:id | Menghapus item |

## Fitur
- Integrasi MongoDB Atlas menggunakan Mongoose.
- Schema dan model Item.
- CRUD lengkap.
- Validasi data.
- Penanganan error menggunakan try-catch.
- Timestamp otomatis.

## Dokumentasi Screenshot
Folder `screenshot/` berisi bukti pengujian API melalui Postman dan MongoDB Atlas.

## Status
Project LKP 4B — Integrasi API dengan MongoDB Atlas telah selesai dikerjakan dan diuji.

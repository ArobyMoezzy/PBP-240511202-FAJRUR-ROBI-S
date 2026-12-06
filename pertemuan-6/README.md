# LKP 4A — RESTful API Express

## Instalasi dan menjalankan
```bash
npm install
npm run dev
```
Server berjalan di `http://localhost:3000`.

## Dokumentasi endpoint
| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/items` | Mengambil semua item |
| GET | `/api/items/:id` | Mengambil item berdasarkan ID |
| POST | `/api/items` | Menambah item |
| PUT | `/api/items/:id` | Memperbarui item |
| DELETE | `/api/items/:id` | Menghapus item |

Contoh body POST:
```json
{ "nama": "Keyboard", "harga": 300000 }
```
Contoh body PUT:
```json
{ "harga": 7500000 }
```

## Pengujian
Gunakan Postman atau curl untuk menjalankan kelima jenis request. Ambil 5 screenshot respons Postman untuk bukti luaran praktikum. Data tahap ini masih in-memory, sehingga akan kembali ke data awal ketika server dimulai ulang.

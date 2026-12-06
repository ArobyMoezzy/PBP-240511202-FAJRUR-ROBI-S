
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Database sementara (in-memory)
let items = [
  { id: 1, nama: "Laptop", harga: 7500000, kategori: "Elektronik" },
  { id: 2, nama: "Keyboard", harga: 250000, kategori: "Aksesoris" }
];

let nextId = 3;

// Halaman utama
app.get("/", (req, res) => {
  res.json({
    pesan: "Hello Express! API berjalan."
  });
});

// GET semua data
app.get("/api/items", (req, res) => {
  res.json({
    sukses: true,
    total: items.length,
    data: items
  });
});

// GET data berdasarkan ID
app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      sukses: false,
      pesan: "ID tidak valid"
    });
  }

  const item = items.find(item => item.id === id);

  if (!item) {
    return res.status(404).json({
      sukses: false,
      pesan: "Data tidak ditemukan"
    });
  }

  res.json({ sukses: true, data: item });
});

// POST tambah data
app.post("/api/items", (req, res) => {
  const { nama, harga, kategori } = req.body;

  if (
    typeof nama !== "string" ||
    !nama.trim() ||
    harga === undefined ||
    !Number.isFinite(Number(harga)) ||
    Number(harga) < 0
  ) {
    return res.status(400).json({
      sukses: false,
      pesan: "Nama dan harga wajib valid"
    });
  }

  const itemBaru = {
    id: nextId++,
    nama: nama.trim(),
    harga: Number(harga),
    kategori: kategori || "umum"
  };

  items.push(itemBaru);

  res.status(201).json({
    sukses: true,
    pesan: "Data berhasil ditambahkan",
    data: itemBaru
  });
});

// PUT ubah data
app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      sukses: false,
      pesan: "ID tidak valid"
    });
  }

  const item = items.find(item => item.id === id);

  if (!item) {
    return res.status(404).json({
      sukses: false,
      pesan: "Data tidak ditemukan"
    });
  }

  const { nama, harga, kategori } = req.body;

  if (
    nama !== undefined &&
    (typeof nama !== "string" || !nama.trim())
  ) {
    return res.status(400).json({
      sukses: false,
      pesan: "Nama tidak valid"
    });
  }

  if (
    harga !== undefined &&
    (!Number.isFinite(Number(harga)) || Number(harga) < 0)
  ) {
    return res.status(400).json({
      sukses: false,
      pesan: "Harga tidak valid"
    });
  }

  if (nama !== undefined) item.nama = nama.trim();
  if (harga !== undefined) item.harga = Number(harga);
  if (kategori !== undefined) item.kategori = kategori;

  res.json({
    sukses: true,
    pesan: "Data berhasil diperbarui",
    data: item
  });
});

// DELETE hapus data
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      sukses: false,
      pesan: "ID tidak valid"
    });
  }

  const index = items.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      sukses: false,
      pesan: "Data tidak ditemukan"
    });
  }

  items.splice(index, 1);

  res.json({
    sukses: true,
    pesan: "Data berhasil dihapus"
  });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

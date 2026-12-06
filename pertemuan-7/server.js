require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

const app = express();
app.use(express.json());

app.get("/", (req, res) => res.json({ pesan: "API MongoDB LKP 4B aktif" }));
app.use("/api/items", itemsRouter);

const PORT = process.env.PORT || 3000;
if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI belum diatur. Salin .env.example menjadi .env dan isi connection string.");
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB terhubung");
    app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  });

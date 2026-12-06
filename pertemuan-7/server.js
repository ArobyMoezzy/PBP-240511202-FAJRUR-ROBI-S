
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Route utama
app.get("/", (req, res) => {
    res.json({
        pesan: "API Pertemuan 7 berjalan!"
    });
});

// Route CRUD Items
const itemRoutes = require("./routes/items");
app.use("/api/items", itemRoutes);

// Koneksi MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB berhasil terhubung!");

        app.listen(PORT, () => {
            console.log(`Server berjalan di http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Koneksi MongoDB gagal:", error.message);
    });

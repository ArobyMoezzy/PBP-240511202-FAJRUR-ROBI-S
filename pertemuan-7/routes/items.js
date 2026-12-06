
const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// GET: Menampilkan semua item
router.get("/", async (req, res) => {
    try {
        const items = await Item.find();
        res.json(items);
    } catch (error) {
        res.status(500).json({ pesan: error.message });
    }
});

// GET: Menampilkan item berdasarkan ID
router.get("/:id", async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                pesan: "Item tidak ditemukan"
            });
        }

        res.json(item);
    } catch (error) {
        res.status(400).json({ pesan: "ID tidak valid" });
    }
});

// POST: Menambahkan item
router.post("/", async (req, res) => {
    try {
        const item = new Item(req.body);
        const hasil = await item.save();

        res.status(201).json(hasil);
    } catch (error) {
        res.status(400).json({ pesan: error.message });
    }
});

// PUT: Mengubah item
router.put("/:id", async (req, res) => {
    try {
        const item = await Item.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!item) {
            return res.status(404).json({
                pesan: "Item tidak ditemukan"
            });
        }

        res.json(item);
    } catch (error) {
        res.status(400).json({ pesan: error.message });
    }
});

// DELETE: Menghapus item
router.delete("/:id", async (req, res) => {
    try {
        const item = await Item.findByIdAndDelete(req.params.id);

        if (!item) {
            return res.status(404).json({
                pesan: "Item tidak ditemukan"
            });
        }

        res.json({
            pesan: "Item berhasil dihapus",
            data: item
        });
    } catch (error) {
        res.status(400).json({ pesan: "ID tidak valid" });
    }
});

module.exports = router;

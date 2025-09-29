const express = require("express")
const pool = require("../db")
const router = express.Router()

router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM buah")
        res.json(rows)
    } catch (error) {
        console.log(error)
        res.status(500).json({"message": "Internal Server Error"})
    }
})

router.post("/", async(req, res) => {
    const {name, price, stock, deskripsi, discount} = req.body
    try {
        const [rows] = await pool.query('INSERT INTO buah (name, price, stock, deskripsi, discount) VALUES (?, ?, ?, ?, ?)', [name, price, stock, deskripsi, discount])
        res.status(200).json({"message": "data berhasil ditambahkan"})
    } catch (error) {
        console.log(error)
        res.status(500).json({"message": "Internal Server Error"})
    }
})

router.put("/:id", async (req, res) => {
    try {
      const {name, stock, price, deskripsi, discount} = req.body
      const [rows] = await pool.query("UPDATE buah SET name=?, stock=?, price=?, discount=?, deskripsi=? WHERE id=?", [name, stock, price, discount, deskripsi, req.params.id])
      res.status(200).json({"message": "data buah berhasil diubah"})
    } catch(error) {
        console.log(error)
        res.status(500).json({"message": "Internal Server Error"})
    }
})

router.delete("/:id", async (req, res) => {
    try {
         await pool.query("DELETE FROM buah WHERE id=?", [req.params.id])
        res.status(200).json({"message": "data berhasil dihapus"})
    } catch(error) {
        console.log(error)
        res.status(500).json({"message": "Internal Server Error"})
    }
})

module.exports = router

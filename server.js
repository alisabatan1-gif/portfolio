const express = require('express');
const app = express();
const PORT = 3000;

// Biar bisa baca JSON dari frontend
app.use(express.json());

// Data tiruan (nanti ganti database)
let products = [
  { id: 1, name: "Laptop Gaming", price: 15000000 },
  { id: 2, name: "Mouse", price: 250000 }
];

// GET - Lihat semua produk
app.get('/products', (req, res) => {
  res.json(products);
});

// POST - Tambah produk baru
app.post('/products', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price
  };
  products.push(newProduct);
  res.status(201).json({ message: "Produk ditambahkan!", data: newProduct });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
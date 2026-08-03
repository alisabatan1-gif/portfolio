// backend.js - Ali Sabatan Kano - Clean Version

let products = [
  { id: 1, name: "Laptop", price: 10000000 },
  { id: 2, name: "Mouse", price: 250000 }
];
let nextId = 3; // FIX BUG DUPLIKAT ID

function getProducts() {
  return products;
}

function getProductById(id) {
  return products.find(p => p.id === id) || null;
}

function addProduct(name, price) {
  const newProduct = {
    id: nextId++,
    name,
    price
  };
  products.push(newProduct);
  return newProduct;
}

function updateProduct(id, newName, newPrice) {
  const product = products.find(p => p.id === id);
  if (!product) return null; // konsisten return null

  product.name = newName;
  product.price = newPrice;
  return product;
}

function deleteProduct(id) {
  const initialLength = products.length;
  products = products.filter(p => p.id !== id);
  return products.length < initialLength; // return true/false apakah kehapus
}

// =======================
// TESTING AREA (Jangan campur sama logic di atas)
// =======================
console.log("=== DATA AWAL ===", getProducts());
console.log("TAMBAH:", addProduct("Keyboard", 500000));
console.log("UPDATE ID 1:", updateProduct(1, "Laptop Gaming", 15000000));
console.log("HAPUS ID 2:", deleteProduct(2));
console.log("AKHIR:", getProducts());// backend.js - Ali Sabatan Kano - Clean Version

let products = [
  { id: 1, name: "Laptop", price: 10000000 },
  { id: 2, name: "Mouse", price: 250000 }
];
let nextId = 3; // FIX BUG DUPLIKAT ID

function getProducts() {
  return products;
}

function getProductById(id) {
  return products.find(p => p.id === id) || null;
}

function addProduct(name, price) {
  const newProduct = {
    id: nextId++,
    name,
    price
  };
  products.push(newProduct);
  return newProduct;
}

function updateProduct(id, newName, newPrice) {
  const product = products.find(p => p.id === id);
  if (!product) return null; // konsisten return null

  product.name = newName;
  product.price = newPrice;
  return product;
}

function deleteProduct(id) {
  const initialLength = products.length;
  products = products.filter(p => p.id !== id);
  return products.length < initialLength; // return true/false apakah kehapus
}

// =======================
// TESTING AREA (Jangan campur sama logic di atas)
// =======================
console.log("=== DATA AWAL ===", getProducts());
console.log("TAMBAH:", addProduct("Keyboard", 500000));
console.log("UPDATE ID 1:", updateProduct(1, "Laptop Gaming", 15000000));
console.log("HAPUS ID 2:", deleteProduct(2));
console.log("AKHIR:", getProducts());
// backend.js - Ali Sabatan Kano - Clean Version
let products = [
  { id: 1, name: "Laptop", price: 10000000 },
  { id: 2, name: "Mouse", price: 250000 }
];
let nextId = 3;

function getProducts() { return products; }
function getProductById(id) { return products.find(p => p.id === id) || null; }
function addProduct(name, price) {
  const newProduct = { id: nextId++, name, price };
  products.push(newProduct);
  return newProduct;
}
function updateProduct(id, newName, newPrice) {
  const product = products.find(p => p.id === id);
  if (!product) return null;
  product.name = newName;
  product.price = newPrice;
  return product;
}
function deleteProduct(id) {
  const initialLength = products.length;
  products = products.filter(p => p.id!== id);
  return products.length < initialLength;
}
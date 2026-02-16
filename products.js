// Lista fixa de produtos disponíveis
const products = [
  { id: 1, nome: 'Smartphone', preco: 1500.00 },
  { id: 2, nome: 'Fone de Ouvido', preco: 200.00 },
  { id: 3, nome: 'Notebook', preco: 3200.00 },
  { id: 4, nome: 'Camiseta', preco: 50.00 },
  { id: 5, nome: 'Tênis', preco: 250.00 }
];

// Retorna todos os produtos
function getAllProducts() {
  return products;
}

// Busca um produto pelo ID
function getProductById(id) {
  return products.find(p => p.id === id);
}

module.exports = {
  getAllProducts,
  getProductById
};
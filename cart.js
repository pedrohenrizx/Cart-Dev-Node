// Estrutura do carrinho: [{ id, nome, preco, quantidade }]
let cart = [];

// Adiciona um produto ao carrinho
function addToCart(product, quantidade) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantidade += quantidade;
  } else {
    cart.push({ ...product, quantidade });
  }
}

// Remove um produto do carrinho pelo ID
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
}

// Modifica a quantidade de um produto no carrinho
function updateQuantity(productId, quantidade) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantidade = quantidade;
    if (item.quantidade <= 0) {
      removeFromCart(productId);
    }
  }
}

// Retorna todos os itens do carrinho
function getCartItems() {
  return cart;
}

// Limpa o carrinho (usado ao finalizar compra)
function clearCart() {
  cart = [];
}

// Calcula o valor total do carrinho
function getCartTotal() {
  return cart.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

// Calcula o total de itens do carrinho
function getCartItemCount() {
  return cart.reduce((count, item) => count + item.quantidade, 0);
}

module.exports = {
  addToCart,
  removeFromCart,
  updateQuantity,
  getCartItems,
  clearCart,
  getCartTotal,
  getCartItemCount
};
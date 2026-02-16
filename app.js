const readlineSync = require('readline-sync');
const products = require('./products');
const cart = require('./cart');

function showMenu() {
  console.log('\n=== Shopee Carrinho CLI ===');
  console.log('1. Listar produtos');
  console.log('2. Adicionar produto ao carrinho');
  console.log('3. Remover produto do carrinho');
  console.log('4. Modificar quantidade de produto no carrinho');
  console.log('5. Ver carrinho');
  console.log('6. Finalizar compra');
  console.log('0. Sair');
}

function listarProdutos() {
  const lista = products.getAllProducts();
  console.log('\nProdutos disponíveis:');
  lista.forEach(p => {
    console.log(`${p.id}. ${p.nome} - R$ ${p.preco.toFixed(2)}`);
  });
}

function adicionarProduto() {
  listarProdutos();
  const id = Number(readlineSync.question('\nDigite o ID do produto para adicionar ao carrinho: '));
  const produto = products.getProductById(id);
  if (!produto) {
    console.log('Produto não encontrado.');
    return;
  }
  const quantidade = Number(readlineSync.question('Quantidade: '));
  if (isNaN(quantidade) || quantidade <= 0) {
    console.log('Quantidade inválida.');
    return;
  }
  cart.addToCart(produto, quantidade);
  console.log(`Adicionado ${quantidade}x ${produto.nome} ao carrinho.`);
}

function removerProduto() {
  const itens = cart.getCartItems();
  if (itens.length === 0) {
    console.log('Carrinho vazio.');
    return;
  }
  verCarrinho();
  const id = Number(readlineSync.question('Digite o ID do produto para remover do carrinho: '));
  const item = itens.find(i => i.id === id);
  if (!item) {
    console.log('Produto não está no carrinho.');
    return;
  }
  cart.removeFromCart(id);
  console.log(`${item.nome} removido do carrinho.`);
}

function modificarQuantidade() {
  const itens = cart.getCartItems();
  if (itens.length === 0) {
    console.log('Carrinho vazio.');
    return;
  }
  verCarrinho();
  const id = Number(readlineSync.question('Digite o ID do produto para alterar a quantidade: '));
  const item = itens.find(i => i.id === id);
  if (!item) {
    console.log('Produto não está no carrinho.');
    return;
  }
  const quantidade = Number(readlineSync.question('Nova quantidade: '));
  if (isNaN(quantidade) || quantidade < 0) {
    console.log('Quantidade inválida.');
    return;
  }
  cart.updateQuantity(id, quantidade);
  if (quantidade === 0) {
    console.log(`${item.nome} removido do carrinho.`);
  } else {
    console.log(`Quantidade de ${item.nome} atualizada para ${quantidade}.`);
  }
}

function verCarrinho() {
  const itens = cart.getCartItems();
  if (itens.length === 0) {
    console.log('\nCarrinho vazio.');
    return;
  }
  console.log('\nSeu carrinho:');
  itens.forEach(i => {
    console.log(`${i.id}. ${i.nome} - R$ ${i.preco.toFixed(2)} x ${i.quantidade} = R$ ${(i.preco * i.quantidade).toFixed(2)}`);
  });
  console.log(`Total de itens: ${cart.getCartItemCount()}`);
  console.log(`Valor total: R$ ${cart.getCartTotal().toFixed(2)}`);
}

function finalizarCompra() {
  const itens = cart.getCartItems();
  if (itens.length === 0) {
    console.log('Carrinho vazio. Não é possível finalizar a compra.');
    return;
  }
  verCarrinho();
  const confirm = readlineSync.question('Confirmar compra? (s/n): ');
  if (confirm.toLowerCase() === 's') {
    cart.clearCart();
    console.log('Compra finalizada com sucesso! Obrigado por comprar conosco!');
  } else {
    console.log('Compra cancelada.');
  }
}

function main() {
  let running = true;
  while (running) {
    showMenu();
    const option = readlineSync.question('Escolha uma opção: ');
    switch (option) {
      case '1':
        listarProdutos();
        break;
      case '2':
        adicionarProduto();
        break;
      case '3':
        removerProduto();
        break;
      case '4':
        modificarQuantidade();
        break;
      case '5':
        verCarrinho();
        break;
      case '6':
        finalizarCompra();
        break;
      case '0':
        console.log('\nObrigado por usar o Shopee Carrinho CLI!');
        running = false;
        break;
      default:
        console.log('\nOpção inválida. Tente novamente.');
    }
  }
}

main();
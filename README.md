# Shopee Carrinho CLI

Um sistema de carrinho de compras inspirado na Shopee, desenvolvido em Node.js para execução via terminal (CLI). Permite ao usuário simular uma experiência de compra, adicionando, removendo e modificando produtos no carrinho, com cálculos automáticos de totais e quantidades de itens.

## Funcionalidades

- **Listar produtos disponíveis**: Veja todos os produtos disponíveis para compra.
- **Adicionar produtos ao carrinho**: Escolha produtos e quantidades para adicionar ao carrinho.
- **Remover produtos do carrinho**: Remova qualquer produto do carrinho.
- **Modificar quantidade de produtos no carrinho**: Altere a quantidade de um produto já inserido.
- **Visualizar carrinho**: Veja um resumo dos itens, total de produtos e valor total.
- **Finalizar compra**: Confirme e conclua sua compra, esvaziando o carrinho.

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 12 ou superior)

## Instalação

Clone o repositório e instale as dependências:

```bash
git clone [URL_DO_REPOSITORIO]
cd shopee-carrinho-cli
npm install
```

## Como usar

Execute o sistema via terminal com:

```bash
npm start
```
ou
```bash
node app.js
```

Siga as instruções exibidas no menu interativo para realizar as operações desejadas.

## Exemplo de uso

```
=== Shopee Carrinho CLI ===
1. Listar produtos
2. Adicionar produto ao carrinho
3. Remover produto do carrinho
4. Modificar quantidade de produto no carrinho
5. Ver carrinho
6. Finalizar compra
0. Sair
Escolha uma opção: 1

Produtos disponíveis:
1. Smartphone - R$ 1500.00
2. Fone de Ouvido - R$ 200.00
...
```

## Estrutura dos arquivos

- `app.js` — Arquivo principal, controla o fluxo do sistema e interação com o usuário.
- `products.js` — Módulo para listar e buscar produtos disponíveis.
- `cart.js` — Módulo para gerenciar o carrinho (adicionar, remover, modificar, calcular totais).
- `package.json` — Gerenciamento de dependências (usa `readline-sync` para entrada no terminal).

## Licença

MIT

---

Desenvolvido para fins de estudo e simulação de sistemas de compras no terminal.
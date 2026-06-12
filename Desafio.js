class Loja {

  constructor(produtos) {

    this.produtos =
      produtos;

  }

  produtosPromocao() {

    return this.produtos.filter(
      produto =>
        produto.promocao === true
    );

  }

}

const loja = new Loja([
  {
    nome: "Notebook",
    promocao: true
  },
  {
    nome: "Mouse",
    promocao: false
  },
  {
    nome: "Teclado",
    promocao: true
  }
]);

console.log(
  loja.produtosPromocao()
);
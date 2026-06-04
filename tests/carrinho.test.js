
const {
  adicionarItem,
  removerItem,
  calcularTotal,
  aplicarDesconto,
  buscarItem
} = require('../src/carrinho');

describe('Carrinho de Compras', () => {

  test('Adicionar item', () => {
    const carrinho = [];
    adicionarItem(carrinho, 'Mouse', 1, 50);
    expect(carrinho.length).toBe(1);
  });

  test('Atualizar quantidade', () => {
    const carrinho = [{ nome: 'Mouse', quantidade: 1, precoUnitario: 50 }];
    adicionarItem(carrinho, 'Mouse', 2, 50);
    expect(carrinho[0].quantidade).toBe(3);
  });

  test('Remover item', () => {
    const carrinho = [
      { nome: 'Mouse', quantidade: 1, precoUnitario: 50 },
      { nome: 'Teclado', quantidade: 1, precoUnitario: 100 }
    ];
    expect(removerItem(carrinho, 'Mouse').length).toBe(1);
  });

  test('Calcular total', () => {
    const carrinho = [
      { nome: 'Mouse', quantidade: 2, precoUnitario: 50 },
      { nome: 'Teclado', quantidade: 1, precoUnitario: 100 }
    ];
    expect(calcularTotal(carrinho)).toBe(200);
  });

  test('Aplicar desconto', () => {
    expect(aplicarDesconto(200, 10)).toBe(180);
  });

  test('Buscar item', () => {
    const carrinho = [{ nome: 'Mouse', quantidade: 1, precoUnitario: 50 }];
    expect(buscarItem(carrinho, 'Mouse')).toBeDefined();
  });
});

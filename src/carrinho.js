
function adicionarItem(carrinho, nome, quantidade, precoUnitario) {
  const itemExistente = carrinho.find(item => item.nome === nome);

  if (itemExistente) {
    itemExistente.quantidade += quantidade;
  } else {
    carrinho.push({ nome, quantidade, precoUnitario });
  }

  return carrinho;
}

function removerItem(carrinho, nome) {
  return carrinho.filter(item => item.nome !== nome);
}

function calcularTotal(carrinho) {
  return carrinho.reduce((total, item) =>
    total + item.quantidade * item.precoUnitario, 0);
}

function aplicarDesconto(total, percentual) {
  return total - (total * percentual / 100);
}

function buscarItem(carrinho, nome) {
  return carrinho.find(item => item.nome === nome);
}

module.exports = {
  adicionarItem,
  removerItem,
  calcularTotal,
  aplicarDesconto,
  buscarItem
};

import test from 'node:test';
import assert from 'node:assert/strict';
import { produtos, buscarProduto, formatarPreco } from '../src/data/produtos.js';

test('todos os produtos possuem IDs únicos', () => {
  assert.equal(new Set(produtos.map(produto => produto.id)).size, produtos.length);
});
test('localiza produto a partir de parâmetro de URL em texto', () => {
  assert.equal(buscarProduto('1').nome, 'Mouse sem fio');
});
test('retorna undefined para ID inexistente', () => {
  assert.equal(buscarProduto('999'), undefined);
});
test('rejeita parâmetros que não correspondem exatamente ao ID', () => {
  assert.equal(buscarProduto('1abc'), undefined);
});
test('formata preço em reais', () => {
  assert.equal(formatarPreco(6990).replace(/\s/g, ' '), 'R$ 69,90');
});

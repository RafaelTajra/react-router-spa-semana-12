export const produtos = [
  { id: 1, nome: 'Mouse sem fio', categoria: 'Periféricos', preco: 6990, descricao: 'Mouse compacto para trabalho e estudo, com conexão sem fio.', caracteristicas: ['Conexão USB', 'Design ambidestro', 'Sensor óptico'] },
  { id: 2, nome: 'Teclado compacto', categoria: 'Periféricos', preco: 12990, descricao: 'Teclado que economiza espaço na mesa sem abrir mão da praticidade.', caracteristicas: ['Formato compacto', 'Conexão USB', 'Teclas de baixo perfil'] },
  { id: 3, nome: 'Suporte para notebook', categoria: 'Acessórios', preco: 8990, descricao: 'Suporte ajustável para elevar a tela e organizar o espaço de trabalho.', caracteristicas: ['Altura ajustável', 'Base antiderrapante', 'Estrutura dobrável'] },
  { id: 4, nome: 'Mousepad', categoria: 'Acessórios', preco: 2990, descricao: 'Superfície confortável para movimentar o mouse com precisão.', caracteristicas: ['Base emborrachada', 'Bordas reforçadas', 'Superfície de tecido'] },
];

export function buscarProduto(id) {
  return produtos.find(produto => String(produto.id) === id);
}

export function formatarPreco(centavos) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(centavos / 100);
}

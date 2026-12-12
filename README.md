# React Router e SPA - Semana 12

Projeto desenvolvido como entregável da disciplina de Desenvolvimento de Interfaces Dinâmicas e Reativas.

## Objetivo

Praticar a navegação entre páginas em uma Single Page Application (SPA), utilizando rotas aninhadas, parâmetros de URL e links ativos. O projeto retoma a TechStore da Semana 10 como um catálogo fictício de acessórios de informática.

## Tecnologias utilizadas

- React e JSX
- Vite
- React Router DOM 6
- Tailwind CSS 3.4
- JavaScript ES6+

## Parte 1 - Configuração do React Router

A dependência `react-router-dom` está declarada no `package.json`. O `BrowserRouter` envolve o App no arquivo `main.jsx`. No App, `Routes` e `Route` definem as páginas e o layout compartilhado:

```jsx
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="produtos" element={<Listagem />} />
    <Route path="produtos/:id" element={<Detalhes />} />
    <Route path="*" element={<NaoEncontrado />} />
  </Route>
</Routes>
```

## Parte 2 - App multi-páginas

| Rota | Página | Função |
| --- | --- | --- |
| `/` | Home | Apresentação da loja |
| `/produtos` | Listagem | Catálogo de produtos |
| `/produtos/:id` | Detalhes | Dados do produto selecionado |
| `*` | NaoEncontrado | Tratamento de rotas inválidas |

O componente Layout contém a NavBar fixa, o rodapé e o `Outlet`, onde o React Router renderiza a página correspondente à rota filha. Assim, não é necessário repetir a estrutura em todas as páginas.

A NavBar utiliza `NavLink` com uma função que recebe `isActive` para selecionar classes do Tailwind. O link da Home utiliza `end`, evitando que fique ativo em todas as rotas. O link Produtos permanece ativo nas páginas de detalhes, que pertencem à mesma seção. Os demais links internos utilizam `Link`, evitando uma nova requisição de documento a cada navegação.

## Parte 3 - Rota dinâmica

Na página Detalhes, `useParams` captura o ID presente na URL:

```jsx
const { id } = useParams();
const produto = buscarProduto(id);
```

O ID é recebido como texto e comparado com os identificadores do catálogo. Ao acessar `/produtos/1`, por exemplo, são exibidos os dados do mouse sem fio e o ID capturado. IDs inexistentes apresentam uma mensagem de produto não encontrado.

## Parte 4 - Reflexão

### Qual a diferença entre o roteamento tradicional do HTML e o roteamento de uma SPA com React Router?

No roteamento tradicional, normalmente cada página corresponde a um documento HTML distinto. Ao clicar em um link para outra página, o navegador solicita e carrega um novo documento. Isso pode exigir a reconstrução da interface e a reinicialização dos scripts e estados da página anterior.

Em uma SPA, a aplicação carrega inicialmente um documento HTML e o código JavaScript. Com o React Router, links internos alteram a URL usando a API de histórico do navegador, sem solicitar um novo documento a cada navegação. O React seleciona os componentes correspondentes à rota e atualiza a interface, preservando o layout e o estado dos componentes que permanecem montados.

Isso pode tornar a navegação mais fluida e reduzir carregamentos completos. Porém, a aplicação precisa de JavaScript e de uma configuração adequada no servidor para que rotas acessadas diretamente ou recarregadas retornem o `index.html`. Uma SPA ainda pode fazer requisições de dados ou carregar módulos sob demanda. O roteamento tradicional continua sendo uma opção válida, dependendo das necessidades do projeto.

## Estrutura do projeto

```text
src/
├── App.jsx
├── main.jsx
├── index.css
├── components/
│   ├── Badge/
│   ├── Card/
│   ├── Layout/
│   └── NavBar/
├── data/
│   └── produtos.js
└── pages/
    ├── Home.jsx
    ├── Listagem.jsx
    ├── Detalhes.jsx
    └── NaoEncontrado.jsx
tests/
└── produtos.test.js
```

## Como executar

Com Node.js 22 e npm instalados:

```bash
npm install
npm run dev
```

Abra o endereço indicado pelo Vite (normalmente `http://localhost:5173`).

Para executar os testes das funções de catálogo:

```bash
npm test
```

Para gerar e visualizar o build de produção:

```bash
npm run build
npm run preview
```

### Roteiro de verificação manual

1. Abra a Home e clique em Explorar produtos.
2. Confira se o link Produtos fica ativo.
3. Clique em Ver detalhes e confira o ID e as informações do item.
4. Use os botões de voltar e avançar do navegador.
5. Acesse `/produtos/999` e verifique a mensagem de produto não encontrado.
6. Acesse `/pagina-inexistente` e verifique a página 404.
7. Recarregue uma rota de detalhes no servidor Vite e teste a navegação em uma tela pequena.

Para hospedagem com BrowserRouter, o servidor precisa encaminhar as rotas da SPA para `index.html`. Foram incluídas configurações para Netlify (`public/_redirects`) e Vercel (`vercel.json`). O catálogo é demonstrativo, sem integração com APIs ou vendas reais.

## Autor

Rafael Tajra

import { Link, useParams } from 'react-router-dom';
import Card from '../components/Card/Card.jsx';
import Badge from '../components/Badge/Badge.jsx';
import { buscarProduto, formatarPreco } from '../data/produtos.js';

export default function Detalhes() {
  const { id } = useParams();
  const produto = buscarProduto(id);

  return (
    <section className="space-y-6">
      <Link to="/produtos" className="text-sm font-semibold text-brand-700 hover:underline">← Voltar para produtos</Link>
      {!produto ? (
        <Card titulo="Produto não encontrado" descricao={`Não existe produto com o ID ${id}. Escolha um item do catálogo.`} />
      ) : (
        <>
          <div>
            <Badge>{produto.categoria}</Badge>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{produto.nome}</h1>
            <p className="mt-2 text-sm text-slate-500">ID capturado da URL: <span className="font-mono font-semibold">{id}</span></p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Card titulo="Sobre o produto" descricao={produto.descricao}>
              <p className="text-3xl font-bold text-brand-700">{formatarPreco(produto.preco)}</p>
            </Card>
            <Card titulo="Características">
              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
                {produto.caracteristicas.map(item => <li key={item}>{item}</li>)}
              </ul>
            </Card>
          </div>
        </>
      )}
    </section>
  );
}

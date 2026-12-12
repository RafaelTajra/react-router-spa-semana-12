import { Link } from 'react-router-dom';
import Card from '../components/Card/Card.jsx';
import Badge from '../components/Badge/Badge.jsx';
import { produtos, formatarPreco } from '../data/produtos.js';

export default function Listagem() {
  return (
    <section>
      <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Catálogo</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Produtos</h1>
      <p className="mt-2 text-slate-600">Selecione um dos {produtos.length} produtos para visualizar suas informações.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {produtos.map(produto => (
          <Card key={produto.id} titulo={produto.nome} descricao={produto.descricao}>
            <Badge>{produto.categoria}</Badge>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xl font-bold tabular-nums">{formatarPreco(produto.preco)}</p>
              <Link to={`/produtos/${produto.id}`} className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">Ver detalhes</Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

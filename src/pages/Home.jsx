import { Link } from 'react-router-dom';
import Card from '../components/Card/Card.jsx';

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-slate-900 p-7 text-white sm:p-12">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-300">React Router · Semana 12</p>
        <h1 className="mt-4 max-w-xl text-3xl font-bold tracking-tight sm:text-5xl">Seu próximo upgrade começa aqui.</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-slate-300">Explore o catálogo fictício da TechStore e navegue entre páginas sem recarregar o documento.</p>
        <Link to="/produtos" className="mt-6 inline-flex rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold hover:bg-brand-700">Explorar produtos →</Link>
      </section>
      <section aria-label="Recursos da aplicação" className="grid gap-4 sm:grid-cols-3">
        <Card titulo="Catálogo" descricao="Produtos organizados em uma página de listagem." />
        <Card titulo="Detalhes" descricao="Cada produto possui sua própria URL com identificador." />
        <Card titulo="Navegação SPA" descricao="Layout compartilhado e transições sem recarregar o documento." />
      </section>
    </div>
  );
}

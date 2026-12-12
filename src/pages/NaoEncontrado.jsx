import { Link } from 'react-router-dom';

export default function NaoEncontrado() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-8 text-center">
      <p className="text-sm font-bold text-brand-600">404</p>
      <h1 className="mt-2 text-2xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-slate-600">O endereço informado não corresponde a uma rota da aplicação.</p>
      <Link to="/" className="mt-5 inline-flex rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white">Voltar à Home</Link>
    </section>
  );
}

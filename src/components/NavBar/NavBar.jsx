import { Link, NavLink } from 'react-router-dom';

function classeLink({ isActive }) {
  return `rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'}`;
}

export default function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-5">
        <Link to="/" className="shrink-0 font-bold tracking-tight">Tech<span className="text-brand-600">Store</span></Link>
        <nav aria-label="Navegação principal" className="flex items-center gap-1">
          <NavLink to="/" end className={classeLink}>Home</NavLink>
          <NavLink to="/produtos" className={classeLink}>Produtos</NavLink>
        </nav>
      </div>
    </header>
  );
}

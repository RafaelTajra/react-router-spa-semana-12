import { Outlet } from 'react-router-dom';
import NavBar from '../NavBar/NavBar.jsx';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 pt-16 text-slate-900">
      <NavBar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:py-14">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-5 text-center text-sm text-slate-500">
        Desenvolvimento de Interfaces Dinâmicas e Reativas — Rafael Tajra
      </footer>
    </div>
  );
}

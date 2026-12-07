import { Link, NavLink, Outlet } from 'react-router';
import { Instagram, Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const categories = ['Vestidos', 'Blusas', 'Calças', 'Conjuntos'];
export default function Layout() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return <div className="min-h-screen flex flex-col">
    <div className="bg-cinnamon text-white text-center text-[10px] md:text-xs tracking-[.16em] py-2.5 uppercase">Cora Canela • vestir com essência</div>
    <header className="border-b border-stone-200 bg-cream sticky top-0 z-50">
      <div className="site-container h-[78px] flex items-center justify-between gap-4">
        <button className="md:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X size={23}/> : <Menu size={23}/>}</button>
        <nav className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[.13em]">
          <NavLink to="/colecao" className={({isActive}) => isActive ? 'text-cinnamon' : 'hover:text-cinnamon'}>Coleção</NavLink>
          <NavLink to="/colecao/Vestidos" className="hover:text-cinnamon">Vestidos</NavLink>
          <NavLink to="/colecao/Blusas" className="hover:text-cinnamon">Blusas</NavLink>
        </nav>
        <Link to="/" aria-label="Cora Canela, início" className="brand-logo text-[25px] md:text-[32px] tracking-[.045em] whitespace-nowrap">cora <span className="italic text-cinnamon">canela</span></Link>
        <div className="flex items-center gap-5">
          <Link to="/carrinho" className="relative" aria-label={`Carrinho com ${count} itens`}><ShoppingBag size={22} strokeWidth={1.5}/>{count > 0 && <span className="absolute -top-2 -right-2 bg-cinnamon text-white w-[17px] h-[17px] rounded-full text-[10px] grid place-items-center">{count}</span>}</Link>
        </div>
      </div>
      {open && <nav className="md:hidden border-t border-stone-200 px-6 pb-5 flex flex-col gap-4 text-sm uppercase tracking-widest"><Link to="/colecao" onClick={() => setOpen(false)}>Toda a coleção</Link>{categories.map(c => <Link key={c} to={`/colecao/${c}`} onClick={() => setOpen(false)}>{c}</Link>)}</nav>}
    </header>
    <main className="flex-1"><Outlet/></main>
    <footer className="bg-[#24201d] text-[#f6f1e9] mt-20">
      <div className="site-container py-14 grid gap-12 md:grid-cols-3">
        <div><p className="brand-logo text-3xl">cora <i>canela</i></p><p className="text-sm text-stone-400 mt-5 max-w-xs leading-7">Moda que revela sua essência, com delicadeza, personalidade e liberdade.</p></div>
        <div><p className="uppercase tracking-widest text-xs mb-5">Explore</p><div className="flex flex-col gap-3 text-sm text-stone-400"><Link to="/colecao">Coleção completa</Link>{categories.map(c => <Link key={c} to={`/colecao/${c}`}>{c}</Link>)}</div></div>
        <div><p className="uppercase tracking-widest text-xs mb-5">Acompanhe</p><p className="text-sm text-stone-400 mb-5">Acompanhe nossas novidades e inspirações.</p><Instagram size={20}/></div>
      </div><div className="site-container border-t border-white/15 py-5 text-xs text-stone-400 flex justify-between gap-2 flex-wrap"><span>© {new Date().getFullYear()} Cora Canela</span><span>Projeto demonstrativo • Sem vendas reais</span></div>
    </footer>
  </div>;
}

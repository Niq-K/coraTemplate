import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
const categories = ['Vestidos','Blusas','Calças','Conjuntos'];
export default function Collection() {
 const { category } = useParams();
 const [sort, setSort] = useState('relevance');
 const filtered = useMemo(() => {
  const list = products.filter(p => !category || p.category === category);
  return sort === 'asc' ? [...list].sort((a,b)=>a.price-b.price) : sort === 'desc' ? [...list].sort((a,b)=>b.price-a.price) : list;
 }, [category, sort]);
 return <div className="site-container pt-12 pb-10"><p className="eyebrow"><Link to="/">Início</Link> / Coleção {category ? `/ ${category}` : ''}</p><div className="mt-5 mb-12"><h1 className="section-title">{category || 'Coleção completa'}</h1><p className="text-muted mt-3">Peças para expressar sua essência em cada momento.</p></div><div className="flex flex-wrap items-center justify-between gap-5 border-y border-stone-200 py-5 mb-8"><div className="flex flex-wrap gap-x-6 gap-y-3 text-xs uppercase tracking-wider"><Link to="/colecao" className={!category?'text-cinnamon font-bold':''}>Todos</Link>{categories.map(c=><Link to={`/colecao/${c}`} className={c===category?'text-cinnamon font-bold':''} key={c}>{c}</Link>)}</div><label className="text-xs flex items-center gap-3">Ordenar: <select className="bg-transparent border-b border-stone-300 px-1 py-2 outline-none" value={sort} onChange={e=>setSort(e.target.value)}><option value="relevance">Relevância</option><option value="asc">Menor preço</option><option value="desc">Maior preço</option></select></label></div><p className="text-xs text-muted mb-6">{filtered.length} produtos</p><div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-7">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>{filtered.length===0 && <p className="py-20 text-center">Nenhum produto encontrado. <Link to="/colecao" className="underline">Ver todos os produtos</Link></p>}</div>;
}

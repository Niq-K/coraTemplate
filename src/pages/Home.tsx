import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
const cats = [
 { name:'Vestidos',image:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&q=85' },
 { name:'Blusas',image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85' },
 { name:'Calças',image:'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=85' },
 { name:'Conjuntos',image:'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900&q=85' }
];
export default function Home() {
 return <>
  <section className="relative min-h-[530px] md:min-h-[690px] flex items-end md:items-center bg-[#9d8775] overflow-hidden">
   <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=2000&q=90" alt="Editorial de moda da coleção Essência" className="absolute inset-0 w-full h-full object-cover object-center"/>
   <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"/>
   <div className="site-container relative text-white py-20 w-full"><p className="uppercase tracking-[.3em] text-xs mb-5">Nova coleção • 2026</p><h1 className="font-editorial text-6xl md:text-[105px] max-w-2xl leading-[.95]">A beleza de ser você.</h1><p className="mt-7 text-sm md:text-base max-w-sm leading-7">Peças com movimento, textura e personalidade para todos os seus momentos.</p><Link className="mt-8 inline-flex items-center gap-4 border border-white px-7 py-4 uppercase tracking-widest text-xs hover:bg-white hover:text-dark transition" to="/colecao">Explore a coleção <ArrowRight size={17}/></Link></div>
  </section>
  <section className="site-container py-20"><div className="mb-9 flex items-end justify-between gap-6"><div><p className="eyebrow">Descubra seu estilo</p><h2 className="section-title">Explore a coleção</h2></div><Link to="/colecao" className="underline underline-offset-4 text-xs uppercase tracking-widest">Ver tudo</Link></div><div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">{cats.map(c => <Link key={c.name} to={`/colecao/${c.name}`} className="relative group overflow-hidden aspect-[3/4]"><img loading="lazy" src={c.image} alt={`Categoria ${c.name}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/><div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"/><span className="absolute bottom-6 left-5 text-white font-editorial text-2xl md:text-3xl">{c.name}</span></Link>)}</div></section>
  <section className="bg-sand/40 py-20"><div className="site-container"><div className="mb-10 text-center"><p className="eyebrow">Escolhas especiais</p><h2 className="section-title">Nossos destaques</h2></div><div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">{products.filter(p=>p.featured).map(p=><ProductCard key={p.id} product={p}/>)}</div></div></section>
  <section className="site-container py-24 text-center max-w-3xl"><p className="eyebrow">Cora Canela</p><h2 className="font-editorial text-4xl md:text-6xl leading-tight">A moda é uma forma de contar a sua história.</h2><p className="mt-6 text-muted leading-8">Mais que vestir, acreditamos na liberdade de expressar quem você é. Cada detalhe tem sua própria essência.</p></section>
 </>;
}

import { Link } from 'react-router';
import { brl, type Product } from '../data/products';
export default function ProductCard({ product }: { product: Product }) {
  return <Link to={`/produto/${product.id}`} className="group block">
    <div className="aspect-[3/4] bg-[#e8e0d5] overflow-hidden relative">
      <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute bottom-3 left-3 bg-cream/95 px-3 py-2 text-[10px] uppercase tracking-widest">Conheça a peça</span>
    </div>
    <div className="pt-4 space-y-1"><p className="uppercase tracking-[.16em] text-[10px] text-cinnamon">{product.category}</p><h3 className="text-sm md:text-base">{product.name}</h3><p className="text-sm font-semibold">{brl(product.price)}</p></div>
  </Link>;
}

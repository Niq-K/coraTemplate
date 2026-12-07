import { Route, Routes } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
export default function App() {
 return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="colecao" element={<Collection/>}/><Route path="colecao/:category" element={<Collection/>}/><Route path="produto/:id" element={<Product/>}/><Route path="carrinho" element={<Cart/>}/><Route path="compra" element={<Checkout/>}/><Route path="*" element={<div className="site-container py-24 text-center">Página não encontrada.</div>}/></Route></Routes>;
}

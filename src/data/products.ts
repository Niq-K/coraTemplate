export type Product = {
  id: number;
  name: string;
  category: 'Vestidos' | 'Blusas' | 'Calças' | 'Conjuntos';
  price: number;
  image: string;
  secondImage: string;
  sizes: string[];
  description: string;
  featured?: boolean;
};

// Fotos de demonstração hospedadas externamente. Substitua por fotos próprias antes da publicação.
export const products: Product[] = [
  { id: 1, name: 'Vestido Aurora em Linho', category: 'Vestidos', price: 329.9, image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1000&q=85', secondImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1000&q=85', sizes: ['P','M','G'], description: 'Vestido leve com caimento fluido, pensado para acompanhar os dias com elegância natural.', featured: true },
  { id: 2, name: 'Blusa Brisa Natural', category: 'Blusas', price: 189.9, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=85', secondImage: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1000&q=85', sizes: ['P','M','G','GG'], description: 'Uma peça versátil, com toque suave e acabamento delicado.', featured: true },
  { id: 3, name: 'Calça Terra Reta', category: 'Calças', price: 279.9, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1000&q=85', secondImage: 'https://images.unsplash.com/photo-1551803091-e20673f15770?w=1000&q=85', sizes: ['36','38','40','42','44'], description: 'Modelagem reta e confortável para composições contemporâneas.', featured: true },
  { id: 4, name: 'Conjunto Horizonte', category: 'Conjuntos', price: 449.9, image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1000&q=85', secondImage: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=1000&q=85', sizes: ['P','M','G'], description: 'Duas peças coordenadas com personalidade e frescor.', featured: true },
  { id: 5, name: 'Vestido Canela Midi', category: 'Vestidos', price: 369.9, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1000&q=85', secondImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1000&q=85', sizes: ['P','M','G'], description: 'Silhueta delicada para ocasiões especiais e momentos cotidianos.' },
  { id: 6, name: 'Blusa Essência', category: 'Blusas', price: 159.9, image: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=1000&q=85', secondImage: 'https://images.unsplash.com/photo-1564257577-7cadc24c5e10?w=1000&q=85', sizes: ['P','M','G','GG'], description: 'Básico refinado para combinar com tudo.' },
  { id: 7, name: 'Calça Areia', category: 'Calças', price: 299.9, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1000&q=85', secondImage: 'https://images.unsplash.com/photo-1511196044526-5cb3bcb7071b?w=1000&q=85', sizes: ['36','38','40','42','44'], description: 'Textura suave, versatilidade e linhas minimalistas.' },
  { id: 8, name: 'Conjunto Pôr do Sol', category: 'Conjuntos', price: 489.9, image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&q=85', secondImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1000&q=85', sizes: ['P','M','G'], description: 'Uma composição contemporânea com ar editorial.' }
];
export const brl = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

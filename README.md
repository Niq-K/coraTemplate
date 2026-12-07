# Cora Canela — e-commerce demonstrativo

Front-end estático de uma marca fictícia de roupas, inspirado em linguagem editorial de moda (sem copiar design, imagens ou elementos de outra marca).

## Executar

Requisitos: Node.js atualizado e npm.

```bash
npm install
npm run dev
```

Abra o endereço indicado pelo Vite (geralmente `http://localhost:5173`).

## Telas

- `/` — Página inicial
- `/colecao` e `/colecao/Vestidos` — Catálogo e categorias
- `/produto/1` — Página do produto
- `/carrinho` — Carrinho persistido em localStorage
- `/compra` — Checkout demonstrativo sem envio de dados ou cobrança

## Onde editar

- `src/data/products.ts`: catálogo, nomes, preços e fotografias.
- `src/pages/Home.tsx`: hero, categorias e destaques.
- `src/pages/Collection.tsx`: listagem e ordenação.
- `src/pages/Product.tsx`: detalhes e tamanhos.
- `src/pages/Cart.tsx`: carrinho.
- `src/pages/Checkout.tsx`: checkout simulado.
- `src/components/Layout.tsx`: cabeçalho e rodapé.
- `src/styles.css`: tipografia, cores e estilos comuns.

## Limitações

- Somente front-end: não há backend, estoque, autenticação, cálculo real de frete ou pagamentos.
- Os itens do carrinho são armazenados neste navegador em `localStorage`.
- Imagens demonstrativas dependem de links externos (Unsplash) e podem não corresponder precisamente ao produto. Substitua por fotos da marca com autorização de uso antes de publicar.
- Em hospedagem estática, configure fallback para `index.html` para abrir rotas diretamente.

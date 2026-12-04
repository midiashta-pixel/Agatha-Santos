# Ágatha Santos — Loja de artigos religiosos e vestuário

Site estático (HTML, CSS e JavaScript puros, sem dependências). Abra `index.html` no navegador.

- Catálogo com 21 produtos de exemplo em 8 categorias (terços, imagens, crucifixos, livros, devoção, camisetas, moletons, bonés e véus)
- Busca sem acentos, filtros por categoria/grupo, ordenação, favoritos
- Escolha de tamanho com estoque esgotado por tamanho
- Carrinho lateral com quantidade, cupom (`FE10`), embalagem para presente e barra de frete grátis (acima de R$ 199)
- Checkout com validação, máscara de CEP, Pix (−5%), cartão em até 6× e boleto
- Carrinho e favoritos guardados no navegador (localStorage)

É uma demonstração: não há pagamento real nem envio de e-mails. Para colocar em produção, conecte um gateway de pagamento (ex.: Mercado Pago, PagSeguro, Stripe) e um back-end de pedidos.

Produtos, preços e catálogo ficam em `app.js` (constante `P`).

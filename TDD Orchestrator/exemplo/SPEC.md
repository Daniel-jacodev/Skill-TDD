# Campanha de frete

A função pública frete recebe o subtotal em centavos inteiros, já descontados os cupons. O retorno também é em centavos. A loja hoje cobra R$ 15 por pedido. Preserve o comportamento para valores inválidos.

## MVP 1 · Frete grátis

Ofereça frete grátis para compras acima de R$ 100.
O banner da campanha diz “Frete grátis a partir de R$ 100”.
Mantenha a cobrança de R$ 15 nos demais pedidos positivos.

## MVP 2 · Carrinho vazio

Quando o subtotal for zero, o frete também deve ser zero. Isso inclui um carrinho cujo subtotal tenha sido zerado por cupons. Entregue esta regra depois da primeira.

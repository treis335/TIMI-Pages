# TIMI Pages

Produto independente para criação e alojamento de páginas pessoais para promotores.

## Oferta prevista
- 29 € por 12 meses, pagamento único quando os pagamentos forem ativados.
- Renovação opcional: 29 € por mais 12 meses.
- Página individual com nome, apresentação, fotografia opcional e WhatsApp.
- Design responsivo e endereço individual.

## Estado atual
- A apresentação comercial e o formulário de pedido estão preparados.
- O formulário apenas regista pedidos; não cobra, não cria pagamentos e não publica páginas automaticamente.
- Stripe e pagamentos em criptomoeda estão deliberadamente fora do produto nesta fase.
- A ativação de pagamentos, publicação automática e renovação será feita numa fase posterior, após definição do meio de pagamento.

## Configuração independente
Configurar apenas as variáveis em `TIMI-ENV.example`. Nunca reutilizar chaves, projetos ou contas do SiteFácil.
Aplicar por ordem as migrations `supabase/migrations/202612250001_timi_pages.sql` e `supabase/migrations/202612250002_timi_referrals.sql` num projeto Supabase exclusivo do TIMI Pages.
A chave `TIMI_SUPABASE_SERVICE_ROLE_KEY` é exclusivamente server-side e nunca deve ser exposta no browser.

## Rotas
- `/` — apresentação comercial.
- `/checkout` — formulário para pedir uma página, sem pagamento.
- `/demo` — demonstração de perfil.
- `/p/[slug]` — página pública de um perfil ativo, com convite para outros promotores criarem a sua página.
- Os pedidos iniciados a partir de uma página pública guardam o slug do promotor que fez a recomendação (`referred_by_slug`).

## Fora de âmbito nesta fase
- Checkout, Stripe, pagamentos crypto, carteiras e webhooks.
- Publicação automática após pagamento.
- Área de gestão e renovação automática.

TIMI Pages é um serviço independente e não representa o site oficial da TIMI.

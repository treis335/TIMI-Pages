# TIMI Pages

Produto independente para criação e alojamento de páginas pessoais para promotores.

## Oferta prevista
- 100 € por 12 meses na compra direta.
- 50 € por 12 meses através de um link de recomendação direta válido.
- O representante que recomenda acumula 20 € em saldo por cada compra direta validada.
- O saldo é contabilizado em euros; não há níveis, comissões em cadeia ou pagamentos automáticos nesta fase.
- Página individual com nome, apresentação, fotografia opcional e WhatsApp.
- Design responsivo e endereço individual.

## Estado atual
- A apresentação comercial e o formulário de pedido estão preparados.
- O formulário apenas regista pedidos; não cobra, não cria pagamentos e não publica páginas automaticamente.
- Stripe e pagamentos em criptomoeda estão deliberadamente fora do produto nesta fase.
- A ativação de pagamentos, publicação automática e renovação será feita numa fase posterior, após definição do meio de pagamento.

## Configuração independente
Configurar apenas as variáveis em `TIMI-ENV.example`. Nunca reutilizar chaves, projetos ou contas do SiteFácil.
Aplicar por ordem as migrations `supabase/migrations/202612250001_timi_pages.sql`, `supabase/migrations/202612250002_timi_referrals.sql` e `supabase/migrations/202612250003_timi_direct_referral_rewards.sql` num projeto Supabase exclusivo do TIMI Pages.
A chave `TIMI_SUPABASE_SERVICE_ROLE_KEY` é exclusivamente server-side e nunca deve ser exposta no browser.

## Rotas
- `/` — apresentação comercial.
- `/checkout` — formulário para pedir uma página, sem pagamento.
- `/demo` — demonstração de perfil.
- `/p/[slug]` — página pública de um perfil ativo, com convite para outros promotores criarem a sua página.
- Os pedidos iniciados a partir de uma página pública guardam o slug do promotor que fez a recomendação (`referred_by_slug`).
- A migration `202612250003_timi_direct_referral_rewards.sql` cria um registo privado de recompensas em euros, apenas para referências diretas. A recompensa de 20 € é criada após confirmação explícita do pagamento de uma encomenda referenciada de 50 €, fica pendente durante 14 dias e não permite comissões em cadeia.
- O registo de recompensas é privado e não existe ainda painel de saldo nem mecanismo de levantamento.

## Fora de âmbito nesta fase
- Checkout, Stripe, pagamentos crypto, carteiras com levantamento e webhooks.
- Publicação automática após pagamento.
- Área de gestão e renovação automática.

TIMI Pages é um serviço independente e não representa o site oficial da TIMI.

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
Aplicar por ordem as migrations `supabase/migrations/202612250001_timi_pages.sql`, `supabase/migrations/202612250002_timi_referrals.sql` e `supabase/migrations/202612250003_timi_direct_referral_rewards.sql` e `supabase/migrations/202612250004_timi_reward_lifecycle.sql` e `supabase/migrations/202612250005_timi_order_rate_limit.sql` e `supabase/migrations/202612250006_timi_public_profile_view.sql` e `supabase/migrations/202612250007_timi_public_view_invoker.sql` e `supabase/migrations/202612250008_timi_cancelled_order_guard.sql` num projeto Supabase exclusivo do TIMI Pages.
A chave `TIMI_SUPABASE_SERVICE_ROLE_KEY` é exclusivamente server-side e nunca deve ser exposta no browser.

## Rotas
- `/` — apresentação comercial.
- `/checkout` — formulário para pedir uma página, sem pagamento.
- `/demo` — demonstração de perfil.
- `/p/[slug]` — página pública de um perfil ativo, com convite para outros promotores criarem a sua página.
- `/privacidade` e `/termos` — informação preliminar, a completar com a identificação legal, contactos, fornecedores e condições finais antes do lançamento.
- `/api/referrals/validate` — valida no servidor os links de recomendação antes de apresentar o preço reduzido.
- `/robots.txt` e `/sitemap.xml` — regras de indexação e páginas públicas.
- Os pedidos iniciados a partir de uma página pública guardam o slug e o ID do pedido do promotor que fez a recomendação (`referred_by_slug` e `referred_by_order_id`). O preço apresentado fica em `quoted_amount_cents`; nunca é tratado como pagamento recebido.
- A migration `202612250003_timi_direct_referral_rewards.sql` cria um registo privado de recompensas em euros, apenas para referências diretas. A recompensa de 20 € é criada após confirmação explícita do pagamento de uma encomenda referenciada de 50 €, fica pendente durante 14 dias e não permite comissões em cadeia.
- O registo de recompensas é privado e não existe ainda painel de saldo nem mecanismo de levantamento.

## Fora de âmbito nesta fase
- Checkout, Stripe, pagamentos crypto, carteiras com levantamento e webhooks.
- Publicação automática após pagamento.
- Área de gestão e renovação automática.

TIMI Pages é um serviço independente e não representa o site oficial da TIMI.


## Validação
- `npm run typecheck` — validação TypeScript.
- `npm run build` — build de produção.
- GitHub Actions executa estas verificações em cada push para `main` e em pull requests.
- Aplicar as oito migrations por ordem num projeto Supabase exclusivo do TIMI Pages.
- Os perfis públicos são servidos por uma view `security_invoker` e permissões ao nível das colunas; os identificadores internos das encomendas não ficam acessíveis a utilizadores anónimos. A API de pedidos exige origem same-origin, JSON, campos validados, timeouts e limite de cinco submissões por 15 minutos por origem de rede, com fingerprint HMAC sem guardar o IP bruto.
- O preço apresentado no pedido é guardado como `quoted_amount_cents`; `purchase_amount_cents` deve ser preenchido apenas quando um pagamento real for confirmado.

## Bloqueios antes de abrir ao público
- Criar e configurar um projeto Supabase exclusivo do TIMI Pages; não utilizar o projeto do SiteFácil.
- Configurar as variáveis do ficheiro `TIMI-ENV.example` no ambiente de produção, incluindo um `TIMI_RATE_LIMIT_SECRET` aleatório com pelo menos 32 caracteres.
- Completar e validar juridicamente as páginas de privacidade e condições com os dados reais do prestador.
- Definir e testar o processo de confirmação de pagamentos, cancelamentos/reembolsos e tarefa agendada para libertar recompensas após 14 dias.
- Testar pedidos, perfis, links de recomendação e fluxos mobile num ambiente de staging.
- Só depois ativar domínio, pagamentos e publicação pública.

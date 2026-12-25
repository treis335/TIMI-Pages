# TIMI Pages

Produto independente para criação e alojamento de páginas pessoais para promotores.

## Oferta
- 29 € pagamento único por 12 meses.
- Renovação opcional: 29 € por mais 12 meses.
- Página individual com nome, apresentação, fotografia opcional e WhatsApp.
- Publicação automática após confirmação do pagamento.

## Configuração independente
Configurar as variáveis de ambiente em `TIMI-ENV.example`. Nunca reutilizar chaves, projetos ou contas do SiteFácil.
Aplicar `supabase/migrations/202612250001_timi_pages.sql` no projeto Supabase exclusivo do TIMI Pages.
Criar no Stripe exclusivo do TIMI Pages um webhook para `/api/webhooks/stripe` com o evento `checkout.session.completed`.

## Rotas
- `/` — apresentação comercial.
- `/checkout` — dados do promotor e pagamento.
- `/sucesso` — confirmação da encomenda.
- `/p/[slug]` — página pública do promotor.

O checkout e a publicação automática ficam ativos após configurar as credenciais independentes.
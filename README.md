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
- A apresentação comercial, o formulário de pedidos e o perfil público estão preparados.
- A área privada em `/admin` permite consultar pedidos e ativar manualmente páginas durante 12 meses em modo gratuito de teste.
- A caixa de entrada em `/dashboard` recebe pedidos de informação enviados através das páginas replicadas; os dados ficam privados, o representante pode atualizar o estado, preparar respostas manuais por WhatsApp/email e apagar contactos.
- A captura de contactos permanece desligada por defeito. Só ativar `TIMI_LEADS_ENABLED=true` depois de completar a política de privacidade, identificar o responsável pelo tratamento e validar os textos de consentimento.
- A área do representante em `/dashboard` usa autenticação Google OAuth; a propriedade da página só é associada depois de o Google confirmar o email e este corresponder exatamente ao email do pedido.
- O acesso é feito por um único botão «Continuar com Google» em `/entrar`; a mesma sessão serve o painel do representante e, para o email administrativo autorizado, o painel `/admin`. Não são enviados emails pela aplicação.
- O representante pode editar os dados da sua página, copiar o link pessoal e consultar recomendações diretas e saldo. O saldo permanece apenas informativo/teste enquanto não existirem pagamentos reais.
- A ativação de teste define `activation_mode=complimentary`; não preenche dados de pagamento, não cria recompensas e não representa uma venda.
- Stripe, pagamentos em criptomoeda, checkout real e levantamentos estão deliberadamente fora do produto nesta fase.
- A publicação de páginas de teste é manual; não existe cobrança nem renovação automática.

## Configuração independente
Configurar apenas as variáveis em `TIMI-ENV.example`. Nunca reutilizar chaves, projetos ou contas do SiteFácil.
As migrations `202612250001` a `202612260010` estão aplicadas no projeto Supabase exclusivo do TIMI Pages. Para um ambiente novo, aplicar todas as migrations pela ordem do diretório `supabase/migrations/`.
A chave `TIMI_SUPABASE_SERVICE_ROLE_KEY` é exclusivamente server-side e nunca deve ser exposta no browser.
Definir `TIMI_ADMIN_EMAIL` com o endereço Google autorizado para administração (nesta fase: `cryptodinamic@gmail.com`). Definir `TIMI_ADMIN_SECRET` com um segredo aleatório de pelo menos 32 caracteres; este segredo assina o cookie administrativo HttpOnly e não é uma palavra-passe de utilizador.

Em Supabase Auth > Providers, ativar Google e configurar o OAuth Client ID e Client Secret criados na Google Cloud Console. Em Supabase Auth > URL Configuration, definir o Site URL e adicionar os Redirect URLs de cada ambiente, incluindo `https://<projeto>.supabase.co/auth/v1/callback` no Google Cloud e `https://<dominio-da-app>/auth/callback` na allowlist do Supabase. O fluxo usa OAuth com PKCE. Não é necessário configurar SMTP, Magic Links ou templates de email para iniciar sessão.

## Rotas
- `/` — apresentação comercial.
- `/checkout` — formulário para pedir uma página, sem pagamento.
- `/demo` — demonstração de perfil.
- `/p/[slug]` — website público de um perfil ativo, com seis temas visuais (Signature, Editorial, Minimal, Studio, Horizon e Atelier), três composições de layout e conteúdo pessoal editável (headline, apresentação, secção sobre e chamada para contacto).
- `/admin` — painel privado para gerir pedidos e ativar páginas de teste.
- `/entrar` — entrada direta com Google OAuth.
- `/dashboard` — área privada do representante.
- `/api/referrals/validate` — valida links de recomendação ativos.
- `/api/leads` — recebe pedidos de informação das páginas pessoais, com rate limit e consentimento explícito.
- `/api/account/leads` — lista, atualiza e apaga contactos do representante autenticado.
- As respostas por WhatsApp e email são preparadas localmente; não há envio automático nem campanhas.
- Os pedidos iniciados a partir de uma página pública guardam o slug e o ID do pedido do promotor que fez a recomendação.
- O preço apresentado fica em `quoted_amount_cents`; nunca é tratado como pagamento recebido.
- As comissões são calculadas apenas após confirmação real de pagamento: nível 1 = 40% e nível 2 = 10% do valor efetivamente pago, com retenção de 14 dias. Não existe comissão por registo, adesão ou recrutamento. As ativações gratuitas não geram comissões. Pagamentos e levantamentos ainda não estão ativos.

## Bloqueios antes de lançamento comercial
- Configurar as variáveis Supabase exclusivas do TIMI Pages, `TIMI_ADMIN_EMAIL` e `TIMI_ADMIN_SECRET` no ambiente de alojamento e ativar o provider Google no Supabase.
- Completar e validar juridicamente as páginas de privacidade e condições com a identificação real do prestador.
- Antes de ativar pagamentos, definir e testar pagamentos, reembolsos, renovações e tarefa agendada para libertar comissões após 14 dias.
- Testar pedidos, perfis, links de recomendação e fluxos mobile.
- Não ativar domínio comercial, checkout ou pagamentos antes da validação legal e técnica.

TIMI Pages é um serviço independente e não representa o site oficial da TIMI.

## Validação
- `npm run typecheck` — validação TypeScript.
- `npm run build` — build de produção.
- GitHub Actions executa estas verificações em cada push para `main` e em pull requests.

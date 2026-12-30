# TIMI Pages

Plataforma independente para criar, personalizar e alojar landing pages. Não é um sistema de gestão da atividade TIMI.

## Produto

Existem apenas dois modelos:
1. Landing page institucional da TIMI Pages.
2. Landing page pessoal para representantes TIMI.

Cada conta gere a sua própria página. A plataforma não exige pedidos, encomendas, aprovação ou associação manual para criar conta, entrar ou começar a editar.

## O que a plataforma faz

- Registo e login com número de telemóvel e palavra-passe.
- Uma landing page por conta.
- Edição de nome, apresentação, fotografia, localidade e contactos.
- Publicação num endereço público `/p/[slug]`.
- Painel simples para gerir a página e copiar/abrir o link.
- Caixa de entrada básica para pedidos de contacto, quando o formulário público estiver legalmente configurado e ativado.
- Área administrativa separada, protegida por segredo de servidor e sessão HttpOnly.

## O que a plataforma não faz

- Não verifica números de telemóvel nem identidade.
- Não valida a condição de representante, atividade, elegibilidade, contactos ou vendas TIMI.
- Não associa manualmente contas a representantes.
- Não gere equipas, oportunidades, recomendações, comissões, saldos ou encomendas.
- Não processa pagamentos, renovações ou levantamentos.
- Não envia emails, SMS ou códigos de autenticação.

O número de telemóvel é apenas o identificador de login. A autenticação usa um identificador interno derivado do número e o Supabase Auth; não é necessário ativar o fornecedor Phone nem configurar SMS.

## Stack

- Next.js 15
- React 19
- Supabase Auth, Postgres e Storage
- Vercel

A infraestrutura TIMI Pages é independente de outros projetos. Nunca reutilizar chaves, projetos ou contas do SiteFácil.

## Variáveis de ambiente

Usar `TIMI-ENV.example` como referência:

- `TIMI_SUPABASE_URL`
- `TIMI_SUPABASE_ANON_KEY`
- `TIMI_SUPABASE_SERVICE_ROLE_KEY` — apenas server-side; nunca expor no browser.
- `TIMI_ADMIN_SECRET` — segredo aleatório com pelo menos 32 caracteres.
- `TIMI_RATE_LIMIT_SECRET` — opcional; se não estiver definido, o servidor usa a chave service-role como chave HMAC.
- `TIMI_LEADS_ENABLED=false` — manter desativado até completar e validar a política de privacidade e a identificação do responsável pelo tratamento.
- `NEXT_PUBLIC_SITE_URL` — URL pública da aplicação.

Não é necessário ativar Supabase Auth Phone, SMS, SMTP ou Google OAuth.

## Rotas principais

- `/` — landing page institucional TIMI Pages.
- `/demo` — apresentação dos dois modelos.
- `/preview` — personalização de demonstração sem guardar dados.
- `/entrar` — registo e login.
- `/dashboard` — edição e publicação da página pessoal.
- `/p/[slug]` — página pública.
- `/admin` — acesso administrativo.

Rotas antigas de encomendas, oportunidades, equipas, anúncios, representantes e referências foram desativadas ou redirecionadas.

## Base de dados

O projeto Supabase exclusivo é `rydrypucfwmahpbusvyz`. As tabelas operacionais antigas de encomendas e comissões permanecem sem acesso direto por utilizadores públicos; não fazem parte do fluxo atual. As páginas pessoais pertencem ao utilizador autenticado através de `owner_user_id`, com uma restrição de uma página por conta.

As tabelas expostas têm RLS. A vista pública `timi_public_profiles` usa `security_invoker` e expõe apenas os campos necessários à apresentação da página. Contactos, encomendas, saldos e dados de propriedade não são expostos ao público.

## Desenvolvimento e validação

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Antes do lançamento comercial:
- Completar e validar juridicamente as páginas de privacidade e condições.
- Confirmar a identificação legal e os contactos do prestador.
- Testar registo, login, sessão, edição, upload de fotografia e publicação com uma conta de teste.
- Só depois avaliar a ativação do formulário de contacto.

# TIMI Pages

Ferramenta independente para criar e alojar uma página pessoal simples. Não é um sistema de gestão da atividade TIMI.

## Produto

Existe apenas um modelo universal de página pessoal. Todas as páginas têm a mesma estrutura; cada utilizador altera apenas os seus próprios dados.

Fluxo:
1. Criar conta.
2. Preencher os dados.
3. Guardar e partilhar a página.

## Campos da página

- Nome.
- Frase de apresentação.
- Texto sobre si.
- WhatsApp opcional.
- Fotografia opcional.

Cada conta tem uma única página pública em `/p/[slug]`. O formulário de contacto está desligado por defeito.

## Autenticação

- Número de telemóvel e palavra-passe.
- Sem SMS, OTP, Google OAuth ou envio de emails.
- O número não é verificado e funciona apenas como identificador de acesso.
- A recuperação de palavra-passe é manual.

O número é convertido num identificador interno determinístico usado pelo Supabase Auth. Não é necessário ativar o fornecedor Phone nem configurar SMS.

## O que a plataforma não faz

- Não verifica identidade, número de telemóvel ou condição de representante TIMI.
- Não valida atividade, elegibilidade, contactos, vendas ou dados publicados.
- Não gere equipas, oportunidades, recomendações, comissões, saldos ou encomendas.
- Não processa pagamentos, renovações ou levantamentos.
- Não envia emails, SMS ou códigos.
- Não recolhe contactos através de formulários enquanto estes estiverem desativados.

## Stack e independência

- Next.js 15 e React 19.
- Supabase Auth, Postgres e Storage.
- Vercel.

A infraestrutura TIMI Pages é independente de outros projetos. Nunca reutilizar chaves, projetos ou contas do SiteFácil.

## Variáveis de ambiente

Usar `TIMI-ENV.example` como referência:

- `TIMI_SUPABASE_URL`
- `TIMI_SUPABASE_ANON_KEY`
- `TIMI_SUPABASE_SERVICE_ROLE_KEY` — apenas server-side.
- `TIMI_ADMIN_SECRET` — segredo aleatório com pelo menos 32 caracteres.
- `TIMI_RATE_LIMIT_SECRET` — opcional; se não estiver definido, o servidor usa a chave service-role como chave HMAC.
- `TIMI_LEADS_ENABLED=false` — manter desativado até concluir a revisão legal.
- `NEXT_PUBLIC_SITE_URL` — URL pública da aplicação.

Não ativar Supabase Auth Phone, SMS, SMTP ou Google OAuth.

## Rotas

- `/` — apresentação do serviço e botão para criar página.
- `/preview` — experimentar o modelo sem guardar dados.
- `/demo` — redireciona para `/preview`.
- `/entrar` — registo e login.
- `/dashboard` — editar, guardar e partilhar a página.
- `/p/[slug]` — página pública.
- `/admin` — administração mínima.

## Base de dados

O projeto Supabase exclusivo é `rydrypucfwmahpbusvyz`. As páginas pertencem ao utilizador autenticado através de `owner_user_id`, com uma restrição de uma página por conta.

A vista pública `timi_public_profiles` usa `security_invoker` e expõe apenas os campos necessários à apresentação da página. Dados de propriedade e tabelas operacionais não são expostos ao público.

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

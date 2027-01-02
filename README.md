# TIMI Pages

Página estática e independente de apresentação da TIMI.

## Objetivo

- Apresentar a proposta TIMI numa landing page única.
- Mostrar vídeos e imagens informativos.
- Encaminhar visitantes para o registo gratuito na plataforma externa TIMI através do link de referência.
- Explicar que a página é independente e não representa oficialmente a TIMI.

## Arquitetura

- Next.js 15 e React 19.
- Vercel para alojamento.
- Sem Supabase, base de dados, autenticação, contas, backoffice ou API própria.
- Sem formulários de contacto, recolha de leads ou armazenamento de dados de visitantes.
- Os dados introduzidos no registo são fornecidos diretamente à plataforma externa TIMI, fora deste site.

## Rotas

- `/` — landing page principal.
- `/informacao` — informação sobre esta apresentação.
- `/projeto` — informação geral e ligações oficiais.
- `/privacidade` — política de privacidade.
- `/cookies` — política de cookies.
- `/termos` — condições de utilização.

## Desenvolvimento

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Não adicionar autenticação, base de dados, formulários, tracking ou funcionalidades de backoffice sem uma decisão explícita.

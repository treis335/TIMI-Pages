# TIMI Pages

> **Para contexto comercial atual:** antes de alterar a landing page ou a comunicação da oportunidade TIMI, lê [`docs/TIMI-BUSINESS-CONTEXT.md`](docs/TIMI-BUSINESS-CONTEXT.md). Esse documento reúne o modelo de negócio descrito pelo responsável, o funil aprovado, a direção visual, os limites de comunicação e as regras para futuras IAs. Este README mantém também notas técnicas e de produto do construtor original.

Ferramenta independente para construir páginas de apresentação e venda da proposta TIMI, personalizadas com os dados de cada representante.

## Experiência pretendida

O percurso público começa diretamente no construtor:
1. Introduzir nome, localidade opcional e WhatsApp.
2. Ver a página TIMI a atualizar em tempo real.
3. Publicar e partilhar um link pessoal (publicação anónima ainda em desenvolvimento).

Não é necessário criar conta para experimentar o construtor. O produto não deve expor login, dashboard ou backoffice no percurso público.

## Modelo público

Todas as páginas usam o mesmo modelo de apresentação TIMI:
- Apresentação dos equipamentos de mobilidade elétrica.
- Explicação geral do modelo de parceria.
- Identificação e contacto do representante.
- Nota de transparência: preços, recompensas e condições devem ser confirmados na documentação oficial em vigor; não há rendimentos garantidos.

Não são publicados exemplos de rendimentos como garantias, nem se valida a identidade ou o estatuto de representante TIMI.

## Stack e independência

- Next.js 15 e React 19.
- Supabase Postgres e Storage.
- Vercel.

A infraestrutura TIMI Pages é independente de outros projetos. Nunca reutilizar chaves, projetos ou contas do SiteFácil.

## Variáveis de ambiente

Usar `TIMI-ENV.example` como referência:

- `TIMI_SUPABASE_URL`
- `TIMI_SUPABASE_ANON_KEY`
- `TIMI_SUPABASE_SERVICE_ROLE_KEY` — apenas server-side.
- `TIMI_ADMIN_SECRET` — legado/admin, não faz parte do percurso público.
- `TIMI_RATE_LIMIT_SECRET` — opcional.
- `TIMI_LEADS_ENABLED=false` — manter desativado até concluir a revisão legal.
- `NEXT_PUBLIC_SITE_URL` — URL pública da aplicação.

## Rotas

- `/` — apresentação do construtor.
- `/preview` — construtor e pré-visualização em tempo real.
- `/p/[slug]` — página pública TIMI.
- `/entrar` e `/dashboard` — redirecionam para o construtor.

## Base de dados

O projeto Supabase exclusivo é `rydrypucfwmahpbusvyz`. As páginas públicas são servidas através da vista `timi_public_profiles`, que usa `security_invoker` e expõe apenas os campos necessários.

A publicação persistente sem login ainda precisa de ser implementada com controlo de edição anónimo, rate limiting e proteção contra abuso. Não aplicar alterações à base de dados sem migration revista.

## Desenvolvimento

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Antes do lançamento:
- Implementar e testar a publicação anónima segura.
- Completar a revisão legal e de privacidade.
- Confirmar todos os conteúdos comerciais com a documentação oficial atualizada.

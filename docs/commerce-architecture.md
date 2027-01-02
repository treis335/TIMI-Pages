# TIMI Pages — arquitetura de comércio

> Documento de arquitetura. Não representa funcionalidades já implementadas nem autoriza pagamentos reais.

## Objetivo

Evoluir a landing page estática para um serviço de páginas pessoais, mantendo uma única aplicação Next.js e um único modelo de página. Cada cliente escolhe um subdomínio e recebe a página após confirmação do pagamento.

## Componentes

- **Next.js / Vercel**: site público, checkout, resolução do subdomínio e rotas de servidor.
- **Firebase Firestore**: encomendas, páginas publicadas, reservas de subdomínios e registo de pagamentos/consolidações.
- **Firebase Authentication**: autenticação da área administrativa; sem contas de cliente nesta fase.
- **Polygon Mainnet**: pagamentos em USDT.
- **Alchemy RPC**: leitura da blockchain e submissão de transações assinadas.
- **Signer seguro externo**: assinatura de transações de consolidação. A seed/frase de recuperação e chaves privadas nunca são guardadas no Firestore, no GitHub ou no browser.

## Fluxo de compra

1. O comprador introduz nome, contacto, link TIMI e o subdomínio pretendido.
2. O servidor normaliza e valida o slug e verifica a disponibilidade no Firestore.
3. O servidor cria uma encomenda pendente e reserva temporariamente o slug.
4. É atribuído um endereço Polygon exclusivo à encomenda, através de derivação HD.
5. O checkout apresenta o endereço, o montante, o token e a rede exatos.
6. Um monitor de blockchain deteta transferências para esse endereço e valida chain ID, contrato do token, destinatário, montante e confirmação.
7. A confirmação é idempotente: uma transação só pode liquidar uma encomenda uma vez.
8. Após confirmação válida, a encomenda passa a paga e a página é publicada no subdomínio reservado.

O contrato USDT e o preço final ficam por configurar até serem confirmados. Não aceitar pagamentos reais antes dessa definição.

## Modelo Firestore proposto

### `orders/{orderId}`

- `status`: `pending | awaiting_payment | paid | expired | review`
- `customerName`, `contactPhone`, `timiUrl`
- `slug`, `hostname`
- `expectedAmount`, `tokenContract`, `chainId`
- `paymentAddress`, `walletIndex`
- `txHash`, `receivedAmount`, `confirmedAt`
- `createdAt`, `expiresAt`

### `pages/{slug}`

- `orderId`, `customerName`, `contactPhone`, `timiUrl`
- `slug`, `status`, `publishedAt`

### `slugReservations/{slug}`

- `orderId`, `status`, `expiresAt`

### `wallets/{address}`

- `orderId`, `walletIndex`, `address`
- `lastCheckedAt`, `tokenBalance`, `sweepStatus`
- Nunca guardar seed ou chave privada.

### `paymentEvents/{txHash}`

- `orderId`, `from`, `to`, `amount`, `tokenContract`
- `blockNumber`, `confirmations`, `status`, `detectedAt`

### `sweepRuns/{sweepId}`

- Endereços processados, hashes de transação, estado, erros e timestamps.
- Cada tentativa é registada; falhas ficam elegíveis para nova tentativa sem duplicar transferências.

## Consolidação diária

- Verificar todos os endereços ativos e históricos com saldo.
- Só iniciar transferências após confirmar o saldo on-chain.
- Financiar POL para gas apenas quando necessário.
- Assinar através de serviço protegido.
- Registar hash e confirmar a transferência na blockchain antes de marcar como consolidada.
- Repetir reconciliação de saldos para não perder fundos esquecidos.
- Nunca apagar endereços nem reutilizar índices HD.

## Pesquisa administrativa futura

Uma rota privada, protegida por Firebase Authentication e autorização de administrador, permitirá pesquisar por nome, telefone, slug, ID da encomenda ou endereço de carteira. Os resultados mostram link público, estado da encomenda, pagamento e estado da consolidação. A pesquisa deve usar campos normalizados e índices Firestore; nunca expor dados privados em rotas públicas.

## Subdomínios

- Configurar wildcard DNS `*.<domínio>` e wildcard domain no alojamento.
- Resolver o hostname no servidor e procurar o slug correspondente em `pages`.
- Não criar registos DNS nem deployments individuais por cliente.
- O domínio definitivo ainda está por escolher; não assumir um hostname de exemplo como configuração real.

## Variáveis de ambiente previstas

```env
NEXT_PUBLIC_APP_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
POLYGON_RPC_URL=
POLYGON_CHAIN_ID=137
POLYGON_USDT_CONTRACT=
WALLET_XPUB=
WALLET_SIGNER_URL=
```

As variáveis privadas só existem no ambiente de servidor. A chave privada de derivação/assinatura não deve ser colocada em variáveis de ambiente comuns da aplicação; usar signer/KMS/HSM com controlo de acesso. `WALLET_XPUB` só pode ser usada depois de definir e testar um caminho HD não-hardened compatível.

## Segurança e operação

- Validar pagamentos na blockchain; nunca confiar em comprovativos enviados pelo comprador.
- Validar rede, contrato, destinatário e valor.
- Idempotência para pagamentos e sweeps.
- Rate limiting e validação de input no checkout.
- Firestore Security Rules negam acesso público às coleções privadas; operações administrativas e de pagamento usam servidor autenticado.
- Backups/exportações independentes e testes de recuperação.
- Logs sem chaves privadas, seed phrases ou dados pessoais desnecessários.
- Alertas para saldos por consolidar, falhas de gas e transações pendentes.

## Fora do âmbito desta fase

- Painel administrativo completo.
- Pagamentos reais ou sweeps automáticos.
- Escolha definitiva do token/contrato e preço.
- Criação de contas para clientes.
- Comissões/referrals.
- Configuração do domínio final e DNS.

Estas funcionalidades dependem de decisões e credenciais que ainda não existem.

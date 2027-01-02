# Configuração inicial do checkout

Esta fase cria pedidos em estado `draft` e reserva um subdomínio por 30 minutos. Não recebe pagamentos nem publica páginas.

## 1. Criar o projeto Firebase

1. Abrir https://console.firebase.google.com/.
2. Criar um projeto exclusivo para TIMI Pages.
3. Ativar o Firestore Database em produção.
4. Manter as regras do Firestore fechadas ao acesso público. A aplicação usa Firebase Admin apenas no servidor.
5. Em Definições do projeto > Contas de serviço, gerar uma chave privada para uma conta de serviço com acesso mínimo necessário ao Firestore.

Nunca enviar a chave privada pelo chat, GitHub ou frontend.

## 2. Variáveis de ambiente na Vercel

Adicionar apenas nos ambientes pretendidos (Preview para testes primeiro):

```env
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
APP_DOMAIN=
```

- `FIREBASE_PROJECT_ID`: ID do projeto Firebase.
- `FIREBASE_CLIENT_EMAIL`: email da conta de serviço.
- `FIREBASE_PRIVATE_KEY`: chave privada PEM completa. Na Vercel, colar o valor original com as quebras de linha; a aplicação também normaliza os caracteres `\\n`.
- `APP_DOMAIN`: domínio final sem protocolo nem subdomínio, por exemplo `exemplo.pt`. Não preencher até o domínio ser comprado e escolhido.

Não adicionar estas variáveis ao prefixo `NEXT_PUBLIC_`.

## 3. Testar

Depois de instalar as dependências e configurar as variáveis, testar:

- `/checkout` — formulário de pedido.
- `/api/checkout/availability?slug=teste` — verificação de disponibilidade.
- `POST /api/checkout/orders` — criação do pedido e reserva transacional.

A reserva dura 30 minutos. Um pedido criado fica em `draft`. Com `TEST_PAYMENTS_ENABLED=true`, o checkout apresenta um botão de simulação. A simulação muda o estado para `paid_test`, regista `paymentMode=simulation` e cria um documento de página com `status=test_active` e `isTest=true`. A página fica acessível apenas no caminho `/p/{slug}` e mostra um aviso de teste; ainda não existe resolução de subdomínios wildcard. O endpoint só aceita encomendas com reserva válida e impede processamento duplicado.

**Atenção:** este modo é exclusivamente para um ambiente de testes controlado. Não o deixar ativo num lançamento público e nunca o confundir com confirmação de fundos.

## Ainda por decidir

- Domínio definitivo.
- Preço.
- Contrato exato do USDT na Polygon.
- Serviço seguro de assinatura para consolidação de fundos.

Não ativar pagamentos até estas decisões e a monitorização on-chain estarem implementadas e testadas.

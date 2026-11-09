# Ebook Meadow — site (The Meadow Planting Almanac)

Landing page, checkout, biblioteca e páginas legais do infoproduto "The Meadow Planting Almanac": um ebook de horta
caseira com calendário de plantio imprimível por zona USDA, planilhas de canteiro e um localizador de datas de geada.
Direção visual **A — Potting Bench** (aprovada em 2026-11-09 no 05/09). Mesmo molde e stack do `ebook-oasis` e do
`motor-page`. Fonte do design: as telas exportadas em `figma/` (capa, 01, 03, 04, 05, **06 Website Design**,
**07 Design System**, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5208
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5209)
npm run lint && npm run typecheck && npm test
python scripts/make-samples.py   # regera os PDFs-modelo de public/samples
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Gloock** na voz — display, títulos, preço, logo; **Figtree** 400–800 em leitura, interface e botões).

## Telas

| Rota                             | Tela do Figma (06)              | Estados                                                                                                                                                                                     |
| -------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                              | Home desktop 1440 / mobile 390  | herói "Sow on time." na bancada + etiqueta do mês · o que vem na caixa (ebook, calendário, canteiro, geada, cada um com etiqueta) · amostra do calendário com chips de zona · para quem é (estacas) · preço · reembolso · FAQ. Mobile: gaveta de menu e barra fixa de compra |
| `/checkout`                      | Checkout 2thx — 7 estados       | inicial · processando (sem clique duplo) · erro de rede · recusado (`?payment=declined`) · sucesso = `/thanks`. No mobile o pedido vira "Show order · $24.00"                               |
| `/thanks`                        | /thanks                         | `?ref=` → "You're all set." + nº do pedido + abrir biblioteca / baixar o PDF + etiqueta "Start this week" · sem `ref` → "We couldn’t find this order."                                     |
| `/access`                        | /access + Biblioteca            | entrada pelo e-mail da compra (erro com ícone + texto, foco no campo) · link enviado (resposta neutra) · link expirado · pagamento em confirmação · biblioteca · arquivos sendo preparados · download falhou |
| `/terms` `/privacy` `/refund`    | sitemap 04                      |                                                                                                                                                                                             |
| qualquer outra                   | 404                             | "This bed is empty." + etiqueta "Nothing planted here", `noindex`                                                                                                                           |

URLs de demonstração: `/access?token=demo`, `/access?token=expired`, `/access?order=pending`, `/access?files=preparing`,
`/access?download=fail`, `/thanks?ref=MW-DEMO`, `/checkout?payment=declined`.

## Onde mexer

- Texto: `src/shared/content.ts` (todo o copy, preço, contato, arquivos da biblioteca, legais).
- Calendário de amostra: `src/shared/calendar.ts` (zonas 5–8, seis culturas, janelas por mês; com testes).
- Tokens: `src/styles.css` (`@theme` copiado do 07: cores, Gloock/Figtree, escala de texto com `clamp` entre 390 e
  1440, raios, motion).
- Assinaturas da direção: `PlantingCalendar.tsx` (Planting calendar + Sow bar + Zone chip), `PlantTag.tsx` (etiqueta de
  vaso) e `Book.tsx` (o ebook em HTML/vetor).
- Seções da home: `src/features/home/sections/`.

## Motion

- Tokens do 07: instant 100, fast 160, base 240, slow 480, **settle 720 ms**; easings standard `(0.2,0,0,1)`, settle
  `(0.34,1.32,0.64,1)` (leve sobrepasso) e exit `(0.4,0,1,1)`. Só opacidade e transform.
- Herói: a bancada e o ebook assentam (720 ms, settle, 60 ms entre eles); no scroll o ebook gira até 4° e sobe 12 px, e a
  etiqueta troca para o próximo mês com crossfade de 240 ms.
- Seções sobem 24 px ao entrar (480 ms). A faixa do mês atual no calendário "pulsa" uma vez. Menu: gaveta da direita
  em 240 ms. Barra fixa sobe 80 px em 240 ms.
- Com "reduzir movimento": tudo no estado final — ebook parado em 0°, etiqueta só do mês atual, faixa estática, FAQ e
  menu sem transição, o giro de "Processing…" fica parado.

## Conteúdo fictício e provisório

Marcados `FICTÍCIO` em `src/shared/content.ts` e `src/shared/calendar.ts` (o 09 deixa tudo em aberto):

- produto e título "The Meadow Planting Almanac", preço **US$24**, reembolso de 14 dias, e-mail `hello@ebookmeadow.com`,
  160 páginas, tamanhos dos arquivos, data da compra de demonstração e textos legais;
- **culturas e datas do calendário** (zonas 5–8, alho em novembro na zona 7 etc.): exemplos de layout plausíveis. O 09
  pede revisão hortícola por zona antes de publicar;
- os PDFs `public/samples/*.pdf` (o "Download the PDF" do `/thanks` e a página da zona 7 da biblioteca) são modelos de
  uma página gerados por `scripts/make-samples.py`.
- **Foto PROVISÓRIA:** `public/img/bench.*` foi recortada da capa do Figma, onde é uma imagem **gerada por IA**. O livro
  que vinha impresso na foto foi apagado; o ebook por cima é HTML. O 09 pede para trocar por foto licenciada ou própria
  **antes de publicar**. Imagem decorativa (`alt=""`); o ebook tem alt descritivo.

**Autor em aberto:** o sitemap 04 prevê `#author`, mas o 06 não desenha a seção e o 09 deixa o autor pendente; o site não
inventa um.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

1. `/checkout`: **Pay $24.00** → `POST /api/checkout` com `{ product: 'almanac', ref }` (ref `MW-…`).
2. `server/checkout.mjs` monta `{ token, secret, amount, method_pay: 'card', postback, return_url }`, chama
   `POST {DOMINIPAY_API_URL}/api/wallet/deposit/payment` e devolve o `checkout_url`; o browser redireciona.
3. O provedor devolve para `/thanks?ref=<pedido>`. `/api/webhook` hoje só registra o recebimento; liberar a biblioteca
   entra ali.
4. Sem credenciais: `503 not_configured`, a tela mostra o erro de rede ("Nothing was charged") e nada é cobrado.

Preço autoritativo no servidor: `PRICES = { almanac: 24 }`. **Ao mudar `PRICE_NUMBER` em `content.ts`, atualize os dois.**
Testado contra uma API Dominipay falsa local, pelo proxy do Vite: redirect com `return_url /thanks?ref=MW-…`,
`amount: 24` mesmo com `amount`/`price` adulterados no body, produto inválido → 400, sem credenciais → 503 e a tela de
erro de rede. A cobrança real ainda depende das credenciais no `.env`.

Produção: `dist/` no nginx (`deploy/ebook-meadow.conf`) e `server/checkout.mjs` sob systemd/supervisor em :8787.

## Diferenças conscientes em relação ao Figma

- O checkout do 06 desenha o formulário de cartão da 2thx. Como o cartão é digitado na página hospedada, o `/checkout`
  daqui mostra o pedido, o botão e os estados processando / erro de rede / recusado; a validação de campo acontece na
  página do provedor.
- O herói usa uma foto única (a do Figma): os "objetos da bancada" não são peças separadas, então assentam a foto e o
  ebook. O 404 mostra a bancada **com** o ebook, porque a foto sem o livro deixa à vista o remendo onde ele estava.
- "Sample" na nav leva à amostra do calendário (`#sample`, na mesma seção de `#calendar`); o 06 não tem outra amostra.
- "Open the Zone 7 page" (biblioteca) baixa a página-modelo da zona 7 em PDF.
- A etiqueta do mês usa a data de hoje (zona 7 como exemplo, 04: zona não informada nunca bloqueia a compra); quando o
  mês não tem semeadura, mostra o próximo.
- Banner de cookies não foi incluído: o site não usa cookies não essenciais nem analytics.

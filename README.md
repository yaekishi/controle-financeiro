# Controle Financeiro

PWA pessoal de controle financeiro, feito para usar na tela inicial do iPhone.

A fonte da verdade continua sendo a planilha no Google Sheets. Este app
conversa com ela por um Google Apps Script já existente (o mesmo que recebe
as compras do Apple Pay).

## Segurança

- Este repositório é público e contém **somente código**.
- Nenhum dado financeiro, senha, URL de script ou identificador de planilha
  fica no código.
- A URL do Apps Script e a senha são digitadas no aparelho e salvas apenas
  no armazenamento local do navegador.

## Estrutura

- `index.html` — a tela do app
- `style.css` — visual, pensado para iPhone
- `app.js` — lógica da tela e registro do service worker
- `manifest.webmanifest` — nome, ícone e modo tela cheia do PWA
- `sw.js` — cache offline básico
- `icon.svg` — ícone do app

## Roteiro

1. Estrutura do PWA publicada no GitHub Pages
2. Leitura do mês atual pelo Apps Script
3. Lançamento e edição de valores
4. Gastos fixos, repetir mês anterior e histórico de compras

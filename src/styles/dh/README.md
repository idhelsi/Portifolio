# `dh-` no portfólio

Estrutura aplicada localmente a partir da prévia corrigida de 2026-12-26. O objetivo é trocar só a estrutura por baixo: os cards e o visual aprovado continuam os mesmos.

## Arquivos

- `tokens.css` — tokens canônicos do `dh-`.
- `utilities.css` — `dh-section`, `dh-grid` de 12 colunas e classes `dh-start-*` / `dh-end-*`.
- `themes.css` — 5 paletas oficiais por casa do dh- (Apetiz, Portfólio, BlackHawk, Giga, wow-ed).
- `theme-portfolio.css` — tema oficial do portfólio (amarelo #ffcc00/grafite, sem laranja da Apetiz), variante de breakpoint e compensações estruturais nomeadas.

## Tema oficial: `.dh-theme-portfolio`

Variante documentada do `dh-`, definida só por tokens:

| Token | Valor | Motivo |
| --- | ---: | --- |
| `--dh-container` | `1200px` | Conteúdo de 1152px no desktop, igual ao `max-w-6xl` aprovado. |
| `--dh-grid-pad` | `20px`, `24px` desde 1024px | Mobile com card de 320px em 360px; desktop com card de 368px em 1440px. |
| `--dh-grid-gap` | `24px` | Gap aprovado entre cards. |
| `--dh-section-pad` | `40px` | Respiro vertical aprovado da seção de abas. |
| `--dh-color-text` | `#dfdfe4` | Texto claro aprovado do portfólio. |
| `--dh-font-family` | `"Roboto", sans-serif` | Mesma stack efetiva atual; não carregar fonte nova nesta troca estrutural. |

Certo: aplicar o tema na raiz da página e usar `dh-section > dh-grid > item`.
Errado: sobrescrever `max-width`, gap ou padding do `dh-grid` no componente.

## Receita dos cards

Cada card declara início e fim em todos os breakpoints:

```text
mobile:  dh-start-1       dh-end-12
tablet:  dh-start-md-1|7  dh-end-md-6
desktop: dh-start-1024-1|5|9 dh-end-1024-4
```

A posição repete pela ordem do card: 1, 5, 9 no desktop e 1, 7 no tablet. Isso mantém 1 card por linha no mobile, 2 no tablet e 3 desde 1024px, sem wrapper flex fingindo grid.

## Variante 1024px

O `dh-lg` canônico começa em 992px, mas o portfólio aprovado só vira 3 colunas em 1024px. Por isso o tema documenta `dh-start-1024-1`, `dh-start-1024-5`, `dh-start-1024-9` e `dh-end-1024-4`. Não usar `dh-end-lg-4` aqui: mudaria o layout entre 992px e 1023px.

## Abas e Sobre mim

Abas e Sobre mim são itens `dh-start-1 dh-end-12`. A classe nomeada `.portfolio-grid-compensation` preserva a margem mobile aprovada de 12px enquanto o grid dos cards usa 20px. Desde 1024px a compensação zera.

## Exceções nomeadas

- **Hero — exceção `portfolio-hero-exception`:** fora do grid. O card aprovado usa deslocamentos próprios (`ml-20`/`ml-44`, margem negativa no mobile) e imagem de fundo em tela cheia; forçar nas 12 colunas mudaria o visual congelado.
- **Footer — exceção `portfolio-footer-exception`:** fora do grid. É uma faixa centralizada de largura total com borda superior; não há composição em colunas para posicionar.

As exceções são só estruturais e estão marcadas no JSX. Qualquer mudança visual nelas continua precisando de prévia e aprovação de Douglas.

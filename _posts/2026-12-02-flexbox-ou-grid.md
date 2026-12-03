---
title: "Flexbox ou Grid: quando usar cada um"
description: "Resumo do que aprendi sobre os dois sistemas de layout do CSS, com exemplos práticos."
tags: [css, front-end]
---

Os dois servem para posicionar elementos, mas pensam de formas diferentes. Este post é um **exemplo** de como escrever anotações de estudo aqui: tem títulos, código, tabela e caixas de destaque.

## A diferença em uma frase

- **Flexbox** organiza itens em **uma dimensão** (linha *ou* coluna).
- **Grid** organiza itens em **duas dimensões** (linhas *e* colunas ao mesmo tempo).

> Pense no Flexbox como uma fila e no Grid como um tabuleiro.
{: .dica }

## Flexbox na prática

Ótimo para menus, barras de botões e centralizar coisas:

```css
.menu {
  display: flex;
  justify-content: space-between; /* espaço entre os itens */
  align-items: center;            /* centraliza na vertical */
  gap: 1rem;
}
```

## Grid na prática

Ótimo para layouts de página e galerias de cards:

```css
.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}
```

Com uma linha, a galeria se ajusta sozinha à largura da tela, sem media queries.

## Comparando

| Situação                        | Melhor escolha |
| ------------------------------- | -------------- |
| Centralizar um elemento         | Flexbox        |
| Barra de navegação              | Flexbox        |
| Galeria de cards                | Grid           |
| Layout da página inteira        | Grid           |
| Itens com tamanhos imprevisíveis | Flexbox        |

## Um exemplo com JavaScript

Também dá para mostrar código de outras linguagens:

```js
const cards = document.querySelectorAll(".card");
cards.forEach((card) => {
  card.addEventListener("click", () => card.classList.toggle("ativo"));
});
```

> Os dois **não são concorrentes**: é muito comum usar Grid para o layout geral e Flexbox dentro de cada componente.
{: .nota }

> Cuidado com `gap` em navegadores muito antigos: o suporte em Flexbox chegou depois do Grid.
{: .atencao }

## Resumo

1. Uma dimensão? **Flexbox**.
2. Duas dimensões? **Grid**.
3. Na dúvida, combine os dois.

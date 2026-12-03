---
title: "O que é radiação e por que alguns átomos são radioativos"
description: "Ionizante ou não, alfa, beta e gama, meia-vida: a física que explica todo o resto da série."
date: 2026-12-02 09:00:00 -0300
tags: [radiação, física]
series: radiacao
series_order: 1
---

"Radiação" é uma palavra que assusta, mas ela nomeia coisas muito diferentes. A luz do Sol é radiação, o sinal do Wi-Fi também, e o que saiu do reator de Chernobyl também. Antes de falar de bombas e desastres, vale entender o que está acontecendo dentro do átomo.

## Radiação é energia viajando

Radiação é **energia que se propaga pelo espaço**, seja como onda eletromagnética (luz, raio X, raios gama), seja como partícula em alta velocidade (elétrons, núcleos de hélio, nêutrons).

O que importa para a saúde é **quanta energia cada "pacote" carrega**:

| Tipo | Exemplos | O que faz |
| --- | --- | --- |
| **Não ionizante** | ondas de rádio, micro-ondas, Wi-Fi, luz visível | aquece ou excita átomos, mas não arranca elétrons |
| **Ionizante** | ultravioleta mais forte, raio X, raios gama, partículas alfa e beta, nêutrons | tem energia para **arrancar elétrons** dos átomos e quebrar moléculas, inclusive o DNA |

> Quando esta série fala em "radiação", é quase sempre da **ionizante**. O celular no bolso não está no mesmo grupo de uma fonte de cobalto-60.
{: .nota }

## Um cabo de guerra dentro do núcleo

O núcleo do átomo tem **prótons** (carga positiva) e **nêutrons** (sem carga). Nele, duas forças disputam:

- A **repulsão elétrica**: prótons têm a mesma carga e se empurram. Ela alcança longe.
- A **força nuclear forte**: cola prótons e nêutrons entre si. É muito mais forte, mas só funciona a distâncias minúsculas, praticamente entre vizinhos.

Para ter uma ideia do tamanho da briga: a repulsão entre os **dois** prótons de um núcleo de hélio equivale ao peso de uma bola de **8 kg**, agindo sobre partículas que pesam cerca de 10⁻²⁷ kg. No chumbo são 82 prótons se empurrando. Só a força forte, que é quase zero fora do núcleo (por isso não a sentimos no dia a dia), segura tudo isso.

Os nêutrons ajudam a manter a paz: somam força forte sem somar repulsão. Por isso núcleos leves gostam de ter mais ou menos um nêutron por próton, e núcleos pesados precisam de bem mais nêutrons que prótons.

Quando a proporção sai do equilíbrio, o núcleo é **instável**. Mais cedo ou mais tarde ele se transforma, liberando energia. Isso é a **radioatividade**.

## As quatro formas de um núcleo se acalmar

| Situação do núcleo | O que acontece | O que sai |
| --- | --- | --- |
| **Nêutrons demais** | um nêutron vira próton | um elétron (**beta-menos**) |
| **Prótons demais** | um próton vira nêutron | um pósitron (**beta-mais**) |
| **Pesado demais** | o núcleo cospe um pedaço de 2 prótons e 2 nêutrons | um núcleo de hélio (**alfa**) |
| **Com energia sobrando** | o núcleo "relaxa" | um fóton de alta energia (**gama**) |

Dois exemplos reais:

- **Fósforo-32** (15 prótons, 17 nêutrons) tem um nêutron a mais que o fósforo estável. Esse nêutron vira próton + elétron + antineutrino, e o átomo vira **enxofre-32** (16 e 16), que é estável.
- **Nitrogênio-13** (7 prótons, 6 nêutrons) tem próton demais. Um próton vira nêutron e solta um **pósitron**, a antipartícula do elétron. O átomo vira **carbono-13**, estável.

Repare que no alfa e no beta o elemento **muda**: o núcleo vira outro elemento químico. No gama, não: é só o mesmo núcleo perdendo o excesso de energia.

Cada uma se comporta de um jeito diferente:

- **Alfa** é pesada (cerca de 7 mil vezes a massa de uma partícula beta) e lenta. Há uns 400 núcleos conhecidos que emitem alfa, quase todos pesados. Uma folha de papel ou a camada morta da pele já barram. O perigo é **dentro do corpo**: inalada ou ingerida, ela despeja toda a energia num espaço minúsculo.
- **Beta** atravessa alguns milímetros de pele. Uma placa de madeira, acrílico ou alumínio resolve.
- **Gama** é o mais penetrante. Atravessa o corpo e exige chumbo ou concreto grosso.
- **Nêutrons** (liberados na fissão) atravessam muita coisa e são barrados por materiais ricos em hidrogênio, como água e concreto.

> Todo núcleo com **mais de 82 prótons** (depois do chumbo) é radioativo. O bismuto, com 83, é tão lento que sua meia-vida é bilhões de vezes maior que a idade do Universo.
{: .dica }

## Meia-vida: o relógio do núcleo

Não dá para saber quando **um** núcleo vai decair, mas dá para saber o comportamento de **muitos**. A **meia-vida** é o tempo para metade deles decair.

| Isótopo | Meia-vida | Onde aparece na série |
| --- | --- | --- |
| Iodo-131 | 8 dias | Chernobyl, câncer de tireoide |
| Césio-137 | 30 anos | Chernobyl e Goiânia |
| Carbono-14 | 5.730 anos | datação de fósseis |
| Plutônio-239 | 24.100 anos | bombas e lixo nuclear |
| Urânio-235 | 704 milhões de anos | reatores e bombas |
| Urânio-238 | 4,5 bilhões de anos | quase todo o urânio natural |

A conta é simples: depois de cada meia-vida, sobra metade. Em código:

```js
// Quanto de um material radioativo ainda resta depois de um tempo?
function restante(quantidadeInicial, meiaVida, tempo) {
  return quantidadeInicial * Math.pow(0.5, tempo / meiaVida);
}

// Césio-137 (meia-vida de 30 anos), 100 g, depois de 300 anos:
restante(100, 30, 300); // ≈ 0,098 g, ou seja, cerca de 0,1% do início
```

Repare no detalhe: **dez meias-vidas** reduzem o material a cerca de um milésimo. É por isso que o depósito do lixo de Goiânia foi pensado para durar uns 300 anos, e o lixo com plutônio precisa de dezenas de milhares.

Há outra regra que vale guardar: **meia-vida curta significa material muito ativo agora**, e meia-vida longa significa pouco ativo, mas por muito tempo. O iodo-131 é perigosíssimo nas primeiras semanas e quase some em poucos meses. O urânio-238 é fraquinho, mas é praticamente eterno.

## Resumo

1. Radiação ionizante é a que tem energia para quebrar moléculas.
2. Núcleos com proporção errada de prótons e nêutrons são instáveis.
3. Eles se estabilizam emitindo **alfa**, **beta** ou **gama**.
4. A **meia-vida** diz quão rápido isso acontece.

Na próxima parte, a pergunta é: **quanto** de radiação é perigoso?

---

**Fonte estudada:** [Por que alguns átomos são radioativos (vídeo no YouTube)](https://www.youtube.com/watch?v=rp23VfN5Xs4). As meias-vidas da tabela são valores de referência.

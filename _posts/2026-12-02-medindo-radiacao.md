---
title: "Da banana aos raios gama: como se mede a radiação"
description: "Becquerel, gray e sievert sem complicação, e uma escala do que é inofensivo ao que é letal em segundos."
date: 2026-12-02 10:00:00 -0300
tags: [radiação, física]
series: radiacao
series_order: 2
---

Dizer que algo "é radioativo" não diz nada sobre o perigo. A banana é radioativa. O pé de elefante de Chernobyl também. A diferença está nos números, e para lê-los é preciso conhecer três grandezas.

## Três perguntas, três unidades

| Pergunta | Grandeza | Unidade |
| --- | --- | --- |
| Quantos núcleos decaem por segundo? | **Atividade** | becquerel (Bq) |
| Quanto a radiação ioniza o ar em volta? | **Exposição** | roentgen (R), unidade antiga |
| Quanta energia o corpo absorveu? | **Dose absorvida** | gray (Gy) |
| Qual o efeito biológico dessa energia? | **Dose efetiva** | sievert (Sv) |

- **1 becquerel** é um decaimento por segundo. É uma unidade pequena: o corpo humano tem uns 4.000 Bq de potássio-40 natural. A unidade antiga, o **curie** (homenagem aos Curie), vale 37 bilhões de Bq.
- **1 gray** é 1 joule de energia absorvido por quilo de tecido.
- **1 sievert** corrige o gray pelo tipo de radiação e pelo órgão atingido. A mesma energia em partículas **alfa** causa cerca de **20 vezes** mais estrago que em raios gama.

> Uma analogia: a **atividade** é quantas gotas caem de uma torneira por segundo. A **dose** é quanta água você recebeu na cabeça. Estar longe da torneira, ou debaixo de um guarda-chuva, muda tudo.
{: .dica }

Na prática, quase sempre se fala em **milisievert (mSv)**, a milésima parte, e **microsievert (µSv)**, a milionésima parte.

## A escala

Os valores abaixo são **ordens de grandeza** típicas. Exames e exposições variam bastante.

| Exposição | Dose aproximada |
| --- | --- |
| Comer uma banana | 0,1 µSv |
| Raio X odontológico | ~5 µSv |
| Raio X de tórax | ~20 a 100 µSv |
| Voo longo de avião (radiação cósmica) | ~50 µSv |
| **Radiação natural de um ano inteiro** | **~2,4 a 3 mSv** |
| Tomografia de abdômen | ~10 mSv |
| Limite anual para quem trabalha com radiação | 20 mSv |
| Menor dose com aumento de câncer comprovado | ~100 mSv |
| Começam enjoo e queda de células do sangue | ~1 Sv (1.000 mSv) |
| Letal para metade das pessoas em 30 dias, sem tratamento (a "dose letal 50/30") | ~4 a 5 Sv |
| Pé de elefante de Chernobyl em 1986, por hora | dezenas de Sv ou mais |
| Fonte de cobalto-60 de radioterapia, de perto, **por segundo** | dezenas de Sv |

> Um jeito divertido de sentir a escala, usado nos vídeos: se uma banana dá 0,1 µSv, **1 Sv equivale a 10 milhões de bananas**. Um ano inteiro de radiação natural, a umas 20 a 30 mil bananas.
{: .dica }

> A radiação natural vem do radônio que sai do solo, dos raios cósmicos, das rochas e do próprio corpo. A média mundial clássica é **2,4 mSv por ano**. Uma revisão de 2026 do comitê científico da ONU (UNSCEAR) elevou a estimativa para cerca de **3 mSv**, por usar dados melhores, e não porque a radiação aumentou.
{: .nota }

## Os casos extremos

**O diário de Marie Curie.** Mais de um século depois, os cadernos de laboratório de Marie Curie ainda estão contaminados com rádio-226, cuja meia-vida é de 1.600 anos. Eles ficam guardados em caixas de chumbo, e quem quer consultá-los usa proteção e assina um termo de responsabilidade. O vídeo estudado calcula que uma hora de leitura daria cerca de 60 mSv, o equivalente a mais de mil raios X de tórax.

**O pé de elefante.** É uma massa de combustível derretido, areia e concreto (o **cório**) que escorreu para o porão do reator de Chernobyl e esfriou. Quando foi encontrado, segundos ao lado dele já causavam sintomas, e poucos minutos bastavam para uma dose letal. O vídeo usa números ainda mais dramáticos (1 Sv a cada 2 segundos). Um estudo de 2015 estimou que ele está hoje milhares de vezes menos ativo, mas ainda emite o equivalente a alguns raios X **por segundo**.

**Fontes de cobalto-60.** Cabem na palma da mão e são usadas em radioterapia, na esterilização de alimentos e materiais médicos e para inspecionar estruturas. São a coisa mais radioativa que os humanos produzem de propósito. Uma fonte desprotegida é tão intensa que o aviso de segurança é literal: **solte e corra**. Segundos de contato podem ser fatais.

> Existem núcleos ainda mais radioativos, como o hidrogênio-7 ou o oganessônio-294. Mas eles duram frações de segundo: somem antes de poderem virar uma "fonte".
{: .nota }

**Fora da Terra.** O disco de gás que gira em volta de um buraco negro emite raios X intensíssimos: segundo o vídeo, a 10 milhões de km (30 vezes a distância da Terra à Lua), a dose passaria de 700 Sv **por segundo**. No topo da escala estão as **explosões de raios gama**, provavelmente nascidas do colapso de estrelas muito pesadas. A energia sai em dois feixes estreitos e, em segundos, supera o que o Sol emitirá em toda a sua vida. Uma delas a algumas centenas de anos-luz poderia afetar a vida na Terra.

## As três regras de proteção

Quem trabalha com radiação segue três princípios simples:

1. **Tempo:** quanto menos tempo exposto, menor a dose.
2. **Distância:** a dose cai com o **quadrado** da distância. Dobrar a distância divide a dose por quatro.
3. **Blindagem:** colocar papel, acrílico, chumbo, água ou concreto entre você e a fonte, conforme o tipo de radiação.

A regra da distância, em código:

```python
def dose_a_distancia(dose_a_1m, distancia_m):
    """Lei do inverso do quadrado (fonte pontual, sem blindagem)."""
    return dose_a_1m / distancia_m ** 2

dose_a_distancia(100, 1)   # 100  -> a 1 metro
dose_a_distancia(100, 2)   # 25   -> a 2 metros, 4x menos
dose_a_distancia(100, 10)  # 1    -> a 10 metros, 100x menos
```

## Resumo

- **Becquerel** mede a fonte, **gray** mede a energia absorvida e **sievert** mede o efeito no corpo.
- A vida normal já traz alguns mSv por ano, e exames médicos ficam na mesma faixa.
- O perigo agudo começa na casa do **sievert inteiro**, mil vezes acima disso.

Na próxima parte: o que exatamente essa energia faz com as células.

---

**Fontes:** [As coisas mais radioativas do universo (vídeo no YouTube)](https://www.youtube.com/watch?v=VBMO4b7p1EU) e o [comunicado da ONU sobre a revisão do UNSCEAR](https://unis.unvienna.org/unis/en/pressrels/2026/unisous453.html). As doses de exames variam conforme o equipamento e a fonte consultada.

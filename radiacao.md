---
layout: page
title: "☢️ Radiação e a era atômica"
description: "Uma série de estudos que mistura ciência e história: do núcleo instável às bombas, aos desastres e ao lixo que vai durar 10 mil anos."
permalink: /radiacao/
---

A energia do núcleo atômico é um poder enorme, **para o bem ou para o mal**. Ela gera eletricidade, trata câncer e permite datar rochas, mas também destruiu cidades e contaminou regiões inteiras. Esta série é o resultado de uma sequência de estudos sobre o tema: comecei pela física, porque sem ela a história não faz sentido, e depois segui a cadeia de acontecimentos que a física colocou em movimento.

## Ordem de leitura

{% assign parts = site.posts | where: "series", "radiacao" | sort: "series_order" -%}
<p class="series-cta"><a href="{{ parts.first.url | relative_url }}" class="btn btn--primary" data-series-cta="radiacao">Começar pela parte 1</a></p>

<ol class="series-index" data-series="radiacao">
{%- for p in parts -%}
<li data-part="{{ p.url }}"><a href="{{ p.url | relative_url }}"><span class="series-index__n">{{ p.series_order }}</span><span class="series-index__body"><strong>{{ p.title }}</strong><small>{{ p.description }}</small></span></a></li>
{%- endfor -%}
</ol>

## Como as partes se ligam

**A ciência explica a história.** As partes 1 a 4 dão a base para todo o resto:
- A parte 1 explica por que alguns núcleos emitem alfa, beta e gama.
- A parte 2 dá a escala, das bananas às explosões de raios gama.
- A parte 3 explica o que aconteceu com os bombeiros de Chernobyl, com os físicos de Los Alamos e com as vítimas de Goiânia.
- A parte 4 mostra por que, de todo o urânio, só o urânio-235 importa para reatores e bombas.

**Uma cadeia de causa e consequência.**

1. A descoberta da fissão (1938) e a ideia da reação em cadeia levam ao **Projeto Manhattan**.
2. O projeto produz as bombas de Hiroshima e Nagasaki. O núcleo da terceira bomba vira o **"núcleo do demônio"**.
3. A bomba cria a **dissuasão nuclear** e a corrida armamentista, o que explica o TNP e a desconfiança das potências sobre o **Brasil**.
4. A mesma física vira **energia elétrica**, com reatores que podem falhar (**Chernobyl**) e **lixo** que dura milênios.
5. A mesma física vira **medicina**, e uma fonte de radioterapia abandonada provoca o acidente de **Goiânia**.

## Temas que se repetem

- **Segurança acima de tudo.** Em Chernobyl, o manual foi ignorado. Com Daghlian e Slotin, os protocolos foram ignorados. Os pioneiros usavam radiação sem controle, e o diário de Marie Curie está contaminado até hoje. Em Goiânia, a falha veio de uma fonte abandonada.
- **Poder de duas faces.** A física nuclear dá medicina, energia e datação de rochas, mas também bombas. O problema é o uso humano, não a tecnologia.
- **Segredo e Guerra Fria.** A propaganda do "átomo pacífico", o segredo de Los Alamos, o Programa Paralelo brasileiro e os jogos de guerra secretos de 1983.
- **Tempo longo.** O urânio-238 tem meia-vida de 4,5 bilhões de anos e o rádio-226, de 1.600 anos. O lixo do WIPP é perigoso por 10 mil anos, e um câncer pode surgir décadas depois da exposição.
- **Medo e dissuasão.** A "paz pelo medo" que nasce com a bomba é a mesma lógica que, num cenário de guerra, acaba com o mundo em uma hora.

## Personagens que aparecem em várias partes

| Personagem | Onde aparece |
| --- | --- |
| Marie e Pierre Curie | Partes 2, 3 e 4 (polônio, rádio, diário contaminado) |
| Enrico Fermi | Partes 5 e 6 (primeiro reator, o aviso a Slotin) |
| Albert Einstein | Parte 5 (a carta a Roosevelt) |
| Richard Feynman | Parte 5 (a "cauda do dragão adormecido") |
| Hiroshima e Nagasaki | Partes 3, 5, 6, 9 e 10 |

## Linha do tempo da era nuclear

| Data | Fato |
| --- | --- |
| 1789 | Klaproth identifica o urânio, batizado em homenagem a Urano |
| 1896 | Becquerel descobre a radioatividade em sais de urânio |
| 1898 | Marie e Pierre Curie isolam polônio e rádio da pechblenda |
| 1903 / 1911 | Nobel de Física dos Curie; Nobel de Química de Marie |
| Início do séc. 20 | Moda de produtos radioativos, sem nenhum controle de dose |
| 1932 | Chadwick descobre o nêutron |
| 1933 | Szilárd imagina a reação em cadeia |
| 1934 | Fermi bombardeia urânio com nêutrons e descobre o efeito dos nêutrons lentos |
| Dez. 1938 | Hahn e Strassmann observam a fissão; Meitner e Frisch explicam |
| 11/10/1939 | A carta de Einstein chega a Roosevelt |
| 1942 | Criação do Projeto Manhattan, sob o general Groves |
| 02/12/1942 | Chicago Pile-1: primeira reação em cadeia controlada |
| 16/07/1945 | Teste Trinity, primeira explosão nuclear |
| 06/08/1945 | Little Boy em Hiroshima |
| 09/08/1945 | Fat Man em Nagasaki |
| 21/08/1945 | Acidente de Harry Daghlian com o "núcleo do demônio" |
| 21/05/1946 | Acidente de Louis Slotin com o mesmo núcleo |
| 1949 | A URSS testa sua primeira bomba |
| 1951 | Criação do CNPq, sob o almirante Álvaro Alberto |
| 1957 | Criação da Agência Internacional de Energia Atômica (AIEA) |
| 1962 | Crise dos Mísseis de Cuba |
| 1968 | Tratado de Não Proliferação (TNP) aberto para assinatura |
| 1978 | Começa o Programa Paralelo brasileiro |
| 1983 | Jogo de guerra Proud Prophet; mais de 60 mil ogivas no mundo |
| 26/04/1986 | Explosão do reator 4 de Chernobyl (1h23) |
| 27/04/1986 | Evacuação de Pripyat |
| 1987 | Brasil anuncia que domina o enriquecimento de urânio |
| Set. 1987 | Acidente com césio-137 em Goiânia |
| 18/09/1990 | Collor fecha o poço da Serra do Cachimbo |
| 1993 | Especialistas propõem os avisos do depósito WIPP |
| 1998 | Brasil adere ao TNP |
| Daqui a 10 mil anos | Fim do prazo de perigo do lixo do WIPP |

## Sobre as fontes

A base desta série são **11 vídeos do YouTube**, estudados a partir das legendas. Para cada vídeo, fiz um resumo detalhado, e depois juntei tudo num estudo consolidado com a linha do tempo e as ligações entre os temas. Cada post lista o vídeo que usou. Um dos vídeos não tinha legenda nenhuma e ficou de fora por enquanto.

Também conferi os números mais importantes em fontes oficiais (OMS, UNSCEAR, AIEA), acrescentei uma parte sobre o acidente de Goiânia, que os vídeos só citam de passagem, e complementei alguns pontos, como o caso Petrov na parte 10.

> Legendas automáticas erram nomes e números. Corrigi o que o contexto deixava claro e, onde as fontes divergem, deixei a divergência explícita. Trate doses e estimativas como **ordem de grandeza**.
{: .nota }

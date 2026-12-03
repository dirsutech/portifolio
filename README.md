# Caderno Dev — blog de estudos + portfólio

Site estático feito com **Jekyll**, que o GitHub Pages monta sozinho. Você escreve os posts em Markdown e o GitHub transforma em páginas.

## Estrutura

```
_config.yml          → nome do site, descrição, domínio
_posts/              → SEUS POSTS (um arquivo .md por post)
_data/projects.yml   → seus projetos
_data/estudando.yml  → lista "O que estou estudando" da página inicial
sobre.md             → página Sobre
assets/css/style.css → visual (cores no topo do arquivo)
assets/js/main.js    → interações (tema, busca, filtros, índice...)
_layouts/ _includes/ → estrutura das páginas (raramente precisa mexer)
```

## ✍️ Como publicar um post novo

1. Crie um arquivo em `_posts/` com o nome no formato `ANO-MES-DIA-titulo-do-post.md`
   Exemplo: `_posts/2027-01-15-como-funciona-o-git.md`
2. Cole este modelo e escreva:

   ~~~markdown
   ---
   title: "Como funciona o Git"
   description: "Uma frase resumindo o post (aparece na lista e no Google)."
   tags: [git, ferramentas]
   ---

   Seu texto aqui, em **Markdown**.

   ## Um subtítulo

   - item
   - item

   ```js
   console.log("código com cores");
   ```
   ~~~

3. Faça commit e push (ou crie o arquivo direto pelo site do GitHub em *Add file → Create new file*).
   Em 1–2 minutos o post está no ar.

### Recursos que você pode usar nos posts

| Recurso | Como escrever |
| --- | --- |
| Caixa de nota | `> texto` e na linha de baixo `{: .nota }` |
| Caixa de dica | `> texto` e na linha de baixo `{: .dica }` |
| Caixa de atenção | `> texto` e na linha de baixo `{: .atencao }` |
| Código com cores | bloco com ```` ```js ````, ```` ```python ````, ```` ```css ````... |
| Imagem | coloque em `assets/img/` e use `![descrição](/assets/img/arquivo.png)` |
| Tabela | sintaxe normal de Markdown |

Automático em todo post: tempo de leitura, guia de leitura (índice com 3+ subtítulos, que vira barra lateral em tela larga e barra compacta no celular), barra de progresso, botão "Copiar" no código, links para post anterior/próximo e as tags viram filtros no blog.

### Séries

Para agrupar posts numa série, cadastre a série em `_data/series.yml` e use no cabeçalho do post `series: nome` e `series_order: 1`. A série aparece como **um item só** no blog (com as partes em ordem), cada parte mostra "Parte X de N" e o guia de leitura junta o índice da parte com a lista de partes. O site lembra (no navegador do leitor) quais partes já foram lidas e oferece "Continuar na parte X".

> Datas no futuro não aparecem até chegar o dia. Os dois posts de exemplo podem ser apagados.

## Projetos

Edite `_data/projects.yml`. Cada bloco é um projeto; `featured: true` coloca na página inicial. Campos vazios (`""`) ficam escondidos.

## Publicar no GitHub Pages

1. Crie um repositório e envie todos os arquivos desta pasta para a branch `main`.
2. **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.

## Domínio próprio

1. Em **Settings → Pages → Custom domain**, digite seu domínio (isso cria o arquivo `CNAME`).
2. No `_config.yml`, preencha `url: "https://seudominio.com"`.
3. No DNS do domínio:
   - 4 registros **A** para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` como **CNAME** para `SEU_USUARIO.github.io`
4. Quando propagar, marque **Enforce HTTPS**.

## Ver no seu computador (opcional)

Com Docker:

```powershell
docker run --rm -it -p 4000:4000 -v "${PWD}:/srv/jekyll" jekyll/jekyll:4 jekyll serve --force_polling
```

Depois abra http://localhost:4000

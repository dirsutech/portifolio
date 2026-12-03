# Portfólio

Portfólio estático em HTML, CSS e JS puro — pronto para o GitHub Pages.

## Personalizar
- **Nome, textos, e-mail e redes:** `index.html` (procure por "Seu Nome" e "seuemail@exemplo.com").
- **Projetos:** array `PROJECTS` no topo de `script.js`.
- **Cores:** variáveis em `:root` no topo de `style.css`.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub e envie estes arquivos para a branch `main`.
2. No repositório: **Settings → Pages → Source: Deploy from a branch → main / (root)**.

## Domínio próprio
1. Crie um arquivo `CNAME` (sem extensão) na raiz contendo só o domínio, ex.: `meudominio.com`
   (ou preencha em **Settings → Pages → Custom domain**, que cria o arquivo sozinho).
2. No painel DNS do seu domínio:
   - Domínio raiz (`meudominio.com`): 4 registros **A** apontando para
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: registro **CNAME** apontando para `SEU_USUARIO.github.io`
3. Depois que o DNS propagar, marque **Enforce HTTPS** em Settings → Pages.

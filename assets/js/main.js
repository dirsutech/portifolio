(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ===== Tema claro/escuro ===== */
  const root = document.documentElement;
  $("#themeToggle")?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  /* ===== Menu mobile ===== */
  const burger = $("#burger");
  const navLinks = $("#navLinks");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });
    $$("a", navLinks).forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ===== Nav com fundo ao rolar + barra de progresso ===== */
  const nav = $("#nav");
  const progress = $("#progress");
  const prose = $("#prose");
  const onScroll = () => {
    nav?.classList.toggle("is-scrolled", window.scrollY > 10);
    if (progress && prose) {
      const start = prose.offsetTop;
      const total = prose.offsetHeight - window.innerHeight;
      const pct = Math.min(100, Math.max(0, ((window.scrollY - start + window.innerHeight * 0.3) / Math.max(total, 1)) * 100));
      progress.style.width = pct + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ===== Guia de leitura: índice do post + partes da série num bloco só ===== */
  const reader = $("#reader");
  const readerBox = $("#readerBox");
  const toc = $("#toc");
  const wide = window.matchMedia("(min-width: 1180px)");
  if (reader && readerBox && prose) {
    const headings = $$("h2[id], h3[id]", prose);
    const current = $("#readerCurrent");
    let links = [];

    // Índice do post aparece com 3+ subtítulos.
    if (headings.length >= 3 && toc) {
      $("#tocList").innerHTML = headings
        .map((h) => `<li class="toc--${h.tagName.toLowerCase()}"><a href="#${h.id}">${h.textContent}</a></li>`)
        .join("");
      toc.hidden = false;
      reader.hidden = false;
      links = $$("a", toc);
    }

    // Tela larga: sempre aberto (barra lateral). Estreita: compacto, abre ao tocar.
    const parts = $("#readerParts");
    const syncLayout = () => {
      readerBox.open = wide.matches;
      // Sem índice do post, a lista de partes já aparece aberta.
      if (parts) parts.open = toc ? toc.hidden : true;
    };
    syncLayout();
    wide.addEventListener("change", syncLayout);
    $(".reader__summary", readerBox)?.addEventListener("click", (e) => {
      if (wide.matches) e.preventDefault();
    });
    // No celular, escolher um item fecha o painel.
    reader.addEventListener("click", (e) => {
      if (!wide.matches && e.target.closest(".reader__body a")) readerBox.open = false;
    });

    // Destaca a seção que está sendo lida.
    if (links.length) {
      const spy = () => {
        let active = null;
        for (const h of headings) {
          if (h.getBoundingClientRect().top <= 130) active = h;
          else break;
        }
        const id = active ? "#" + active.id : "";
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
        if (current) current.textContent = active ? active.textContent : "";
      };
      window.addEventListener("scroll", spy, { passive: true });
      spy();
    }
  }

  /* ===== Séries: marca partes lidas e oferece "continuar de onde parou" ===== */
  const READ_KEY = "partsRead";
  let readList = [];
  try { readList = JSON.parse(localStorage.getItem(READ_KEY) || "[]"); } catch { readList = []; }
  const readSet = new Set(readList);
  const paintRead = () => {
    $$("li[data-part]").forEach((li) => li.classList.toggle("is-read", readSet.has(li.dataset.part)));
    // Botões "Começar a ler" viram "Continuar na parte X" quando já há progresso.
    $$("[data-series-cta]").forEach((btn) => {
      const card = $(`[data-series="${btn.dataset.seriesCta}"]`);
      const items = card ? $$("li[data-part]", card) : [];
      if (!items.some((li) => readSet.has(li.dataset.part))) return;
      const next = items.find((li) => !readSet.has(li.dataset.part));
      if (!next) { btn.textContent = "Série concluída ✓ Reler"; return; }
      btn.textContent = `Continuar na parte ${items.indexOf(next) + 1}`;
      const href = next.dataset.href || $("a", next).getAttribute("href");
      const link = btn.tagName === "A" ? btn : btn.closest("a");
      if (link) link.href = href;
    });
  };
  paintRead();
  const part = $("[data-series-part]");
  if (part && prose) {
    const done = () => {
      if (prose.getBoundingClientRect().bottom - window.innerHeight < 200) {
        readSet.add(part.dataset.seriesPart);
        localStorage.setItem(READ_KEY, JSON.stringify([...readSet]));
        paintRead();
        window.removeEventListener("scroll", done);
      }
    };
    window.addEventListener("scroll", done, { passive: true });
  }

  /* ===== Blocos de código: linguagem + botão copiar ===== */
  $$(".prose div.highlighter-rouge").forEach((block) => {
    const lang = [...block.classList].find((c) => c.startsWith("language-"));
    if (lang && lang !== "language-plaintext") {
      const label = document.createElement("span");
      label.className = "code-lang";
      label.textContent = lang.replace("language-", "");
      block.appendChild(label);
    }
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "Copiar";
    btn.addEventListener("click", async () => {
      const code = $("code", block)?.innerText ?? "";
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = "Copiado!";
      } catch {
        btn.textContent = "Erro";
      }
      setTimeout(() => (btn.textContent = "Copiar"), 1500);
    });
    block.appendChild(btn);
  });

  /* ===== Links externos no post abrem em nova aba ===== */
  $$(".prose a[href^='http']").forEach((a) => {
    if (a.hostname !== location.hostname) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  });

  /* ===== Blog: busca + filtro por tag ===== */
  const search = $("#search");
  const tagFilters = $("#tagFilters");
  if (search && tagFilters) {
    const items = $$(".post-item");
    const groups = $$(".year-group");
    const empty = $("#emptyState");
    const params = new URLSearchParams(location.search);
    let activeTag = (params.get("tag") || "").toLowerCase();

    const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

    const apply = () => {
      const q = normalize(search.value.trim());
      let visible = 0;
      const matches = (el, text) => {
        const tags = el.dataset.tags ? el.dataset.tags.split(",") : [];
        return (!activeTag || tags.includes(activeTag)) && (!q || normalize(text).includes(q));
      };
      items.forEach((item) => {
        let show;
        const parts = $$("li[data-part]", item);
        if (parts.length) {
          // Série: filtra parte por parte. Se a busca bate no nome da série, valem todas.
          const head = $(".post-item__link", item).textContent;
          const headHit = !!q && normalize(head).includes(q);
          let any = false;
          parts.forEach((li) => {
            const ok = matches(li, headHit ? head : li.textContent);
            li.classList.toggle("is-hidden", !ok);
            if (ok) any = true;
          });
          show = any;
        } else {
          show = matches(item, item.textContent);
        }
        item.classList.toggle("is-hidden", !show);
        if (show) visible++;
      });
      groups.forEach((g) => g.classList.toggle("is-hidden", !$(".post-item:not(.is-hidden)", g)));
      if (empty) empty.hidden = visible > 0;
      $$(".filter", tagFilters).forEach((b) => b.classList.toggle("is-active", b.dataset.tag === activeTag));
    };

    tagFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      activeTag = btn.dataset.tag;
      const url = new URL(location.href);
      activeTag ? url.searchParams.set("tag", activeTag) : url.searchParams.delete("tag");
      history.replaceState(null, "", url);
      apply();
    });
    search.addEventListener("input", apply);
    apply();
  }

  /* ===== Projetos: filtro por categoria ===== */
  const projectFilters = $("#projectFilters");
  if (projectFilters) {
    projectFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      $$(".filter", projectFilters).forEach((b) => b.classList.toggle("is-active", b === btn));
      const f = btn.dataset.filter;
      $$("#projects .card").forEach((card) =>
        card.classList.toggle("is-hidden", f !== "all" && card.dataset.category !== f)
      );
    });
  }
})();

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

  /* ===== Índice automático do post (aparece com 3+ títulos) ===== */
  const toc = $("#toc");
  if (toc && prose) {
    const headings = $$("h2[id], h3[id]", prose);
    if (headings.length >= 3) {
      $("#tocList").innerHTML = headings
        .map((h) => `<li class="toc--${h.tagName.toLowerCase()}"><a href="#${h.id}">${h.textContent}</a></li>`)
        .join("");
      toc.hidden = false;
      if (window.innerWidth > 760) toc.open = true;
    }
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
      items.forEach((item) => {
        const tags = item.dataset.tags ? item.dataset.tags.split(",") : [];
        const matchTag = !activeTag || tags.includes(activeTag);
        const matchText = !q || normalize(item.textContent).includes(q);
        const show = matchTag && matchText;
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

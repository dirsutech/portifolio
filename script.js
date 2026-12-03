// ===== Edite seus projetos aqui =====
const PROJECTS = [
  {
    title: "Projeto Um",
    desc: "Aplicação web responsiva com foco em performance e acessibilidade.",
    tags: ["HTML", "CSS", "JS"],
    category: "web",
    emoji: "🌐",
    color: "#7c5cff",
    demo: "#",
    code: "#",
  },
  {
    title: "Projeto Dois",
    desc: "Dashboard interativo com gráficos e consumo de API REST.",
    tags: ["React", "API"],
    category: "web",
    emoji: "📊",
    color: "#22d3ee",
    demo: "#",
    code: "#",
  },
  {
    title: "Projeto Três",
    desc: "App mobile para organizar tarefas do dia a dia.",
    tags: ["React Native"],
    category: "app",
    emoji: "📱",
    color: "#f472b6",
    demo: "#",
    code: "#",
  },
  {
    title: "Projeto Quatro",
    desc: "Identidade visual e protótipo de interface para uma startup.",
    tags: ["Figma", "UI/UX"],
    category: "design",
    emoji: "🎨",
    color: "#f59e0b",
    demo: "#",
    code: "#",
  },
  {
    title: "Projeto Cinco",
    desc: "API com autenticação e banco de dados relacional.",
    tags: ["Node.js", "SQL"],
    category: "web",
    emoji: "⚙️",
    color: "#10b981",
    demo: "#",
    code: "#",
  },
  {
    title: "Projeto Seis",
    desc: "Landing page animada para lançamento de produto.",
    tags: ["HTML", "CSS"],
    category: "design",
    emoji: "🚀",
    color: "#ef4444",
    demo: "#",
    code: "#",
  },
];

const ROLES = ["Front-end", "Full-stack", "Web", "Criativo"];

// ===== Render dos projetos =====
const grid = document.getElementById("projects");
grid.innerHTML = PROJECTS.map(
  (p) => `
  <article class="card reveal" data-category="${p.category}">
    <div class="card__thumb" style="background:linear-gradient(135deg, ${p.color}33, ${p.color}11)">${p.emoji}</div>
    <div class="card__body">
      <h3 class="card__title">${p.title}</h3>
      <p class="card__desc">${p.desc}</p>
      <div class="card__tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="card__links">
        <a href="${p.demo}" target="_blank" rel="noopener">Ver demo →</a>
        <a href="${p.code}" target="_blank" rel="noopener">Código</a>
      </div>
    </div>
  </article>`
).join("");

// ===== Filtros =====
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    grid.querySelectorAll(".card").forEach((card) => {
      card.classList.toggle("is-hidden", f !== "all" && card.dataset.category !== f);
    });
  });
});

// ===== Tema claro/escuro =====
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.dataset.theme = savedTheme;
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

// ===== Menu mobile =====
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// ===== Nav com fundo ao rolar + link ativo =====
const nav = document.getElementById("nav");
const sections = document.querySelectorAll("main section[id]");
const onScroll = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 20);
  let current = "";
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.classList.toggle("is-active", a.getAttribute("href") === `#${current}`)
  );
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Animação ao aparecer + contadores =====
const animateCount = (el) => {
  const target = +el.dataset.count;
  let n = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const tick = () => {
    n = Math.min(target, n + step);
    el.textContent = n;
    if (n < target) requestAnimationFrame(tick);
  };
  tick();
};

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-visible");
      e.target.querySelectorAll("[data-count]").forEach(animateCount);
      io.unobserve(e.target);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 6) * 60}ms`;
  io.observe(el);
});

// ===== Efeito de digitação =====
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;
(function type() {
  const word = ROLES[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (deleting && c > 0) c--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1400); }
  else { deleting = false; r = (r + 1) % ROLES.length; }
  setTimeout(type, deleting ? 50 : 100);
})();

// ===== Ano no rodapé =====
document.getElementById("year").textContent = new Date().getFullYear();

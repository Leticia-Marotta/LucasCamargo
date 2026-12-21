const PROJETOS = [
  {
    id: "250040769",
    titulo: "Copo personalizado - Fortaleza EC",
    categoria: "Produtos",
  },
  { id: "114356563", titulo: "Projeto 2", categoria: "Designs" },
  {
    id: "114355687",
    titulo: "Notas, passagens, poemas",
    categoria: "Livros",
  },
  {
    id: "67711435",
    titulo: "Interstícios",
    categoria: "Livros",
  },
  { id: "114355027", titulo: "Oka Caburé", categoria: "Identidade visual" },
  {
    id: "114900307",
    titulo: "Territórios Populares",
    categoria: "Identidade visual",
  },
];

const EMAIL = "";

const grade = document.querySelector(".grade");
const filtros = document.querySelector(".filtros");

function criarCartao({ id, titulo, categoria }) {
  const cartao = document.createElement("article");
  cartao.className = "projeto";
  cartao.dataset.categoria = categoria;

  const quadro = document.createElement("iframe");
  quadro.title = `${titulo} no Behance`;
  quadro.loading = "lazy";
  quadro.allowFullscreen = true;
  quadro.allow = "clipboard-write";
  quadro.referrerPolicy = "strict-origin-when-cross-origin";
  quadro.src = `https://www.behance.net/embed/project/${id}?ilo0=1`;

  const nome = document.createElement("h3");
  nome.textContent = titulo;

  cartao.append(quadro, nome);
  return cartao;
}

grade.append(...PROJETOS.map(criarCartao));

const categorias = [...new Set(PROJETOS.map((p) => p.categoria))];

if (categorias.length > 1) {
  filtros.hidden = false;
  ["Todos", ...categorias].forEach((nome) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = nome;
    botao.setAttribute("aria-pressed", String(nome === "Todos"));
    botao.addEventListener("click", () => {
      filtros
        .querySelectorAll("button")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
      grade.querySelectorAll(".projeto").forEach((c) => {
        c.hidden = nome !== "Todos" && c.dataset.categoria !== nome;
      });
    });
    filtros.append(botao);
  });
}

// Menu no celular
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav-menu");

function abrirMenu(aberto) {
  nav.classList.toggle("active", aberto);
  hamburger.setAttribute("aria-expanded", String(aberto));
}

hamburger.addEventListener("click", () =>
  abrirMenu(!nav.classList.contains("active")),
);
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) abrirMenu(false);
});

if (EMAIL) {
  const link = document.querySelector(".email");
  link.href = `mailto:${EMAIL}`;
  link.hidden = false;
}

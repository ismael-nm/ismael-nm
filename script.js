// Edit this list to add, remove, or change projects.
// Images can be local files (e.g. "images/project-1.jpg") or full URLs.
const projects = [
  {
    title: "Project One",
    year: 2025,
    category: "Design",
    image: "https://picsum.photos/seed/one/800/600",
    description: "A short description of the project, the brief, and what you made."
  },
  {
    title: "Project Two",
    year: 2025,
    category: "Photography",
    image: "https://picsum.photos/seed/two/800/600",
    description: "A short description of the project, the brief, and what you made."
  },
  {
    title: "Project Three",
    year: 2024,
    category: "Web",
    image: "https://picsum.photos/seed/three/800/600",
    description: "A short description of the project, the brief, and what you made.",
    link: "https://example.com"
  },
  {
    title: "Project Four",
    year: 2024,
    category: "Design",
    image: "https://picsum.photos/seed/four/800/600",
    description: "A short description of the project, the brief, and what you made."
  },
  {
    title: "Project Five",
    year: 2023,
    category: "Photography",
    image: "https://picsum.photos/seed/five/800/600",
    description: "A short description of the project, the brief, and what you made."
  },
  {
    title: "Project Six",
    year: 2023,
    category: "Web",
    image: "https://picsum.photos/seed/six/800/600",
    description: "A short description of the project, the brief, and what you made."
  }
];

const grid = document.getElementById("project-grid");
const filters = document.getElementById("filters");
const dialog = document.getElementById("project-dialog");
const dialogBody = document.getElementById("dialog-body");

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  for (const child of children) node.append(child);
  return node;
}

function renderGrid(category) {
  grid.replaceChildren();
  projects
    .filter((p) => category === "All" || p.category === category)
    .forEach((project) => {
      const card = el("button", { className: "card", type: "button" }, [
        el("div", { className: "thumb" }, [
          el("img", { src: project.image, alt: project.title, loading: "lazy" })
        ]),
        el("h3", { textContent: project.title }),
        el("p", { textContent: `${project.category} · ${project.year}` })
      ]);
      card.addEventListener("click", () => openProject(project));
      grid.append(card);
    });
}

function renderFilters() {
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  categories.forEach((category, i) => {
    const button = el("button", { type: "button", textContent: category });
    button.setAttribute("aria-pressed", i === 0 ? "true" : "false");
    button.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      renderGrid(category);
    });
    filters.append(button);
  });
}

function openProject(project) {
  const children = [
    el("img", { src: project.image, alt: project.title }),
    el("h2", { textContent: project.title }),
    el("p", { className: "meta", textContent: `${project.category} · ${project.year}` }),
    el("p", { textContent: project.description })
  ];
  if (project.link) {
    children.push(el("p", {}, [
      el("a", { href: project.link, target: "_blank", rel: "noopener", textContent: "View project ↗" })
    ]));
  }
  dialogBody.replaceChildren(...children);
  dialog.showModal();
}

document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});

document.getElementById("year").textContent = new Date().getFullYear();

renderFilters();
renderGrid("All");

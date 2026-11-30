/* ==========================================================================
   script.js: shared by every page.

   1. PROJECTS: the list of projects shown on the Home and Work pages.
      To add, remove or reorder a project, edit this list. Nothing else
      needs to change.
   2. The code that draws the project tiles.
   3. The code that opens About as an overlay.
   ========================================================================== */


/* ---------- 1. Projects --------------------------------------------------

   Each project has:
     title     the name shown under the tile
     tags      the small grey text under the title (a list of words)
     image     path or URL of the thumbnail, e.g. "images/my-project.jpg".
               Leave it as "" to show a gray placeholder.
     video     (optional) path to a looping video to use instead of the image
     page      (optional) the project's own page, e.g. "projects/my-project.html".
               Leave it as "" and the tile is not clickable yet.
     home      true = also show this project on the Home page
     cargoSet  the Cargo set ID this tile came from, kept so you can match it
               to the old site. You can delete it once you've filled in the rest.

   The Cargo code only had set IDs, not the titles or images, so every
   project below is a placeholder. They are in the same order as on the
   Cargo Work page.
   ------------------------------------------------------------------------- */

const PROJECTS = [
  { title: "UCLA School of the Arts and Architecture",  tags: ["Design and Illustrations"], image: "", page: "/projects/soaa/index.html", home: true,  cargoSet: "L2710729009" },
  { title: "Climate Justice Conversations",  tags: ["Branding and Identity"], image: "", page: "/projects/climatejustice.html", home: true,  cargoSet: "E2977770204" },
  { title: "Munchmals",  tags: ["Packaging and concept"], image: "", page: "/projects/munchmals.html", home: true,  cargoSet: "Z2860077452" },
  { title: "Fowler Museum",  tags: ["Tag"], image: "", page: "/projects/soaa/fowler.html", home: false, cargoSet: "H3382634283" },
  { title: "Nikolausstadt",  tags: ["Narrative and Worldbuilding"], image: "", page: "/projects/nikolausstadt.html", home: true,  cargoSet: "G1424907104" },
  { title: "Momento x HOLOGSTAR",  tags: ["Photo Direction"], image: "", page: "/projects/momento.html", home: false, cargoSet: "D0281336275" },
  { title: "Cobble",  tags: ["Visual Design"], image: "", page: "/projects/cobble.html", home: false, cargoSet: "F1939532521" },
  { title: "SSTARRYYY",  tags: ["Motion Design"], image: "", page: "/projects/sstarryyy.html", home: false, cargoSet: "L1200468446" },
  { title: '"Save As..." Digital Exhibition',  tags: ["Web Design"], image: "", page: "/projects/saveas.html", home: false, cargoSet: "R1917593182" },
  { title: "The Modern Western World", tags: ["Concept Product"], image: "", page: "/projects/tmww.html", home: false, cargoSet: "U2717923769" },
  { title: "Bruin Bean", tags: ["Concept Identity"], image: "", page: "/projects/bruinbean.html", home: false, cargoSet: "H3903400943" },
  { title: "Captcha Tour 2022", tags: ["Visual Design"], image: "", page: "/projects/captchatour.html", home: false, cargoSet: "Y1693420948" }
];


/* ---------- 2. Project tiles ---------------------------------------------

   Any element with class "project-grid" is filled with tiles.
   data-show="home" shows only projects marked home: true;
   data-show="all" shows every project.
   ------------------------------------------------------------------------- */

function makeTile(project) {
  // A tile is a link if the project has a page, otherwise a plain box.
  const tile = document.createElement(project.page ? "a" : "div");
  tile.className = "tile";
  if (project.page) tile.href = project.page;

  let media;
  if (project.video) {
    media = document.createElement("video");
    Object.assign(media, { src: project.video, autoplay: true, loop: true, muted: true, playsInline: true });
  } else if (project.image) {
    media = document.createElement("img");
    Object.assign(media, { src: project.image, alt: project.title, loading: "lazy" });
  } else {
    media = document.createElement("span");
    media.className = "placeholder";
  }

  const title = document.createElement("span");
  title.className = "tile-title";
  title.textContent = project.title;

  const tags = document.createElement("span");
  tags.className = "tile-tags";
  tags.textContent = (project.tags || []).join(", ");

  tile.append(media, title, tags);
  return tile;
}

document.querySelectorAll(".project-grid").forEach((grid) => {
  const homeOnly = grid.dataset.show === "home";
  PROJECTS
    .filter((p) => !homeOnly || p.home)
    .forEach((p) => grid.append(makeTile(p)));
});


/* ---------- 3. About overlay ---------------------------------------------

   Links with data-overlay open that page's .overlay-content on top of the
   current page, like the Cargo overlay. If that doesn't work (for example
   when a file is opened straight from your computer), the link just goes
   to the page as normal.
   ------------------------------------------------------------------------- */

document.querySelectorAll("a[data-overlay]").forEach((link) => {
  link.addEventListener("click", async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error(response.status);
      const doc = new DOMParser().parseFromString(await response.text(), "text/html");
      const content = doc.querySelector(".overlay-content");
      if (!content) throw new Error("no .overlay-content");
      openOverlay(content);
    } catch {
      window.location.href = link.href;
    }
  });
});

function openOverlay(content) {
  const dialog = document.createElement("dialog");
  dialog.className = "overlay";
  dialog.append(document.importNode(content, true));
  document.body.append(dialog);

  const close = () => dialog.close();
  dialog.querySelectorAll("[data-close]").forEach((el) =>
    el.addEventListener("click", (e) => { e.preventDefault(); close(); })
  );
  dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });
  dialog.addEventListener("close", () => dialog.remove());

  dialog.showModal();
}

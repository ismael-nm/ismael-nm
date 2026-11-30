/* ==========================================================================
   script.js: shared by every page.

   1. PROJECTS: the list of projects shown on the Home and Work pages,
      plus smaller lists for the SOAA, Bien Poco Mexicano and Photography
      pages. To add, remove or reorder a tile, edit these lists.
   2. The code that draws the project tiles.
   3. The code that opens About as an overlay.
   4. The code that lays out justified photo rows.
   5. The click-to-enlarge photo overlay.
   ========================================================================== */


/* ---------- 1. Projects --------------------------------------------------

   Each project has:
     title     the name shown under the tile
     tags      the small grey text under the title (a list of words)
     image     path or URL of the thumbnail, e.g. "images/my-project.webp".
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
  { title: "UCLA School of the Arts and Architecture",  tags: ["Design and Illustrations"], image:"", video: "/img/thumbnails/arts_banner.mp4", page: "/projects/soaa/index.html", home: true,  cargoSet: "L2710729009" },
  { title: "Climate Justice Conversations",  tags: ["Branding and Identity"], image: "/img/thumbnails/cjc_banner.webp", page: "/projects/climatejustice.html", home: true,  cargoSet: "E2977770204" },
  { title: "Munchmals",  tags: ["Packaging and concept"], image: "/img/thumbnails/mm_banner.webp", page: "/projects/munchmals.html", home: true,  cargoSet: "Z2860077452" },
  { title: "Fowler Museum",  tags: [""], image: "/img/thumbnails/fowler_banner.webp", page: "/projects/soaa/fowler.html", home: false, cargoSet: "H3382634283" },
  { title: "Nikolausstadt",  tags: ["Narrative and Worldbuilding"], image: "/img/thumbnails/nks_banner.webp", page: "/projects/nikolausstadt.html", home: true,  cargoSet: "G1424907104" },
  { title: "Memento x HOLOGSTAR",  tags: ["Photo Direction"], image: "/img/thumbnails/memento_banner.webp", page: "/projects/momento.html", home: false, cargoSet: "D0281336275" },
  { title: "Cobble",  tags: ["Visual Design"], image: "/img/thumbnails/cobble_banner.webp", page: "/projects/cobble.html", home: false, cargoSet: "F1939532521" },
  { title: "SSTARRYYY",  tags: ["Motion Design"], image: "", video: "/img/thumbnails/sstarryyy_banner.mp4", page: "/projects/sstarryyy.html", home: false, cargoSet: "L1200468446" },
  { title: '"Save As..." Digital Exhibition',  tags: ["Web Design"], image: "/img/thumbnails/saveas_banner.webp", page: "/projects/saveas.html", home: false, cargoSet: "R1917593182" },
  { title: "The Modern Western World", tags: ["Concept Product"], image: "/img/thumbnails/tmww_banner.webp", page: "/projects/tmww.html", home: false, cargoSet: "U2717923769" },
  { title: "Bruin Bean", tags: ["Concept Identity"], image: "/img/thumbnails/bruinbean_banner.webp", page: "/projects/bruinbean.html", home: false, cargoSet: "H3903400943" },
  { title: "Captcha Tour 2022", tags: ["Visual Design"], image: "", page: "/projects/captchatour.html", home: false, cargoSet: "Y1693420948" }
];


/* Smaller lists of tiles for section pages. Same fields as above. */

// Tiles on the UCLA School of the Arts and Architecture page
const SOAA_PROJECTS = [
  { title: "Mapping UCLA Arts",       tags: ["Illustration"],        image: "/img/soaa/aa_book_mocked.webp", page: "/projects/soaa/mappingsoaa.html",    cargoSet: "I0045892122" },
  { title: "Media Guides",            tags: ["Templates"],           image: "/img/soaa/display-1.webp", page: "/projects/soaa/mediaguides.html",    cargoSet: "O3140659118" },
  { title: "Summer Programs Identity", tags: ["Identity"],           image: "/img/thumbnails/ss_id.png", page: "/projects/soaa/summersessions.html", cargoSet: "E1354575527" },
  { title: "Winter Holiday Postcards", tags: ["Motion Graphics"],    image: "", video: "/img/soaa/holiday-postcard-2.mp4", page: "/projects/soaa/holidays.html",       cargoSet: "K0320270589" },
  // Fowler is also in PROJECTS above, so it shows on both grids
  { title: "Fowler Museum",           tags: [""],                 image: "/img/thumbnails/fowler_banner.webp", page: "/projects/soaa/fowler.html" }
];

// Tiles on the Bien Poco Mexicano page
const BIENPOCO_PROJECTS = [
  { title: "Bien Poco Mexicano",                      tags: ["Printmaking"],  image: "", page: "/projects/bienpocomexicano/print.html" },
  { title: "Mexican Signs no. 1-5",                   tags: ["Sculpture"],    image: "", page: "/projects/bienpocomexicano/signs.html" },
  { title: "Mexican-American Flag Reconstruction",    tags: ["Textile"],      image: "", page: "/projects/bienpocomexicano/flag.html" },
  { title: "How Much Mexican Are You?",               tags: ["Posters"],      image: "", page: "/projects/bienpocomexicano/posters.html" },
  { title: "Papeles Picado no. 1-5",                  tags: ["Laser cut"],    image: "", page: "/projects/bienpocomexicano/papelespicado.html" }
];

// Tiles on the Photography page
const PHOTOGRAPHY = [
  { title: "Portraits", tags: [], image: "/img/photography/portraits/20250319-IMG_7341.webp", page: "/photography/portraits.html", cargoSet: "E1832202038" },
  { title: "Events",    tags: [], image: "/img/photography/events/20250508-IMG_8910-Enhanced-NR.webp", page: "/photography/events.html",    cargoSet: "T3022056374" }
];

// Which list each data-list="..." name points to
const LISTS = {
  work: PROJECTS,
  soaa: SOAA_PROJECTS,
  bienpoco: BIENPOCO_PROJECTS,
  photography: PHOTOGRAPHY
};


/* ---------- 2. Project tiles ---------------------------------------------

   Any element with class "project-grid" is filled with tiles.
     data-list="soaa"    which list to use (see LISTS above; default "work")
     data-show="home"    only projects marked home: true
     data-exclude="/projects/soaa/mappingsoaa.html"
                         leave out one page (e.g. the page you're on, for
                         an "Other projects" grid)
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
  const list = LISTS[grid.dataset.list || "work"] || [];
  const homeOnly = grid.dataset.show === "home";
  list
    .filter((p) => !homeOnly || p.home)
    .filter((p) => p.page !== grid.dataset.exclude)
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


/* ---------- 4. Justified photo rows --------------------------------------

   Gives each photo in a .justify gallery its shape (--ar = width / height)
   so styles.css can lay the rows out. It uses the width/height written on
   the <img>, or the real size once the photo has loaded.
   ------------------------------------------------------------------------- */

document.querySelectorAll(".justify > img, .justify > video").forEach((media) => {
  const setShape = (w, h) => { if (w && h) media.style.setProperty("--ar", w / h); };

  setShape(media.getAttribute("width"), media.getAttribute("height"));

  if (media.tagName === "IMG") {
    const fromFile = () => setShape(media.naturalWidth, media.naturalHeight);
    if (media.complete) fromFile(); else media.addEventListener("load", fromFile);
  } else {
    media.addEventListener("loadedmetadata", () => setShape(media.videoWidth, media.videoHeight));
  }
});


/* ---------- 5. Click-to-enlarge overlay ----------------------------------

   Put data-lightbox on any element, and clicking an image inside it opens
   a large view. ← / → or the arrow buttons step through the images in that
   element; Esc, the × button or a click outside the photo closes it.
   ------------------------------------------------------------------------- */

document.querySelectorAll("[data-lightbox]").forEach((group) => {
  const images = [...group.querySelectorAll("img")];
  images.forEach((img, i) => img.addEventListener("click", () => openLightbox(images, i)));
});

function openLightbox(images, start) {
  let index = start;

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML = `
    <img class="lightbox-image" alt="">
    <button class="lightbox-close" type="button" aria-label="Close">&times;</button>
    <button class="lightbox-prev" type="button" aria-label="Previous photo">&larr;</button>
    <button class="lightbox-next" type="button" aria-label="Next photo">&rarr;</button>
    <p class="lightbox-count"></p>`;
  document.body.append(dialog);

  const big = dialog.querySelector(".lightbox-image");
  const count = dialog.querySelector(".lightbox-count");

  function show(i) {
    index = (i + images.length) % images.length;   // wrap around at either end
    big.src = images[index].currentSrc || images[index].src;
    big.alt = images[index].alt;
    count.textContent = `${index + 1} / ${images.length}`;
  }

  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
  dialog.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  dialog.addEventListener("close", () => dialog.remove());

  show(start);
  dialog.showModal();
}

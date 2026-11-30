# Editing the site

The site is plain HTML, CSS and JavaScript with no build step. Edit a file, commit it, and the change goes live.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page: projects marked `home: true` in `script.js` |
| `about.html` | The About text. It opens as an overlay when you click ABOUT, and also works as a page on its own |
| `contact.html` | Placeholder (there was no Cargo code for it) |
| `projects/index.html` | "More work": every project in `PROJECTS` |
| `projects/*.html` | One page per project |
| `projects/soaa/` | The UCLA School of the Arts and Architecture page (`index.html`) and its sub-projects |
| `projects/bienpocomexicano/` | The Bien Poco Mexicano page (`index.html`) and its five pieces. Nothing links here yet, on purpose |
| `photography/` | The Photography page (`index.html`), Portraits and Events |
| `projects/_template.html` | A blank project page to copy |
| `styles.css` | All the styling. Colours, fonts and sizes are variables at the top |
| `script.js` | The lists of tiles, and the code for the tiles and the About overlay |

## Images

Every gray box is a `<span class="placeholder"></span>` standing in for an image or video. To swap one in:

```html
<span class="placeholder"></span>
```
becomes
```html
<img src="/img/climatejustice/poster-1.webp" alt="Climate Justice Conversations poster">
```
or, for a looping video:
```html
<video src="/img/nikolausstadt/turntable.mp4" autoplay loop muted playsinline></video>
```

Keep files web-sized: about 2,000 px on the long side (1,200 px for tile thumbnails), saved as WebP or JPEG, under ~500 KB each. Use MP4 instead of GIF or .mov for anything that moves (most browsers other than Safari can't play .mov).

Start paths with `/img/...`. That way the same path works from any folder. (Preview with a local server, such as VS Code's Live Server, rather than double-clicking the file.)

To add tile thumbnails, set `image: "/img/..."` on the project in `script.js`.

## Building blocks for project pages

| Class | What it does |
| --- | --- |
| `<div class="hero">` | The big image at the top |
| `<div class="meta page-headers">` | The row of facts (role, year, tools). Each `<div>` inside is a column |
| `<div class="section">` | A bold label on the left with text on the right. Add `wide-text` to give the text more room |
| `<div class="narrow">` | A centered, narrower block of text |
| `<div class="gallery">` | A stack of images. Add `cols-2` or `cols-3` for a grid. Put `wide` on an item to make it fill the whole row |
| `<figure>` + `<figcaption>` | An image with a caption under it |
| `<div class="slideshow">` | A row of images you swipe or scroll sideways |
| `<div class="justify">` | Photos in full-width rows of equal height, like Cargo's "justify" gallery. Change `--row-height` in `styles.css` to make rows taller or shorter |
| `data-lightbox` | Add this to any gallery (e.g. `<div class="justify" data-lightbox>`) so clicking an image opens it large, with arrows to step through |
| `<a class="back" href="index.html">← Back</a>` | A back link |
| `<div class="project-grid" data-list="soaa">` | A grid of tiles from a list in `script.js` (`work`, `soaa`, `bienpoco`, `photography`) |

## What the Cargo code became

| Cargo | Here |
| --- | --- |
| first `<gallery-grid columns="1">` on a page | `<div class="hero">` |
| `<column-set>` of `page-headers` (role / year / tools) | `<div class="meta page-headers">` |
| `<column-set>` with a header and a paragraph | `<div class="section">` |
| `<column-unit span="3">` / `span="6"` / `span="3"` | `<div class="narrow">` |
| `<gallery-grid>`, `<gallery-justify>` | `<div class="gallery cols-…">` (`grid-span` items became `wide`) |
| `<gallery-slideshow>` | `<div class="slideshow">` |
| `<media-item hash="…">` | `<span class="placeholder"></span>` until the image is in `/img/` |
| `<gallery-grid thumbnail-index="set:…">` | `<div class="project-grid" data-list="…">` |
| `<text-icon icon="…arrow">` | the arrow character itself (→ ← ↗) |
| `<embed src="…">` | `<iframe class="embed" src="…">` |
| `<br><br>` between paragraphs | separate `<p>` tags |

## Fonts

The Cargo site used **Diatype Variable** and **urbane**. Neither one is loaded yet, so the site falls back to Helvetica or Arial. To get them back, add their font links to the `<head>` of each page (for example, an Adobe Fonts kit for urbane).

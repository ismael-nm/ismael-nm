# Editing the site

Plain HTML, CSS and JavaScript. No build step: edit a file, commit, and it's live.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page: the projects marked `home: true` in a 2-column grid |
| `work.html` | "More work": every project in a 3-column grid |
| `about.html` | About text. Opens as an overlay when you click ABOUT, and also works as its own page |
| `contact.html`, `photography.html` | Placeholders until those Cargo pages come over |
| `projects/_template.html` | Copy this to make a project page |
| `styles.css` | All styling. Colours, fonts and widths are variables at the top |
| `script.js` | The project list (`PROJECTS`) and the code for the tiles and the overlay |

## Common edits

- **Add or change a project tile:** edit the `PROJECTS` list at the top of `script.js`.
  Set `image` to a file such as `images/my-project.jpg`. Leave it as `""` and a gray placeholder shows instead.
- **Add a project page:** copy `projects/_template.html` to `projects/my-project.html`, fill it in,
  then set `page: "projects/my-project.html"` on that project in `script.js`.
- **Change a colour or font:** edit the variables under "Settings" at the top of `styles.css`.
- **Change the menu:** the header is copied into each page, so change it in every `.html` file.

## Bringing over another Cargo page

Cargo code uses its own tags. This is what each one becomes here:

| Cargo | Here |
| --- | --- |
| `<column-set>` / `<column-unit>` | `<div class="split">` (two columns) or `<div class="project-grid cols-2">` |
| `<gallery-grid thumbnail-index="set:…">` | a `<div class="project-grid" data-show="all">`, filled from `PROJECTS` |
| `<media-item hash="…">` | `<img src="images/…">`, or `<span class="placeholder"></span>` until you have the file |
| `<br><br>` between paragraphs | separate `<p>` tags |
| `rel="close-overlay"` | `data-close` |
| `[id="B2054311015"] …` page styles | dropped. The shared classes in `styles.css` cover them |

## Fonts

The Cargo site used **Diatype Variable** and **urbane**. Neither is loaded yet, so the site falls back to Helvetica or Arial.
To get them back, add their font links (for example an Adobe Fonts kit for urbane) to the `<head>` of each page.

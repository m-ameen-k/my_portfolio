# Muhammed Ameen K — Portfolio

Personal portfolio for Muhammed Ameen K, a Computer Science student at the University of the People, based in Kozhikode, Kerala, India, aiming to become a Forward Deployed Engineer.

**Live:** https://m-ameen-k.github.io/my_portfolio/

## Stack

Static site with no build step and no frameworks: plain HTML, CSS and JavaScript.

- **Fonts:** Manrope via Google Fonts, with a system font fallback if the request fails.
- **3D field:** a small 3D lattice drawn with Canvas 2D in `script.js`. It is fixed behind the whole page, above the page background and below every section, and stays alive while you scroll between sections. No 3D library, no WebGL and no network requests. It pauses only in hidden tabs, caps pixel density, and shows one still frame under `prefers-reduced-motion`. Drag on empty areas to rotate it; a mouse pointer tilts it and moves a soft light. Touch drags rotate it, with no cursor effects. Empty areas pass pointer events through to the field with CSS, so text and cards keep their own cursor. Hidden moments have no labels: click the logo dot for a shooting star, click the MK monogram for a ripple in the lattice, or type `kozhikode` for a short shower.
- **Motion:** scroll reveals, a slight tilt and a live sheen that follow the pointer on skill and contact panels, and image zoom on case previews. All are off under `prefers-reduced-motion`.
- **Cursors:** default arrow on text and empty areas, pointer hand only on links and buttons, grab/grabbing only on the 3D field. No visible hints explain any interaction.
- **Accessibility:** skip link, semantic headings, visible focus rings, labelled nav and quick-facts panel, alt text on every preview image.
- **SEO:** title, meta description, canonical URL, Open Graph and Twitter tags, inline SVG favicon and Person JSON-LD.

## Sections

- Hero with a one-line pitch and quick facts (the 3D field runs behind the whole page)
- Work: four case studies with real previews: Deeds, WireMirror, Baith Al Hikma and Learning tools
- Skills grouped by area (front end, back end, mobile, tools), each linked to the project that proves it
- About with a short "Now" line, education and experience
- Contact links: email, LinkedIn and GitHub

## Assets

All previews are stored in `assets/` and served from this site (no hotlinks).

| File | Source | Size |
| --- | --- | --- |
| `deeds-today.webp` | Deeds app, Today screen, captured from the release build on the Waydroid test phone | ~34 KB |
| `deeds-prayers.webp` | Deeds app, Today prayer cards with the sky art | ~33 KB |
| `deeds-dashboard.webp` | Deeds app, Dashboard for the current week | ~19 KB |
| `wiremirror-phone.webp` | WireMirror phone app (debug build) on the Waydroid test phone | ~25 KB |
| `wiremirror-tv.webp` | WireMirror TV app ready screen (debug build) on the Android TV emulator | ~30 KB |
| `baith-dashboard.webp` | Baith Al Hikma dashboard with its built-in sample data | ~36 KB |
| `learning-tools.svg` | Terminal session using the real output of the Python prayer tool in `~/Projects/todo/app.py` | ~4 KB |

## Project facts

The numbers in the case studies come from each project's README and test runs:

- **Deeds:** 38 tests (`flutter test` in `~/Projects/deeds-app`), three languages.
- **WireMirror:** 55 protocol unit tests; 87 ms average and 305 ms worst on the emulator test rig (1280×720, 30 fps, 4 Mbps, 940 frames), as recorded in the WireMirror README.
- **Baith Al Hikma:** 103 tests (`npm test` in `~/Projects/library-system`), local Node server with SQLite.
- **Learning tools:** real output from `~/Projects/todo/app.py`.

The case-study links are honest: none of the four projects has a public demo or public code yet, so the page says so instead of adding a link. Update the page and this list together when a project changes.

## Local setup

Open `index.html` directly, or serve the folder:

```bash
git clone https://github.com/m-ameen-k/my_portfolio.git
cd my_portfolio
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. No build step and no API keys are needed.

## Adding a résumé PDF

There is no résumé file in this repository yet, so the site has no download button. To add one:

1. Put the real PDF in this folder as `resume.pdf`.
2. Add a link in `index.html` where you want it, for example in the hero actions:

```html
<a class="btn ghost" href="resume.pdf" download>Download résumé (PDF)</a>
```

Update the README when the file exists.

## Deployment

Static site, deployed with GitHub Pages from this repository by `.github/workflows/pages.yml` on every push to `main`.

## License

MIT — see [LICENSE](LICENSE).

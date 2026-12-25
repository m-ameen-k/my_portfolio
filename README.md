# Muhammed Ameen K — Portfolio

Personal portfolio for Muhammed Ameen K, a Computer Science student at the University of the People, based in Kannur, Kerala, India, aiming to become a Forward Deployed Engineer.

**Live:** https://m-ameen-k.github.io/my_portfolio/

## Stack

Static site with no build step and no frameworks: plain HTML, CSS and JavaScript.

- **Fonts:** Manrope via Google Fonts, with a system font fallback if the request fails.
- **3D field:** a small 3D lattice drawn with Canvas 2D in `script.js`. No 3D library, no WebGL and no network requests. It pauses off screen and in hidden tabs, caps pixel density, and shows one still frame under `prefers-reduced-motion`. Drag on the field to rotate it; a mouse pointer tilts it and moves a soft light. Touch drags rotate it, with no cursor effects.
- **Motion:** scroll reveals, hover lift, a live sheen on cards and image zoom on hover. All are off under `prefers-reduced-motion`.
- **Cursors:** default arrow on text and empty areas, pointer hand only on links and buttons, grab/grabbing only on the 3D field.
- **Accessibility:** skip link, semantic headings, visible focus rings, labelled nav and quick-facts panel, alt text on every preview image.
- **SEO:** title, meta description, canonical URL, Open Graph and Twitter tags, inline SVG favicon and Person JSON-LD.

## Sections

- Hero with name, career target, quick facts and the interactive 3D field
- Projects, each with a real preview: Deeds, WireMirror, Baith Al Hikma and learning tools
- Skills grouped by type
- About, education and experience
- Contact links: email, LinkedIn and GitHub

## Assets

All previews are stored in `assets/` and served from this site (no hotlinks).

| File | Source | Size |
| --- | --- | --- |
| `deeds-today.webp` | Deeds app screenshot, cropped to the phone area | ~13 KB |
| `deeds-today-prayers.webp` | Deeds app screenshot, cropped to the phone area | ~13 KB |
| `deeds-settings-malayalam.webp` | Deeds app screenshot, cropped to the phone area | ~11 KB |
| `baith-dashboard.webp` | Baith Al Hikma dashboard with its built-in demo data | ~40 KB |
| `wiremirror.svg` | Architecture sketch drawn for this site (the project is early work in progress) | ~5 KB |
| `learning-tools.svg` | Real code from a small Python practice tool | ~4 KB |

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

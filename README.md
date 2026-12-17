# Ameen K — Portfolio

Personal portfolio site of Muhammed Ameen K. It shows my work, skills and contact links. It also builds a print-ready résumé from the page content.

**Live site:** https://m-ameen-k.github.io/my_portfolio/

## Projects shown

- **Fara'id Pro** — a Shafi'i Islamic inheritance calculator. [Source code](https://github.com/m-ameen-k/Islamic-Inheritance-Calculator)
- **WireMirror** — a low-latency Android phone-to-TV screen mirroring project (in development).

## Features

- Responsive single-page layout with smooth-scroll section navigation
- Scroll-triggered reveal animations, skipped when the user prefers reduced motion
- GPU-rendered particle galaxy background built with [Three.js](https://threejs.org/) and a custom shader. The page works without it if the script fails to load
- Auto-generated, print-ready résumé built from the live page content
- Accessibility: skip-to-content link, visible focus states, semantic sections, `prefers-reduced-motion` support
- Dark "galaxy" look with a lavender accent

## Tech stack

- Plain HTML, CSS and JavaScript — no build tools, no frameworks
- Three.js for the background
- Google Fonts: Unbounded for headings, Manrope for body text
- GitHub Pages, deployed by a GitHub Actions workflow

## Run locally

Clone the repo and open `index.html` directly, or serve it locally:

```bash
git clone https://github.com/m-ameen-k/my_portfolio.git
cd my_portfolio
python3 -m http.server 8000
```

Then open `http://localhost:8000`. An internet connection is needed for the Google Fonts and Three.js files.

## Project structure

```
index.html                   Page markup and content
style.css                    Layout, theme, animations and print styles
script.js                    Navigation, reveal animations, galaxy and résumé builder
.github/workflows/pages.yml  Deploy to GitHub Pages on push to main
```

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`. The workflow publishes the repository root to GitHub Pages.

## License

MIT — see [LICENSE](LICENSE).

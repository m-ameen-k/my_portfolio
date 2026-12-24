# Muhammed Ameen K — Portfolio

Personal portfolio for Muhammed Ameen K, a Computer Science student at the University of the People, based in Kannur, Kerala, India, aiming to become a Forward Deployed Engineer.

**Live:** https://m-ameen-k.github.io/my_portfolio/

## Stack

Static site with no build step and no frameworks: plain HTML, CSS and JavaScript.

- **Fonts:** Manrope via Google Fonts, with a system font fallback if the request fails.
- **Motion:** small scroll-reveal and hover effects, fully disabled under `prefers-reduced-motion`.
- **Accessibility:** skip link, semantic headings, visible focus rings, a labelled nav and quick-facts panel.
- **SEO:** title, meta description, canonical URL, Open Graph and Twitter tags, inline SVG favicon and Person JSON-LD.

## Sections

- Hero with name, career target and quick facts
- Projects: Deeds, Islamic Inheritance Calculator, Baith Al Hikma and learning tools
- Skills grouped by type
- About, education and experience
- Contact links: email, LinkedIn and GitHub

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

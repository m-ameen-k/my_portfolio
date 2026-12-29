# Muhammed Ameen K — Portfolio

Personal portfolio for Muhammed Ameen K, a Computer Science student at the University of the People, based in Kozhikode, Kerala, India, aiming to become a Forward Deployed Engineer.

**Live:** https://m-ameen-k.github.io/my_portfolio/

## Stack

Plain HTML, CSS and JavaScript, with no build step or frameworks. The 3D background in `script.js` uses Canvas 2D and changes with the project on screen.

## Sections

Hero, work (Fara’id Pro, Deeds, WireMirror, Baith Al Hikma), technologies, about and contact, plus a "Download résumé (PDF)" button in the header and hero actions.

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

## Project facts

The numbers and claims in the case studies come from each project's README, source and latest test run:

- **Fara’id Pro:** a Shafi’i inheritance calculator for the web with blocking, Awl, Radd, correction and selected advanced cases; interface in English, Arabic and Malayalam; exact fraction results with a step-by-step explanation; a case calculates only when every rule it needs is admitted. Source: `~/Projects/Islamic-Inheritance-Calculator` README and `docs/shafii-coverage-status.md`. Do not add heir counts, gold or silver prices, or bequest limits: the source does not claim them.
- **Deeds:** 38 tests (`flutter test` in `~/Projects/deeds-app`, 38 passed), Flutter for Android, local SQLite, three languages.
- **WireMirror:** 55 protocol unit tests (`./gradlew :protocol:test` in `~/Projects/WireMirror`, 55 passed); 87 ms average and 305 ms worst latency over 940 frames on the emulator test rig (1280×720, 30 fps, 4 Mbps), as recorded in the WireMirror README.
- **Baith Al Hikma:** 130 tests (`npm test` in `~/Projects/library-system`, 130 passed), local Node server with SQLite.

The old Baith Al Hikma figure of 103 tests was out of date; the suite now has 130 tests.

Update the page, this list and `tools/make-resume.py` (then rebuild `resume.pdf`) together when a project changes.

## Local setup

Open `index.html` directly, or serve the folder:

```bash
git clone https://github.com/m-ameen-k/my_portfolio.git
cd my_portfolio
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. No build step and no API keys are needed.

## Résumé

`resume.pdf` in the repository root is the file behind the "Download résumé (PDF)" buttons in the header and hero actions. It is a one-page A4 PDF: plain single column, selectable text, clickable links, no tables, icons or photos, and only four headings: Summary, Education, Projects and Skills (no Experience section).

The PDF is generated from `tools/make-resume.py`. Edit that script to change the content, then rebuild:

```bash
python3 tools/make-resume.py      # needs reportlab: pip install reportlab
pdfinfo resume.pdf | grep Pages   # must say: Pages: 1
pdftotext -layout resume.pdf -    # check that the text extracts cleanly
```

Do not edit `resume.pdf` by hand. The facts in the script (test counts, latency, credits, GPA and term) come from the project repositories and the university transcript; keep them in line with "Project facts" above.

## Deployment

Static site, deployed with GitHub Pages from this repository by `.github/workflows/pages.yml` on every push to `main`.

## License

MIT — see [LICENSE](LICENSE).

# Victra Electric website

Website for Victra Electric Ltd., an electrical contractor in Victoria, BC (owner Nathan Dressler, TSBC licence LIC-00215210).

## Chosen design direction

**Option 06, Code-Grade Signage** (`design-options/06-utility-signage/index.html`), chosen 2026-10-25.

It uses the visual language of rated-equipment nameplates and good safety labels. Each service is a spec plate with Scope / Where / Paperwork fields, and a rating bar under the hero carries the licence. It's plain, high-contrast and built for phones. Fonts: Barlow Condensed, Barlow, IBM Plex Mono. Palette: `#ffffff` `#eef1f3` `#c5ced6` `#3b5366` `#1d2b3a` `#2aa7d8`.

The other five options stay in `design-options/` for reference.

## The site (`site/`)

The working build of Option 06. It's a static site with no build step and no dependencies, so any static host (Netlify, Cloudflare Pages, GitHub Pages) can serve the `site/` folder as is.

| File | What it does |
|---|---|
| `site/index.html` | The page |
| `site/css/site.css` | The mockup's styles plus the interactive pieces (same spacing scale, radius and stripe rules) |
| `site/js/site.js` | All behaviour. Without JS the page still reads correctly, the slider shows job 1, and the form falls back to `mailto:` |
| `site/img/` | Web copies at 800 and 1600 px, metadata stripped. Rebuild with `tools/resize-photos.ps1` |

What's interactive:
- **Mobile menu** with the licence number in it, plus a nav highlight for the section on screen
- **Service filter** (All / Homes / Businesses)
- **Before + after**: three jobs (service upgrade, panel, commercial), with a drag/arrow-key slider and a side-by-side view. Each job swaps in its own job notes.
- **Job log** filter, and a full-screen photo viewer (arrow keys, swipe, Esc)
- **Licence**: copy-number button and a link to the TSBC record
- **Quote form**: inline validation (including a 10-digit phone check that tidies the number), a character count, photo previews with remove, drag-and-drop, a 5-photo / 10 MB limit, and a draft saved on the visitor's device until they send it

### Before going live

- **Form delivery.** Set `data-endpoint` on `<form id="quote">` to a form service that accepts multipart POST (Formspree, Basin, Netlify Forms) so requests and photos land in Nathan's inbox. Until then, the form opens the visitor's email app with the request filled in, and they attach photos there.
- **Placeholders** still to fill: EV charger plate, photo of Nathan, Google reviews, service-area towns, insurance.
- **Photo consent.** The service-upgrade house and the commercial service room are recognisable. The commercial "after" photo shows a street-number label on the disconnects. Get the owners' OK, or crop or blur those labels.
- The garage generator before/after pair is left out on purpose: the "before" shows a customer's street address on the old panel.

### Viewing locally

Python isn't needed. From the repo root:

```bash
powershell -ExecutionPolicy Bypass -File tools/serve.ps1 -Port 8080 -Root site
```

Then open http://localhost:8080/

## What's here

| Folder | Contents |
|---|---|
| `site/` | The working site (see above) |
| `tools/` | `resize-photos.ps1` (builds `site/img/`), `serve.ps1` (local preview server) |
| `research/` | Design research brief, verified business facts, photo review |
| `site-photos/` | Web-ready copies of the job photos (resized, metadata and GPS removed), sorted into before / in-progress / after / pairs |
| `design-options/` | Six homepage mockups plus a comparison page (`index.html`) and screenshots |
| `Logos/` | The two logo PNGs supplied (a vector file is still needed) |

`Real Work Photos/` (the original phone photos) is **not** in git. The originals are large and contain GPS locations of customers' homes. They stay on the original machine.

## Viewing locally

```bash
python -m http.server 8080
```

Then open http://localhost:8080/design-options/06-utility-signage/index.html

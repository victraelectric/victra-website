# Victra Electric website

Website for Victra Electric Ltd., an electrical contractor in Victoria, BC (owner Nathan Dressler, TSBC licence LIC-00215210).

## Chosen design direction

**Option 06, Code-Grade Signage** (`design-options/06-utility-signage/index.html`), chosen 2026-10-25.

It uses the visual language of rated-equipment nameplates and good safety labels. Each service is a spec plate with Scope / Where / Paperwork fields, and a rating bar under the hero carries the licence. It's plain, high-contrast and built for phones. Fonts: Barlow Condensed, Barlow, IBM Plex Mono. Palette: `#ffffff` `#eef1f3` `#c5ced6` `#3b5366` `#1d2b3a` `#2aa7d8`.

The other five options stay in `design-options/` for reference.

## What's here

| Folder | Contents |
|---|---|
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

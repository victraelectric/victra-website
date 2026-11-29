# Victra Electric website

Website for Victra Electric Ltd., an electrical contractor in Victoria, BC (owner Nathan Dressler, TSBC licence LIC-00215210).

## Chosen design direction

**Option 06, Code-Grade Signage** (`design-options/06-utility-signage/index.html`), chosen 2026-10-25.

It uses the visual language of rated-equipment nameplates and good safety labels. Each service is a spec plate with Scope / Where / Paperwork fields, and a rating bar under the hero carries the licence. It's plain, high-contrast and built for phones. Fonts: Barlow Condensed, Barlow, IBM Plex Mono. Palette: `#ffffff` `#eef1f3` `#c5ced6` `#3b5366` `#1d2b3a` `#2aa7d8`.

The other five options stay in `design-options/` for reference.

## The site (`site/`)

The working build of Option 06. It's a static site with no build step and no dependencies, so any static host (Netlify, Cloudflare Pages, GitHub Pages) can serve the `site/` folder as is.

It's four separate pages that share one header, footer, stylesheet and script:

| Page | What's on it |
|---|---|
| `site/index.html` | Home: hero (kitchen photo, email + call buttons), compact six-item services list linking to the Services page, full-width "Recent work" photo slideshow, call-to-action |
| `site/services.html` | Service plates in two groups, small jobs first (`#repairs`, `#outlets`, `#lighting`, `#renos`), then bigger work under `#bigger` (`#panel`, `#service-upgrade`, `#generator`, `#heat-pump`, `#commercial`, `#ev-charger`). One Homes / Businesses filter covers both. Wording sources: `research/small-jobs-language.md` |
| `site/about.html` | About Nathan, silhouette stand-in for the photo (`site/img/portrait-silhouette.svg`), reviews placeholder (hidden) |
| `site/contact.html` | Phone, pre-filled email link, service area |

Every page but Contact ends with a "Need a quote?" band. The nav marks the page you're on (`aria-current="page"`).

**The header and footer are copied into each page** (there's no build step). If you change the nav, phone number or footer, change it in all four files.

| File | What it does |
|---|---|
| `site/css/site.css` | The mockup's styles plus the interactive pieces and the multi-page layout (page title band, home cards, CTA band) |
| `site/js/site.js` | All behaviour. Each feature only runs on a page that has it. Without JS the pages still read correctly and the gallery shows its first photo |
| `site/img/` | Web copies at 800 and 1600 px, metadata stripped. Rebuild with `tools/resize-photos.ps1` |

What's interactive:
- **Mobile menu** with the licence number in it
- **Service filter** (All / Homes / Businesses)
- **Recent work gallery** (home): cross-fades every 5 s, dots to jump, pauses on hover; a blurred copy fills the frame behind portrait photos
- **Quote**: email button (primary) and call button; the email opens the visitor's email app with name / phone / area / job fields filled in. The Work and Licence pages were removed 2026-10-25; the licence number lives in the header and footer, linked to the TSBC record.

### Where we left off (2026-10-25)

Copy rules agreed this session: anchor on service calls, repairs and renovations without ever calling them "small"; bigger jobs (panels, services) are listed but not pushed; email first, call second; no pricing, no hours; never say how many people work at Victra; licence number stays low-key (header + footer only); no copy that promotes the before/after photos. Wording research: `research/small-jobs-language.md`.

Open items:
- **Reviews.** The Google Business Profile is public but not yet verified; it has no reviews. The About page section is hidden for now (`hidden` attribute on the section in `site/about.html`). When there are reviews, replace the "Reviews" placeholder with a plain link to the profile (need its Share link), and add a reviews widget once there are 3 to 5 reviews.
- **Logo prominence.** Proposed: enlarge the header logo (now ~82 px wide) to ~110 to 120 px, and add a large, faint mountain-and-water watermark behind the hero text. The vector mark now exists (`Logos/victra-mountain-mark.svg`, also `site/img/mountain-mark.svg`) and is already used as a faint horizon behind "How a job goes" on the Services page (`.sv-how::before` in site.css). Header enlargement and hero watermark not started.
- **Mobile pass** (deliberately deferred; desktop first): the hero / quote-band email + call buttons stack on phones, and the header email button is wide on small screens.
- **About page** still uses first person ("I run Victra Electric on my own"); the rest of the site now avoids saying it's one person. Decide whether About stays personal.
- **Services page** rebuilt 2026-11-07 (text-first groups: Repairs + safety, Homes, Commercial; eight `svc2-*` photos in a side column; research in `research/services-research.md`). Confirm with Nathan: EV chargers (still flagged on the page), hot tubs, insurance letters, emergency lighting, three-phase work, and the town list in "How a job goes". Old `.svc`/`.plate` service CSS in site.css is now unused by this page.
- **Unused images** from the deleted Work page are still in `site/img/` (ba-exterior-*, ba-*-before, log-* except log-meter-base, hero-panel). Keep for the gallery or delete.
- **Website button** on the Google profile: make sure victraelectric.ca points somewhere sensible before the site launches.

Contact page (2026-11-11): on desktop, "Email or call" shows a "What to include in your email" label with a four-item bullet list, and the Email/Call buttons and privacy note sit at the bottom of the column so they end level with the service area map (`.what*` rules in site.css). Phones keep the original one-paragraph intro. Mockups (`contact-mockups.html`, `contact-draft.html`) are in the parent folder; direction B ("How a job goes" under the buttons) and C (a work photo filling the gap) were the alternatives.

### Before going live

- **Placeholders.** A real photo of Nathan still has to replace the silhouette. Google reviews are hidden until real ones exist. The EV charger and service-area town items are fine (Graham, 2026-11-28).
- The commercial service room "after" photo is left out on purpose: its labels show a street address. Its copies are removed from `site/img/` and from `tools/resize-photos.ps1`. The originals are still in `site-photos/` (not published); don't use them without blurring the labels.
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
| `Logos/` | The two logo PNGs supplied, plus `victra-mountain-mark.svg`: a vector of the mountain-and-reflection mark (no wordmark), traced from the 384 px logo and cleaned up 2026-11-11 (straight ridges, tapered snow streaks, flat ripples). Two flat colours, navy `#091024` and cyan `#3096b9`; viewBox 222×106. The full logo with the wordmark is still raster only. |

`Real Work Photos/` (the original phone photos) is **not** in git. The originals are large and contain GPS locations of customers' homes. They stay on the original machine.

## Viewing locally

```bash
python -m http.server 8080
```

Then open http://localhost:8080/design-options/06-utility-signage/index.html

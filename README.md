# Victra Electric website

Website for Victra Electric Ltd., an electrical contractor in Victoria, BC (owner Nathan Dressler, TSBC licence LEL-00215210).

## Chosen design direction

**Option 06, Code-Grade Signage** (`design-options/06-utility-signage/index.html`), chosen 2026-10-25.

It uses the visual language of rated-equipment nameplates and good safety labels. Each service is a spec plate with Scope / Where / Paperwork fields, and a rating bar under the hero carries the licence. It's plain, high-contrast and built for phones. Fonts: Barlow Condensed, Barlow, IBM Plex Mono. Palette: `#ffffff` `#eef1f3` `#c5ced6` `#3b5366` `#1d2b3a` `#2aa7d8`.

The other five options stay in `design-options/` for reference.

## The site (`site/`)

The working build of Option 06. It's a static site with no build step and no dependencies, so any static host (Netlify, Cloudflare Pages, GitHub Pages) can serve the `site/` folder as is.

It's four separate pages (plus `404.html`) that share one header, footer, stylesheet and script:

| Page | What's on it |
|---|---|
| `site/index.html` | Home: hero (kitchen photo, email + call buttons), compact six-item services list linking to the Services page, full-width "Recent work" photo slideshow, call-to-action |
| `site/services.html` | Service plates in two groups, small jobs first (`#repairs`, `#outlets`, `#lighting`, `#renos`), then bigger work under `#bigger` (`#panel`, `#service-upgrade`, `#generator`, `#heat-pump`, `#commercial`, `#ev-charger`). There's no Homes / Businesses filter on the page. Wording sources: `research/small-jobs-language.md` |
| `site/about.html` | About Nathan, silhouette stand-in for the photo (`site/img/portrait-silhouette.svg`), reviews placeholder (hidden) |
| `site/contact.html` | Phone, pre-filled email link, service area |

Every page but Contact ends with a "Need a quote?" band. The nav marks the page you're on (`aria-current="page"`).

**The header and footer are copied into each page** (there's no build step). If you change the nav, phone number or footer, change it in all four pages and `404.html`.

| File | What it does |
|---|---|
| `site/css/site.css` | The mockup's styles plus the interactive pieces and the multi-page layout (page title band, home cards, CTA band) |
| `site/js/site.js` | All behaviour. Each feature only runs on a page that has it. Without JS the pages still read correctly and the gallery shows its first photo |
| `site/img/` | Web copies at 800 and 1600 px, metadata stripped. Rebuild with `tools/resize-photos.ps1` |

What's interactive:
- **Mobile menu**
- **Recent work gallery** (home): cross-fades every 5 s, dots to jump, pauses on hover; a blurred copy fills the frame behind portrait photos
- **Quote**: email button (primary) and call button; the email opens the visitor's email app with name / phone / area / job fields filled in. The Work and Licence pages were removed 2026-10-25; the licence number lives in the footer, linked to the TSBC record.

### Where we left off (2026-10-25)

Copy rules agreed this session: anchor on service calls, repairs and renovations without ever calling them "small"; bigger jobs (panels, services) are listed but not pushed; email first, call second; no pricing, no hours; never say how many people work at Victra; licence number stays low-key (footer only since 2026-11-07); no copy that promotes the before/after photos. Wording research: `research/small-jobs-language.md`.

Open items:
- **Reviews.** The Google Business Profile is public but not yet verified; it has no reviews. The About page section is hidden for now (`hidden` attribute on the section in `site/about.html`). When there are reviews, replace the "Reviews" placeholder with a plain link to the profile (need its Share link), and add a reviews widget once there are 3 to 5 reviews.
- **Logo prominence.** Proposed: enlarge the header logo (now ~82 px wide) to ~110 to 120 px, and add a large, faint mountain-and-water watermark behind the hero text. The vector mark now exists (`Logos/victra-mountain-mark.svg`, also `site/img/mountain-mark.svg`) and is already used as a faint horizon behind "How a job goes" on the Services page (`.sv-how::before` in site.css). Header enlargement and hero watermark not started.
- **Phone layout pass** done 2026-11-28 in an emulator (320 to 430 px, 768 px, landscape), not on a real phone. Its rules are the last block in `site/css/site.css`.
- **About page** still uses first person ("I run Victra Electric on my own"); the rest of the site now avoids saying it's one person. Decide whether About stays personal.
- **Services page** rebuilt 2026-11-07 (text-first groups: Repairs + safety, Homes, Commercial; eight `svc2-*` photos in a side column; research in `research/services-research.md`). All services and the town list were confirmed 2026-11-28 (EV chargers, hot tubs, insurance letters, emergency lighting, three-phase, thermal imaging, written walkthrough reports, BC Hydro arrangements). Old `.svc`/`.plate` service CSS in site.css is now unused by this page.
- **Unused images** (28 files) were removed from `site/img/` on 2026-11-28. The originals are still in `site-photos/`.
- **Website button** on the Google profile: point it at https://victraelectric.ca once the site is live.

Contact page (2026-11-11): on desktop, "Email or call" shows a "What to include in your email" label with a four-item bullet list, and the Email/Call buttons and privacy note sit at the bottom of the column so they end level with the service area map (`.what*` rules in site.css). Phones keep the original one-paragraph intro. Mockups (`contact-mockups.html`, `contact-draft.html`) are in the parent folder; direction B ("How a job goes" under the buttons) and C (a work photo filling the gap) were the alternatives.

### Before going live

- **Placeholders.** A real photo of Nathan still has to replace the silhouette. Google reviews are hidden until real ones exist. The EV charger and service-area town items are fine (Graham, 2026-11-28).
- The commercial service room "after" photo is left out on purpose: its labels show a street address. Its copies are removed from `site/img/` and from `tools/resize-photos.ps1`. The originals are still in `site-photos/` (not published); don't use them without blurring the labels.
- The photos on the site were confirmed OK to use on 2026-11-28. That doesn't change the exclusions here.
- The garage generator before/after pair is left out on purpose: the "before" shows a customer's street address on the old panel.

### Launch files and hosting

The plan is Cloudflare Pages with `site/` as the publish folder and https://victraelectric.ca as the one address (redirect www to it). `404.html`, `robots.txt`, `sitemap.xml` and the icons are in `site/`. Page addresses in the canonical tags and sitemap have no `.html`, matching how Cloudflare Pages serves them.

The Contact page map is a static SVG built from OpenStreetMap data (`node tools/build-area-map.js <coast.json>`; the query is at the top of that file). It replaced the live Leaflet/Esri map on 2026-11-28. Keep the OpenStreetMap credit.

#### Next steps (as of 2026-11-28, nothing is published yet)

The first launch is only to check the site on real devices, on the free `pages.dev` address.

1. In Cloudflare: Workers & Pages, Create application, Pages, Connect to Git. Give it access to this repo only. Branch `main`, no framework, no build command, output folder `site`.
2. On real phones, check:
   - Email opens the mail app with the subject and body filled in, with correct line breaks (iPhone Mail and Gmail on Android). Call opens the dialer.
   - The bottom bar clears the iPhone home indicator and Safari's toolbar, upright and sideways.
   - With the menu open, the page behind it doesn't scroll.
   - The slideshows behave on touch.
3. On the published address, check the missing-page screen (also at phone width), page addresses without `.html`, and the tab icon. Link previews point at victraelectric.ca, so they only work once the domain is connected.
4. Later, connect the domain. First save a copy of every DNS record, **including both MX records and the SPF record**, because email runs on this domain. Then switch nameservers, redirect www and `pages.dev` to https://victraelectric.ca, and test HTTPS and email in both directions. Test info@victraelectric.ca before relying on it (the licence registry lists nathan@).
5. Set up DKIM (from the email provider's dashboard) and a DMARC record starting at `p=none`. Neither existed on 2026-11-28.
6. Verify the Google Business Profile, add the website link and set up Search Console. Check that the domain auto-renews.

#### Phone choices still open

- Under 900 px the email address and phone number never show as text, only as buttons, so someone without a mail app can't copy the address.
- The slideshows have dots but no swipe.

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
| `tools/` | `resize-photos.ps1` (builds `site/img/`), `build-area-map.js` + `area-outline.js` (build the Contact page map), `serve.ps1` (local preview server) |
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

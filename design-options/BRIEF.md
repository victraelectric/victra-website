# Shared brief for design concept mockups

Build one **homepage mockup** for Victra Electric Ltd., a one-person (owner-operator) electrical contractor in Victoria, BC. Several designers are each building a different concept in parallel. Yours is described in your task prompt. Stay inside your own folder.

## The person behind it (express this through craft, never through copy)

Nathan Dressler, the owner, is extremely detail-oriented and very capable. For example, he checks equipment for its CSA certification mark and refuses to install anything without it. The site should *feel* like it was made by someone like that. It must **not say so**: no "detail-oriented", "we never cut corners", "integrity", "precision" or "excellence" in the copy. Convey it through:
- alignment that holds everywhere, a strict spacing scale, consistent hairline rules
- tabular numbers, careful typographic details (true apostrophes, en dashes in ranges, non-breaking spaces between a number and its unit, such as "200 A")
- specific, factual photo captions written like a tradesperson's job notes (e.g. "200 A Siemens panel. Every circuit labelled.")
- the licence number presented with care, like a nameplate or a certification label
- restraint: nothing decorative without a reason

## Facts (use exactly, invent nothing)

- Name: Victra Electric Ltd.
- Owner: Nathan Dressler, FSR B. FSR B (Field Safety Representative, class B) is BC's certificate for supervising electrical work.
- Licence: **LIC-00215210** (Technical Safety BC, active). Link it to https://www.technicalsafetybc.ca/regulatory-resources/find-a-licensed-contractor/contractor?id=8BF3FD39-B732-F111-88B4-7CED8DE0B019
- Phone: (672) 324-1366, linked as `tel:+16723241366`
- Email: nathan@victraelectric.ca
- Based in Victoria, BC. Mark the list of service-area towns as a placeholder to confirm.
- Services backed by the photos: panel replacements and upgrades, service upgrades (mast, meter base), generator transfer panels, heat pump wiring, interior and kitchen lighting, light commercial service work. EV chargers are a likely service but unconfirmed, so mark it as a placeholder.
- **Do not invent:** years in business, review counts, star ratings, testimonials, prices, team size, or "family-owned". Where a section needs those, use a clearly visible placeholder block (e.g. a dashed outline that says "Google reviews embed goes here").

## Assets (relative paths from `design-options/<your-folder>/index.html`)

- Logo: `../../Logos/1000004998-id-0d173d5f-a33e-4462-b247-66fa7c585504.png` (384×256, white background, navy mountain and cyan water). Don't use the dark logo file. You may show the PNG, or set "VICTRA ELECTRIC" as a typographic wordmark that suits the logo, but don't redesign the mountain mark.
- Brand colours from the logo: dark slate navy (about `#3b5366`; the lettering is darker, about `#1d2b3a`) and a bright cyan for the water (about `#2aa7d8`). You may adjust shades and add neutrals.
- Photos: `../../site-photos/` (read `site-photos/README.md`). Use `after/`, `pairs/` and `in-progress/`. Prefer post-April-2026 photos (filenames starting `2026`) for anything presented as Victra's work. Don't use `needs-answer/`.
- Strongest images:
  - `pairs/01-exterior-service-upgrade/` (best before/after)
  - `pairs/04-garage-generator-panel/`
  - `after/panel-new__20261005_131925.jpg`
  - `after/commercial-distribution-labelled__20260423_112411.jpg`
  - `after/panel-new-3__20261015_123643.jpg`
  - `after/commercial-service-room-new__20260422_170756.jpg`
  - `after/heat-pump-disconnect__20261009_144422.jpg`
  - `after/meter-base-new-2__20261014_133852.jpg`
  - `after/panel-new-main-closeup__20261005_113424.jpg`
  - `after/pendant-lights__20260611_100717.jpg`

  Look at the images before choosing. Most are portrait.

## Required content (order and treatment are up to your concept)

Header with logo and a tappable phone number. A hero. Services. A before/after feature (a working drag slider is a plus). A small gallery of work with factual captions. A short About section, first person or about Nathan, without invented history. Licence and qualifications. Placeholders for reviews and the service area. Contact (phone, email, a short quote form: name, phone, address or area, what you need, optional photo upload). A footer with the licence number.

## Rules (from research/design-brief.md section 4: read sections 3 and 4)

- One self-contained `index.html` with inline CSS (inline JS only if needed). Google Fonts are allowed.
- **Not Inter, Roboto, Arial, Geist or Plus Jakarta** as the main face.
- No purple gradients, glow, glassmorphism, emoji, sparkle icons, count-up stats, a fade-up on every section, a row of three identical icon cards, a centred hero with a pill badge above two buttons, or the cream-serif-sage look.
- No filler words: elevate, unlock, seamless, empower, cutting-edge, solutions, "your trusted partner".
- Plain, short, specific copy that sounds like a competent tradesperson talking.
- It must work on mobile at 375 px: no sideways scrolling, a sticky Call button at the bottom on mobile, and the licence visible.
- Accessible: real contrast (4.5:1 for body text), visible focus states, alt text that describes the work.
- Images: `object-fit: cover`, explicit aspect ratios, and `loading="lazy"` below the fold.

## Deliverable

`design-options/<your-folder>/index.html`. Before finishing, open it and sanity-check the image paths (each referenced file must exist). In your final reply, return:
1. **Concept name**
2. **The why** in 3 to 5 sentences: the idea, and how it signals competence, integrity and care without saying so
3. **Palette** (hex values) and **fonts**
4. Anything you'd change with more time or better photos

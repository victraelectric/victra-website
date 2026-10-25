# Electrical Contractor Website: Design Research Brief

For the developer. Written for a 1-10 person residential and light commercial shop in Canada or the US.

> **Client: Victra Electric, British Columbia.** The BC rules apply: Technical Safety BC (TSBC) requires the contractor licence number in all advertising, including the website, in the format shown in section 2. Use WorkSafeBC for workers' comp wording. Ontario-specific notes (ESA, WSIB) don't apply.

**How far to trust this research:** Almost every source is a marketing agency, a software vendor or a regulator. I found no independent controlled study. Searches for homeowner threads on r/electricians, r/HomeImprovement and Canadian forums found nothing usable, so that gap is still open. These sources are solid:
- Regulator pages (ESA, Technical Safety BC)
- Google's own documentation
- The BrightLocal review surveys

Advice that many sources repeat is also solid: real photos, checkable credentials, specific local copy. Treat single-source percentages as unproven and don't quote them to the client. Some figures in the earlier draft failed a spot check and have been removed or flagged (Baymard scroll figure, "7 times" lead response, WordPress pass rates). Items marked **(unverified)** come from memory or secondary sources and need confirming before anyone relies on them.

---

## 1. Bottom line

- **A stranger should be able to check every claim.** Show the licence number near the top of every page and link it to the regulator's lookup. Say exactly what insurance and workers' comp the business carries. Link to the real Google reviews. A claim that can be checked is worth more than a badge.
- **Use only real photos.** That means the owner, the crew, the truck and finished jobs, even if they are phone photos. Don't use stock photos or AI-generated images of people, trucks or electrical work. No placeholder images ship to production (see section 3).
- **Sloppiness reads as untrustworthy faster than plain styling does.** Wrong phone numbers, mismatched years or review counts, typos, placeholder text and dead links were the clearest "this business is not real" tell on otherwise decent sites. Proofread and cross-check everything.
- **The "AI look" comes from defaults nobody chose.** The main ones are purple gradients, Inter everywhere, three identical rounded cards, and the same fade-in on every section. Picking colours and fonts from the friend's own logo and truck avoids most of it. Be aware that "yellow, black and a condensed font" is also a common trade-site default, so the truck only makes the site distinctive if the truck itself is.
- **Copy has to be local and specific.** Name the towns, the jobs, the permits and the owner. Run a swap test on every headline: if a competitor's name could replace the friend's and nobody would notice, rewrite it.
- **Make calling effortless on a phone.** Put the phone number in the header, use a sticky tap-to-call button on mobile, and keep the quote form short.
- **Keep the site small, fast and finished.** Around 6 to 8 solid pages beats 30 thin ones. Don't clone a page per town.
- **Licensing rules differ by province and state.** Ontario and BC have published rules about showing the number. Alberta, Quebec and other provinces were not found. Ask the friend's province or state first, because section 2 depends on it (see section 9). If they are in Quebec, French-language law may require French content **(unverified)**.
- **Plan for after launch.** Decide who owns the domain, hosting and Google Business Profile (the friend, by name) before the build starts (section 7).

---

## 2. Trust signals

### Must-haves

| Signal | How to do it | Source |
|---|---|---|
| **Licence number, visible on every page** | Put it in the header or the strip under the hero, and in the footer. Link it to the regulator lookup, or add "Verify us at [regulator]". Use the exact format the regulator expects, with no placeholder, expired or borrowed number. On mobile, see the layout note in section 3. | [ESA display rules](https://esasafe.com/contractor-licensing-master-electricians/display-ecra-esa-licence/), [TSBC advertising guidelines](https://www.technicalsafetybc.ca/regulatory-resources/codes-standards-regulations/advertising-guidelines) |
| **Insurance, stated plainly** | Say what is covered: general liability (with the amount if the owner is willing) and workers' comp (WCB in Canada, WSIB in Ontario). Add "proof of insurance available on request". Only say "bonded" if it is true, because bonding is a separate product. | [Checkbook](https://checkbook.org/national/electricians), [Farm Bureau Financial Services](https://www.fbfs.com/learning-center/questions-before-hiring-an-electrician) |
| **Real photos of the owner, crew, truck and jobs** | Use them in the hero, on the About page and on service pages. The truck lettering and the uniforms should match what the site shows. | [Hook Agency](https://hookagency.com/blog/why-stock-photos-are-costing-contractors-jobs-and-what-to-use-instead/), [UENI](https://ueni.com/blog/electrician-websites/) |
| **Real Google reviews** | Show the live star rating and review count, link to the actual Google profile, and show reviewer names and dates. Never invent or lightly rewrite reviews. | [BrightLocal 2025 survey](https://www.brightlocal.com/research/local-consumer-review-survey-2025/), [BrightLocal on fake reviews](https://www.brightlocal.com/learn/fake-reviews-are-a-real-problem-8-statistics-that-show-why/) |
| **Local phone, email on the business's own domain, town or address, service-area list** | No free Gmail address. No PO box. If the owner works from home, say "based in [town]" and list the towns served. | [Craftsman Blog red-flag list](https://thecraftsmanblog.com/?p=1386632), [Texas Legal Services](https://texaslegal.org/about-us/blog/7-red-flags-to-watch-for-when-hiring-a-home-contractor/) |
| **Named owner on a first-person About page** | Real photo, years in business, home area and licence details. If there is a team, name them and list their certifications. | [Simpro](https://www.simprogroup.com/blog/electrical-business-websites), [Hook About-page guide](https://hookagency.com/blog/about-us-website-pages/) |
| **Specific warranty and permit statement** | Say, for example, "workmanship covered for X years; permits pulled; inspections passed". The owner decides the actual terms. | [BC technical safety guidance](https://blog.technicalsafetybc.ca/4-tips-to-help-you-find-the-right-contractor) |

**Licence details by region**
- **Ontario:** ESA's page confirms that websites count as places the licensed electrical contractor number must be shown. On vehicles the number must be at least 1 inch high, on the back or on both sides. Only the Licensed Electrical Contractor number is required, and a master electrician's or journeyperson's certificate number is not a contractor licence and must not stand in for it. ESA's page also has a timing note ("within 90 days of the date on your licence") whose wording is unclear. Don't repeat it without confirming with ESA. Don't invent a label or digit format. Copy the number exactly as it appears on the friend's licence and in ESA's lookup. ([ESA display rules](https://esasafe.com/contractor-licensing-master-electricians/display-ecra-esa-licence/), [vehicle rule](https://esasafe.com/contractors-administration-and-compliance/do-i-have-to-place-my-electrical-contractor-number-on-my-vehicles-what-is-the-standard-size-and-location/))
- **BC:** TSBC's advertising guidelines require licensed contractors to show their licence number in advertising. The rule covers digital and print, and a website counts. The guidelines give the formats as "TSBC LXX1234567" or "LIC-1234567". Vehicles and storefronts are not required but are "highly encouraged". If the site uses TSBC's digital licence badge, it must carry the licence number and be removed if the licence lapses. The separate licensed contractor guide says registry searches work with spaces and dashes removed. That is a lookup tip, not an advertising rule. Confirm the friend's exact format against their licence. ([TSBC advertising guidelines](https://www.technicalsafetybc.ca/regulatory-resources/codes-standards-regulations/advertising-guidelines), [licensed contractor guide](https://technicalsafetybc.ca/regulatory-resources/licensed-contractor-guide))
- **Alberta, Quebec and other provinces:** Not found. One search turned up no usable Alberta rule. The only Quebec result was a 1999 draft regulation proposing an exemption from showing a licence number in ads. It is old and not confirmed as adopted, so it tells us nothing about today. Confirm with the provincial authority.
- **Canada generally:** Keep the people's trade certification (provincial journeyperson, Red Seal) separate from the company's contractor licence. Red Seal is a national endorsement, not a licence. ([HomeStars](https://www.homestars.com/blog/safely-hire-electrician-alberta))
- **US:** Licensing is by state and tiered. A master electrician's licence is different from an electrical contractor business licence. Show the class and number that match the work, and link to the state board lookup. Check the friend's state for any rule about showing the number in advertising. I found no single national rule. ([Florida example](https://www2.myfloridalicense.com/electrical-contractors/electrical-contractors-business-information/), [StateCreds](https://www.statecreds.com/resources/electrician-license-lookup))

**Consistency across the truck, the quote and the site.** Homeowners compare the three. In Ontario, showing the number on the website and vehicles is also a legal requirement, so the sources agree on that point.

### Nice-to-haves
- Manufacturer certifications the friend actually holds (EV charger brands, generator brands, Tesla installer).
- Third-party badges (HomeStars in Canada, BBB, Angi in the US) only if the friend holds them, and each one linked to the live profile. A fake or lapsed badge is worse than none. BBB does not verify licence numbers, so the regulator lookup is the stronger proof. ([HomeStars Verified](https://homestars.com/pro-centre/give-clients-the-confidence-to-hire-you-with-verification-webinar), [PxlPeak](https://pxlpeak.com/blog/web-design/best-contractor-website-designs-2026))
- A short owner video or crew video.
- Published price ranges (see section 5).
- Local community involvement, chamber membership, years in business with a real start year.

---

## 3. Visual design: do and avoid

### Photography
- **Do:** Make the hero a real photo of the friend's own work. Examples are a branded van on a residential street, a crew member at a panel, or a bucket truck with a legible phone number. A clear phone photo of the uniformed crew at a finished job is enough. Take about three before and three after photos on each job. ([Hook photo ideas](https://hookagency.com/blog/contractor-photo-shoot-ideas/))
- **Do:** If photos are scarce at launch, use fewer real ones with a clean layout. **No placeholders in production.** Stock placeholders are the ones most likely to ship by accident. Book a photo shoot before launch and treat it as a launch blocker.
- **Do:** Get the homeowner's written consent for any photo showing their home. Strip location data (EXIF) from every photo before publishing, since job-site photos can reveal a customer's address. Don't publish photos of unsafe or non-code work, because an inspector or a knowledgeable homeowner may spot it.
- **Avoid:** Stock photos of smiling electricians. Stock is acceptable only for non-people backgrounds or textures.
- **Avoid:** AI-generated photos of crews, trucks, panels or houses. Odd hands, garbled lettering and wiring that connects to nothing are visible, and for electrical work an inspector's eye will notice. A fake image next to a phone number makes people doubt the number. ([Infomedia](https://infomedia.com/blog/dangers-of-using-ai-photos-copy-on-your-website/))
- **Do:** Compress images (WebP is fine), set explicit width and height, and write alt text like "[Company], [Town]: 200-amp panel upgrade".

### Colour
- Trade sites mostly use yellow and black, red and blue, or blue and white. That is the genre default, not a sin, but it is also not distinctive.
- **Do:** Take the palette from the friend's logo, truck and uniforms. Use 4 to 6 colours with named jobs: one main colour, one sharp accent, a light background, a dark text colour. Check contrast (4.5:1 for body text). If the truck itself is plain or generic, don't count on it to make the site stand out. Distinctiveness then has to come from the photos and the writing.
- **Avoid:** Purple or indigo to blue gradients, gradient headline text, glow and glassmorphism.
- **Avoid swapping one default for another.** The newer fallback is a cream background with a serif display font and a terracotta or sage accent. Another is near-black with one neon or acid-green highlight. ([Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/), [Claude Code HQ unslop playbook](https://claudecodehq.com/playbooks/unslop-ui))
- **Dark sections:** Home-service visitors are mostly on phones in a hurry, so keep the body light and high contrast. A dark hero is fine if it has a reason, such as a night-lit home photo or the logo's own colours. It is a judgement call, not a rule. This is the one point where the sources only weakly agree.

### Typography
- **Do:** Pair one sturdy display face with some character with one plain, readable body face at normal weight. A condensed grotesque or slab is the common trade-site choice, which makes it a safe default and not a distinctive one. Look at what the friend's truck lettering and logo use, and what competing sites in their area use, before picking.
- **Do:** Make the main heading much larger than body text, and keep body lines under about 75 characters wide. Use a variable font or just two or three weights to keep the files small.
- **Avoid:** Inter, Roboto, Arial, Plus Jakarta Sans or Geist as the only typeface everywhere. ([925 Studios](https://www.925studios.co/blog/ai-slop-design-tells), [CodeMySpec](https://codemyspec.com/blog/vibe-coded-websites-look-the-same))
- The specific faces are a design decision for us. No source tested fonts for trades sites.

### Layout
- **Do:** Show the phone number large in the header, tappable, with a sticky Call button on mobile. Carolina Home Electrical makes the number itself the nav button (per UENI's description).
- **Do:** On mobile, give the licence number one fixed spot and don't stack bars. A suggested split: a slim header with logo and phone, the licence number in the strip under the hero (and in the footer), and a single sticky Call button at the bottom. Test that nothing covers the number or the button at 360 px wide.
- **Do:** Show services as rows with a real job photo, a plain list or a table, not as a grid of icon-in-a-circle cards.
- **Do:** Use one restrained corner radius and spacing scale across the whole site. Write the design rules (colours, fonts, radius, spacing) down once and reuse them on every page.
- **Do:** Keep navigation flat and obvious: Home, Services, About, Reviews or Projects, Service Areas, Contact. Sources disagree on dropdowns (ElectricianTalk says avoid them, Simpro's example uses categories). Use a short menu and at most one level.
- **Avoid:** Auto-rotating hero sliders, a builder's logo or free-plan branding, walls of text, vague service lists, and a hero photo with no words on it.
- **Avoid:** A heavy dark wash over the hero photo. Readable branding over a clean photo, or text on a plain panel beside the photo, looks more confident.

### Motion
- Use at most one deliberate moment (a hero load or a header change). Everything else is tied to what the visitor does.
- **Avoid:** The same fade-and-slide-up on every section, bounce easing, count-up number animations, drifting blobs, shimmer, and the same hover effect on everything.
- If you want movement, a short crew or job video and before/after images are more useful than scroll effects. ([Hook 2026 trends](https://hookagency.com/blog/contractor-website-design-trends-2026/))

---

## 4. "AI slop" and template tells: checklist

Go through this before launch. Each unchecked item is something to remove or fix. This list is mostly agency and tool-vendor opinion, so use it as a prompt for judgement. Following every item mechanically can produce a new template look of its own.

**Visual**
- [ ] No purple/indigo gradient, gradient text or glow
- [ ] Not Inter (or a close cousin) as the only font
- [ ] No centred hero with a small pill badge above the headline and two buttons
- [ ] No row of three identical rounded cards with thin-line icons
- [ ] Not the same big corner radius and soft shadow on everything
- [ ] No "New" or "Live" badges with pulsing dots, gradient borders, or gradient buttons
- [ ] No thick one-sided coloured card borders
- [ ] No emoji in headings, no sparkle or rocket icons
- [ ] Not the same fade-up on every section; no count-up stats
- [ ] No cream-serif-sage or black-with-neon fallback look
- [ ] No stock photos, no AI-generated photos, no one face repeated on every team member
- [ ] No builder logo, template footer, or "Click edit to create your website" text anywhere
- [ ] Section order is not the stock "hero, features, social proof, pricing, FAQ, footer" repeated unchanged (see section 6: the order there is a starting point)

**Copy**
- [ ] No filler words: elevate, unlock, seamless, leverage, robust, streamline, supercharge, empower, frictionless, cutting-edge, "in today's fast-paced world". (The lists come from style guides, not research, but the pattern is consistent.)
- [ ] No "Get Started", "Learn More" or "Elevate your experience" buttons, and no arrow after every button label
- [ ] No all-caps small labels above every heading; no 01/02/03 numbering on things that are not steps
- [ ] No invented or round-number stats ("10,000+ happy customers", "99.9% satisfaction")
- [ ] No "proudly serving [city]" filler, no generic "family-owned" with nothing behind it
- [ ] Not lots of em dashes, "safe, reliable, professional" lists of three, or short punchy fragments in a row
- [ ] Swap test passed: a competitor's name could not replace the friend's without anyone noticing
- [ ] No placeholder names (John Doe, Sarah Johnson), no anonymous "Sarah M." testimonials, no wall of five-star one-liners
- [ ] Copy was read aloud by the owner, and they cut anything they wouldn't say at a customer's door
- [ ] No bracketed fill-in text from this brief ("[Town]", "since [year]", "$X to $Y") left anywhere on the site

**Build and consistency**
- [ ] One phone number everywhere, and every tap-to-call link dials the same number that is displayed. One site had a placeholder `tel:123-456-7890` link. ([Penna Electric](https://pennaelectric.com/))
- [ ] Business name spelled one way everywhere (one site used three spellings: [Electrical Works](https://electrical-works.ca/))
- [ ] Years in business, review count, hours and service area match everywhere and match the Google profile
- [ ] No dead links (`href="#"`), no empty copyright line, no lorem ipsum, no blank review entries, no image files still named "transparent.png" with stock captions
- [ ] No duplicated headers, repeated blocks, or spelling mistakes
- [ ] No contradictory service areas (one site named Orange County in the intro and Hawthorne in the footer)
- [ ] Form validation messages, error states and keyboard focus outlines exist (AI-built pages often skip them)

If AI tools help with the build: give them exact fonts, exact CSS colour variables, a list of things to avoid, and a specific reference look (for example hand-painted trade signage or utility-company panel labelling). Review the first draft as a draft. ([prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website))

---

## 5. Copy and content guidance

**All example wording below is a pattern, not finished copy.** Anything in [brackets], and every "$X to $Y", is fill-in-the-blank. Anyone who pastes these lines unchanged has produced the generic site this brief is trying to avoid.

**Hero headline: say what, where and who.**
- Weak: "Powering Your Future" or "Excellence in Electrical Solutions"
- Pattern: "Electrician in [Town], family-owned since [year]" or "Panel upgrades and EV chargers in [Town and nearby towns]". Use "family-owned" or a start year only if true.
- Put one proof line under it (rating, licence, years) and one tap-to-call button beside it. A visitor should know within about five seconds that you serve their town. ([BizIQ](https://biziq.com/blog/how-to-structure-and-write-localized-service-pages-for-your-electrical-business/), [Scorpion](https://www.scorpion.co/electrical/insights/blog/verticals/electrical/how-to-design-a-high-converting-electrician-webs))

**Credentials: claims versus checkable evidence.**
- Weak: "Licensed and insured."
- Pattern: "Licence [number in the regulator's exact format]. Look it up on the [ESA / TSBC / state board] site. Proof of insurance on request." ([Hook](https://hookagency.com/blog/why-homeowners-dont-trust-you/))

**Promises you can test, not values.**
- Weak: "We are committed to excellence in all we do." / "Serving the greater metropolitan area."
- Pattern: "We answer the phone 24/7, including holidays." / "We serve [Town A], [Town B] and [Town C]." / "We text when your electrician is on the way." Only promise what the friend will actually do.

**Plain, specific description of work.**
- Weak: "We offer high-quality solutions for your needs."
- Pattern: "We replace old fuse panels with new 200-amp panels, pull the permit and book the inspection." Adjust to what they actually do.

**Pricing.**
- Weak: "Call for a free quote."
- Pattern: "A 200-amp panel upgrade typically runs $X to $Y. We confirm your exact price on site before we start." Break it into tiers, name 3 to 5 things that change the price (service entrance, panel move, utility work, permit and inspection), and use "+" on the open-ended top end. Hidden pricing reads as evasion. Use the friend's real local numbers only. Online cost guides disagreed wildly. Only publish numbers they will honour. ([Hook](https://hookagency.com/blog/why-homeowners-dont-trust-you/), [Always Do Better](https://alwaysdobetterllc.com/panel-upgrade-cost/))

**Honesty that sets the owner apart.** On service pages where it applies, add a short "When you don't need this" section. Example: a panel upgrade may not be needed if you only need one more circuit or have open breaker slots. Say that a quote with no permit is a red flag. Arguing against unnecessary spending is one of the strongest trust signals.

**Local specifics.**
- Weak: the city name repeated through the text.
- Pattern: "Replaced a 60A fuse panel in a 1960s [neighbourhood] bungalow; permit pulled with [city]." Name neighbourhoods, the permit office the crew uses, and local conditions (older housing, winter, heat pumps, EV load).

**About page order** (Hook's six parts): real photo, licence and credentials, plain service area, one or two honest sentences on why the owner started, two or three specific reviews, then a phone number or form as the last thing. Keep it short. ([Hook](https://hookagency.com/blog/about-us-website-pages/))

**Reviews.** Show 2 to 3 specific quotes on the home and service pages, naming the job and neighbourhood. Prefer Google embeds or screenshots linked to Google, since the owner cannot edit those. If using typed quotes, use a real name (or first name plus last initial and town) with the customer's permission, and include the job type. Keep a few less-than-perfect reviews. Reply to reviews in the owner's own words; half of consumers are put off by templated replies. If there are fewer than about 5 good reviews, show a short real section and link to the Google profile. A service-area-only Google profile may not pull into some embed widgets. ([BrightLocal 2026](https://www.brightlocal.com/research/local-consumer-review-survey/), [TrustSignals](https://www.trustsignals.com/blog/embedding-google-reviews))

**Service page structure.** A starting skeleton: H1 with service and town, trust strip, plain explanation, local proof, credentials, FAQ, closing call to act. Don't apply it identically to every page, because identical pages are a template tell. Vary each page by what that service needs:
- Emergencies (sparking outlets, outages): keep it short, put the phone number first, and repeat it.
- Planned work (panels, rewiring, EV chargers): explain permits, inspection and how the estimate works. Add price factors where the friend will publish them.
- Give a service its own page only when people search for it by that name or it has different scope, pricing or proof.

([BizIQ](https://biziq.com/blog/how-to-structure-and-write-localized-service-pages-for-your-electrical-business/), [ShiftFlow](https://www.shiftflow.app/playbook/what-pages-should-a-contractor-website-have))

**Project write-ups (starting format):** title with neighbourhood, the problem found, before photo, what was done (panel size, circuits, permit, inspection passed), after photo, a short client quote, a call to act. This format is our own synthesis, not a tested template.

**FAQ topics:** how to verify a licence; whether permit and inspection are included; what is in a quote; aluminum wiring; knob-and-tube. Write answers from the friend's real practice. Ontario's ESA says knob-and-tube can stay in some conditions (on a 15A breaker or fuse, not overloaded, in good visible condition), though some insurers refuse older wiring. Check US equivalents (NEC, local inspector) separately. ([ESA](https://esasafe.com/contractors/podcast/episode-14-knob-and-tube-wiring/))

**Length.** Rules of thumb only, not search-engine requirements: homepage about 300 to 600 words, service pages roughly 800 to 1,200 words where there is real content. Don't pad. ([ShiftFlow](https://www.shiftflow.app/playbook/what-pages-should-a-contractor-website-have), [Surfer](https://surferseo.com/blog/how-many-pages-does-a-website-need/))

**Plain English throughout.** Describe the outcome for the customer (safe, working, inspected), not the company. Explain any trade term in one sentence. ([Mapletree](https://mapletree.studio/blog/websites-for-electricians-what-actually-works-2025/))

**Language (Quebec).** If the friend operates in Quebec, commercial websites may need to be in French under the Charter of the French Language (Bill 96). **(Unverified: this is from general knowledge, not a checked source.)** Confirm before scoping the build.

---

## 6. Structure

### Pages (start with 6 to 8)
1. Home
2. Services (an overview page), plus one page each for the 3 to 5 core services the friend actually wants, such as panel upgrades, EV chargers, rewiring, and emergency/troubleshooting. Split residential and commercial where it makes sense.
3. About (or "Meet [Owner]")
4. Projects (before and after, real jobs)
5. Reviews (can sit on the home page and Projects if there are few)
6. Service area (one honest page listing towns, with a map)
7. Contact / Get a quote
8. Privacy note and basic legal footer

**Don't** make a separate page for every town by swapping the town name. Only make an area page if there is real content for it: actual jobs, local permits, housing stock. Otherwise use one service-area section. This pattern looks mass-produced and search engines treat it as thin content. ([BizIQ](https://biziq.com/blog/how-to-structure-and-write-localized-service-pages-for-your-electrical-business/))

### Homepage section order

**This order is a starting point, not a template.** Most contractor sites follow something like it, so a copy of it will look like every other one. Let the friend's strongest proof lead. If they have a very high review count, put reviews high. If EV or generator work is the main business, lead with that. Cut sections they have nothing real to put in.

1. **Header:** logo, phone number (tap-to-call), one primary button. The licence number goes in a small bar or beside the logo on desktop. On mobile, see the placement note in section 3.
2. **Hero:** real photo, plain headline (what, where, who), proof line, call and quote buttons.
3. **Trust strip:** licence number with lookup link, insurance and workers' comp, Google rating and count, years in business, emergency availability.
4. **Services:** the main jobs as rows with real photos, each linking to its page.
5. **Recent work:** 3 to 6 real before/after projects with the town and job type.
6. **Reviews:** live Google rating plus 2 to 3 specific quotes, link to Google.
7. **About the owner:** short, with photo and name.
8. **Service area:** named towns and a simple map.
9. **Short plain pricing or "how a job works" block:** call, quote on site, permit, work, inspection.
10. **Closing call to act:** phone number and a short form.
11. **Footer:** business name, address or "based in [town]", phone, email, licence number, hours, service areas.

Credentials belong near the top. A licence number that appears only in the footer is easy to miss, so it goes in the header or the strip under the hero as well. (An earlier draft quoted a "fewer than 15% scroll to the footer" figure. Hook attributes it to Baymard with no link, title or year, so it is dropped as unverified.)

---

## 7. Conversion, mobile, local SEO and handoff checklist

### Contact and conversion
- [ ] Phone number in the header on every screen size, a real `tel:` link, tested by tapping on an actual phone
- [ ] Sticky Call button on mobile (top or bottom of screen). Label it for the situation: "Call now, 24/7 emergency" or "Get a quote"
- [ ] One main call to act per page, the same everywhere. Offer both a call and a short form
- [ ] Quote form of about 4 fields: name, phone or email, job type or short description, postal/zip code or town. Optional photo upload (panel or breaker photo). Do the rest on the callback. Short forms are the common advice, but the supporting numbers are anecdotes, so check results on the real site. ([Orbit Forms](https://orbitforms.ai/blog/quote-request-forms-for-contractors))
- [ ] Promise a response time the owner will actually keep, and set up instant text or email alerts for new form entries. The general advice that faster replies convert better is well supported across sources, but the specific multiples quoted online are not. The Lead Sigma page cites "roughly 100x contact odds and 21x qualification odds at 5 minutes versus 30 minutes" from MIT lead-response work. It describes those multiples itself as third-party summaries, "not verified", and drawn from sales-calling data, and tells readers to check their own numbers. Don't quote any multiple to the client. Measure the friend's own response times and results. ([Lead Sigma](https://leadsigma.com/resources/blog/five-minute-lead-response-stat), pointer only)
- [ ] Set up call tracking and form tracking from day one. Ignore the "average contractor site converts 2 to 4%" numbers. They are vendor guesses.
- [ ] No entry popups, newsletter modals, full-screen overlays, autoplay video, or a chatbot that covers the phone button. Google has penalised intrusive popups on the entry page since 2017. If you want live help, use click-to-text. ([Smashing Magazine](https://www.smashingmagazine.com/2017/05/intrusive-interstitials-guidelines-avoid-google-penalty/))
- [ ] **Canada (CASL):** A contact-form inquiry counts as implied consent to send messages about that inquiry for about 6 months. Sources differ on when the six months start, so use the conservative reading and count from the first inquiry. Store the timestamp of each submission, because without a record you can't rely on implied consent. A reply to a quote request is a transactional reply, not marketing, so the six-month limit matters mainly for follow-up promotions. Make any newsletter or promotional opt-in a separate, unticked checkbox. Add a plain note beside the form saying what happens to the data. This is from secondary sources, so confirm with CRTC guidance or a lawyer. ([Envoke](https://envoke.com/blog/implied-consent-casl/))
- [ ] **US text messages:** If the friend will text leads, add an unticked checkbox near the phone field with plain wording ("Yes, text me about this request"), and keep a record of each opt-in with date and wording. Don't state the legal status of the federal text-consent rules in anything the client sees. Commentary I found was unclear on where the "one-to-one consent" rule stands. Have the friend or a lawyer confirm before launch.

### Mobile and speed
- [ ] Design for the phone first and test on real phones
- [ ] Tap targets at least 24x24 CSS pixels with space between them (WCAG 2.2 AA). Watch tiny footer icons and stacked menu links ([Deque](https://dequeuniversity.com/rules/axe/4.8/target-size))
- [ ] Google's "good" speed targets, measured on phones: largest content shown in 2.5 seconds or less, responsiveness 200 ms or less, layout shift 0.1 or less ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)). Test with PageSpeed Insights
- [ ] Prefer a lean hand-built or static site over a heavy page builder or plugin-stacked WordPress. One 2025 report found that fewer self-hosted WordPress sites passed Google's mobile speed checks than Wix or Squarespace sites. Treat the exact gap as indicative, since it comes from a single outlet and was not verified. ([Search Engine Journal](https://www.searchenginejournal.com/wordpress-versus-everyone-the-top-cms-for-core-web-vitals/555746/))
- [ ] Don't over-build: no 100-image gallery, no auto-feeding social widget, no blog nobody will keep up
- [ ] **Maps:** An embedded Google Maps iframe slows the page. On mobile, use a static map image that links to the Google Maps listing, or load the live map only when tapped.

### Accessibility
- [ ] Text contrast at least 4.5:1, visible keyboard focus, labelled form fields, descriptive alt text, proper heading order
- [ ] Don't rely on an accessibility overlay widget as a substitute for fixing the code
- [ ] Treat WCAG 2.2 AA as good practice. On the legal side, Ontario's AODA has website duties for organisations with 50 or more employees, and US ADA website lawsuits have hit small businesses. **(Unverified: I did not check the legal thresholds.)** For a 1 to 10 person shop, WCAG compliance is not a certain legal requirement, but it is cheap protection and good for customers.

### Privacy and tracking
- [ ] Call tracking, analytics, embedded Google reviews and embedded maps all load third-party scripts. Add a plain privacy note saying what is collected and why.
- [ ] Don't use a cookie banner that covers the call button or the form. Prefer few or no trackers so little consent handling is needed.
- [ ] Canada's PIPEDA and the BC and Quebec privacy laws may apply. **(Unverified: not checked.)** Have the friend or a lawyer confirm.

### Local SEO
- [ ] Google Business Profile: choose "Electrician" as the primary category, add the service areas, link the site. Never use a PO box or virtual office. I could not find Google's own page for these rules, only third-party guides, so check Google's current help pages before setting up.
- [ ] **Address trade-off for home-based owners:** Hiding the address is the usual choice, but Google still needs a real address behind the profile. One source says Sterling Sky research found that removing a displayed address can lower rankings and calls. Weigh privacy against visibility and decide with the friend.
- [ ] **Verification:** Third-party guides say 2025 verification may require a video showing the vehicle, tools and signage. Have the truck and tools ready when verifying.
- [ ] **Service-area size:** One report says Google's guidance caps the area at roughly two hours' drive. Check Google's current wording before listing a wide area.
- [ ] Name, address, phone and hours identical on the profile, the site and every directory
- [ ] Ask every customer for a Google review. Reply to reviews
- [ ] Town names in headings and image alt text, and a service-area list with a map
- [ ] JSON-LD structured data using the `Electrician` type (a more specific kind of LocalBusiness): name, phone with area code, url, address or service area, opening hours, geo coordinates to 5+ decimal places. Mark up only what is visible on the page, and validate with Google's Rich Results Test. **Do not mark up the business's own reviews or star rating.** Google's review-snippet page confirms a business can't get star results in search from reviews about itself, even when they come from embedded Google or Facebook widgets, and it risks a penalty. A visible review widget on the page is still fine. It just won't produce stars in search results. ([Google structured data docs](https://developers.google.com/search/docs/appearance/structured-data/local-business), [Google review snippet policy](https://developers.google.com/search/docs/appearance/structured-data/review-snippet))
- [ ] One real page per core service. No near-identical town pages

### Ownership and handoff
- [ ] The friend owns the domain, the hosting account and the Google Business Profile, with their name and email on all three. The developer is added as a helper, not the owner.
- [ ] Write down who updates the site afterwards (new photos, new reviews, price changes, a lapsed licence or insurance) and how. Contractors often end up with a site that goes stale or dies when the developer moves on.
- [ ] Give the friend a one-page list of logins and renewal dates (domain, hosting, email).
- [ ] Keep the site simple enough that they or a local helper can edit text and swap photos without the developer.

---

## 8. Real examples worth studying

**Caveat:** Most come from vendor roundup lists (UENI, Jobber, ServiceTitan, Zarla), and the descriptions are theirs. The researchers could open only some of the sites, and only as text, so nothing here is a judgement of how a site actually looks. Check every one in a browser before copying anything. Several "best of" sites also had small errors, so use them for ideas, not as proof of polish.

**Good models**
- [electrical-works.ca](https://electrical-works.ca/) (Toronto): per its page text, a strong Canadian trust stack with the ESA/ECRA number repeated, WSIB and liability insurance, a 4.9 rating from 226 Google reviews, and Tesla-approved installer status. Borrow the stack. Don't copy the repeated "Trusted... Ready to Work With..." headings or the inconsistent business name and place names.
- [smockhvac.com](https://smockhvac.com/) (Frederick, MD, HVAC but a good small-trades model): "since 2005", licence numbers in the footer, header with tap-to-call plus a booking button. Borrow the header idea. Pick one review count and keep it the same everywhere (the page text says "1,500+" in one place and "1704" in another).
- **Rougeot Electric, Browns Electrical, Lightning Fast Electric, Check Electric** (as described in [UENI's roundup](https://ueni.com/blog/electrician-websites/)): each leads with its own truck, crew or fleet and a review badge. UENI describes Browns as putting its value line on a grey panel beside the crew photo instead of over it. Borrow the idea of the real vehicle as the hero.
- **Sarasota Alarm & Electric, VT-Tech** (UENI): credentials in the hero or a bar above the nav, such as a licence-number badge or "Licensed, Insured, EV Certified" next to a booking button.
- **Carolina Home Electrical, Line/Load Electric** (UENI): the phone number as the main nav button; stacked contact buttons.
- **It's On Electric, Smiley Electric** ([Jobber's roundup](https://www.getjobber.com/academy/electrical/electrician-websites/)): published rates and timelines. **KC Electrical:** a flat service-call price. Borrow the openness about cost.
- **Penna Electric** ([site](https://pennaelectric.com/)): owner video and routing boxes for homeowners, business and contractors. Borrow the two ideas, not the leftover placeholders (such as the `tel:123-456-7890` link).
- **Hook Agency's gallery:** [electrician website design inspiration](https://hookagency.com/blog/electrician-website-design-inspiration/) (Hook describes Puckett Electric as using one dominant red without overdoing it).

**What not to copy (our own page-text checks, so verify live in a browser)**
- [4thgenerationelectric.net](https://4thgenerationelectric.net/): page text shows an open letter on the homepage, slider markup with two identical dummy-image slides, an empty "© Copyright |" footer, and no project descriptions, reviews or services list. Keep only the warm personal voice.
- [caseyselectric.com](https://www.caseyselectric.com/): stock-style captions on project images, typos, a client-logo strip repeated twice, residential missing from the nav.
- [vancityelectric.ca](https://www.vancityelectric.ca/) and [collinselectric.ca](https://www.collinselectric.ca/): inconsistent phone numbers, review counts, years and business name spellings.
- The stock Wix electrician templates ([Wix template](https://www.wix.com/website-template/view/html/wh-1214)): preview copy addressed to the site builder ("Click edit and create your own amazing website"), no licence, service area or reviews. If the copy could describe any electrician in any city, it fails.

---

## 9. Content we need from the contractor

**First question: which province or state do they work in?** The licence rules in section 2 depend on it. Also ask whether any customers or the work itself are in Quebec (French-language rules) and whether they have more than 50 employees (accessibility law). Both are unverified, see sections 5 and 7.

**Licensing and insurance**
- Licence number(s) in the regulator's exact format, the licence class (and, in the US, both the master electrician and contractor licence if both apply), and the province or state
- Confirmation that the licence is current, with a screenshot of the regulator lookup result
- The person's trade certificates (provincial journeyperson, Red Seal, master electrician)
- Insurance: liability coverage (amount if they are willing to share) and workers' comp/WCB/WSIB status, plus whether they can supply proof on request. Are they actually bonded?
- Any manufacturer certifications and any badges they really hold (HomeStars, BBB, Angi)
- Whether their province or state has any rule about showing the licence number in ads (Ontario and BC do; others not found)

**Business facts**
- Legal business name and the exact name they want shown, and the year the business started
- Phone number, email on their own domain (do they have one?), hours, emergency availability
- Business address, or confirmation they work from home and wants the address hidden (and whether they accept the ranking trade-off in section 7)
- Service area: the real list of towns, and any places they will not go
- Residential versus commercial split, and the 3 to 5 jobs they most want
- Warranty terms, permit and inspection practice
- Response time they can really keep, and how pricing works (typical ranges and what changes them, whether the estimate or service call is free, financing if any)
- Who currently holds the domain, hosting, email and Google Business Profile, and who will own them going forward

**Photos and video**
- Owner portrait, crew photo in uniform, truck photos with lettering visible (and licence number on the truck, if required)
- Before and after photos of 6 to 10 real jobs: panels, rough-in, EV chargers, lighting, tidy finished work. Written consent from each homeowner. Photos should show code-compliant work only, and location data gets stripped before they go online
- Anything with their logo on it: truck, shirts, signs
- Logo files, brand colours, and any font on their truck or signage
- Optional: a short phone video of them introducing the business

**Reviews and proof**
- Link to their Google Business Profile (or help setting one up) and the review count
- A list of customers who might leave a review, or permission to ask recent ones
- 5 to 10 real reviews (with permission to show names) and 2 or 3 job stories with the neighbourhood and what was done

**Their voice**
- How they talk about their work: 10 minutes on the phone or a voice memo about why they started, what they are proud of, and what they tell customers who ask "do I really need a new panel?"
- Answers to the 5 questions customers ask most

---

## 10. Sources

**Regulators and Google**
- ESA: [display ECRA/ESA number](https://esasafe.com/contractor-licensing-master-electricians/display-ecra-esa-licence/), [display your licence](https://esasafe.com/contractors/display-your-licence/), [vehicles](https://esasafe.com/contractors-administration-and-compliance/do-i-have-to-place-my-electrical-contractor-number-on-my-vehicles-what-is-the-standard-size-and-location/), [licensed contractor vs certified electrician](https://esasafe.com/poweryourlife/licensed-electrical-contractor-or-certified-electrician/), [identifying an unlicensed contractor](https://esasafe.com/consumer-protection/identifying-an-unlicensed-electrical-contractor/), [verify a contractor](https://esasafe.com/newsroom-2020/how-to-verify-a-licensed-electrical-contractor), [knob-and-tube](https://esasafe.com/contractors/podcast/episode-14-knob-and-tube-wiring/)
- Technical Safety BC: [advertising guidelines](https://www.technicalsafetybc.ca/regulatory-resources/codes-standards-regulations/advertising-guidelines), [licensed contractor guide](https://technicalsafetybc.ca/regulatory-resources/licensed-contractor-guide), [hiring tips](https://blog.technicalsafetybc.ca/4-tips-to-help-you-find-the-right-contractor)
- Google: [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business), [review snippet policy](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), [Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds), [Business Profile service-area page](https://support.google.com/business/answer/10514137) (not confirmed to state the address and verification points in section 7; those came from third-party guides)
- US licensing examples: [Florida](https://www2.myfloridalicense.com/electrical-contractors/electrical-contractors-business-information/), [StateCreds](https://www.statecreds.com/resources/electrician-license-lookup)
- Canada: [HomeStars on hiring an electrician in Alberta](https://www.homestars.com/blog/safely-hire-electrician-alberta)

**Surveys and research**
- BrightLocal: [2026 consumer review survey](https://www.brightlocal.com/research/local-consumer-review-survey/), [2025 survey](https://www.brightlocal.com/research/local-consumer-review-survey-2025/), [fake reviews](https://www.brightlocal.com/learn/fake-reviews-are-a-real-problem-8-statistics-that-show-why/)
- Think with Google: [page load time](https://thinkwithgoogle.com/data/page-load-time-statistics)
- [Search Engine Journal on platform speed](https://www.searchenginejournal.com/wordpress-versus-everyone-the-top-cms-for-core-web-vitals/555746/) (indicative only), [Search Engine Journal on reviews](https://www.searchenginejournal.com/do-reviews-still-matter-study-looks-at-changing-consumer-behavior/541077/), [Whitespark ranking factors](https://whitespark.ca/local-search-ranking-factors)
- [Lead Sigma on lead response](https://leadsigma.com/resources/blog/five-minute-lead-response-stat) (pointer to MIT research, figures unverified), [Envoke on CASL](https://envoke.com/blog/implied-consent-casl/) (secondary), [Smashing Magazine on popups](https://www.smashingmagazine.com/2017/05/intrusive-interstitials-guidelines-avoid-google-penalty/), [Deque on target size](https://dequeuniversity.com/rules/axe/4.8/target-size)

**Agency and vendor guides (opinion, consistent with each other)**
- Hook Agency: [stock photos](https://hookagency.com/blog/why-stock-photos-are-costing-contractors-jobs-and-what-to-use-instead/), [photo ideas](https://hookagency.com/blog/contractor-photo-shoot-ideas/), [About pages](https://hookagency.com/blog/about-us-website-pages/), [why homeowners don't trust you](https://hookagency.com/blog/why-homeowners-dont-trust-you/), [how homeowners research in 2026](https://hookagency.com/blog/how-homeowners-actually-research-contractors-in-2026/), [2026 design trends](https://hookagency.com/blog/contractor-website-design-trends-2026/), [electrician design inspiration](https://hookagency.com/blog/electrician-website-design-inspiration/)
- [BizIQ: localized service pages](https://biziq.com/blog/how-to-structure-and-write-localized-service-pages-for-your-electrical-business/), [BizIQ: anatomy of an electrician site](https://biziq.com/blog/anatomy-of-a-high-converting-electrician-website-design-usability-best-practices/)
- [Scorpion](https://www.scorpion.co/electrical/insights/blog/verticals/electrical/how-to-design-a-high-converting-electrician-webs), [UENI](https://ueni.com/blog/electrician-websites/), [ServiceTitan](https://www.servicetitan.com/blog/electrician-websites), [Jobber](https://www.getjobber.com/academy/electrical/electrician-websites/), [Zarla](https://www.zarla.com/guides/electrician-website-examples), [Simpro](https://www.simprogroup.com/blog/electrical-business-websites), [Mapletree](https://mapletree.studio/blog/websites-for-electricians-what-actually-works-2025/), [PxlPeak](https://pxlpeak.com/blog/web-design/best-contractor-website-designs-2026), [Housecall Pro](https://www.housecallpro.com/resources/electrician-websites/), [CyberOptik](https://www.cyberoptik.net/blog/high-converting-electrician-websites/), [ShiftFlow](https://www.shiftflow.app/playbook/what-pages-should-a-contractor-website-have), [Orbit Forms](https://orbitforms.ai/blog/quote-request-forms-for-contractors), [Always Do Better (panel cost page)](https://alwaysdobetterllc.com/panel-upgrade-cost/)
- [Fine Homebuilding on a "Meet the Owner" page](https://www.finehomebuilding.com/2018/08/21/why-you-need-a-meet-the-owner-page-on-your-website)

**AI-slop and template critiques (opinion pieces, often from tool vendors)**
- [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells), [Capital and Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/), [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website), [Claude Code HQ unslop playbook](https://claudecodehq.com/playbooks/unslop-ui), [CodeMySpec](https://codemyspec.com/blog/vibe-coded-websites-look-the-same), [Noqta](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026), [AI slop detection checklist](https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design), [Omnisend report coverage](https://www.digitalcommerce360.com/2026/04/08/omnisend-report-ai-slop-fake-trust-online-reviews/), [Infomedia on AI photos](https://infomedia.com/blog/dangers-of-using-ai-photos-copy-on-your-website/)

**Consumer-protection and red-flag lists**
- [Craftsman Blog](https://thecraftsmanblog.com/?p=1386632), [Texas Legal Services](https://texaslegal.org/about-us/blog/7-red-flags-to-watch-for-when-hiring-a-home-contractor/), [Checkbook](https://checkbook.org/national/electricians), [Farm Bureau Financial Services](https://www.fbfs.com/learning-center/questions-before-hiring-an-electrician)

**Exemplar sites checked directly (page text only)**
- [electrical-works.ca](https://electrical-works.ca/), [smockhvac.com](https://smockhvac.com/), [pennaelectric.com](https://pennaelectric.com/), [caseyselectric.com](https://www.caseyselectric.com/), [vancityelectric.ca](https://www.vancityelectric.ca/), [collinselectric.ca](https://www.collinselectric.ca/), [4thgenerationelectric.net](https://4thgenerationelectric.net/)

**Gaps worth a follow-up**
- Homeowner threads on r/electricians, r/HomeImprovement and local Canadian forums about what makes them distrust a contractor's site (searched once, found none).
- Licensing and advertising rules for Alberta, Quebec, the other provinces and the friend's specific US state.
- Quebec French-language requirements for commercial websites (unverified).
- Accessibility law thresholds (AODA, ADA) and Canadian privacy law (PIPEDA, BC, Quebec) as they apply to a shop this size (unverified).
- Current US rules on text-message consent (not stated here on purpose).
- Google's own current help pages on home-based profiles, verification and service-area limits.
- Visual review of the example sites in a real browser.
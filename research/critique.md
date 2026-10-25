**Corrections and additions to the draft brief**

I spot-checked eight sources with WebFetch and WebSearch. The Reddit and forum gap is still open: one search for homeowner threads on r/electricians and r/HomeImprovement returned none.

**A. Wrong, outdated or unsupported**

1. **BC licence format is wrong.** The draft says the format is "LEL" plus the number, with no spaces or dashes. The TSBC [advertising guidelines](https://www.technicalsafetybc.ca/regulatory-resources/codes-standards-regulations/advertising-guidelines) give the formats as "TSBC LXX1234567" or "LIC-1234567". The page never mentions "LEL".
   - The 1 Jan 2023 date also isn't on that page.
   - The [licensed contractor guide](https://technicalsafetybc.ca/regulatory-resources/licensed-contractor-guide) says nothing about advertising. It only says registry searches work with spaces and dashes removed.
   - The rule applies to all digital and print advertising, and a website counts. TSBC says vehicles and storefronts are not required but are "highly encouraged".
   - Fix: cite the advertising-guidelines page, give both formats, and drop the "LEL" and date claims until verified.
   - The TSBC digital badge, if used, must carry the licence number and be removed when the licence lapses.

2. **Ontario licence rule needs tightening.** The [ESA page](https://esasafe.com/contractor-licensing-master-electricians/display-ecra-esa-licence/) confirms that websites count and that vehicle numbers must be at least 1 inch high, on the back or both sides.
   - It does not give the "ECRA/ESA Lic" label or a "7-digit" format. Remove those or source them elsewhere.
   - It says only the Licensed Electrical Contractor number is required, not the master electrician number. The draft's "certificate number can't stand in for it" point is consistent with this.
   - It adds a "within 90 days of the date on your licence" timing note. The wording is unclear, so don't repeat it without confirming with ESA.

3. **The "7 times more likely within an hour" claim is unsupported.**
   - The cited [Lead Sigma page](https://leadsigma.com/resources/blog/five-minute-lead-response-stat) does not contain it. It cites MIT Lead Response Management figures of roughly 100x contact odds and 21x qualification odds at 5 minutes versus 30 minutes.
   - It calls those multiples third-party summaries and "not verified", drawn from sales-calling data. The page itself says to check against your own data.
   - Fix: say "faster replies convert better" with no number, or cite the HBR "Short Life of Online Sales Leads" piece directly after reading it.

4. **The "under 15% scroll to footer" claim is unsupported.** [Hook](https://hookagency.com/blog/about-us-website-pages/) attributes it to Baymard but gives no link, title or year.
   - The design advice (credentials near the top) is fine, but delete the number or flag it as unverified. The draft's own rule is not to quote single-source stats.

5. **US text-message consent is stale if mentioned.** The draft says TCPA was not researched, which is honest, but the search suggests more.
   - The FCC "one-to-one consent" rule was written up in many 2024 and early-2025 guides.
   - Those guides don't say whether it took effect. My recollection, which I couldn't verify, is that a federal appeals court struck it down in January 2025.
   - For a contractor texting leads, the safe practice is simple. Add an unticked consent checkbox with plain wording near the phone field, and keep a record of it.
   - Don't state the rule's status in the brief.

6. **CASL is correct as far as it goes** (six months from an inquiry), with two additions.
   - Sources differ on when the six months start. Use the conservative reading and count from the first inquiry.
   - Keep a record of the consent date. Without one you can't rely on implied consent.
   - A reply to a quote request is a transactional reply, not marketing, so the six-month point matters mainly for follow-up promotions.

7. **Structured-data advice is correct.** [Google's review-snippet page](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) confirms that a business can't get star results from reviews about itself. This applies even to embedded Google or Facebook review widgets.
   - Add: a visible on-page widget is still fine. It just won't produce stars in search.

8. **Core Web Vitals thresholds are correct** (2.5 s, 200 ms, 0.1). The "44% of WordPress sites pass vs 70 to 80% for Wix" figure is from one outlet and isn't verified. Call it indicative.

9. **Google Business Profile address advice is partly wrong.** I only found third-party guides, not Google's own page.
   - Hiding the address on a home-based business is right, but Google still needs a real address behind the profile. Never use a PO box or virtual office.
   - Guides say 2025 verification may require a video showing vehicle, tools and signage, so the owner should have the truck and tools ready.
   - One source says Sterling Sky research found that removing a displayed address can lower rankings and calls. Present hiding the address as a trade-off.
   - Add: Google's service-area guidance reportedly caps the area at roughly two hours' drive. Check this before listing a wide service area.

**B. Missing**

1. **Alberta, Quebec and the other provinces are uncovered, and the search found nothing.**
   - A search found no usable Alberta rule.
   - The only Quebec result was a 1999 draft regulation proposing to exempt electrical-trade corporation members from showing a licence number in ads. It is old and not confirmed as adopted, so it proves nothing about today.
   - Quebec has a separate, larger issue: French-language law (Charter of the French Language, Bill 96) governs commercial websites there. This is from my own knowledge and I did not verify it. If the friend is in Quebec, the site needs French content.
   - Ask the friend's province early. The licence section depends on it.

2. **Accessibility law, not just WCAG, is missing.** Ontario businesses with 50 or more employees have AODA website duties, and US ADA website lawsuits do hit small businesses. For a 1 to 10 person shop, WCAG 2.2 AA is good practice, not a legal certainty. I did not verify the legal thresholds.

3. **Cookie and analytics consent is missing.** Call tracking, analytics and embedded Google reviews or maps load third-party scripts. Add a plain privacy note and avoid a cookie banner covering the call button. Canada's PIPEDA and BC and Quebec privacy laws apply. Not verified.

4. **Lower-risk Google embeds.** A Google Maps iframe slows the page. Use a static map image linked to the Google Maps listing on mobile.

5. **Ownership and handoff.** Specify who owns the domain, hosting and Google Business Profile, and put the friend's name on all three. The brief covers building the site but not who maintains it afterwards. Contractors often get a site that dies when the developer leaves.

6. **Photo practicalities.**
   - Strip location data from photos before publishing, since job-site photos may reveal a customer's home address.
   - Get written consent from homeowners. The draft only mentions "consent".
   - Don't show unsafe work in photos, because an inspector may spot it.

**C. Advice that could itself produce a generic or AI-looking site**

1. **The brief's own "slop" checklist is partly vendor opinion, as it admits, but it could create a new template look.** Its recommended pairing ("condensed grotesque or slab") is itself the common trade-site default. The brief says "genre default, not a sin" for colours but doesn't say the same for type.
   - Add: if every contractor site in the region uses the yellow-black-condensed look, borrowing from the truck is only distinctive if the truck is.

2. **"Trust strip" followed by "reviews", "service area" and "closing call to act" is the standard section order.** The brief flags the stock "hero, features, social proof, pricing, FAQ" order as a tell, then recommends a near-identical 11-section homepage.
   - Fix: say the order is a starting point. Let the friend's strongest proof (for example a very high review count, or EV work) lead.

3. **Cost-to-the-customer structure is formulaic.** Every service page with the same sections (H1, trust strip, explainer, local proof, credentials, FAQ, call to act) is a template. Vary the pages by what each service actually needs.

4. **Placeholder service area and "since [year]" phrasing in the strong examples** will be copied verbatim by anyone using the brief. Mark them as fill-in-the-blank so they aren't published as written.

**D. Contradictions**

1. The brief says to treat single-source percentages as unproven and not to quote them, yet cites the Baymard 15%, the "7 times" HBR figure and the WordPress 44% figure as facts. Apply its own rule.
2. It tells the developer to use "real photos only" and "fewer real ones with a clean layout" if photos are scarce, but also allows stock "as a short-term placeholder". Stock placeholders are the most likely to ship by accident. Say "no placeholders in production" and plan a photo shoot before launch.
3. Section 1 says licence rules are clear for Ontario and BC. The BC format error shows that the clear-rules claim is only as good as the sourcing.
4. The brief says to show the licence on every page and to put it in a small bar, but also warns against clutter. State where it goes on mobile, where the sticky call button and a header bar compete for space.
5. The "Exemplar sites checked directly" list is called "text only", but the brief describes visual faults (hero overlays, slider images). Remove visual claims it couldn't have seen.

**E. Sources to prefer**
- Regulators: [ESA](https://esasafe.com/contractor-licensing-master-electricians/display-ecra-esa-licence/) and the TSBC [advertising guidelines](https://www.technicalsafetybc.ca/regulatory-resources/codes-standards-regulations/advertising-guidelines).
- Google: [review-snippet policy](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) and [Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds).
- Lead response: [Lead Sigma](https://leadsigma.com/resources/blog/five-minute-lead-response-stat), only as a pointer to the MIT research and with its caveats.
- Consent: [Envoke on CASL](https://envoke.com/blog/implied-consent-casl/) and the [FCC rule coverage](https://bipc.com/fccs-new-tcpa-one-to-one-consent-rules-effective-january-27-what-companies-need-to-know), both secondary. Confirm with CRTC or a lawyer.
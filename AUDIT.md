# Site Audit Backlog

Running backlog for bumpandgrindhfx.com. Updated by the weekly website agent in each `audit/YYYY-MM-DD` PR.
Full Site Audit runs the first week of each month (see CLAUDE.md). Other weeks: pre-push checks plus time-sensitive items.

## Scores

Scores out of 10. Full audits score all three pillars; weekly runs only update the Checks column.

| Date | Run | UX / Conversion | Tech / Performance | SEO | Checks |
|------|-----|-----------------|--------------------|-----|--------|
| 2026-12-01 | Full audit | 8 | 7 | 8 | JSON-LD 16/16 parse; NYE matches Bloom; 0 broken internal links |

## Open

### Critical (fix now)
- None.

### High impact (this week)
- **Newsletter web versions are behind.** Latest web issue is Nov 11. The Nov 18 issue is due on the web now and the Nov 25 issue on Dec 2. Needs the issue content added to `_newsletter-src/issues.json`, then a build. (Needs TK: issue content.)
- **"Monthly Mixes" section is stale.** Newest mix on the homepage and on Mixcloud is August 2026. Either post a new mix or soften the "Monthly" label. (Needs TK: copy.)
- **Bloom listing copy differs from the site.** Bloom says "9pm - 1am" in the description but 9:00 PM to 1:30 AM in the event times; the site and JSON-LD say 9pm-1:30am. Bloom also says "Nine years +" while the site says "Since 2016" (ten years). Not a site bug; fix on Bloom if wanted. (Needs TK.)
- **NYE "sold" count can't be verified from outside.** Bloom does not show quantity left publicly. `nye-sales.js` says 26 sold. (Needs TK: confirm.)

### Long-term (this month)
- **Homepage loads an unused font family.** The Google Fonts link on `index.html` requests Cormorant Garamond (4 styles), which the design system reserves for the 404 and the homepage never uses. Dropping it from that link saves a font CSS rule set and any font downloads, with no visual change. (Proposed; not in the "fix directly" list.)
- **Hero flyer is the LCP image and is heavy.** `DEC31-NYE-LOTSIX-HERO-FLYER.jpg` is 386 KB, saved at roughly quality 95. A WebP version with a `<picture>` fallback would likely cut it under 200 KB. Re-encoding the JPEG at q90 made it bigger, so this needs a format change, not a recompress. (Proposed: markup change.)
- **Duplicate 5.4 MB hero photo at repo root.** `/BUMPANDGRIND-HERO-TOP.jpg` is byte-identical to `/IMAGES/BUMPANDGRIND-HERO-TOP.jpg` and nothing references the root copy. Safe to delete. The `IMAGES/` copy is quality 100 at 3000x2000 and is only used as `og:image`, so visitors never download it; a 1200x630 or 1600px-wide share image would be lighter for crawlers. (Proposed.)
- **Gallery full-size photos 1 to 5 are quality 100.** About 330 to 630 KB each at only 800px wide. They load only in the lightbox. A q90 re-encode would cut roughly 70% but did not pass the visually-identical check (PSNR under 40 dB on grainy club shots), so it needs TK to eyeball it. (Proposed.)
- **Waitlist page is stale.** `waitlist.html` still says June 21 is sold out. It's `noindex`, not in the sitemap and not linked from any page, so it only matters if someone has the old link. Repoint or retire it for the next sell-out. (Needs TK.)
- **Memories gallery shows identifiable attendees.** Fine as is, but worth knowing if a takedown request comes in: 35 photos live in `IMAGES/GALLERY/` with a matching thumb in `thumbs/`, and each is one `<button class="mem-cell">` line in `index.html`. (Info only.)
- **Sitemap has no `<lastmod>`.** Optional. Google mostly ignores `changefreq`/`priority`; `lastmod` is the field it uses. Would need adding to `build.py` for the generated entries. (Proposed.)

## Done

- 2026-12-01: Meta Pixel `<noscript>` image now has `alt=""` and escaped `&amp;` in its URL on all 20 pages (hand pages directly; newsletter and rewind pages via `build.py` and a rebuild). Validation and accessibility fix, no visual change.
- 2026-12-01: Homepage mobile menu button tap target raised from 32x24 to 44x44 px. Icon position unchanged (checked in a headless browser: bars at the same x/y before and after). Added `aria-controls`, and the label now switches between "Open menu" and "Close menu".
- 2026-12-01: Checked: all 16 JSON-LD blocks parse. NYE Event JSON-LD (homepage and /nye/) matches the live Bloom page: Dec 31 2026, 9:00 PM to 1:30 AM, Lot Six, $100 CAD, on sale. All 9 NYE ticket CTAs point at Bloom event 4303 with the website tracking link. Nov 20 Marquee show is already on past-events and out of the homepage and JSON-LD; 2026 stat reads 5 of 8 sold out, which matches the list.
- 2026-12-01: Checked: no broken internal links or missing images across all 20 pages; every content image has alt text; every indexable page has one H1, a title, a meta description and a www canonical.

## Rejected / by design

- Cloudflare Web Analytics script is not in the HTML. It's injected at the edge. Never flag or add it.
- `waitlist.html` and `404.html` are `noindex` and out of the sitemap on purpose.
- Monthly mix titles name the DJs. That's the allowed exception to the no-DJ-names rule.

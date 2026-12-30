RESIDUUM PRESS COMPLETE WEBSITE — MULTI-AUTHOR BUILD V9

This package includes the full website, book covers, links, verification files,
mobile logo fixes, smaller favicon files, and revised press identity.

Confirmed wording:
- Press description does not identify Wesley F. Black as the only author
- Wesley F. Black is labeled as a featured author
- About section leaves room for additional authors and projects
- Copyright belongs to Residuum Press
- Mobile logo fix retained
- Smaller favicon fix retained

Upload the CONTENTS of this unzipped folder to Cloudflare.

VERSION 10
- Changed the site background to a soft warm grey (#d9d6d0).

VERSION 11
- Added the first complete book page: books/blind-spot.html
- Linked Blind Spot from the catalog.
- Retained the soft grey background and multi-author press identity.

VERSION 12
- Added individual pages for every remaining catalog title.
- Linked every cover and title from the catalog to its page.
- Published books retain Amazon buttons.
- Stratum and Bitter are marked Coming soon.

VERSION 13
- Removed homepage book descriptions from every catalog card.
- Kept covers, titles, labels, Book page links, and Amazon links.
- All individual book pages remain unchanged.

VERSION 14
- Removed visible 'Book page' links from the homepage.
- Removed title links.
- Book covers remain clickable and open each book page.
- Amazon links remain visible for published books.

VERSION 16 — VERIFIED
- 14 clickable covers open book pages.
- 12 solid Buy on Amazon buttons.
- 2 outlined Coming soon badges.
- No visible Book page links.
- Titles are plain text.


V10 UPDATE
- Added Fourthwall Shop links.
- Added open Submissions page and homepage card.
- Removed “Independent fiction” branding line.
- Preserved responsive hero and static-cover rendering fixes.

Update: Added HUE catalog card, supplied cover, and dedicated forthcoming book page. Purchase link intentionally omitted for later addition.

Update: HUE marked Available now and Amazon link added: B0HDH2FQ9H.

2026-12-30 SERIES SHELF — ORIGIN ASSET SYNC
- Website assets synchronized to verified 18-title Cloudflare origin package.
- SHADE, HUE, TONE and TINT have their own ordered shelf and Series navigation link.
- Existing Cloudflare Workers residuum-tone-preorder and residuum-mobile-cover-css apply production preorder labels and mobile CSS separately. Preserve those routes and the origin Worker code; this folder alone is not the full Worker configuration.
- Historical cover variants retained in Git; the verified 64-file deployable ZIP excludes them and this README.
- Deployable: residuum-press-deploy-series-20261230.zip; SHA-256 1022fd5de981ad729b77df51b8b1ff26415a12b9208cabba698202905034c580


### Evergreen catalog — 2026-12-30

All 18 book pages use permanent View on Amazon links. TINT: B0HYGJKTV4. The SHADE → HUE → TONE → TINT shelf remains in reading order. Amazon supplies live availability, formats and pricing. The static catalog makes no release-status claims; older release-status overlays must be retired. Mobile cover styling is retained. This supersedes earlier status-overlay instructions.


### Self-contained mobile styling — 2026-12-30

The verified 513-byte mobile cover patch is now included in styles.css. The asset-only deployment serves the same stylesheet on the custom domains and workers.dev origin without a separate CSS overlay. Existing security header rules and all 18 catalog entries remain unchanged.

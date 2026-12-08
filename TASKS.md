# TASKS — Omega Dental backlog

> The site is built and live, so this is the remaining work, in priority order. Do one task at a
> time, on a branch, and follow `RULES.md`. When a task is done, tick it, add the date, and log
> it in `MEMORY.md`. Add new tasks at the bottom of the right phase.
>
> Status: `[ ]` open · `[~]` in progress · `[x]` done · **Owner:** who has to act.

## Phase 0 — Now (live-site safety)

- [x] **0.1 Make `main` live again.** `main` fast-forwarded to the branch (2 Oct) and
  Settings → Pages → Source set to GitHub Actions (11 Oct); no branch deploys since. Done
  2026-10-11.

- [ ] **0.2 Domain contact verification.** · Owner: developer (Namecheap account)
  Registrar requires the contact email to be verified within 15 days of registration
  (registered 13 Sep 2026).
  *Done when:* no verification warning in Namecheap; nameservers show **Namecheap BasicDNS**.

- [ ] **0.3 Deploy the hardened Apps Script (code done 2026-10-11).** · Owner: developer
  `tools/booking-alert.gs` now reads `TO_EMAIL` and `SHARED_TOKEN` from Script Properties
  (no longer hard-coded), escapes the alert email, stores sheet values as text (no formula
  injection) and rate-limits alerts (30 per 10 min, 3 per phone). `tools/publish.gs` checks
  file contents. In Apps Script: add Script Properties `TO_EMAIL` and `SHARED_TOKEN` (=
  `OMEGA_ALERT_TOKEN` in `firebase-config.js`), paste both files, Deploy → Manage deployments →
  edit → New version. *Done when:* `checkAlertSetup` shows both, and a test booking emails.
  **Updated 2026-10-18:** `publish.gs` also refuses a content.js without price ids, warns 30
  days before the GitHub token expires, no longer puts the clinic's login email in commit
  messages, and has `checkPublishSetup()`. After pasting it, run `checkPublishSetup` once and
  note the expiry date; if under 30 days, renew the token (setup step 1) now.
- [ ] **0.5 Publish the updated `firestore.rules`** (booking IDs must be auto-generated). ·
  Owner: developer. Console → Firestore → Rules → paste → Publish.
- [ ] **0.6 Turn off public sign-up** in Firebase → Authentication → Settings → User actions →
  untick "Enable create (sign-up)". The owner list already blocks strangers; this stops
  account creation outright.
- [ ] **0.7 Replace `assets/vendor/xlsx.full.min.js` (SheetJS 0.18.5) with 0.20.3+** from
  cdn.sheetjs.com. 0.18.5 has known flaws when *reading* files (prototype pollution,
  CVE-2023-30533; ReDoS, CVE-2024-22363), which the dashboard's "Import backup" does.
  Until then, only import backups this dashboard exported.

- [ ] **0.4 Confirm the Firestore rules are published.** · Owner: developer
  `firestore.rules` is only a record. *Done when:* the Console's rules match the file exactly
  (including `validBooking()`), and a public read of `bookings` is denied.

## Phase 1 — Correctness (code only, no clinic input needed)

- [ ] **1.1 Rewrite `README.md`.** It says 12 services / 37 treatments / no backend / a single
  `index.html` / logo tapped 5 times / edit prices in `app.js`. Truth: 15 / 45 / Firestore +
  Apps Script / 30 pages / 3 taps on the footer logo / prices in `content.js` via the editor.
  Point to the six project docs instead of duplicating them.
- [ ] **1.2 Refresh `IMAGES_GUIDE.md`** — lists 12 service filenames; `content.js` now has more.
- [ ] **1.3 Define `--surface`** in `:root` (used in 4 places, currently transparent).
  *Done when:* the 4 elements have the intended background in both languages.
- [ ] **1.4 Fix `.blob` horizontal scroll** at 768px (`index.html`) and 320px (`book.html`).
  *Done when:* zero overflow at every width 320–1440.
- [ ] **1.5 Complete reduced-motion coverage** (list in `DESIGN.md` §9).
- [ ] **1.6 Bake the homepage FAQ and testimonials** for no-JS (`#faqList`, `#testGrid` are
  empty without JavaScript).
- [ ] **1.7 Remove stale comments** in `tools/bake-gallery.js` that call Bangla the default.
- [ ] **1.8 Add `tools/check.js`** — a no-dependency pre-push check: tag balance, local links
  resolve, no duplicate ids, JSON-LD parses, I18N key parity, every `?service=` resolves.
  *Done when:* it runs clean on `main` and fails on a deliberately broken link.

- [ ] **1.14 Unstyled WhatsApp link after the footer on 24 pages.** Service, blog, gallery,
  careers, book and treatments pages end with `<a class="fab" href="https://wa.me/8801706516868">`,
  but no `.fab` rule exists, so it shows as a bare icon on a white strip under the footer. Style
  it as a floating button (clear of the footer credit) or remove it. Found 2026-12-04.
- [x] **1.15 Calculator units up to 32** (was 20). Done 2026-12-08.
- [x] **1.13 Developer credit in the footer** (Future Stack Solutions, own WhatsApp link, both
  languages, every public page). Done 2026-12-04.
- [x] **1.12 Editor: stale drafts and the photo list.** A draft saved on a device used to load
  over newer live content and could be published back; now drafts carry their base and the
  editor pauses publishing on a mismatch. The draft also never held `photos`, so a publish would
  have dropped the list from content.js (and errored after committing a new photo). Done
  2026-10-18.
- [x] **1.11 One price list for the whole site.** Price rows have ids; 40 service-table cells,
  13 treatments cards and the treatments JSON-LD follow `content.js` via `tools/sync-prices.js`,
  which the deploy runs. Done 2026-10-18.
- [x] **1.10 Before/after slider stole touch scrolling on phones** — drag only from the divider.
  Done 2026-10-02.
- [x] **1.9 Before/after cards collapsed to ~13×10px** — `width:100%` on `.ba`, cache-buster
  bumped. Done 2026-09-30 (on the branch; goes live with 0.1).

## Phase 2 — Needs the clinic

- [ ] **2.1 Real FAQ answers** (sterilisation routine, same-day emergencies, payment methods,
  parking) → homepage FAQ + `FAQPage` JSON-LD. · Owner: clinic supplies, developer builds.
  Do not write answers on the clinic's behalf.
- [ ] **2.2 Verify the street address** against the Google Business Profile, character for
  character, in `app.js` (`contact_addr`) and the JSON-LD.
- [ ] **2.3 Real before/after photos** with patient consent, to replace the illustrative set.
- [ ] **2.4 Ask for Google reviews** using the review QR at the front desk.
- [ ] **2.5 Confirm five prices with the clinic** (asked 2026-10-18). · Owner: clinic answers,
  developer edits `content.js` (or the clinic uses the editor) and links the cell.
  (a) Composite Crown: crowns page ৳5,000, price list ৳6,500 — cell unlinked.
  (b) Tooth Shaping: cosmetic page ৳3,500, price list (fillings) ৳500 — same treatment? Cell
  unlinked. (c) Milk tooth extraction: ৳1,000 (surgery list) and ৳1,500 (kids list) — which?
  (d) ~~"Painless Extraction & Surgery" headline ৳5,000–8,000~~ — answered 2026-11-19: ৳5,000–10,000.
  (e) Dentures headline ৳5,000–8,000, while complete denture is ৳22,000.
  *Done when:* each has one answer in `content.js`, (a)/(b) cells carry `data-price`, and
  `sync-prices.js --check` is clean.

## Phase 3 — Hardening

- [ ] **3.1 App Check enforcement** — only after the Console shows nearly all traffic verified
  for two weeks, and only once the sweep's reads are confirmed unaffected.
- [ ] **3.2 Content-Security-Policy rollout** — test on a branch deploy first; a wrong
  `connect-src` breaks booking and sign-in silently.
- [ ] **3.3 Reconcile generators with hand-edited pages** so `gen-services.js` can run without
  `--force` and without losing edits or sitemap URLs.
- [ ] **3.4 Tokenise recurring hard-coded colours** (`DESIGN.md` §9).

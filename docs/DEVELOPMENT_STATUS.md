# ELESCO — Development Status & Continuity Tracker

- **Mode:** Normal Development Mode (Step 4 Repo & Production Sync — Branch `feat/admin-cms`)
- **Primary Workspace:** `ELESCO-Website` (`iqbalshahrul2705-dev/elesco-fkab-website-v2`, branch `feat/admin-cms` based on `origin/main` `208e8104507d13c3d682631c40696c1a2a73b315`)
- **Primary Agent Role:** Continuation Developer (Google Antigravity)
- **Frozen Migration Baseline:** Local read-only `docs/migration/` (`00_START_HERE.md` and `20_ANTIGRAVITY_VERIFICATION_REPORT.md`, excluded from public Git via `.gitignore`) *(do not repeat the migration audit unless explicitly requested)*
- **Protected Private Archive (Read-Only, Outside Git):** Sibling local `ELESCO-Private-Archive` directory

> **Update Protocol:** Update this file whenever a development task is completed, a product/architecture decision is approved, a verification check is run, or a production prerequisite is resolved. Do not expose credentials, raw transcripts, personal evaluator records, or the full `SCRIPT_URL` deployment identifier here.

---

## 1. Architecture & Non-Negotiable Boundaries

- **Institutional Site (`index.html`, `styles.css`, `script.js`, `content/*.json`):** Vanilla HTML5/CSS3/ES6 static site with no build step, bundler, or framework. ELESCO leads as primary identity, with FKAB as faculty authority and USIM (`Naqli + Aqli`) as ethical/educational foundation.
- **Repeatable Content Isolation (`content/`):** Leadership (`leadership.json`), Programs & Activities (`programs.json`), Gallery (`gallery.json`), News & Announcements (`announcements.json`), and Partners & Collaborations (`partners.json`) are maintained in JSON so future committees do not edit HTML.
- **Permanently Excluded Sections:** `Projects`, `Achievements`, and `Departments` remain removed for sustainability and authenticity; do not recreate them without a new approved decision.
- **EPEXS 2026 Routes (`epexs-2026.html` + `archive-epexs-2026.html`):** Reconciled in Step 4 (`2026-12-10`) to match post-event production truth: `epexs-2026.html` serves the official `"EPEXS 2026 - Event Concluded"` portal, while `archive-epexs-2026.html` preserves the Phase 2 evaluation form (`evaluatorCategory` + hardened modal accessibility) as a **locked, read-only historical archive** (`noindex, nofollow`, archive notice banner, `#submitBtn` disabled, `SCRIPT_URL` & `fetch` POST logic removed). Google Apps Script (`Code.gs`) and `Main Sheet (All)` remain intentionally deferred out of scope.
- **Separate Express Portal (`ELESCO-Private-Archive/elesco-portal`):** Independent historical Node/Express prototype (`backend-iqbal`, `a97830ce655ac40ab93c702acdf8cb22e7ca3e76`, dirty `public/index.html`). Not a replacement for the static site and not wired to EPEXS evaluation submission.

---

## 2. Established & Approved Decisions

| Date | Decision | Scope & Constraint |
|---|---|---|
| May 2026 | Institutional ELESCO identity leads; JSON-backed repeatable content | Keep no-build static architecture; preserve palette (`#071b4d`, `#0b1736`, `#3b82f6`, `#67e8f9`), `8px` radius, typography (`Sora`/`Manrope`/`Inter`), and JSON separation. |
| May 2026 | Permanent removal of `Projects`, `Achievements`, `Departments` | Authenticity over filler; Decap CMS documented as optional future path (not implemented). |
| Jun 30–Jul 1, 2026 | EPEXS Phase 1 UI Alignment (`epexs-2026.html`) | Reuse ELESCO tokens/primitives, optimize for 20–30 consecutive project evaluations, preserve all form IDs, names, rubrics, 4 project branches, and submission behavior. |
| Jul 1, 2026 | EPEXS Phase 2 `Evaluator Category` (`epexs-2026.html` + `Code.gs`) | Required dropdown (`Industry Panel`, `USIM Academic Panel`, `Visitor`) placed between `jurorName` and `projectCategory`, shown in confirmation modal, posted as `evaluatorCategory`, stored in Sheet Column `D` with `\|\| ""` legacy fallback after Sheet migration. |
| Dec 9, 2026 | Transition to Normal Development Mode in Antigravity | Treat `ELESCO-Website` + local `docs/migration/` + `20_ANTIGRAVITY_VERIFICATION_REPORT.md` as the accepted baseline; preserve source and production until explicit user development instructions. |
| Dec 9, 2026 | Local Quality & Accessibility Patch (`2026-12-09`) | Completed local-only surgical patch for doubled URL slashes, manifest icon paths & `<link rel="manifest">` parity, and `#confirmModal` keyboard accessibility / `44x44px` mobile touch polish while keeping GitHub `v2` linkage, Apps Script deployment, and Netlify drift untouched. |
| Dec 10, 2026 | Step 2 CMS-Ready Renderer & CSS Upgrade (`script.js` + `styles.css`) | Added backward-compatible optional field rendering (`draft`/`hidden`, `pinned`, `status`, `image`/`photo`/`logo` + alt fallbacks, `dateLabel`/`location`/`programName`, `details`, `memberName`/`leadName`/`session`, external CTA links), null-safe escaping, strict `sanitizeUrl()` protocol guard, and empty-state fallbacks while keeping all 5 `content/*.json` files untouched ahead of Step 3 `/admin` Sveltia CMS setup. |
| Dec 10, 2026 | Step 3 Local-Ready `/admin` Sveltia CMS Portal (`admin/` + `assets/uploads/`) | Created `admin/index.html`, `admin/config.yml` (`editorial_workflow`, `media_folder: "assets/uploads"`, `public_folder: "/assets/uploads"`, 1MB client-side WebP/SVG optimization, bilingual BM/EN AJK labels across all 5 files collections), and `assets/uploads/.gitkeep`; kept live Cloudflare Worker OAuth (`auth_type: additions` + `base_url`) commented out pending Step 5. |
| Dec 10, 2026 | Step 4 Repo & Production Sync (`epexs-2026.html`, `archive-epexs-2026.html`, `feat/admin-cms`) | Reconciled live Netlify EPEXS drift (`epexs-2026.html` = normalized `"Event Concluded"` portal; `archive-epexs-2026.html` = locked read-only historical evaluation form with `0` live POST capability), attached workspace non-destructively to `iqbalshahrul2705-dev/elesco-fkab-website-v2` (`origin/main` `208e8104`) on PR branch `feat/admin-cms`, and deferred `Code.gs` / Google Sheet out of scope. |
| Dec 10, 2026 | Step 4B Official Domain Update (`https://elesco-usim.netlify.app`) | Updated official Netlify production domain to `https://elesco-usim.netlify.app` across `admin/config.yml`, `index.html` (metadata, JSON-LD, and Contact Official Website link/label), `epexs-2026.html`, `archive-epexs-2026.html`, and `docs/DEPLOYMENT_GUIDE.md` on PR #7 (`feat/admin-cms`). |

---

## 3. Development Progress & Latest Verification Results

### Completed Milestones
- [x] **Institutional Platform Cleanup** — Approved 9-section layout, 5 JSON datasets, accessibility/responsive hardening, and committee maintenance docs (`docs/`).
- [x] **EPEXS Phase 1 UI Redesign** — Visual/structural alignment of `epexs-2026.html` with ELESCO design tokens, hero shell, responsive score grid, and rubric fallbacks.
- [x] **EPEXS Phase 2 Evaluator Category** — End-to-end `evaluatorCategory` field in `epexs-2026.html` (UI, modal summary, `URLSearchParams`) and 15-column `Code.gs` (`A:O`, Column `P` untouched).
- [x] **Migration & Antigravity Onboarding Verification (`2026-12-09`)** — Accepted by user.
- [x] **Local Quality & Accessibility Patch (`2026-12-09`)** — Completed 3 local surgical workstreams: (1) normalized all 30 unintended doubled URL slashes (`https://elesco-dev.netlify.app//` -> `https://elesco-dev.netlify.app/`) in `index.html`, `epexs-2026.html`, and `docs/DEPLOYMENT_GUIDE.md`; (2) fixed `assets/fkab-favicon/site.webmanifest` icon paths (`/assets/fkab-favicon/web-app-manifest-192x192.png` & `512x512.png`), explicit `any` + `maskable` purpose entries, `start_url`/`scope`/`theme_color`, and added missing manifest metadata tags to `epexs-2026.html`; (3) hardened `#confirmModal` keyboard accessibility (`role="dialog"`, `aria-modal="true"`, `aria-hidden`, `aria-labelledby`, `aria-describedby`, `44x44px` `<button type="button">` close button, focus transfer & restoration, `Tab`/`Shift+Tab` trap, `Escape` & backdrop close, body scroll lock reset, high-contrast `:focus-visible` outlines, clickable comment `<label for>` associations, post-reset `.required` cleanup, and `44x44px` `.nav-toggle`).
- [x] **Step 2 CMS-Ready Renderer & CSS Upgrade (`2026-12-10`)** — Upgraded `script.js` and `styles.css` with 100% backward-compatibility for untouched `content/*.json`: null-safe `escapeHtml()`, `sanitizeUrl()` (`http://`/`https://`/safe relative paths only), `isVisible()` (`draft`/`hidden` filter), stable `pinned` sorting, grid-spanning empty-state `.content-fallback` messages, and token-aligned rendering for optional media (`image`/`photo`/`logo` + alt fallbacks), `status`/`session`/`Pinned` badges, `dateLabel`/`location`/`programName`, multi-paragraph `details`, `memberName`/`leadName`, and `>= 44px` `rel="noopener noreferrer"` CTA links.
- [x] **Step 3 Local-Ready `/admin` Sveltia CMS Portal (`2026-12-10`)** — Created `admin/index.html` (`noindex, nofollow`, ELESCO favicons, `<link href="/admin/config.yml" rel="cms-config-url">`), `admin/config.yml` (100% mapped to Step 2 `script.js` & `content/*.json` schemas, `editorial_workflow`, 1MB WebP/SVG media optimization, bilingual BM/EN AJK labels/hints, list `summary` templates, commented Step 5 Cloudflare Worker placeholder), and `assets/uploads/.gitkeep`.
- [x] **Step 4 Repo & Production Sync — EPEXS Archive Reconciliation + GitHub `v2` PR Branch (`2026-12-10`)** — Moved and locked the Phase 2 evaluation form at `archive-epexs-2026.html` (`noindex, nofollow`, top archive notice banner, disabled `#submitBtn`, `0` external POST capability), fetched and normalized the live `"EPEXS 2026 - Event Concluded"` portal into `epexs-2026.html`, verified all 4 routes (`index.html`, `/admin/`, `epexs-2026.html`, `archive-epexs-2026.html`) at `1440x900` & `390x844`, hardened `.gitignore`, and pushed PR branch `feat/admin-cms` from `origin/main` (`208e8104507d13c3d682631c40696c1a2a73b315`) without touching `main` or `Code.gs`.
- [x] **Step 4B Official Netlify Domain Alignment (`2026-12-10`)** — Replaced legacy `elesco-dev.netlify.app` / `tangerine-crostata-9b6055.netlify.app` production URLs with the official domain `https://elesco-usim.netlify.app` across `admin/config.yml`, `index.html`, `epexs-2026.html`, `archive-epexs-2026.html`, and `docs/DEPLOYMENT_GUIDE.md` on PR #7 (`feat/admin-cms`).

### Latest Verification Results (`2026-12-10` Step 4 Pre-Sync Gate)
| Check | Result | Notes |
|---|---|---|
| 4-Route Desktop (`1440x900`) & Mobile (`390x844`) Browser QA | **PASS** | `index.html`, `epexs-2026.html` ("Event Concluded"), `archive-epexs-2026.html` (locked archive), and `/admin/` rendered with `0` console errors, `0` uncaught exceptions, `0` local HTTP `404`s, `0` unintended `//` paths, and `0` horizontal overflow. |
| `archive-epexs-2026.html` Read-Only Submission Lock | **PASS** | `#submitBtn` and `#confirmSubmitBtn` disabled (`aria-disabled="true"`), `SCRIPT_URL` and `fetch()` completely removed from archived HTML, and synthetic submit/Enter attempts fired `0` POST requests and `0` requests to `script.google.com`. |
| `python docs/migration/evidence/migration_audit.py verify-site .` | **PASS** | Exit `0`; `25/25` static HTTP `200`s, unique IDs, valid local `href`/`src` (including `epexs-2026.html` -> `archive-epexs-2026.html` & `index.html`), `node --check` exit `0`, and untouched SHA-256 hashes on all 5 `content/*.json` files. *(Expected delta: pre-conclusion ZIP comparison & `migration_flow_check.cjs` target the active form previously at `epexs-2026.html`, now intentionally archived and locked at `archive-epexs-2026.html`.)* |
| Git Lineage & Secret Hygiene (`feat/admin-cms` vs `origin/main`) | **PASS** | Non-destructive `--mixed` attach onto `origin/main` (`208e8104507d13c3d682631c40696c1a2a73b315`); `.gitignore` excludes OS/temp/secret files and local `docs/migration/`; `Code.gs` left unstaged/untouched; `0` credentials or private records staged. |

---

## 4. External Service & Sync Status

1. **GitHub `v2` Repository (`iqbalshahrul2705-dev/elesco-fkab-website-v2`) — `LINKED ON PR BRANCH (feat/admin-cms)`**
   - Workspace attached non-destructively to `origin` (`https://github.com/iqbalshahrul2705-dev/elesco-fkab-website-v2.git`) with branch `feat/admin-cms` rooted at `origin/main` (`208e8104507d13c3d682631c40696c1a2a73b315`).
   - Remote `main` remains untouched pending Pull Request review and Netlify Deploy Preview verification.

2. **Netlify Production Site (`https://elesco-usim.netlify.app/`) — `LINKED TO GITHUB V2 / PR #7 DEPLOY PREVIEW READY`**
   - Official Netlify site connected to `iqbalshahrul2705-dev/elesco-fkab-website-v2` is now **`https://elesco-usim.netlify.app/`** (replacing prior `elesco-dev.netlify.app` references across HTML metadata, JSON-LD, `/admin/config.yml`, Contact link, and deployment docs).
   - Past post-event drift from `elesco-dev.netlify.app` is reconciled in Git on `feat/admin-cms` (`epexs-2026.html` = `"EPEXS 2026 - Event Concluded"`, `archive-epexs-2026.html` = locked read-only evaluation archive).
   - **Action needed:** Review PR #7 (`feat/admin-cms -> main`) and merge to `main` once ready.

3. **Google Apps Script (`Code.gs` / `SCRIPT_URL`) & Bound Google Sheet (`Main Sheet (All)`) — `DEFERRED OUT OF SCOPE`**
   - Intentionally deferred out of scope (`Code.gs` left unstaged and untouched on GitHub; `archive-epexs-2026.html` disconnected from `SCRIPT_URL` so zero live submissions can occur). Any future evaluation cycle requires read-only Sheet/Apps Script verification and paired schema rehearsal first.

---

## 5. Known Issues & Technical Debt Backlog

| Priority | Area | Issue Summary |
|---|---|---|
| **Deferred** | Apps Script / Sheet (`Code.gs`) | Deferred out of scope while EPEXS 2026 is concluded and archived read-only; if reopened for a future exhibition cycle, address `LockService.getScriptLock()` concurrency and verifiable non-`no-cors` receipt alongside paired Sheet schema inspection. |
| **Low** | Archive Copy / UX (`archive-epexs-2026.html`) | Historical archived form retains original `"Industry Panel Evaluation"` headings and `900x120` rubric PNG dimensions (`27–37px` tall on narrow phones). |
| **Low** | Asset Performance | Embedded-raster SVG sizes remain large: `LOGO_USIM_FKAB.svg` (`4.86 MB`), `favicon.svg` (`2.03 MB`), `LOGO_ELESCO_FKAB.svg` (`1.01 MB`). |

---

## 6. Pending Development Queue (Next Phase: Step 5 Live Auth & Handover)

*Step 4 EPEXS archive reconciliation and `feat/admin-cms` branch sync completed on `2026-12-10`. Next phase awaits PR Deploy Preview verification and user instruction:*

1. **Step 5 — PR Merge, Sveltia CMS Live 2-Account Auth & Handover Docs (`NEXT PHASE`)** — Review Netlify Deploy Preview and merge `feat/admin-cms -> main`, wire Sveltia CMS `auth_type: additions` / Cloudflare Worker OAuth proxy for the 2-account MT & Multimedia workflow, configure MT approval notifications, and author `docs/ADMIN_GUIDE.md`.
2. **Deferred Future Evaluation Cycle (Out of Scope)** — Only if reopening EPEXS in a future academic year: verify Google Sheet/Apps Script state, rehearse Column `D` / `LockService` rollout, and spin up a fresh event route.
3. **Optional Visual & Asset Roadmap** — Replace embedded-raster SVGs with clean official vector exports and populate council JSON records via `/admin`.

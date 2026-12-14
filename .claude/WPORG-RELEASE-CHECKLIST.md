# WP.org Release Checklist: issues and plan (3.0.2)

Source: the bPlugins WP.org Release Checklist report "Video Background Block 3.0.1 Checklist"
(https://claude.ai/artifact/UbeYMTPhgEirR3f3hmkxpC, 78 rules, checked against git HEAD `d79f865` on 2026-12-12).
Every claim below was re-checked by reading this repo on 2026-12-12 (no code run, no code changed). Line numbers are for
`d79f865` unless a line says otherwise.

**Verdict of the report: No-go.** 34 pass, 26 fail (22 blocking: 5 critical, 17 major), 16 verify by hand, 2 N/A.
Our re-check confirms every blocking fail. Where it adds or corrects something, the row says **Re-check:**.

> **The one rule still applies:** a fix must not change what existing users' saved pages look like or do.
> Each item has an **Old users** note. Items marked ⚠ conflict with that rule as the report words them; they need a decision first.

## Second checklist run (main `e94f39f`, 2026-12-14): 8 fails, all fixed

The re-run of the same report found 53 pass, 8 fail (LIC-3, TRL-4, TRL-5, TRL-6, STD-7, STD-8, LIB-4, RDM-1), 15 verify, 2 N/A.
All 8 are fixed with old-user output unchanged; what changed, how it was tested and the evidence are in
[screenshots/wporg-8fixes/README.md](screenshots/wporg-8fixes/README.md). Still open from that run: the "Verify by hand" items
(TRL-1, REM-1, REM-3 owner decisions; PROC-5 Pro; RDM-4/RDM-5 SVN release steps) and the "Outside the checklist" notes.

## Status after the fix round of 2026-12-14 (uncommitted, on top of `cc5e7ce`)

Report: [screenshots/wporg-fixes/index.html](screenshots/wporg-fixes/index.html). Old-user regression: same as the baseline
except intended changes (see the report). No version change, no commit, no push (per the request).

| Item | Status |
|---|---|
| ADM-1, ADM-2, ADM-4, REM-2, STD-12, LIB-2, freemius-lite bugs (§5) | **Fixed: freemius-lite removed** (`vendor/`, `bvbb_fs`, activation hook, `gulpfile.mjs`, fs-deploy), structure as in animated-text-block. Free stays inert while `video-background-block-pro/index.php` is active (`index.php` guard); tested with the Pro copy |
| ADM-2 / RDM-5 | Fixed: `VBB_VERSION` = plain version, dashboard CSS uses the asset hash, dev host and `HTTP_HOST` branch removed |
| PRV-1, PRV-2, SVC-4 | Fixed: bundled `src/admin/utils/product-20161.json`, Deal page removed, logos in `assets/images` |
| REM-1 | Fixed: option `video_background_block_google_fonts`, Settings card, editor flag `window.videoBackgroundBlockGoogleFonts`. First value is 1 when a saved section already uses a Google font (`Layers::siteShowsGoogleFont`), else 0 |
| SEC-2, SEC-9 | Fixed: template import `wp_kses_post` for users without `unfiltered_html` |
| SEC-3, SEC-10 | Fixed: `esc_url`/`esc_attr` in `render.php`, escaped plugin-row link, `ABSPATH` guards incl. `*.asset.php` |
| STD-4 | Fixed: text domain `video-background-block` everywhere (+ bpl-tools via `build-tools/bpl-tools-i18n-loader.js`), `languages/video-background-block.pot` |
| STD-5, STD-7, STD-8 | Fixed: relative links; `VBB\Render` class; `Video_Background_Block_Plugin`; `uninstall.php` |
| §5 `extract()`, `esc_like`, dead fallback code | Fixed |
| RDM-1, PRV-3, SVC-1, LIB-1/3/4, LIC-2/4, PROC-4 | Fixed (readme sections, dashboard texts, production build, CI file list) |
| RDM-3 version 3.0.2 + changelog, LIC-3 tag | **Open** (no version change / no commit allowed) |
| TRL-3 | Open: needs a decision (changes the editor UI) |
| TRL-5, REM-3, SVC-2 | By design / outside the code |
| Template favourites per user (§5) | Not changed: would lose the saved site-wide favourites |

## Urgent, before anything else

1. **The live 3.0.1 on WordPress.org contacts `templates.bplugins.com` with no consent step.** The repo fix (`d79f865`) has
   not shipped. Releasing it soon matters more than any other item here.
2. **Ship as 3.0.2.** SVN `tags/3.0.1` already exists with different code. Never change `tags/3.0.1`.
   GitHub has no tags (`git ls-remote --tags origin` is empty).
3. **Build with bpl-tools ≥ v2.0.0** (local is v2.3.1, `5e007c5`). An older bpl-tools has no `consent` prop, so the Template
   Library would stay empty.

---

## 1. Critical fails (block release)

| ID | Issue | Evidence (verified) | Fix | Old users |
|---|---|---|---|---|
| **LIC-2 / LIC-3** | The shipped build can't be traced to public source | `src/` not in the zip (`package.json:20`); readme has no repo, build or bpl-tools note; no git tags; most of `build/admin-dashboard.js` is bpl-tools code | Add a `== Source code and build ==` readme section (repo URL, tag `3.0.2`, bpl-tools URL + tag/commit, `npm ci && npm run build`); create annotated tags `3.0.2` in both repos. bpl-tools (`github.com/bPlugins/bpl-tools`) must be public, or copy the used files in | No effect |
| **TRL-1** ⚠ | Pro features ship in Free, only hidden by UI filters | `src/Layers/options.js:35-37` (`PRO_ENTRY_EFFECTS`, `PRO_LOOP_EFFECTS`, `PRO_PLAY_MODES`); filtered at `AnimationPanel.js:48`, `LoopPanel.js:7`; `src/Layers/runtime.js` (464 lines) still runs play modes `every`/`repeat` (`:132`, `:164`), Number Counter (`:176`, `:345`), Word-by-Word | **Decision needed.** A: make them free (lowest risk). B: remove the Pro values from the Free editor, keep the runtime only to render saved content, explain to reviewers | **Option C (move the runtime to Pro) breaks old pages:** saved counters, replays and Pro effects would stop working when Pro is off. Recommend A or B. The runtime must stay |
| **PRV-1** | Dashboard calls `api.bplugins.com` without consent | `fetch(https://api.bplugins.com/wp-json/bpl/v1/products/…)` on Pricing, Feature Compare and Deal pages (`build/admin-dashboard.js:164,1006,1897` at HEAD; still 5 hits in the uncommitted v2.3.1 build). Host not in the readme | **Re-check:** no bpl-tools change is needed. `bpl-tools/Admin/Pricing/Base.js` takes a `product` prop and `FeatureCompare/Base.js` takes `plans`/`freemius`, so the plugin can render the Base components with bundled product data. Or drop the 3 routes and link to the pricing page in a new tab | Admin-only. Pricing figures in a bundled copy need updating each release |
| **REM-1** ⚠ | Google Fonts load with no opt-in | Front end `includes/Layers.php:113-118` (called from `render.php:7-9`); editor `src/Layers/utils.js:59-61`, `editorFont.js`, `TypographyPanel.js`. bpl-tools' `setGoogleFonts` switch exists but isn't used | Add a `vbbOptions` key "Load Google Fonts" (Settings page), gate PHP and JS on it, list Google Fonts in the readme | **Default off changes existing pages:** any layer using a Google font falls back to the theme font. Choose one: (a) default off for new installs and on for sites that already saved a Google font (set on upgrade, still admin-switchable), and explain to reviewers; (b) serve the font files locally instead of from Google (no visual change, no remote call). Needs a decision |

## 2. Major fails (block release)

### Admin behaviour

| ID | Issue | Evidence | Fix | Old users |
|---|---|---|---|---|
| **ADM-4** | Deactivates and installs other plugins | `index.php:22-33` activation hook deactivates `video-background-block/index.php` and `-pro`; `vendor/freemius-lite/start.php:57-66` `set_basename()` deactivates free and Pro, called from `index.php:35-36`; Our Plugins page installed/activated via `POST /wp/v2/plugins` (HEAD build), `displayOurPlugins: true` (`src/admin/utils/data.js:18`) | Delete the activation hook; replace `index.php:35-36` with `if ( function_exists( 'bvbb_fs' ) ) { return; }` (first confirm Pro has its own guard). **Re-check:** the uncommitted v2.3.1 build no longer installs: Our Plugins now links to `plugin-install.php` (0 hits for `wp/v2/plugins`). Committing that build fixes part 3 | Check that Free + Pro installed together still load only one copy |
| **ADM-1** | JS redirect to the opt-in page | `FSActivate.php:251-259` `admin_head()` prints `window.location.href=…` on the first admin view when `{prefix}-redirect` is missing; not tied to activation, no bulk-activate skip | In freemius-lite: activation transient + `wp_safe_redirect` on `admin_init`, skip `activate-multi`; keep reading the old option so sites that already saw it never redirect again | Keep the old option key |
| **ADM-2** | Wide asset loading, `time()` versions | freemius-lite notice script on every admin page (`FSActivate.php:300`), opt-in assets on plugins.php (`:303-307`); `time()` at `index.php:40-49` (`localhost`/`plugins.local`), `FS_Lite.php:47`, `vendor/freemius-lite/config.php:12` (always) | Scope to own screens; real version numbers | None |

### Security

| ID | Issue | Evidence | Fix | Old users |
|---|---|---|---|---|
| **SEC-2** | Unsanitized input | `includes/Templates/Templates.php:317` `wp_unslash( $_POST['original_content'] )`; `index.php:42-45` raw `$_SERVER['HTTP_HOST']` | `wp_kses_post( wp_unslash(…) )`, then import all 30 free templates and check nothing is stripped (SEC-9); sanitize `HTTP_HOST` or drop the localhost branch (RDM-5) | Only new template imports; saved pages unchanged |
| **SEC-3** | Unescaped / wrongly escaped output | `src/render.php:377` `echo $overlayStyle`; URLs with `esc_attr` at `:296-298, 312-317, 332…369`; `index.php` plugin-row link text from `__()` printed unescaped (`~:229, :241`); `FSActivate.php:243,257,272` | `esc_attr( $overlayStyle )`, `esc_url()` for URL attributes, `esc_html__()` | **Re-check:** every part of `$overlayStyle` is already `esc_attr`'d (`:263-272`) and `esc_attr` doesn't double-encode, so wrapping it gives identical output. `esc_url` encodes spaces and drops unknown protocols: run the 15 old-user fixtures and diff the HTML |
| **SEC-10** | No direct-access guard | No `ABSPATH` check in `src/render.php` (→ `build/render.php`), `vendor/freemius-lite/start.php`, `includes/GetCSS.php`, `FSActivate.php`, `Freemius_Lite.php` | Add `if ( ! defined( 'ABSPATH' ) ) { exit; }` | None |

### Standards

| ID | Issue | Evidence | Fix | Old users |
|---|---|---|---|---|
| **STD-4** | Text domain isn't the slug | `video-background` in the header (`index.php:12`), `block.json:13`, PHP, JS, `languages/`; 662+ bpl-tools calls without a domain | Change to `video-background-block` everywhere; add a Babel step in `webpack.config.js` that adds the domain to bpl-tools calls; regenerate `languages/` | English sites unchanged. WP.org language packs are keyed by slug, so translations start working. Rename/regenerate the shipped `.json`/`.mo` files |
| **STD-7** | Unprefixed names | AJAX `get_license_status`, `activate_freemius_license`, `deactivate_freemius_license` (`includes/adminMenu.php:11-13`), JS global `apbAdmin` (`:278`), freemius-lite `unique_id` option and `wp_ajax_fs_init` | Remove the dead licence handlers and `apbAdmin` (check Pro first); in freemius-lite rename, reading the old key as fallback; **never delete `unique_id`** | Keep every stored name |
| **STD-8** | Exists-checks on own code; 3-char prefix | `render.php:11-94` six `vbb_*` functions inside `function_exists`; `class_exists` at `index.php:110`, `class-vbb-promo-banner.php:7` | Move the render helpers into a namespaced class loaded once. **Re-check:** don't just delete the `function_exists` wrappers: `render.php` runs once per section, so a second section would fatal with "Cannot redeclare". Keep `vbb/video-bg`, CPT/shortcode `vbb`, `vbb*` options, `_vbb_templates_image_hash`; explain the prefix to reviewers | Output must stay byte-identical |
| **STD-5** | Hard-coded `/wp-admin/` URLs | `src/Layers/options.js:96`, `src/template-library/TemplateLibrary.js:18`, `src/Components/Backend/Settings/Settings.js:100,161,166,170,175` | Relative `admin.php?page=video-background-block-dashboard#/pricing` (all callers are inside `/wp-admin/`) | Editor upsell links only |
| **STD-12** | Printed `<style>`/`<script>` | `includes/class-vbb-promo-banner.php:94-297` style, `:313-363` script; `FSActivate.php:240-246, 256-258` | `wp_add_inline_style/script`. The BFCM sale ended (`Deal::END = 2026-12-07 23:59:59 UTC`), so the banner can be removed | Admin only |

### Free vs Pro, readme, files

| ID | Issue | Evidence | Fix | Old users |
|---|---|---|---|---|
| **TRL-4** | Lock controls and lock CSS ship in Free | `ProControls` barrel import in `Settings.js`, `Panels/{Animation,Count,Interactivity,Loop,WordStagger}Panel.js`, `TemplateLibrary.js`; `bplProIdentifier` in HEAD `build/index.js` (2), `template-library.js` (2), both CSS (7 each); dead licence handlers `adminMenu.php:11-13, 21-113` | Import `AdvertiseCard` from its own file, production build, `grep -c bplProIdentifier build/*` = 0; remove the handlers after checking Pro | Editor UI only; re-check the upsell cards look the same |
| **RDM-1 / PRV-3 / SVC-1** | Free/Pro mixed up; services missing | Readme short description (line 12) promises YouTube/Vimeo; `data.js` `description`, `keywords`, onboarding steps say YouTube/Vimeo/overlays/height/padding as if free, while `proFeatures` lists free items (Shortcodes, MP4/WebM/OGG, layer controls, "18 entry animations"). `readme.txt:118` says one service | Rewrite readme + `data.js` lists to match the code; add External services entries for api.bplugins.com, wp.freemius.com, img.freemius.com, checkout.freemius.com, fonts.googleapis.com/fonts.gstatic.com, YouTube (+ youtube-nocookie), Vimeo, bblockswp.com (hotlinked template videos) | Text only |
| **LIB-4** | Unused files | `build/bpl-icons-{bootstrap,fontawesome,lucid}.js`; ace, diff-match-patch, csslint, dnd-kit, immer in the editor bundle; `.map` files; dead PHP (licence handlers, `apbAdmin`, `licenseActiveNonce` `adminMenu.php:144`, `templates-data.json` fallback `Templates.php:99`); `languages/video-background-en_US.*` | Release with `npm run bundle` (production); trim bundles; drop the dead PHP and en_US copy | Verify the editor after trimming |
| **RDM-3** | No version bump | Still 3.0.1 at `index.php:5` and `:48`, readme Stable tag, `src/block.json`, `package.json:3`; `'3.0.0'` fallback `adminMenu.php:143` | Bump all to 3.0.2, add a changelog entry | `block.json` version busts the CSS/JS cache (wanted) |

## 3. Minor fails (don't block)

- **PROC-4:** no CI. Add Plugin Check and phpcs (GitHub Actions).
- **LIC-4:** `src/` imports `../../bpl-tools` with no readme note (covered by the LIC-2 section).
- **PRV-2:** same browser fetch as PRV-1.
- **SVC-4:** ps.w.org images (`data.js` logo) and Freemius assets not listed.

## 4. Verify by hand (16)

| ID | What to check | Notes from our side |
|---|---|---|
| PROC-1 | Get the WP.org review email and tick each item | No email in this repo |
| PROC-3 | Second-model cross-check if required | |
| PROC-5 | Mirror the fixes in Pro; Pro keeps `function_exists('bvbb_fs')`, no name clashes | Pro isn't in this workspace |
| PROC-6 | Closure date; reply within 60 days | Unknown |
| TRL-3 | Collapse Pro-only upsell panels (Audio, Display Conditions, Word by Word, Number Counter) into one card | Five AdvertiseCards in one inspector |
| TRL-5 | Shortcode CPT has `template_lock => 'all'` (`adminMenu.php:204`); InnerBlocks at `Edit.js:253` sets no `templateLock` | Test adding a core block inside the section on Video Background → Shortcodes → Add New |
| REM-2 | `//img.freemius.com/logo/connect.svg` on the opt-in page | Bundle it locally |
| REM-3 | Template videos hotlinked from bblockswp.com | Earlier decision: copy posters only, keep videos remote. Disclose in External services |
| SVC-2 | `https://bblockswp.com` returns HTTP 202 | **Known cause:** SiteGround bot captcha (`SG-Captcha: challenge`) for some IPs, so template videos don't load on those sites (seen on plugins.local, post 350) |
| SEC-9 | Template HTML inserted unsanitized | Fixed by SEC-2; then import all free templates |
| STD-1 | Run with `WP_DEBUG` | Likely: `FSActivate.php:318-319` null screen, `start.php:94` throws a string |
| STD-3 | `Tested up to: 7.2` is current | Local site is WP 7.2 |
| LIB-1/2/3 | List bundled libraries + versions in the readme; is freemius-lite maintained | |
| RDM-5 | Remove dev leftovers | `includes/Templates/Image.php:182` `video-background-new-features.local`; `index.php:42-48` localhost branch; `FS_Lite.php:50-53` |
| LIC-2 | bpl-tools must be public | Remote `github.com/bPlugins/bpl-tools` |

## 5. Outside the checklist (still worth fixing)

- **`extract( $attributes )`** at `src/render.php:4` (and `GetCSS.php:70,100`): block attributes can overwrite `$content`,
  `$block`, `$id`; `$content` is printed raw. Replace with explicit `$attributes['x'] ?? default` reads with the same keys
  and defaults. **Old users:** risky. Diff all 15 old-user fixtures × 3 devices.
- **freemius-lite bugs:** `FSActivate.php:127` registers `['FSActivate','_uninstall_plugin']` as a static uninstall callback
  for a non-static method (fatal on delete for opted-in sites on PHP 8); `start.php:94` `throw $th->getMessage()` (throws a
  string, use `throw $th`); `extend_config()` (`:206-214`) sends the install `secret_key` to the admin browser.
- **Template favourites** are one site-wide option any `edit_posts` user can overwrite (`Templates.php:387-406`).
- **`Image.php:84`** uses `LIKE %s` without `$wpdb->esc_like()`.

## 6. Plan

Shared-library changes (bpl-tools, freemius-lite) affect every bPlugins plugin and need a team go-ahead and a new tag.
The plan prefers per-plugin fixes where one exists.

### Phase 0: decisions (team)
1. TRL-1: option A or B.
2. REM-1: Google Fonts (a) on for existing sites that already use one, or (b) local font files.
3. PRV-1: bundle product data, or drop Pricing / Feature Compare / Deal routes.
4. Which freemius-lite fixes go into a new freemius-lite tag (ADM-1, ADM-2, SEC-3/10, STD-7, STD-12, uninstall and `throw` bugs).
5. Is bpl-tools public (LIC-2)?

### Phase 1: release 3.0.2 essentials (this repo)
1. Version bump to 3.0.2 + changelog (RDM-3).
2. Readme: Source code and build section (LIC-2/3/4), corrected Free/Pro lists (RDM-1), full External services (SVC-1/4, PRV-3), library list (LIB-1/3).
3. `data.js` Free/Pro text (RDM-1).
4. PRV-1, REM-1, TRL-1 as decided.
5. Commit the v2.3.1 rebuild (removes the plugin installer, ADM-4 part 3) after testing the dashboard.

### Phase 2: plugin PHP/JS clean-up (this repo)
1. ADM-4: remove the activation hook; `bvbb_fs` early return.
2. SEC-2, SEC-3, SEC-10 in plugin files; `esc_like` in `Image.php`.
3. STD-5 relative URLs; STD-7 remove licence handlers + `apbAdmin` + `licenseActiveNonce`; STD-8 move render helpers to a class.
4. STD-4 text domain + Babel step; regenerate `languages/`.
5. STD-12 remove the ended promo banner (or move to inline APIs).
6. TRL-4 direct `AdvertiseCard` import; LIB-4 production build, drop icon chunks/maps/dead PHP/en_US copy.
7. RDM-5 dev leftovers.
8. `extract()` replacement (last, with the full fixture diff).

### Phase 3: freemius-lite (shared, new tag)
ADM-1 redirect, ADM-2 scoping and versions, SEC-3/SEC-10, STD-7 names (fallback to old keys), STD-12, uninstall static bug,
`throw $th`, `secret_key` exposure, REM-2 local logo.

### Phase 4: verification
1. The 15 old-user fixtures × desktop/tablet/mobile: HTML, computed CSS, video/iframe, console, editor validity
   (`.claude/testing/`, compare with `reg/after.json`).
2. Import every free template (SEC-9). Template Library consent still gates every request.
3. `WP_DEBUG` run (STD-1), Plugin Check, phpcs (PROC-4).
4. Free + Pro together (PROC-5, ADM-4).
5. TasteWP: install wp.org 3.0.1, design, upgrade to the 3.0.2 zip, compare.
6. Tag `3.0.2` in both repos, SVN `tags/3.0.2`, Stable tag 3.0.2.

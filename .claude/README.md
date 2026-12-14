# Video Background Block (Free) — Knowledge Base

Verified documentation of the plugin in this folder, written for developers (and Claude sessions) who will change it.
Everything here was checked against the source at commit `2ceea8e` (v3.0.1) **and** in a running WordPress
(Local site `http://plugins.local`, WP 7.2, PHP 8.2.29, Twenty Twenty-Five 1.5) with Playwright on 2026-12-09.

> **Code has moved on since `2ceea8e`.** Later commits: `7eaf246` (15 issue fixes), `d79f865` (Template Library "Connect"
> consent). The topic docs below still describe `2ceea8e` in places; where they disagree, the code and the table under
> [Changes since the docs were written](#changes-since-the-docs-were-written) win.
> **Next release work:** [WPORG-RELEASE-CHECKLIST.md](WPORG-RELEASE-CHECKLIST.md) (WP.org review: 26 fails, plan for 3.0.2).

> **The one rule:** existing users' saved content must look and behave exactly as it does today.
> Read [CURRENT-STATE.md](CURRENT-STATE.md) (today's contract, captured 2026-12-12) and [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md)
> before touching any code, and prove every fix with the regression kit in [testing/regression/](testing/regression/README.md).

## Read in this order

| # | File | What it answers |
|---|------|-----------------|
| 0 | [CURRENT-STATE.md](CURRENT-STATE.md) | **Start here.** What old users have today (after `7eaf246` + `d79f865`): changes since wp.org 3.0.1, stored data, frontend/editor/admin contract, oddities, danger zones; links to the captured baseline |
| 1 | [PROJECT-OVERVIEW.md](PROJECT-OVERVIEW.md) | What the plugin is, versions, environment, one-page summary |
| 2 | [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md) | **The frozen contract**: markup, classes, CSS, defaults, behaviour old users depend on |
| 3 | [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md) | Do / don't rules and the change checklist |
| 4 | [PLUGIN-ARCHITECTURE.md](PLUGIN-ARCHITECTURE.md) | Architecture map, execution flows, module connections |
| 5 | [COMPLETE-FILE-STRUCTURE.md](COMPLETE-FILE-STRUCTURE.md) | Every file and what it is responsible for |
| 6 | [PHP-ARCHITECTURE.md](PHP-ARCHITECTURE.md) | Every PHP class, function, hook, AJAX action, option |
| 7 | [JAVASCRIPT-ARCHITECTURE.md](JAVASCRIPT-ARCHITECTURE.md) | Every JS entry, component, filter and runtime |
| 8 | [BLOCK-REGISTRATION.md](BLOCK-REGISTRATION.md) | `block.json`, registration, save/render model |
| 9 | [ATTRIBUTES-AND-DEFAULTS.md](ATTRIBUTES-AND-DEFAULTS.md) | Every attribute, default, who reads/writes it, schema history |
| 10 | [EDITOR-ALL-OPTIONS.md](EDITOR-ALL-OPTIONS.md) | Every sidebar/toolbar control, tested in the editor |
| 11 | [LAYER-SYSTEM.md](LAYER-SYSTEM.md) | The `vbbLayer` system (animations, typography, hover/click, position, responsive) |
| 12 | [FRONTEND-ALL-FEATURES.md](FRONTEND-ALL-FEATURES.md) | `render.php` output and `view.js` runtime, tested on the site |
| 13 | [DESIGN-AND-STYLING.md](DESIGN-AND-STYLING.md) | CSS architecture, class names, custom properties, z-index stack |
| 14 | [RESPONSIVE-BEHAVIOR.md](RESPONSIVE-BEHAVIOR.md) | Breakpoints and per-device fallbacks (incl. inconsistencies) |
| 15 | [FREE-PRO-FEATURES.md](FREE-PRO-FEATURES.md) | What Free exposes vs. what Free still renders |
| 16 | [TEMPLATES-AND-ADMIN.md](TEMPLATES-AND-ADMIN.md) | Template library, dashboard, shortcode CPT, deal page, promo banner, Freemius |
| 17 | [BACKWARD-COMPATIBILITY.md](BACKWARD-COMPATIBILITY.md) | Migrations, deprecations, version matrix, how to change things safely |
| 18 | [BUILD-AND-DEPENDENCIES.md](BUILD-AND-DEPENDENCIES.md) | Build pipeline, `bpl-tools`, outputs, i18n, release |
| 19 | [SECURITY-AND-PERFORMANCE.md](SECURITY-AND-PERFORMANCE.md) | Sanitizing/escaping, capabilities, nonces, asset weight |
| 20 | [TESTING-REPORT.md](TESTING-REPORT.md) | What was tested, how, and the results |
| 21 | [KNOWN-ISSUES.md](KNOWN-ISSUES.md) | Every defect/inconsistency found, with evidence, compat warning and current status |
| 22 | [WPORG-RELEASE-CHECKLIST.md](WPORG-RELEASE-CHECKLIST.md) | WP.org release-checklist fails (verified), decisions needed and the 3.0.2 plan |

Supporting material:

- `screenshots/` — editor and frontend captures referenced from the docs.
- `testing/` — the Playwright scripts used for the first test pass (see [TESTING-REPORT.md](TESTING-REPORT.md#re-running-the-tests)).
- `testing/regression/` — **the old-user regression kit** (fixtures, capture, diff, UI capture). Run it before and after every fix.
- `baseline/` — the captured state of 2026-12-12 (`current-d79f865.json`, its summary, `ui-current-d79f865.json`, screenshots).
- `screenshots/issues/` — the 20 issues; `screenshots/fixes/` — before/after of the fixes (`7eaf246`);
  `screenshots/tastewp-test/` — live upgrade test from wp.org 3.0.1; `screenshots/template-consent/` — Template Library consent test (`d79f865`).

## Five facts you must not forget

1. **The block is dynamic.** `save()` stores only `<InnerBlocks.Content />`; the section wrapper, `<style>`, `<video>`/`<iframe>`
   and overlay are produced by `build/render.php` on every request. A change to `render.php` changes **every existing page** at once.
2. **The Free sidebar exposes very few controls**, but `render.php`/`view.js` honour **every** attribute (YouTube, Vimeo, overlays,
   responsive sources, segment loop, audio…). Content saved by Pro, by templates, or by older versions renders fully in Free.
3. **The layer system (`vbbLayer`) writes classes, `data-vbb-*` attributes and inline custom properties into the saved HTML of
   core blocks.** That output must stay byte-identical for the same attributes or blocks become invalid on reload.
4. **Since `7eaf246` the section's inner content is printed without a second `wp_kses_post()`.** Inner HTML is already filtered
   on save by core (per the author's `unfiltered_html`), so nested sections keep their `<style>` and embeds/forms show
   (KNOWN-ISSUES #1, #2). Before `7eaf246` they were stripped.
5. **Source files are `src/`; WordPress loads `build/`.** `src/render.php` is copied to `build/render.php` by `npm run build`.
   `build/` is committed. Never edit `build/` by hand.

## Changes since the docs were written

Statements in the topic docs that are no longer true (checked 2026-12-12):

| Doc statement (at `2ceea8e`) | Now | Commit |
|---|---|---|
| Inner content goes through `wp_kses_post()` (README, OLD-USER-BASELINE, FRONTEND-ALL-FEATURES, SECURITY-AND-PERFORMANCE, DEVELOPMENT-RULES, BLOCK-REGISTRATION, PLUGIN-ARCHITECTURE) | Not re-filtered in `render.php`; nested `<style>`, iframes, forms survive | `7eaf246` |
| Mobile falls back to desktop (FRONTEND-ALL-FEATURES, RESPONSIVE-BEHAVIOR) | Mobile → tablet → desktop for sources, embeds, poster, height, padding (`view.js` `pickForDevice`, `render.php`) | `7eaf246` |
| Editor preview picks the URL from `window.innerWidth` (JAVASCRIPT-ARCHITECTURE) | Follows the editor device preview (`Edit.js` `previewDevice`) | `7eaf246` |
| `apiVersion 2`, no `version` (BLOCK-REGISTRATION) | `apiVersion 3`, `"version": "3.0.1"` in `block.json` | `7eaf246` |
| RTL CSS files are unused (DESIGN-AND-STYLING, BUILD-AND-DEPENDENCIES) | Wrong: WordPress loads them on RTL sites; webpack RTL filter removed | `7eaf246` |
| "Delete data on uninstall" does nothing (PHP-ARCHITECTURE, TEMPLATES-AND-ADMIN, OLD-USER-BASELINE) | Works: `uninstall_{basename}` hook registered only when the toggle is on; deletes the plugin's options (incl. `vbbOptions`), keeps pages and `vbb` posts | `7eaf246`, `d79f865` |
| Template Library calls templates.bplugins.com on open (TEMPLATES-AND-ADMIN, PLUGIN-ARCHITECTURE, SECURITY-AND-PERFORMANCE) | Off until an administrator clicks **Connect**: `vbbOptions['template_consent']`, AJAX `vbb_template_consent` (`manage_options`), `Templates::guard(true)` refuses every remote handler without consent, user agent `VideoBackgroundBlock/{version}`; readme `== External services ==` | `d79f865` |
| Template media stay hot-linked (TEMPLATES-AND-ADMIN) | Posters from bblockswp.com are copied into the Media Library; videos stay remote | `7eaf246` |
| License / Tested up to / version mismatches (PROJECT-OVERVIEW, FREE-PRO-FEATURES) | GPL-2.0-or-later everywhere, Tested up to 7.2, `package.json` 3.0.1. Text domain and Free/Pro lists still mismatched | `7eaf246` |
| `isPremiumActive()` in `src/Layers/utils.js` (COMPLETE-FILE-STRUCTURE, JAVASCRIPT-ARCHITECTURE) | Removed | `7eaf246` |
| Option names to keep (DEVELOPMENT-RULES) | Add `vbbOptions` (array; `template_consent`) to the never-rename list | `d79f865` |
| Free loads freemius-lite (`bvbb_fs`, opt-in, activation hook) (PLUGIN-ARCHITECTURE, PHP-ARCHITECTURE, BUILD-AND-DEPENDENCIES) | Removed. Free does nothing while Pro is active (guard in `index.php`); uninstall in `uninstall.php` | uncommitted 2026-12-14 |
| Text domain `video-background` (all docs) | `video-background-block`; bpl-tools strings get it from `build-tools/bpl-tools-i18n-loader.js`; `languages/video-background-block.pot` | uncommitted 2026-12-14 |
| Google Fonts always load (LAYER-SYSTEM, FRONTEND-ALL-FEATURES) | Only when option `video_background_block_google_fonts` is 1 (dashboard → Settings). Set to 1 on update for sites already using a Google font | uncommitted 2026-12-14 |
| Render helpers `vbb_*` in `render.php`, `extract()` (PHP-ARCHITECTURE) | `includes/Render.php` (`VBB\Render`), explicit attribute reads, `esc_url` on URLs | uncommitted 2026-12-14 |
| Dashboard fetches product data (TEMPLATES-AND-ADMIN) | Bundled `src/admin/utils/product-20161.json`; Deal page and Our Plugins removed | uncommitted 2026-12-14 |
| Development build committed (BUILD-AND-DEPENDENCIES) | Production build; `cssnano.config.js` keeps gradients as written (old pages' computed CSS) | uncommitted 2026-12-14 |
| `VBB_*` constants, `VBB\` namespace, `VBB_Admin_Menu`, `vbb_template*` / `vbbSaveUninstallOption` AJAX, `vbb-*` handles, `vbbtemplatenonce` (all docs) | Full prefix: see CURRENT-STATE §3.1. Stored names unchanged | 8-fix round 2026-12-14 |
| Shortcodes editor locked inside the section (CURRENT-STATE §5.4, TRL-5) | Unlocked inside the section, root still locked | 8-fix round 2026-12-14 |
| All of animate.css global in `view.css`; bpl-tools utilities and core overrides global in `index.css` (STD-7) | `build-tools/scope-global-css-plugin.js`: 17 effects, `vbb-*` keyframes, scoped with `:where()` (same specificity) | 8-fix round 2026-12-14 |
| Build with any bpl-tools (BUILD-AND-DEPENDENCIES) | Needs bpl-tools ≥ v2.0.0 (`consent` prop). wp.org 3.0.1 was built with `4f63ee3`; local is v2.3.1 `5e007c5` | — |

Known outside-of-code facts:
- **bblockswp.com** (template demo videos/posters) shows a SiteGround captcha (`HTTP 202`, `SG-Captcha: challenge`) to some
  IPs, including this machine; imported template videos then don't play. Not a plugin bug.
- The uncommitted `build/` in the working tree (2026-12-12) is the watcher's rebuild with bpl-tools v2.3.1: new admin
  dashboard (Our Plugins now links to `plugin-install.php` instead of installing), small Template Library changes;
  `view.js`, `view.css`, `render.php` unchanged.

# Complete File Structure

Tracked files (from `git ls-files`, `node_modules/` excluded) with their responsibility. Line counts are from v3.0.1.

## Root

| File | Lines | Responsibility |
|------|------:|----------------|
| `index.php` | 209 | Plugin header; activation hook; Freemius bootstrap (`bvbb_fs`); constants; requires `includes/*`; `VBBPlugin` (block registration, template library enqueue, action links, `default_title`/`default_content` filters) |
| `readme.txt` | 304 | wordpress.org readme (features, changelog 1.0.0 → 3.0.1, 74 screenshot captions) |
| `readme.md` | 1 | Title only |
| `package.json` / `package-lock.json` | 32 | npm scripts and deps (`@wordpress/scripts ^31.4.0`, `eslint-webpack-plugin`, `animate.css ^4.1.1`, `react-router-dom ^7.13.0`) |
| `webpack.config.js` | 26 | extends `@wordpress/scripts`; adds entries `admin-dashboard`, `admin-post`, `template-library`; strips the RTL plugin; adds ESLint plugin; `optimization: {}` (no minification override) |
| `gulpfile.mjs` | 15 | `gulp clean` (deletes `*.zip`, `build/*`, `languages/*`) and Freemius deploy task (reads `.env`) |
| `.eslintrc.js` | — | ESLint config (React plugin; globals `wp`, `jQuery`, `vbbpipecheck` …) |
| `.gitignore` | 2 | `node_modules`, `.env` |
| `todo.txt` | 0 | empty |
| `video-background-block*.zip` (3) | — | Old release zips, **tracked in git but deleted in the working tree** (2.0.5, "r" = 3.0.0, 3.0.0) |

## `includes/` (PHP)

| File | Responsibility |
|------|----------------|
| `GetCSS.php` | `VBB\GetCSS`: `isValidCSS`, `sanitizeValue/Color/Length/Keyword/Url`, `getBackgroundCSS`, `getSpaceCSS` |
| `Layers.php` | `VBB\Layers`: adds `vbbLayer` attribute server-side, `prepareContent` (rgba→hex in `--vbb-hover-*`), `enqueueFonts`, `fontUrls`, `hexColors` |
| `Templates/Templates.php` | `VBB\Templates\Templates`: 5 AJAX actions for the template library, remote API + (missing) local fallback, Pro lock |
| `Templates/Image.php` | `VBB\Templates\Image`: sideloads template images (≤30, allowed hosts only), rewrites URLs |
| `adminMenu.php` | `VBB_Admin_Menu`: admin menu, dashboard root element, CPT `vbb`, `[vbb]` shortcode, CPT columns, license AJAX, uninstall-option AJAX, admin asset enqueue |
| `admin/Deal.php` | `VBB\Admin\Deal`: sale constants (ends 2026-12-07 23:59:59 UTC, 45 %, coupon `BFCM2026`), sale submenu + root element |
| `class-vbb-promo-banner.php` | `vbb_PromoBanner`: admin notice banner with inline CSS/JS (localStorage dismiss) while the sale runs |
| `Templates/templates-data.json`, `taxonomies-data.json` | **Do not exist** — referenced as offline fallback by `Templates.php` |

## `src/` (sources; built into `build/`)

| File | Responsibility |
|------|----------------|
| `block.json` | Block metadata, 38 attributes, supports, asset handles |
| `index.js` | Editor entry: registers the block, imports `./Layers` and `editor.scss` |
| `render.php` | Server render (copied verbatim to `build/render.php`) |
| `view.js` | Frontend entry: imports animate.css, `style.scss`, `Layers/style.scss`, `Layers/runtime`; video runtime |
| `style.scss` | Frontend + editor block styles (built into `view.css`) |
| `editor.scss` | Small editor-only styles (`.vbb-field`, `.vbb-label`, `.vbb-required`, `.vbb-pro-badge`, `.vbb-source-label`) |
| `Components/Backend/Edit.js` | Block edit component (preview, migrations, playback effects, default template) |
| `Components/Backend/Settings/Settings.js` | InspectorControls + BlockControls (Free) |
| `Components/Backend/ClipBoard.js` | "Copy this shortcode" box on the `vbb` CPT editor |
| `Components/Common/Style.js` | Editor `<style>` generator + JS twins of the PHP sanitizers |
| `utils/icons.js` | Block icon (`videoBGIcon`, class `bPlBlockIcon`) and vertical-align icons |
| `Layers/index.js` | Imports layer editor modules (side effects) |
| `Layers/layerAttributes.js` | Adds `vbbLayer` + legacy-colours deprecation to block types |
| `Layers/layerSaveProps.js` | Save-props filter + canvas wrapper filter + editor typography CSS |
| `Layers/layerProps.js` | `buildLayerProps()` — **pure** function producing saved classes/data/style |
| `Layers/LayerControls.js` | Inspector panels for blocks inside a section |
| `Layers/AccordionPanel.js` | One-open-at-a-time `PanelBody` group with badge |
| `Layers/Panels/*.js` | Typography, Animation, Loop, WordStagger (ad), Count (ad), Interactivity, Position, Responsive panels |
| `Layers/allowedLayerBlocks.js` | Incapable / word-stagger / counter / typography block lists |
| `Layers/options.js` | Effect/delay/loop/hover/click option lists, Pro lists, `PLAN_LINK` |
| `Layers/utils.js` | `isEffectName`, `sanitizeHref`, `cssColor`, `fontUrls`, `num`, `isPremiumActive` (unused) |
| `Layers/editorFont.js` | Injects Google font `<link>`s into editor document + canvas iframe |
| `Layers/runtime.js` | Frontend layer runtime (entry/loop/repeat/words/counter/click) |
| `Layers/style.scss` | Layer CSS (site + canvas) — timing, keyframes, hover, position, typography, responsive |
| `Layers/editor.scss` | Editor-only layer CSS (badges, freeze animations, hidden-on labels, abs-position fixes) |
| `template-library/index.js` | Mounts the header button |
| `template-library/TemplateLibrary.js` | Lazy wrapper around `bpl-tools/TemplateLibrary` (+ Pro ad modal) |
| `template-library/style.scss` | Template library theme vars + PRO ribbon |
| `admin/dashboard.js` | Mounts dashboard app and deal page |
| `admin/dashboard.scss` | `@use` bpl-tools admin styles + colour vars |
| `admin/Components/App.js`, `Layout.js` | HashRouter routes and nav |
| `admin/utils/data.js` | Dashboard content: product info, welcome steps, changelog, pro features, demos, pricing, deal page data |
| `admin/post.js`, `post.scss` | `copyBPlAdminShortcode()` + shortcode column styles on the CPT list |

## `build/` (committed output — never edit by hand)

`block.json`, `render.php`, `index.js` (2.6 MB) + `index.css` (123 KB) + RTL, `view.js` (32 KB) + `view.css` (113 KB) + RTL,
`template-library.js/.css`, `admin-dashboard.js/.css`, `admin-post.js/.css`, `*.asset.php` (dependency + hash version),
`bpl-icons-{bootstrap,fontawesome,lucid}.js` (lazy chunks from bpl-tools' icon library), `images/save-45|60.*.png` (deal page art).
`*.map` files exist locally but are untracked (they appear as `??` in `git status`).

## `languages/`

`video-background.pot` (68 msgids), `video-background-en_US.po/.mo`, three `video-background-en_US-<md5>.json` (script translations).
`npm run i18n-pot` runs with `--exclude="src"`, so strings are extracted from `build/` and PHP.

## `vendor/freemius-lite/`

`start.php` (`fs_lite_dynamic_init`), `inc/Base/FS_Lite.php`, `Freemius_Lite.php`, `FSActivate.php` (opt-in page, activation redirect,
deactivation + uninstall hooks for telemetry), `build/` (opt-in form + admin notice JS/CSS), `config.php`, `require.php`.

## External source dependency

`../bpl-tools/` (sibling plugin folder, **not** in this repo) is imported by relative path from many files
(`../../../../bpl-tools/...`). It must exist at build time. See [BUILD-AND-DEPENDENCIES.md](BUILD-AND-DEPENDENCIES.md).

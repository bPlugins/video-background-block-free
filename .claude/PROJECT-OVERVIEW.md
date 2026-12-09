# Project Overview

## Identity

| Item | Value | Source |
|------|-------|--------|
| Plugin name | Video Background Block | `index.php` header |
| Version | **3.0.1** (constant `VBB_VERSION` = `'3.0.1'`, or `time()` on `localhost`/`plugins.local`) | `index.php:5`, `index.php:40-49` |
| Folder (this repo) | `video-background-block-free` | — |
| wordpress.org slug / Freemius slug | `video-background-block` (Pro: `video-background-block-pro`) | `index.php:71-72` |
| Freemius product id | `20161`, plan `33454`, public key `pk_c450cd26984f6b711540a633d4fa1` | `index.php:70-74`, `src/admin/utils/data.js` |
| Block name | `vbb/video-bg` (title "Video Background", category `widgets`) | `src/block.json` |
| Text domain | `video-background` (domain path `languages/`) | `index.php:12` |
| Requires | WP 6.5+, PHP 7.4+ (readme: tested up to 7.1) | header / `readme.txt` |
| License | Header: GPL-2.0-or-later. readme.txt: GPLv3 or later (inconsistent) | — |
| Author | bPlugins | — |
| Git branch | `development` (main: `main`), 9 commits, first commit 2026-07-22 (v2.0.2) | `git log` |

## What it does

Adds one Gutenberg block, **Video Background** (`vbb/video-bg`): a full-width (default `alignfull`) section with

- a background video — self-hosted MP4/WebM/OGG, YouTube or Vimeo, optionally different per device;
- a poster (fallback) image layer, optionally blurred, with a dominant-colour fill;
- a colour/gradient overlay with opacity, blend mode, patterns (dots/grid/diagonal), noise, vignette and slow animation;
- an inner-blocks content area (any blocks) with vertical and text alignment, min-height and padding per device;
- playback options: segment loop (start/end), playback rate, muted/volume, "unmute on click";
- reduced-motion support (video hidden, poster kept).

v3.0.0 added:

- a **Layer system** — every block placed inside a section gets extra sidebar panels (entry/loop animation, typography with Google
  Fonts, hover effects, click actions, fit-to-content, absolute position, per-device hide/still). See [LAYER-SYSTEM.md](LAYER-SYSTEM.md).
- a **Template Library** — "Video Background Templates" button in the editor header that imports ready-made sections from
  `templates.bplugins.com` (66 templates: 30 free, 36 Pro). See [TEMPLATES-AND-ADMIN.md](TEMPLATES-AND-ADMIN.md).

v3.0.1 added a Black Friday deal page and promo banner (the sale ended 2026-12-07, so both are inactive now).

Other surfaces: a React admin dashboard (`Video Background → Help and Demos`), a **Shortcodes** custom post type `vbb` with the
`[vbb id="N"]` shortcode, Freemius Lite opt-in, and a promo banner.

## Free vs Pro in one sentence

The Free **editor** only lets you set the desktop MP4/WebM/OGG URLs, the desktop poster, and the two alignments (plus the Free layer
options). Everything else shows a "Go for Pro" `AdvertiseCard`. The Free **renderer** still outputs every attribute, so Pro-made or
template content keeps working in Free. Details: [FREE-PRO-FEATURES.md](FREE-PRO-FEATURES.md).

## Test environment used for this documentation

| Item | Value |
|------|-------|
| Site | Local by Flywheel, `http://plugins.local` (`d:\Local\plugins\app\public`) |
| WordPress | 7.2 |
| PHP | 8.2.29 (`WP_DEBUG` false; PHP error log at `d:\Local\plugins\logs\php\error.log`) |
| Theme | Twenty Twenty-Five 1.5 |
| Active plugins | only `video-background-block-free/index.php` @ 3.0.1 |
| Shared library | `../bpl-tools` @ `a82a330` (2026-12-08) — compiled into the bundles |
| Browser | Chromium (Playwright 1.57), desktop 1440 / tablet 900 / mobile 390 px |
| Existing content using the block | Page 21 `/video-background-block/` (published), page 33 (draft) |

## Where things are (quick map)

```
index.php                      bootstrap, Freemius, block registration, template-library enqueue, action links
includes/                      PHP: CSS sanitizers, layer attribute + fonts, templates AJAX, admin menu/CPT/shortcode, deal, banner
src/                           all JS/SCSS sources + block.json + render.php (copied to build/)
  Components/Backend/          Edit.js (block edit), Settings.js (sidebar/toolbar), ClipBoard.js (CPT shortcode box)
  Components/Common/Style.js   editor-side <style> (mirror of render.php CSS)
  Layers/                      the layer system (editor filters + frontend runtime + styles)
  template-library/            editor header button + modal
  admin/                       dashboard React app + CPT list helper
  view.js                      frontend video runtime
build/                         compiled assets WordPress actually loads (committed)
vendor/freemius-lite/          Freemius Lite SDK (opt-in, telemetry)
languages/                     .pot/.po/.mo + JSON translations
```

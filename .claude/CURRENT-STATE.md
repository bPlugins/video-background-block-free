# Current State: what old users have today (baseline for every future fix)

Recorded on **2026-12-12** from the running plugin on `http://plugins.local` (WP 7.2, PHP 8.2.29, Twenty Twenty-Five).
**Code:** git `d79f865` (= `development` = `test` = `main`) plus an **uncommitted** `build/` that the `npm start` watcher rebuilt with
bpl-tools v2.3.1 (`5e007c5`). That rebuild changed only the admin dashboard, the Template Library bundle and 8 lines of
`build/index.js`; `view.js`, `view.css` and `render.php` are byte-identical to `d79f865`.

**Proof it matches what was tested:** the same fixtures captured at `d79f865` with the committed build (Template Library
consent round) and now give **identical** frontend HTML, computed CSS, videos, iframes and console output on all three
devices, and identical editor results. The only differences were fixture text wording and an editor sidebar that was open in
the older run. A second capture of three pages 15 minutes later was also identical (the kit is deterministic).

> **Update 2026-12-14 (uncommitted WP.org fix round):** freemius-lite removed, Google Fonts opt-in, bundled product data,
> text domain `video-background-block`, `esc_url` in `render.php`, production build. Old users' frontend and editor were
> re-captured and match this baseline except the intended changes listed in
> [screenshots/wporg-fixes/index.html](screenshots/wporg-fixes/index.html). New captures:
> [baseline/after-wporg-fixes.json](baseline/after-wporg-fixes.json), [baseline/ui-after-wporg-fixes.json](baseline/ui-after-wporg-fixes.json).
> Expected diffs vs `current-d79f865.json` from now on: `badEmbeds`/`hostile` `data-*` URLs (esc_url), Welcome texts,
> Settings Google Fonts card, no "Opt In" plugin-row link.
>
> **Update 2026-12-14 (8 checklist fails: LIC-3, TRL-4/5/6, STD-7/8, LIB-4, RDM-1):** re-captured against the state
> above; report in [screenshots/wporg-8fixes/README.md](screenshots/wporg-8fixes/README.md), new captures
> [baseline/after-8fixes.json](baseline/after-8fixes.json), [baseline/ui-after-8fixes.json](baseline/ui-after-8fixes.json).
> Expected diffs from now on: animate.css keyframes are `vbb-*` (`animationName pulse → vbb-pulse`), the Shortcodes
> section is unlocked inside (§5.4), Demos titles end in "(Pro)", the Google font `<link>` id is
> `video-background-block-font-*-css`. Code-only names now carry the full prefix (§3.1); stored names did not change.

This file supersedes the parts of [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md) and [EDITOR-ALL-OPTIONS.md](EDITOR-ALL-OPTIONS.md)
that changed since `2ceea8e`. Everything else in those files is still true.

| Artifact | Where |
|---|---|
| Full capture (HTML, ~40 computed styles per element, videos, iframes, assets, console, editor validity/dirty/canvas) for 21 pages × 3 devices | [baseline/current-d79f865.json](baseline/current-d79f865.json) |
| Readable summary of that capture | [baseline/current-d79f865-summary.md](baseline/current-d79f865-summary.md) |
| UI capture (every panel, control label, toolbar, Template Library, admin screens) | [baseline/ui-current-d79f865.json](baseline/ui-current-d79f865.json) |
| Screenshots: frontend per device, editor, every sidebar panel, admin screens | [baseline/shots/](baseline/shots/) |
| Kit to re-capture and diff | [testing/regression/](testing/regression/README.md) |

---

## 1. Rules for any future fix

1. Capture `before` with the kit, make the change, capture `after`, run `diff.mjs` and `ui-diff.mjs`, **and** diff against
   `baseline/current-d79f865.json`. Every difference must be the requested change; anything else is a regression.
2. Never regenerate `testing/regression/built-cases.json` after changing code: an editor save-output change must show as
   INVALID blocks.
3. Read §8 (danger zones) before touching any file listed there.
4. If a change is meant to be visible (like the 15 fixes), list it in §2 of this file after the user approves it, and record a new
   baseline (`current-<commit>.json`).

---

## 2. Changes since WordPress.org 3.0.1 (approved; upgrading users will see these)

The live wp.org 3.0.1 (SVN `tags/3.0.1`) does **not** have these yet. They ship with the next release (3.0.2).

| Fix | Old users see | Commit |
|---|---|---|
| #1 Nested sections | An inner section keeps its own `<style>`, height, padding and overlay (before: took the outer section's) | `7eaf246` |
| #2 Inner content | Embeds (`<iframe>`), forms, search, SVG inside a section now show. `render.php` no longer runs `wp_kses_post()` on inner blocks (already filtered on save) | `7eaf246` |
| #4 Device fallback | Phone uses tablet values when it has none: video, YouTube/Vimeo URL, poster, min-height, padding (before: jumped to desktop) | `7eaf246` |
| #5 Iframes | YouTube/Vimeo iframes are no longer reloaded on scroll/resize when the URL is unchanged | `7eaf246` |
| #6 Poster colour | `view.js` sets `--vbb-poster-color` on the wrapper (inline style) from the dominant colour, or from `data-poster-color` when detection fails (CORS/tainted canvas) | `7eaf246` |
| #8 Editor overlay | Editor falls back to `#000000b3` for an invalid overlay colour, like the site | `7eaf246` |
| #9 Editor preview | YouTube/Vimeo and video sources in the canvas follow the editor's device preview | `7eaf246` |
| #3 / #15 / #14 Editor UI | Device note in Video Sources on Tablet/Mobile; toolbar label "Vertical alignment"; `apiVersion 3`; header button has `data-toolbar-item` | `7eaf246` |
| #10 Cache busting | `block.json` `"version": "3.0.1"`, so `view.css` loads with `?ver=3.0.1` (before: WordPress version); `view.js` uses the hash from `view.asset.php` | `7eaf246` |
| #11 Uninstall | "Delete plugin data on uninstall" works: when on, deleting the plugin removes its options (incl. `vbbOptions`); pages and `vbb` posts stay | `7eaf246`, `d79f865` |
| #13 Template posters | Importing a template copies its poster images from bblockswp.com into the Media Library; videos stay remote | `7eaf246` |
| Template Library consent | Nothing is requested from templates.bplugins.com until an administrator clicks **Connect**; Disconnect is available | `d79f865` |
| Readme/license | GPL-2.0-or-later everywhere, Tested up to 7.2, External services section | `7eaf246`, `d79f865` |

---

## 3. Stored data (unchanged unless noted)

| Store | Key | Written by | Shape / note |
|---|---|---|---|
| `post_content` | `vbb/video-bg` block comment + inner blocks | editor | attributes ≠ default only; schema and defaults unchanged since 2.0.2 (see [ATTRIBUTES-AND-DEFAULTS.md](ATTRIBUTES-AND-DEFAULTS.md)) |
| `post_content` | `vbbLayer` on inner blocks + saved classes/`data-vbb-*`/custom properties | editor | byte-identical output required; examples in `testing/regression/built-cases.json` |
| `wp_options` | `vbbOptions` **(new)** | Template Library Connect/Disconnect (`wp_ajax_video_background_block_template_consent`, `manage_options`) | `{ "template_consent": bool }`. This test site has `true` (connected) |
| `wp_options` | `vbbDeleteDataOnUninstall` | Dashboard → Settings | bool, **now acted on** at uninstall |
| `wp_options` | `vbbFavoritesTemplates` (autoload no) | library favourites | `{patterns:int[≤200], pages:int[≤200]}`, site-wide |
| `wp_postmeta` | `_vbb_templates_image_hash` | template image import | `sha1(original url)` (also bblockswp.com posters now) |
| `wp_posts` | post type `vbb` | Shortcodes | one locked `vbb/video-bg` |
| `wp_options` | `fs_lite_accounts`, `<prefix>-opt_in`, `-info-check`, `-marketing-allowed`, `-redirect`, `unique_id` | freemius-lite | never rename/delete |
| `localStorage` | `vbb_promo_banner_dismissed_permanent` | promo banner | sale ended 2026-12-07, banner hidden |

---

### 3.1 Names (since the 8-fix round, STD-8)

| Kind | Old (3.0.1 / 3.0.2 tag) | Now | Stored? |
|---|---|---|---|
| Constants | `VBB_VERSION`, `VBB_DIR_URL`, `VBB_DIR_PATH` | `VIDEO_BACKGROUND_BLOCK_VERSION`, `_DIR_URL`, `_DIR_PATH` | no |
| Namespace | `VBB\`, `VBB\Templates\` | `VideoBackgroundBlock\`, `VideoBackgroundBlock\Templates\` | no |
| Class | `VBB_Admin_Menu` | `Video_Background_Block_Admin_Menu` | no |
| AJAX | `vbbSaveUninstallOption`, `vbb_templates_main`, `vbb_templates`, `vbb_template_import`, `vbb_template_counts`, `vbb_template_favorites`, `vbb_template_consent` | `video_background_block_save_uninstall_option`, `video_background_block_templates_main`, … `_template_consent` (old names now return `0`/400) | no |
| Nonce actions | `vbb_template`, `vbb_save_uninstall_option` | `video_background_block_template`, `video_background_block_save_uninstall_option` | no |
| Filter | `vbb_template_library_api` | `video_background_block_template_library_api`; the old name still works through `apply_filters_deprecated()` | no |
| Handles | `vbb-template-library`, `vbb-admin-dashboard`, `vbb-admin-post`, `vbb-font-*` | `video-background-block-template-library`, `-admin-dashboard`, `-admin-post`, `video-background-block-font-*` (RTL: `wp_style_add_data( …, 'rtl', 'replace' )`) | no |
| JS globals | `vbbtemplatenonce`, `window.vbbTemplateLibrary`, `window.copyBPlAdminShortcode` | `window.videoBackgroundBlockTemplateLibrary = { nonce, consent }`, `window.videoBackgroundBlockCopyShortcode` | no |
| TemplateLibrary `prefix` | `vbb` | `video_background_block` (favorites stay in `vbbFavoritesTemplates`, the server names the option) | no |

Kept on purpose (stored or public): block `vbb/video-bg`, CPT and shortcode `vbb`, every `vbb*` option, `_vbb_templates_image_hash`,
CSS classes and `data-*` in saved HTML (`animate__*`, `vbb*`), `vbb-video-bg-editor-script` (WordPress names it from the block).
Pro still uses `VBB_*` and `VBB\`; with these renames Free and Pro never declare the same name, so activating Pro next to
Free gives no "already defined" warning (tested both orders and bulk).

## 4. Frontend contract now

### 4.1 HTML (captured, default block)

Server output is exactly as in [OLD-USER-BASELINE.md §2](OLD-USER-BASELINE.md#2-frontend-html-exact-current-output), with
one change: the inner blocks inside `.vbbVideoContent` are printed after `VideoBackgroundBlock\Layers::prepareContent()` **without**
`wp_kses_post()`. Wrapper attributes, their order, single quotes, the `<style>`, `.vbbPosterLayer`, `<video>` /
`iframe.vbbVideoEmbed`, `.vbbVideoOverlay` (inline custom properties) and `.vbbVideoContent` are unchanged.

What `view.js` adds after load (captured):

| Element | Added at runtime |
|---|---|
| wrapper | `style="--vbb-poster-color: …"` (always, #6); class `vbb-anim-ready` when it has animated layers; `vbbReducedMotion` with reduced motion |
| `<video>` | `data-vbb-init-done="1"`, `data-vbb-device="desktop|tablet|mobile"`, `webkit-playsinline`; `<source src>` swapped per device |
| click layers | `role="button" tabindex="0"` |
| entry/loop layers | `animate__animated animate__{effect}` while playing; `vbb-anim-pending` before entry. The class names stay (saved in post HTML); since the 8-fix round `view.css` holds only the 17 animate.css effects the plugin offers, scoped `:where(.wp-block-vbb-video-bg) .animate__*` (same specificity), keyframes renamed `vbb-{effect}`, `--animate-*` read with fallbacks (no `:root` rule) |

### 4.2 CSS

Default per-block CSS is unchanged ([OLD-USER-BASELINE.md §3](OLD-USER-BASELINE.md#3-default-css-generated-per-block)).
Per-device fallback in the generated media queries is now **mobile → tablet → desktop** for min-height, padding and poster:
`minHeightMobile ?: minHeightTablet ?: minHeight`, padding resolved per side the same way. Breakpoints 1024/767, stacking
order (poster 1, video/iframe 2, overlay 5, content 10, absolute layer `var(--vbb-pos-z, 11)`) and all class names are unchanged.

### 4.3 Assets

Only on pages that render the block: `build/view.css?ver=3.0.1` and `build/view.js?ver=<hash from view.asset.php>`. Pages whose layers use a Google
font also get `fonts.googleapis.com/css2?family=…` links (one per weight/italic), from `VideoBackgroundBlock\Layers::enqueueFonts()`.
No other plugin asset loads on the frontend.

### 4.4 Behaviour (captured per fixture; full table in the summary file)

| Behaviour | Now |
|---|---|
| Untouched block | 700px, padding 20/30, overlay `rgba(0,0,0,0.7)`, black poster, empty muted looping `<video>` |
| 1.0.x content (`legacy1x`) | Renders the same on all devices; **editor marks the post dirty on open** (Edit.js copies `video`/`poster` into `videoSources`/`posterSources`) |
| Wrong-typed attributes (`legacyString`) | WordPress drops them: default section, no video, no fatal |
| Free sidebar output (`freeUi`) | WebM `<source>` is listed before MP4, so the browser plays the WebM URL |
| Pro-saved section (`proSelfFull`) | Desktop red/600px/50·60, tablet green/500px/30·20, mobile blue/300px/10·5; 2× speed, 0.6 gradient overlay + multiply, dots, vignette, noise; unmuted after click |
| YouTube / Vimeo | `youtube-nocookie.com` unless `ytNoCookie:false`; mobile uses mobile → tablet → desktop URL; Vimeo `?autoplay=1&muted=1&loop=1&background=1&dnt=1`; console shows Chrome's harmless "Allow attribute will take precedence over 'allowfullscreen'" |
| Bad/empty embed URL | No iframe, section still renders |
| Tablet values only (`tabletOnly`) | Phone shows tablet video, poster, 400px and 20px padding |
| Nested sections | Each section has its own `<style>` (3 in the fixture); inner keeps 200px and blue overlay |
| Embeds/forms inside a section (`kses`) | YouTube iframe, search block and Custom HTML form all present |
| Hostile values | Sanitised: length falls back to 700px, bad keywords to defaults, broken poster URL emptied; no injected markup. Console shows `ERR_NAME_NOT_RESOLVED` for the test URL (expected) |
| `<!-- wp:vbb/video-bg /-->` | Default section with empty content; in the editor the default inner template is inserted (not dirty) |
| Layers (Free + Pro values) | Render and animate; hide-on-device = `display:none` on that device; still-on-device = `animation:none`; unsafe link saved as `#`; absolute position per device via `--vbb-pos-*` |
| `[vbb id=N]` | Renders the `vbb` post's section; an unknown id renders nothing |
| Reduced motion, autoplay, segment loop, audio on click | Unchanged from [OLD-USER-BASELINE.md §5](OLD-USER-BASELINE.md#5-behaviour-old-users-see-today) |

---

## 5. Editor UI now (captured)

### 5.1 Section block sidebar (accordion, one panel open at a time)

| Panel | Desktop preview | Tablet preview | Mobile preview |
|---|---|---|---|
| Help | Read Documentation · Contact Support · Rate Plugin · Other Plugins | same | same |
| Video Sources | AdvertiseCard · "Responsive Video URLs" + Desktop/Tablet/Mobile switch · **MP4 URL\*** · WebM URL (optional) · OGG URL (optional) | AdvertiseCard · switch · note "A separate tablet video is a Pro feature. Without one, tablets play the desktop video." | AdvertiseCard · switch · note "A separate mobile video is a Pro feature. Without one, phones play the tablet video, or the desktop video if there is no tablet video." |
| Poster | Desktop Poster (URL/upload) · AdvertiseCard | same | same |
| Audio | AdvertiseCard only | same | same |
| Display Conditions | AdvertiseCard only | same | same |
| Advanced (core) | Additional CSS class(es) · Additional CSS | same | same |

YouTube/Vimeo fields appear only for blocks that already have that `sourceType` (no source-type selector in Free).
Screenshots: `baseline/shots/ui/section-{desktop,tablet,mobile}-NN-*.jpg`.

### 5.2 Toolbars

- Section block toolbar: `Video Background` · `Align block` · **`Vertical alignment`** · `Align text` · `Options`.
- Editor header: **Video Background Templates** button (also on the Shortcodes editor).

### 5.3 Layer panels of blocks inside a section (Settings tab; all labelled "New")

| Block | Panels |
|---|---|
| Heading, Paragraph | Typography · Animation · Loop Animation · Word by Word · Number Counter · Hover & Click · Layout & Sizing · Position · Responsive |
| Button | Typography · Animation · Loop Animation · Hover & Click · Layout & Sizing · Position · Responsive |
| Buttons, other capable blocks | Animation · Loop Animation · Hover & Click · Layout & Sizing · Position · Responsive |

Free choices exposed (captured): Entry animation = none, fadeIn, fadeInUp, fadeInDown, fadeInLeft, fadeInRight, zoomIn,
slideInUp, slideInDown, slideInLeft, slideInRight, bounceIn, flipInX · Loop animation = none, pulse, bounce · On hover = none,
scale (Grow), lift, fade · On click = nothing, url, scroll (Buttons show "Buttons already link. Use this only to add a scroll or
a second action.") · Fit to Content · Absolute position · Hide on Desktop/Tablet/Mobile. Word by Word and Number Counter show
only an AdvertiseCard. Detailed controls (delay presets, speed, amounts, offsets, z-index, "Animate on …") are as described in
[EDITOR-ALL-OPTIONS.md](EDITOR-ALL-OPTIONS.md#blocks-inside-a-section--layer-panels).

### 5.4 Shortcodes (`vbb` CPT) editor

Root has one `vbb/video-bg`, `templateLock: 'all'` (post type `template_lock`), so the section itself cannot be removed,
moved or joined by other root blocks. **Since the 8-fix round (TRL-5)** the section's `InnerBlocks` sets
`templateLock={false}` only in this post type (`Edit.js`), so blocks can be added, moved and removed inside the section
(`canInsertBlockType('core/paragraph', section)` is true). Posts and pages are unchanged (`templateLock` undefined there).
Saved HTML is unchanged (`InnerBlocks.Content`); a Shortcode saved before opens valid and not dirty.
A "Copy this shortcode…" box with `[vbb id=N]` sits above the block.

### 5.5 Editor console (normal editing, block selected)

- `The template prop of InnerBlocks … deprecated since version 7.2` (kept on purpose for WP < 7.2).
- `global-styles-css-custom-properties-inline-css was added to the iframe incorrectly` (WordPress/theme).
- `Allow attribute will take precedence over 'allowfullscreen'` with YouTube/Vimeo on the canvas.
- **Opening the Template Library modal** logs `Using custom components as toolbar controls is deprecated since version 5.6`.
  It comes from the bpl-tools library modal (it doesn't appear when selecting blocks, switching devices or opening the
  sidebar). Not caused by the section block.

---

## 6. Admin UI now (captured with the uncommitted bpl-tools v2.3.1 build)

| Screen | Content |
|---|---|
| Menu | Video Background → Video Background (dashboard) · Shortcodes · Help and Demos |
| Dashboard `#/welcome` (default) | "Welcome to Video Background Block", Getting Started steps (Gutenberg / Shortcode / Elementor / PHP tabs), docs/changelog links, Pro CTA |
| `#/demos` | 6 feature demos + 32 template demos, filters All/feature/Essential/Premium Collection |
| `#/pricing` | Single Site / 3 Sites / Unlimited Sites, FAQ. **Fetches api.bplugins.com** (checklist PRV-1) |
| `#/feature-comparison` | Free vs Pro table (also fetches api.bplugins.com) |
| `#/settings` | "Delete plugin data on uninstall" toggle (off on this site) |
| Plugins row | Opt In · Deactivate · **Upgrade to Pro** (bfcm2026 UTM link) · bPlugins · View details |
| Template Library (connected) | Patterns/Favorites tabs, Free/Pro filter, 66 templates in 25 categories, "Templates load from templates.bplugins.com." + **Disconnect**, Import / Get Access buttons |
| Template Library (not connected) | Connect screen; only an administrator can connect (tested in `screenshots/template-consent/`) |

The committed (`d79f865`) dashboard build differs: it has the older Our Plugins page that installs plugins through
`/wp/v2/plugins`. If the v2.3.1 build is discarded instead of committed, re-run `ui.mjs` and re-baseline the admin part.

---

## 7. Known current oddities (documented so nobody "fixes" them by accident)

| Oddity | Why it stays (for now) |
|---|---|
| 1.0.x posts become "dirty" when opened in the editor | Migration in `Edit.js`; harmless, output identical |
| Section ids `vbbVideoBG-N` change with render order | Users' custom CSS may target them (KNOWN-ISSUES #17) |
| Deactivating the plugin makes layered core blocks "invalid" in the editor | Inherent to saved layer markup (KNOWN-ISSUES #7) |
| WebM listed before MP4 | Source order is part of the output contract |
| Shortcodes CPT inner content locked | Current behaviour; needs a decision (TRL-5) |
| Template videos hot-linked from bblockswp.com; some IPs get a SiteGround captcha | Product decision; not a code bug |
| Template Library offline fallback files missing | Data must come from bPlugins (KNOWN-ISSUES #12) |

---

## 8. Danger zones for upcoming work (WP.org checklist, 3.0.2)

| Planned change ([WPORG-RELEASE-CHECKLIST.md](WPORG-RELEASE-CHECKLIST.md)) | What old users could lose | Watch in the diff |
|---|---|---|
| SEC-3 `esc_url()` for `data-*`/`poster`/`src` in `render.php` | URLs with spaces/unusual characters encoded differently; non-http schemes dropped | HTML of every page, `videos`, `iframes` |
| `extract($attributes)` replacement | A missed key or different default changes CSS | every section's CSS and HTML, all devices |
| STD-8 moving render helpers into a class | Fatal on the 2nd section if functions are declared twice; output must not change | pages with several sections (`overlayVariants`, `multiNested`) |
| REM-1 Google Fonts opt-in | Layers with a Google font fall back to the theme font | `layersPro` `fontFamily`, `assets` |
| TRL-1 Pro effects / runtime | Pro-saved counters, word-by-word, repeat, Pro effects stop animating | `layersPro` classes, `animationName`, runtime attributes |
| TRL-4 / STD-5 / STD-12 editor and admin clean-ups | Panel layout, upsell cards, links | `ui-diff.mjs`, panel screenshots |
| STD-4 text domain | Untranslated strings if the domain is missed somewhere | UI labels (English stays the same) |
| ADM-4 activation hook / `set_basename` | Free + Pro both active, or neither | plugins screen, Free + Pro test |
| Any `buildLayerProps()` / `layerSaveProps.js` change | Every saved layered block becomes INVALID | editor `validity` of `layers*`, `legacyRgbaLayer`, `multiNested`, `site-*` |
| Any `block.json` default change | Every block that never set that attribute changes | `emptyBlock`, `defaultInserted`, `site-21` |

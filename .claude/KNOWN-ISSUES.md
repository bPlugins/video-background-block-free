# Known Issues

Found on 2026-12-09 at `2ceea8e` (v3.0.1). "Verified" = reproduced in WordPress; "Source" = from reading the code only.
Every fix must keep existing pages looking the same unless the change is deliberately opt-in — read the **Compat** note on each item.

**Status updated 2026-12-12.** Fixes went in with `7eaf246` ("15 issue fix", report `screenshots/fixes/index.html`,
live re-test `screenshots/tastewp-test/index.html`). The detail sections below still describe the **original** problem.
For the WP.org release review (26 fails, plan for 3.0.2), see [WPORG-RELEASE-CHECKLIST.md](WPORG-RELEASE-CHECKLIST.md).
**2026-12-14:** the 8 fails of the second checklist run (LIC-3, TRL-4/5/6, STD-7/8, LIB-4, RDM-1) are fixed; report
[screenshots/wporg-8fixes/README.md](screenshots/wporg-8fixes/README.md). `VBB_VERSION` below is now `VIDEO_BACKGROUND_BLOCK_VERSION`.

| # | Severity | Area | Status (2026-12-12) |
|---|----------|------|--------|
| 1 | High | Nested sections lose their own styles | Fixed `7eaf246` |
| 2 | High | `wp_kses_post` strips iframes/forms/style inside sections | Fixed `7eaf246` |
| 3 | Medium | Tablet/mobile video sources cannot be edited in Free | Fixed `7eaf246` (device note) |
| 4 | Medium | Mobile skips tablet fallbacks (sources, embeds, height, padding, JS poster) | Fixed `7eaf246` (mobile → tablet → desktop) |
| 5 | Medium | Iframe embeds reload every time they re-enter the viewport / on resize | Fixed `7eaf246` |
| 6 | Medium | Dominant-colour detection can throw on cross-origin posters | Fixed `7eaf246` |
| 7 | Medium | Deactivating the plugin likely invalidates layered core blocks | Won't fix (inherent; changing it invalidates saved content) |
| 8 | Low | Editor overlay fallback differs from the site | Fixed `7eaf246` |
| 9 | Low | YouTube/Vimeo preview in the editor follows the admin window width | Fixed `7eaf246` (follows device preview) |
| 10 | Low | Asset versions use the WordPress version | Fixed (2026-12-14, uncommitted): `block.json` `version`, plain `VBB_VERSION`, freemius-lite removed |
| 11 | Low | `vbbDeleteDataOnUninstall` is never used | Fixed `7eaf246` (uninstall hook when the toggle is on) |
| 12 | Low | Template library offline fallback files are missing | Open: needs the data files from bPlugins |
| 13 | Low | Imported template media from bblockswp.com stay hot-linked | Fixed `7eaf246` (posters copied; videos stay remote by decision) |
| 14 | Low | Editor deprecation warnings | Fixed `7eaf246` (`apiVersion 3`, `data-toolbar-item`; InnerBlocks `template` kept for WP < 7.2) |
| 15 | Low | Duplicate "Align text" accessible names | Fixed `7eaf246` ("Vertical alignment") |
| 16 | Low | `core/buttons` showed no inspector panels | Not a bug (WordPress behaviour) |
| 17 | Low | Unstable section ids `vbbVideoBG-N` | Won't fix (would break custom CSS on `#vbbVideoBG-N`) |
| 18 | Low | Dead code | Partly fixed: `isPremiumActive` removed; string branches and `--vbb-overlay-noise` kept (harmless) |
| 19 | Low | Docs and metadata mismatches | Fixed (2026-12-14, uncommitted): text domain, Free/Pro lists in readme and dashboard. Version 3.0.2 still to do |
| 20 | Low | Build/release script problems | Fixed `7eaf246` (zip paths, gulp deps, version) |

---

### 1. Nested sections lose their own styles
- **Evidence:** `multiNested` fixture. In the editor the inner section shows a blue overlay and 200px. On the site it shows the outer
  section's black `#000000b3` overlay and the outer's 300px content min-height (`min-height:auto` on the wrapper).
- **Cause:** the inner section's markup (including its `<style>`) is part of the outer section's `$content`, which goes through
  `wp_kses_post()` in `render.php`; `<style>` is not allowed, so it is removed. The outer `<style>` uses descendant selectors
  (`#vbbVideoBG-3 .vbbVideoContent`, `.vbbVideoOverlay`, `.vbbPosterLayer`, `.vbbVideoPlayer`), which then match the inner section's elements.
  Inner blocks render first, so the inner section gets the lower id (`-2`) and the outer `-3`.
- **Compat:** pages with nested sections currently look "wrong but stable". Restoring the inner styles changes their appearance; treat it as a
  visible change (release note / opt-in) and test with real nested content.

### 2. `wp_kses_post` strips legitimate content inside sections
- **Evidence:** `kses.mjs`: inside a section, core/embed YouTube (`<iframe>`), core/search (`<form>`, `<input>`), Custom HTML iframes/forms are
  removed; outside they work. Nested YouTube sections lose their iframe.
- **Cause:** `render.php` `echo wp_kses_post( … $content )`. The inner HTML was already filtered on save according to the author's
  `unfiltered_html` capability, so this second filter mainly removes legitimate markup.
- **Compat:** changing it makes currently hidden content appear on existing pages. Decide deliberately; consider a filter.

### 3. Tablet/mobile video sources cannot be edited in Free
- **Evidence:** screenshot `editor-tablet-sources.png`; Video Sources shows no fields on Tablet/Mobile preview.
- **Cause:** `Settings.js` renders fields only for desktop in Free; the device switcher still appears.
- **Compat:** UI only; safe to change (show a clearer message or hide the switcher).

### 4. Mobile skips tablet fallbacks
- **Evidence:** `proVimeo`: mobile used the desktop id although a tablet URL existed. Source: `view.js` (`data-src-{device} || desktop`),
  `render.php` (`minHeightMobile ?: minHeight`, `vbb_resolve_space(paddingMobile, padding)`), while CSS posters and layers cascade mobile → tablet → desktop.
- **Compat:** changing fallback order changes existing mobile output for any block with tablet values but no mobile values. See
  [RESPONSIVE-BEHAVIOR.md](RESPONSIVE-BEHAVIOR.md#inconsistencies).

### 5. Iframe embeds reload on re-entry/resize
- **Source:** `view.js` `applyResponsiveSources` sets `iframe.src = embed` every call (observer enter, resize while visible) without comparing.
  Same URL assignment reloads the iframe → the background video restarts and re-buffers.
- **Compat:** comparing before assigning is safe (no visual change except fewer restarts).

### 6. Dominant colour on cross-origin posters
- **Source:** `applyDominantColor` uses `crossOrigin = 'anonymous'` + `getImageData`. Posters from hosts without CORS headers fail to load
  (`onerror` not handled → no colour set; the fallback `--vbb-poster-color` is only set when `dominantAuto` is off). If the image loads but the
  canvas is tainted, `getImageData` throws an uncaught `SecurityError`. `dominantAuto` defaults to `true`.
- **Compat:** wrapping in try/catch and falling back to `data-poster-color` matches what users see today when it fails (poster colour `#000` from CSS).

### 7. Deactivating the plugin and layered core blocks
- **Source:** `vbbLayer` and the `extraProps` save filter exist only while the plugin runs. Saved core blocks contain `vbb-layer` classes,
  `data-vbb-*` and style variables; without the filter, `save()` output differs → "unexpected or invalid content" in the editor.
  The section block itself becomes "missing". Not reproduced in the test pass.
- **Compat:** inherent to the design; document for support.

### 8. Editor overlay fallback differs from the site
- **Evidence:** hostile fixture — invalid overlay colour → canvas `rgba(0,0,0,0)`, site `#000000b3`. `Style.js` sanitizer returns empty, PHP falls back to default.

### 9. Editor YouTube/Vimeo preview by window width
- **Source:** `Edit.js` chooses desktop/tablet/mobile URL from `window.innerWidth` of the admin page, not the editor device preview.

### 10. Asset versions
- **Evidence:** `view.css?ver=7.2`. `block.json` has no `version`, so WordPress uses its own version; plugin updates do not bust caches.
  `VBB_VERSION` is `time()` on `localhost`/`plugins.local` (affects only admin assets).

### 11. `vbbDeleteDataOnUninstall` unused
- Settings toggle stores the option; there is no `uninstall.php` or `register_uninstall_hook`. Users who enable it expect cleanup that never happens.

### 12. Missing fallback files
- `includes/Templates/templates-data.json` and `taxonomies-data.json` are referenced but absent; when `templates.bplugins.com` is unreachable, the library is empty.

### 13. Hot-linked template media
- `Image::maybe_import_images` sideloads only images from bplugins.com hosts; the tested template's videos/posters stay on bblockswp.com (videos are never imported).

### 14. Editor warnings
`vbb/video-bg` uses `apiVersion: 2` (deprecated since WP 6.9); custom toolbar controls (deprecated since 5.6); `InnerBlocks` `template` prop
(deprecated since 7.2); `allow` vs `allowfullscreen` on iframes. Moving to apiVersion 3 changes the editor iframe behaviour — test the canvas
CSS/JS carefully; it does not change saved content.

### 15. Duplicate accessible names
Both the vertical and the text alignment toolbar groups are named "Align text" (both use `AlignmentToolbar`).

### 16. `core/buttons` inspector
When `core/buttons` was selected the test found no inspector panels at all. Possibly a test artefact (other sidebar tab); re-check manually.

### 17. Unstable ids
`wp_unique_id('vbbVideoBG-')` depends on render order; custom CSS targeting `#vbbVideoBG-1` breaks when blocks are added/moved.

### 18. Dead code
`isPremiumActive()`/`vbbpipecheck` (`src/Layers/utils.js`), string branches for `video`/`poster`/`bgOverlay` (unreachable), `--vbb-overlay-noise`
custom property (no CSS reads it), comment in `src/template-library/index.js` saying it is imported by `index.js` (it is a separate entry),
webpack RTL filter (no-op), license AJAX handlers (no UI).

### 19. Docs / metadata mismatches
readme Free list claims overlay colour, height and padding controls (not in Free UI); Pro list claims MP4/WebM/OGG (Free has them); license
GPL-2.0-or-later (header) vs GPLv3 (readme) vs ISC (`package.json`); text domain `video-background` vs slug `video-background-block`;
"Tested up to 7.1".

### 20. Build/release scripts
`npm run zip` includes non-existent `public/` and `plugin.php`; gulp dependencies are not declared; `package.json` version `1.0.0`.

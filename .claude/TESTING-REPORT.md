# Testing Report — 2026-12-09

> Later test rounds: `screenshots/fixes/` (15 fixes), `screenshots/tastewp-test/` (live upgrade from wp.org 3.0.1),
> `screenshots/template-consent/` (Template Library consent), and the reusable kit + baseline of 2026-12-12:
> [testing/regression/](testing/regression/README.md), [CURRENT-STATE.md](CURRENT-STATE.md).

## Environment
- Local site `http://plugins.local`: WordPress 7.2, PHP 8.2.29, Twenty Twenty-Five 1.5, `WP_DEBUG` off. Only Video Background Block 3.0.1 active.
- Plugin as committed at `2ceea8e` (branch `development`), `build/` not rebuilt. `../bpl-tools` at `a82a330`.
- Playwright 1.57, Chromium 1254 (headed binary, run headless). Viewports: desktop 1440×900 (editor 1600×1000), tablet 900×1100, mobile 390×844.
- Test media: generated solid-colour MP4s and JPG posters (`vbbtest-red/green/blue.mp4`, `vbbtest-poster-*.jpg`) uploaded through REST.
- Old releases for comparison: 2.0.5, 3.0.0 and 3.0.0-r zips from git history; 1.0.0, 1.0.2 and 1.0.5 from wordpress.org.

## Method
1. **Source reading**: every PHP/JS/SCSS file of the plugin, the bpl-tools modules it imports, and the old releases (schema diff).
2. **Existing content**: published page 21 `/video-background-block/` checked at the 3 viewports, with reduced motion as well.
3. **Editor UI**: new draft, block inserted from the inserter, every panel/toolbar opened, values typed/uploaded, saved, reloaded, validated.
4. **Compatibility fixtures**: draft pages created through REST with hand-written block markup (shapes in `testing/cases.mjs`), then
   opened in the editor (validity, dirty state, canvas CSS) and on the site at 3 viewports (computed styles, media state, console).
5. **Layers**: a page with every Free and Pro layer option, frontend behaviour checked (scroll, hover, click, resize).
6. **Admin**: dashboard routes, menu, CPT list/editor, shortcode, template library (browse, import, Pro click), deal page, promo banner.
7. **kses**: embeds/forms/HTML inside vs outside a section.
8. **Cleanup**: every test page, `vbb` post and uploaded media deleted (verified by listing afterwards). No plugin file was changed.

## Results

### Existing page 21 (defaults)
| Check | Result |
|-------|--------|
| Desktop / tablet / mobile render | ✅ 700 / 700 / 811 px (content overflow on mobile), no console messages |
| Reduced motion | ✅ `vbbReducedMotion` added, video `display:none`, poster shown |
| Computed styles | ✅ match [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md) |

### Editor
| Check | Result |
|-------|--------|
| Insert block | ✅ default template (heading 40px white, paragraph 20px, gradient button) |
| Panels | ✅ Help, Video Sources, Poster, Audio (ad), Display Conditions (ad), Advanced; accordion behaviour |
| Desktop MP4/WebM/OGG via URL and media upload | ✅ saved in `videoSources.desktop`, MP4 mirrored into `video`, `id` null |
| Tablet/Mobile sources | ⚠ no fields in Free (only ad + device switcher) |
| Poster | ✅ desktop poster → `posterSources.desktop` + `poster` |
| Toolbar alignments | ✅ vertical/text alignment saved and reflected; both buttons labelled "Align text" |
| Layer panels | ✅ heading/paragraph: 9 panels; button: 7; outside a section: none; ⚠ `core/buttons` showed no inspector panels (not investigated) |
| Layer preview | ✅ `vbb-previewing animate__animated animate__{effect}` |
| `javascript:` click URL | ✅ saved as `#` |
| Reload validity | ✅ all blocks valid |
| Console | 4 deprecation warnings (apiVersion 2, custom toolbar controls, global styles iframe, InnerBlocks `template`), no errors |

### Compatibility fixtures
| Case | Editor | Frontend |
|------|--------|----------|
| `legacy1x` (`cId`, `video{}`, `poster{}`, overlay `#ff000080`, 400px, padding 40/10, bottom/right) | valid, **dirty** (migration) | ✅ 400px, red overlay, video + poster |
| `legacyString` (string `video`/`poster`/`bgOverlay`) | valid, clean, values gone | defaults, **no video** (WP drops wrongly-typed values) |
| `proSelfFull` (all self-hosted Pro options) | valid, clean | ✅ per-device sources and posters, blur 6px, colour `#123456`, contain, 20%/80%, rate 2, segment loop (back to 1.04 s), unmute on click (vol 0.5), gradient overlay 0.6 multiply, noise, float/pulse, vignette, heights 600/500/300, padding 50/60 · 30/20 · 10/5 |
| `proYoutube` (`ytNoCookie:false`, mobile youtu.be) | valid | ✅ youtube.com embed, mobile switches id; warning "Allow attribute will take precedence over 'allowfullscreen'" |
| `proVimeo` (desktop + tablet URLs) | valid | ✅ tablet id on tablet, **desktop id on mobile** |
| `multiNested` (section inside section + sibling) | valid, inner blue/200px shown correctly | ❌ inner section shows outer black overlay and 300px content min-height (its `<style>` stripped) |
| `hostile` | valid; overlay transparent in canvas | ✅ sanitized to defaults; tablet `calc(100vh - 10px)` kept |
| `emptyBlock` (`<!-- wp:vbb/video-bg /-->`) | valid | ✅ defaults, no media |
| `legacyRgbaLayer` | valid via deprecation, clean | ✅ `#ff000080` / `#0000ff40` |
| `shortcode` (`[vbb id]` of a CPT post, + invalid id) | valid | ✅ renders the CPT section; invalid id → nothing |
| nested YouTube section | — | ❌ iframe and style stripped |

### Layers (frontend)
Word split (3 spans), counter + ring SVG, repeat ×2 then `vbbFloat` loop ×3, hover scale 1.2 + colour + gradient, scroll click 0 → 787 px,
`role=button`/`tabindex=0` on non-link click layers, Google fonts Roboto + Roboto:wght@700 enqueued, font sizes 48/32/20 px, absolute
position fallbacks, fit-content margins with left alignment, hide-desktop, still-tablet — all ✅. Screenshots `layers-front-*.png`.

### Admin
| Check | Result |
|-------|--------|
| Dashboard routes Welcome / Demos / Pricing / Feature Comparison / Settings | ✅ mount, no console messages |
| Menu | "Video Background" → `edit.php?post_type=vbb`; "Shortcodes"; "Help and Demos" |
| Deal page / promo banner (deal ended 2026-12-07) | not shown; deal URL → WordPress error page (expected while inactive) |
| Plugin row links | Opt In, Deactivate, Upgrade to Pro |
| CPT list | Shortcode column `[vbb id="261"]` with copy function |
| CPT editor | template `[['vbb/video-bg']]`, lock `all`, clipboard box on canvas |
| Template library | 66 templates (36 Pro); Pro click → AdvertiseCard modal; import inserts valid blocks; media from bblockswp.com stays hot-linked |

### kses (`testing/kses.mjs`)
Inside a section: core/embed YouTube iframe, core/search `<form>`/`<input>`, Custom HTML `<iframe>`/`<form>`/`<input>` are **removed**.
The same blocks outside a section work.

### PHP
`debug.log` showed no entries from this plugin during the run (`WP_DEBUG` was off; no fatal errors or white screens seen).

## Re-running the tests

Scripts live in `.claude/testing/` (copies of what was run). They are Node ES modules using Playwright and the WP REST API with a cookie +
`X-WP-Nonce` login. **Run them on a disposable/local site only**: they create and delete content.

1. Make a work folder outside the plugin, copy `.claude/testing/*.mjs` into it, `npm i playwright`.
2. Put test media into `./media/` with `vbbtest` in each filename (`vbbtest-red.mp4`, `vbbtest-green.mp4`, `vbbtest-blue.mp4`,
   `vbbtest-poster-red.jpg`, `-green.jpg`, `-blue.jpg`) — cleanup finds them by that word.
3. Environment variables:

| Variable | Meaning | Default |
|----------|---------|---------|
| `VBB_BASE` | site URL | `http://plugins.local` |
| `VBB_WP_USER` / `VBB_WP_PASS` | an administrator login (never commit them) | empty |
| `VBB_CHROME` | Chromium executable if the Playwright default is not installed | Playwright default |
| `VBB_OUT` | screenshot folder | `./shots/` |

4. Order:

| Step | Script | Produces |
|------|--------|----------|
| 1 | `node upload.mjs` | uploads `./media/*` → `media.json` |
| 2 | `node compat.mjs` | draft pages for every case in `cases.mjs` → `created.json` |
| 3 | `node verify.mjs [caseName]` | editor validity/dirty + frontend computed styles at 3 viewports for each case |
| 4 | `node admin.mjs`, `node layers.mjs`, `node kses.mjs` | admin checks, layer page (adds to `created.json`), kses comparison |
| — | `node editor1.mjs`, `node editor2.mjs` | editor UI walk-through (insert, panels, upload, layers) |
| — | `node front.mjs [url]` | 3-viewport screenshots + console of any page |
| last | `node cleanup.mjs` | deletes pages/`vbb` posts titled "VBB TEST…" and media matching `vbbtest`, then lists what is left |

Before/after a code change, run steps 1–4 on both versions and diff the logs; the frontend part of `verify` is the backward-compatibility check.

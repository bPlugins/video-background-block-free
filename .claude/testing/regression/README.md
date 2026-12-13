# Old-user regression kit

This kit proves that a code change leaves old users' pages, styles, behaviour and UI exactly as they were.
Run it **before and after every fix**, and compare with the committed baseline in [`../../baseline/`](../../baseline/).
The current contract it protects is described in [`../../CURRENT-STATE.md`](../../CURRENT-STATE.md).

## What it covers

`fixtures.mjs` creates draft pages "VBB TEST reg …" on the test site (plus one `vbb` shortcode post and 6 tiny test media
files from `media/`). The content of each page is something real users can have saved:

| Key | Covers |
|---|---|
| `legacy1x` | 1.0.x shape: `video`/`poster` objects only, `cId`, red overlay, 400px, padding, bottom/right alignment |
| `legacyString` | String `video`/`poster`/`bgOverlay` (wrong types; must not fatal) |
| `freeUi` | Exactly what today's Free sidebar saves (desktop MP4 + WebM, desktop poster, top/left alignment) |
| `proSelfFull` | Pro-saved: per-device video/poster, blur, fixed dominant colour, contain, focus point, segment 1–3s, 2× speed, volume 0.5, audio on click, gradient overlay, opacity, multiply, dots pattern, animation, noise, vignette, per-device height and padding |
| `overlayVariants` | 4 sections: grid + screen + `align:wide` + custom class; diagonal + animated + `fill`; poster hidden + unmuted; gradient overlay with vh/em/% units |
| `proYoutube`, `ytTablet`, `proVimeo` | YouTube (no-cookie off, start time, mobile URL), YouTube tablet-only URL, Vimeo with tablet URL |
| `badEmbeds` | Unparsable YouTube URL, empty Vimeo URL (no iframe) |
| `tabletOnly` | Tablet values without mobile values (mobile → tablet → desktop fallback) |
| `multiNested` | Section inside a section + a sibling section; layered heading/paragraph |
| `kses` | YouTube embed, search form and Custom HTML form inside a section |
| `hostile` | CSS/HTML injection attempts in every printed value |
| `emptyBlock` | `<!-- wp:vbb/video-bg /-->` |
| `legacyRgbaLayer` | 3.0.0 first-build layer with `rgba()` hover colours (deprecation + `prepareContent`) |
| `layersPro` | Pro layer features: word-by-word, Google font, per-device size, counter + ring, repeat, Pro loop, hover colours, scroll click, absolute position, hide on desktop, button hover |
| `layersFree` | Every Free layer control: entry + delay preset, full typography, bounce loop, fade hover, link in new tab, unsafe link, hide on tablet/mobile + still, absolute on mobile, fit content, image |
| `defaultInserted` | A section exactly as the editor inserts it (default inner template) |
| `shortcode` | `[vbb id]` of a published `vbb` post, plus an invalid id |
| `site-<id>` | Added automatically: every **published** page on the site that already contains the block |

The four editor-built cases (`legacyRgbaLayer`, `layersPro`, `layersFree`, `defaultInserted`) are frozen in
`built-cases.json`. Don't regenerate that file after a code change: a change in the editor's save output must show up as
INVALID blocks, not be absorbed into the fixture.

`capture.mjs` records, for every page on desktop (1440), tablet (900) and mobile (390):
the full `<main>` HTML, ~40 computed style properties of every element (plus `::before`/`::after`, box size), video
`currentSrc`/muted/rate/volume, iframe `src`, the plugin's CSS/JS/font `<link>`/`<script>`, console errors/warnings and a
full-page screenshot. In the editor: block validity tree, dirty state, canvas values per preview device, and screenshots.

`ui.mjs` records the UI: every section sidebar panel per preview device, each inner block's layer panels, block and header
toolbar buttons, the Template Library modal, every admin dashboard route, the Shortcodes screens, the plugin-row links, and
console warnings.

## Run

```sh
cd .claude/testing/regression
# once per machine: Playwright (not a plugin dependency)
npm i --no-save playwright@1.57      # or set VBB_PLAYWRIGHT=/path/to/node_modules/playwright/index.mjs
export VBB_WP_USER=…  VBB_WP_PASS=…  # never write them into a file
export VBB_CHROME="C:/Users/<you>/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe"   # optional
# optional: VBB_BASE (default http://plugins.local), VBB_WORK (default ./runs/, git-ignored)

node fixtures.mjs                 # create the fixture pages (once)
node capture.mjs before           # ~20 min: runs/before.json + runs/before/*.png
node ui.mjs before                # ~5 min:  runs/ui-before.json + runs/ui-before/*.png
#   … make the code change, let the build finish …
node capture.mjs after
node ui.mjs after
node diff.mjs runs/before.json runs/after.json
node ui-diff.mjs runs/ui-before.json runs/ui-after.json
node diff.mjs ../../baseline/current-d79f865.json runs/after.json   # also against the committed baseline
node cleanup.mjs                  # delete the fixtures and media again
```

Only one script at a time: the site times out logins when two browsers drive it at once.
`capture.mjs <label> <key>` captures a single page.

## Reading the diff

- `NO DIFFERENCES` / `NO UI DIFFERENCES`: nothing an old user can see has changed.
- Not regressions: YouTube/Vimeo network errors in the console when offline, and changes in the admin dashboard that come
  only from a different bpl-tools commit (`meta.bplToolsCommit` is printed at the top of the diff). Media URLs, post ids,
  `ver=` and WordPress' `-1` file-name suffixes are normalised by `diff.mjs`.
- Anything else must be either the change you were asked for (say so in the report) or fixed.

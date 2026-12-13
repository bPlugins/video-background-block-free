# Old-User Baseline (the frozen contract)

> **Updated state:** this file describes v3.0.1 at `2ceea8e`. Since then `7eaf246` and `d79f865` changed a few approved
> items (inner content no longer `wp_kses_post`'d, mobile → tablet → desktop fallback, nested section styles, poster colour
> fallback, uninstall, Template Library consent, new `vbbOptions`). Read [CURRENT-STATE.md](CURRENT-STATE.md) first; rows
> marked there as changed override this file.

This file records **what existing users have today** (v3.0.1), verified on the live site. Treat every item here as a public API:
themes, custom CSS, child themes, caching layers and saved posts depend on it. Changing any of it is a breaking change unless it
is done in a backward-compatible way (see [BACKWARD-COMPATIBILITY.md](BACKWARD-COMPATIBILITY.md)).

---

## 1. What is stored in the database

### 1.1 Section block (`post_content`)

The section is a **dynamic block**. Only its attributes (JSON in the block comment) and its **inner blocks** are stored. The wrapper
HTML is never stored.

```html
<!-- wp:vbb/video-bg {"videoSources":{...},"video":{...},"verticalAlign":"flex-start","textAlign":"left"} -->
<!-- wp:heading ... --> ...inner blocks' own saved HTML... <!-- /wp:heading -->
<!-- /wp:vbb/video-bg -->
```

- Attributes equal to their default are **not** written (standard WordPress serialization). An untouched block is
  `<!-- wp:vbb/video-bg -->…<!-- /wp:vbb/video-bg -->` (or `<!-- wp:vbb/video-bg /-->` with no inner blocks).
- **Defaults are therefore part of the contract**: changing a default in `block.json` changes every block that never set that
  attribute. Full list: [ATTRIBUTES-AND-DEFAULTS.md](ATTRIBUTES-AND-DEFAULTS.md).
- Setting the desktop MP4 in the Free UI writes **both** `videoSources.desktop.mp4` **and** the legacy `video` object
  (same for desktop poster → `posterSources.desktop` + `poster`). `id` is always `null` (`getMedia({ url })`).

Exact JSON saved by the Free UI (verified, test post 258):

```json
{"videoSources":{"desktop":{"mp4":{"id":null,"url":"…/vbbtest-red.mp4","alt":"","title":""},"webm":{"id":null,"url":"…/vbbtest-orange.webm","alt":"","title":""},"ogg":{"id":null,"url":"","alt":"","title":""}},"tablet":{…empty…},"mobile":{…empty…}},
 "posterSources":{"desktop":{"id":null,"url":"…/vbbtest-poster-red.jpg","alt":"","title":""},"tablet":{…},"mobile":{…}},
 "video":{"id":null,"url":"…/vbbtest-red.mp4","alt":"","title":""},
 "poster":{"id":null,"url":"…/vbbtest-poster-red.jpg","alt":"","title":""},
 "verticalAlign":"flex-start","textAlign":"left"}
```

### 1.2 Inner blocks carrying layer settings (since 3.0.0)

Any block inside a section may store a `vbbLayer` object **and** extra saved markup produced by
`blocks.getSaveContent.extraProps` (`src/Layers/layerSaveProps.js` → `buildLayerProps()` in `src/Layers/layerProps.js`). Verified
example:

```html
<!-- wp:heading {"vbbLayer":{"entry":{"effect":"fadeInLeft","delay":0.5},"loop":{"effect":"pulse","speed":1.2},"hover":{"effect":"lift","amount":6},"click":{"action":"url","url":"javascript:alert(1)"},"fitContent":true,"visibility":{"hideOn":{"mobile":true},"stillOn":{"tablet":false}}},"style":{…}} -->
<h2 class="wp-block-heading has-text-color vbb-layer vbb-fit-content vbb-hover--lift vbb-click vbb-still-tablet vbb-hide-mobile"
    style="color:#fff;font-size:40px;--vbb-anim-delay:0.5s;--vbb-loop-duration:1.2s;--vbb-hover-amount:6"
    data-vbb-entry="fadeInLeft" data-vbb-loop="pulse" data-vbb-click="url" data-vbb-click-url="#">…</h2>
```

**Invariant:** `buildLayerProps(layer)` must produce the *identical* class order, style keys/values and data attributes for the same
`layer`, forever. Any difference makes every saved layered block "invalid" in the editor. An empty/absent `vbbLayer` must add
nothing (blocks outside sections and untouched blocks are byte-identical to core).

The full class / data / custom-property vocabulary is in [LAYER-SYSTEM.md](LAYER-SYSTEM.md#saved-markup-vocabulary).

### 1.3 Other stored data

| Store | Key | Written by | Shape |
|-------|-----|-----------|-------|
| `wp_options` | `vbbDeleteDataOnUninstall` | Dashboard → Settings (`wp_ajax_vbbSaveUninstallOption`) | bool (no code acts on it) |
| `wp_options` | `vbbFavoritesTemplates` (autoload no) | Template library favourites (`wp_ajax_vbb_template_favorites`) | `{patterns:int[≤200], pages:int[≤200]}` |
| `wp_postmeta` | `_vbb_templates_image_hash` | Template import image sideload | `sha1(original url)` |
| `wp_posts` | post type `vbb` | Shortcodes CPT | block content locked to one `vbb/video-bg` |
| `wp_options` | `fs_lite_accounts`, `<prefix>-opt_in`, `<prefix>-info-check`, `<prefix>-marketing-allowed`, `<prefix>-redirect`, unique id | Freemius Lite | SDK internal |
| `localStorage` (admin browser) | `vbb_promo_banner_dismissed_permanent` = `'1'` | promo banner dismiss | — |

---

## 2. Frontend HTML (exact current output)

Captured from published page 21 (default attributes plus one layered heading). Attribute order, quoting (single quotes) and
whitespace come from `src/render.php`:

```html
<div
	class="alignfull wp-block-vbb-video-bg"	id='vbbVideoBG-2'
	data-poster-desktop=''
	data-poster-tablet=''
	data-poster-mobile=''
	data-poster-color='#000000'
	data-poster-auto='1'
	data-video-fit='cover'
	data-focus-x='50'
	data-focus-y='50'
	data-start-time='0'
	data-end-time='0'
	data-playback-rate='1'
	data-muted='1'
	data-volume='1'
	data-audio-on-click='0'
	data-embed-type='self'
	data-yt-no-cookie='1'
	data-youtube-url-desktop=''
	data-youtube-url-tablet=''
	data-youtube-url-mobile=''
	data-vimeo-url-desktop=''
	data-vimeo-url-tablet=''
	data-vimeo-url-mobile=''
>
	<style> #vbbVideoBG-2{ … } … </style>      <!-- see §3 -->
	<div class='vbbPosterLayer'></div>
	<video autoplay muted loop playsinline class='vbbVideoPlayer' poster='' data-audio-on-click='0' data-volume='1'>
		<!-- <source> per format only if any device has that format: order webm, ogg, mp4 -->
		Your browser does not support HTML5 video.
	</video>
	<!-- or, for sourceType youtube/vimeo: <iframe class='vbbVideoEmbed' title='YouTube background video' …> -->
	<div class='vbbVideoOverlay' style='--vbb-overlay-opacity:1; --vbb-overlay-blend:normal; --vbb-overlay-pattern:none; --vbb-overlay-pattern-opacity:0.2; --vbb-overlay-vignette:0; --vbb-overlay-float:none; --vbb-overlay-pulse:none;'></div>
	<div class='vbbVideoContent'>
		…inner blocks (passed through VBB\Layers::prepareContent() then wp_kses_post())…
	</div>
</div>
```

Structural guarantees old CSS relies on:

| Element | Selector | Notes |
|---------|----------|-------|
| Wrapper | `.wp-block-vbb-video-bg` (+ `align{full|wide}`, `vbbOverlayNoise` when noise on, any custom `className`) | `id="vbbVideoBG-N"` from `wp_unique_id()` — **N is not stable** between pages/renders |
| Poster | `.vbbPosterLayer` (first child after `<style>`) | always present |
| Video | `video.vbbVideoPlayer` | only when `sourceType === 'self'` (even with no sources) |
| Embed | `iframe.vbbVideoEmbed` | only for `youtube`/`vimeo` **and** a parsable id |
| Overlay | `.vbbVideoOverlay` (+ `::before` pattern/noise, `::after` vignette) | always present |
| Content | `.vbbVideoContent` | always present |
| Runtime classes | `vbbReducedMotion` (wrapper), `vbb-anim-ready` (wrapper, when it has animated layers) | added by JS |

Editor wrapper differs: `id="block-{clientId}"`, class from `useBlockProps`, no `data-*` attributes, video always uses desktop sources.

---

## 3. Default CSS (generated per block)

`render.php` prints this for an untouched block (values verified with `getComputedStyle` at 1440/900/390 px):

```css
#vbbVideoBG-2{ min-height:700px; --vbb-video-fit:cover; --vbb-overlay-opacity:1; --vbb-overlay-blend:normal;
  --vbb-overlay-pattern:none; --vbb-overlay-pattern-opacity:0.2; --vbb-overlay-noise:0; --vbb-overlay-vignette:0;
  --vbb-overlay-float:none; --vbb-overlay-pulse:none; }
#vbbVideoBG-2 .vbbPosterLayer{ display:block; background-image:url(); background-color:var(--vbb-poster-color,#000000);
  background-position:50% 50%; filter:blur(0px); }
#vbbVideoBG-2 .vbbVideoPlayer{ object-fit:cover; object-position:50% 50%; }
#vbbVideoBG-2 .vbbVideoContent{ justify-content:center; text-align:center; --vbb-fit-ml:auto; --vbb-fit-mr:auto;
  min-height:700px; padding:20px 30px; }
#vbbVideoBG-2 .vbbVideoOverlay{ background:#000000b3; }
@media (max-width:1024px){ min-height 700px / padding 20px 30px / poster url() }
@media (max-width:767px){  min-height 700px / padding 20px 30px / poster url() }
```

Verified computed defaults: wrapper `position:relative; overflow:hidden; min-height:700px`; content `display:flex; flex-direction:column;
justify-content:center; text-align:center; padding:20px 30px; z-index:10; color:#fff`; overlay `rgba(0,0,0,0.7)`, opacity 1, z 5;
poster `display:block`, z 1, `transform: scale(1.05)`, bg `#000`; video z 2, `object-fit:cover`, muted, autoplay, loop.

### Stacking order (do not change)

| Layer | z-index |
|-------|---------|
| `.vbbPosterLayer` | 1 |
| `.vbbVideoPlayer`, `.vbbVideoEmbed` | 2 |
| `.vbbVideoOverlay` | 5 |
| `.vbbVideoContent` and **all its descendants** (`.vbbVideoContent *`) | 10 |
| layer with absolute position (`.vbb-layer.vbb-pos-abs`) | `var(--vbb-pos-z, 11)` |

How content ends up above the overlay (verified computed styles on page 21): `.vbbVideoContent` is `position: static`, so its
own `z-index: 10` does nothing. Its **direct children are flex items** of the `display:flex` content box. A flex item with a `z-index` other
than `auto` stacks like a positioned element even when it is static, so the inner blocks paint above the overlay (z 5). **Changing
`.vbbVideoContent` away from `display:flex`, or wrapping the inner blocks in an extra element, would put the text under the overlay.**

### Breakpoints (do not change)

Desktop ≥ 1025 px · Tablet 768–1024 px (`max-width:1024px`) · Mobile ≤ 767 px (`max-width:767px`). The same numbers are hard-coded in
`render.php`, `Style.js`, `view.js` (`getDevice()`), `Edit.js`, `Layers/style.scss`, `layerSaveProps.js`.

---

## 4. Defaults and default content

- Attribute defaults: see [ATTRIBUTES-AND-DEFAULTS.md](ATTRIBUTES-AND-DEFAULTS.md). The ones with visible impact: `align:"full"`,
  `minHeight:"700px"`, `padding:{vertical:"20px",horizontal:"30px"}`, `bgOverlay:{color:"#000000b3"}`, `verticalAlign/textAlign:"center"`,
  `muted:true`, `videoFit:"cover"`, `posterOptions.dominantAuto:true`, `ytNoCookie:true`.
- New-block inner template (Edit.js, verified in editor): Heading "Video Background by bPlugins" (40px, `#fff`), lorem paragraph
  (20px, `#fff`), Buttons (justify center) → Button "Click Me" (22px, `#fff`, gradient `linear-gradient(135deg, #0040E3, #18D4FD)`).
  No `allowedBlocks`, no lock: any block can be placed inside.
- Shortcode CPT `vbb`: template `[['vbb/video-bg']]`, `template_lock: 'all'`.

---

## 5. Behaviour old users see today

| Behaviour | Current result (verified unless marked *source*) |
|-----------|-------------------------------------------------|
| Video autoplay | muted, looped, inline; starts after `window.load` when ≥20% of the section is visible; pauses when it leaves |
| Reduced motion (`prefers-reduced-motion: reduce`) | wrapper gets `vbbReducedMotion`; video/iframe `display:none`; poster stays; layers shown without animation |
| Responsive video | `<source src>` swapped to the device's URL (`srcMobile` → falls back to **desktop**, not tablet) and reloaded on device change (resize, debounced 200 ms) |
| Poster per device | CSS media queries (mobile→tablet→desktop) **plus** an inline `background-image` set by `view.js` (device→desktop) which wins |
| Dominant colour | `dominantAuto` (default true) + poster → average colour of a 16×16 canvas → `--vbb-poster-color`; otherwise `data-poster-color` |
| Segment loop | `startTime` applied on `loadedmetadata`; on `timeupdate` ≥ `endTime` jumps back to start (verified: start 1s/end 3s/rate 2) |
| Audio on click | video forced muted; first click anywhere on the section unmutes, sets volume, plays (one-shot) |
| YouTube | `youtube-nocookie.com` unless `ytNoCookie:false`; params `autoplay=1&mute=1&loop=1&controls=0&playsinline=1&modestbranding=1&rel=0&playlist=ID` |
| Vimeo | `player.vimeo.com/video/ID?autoplay=1&muted=1&loop=1&background=1&dnt=1` |
| Mobile YouTube/Vimeo | device URL, else **desktop** (tablet is skipped) |
| Min height / padding | tablet/mobile empty → **desktop** value (mobile does not inherit tablet) |
| Layer entry animation | element hidden (`opacity:0` via `.vbb-anim-ready .vbb-anim-pending`) until the section scrolls into view (`rootMargin 0 0 -10% 0`), then animate.css class |
| Layer hide-on-device | `display:none` on the site only; faded + labelled in the editor |
| Clicking a layer with "Open a link" | `window.location`/`window.open(noopener)`; unsafe URLs were saved as `#` and do nothing |
| Inner content sanitizing | `wp_kses_post()` strips `<style>`, `<iframe>`, `<form>`, `<input>`, `<script>` **inside** the section (core/embed YouTube, core/search, Custom HTML iframes/forms vanish; nested sections lose their own CSS) |
| Nested section | inner section renders with the **outer** section's min-height/padding/overlay/alignment (see KNOWN-ISSUES #1) |
| Assets | `view.css` (113 KB, includes full animate.css) and `view.js` load only on pages that render the block |

---

## 6. History old content may come from

| Version | Frontend model | Attributes saved | Notes for compatibility |
|---------|---------------|------------------|-------------------------|
| 1.0.0 | React render from `data-props` JSON (`dist/script.js`) | `align, cId, video{}, verticalAlign, textAlign, bgOverlay{} (default {}), minHeight 700px, padding 20/30` | overlay with no colour showed **purple `#4527a49e`** |
| 1.0.2 | same | + `poster{}` | |
| 1.0.5 | `render.php` (current model) | full current schema **+ `cId`** | first black-overlay default `#000000b3` |
| 2.0.2 – 2.0.5 | `render.php` | current schema (no `cId`) | identical attribute schema to 3.0.1 |
| 3.0.0 | + layers, template library, fonts, animate.css on frontend | + `vbbLayer` on inner blocks | first layer build saved hover colours as `rgba()` (handled by deprecation + `prepareContent`) |
| 3.0.1 | + deal page | unchanged | current |

How each old shape behaves today (all verified):

- **1.0.x blocks** (`video`/`poster` objects only, maybe `cId`): render identically (render.php falls back to `video.url`). Opening them in
  the editor runs the Edit.js migration, which copies them into `videoSources`/`posterSources` → the post becomes **dirty** ("unsaved
  changes"). Saving drops the unknown `cId`. No visual change.
- **String `video`/`poster`/`bgOverlay`**: never produced by any released version; WordPress replaces wrongly-typed values with the default,
  so such a video would silently disappear (the string-handling branches in render.php/Edit.js are unreachable).
- **3.0.0 first-build layer colours** (`--vbb-hover-color:rgba(...)`): validate in the editor through the `vbbLegacyColors` deprecation
  (not dirty) and are converted to hex on the frontend by `VBB\Layers::prepareContent()` (verified output `#ff000080`).
- **Pro-saved content in Free** (YouTube/Vimeo, all overlay/poster/playback/responsive options, Pro layer features such as word-by-word,
  counter, repeat, hover colours): renders and runs fully; the Free sidebar just cannot edit those values.

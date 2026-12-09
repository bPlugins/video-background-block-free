# Frontend — All Features (`render.php` + `view.js`)

Sources: `src/render.php` (copied to `build/render.php`), `src/view.js`, `src/style.scss`, `src/Layers/runtime.js`, `src/Layers/style.scss`.
Assets come from `block.json`: `style` → `build/view.css` (site **and** editor), `viewScript` → `build/view.js` (site only, loaded only on
pages that contain the block). Both are served with `?ver=<WP version>` because `block.json` has no `version`.

## 1. Server output (`render.php`)

### 1.1 Preparation, in order
1. `$id = wp_unique_id('vbbVideoBG-')` → `vbbVideoBG-1`, `-2` … in render order on the request (not stable across pages/requests).
2. `extract($attributes)`.
3. `VBB\Layers::enqueueFonts($block)` (Google Fonts used by layer typography inside this section).
4. Legacy string fallbacks for `video`, `poster` (wrap into `{id:null,url,alt:'',title:''}`) — see [BACKWARD-COMPATIBILITY.md](BACKWARD-COMPATIBILITY.md).
5. If `videoSources.desktop.mp4.url` is empty and `video.url` is set → `videoSources.desktop.mp4 = video`. Same for `posterSources.desktop` ← `poster`.
6. `bgOverlay` not an array → string → `['color' => $string]`, else `['color' => '#000000b3']`.
7. Tablet/mobile min-heights: `minHeightTablet ?: minHeight`, `minHeightMobile ?: minHeight`. Paddings: `vbb_resolve_space(paddingTablet, padding)`,
   `vbb_resolve_space(paddingMobile, padding)` — **mobile falls back to desktop, not tablet** (see [RESPONSIVE-BEHAVIOR.md](RESPONSIVE-BEHAVIOR.md)).
8. Poster options: `blur ? blurAmount(12) : 0`, `show === false` → `display:none`, `dominantColor` (`#000000`), `dominantAuto`.
9. Defaults for missing values: opacity 1, blend `normal`, pattern `none`, pattern opacity 0.2, fit `cover`, focus 50/50, start/end 0, rate 1, muted true, volume 1.
10. Sanitizing (`VBB\GetCSS`): `sanitizeLength` for min-heights (fallback `700px`, then desktop), `sanitizeKeyword` for fit/blend/vertical/text align,
    `sanitizeColor` for poster colour, `sanitizeUrl` for poster URLs used in CSS. Invalid values fall back silently (verified with hostile input).
11. Fit-content margins from `textAlign`: left → `0 auto`, right → `auto 0`, other → `auto auto`.

### 1.2 Markup (exact order)

```html
<div class="wp-block-vbb-video-bg align{full|wide} [vbbOverlayNoise] [className]" id="vbbVideoBG-N"
     data-poster-desktop data-poster-tablet data-poster-mobile data-poster-color data-poster-auto="0|1"
     data-video-fit data-focus-x data-focus-y data-start-time data-end-time data-playback-rate
     data-muted="0|1" data-volume data-audio-on-click="0|1" data-embed-type="self|youtube|vimeo" data-yt-no-cookie="0|1"
     data-youtube-url-desktop data-youtube-url-tablet data-youtube-url-mobile
     data-vimeo-url-desktop data-vimeo-url-tablet data-vimeo-url-mobile>
  <style>#vbbVideoBG-N{…}</style>                         <!-- printed through esc_html() -->
  <div class="vbbPosterLayer"></div>
  <!-- self: -->
  <video autoplay [muted] loop playsinline class="vbbVideoPlayer" poster="{desktop poster}" data-audio-on-click data-volume>
    <source type="video/webm" src="{first non-empty of d/t/m}" data-src-desktop data-src-tablet data-src-mobile/>  <!-- only if any webm -->
    <source type="video/ogg"  …/>                                                                                   <!-- only if any ogg -->
    <source type="video/mp4"  …/>                                                                                   <!-- only if any mp4 -->
    Your browser does not support HTML5 video.
  </video>
  <!-- youtube / vimeo (only if an id can be extracted from the DESKTOP url): -->
  <iframe class="vbbVideoEmbed" title="YouTube background video|Vimeo background video" src="…" frameborder="0"
          allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
  <div class="vbbVideoOverlay" style="--vbb-overlay-opacity:…; --vbb-overlay-blend:…; --vbb-overlay-pattern:…; --vbb-overlay-pattern-opacity:…; --vbb-overlay-vignette:…; --vbb-overlay-float:…; --vbb-overlay-pulse:…;"></div>
  <div class="vbbVideoContent">{ wp_kses_post( Layers::prepareContent( $content ) ) }</div>
</div>
```

Notes:
- `muted` attribute is printed when `audioOnClick` **or** `muted` is true.
- WebM is listed **before** OGG and MP4, so browsers that play WebM pick it (verified `currentSrc` ended in `.webm`).
- A YouTube/Vimeo block whose **desktop** URL is empty or unparseable prints **no iframe at all**, even if tablet/mobile URLs exist.
- The `<video>` element has no `preload` attribute and no `aria-hidden`; the iframe has a `title`.
- Exact HTML of the default block is frozen in [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md).

### 1.3 Inline `<style>` (scoped to `#vbbVideoBG-N`)

| Selector | Declarations |
|----------|--------------|
| `#id` | `min-height`, `--vbb-video-fit`, `--vbb-overlay-opacity`, `--vbb-overlay-blend`, `--vbb-overlay-pattern` (dots/grid/diagonal gradients or `none`), `--vbb-overlay-pattern-opacity`, `--vbb-overlay-noise` (0/1), `--vbb-overlay-vignette` (0/1), `--vbb-overlay-float`, `--vbb-overlay-pulse` |
| `#id .vbbPosterLayer` | `display`, `background-image: url(desktop)`, `background-color: var(--vbb-poster-color, <posterColor>)`, `background-position: X% Y%`, `filter: blur(Npx)` |
| `#id .vbbVideoPlayer` | `object-fit`, `object-position: X% Y%` |
| `#id .vbbVideoContent` | `justify-content` (verticalAlign), `text-align`, `--vbb-fit-ml`, `--vbb-fit-mr`, `min-height`, `padding` (`getSpaceCSS`) |
| `#id .vbbVideoOverlay` | `getBackgroundCSS(bgOverlay)` → `background: <color|gradient|url…>` |
| `@media (max-width:1024px)` | `#id`/`.vbbVideoContent` tablet min-height, content tablet padding, poster `url(tablet ?: desktop)` |
| `@media (max-width:767px)` | mobile min-height, mobile padding, poster `url(mobile ?: tablet ?: desktop)` |

The descendant selectors (`#id .vbbVideoContent`, `#id .vbbVideoOverlay` …) also match **nested** sections — this is why issue #1 in
[KNOWN-ISSUES.md](KNOWN-ISSUES.md) happens once kses strips the inner `<style>`.

### 1.4 Embed URLs

| Type | Built by | URL |
|------|----------|-----|
| YouTube | `vbb_build_youtube_embed` / `getYouTubeEmbed` | `https://www.youtube-nocookie.com/embed/{id}` (or `www.youtube.com` when `ytNoCookie` false) + `?autoplay=1&mute=1&loop=1&controls=0&playsinline=1&modestbranding=1&rel=0&playlist={id}` |
| Vimeo | `vbb_build_vimeo_embed` / `getVimeoEmbed` | `https://player.vimeo.com/video/{id}?autoplay=1&muted=1&loop=1&background=1&dnt=1` |

ID extraction: YouTube `youtu.be/{id}`, `?v={id}`, `/embed/{id}` (no `/shorts/`, no `/live/`); Vimeo = last all-digits path segment
(unlisted-hash URLs `vimeo.com/123/abcdef` work because the id is the last numeric segment; the hash is dropped).

## 2. Browser runtime (`view.js`)

Imports `animate.css`, `style.scss`, `Layers/style.scss`, `Layers/runtime.js` (CSS is extracted into `view.css`).

| Step | Trigger | What happens |
|------|---------|--------------|
| `initVideoBackgrounds` | `window load` | one IntersectionObserver (`threshold 0.2`) over all `.wp-block-vbb-video-bg` |
| enters view | observer | `applyResponsiveSources(block)`, then for `<video>` (unless reduced motion): set `muted`/`defaultMuted` (`audioOnClick || muted`), attributes `autoplay playsinline webkit-playsinline loop`, `play()` (rejection swallowed) |
| leaves view | observer | `video.pause()` (iframes keep playing) |
| resize | `window resize`, debounced 200 ms | `applyResponsiveSources` for blocks currently in the viewport |

`getDevice()`: `innerWidth <= 767` mobile, `<= 1024` tablet, else desktop.

`applyResponsiveSources(block)`:
1. `prefers-reduced-motion: reduce` → add class `vbbReducedMotion` (CSS hides `.vbbVideoPlayer`/`.vbbVideoEmbed`) and **stop** — poster stays, video never loads its device source (verified).
2. Poster URL = `data-poster-{device}` → `data-poster-desktop` (mobile skips tablet here, unlike the CSS). Sets `.vbbPosterLayer` inline `background-image`.
3. `applyDominantColor`: if `data-poster-auto="1"` and a poster exists, draws the poster to a 16×16 canvas (`crossOrigin = anonymous`) and sets
   `--vbb-poster-color: rgb(avg)`; otherwise sets `--vbb-poster-color` to `data-poster-color`.
4. `<video>`: playback rate (>0, else 1; re-applied on `loadedmetadata`/`canplay`), muted, volume clamp 0–1. For each `source[data-src-desktop]`:
   `src = data-src-{device} || data-src-desktop` (mobile skips tablet). `video.load()` on first run or when the device changed.
   `poster` attribute updated. Start time → `currentTime = start` on `loadedmetadata` (bound once). Segment loop: on `timeupdate`, if `end`
   and `currentTime >= end` → back to `start` and `play()` (verified: 1.04 s after jump). `audioOnClick` → one click on the section unmutes, sets volume, plays (verified unmute, volume 0.5).
5. `<iframe>`: `src = embed(data-{type}-url-{device} || desktop)` — **assigned on every call**, i.e. every time the section re-enters the
   viewport or the window is resized while visible → the embed reloads.

## 3. Layer runtime
See [LAYER-SYSTEM.md#frontend-runtime](LAYER-SYSTEM.md#frontend-runtime). Runs on `DOMContentLoaded`, separately from the video code.

## 4. Shortcode `[vbb id="N"]`
`VBB_Admin_Menu::onAddShortcode`: loads the `vbb` post (published), renders its content through `the_content` inside a swapped global
post, so the same `render.php` output appears. Verified working inside a page; an invalid id renders nothing (empty string).

## 5. Verified frontend results (published page 21, defaults, Twenty Twenty-Five)

| Viewport | Section height | Notes |
|----------|----------------|-------|
| 1440×900 | 700 px | heading 40px white, paragraph 20px, gradient button; video playing muted |
| 900×1100 (tablet) | 700 px | same |
| 390×844 (mobile) | 811 px | content taller than 700 px, the section grows (min-height) |

No console errors at any size. Screenshots `front-desktop/tablet/mobile.png`. Full Pro-attribute page (`proSelfFull`): device-specific
red/green/blue sources switched at each width, per-device posters, blur 6px, fit contain, focus 20%/80%, rate 2, gradient overlay with
opacity 0.6 + multiply, noise (replaces the dots pattern), float/pulse animation, vignette, min-heights 600/500/300, paddings 50/60 · 30/20 · 10/5.

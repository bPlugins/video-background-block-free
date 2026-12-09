# Attributes and Defaults

Source of truth: `src/block.json` (= `build/block.json`). Schema identical from **2.0.2 through 3.0.1** (verified against git history and the
2.0.5 / 3.0.0 release zips). Defaults are not serialized, so **a default change re-styles every block that never set the attribute**.

Legend for "Free UI": ✅ editable in the Free sidebar/toolbar · ❌ no Free control (set by Pro, templates, older versions or code) ·
"R" = `render.php`, "S" = `Style.js` (editor CSS), "E" = `Edit.js`, "V" = `view.js` (frontend runtime via `data-*`).

## Source attributes

| Attribute | Type | Default | Free UI | Read by | Effect |
|-----------|------|---------|---------|---------|--------|
| `sourceType` | string | `"self"` | ❌ | R E V | `self` → `<video>`; `youtube` / `vimeo` → `<iframe>`. Any other value renders no media |
| `videoSources` | object | `{desktop,tablet,mobile} × {mp4,webm,ogg}` each `{id:null,url:"",alt:"",title:""}` | ✅ desktop mp4/webm/ogg only | R E V | `<source>` per format; device URLs in `data-src-*` |
| `video` | object | `{id:null,url:"",alt:"",title:""}` | ✅ (mirror of desktop mp4) | R E | legacy; fallback for desktop mp4 |
| `youtubeUrl` / `youtubeUrlTablet` / `youtubeUrlMobile` | string | `""` | ✅ only if `sourceType` is already `youtube` | R E V | watch/youtu.be/embed URLs accepted |
| `ytNoCookie` | boolean | `true` | ✅ only if youtube | R E V | `youtube-nocookie.com` vs `youtube.com` |
| `vimeoUrl` / `vimeoUrlTablet` / `vimeoUrlMobile` | string | `""` | ✅ only if vimeo | R E V | last numeric path segment = id |

## Poster

| Attribute | Type | Default | Free UI | Read by | Effect |
|-----------|------|---------|---------|---------|--------|
| `posterSources` | object | `{desktop,tablet,mobile}` each `{id:null,url:"",alt:"",title:""}` | ✅ desktop only | R S E V | poster layer background per breakpoint; `<video poster>` |
| `poster` | object | `{id:null,url:"",alt:"",title:""}` | ✅ (mirror of desktop) | R S E | legacy; fallback for desktop poster |
| `posterOptions` | object | `{show:true, blur:false, blurAmount:12, dominantColor:"#000000", dominantAuto:true}` | ❌ | R S V | `show:false` → poster layer `display:none`; `blur` → `filter: blur(Npx)`; `dominantColor` → poster background colour; `dominantAuto` → colour computed from the poster image by `view.js` |

## Layout

| Attribute | Type | Default | Free UI | Read by | Effect |
|-----------|------|---------|---------|---------|--------|
| `align` | string | `"full"` | ✅ core "Align block" (wide/full; none possible) | WP | `alignfull` / `alignwide` class |
| `verticalAlign` | string | `"center"` | ✅ toolbar (`flex-start`, `center`, `flex-end`) | R S | `.vbbVideoContent { justify-content }` |
| `textAlign` | string | `"center"` | ✅ toolbar (`left`, `center`, `right`) | R S | `text-align`; also sets `--vbb-fit-ml/mr` for layer "Fit to Content" (left → `0 auto`, right → `auto 0`, else `auto auto`) |
| `minHeight` | string | `"700px"` | ❌ | R S | wrapper and content `min-height` (any CSS length; sanitized, fallback `700px`) |
| `minHeightTablet` | string | `""` | ❌ | R S | `≤1024px`; empty → `minHeight` |
| `minHeightMobile` | string | `""` | ❌ | R S | `≤767px`; empty → `minHeight` (**not** tablet) |
| `padding` | object | `{vertical:"20px", horizontal:"30px"}` | ❌ | R S | content padding; supports `side:4` with `top/right/bottom/left` |
| `paddingTablet` | object | `{vertical:"", horizontal:""}` | ❌ | R S | empty → `padding` |
| `paddingMobile` | object | `{vertical:"", horizontal:""}` | ❌ | R S | empty → `padding` (**not** tablet) |

## Overlay

| Attribute | Type | Default | Free UI | Read by | Effect |
|-----------|------|---------|---------|---------|--------|
| `bgOverlay` | object | `{color:"#000000b3"}` | ❌ | R S E | bpl-tools Background shape: `{type:'solid'|'gradient'|'image', color, gradient, image:{url}, position, size, repeat, attachment, overlayColor}` → `.vbbVideoOverlay` background |
| `overlayOpacity` | number | `1` | ❌ | R S E | `--vbb-overlay-opacity` → overlay `opacity` |
| `overlayBlendMode` | string | `"normal"` | ❌ | R S E | `--vbb-overlay-blend` → `mix-blend-mode` |
| `overlayPattern` | string | `"none"` | ❌ | R S E | `dots` / `grid` / `diagonal` → `--vbb-overlay-pattern` (overlay `::before`, 24px tiles) |
| `overlayPatternOpacity` | number | `0.2` | ❌ | R S E | `::before` opacity |
| `overlayAnimate` | boolean | `false` | ❌ | R S E | `::before` `vbbOverlayFloat 16s linear infinite`, `::after` `vbbOverlayPulse 12s ease-in-out infinite` |
| `overlayNoise` | boolean | `false` | ❌ | R S E | wrapper class `vbbOverlayNoise` → `::before` becomes a 1px line noise with `mix-blend-mode: overlay` (**replaces** any pattern) |
| `overlayVignette` | boolean | `false` | ❌ | R S E | `::after` radial vignette opacity 1 |

## Video presentation and playback

| Attribute | Type | Default | Free UI | Read by | Effect |
|-----------|------|---------|---------|---------|--------|
| `videoFit` | string | `"cover"` | ❌ | R S | `object-fit` of `<video>` (`cover`/`contain`/`fill`); iframes are always centred 100% |
| `focusPoint` | object | `{x:50, y:50}` | ❌ | R S | `object-position` of the video and `background-position` of the poster (percent) |
| `startTime` | number | `0` | ❌ | R E V | seconds; jump on `loadedmetadata` |
| `endTime` | number | `0` | ❌ | R E V | seconds; `0` = no segment loop |
| `playbackRate` | number | `1` | ❌ | R E V | `video.playbackRate` (invalid/≤0 → 1) |
| `muted` | boolean | `true` | ❌ | R E V | `muted` attribute / property |
| `volume` | number | `1` | ❌ | R E V | clamped 0–1 |
| `audioOnClick` | boolean | `false` | ❌ | R E V | forces muted until the first click on the section, then unmutes at `volume` |

## Added by WordPress supports (not in block.json)

`lock`, `metadata`, `className`, `style` (verified in `getBlockType().attributes`). `className` goes to the wrapper through
`get_block_wrapper_attributes()`.

## The `vbbLayer` attribute (on other blocks)

Added to every block type except `vbb/video-bg`, `core/shortcode`, `core/html`, `core/freeform`, `core/missing`:

- JS: `{type:'object', default:{}}` (`layerAttributes.js`), PHP: `{type:'object', default:[]}` (`Layers::addAttribute`; PHP `[]` serializes as
  JSON `[]`, verified `vbbLayer: []` on new blocks — treated as empty).
- Shape: `{entry, loop, words, count, hover, click, visibility, typo, position, fitContent}` — full reference in
  [LAYER-SYSTEM.md](LAYER-SYSTEM.md#vbblayer-shape).

## Schema history

| Version | Attributes |
|---------|-----------|
| 1.0.0 | `align("full")`, `cId("")`, `video{}`, `verticalAlign("center")`, `textAlign("center")`, `bgOverlay({})`, `minHeight("700px")`, `padding({vertical:"20px",horizontal:"30px"})` |
| 1.0.2 | + `poster{}` |
| 1.0.5 | current 38 attributes **+ `cId`** |
| 2.0.2 → 3.0.1 | current 38 attributes (`cId` removed) |

`cId` in old posts is ignored (unknown attribute) and dropped the next time the post is saved in the editor.

## Editor-only normalisation of old values (`Edit.js` migration)

On first render of each block:

- desktop MP4 empty and `video.url` set → `videoSources.desktop.mp4 = video`;
- desktop poster empty and `poster.url` set → `posterSources.desktop = poster`;
- `bgOverlay` missing or a string → `{color: <string> || '#000000b3'}`.

If anything changes, `setAttributes` runs and the post becomes dirty (verified with a 1.0.x-shaped block).

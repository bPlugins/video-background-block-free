# Layer System (`vbbLayer`) — since 3.0.0

Lets any block inside a Video Background section carry animation, typography, hover/click, layout, position and responsive settings.
Ported from the B Slider plugin. Files: `src/Layers/*`, `includes/Layers.php`.

## Design principles (from the code comments — keep them)

1. **Empty means nothing.** An absent/empty `vbbLayer` adds no class, style or data attribute, so untouched blocks keep byte-identical
   saved HTML.
2. **`buildLayerProps()` is pure.** The same function produces the saved markup (`extraProps`) and the canvas wrapper props, so editor
   and site cannot drift. It reruns during validation on every editor load, so its output for a given `layer` must never change.
3. **Animations run only on the site.** The canvas freezes animations/transitions (`Layers/editor.scss`) so blocks stay editable;
   "Preview animation" lifts the freeze for one run.
4. **Content is never rewritten in the saved text.** Word-by-word spans and counter digits are produced at runtime only.
5. **Twins must stay in sync:** `LAYER_INCAPABLE_BLOCKS` ↔ `Layers::INCAPABLE_BLOCKS`, `fontUrls()` ↔ `Layers::fontUrls()`,
   `cssColor()` ↔ `Layers::hexColors()`.

## Which blocks

| List | Blocks | File |
|------|--------|------|
| Incapable (no `vbbLayer`) | `vbb/video-bg`, `core/shortcode`, `core/html`, `core/freeform`, `core/missing` | `allowedLayerBlocks.js`, `Layers.php` |
| Word-by-word | `core/heading`, `core/paragraph` | |
| Counter | `core/heading`, `core/paragraph` | |
| Typography panel | heading, paragraph, list, list-item, quote, pullquote, verse, preformatted, button, post-title, post-excerpt, post-date, post-author, post-terms | |

Panels appear only when `getBlockParentsByBlockName(clientId, 'vbb/video-bg').length > 0` and only while the block is selected.

## `vbbLayer` shape

```js
{
  entry:   { effect, duration, delay, distance, play: 'once'|'every'|'repeat', repeat, gap },
  loop:    { effect, speed, count },
  words:   { enabled, offset },
  count:   { enabled, duration, delay, prefix, suffix, ring: { enabled, value, size, thickness, color, trackColor } },
  hover:   { effect: ''|'scale'|'lift'|'fade', amount, speed, colorOn, colors: { color, bgType: 'solid'|'gradient', bg, gradient } },
  click:   { action: ''|'url'|'scroll', url, newTab, selector },
  visibility: { hideOn: {desktop,tablet,mobile}, stillOn: {desktop,tablet,mobile} },
  typo:    { fontFamily, fontCategory, fontWeight, fontVariant, fontStyle, fontSize: number|{desktop,tablet,mobile}, textTransform, textDecoration, lineHeight, letterSpace, isUploadFont },
  position:{ absolute, z, desktop:{x,y}, tablet:{x,y}, mobile:{x,y} },
  fitContent: boolean
}
```

`update(section, changes, replace)` in `LayerControls.js` merges into `layer[section]` (or replaces it for typography / `fitContent`).

## Saved markup vocabulary

Produced by `buildLayerProps()` (`src/Layers/layerProps.js`). Class order is: `vbb-layer`, then in code order below.

| Setting | Classes | Inline style (custom properties) | `data-*` |
|---------|---------|----------------------------------|----------|
| any non-empty layer | `vbb-layer` | | |
| `fitContent` | `vbb-fit-content` | | |
| entry effect (valid identifier) | | `--vbb-anim-duration: Ns`, `--vbb-anim-delay: Ns`, `--vbb-anim-distance: Npx` (only if set) | `data-vbb-entry`, `data-vbb-play` (only `every`/`repeat`), `data-vbb-repeat` (>0), `data-vbb-repeat-gap` |
| loop with entry | | `--vbb-loop-duration`, `--vbb-loop-count` | `data-vbb-loop` |
| loop without entry | `animate__animated vbb-loop animate__{effect}` (pure CSS) | `--vbb-loop-duration`, `--vbb-loop-count` | |
| words (needs entry) | `vbb-words` | `--vbb-word-offset` | |
| count | `vbb-count` (+ `vbb-count-ring`) | | `data-vbb-count-duration`, `-delay`, `-prefix`, `-suffix`, `data-vbb-ring-value/size/thickness/color/track` |
| hover effect | `vbb-hover--scale|lift|fade` | `--vbb-hover-amount` | |
| hover colours | `vbb-hover--has-color`, `vbb-hover--has-bg`, `vbb-hover--colour` | `--vbb-hover-color`, `--vbb-hover-bg` or `--vbb-hover-bg-image` (hex via `cssColor`) | |
| hover speed (with effect or colours) | | `--vbb-hover-speed` | |
| click | `vbb-click` | | `data-vbb-click`, `data-vbb-click-url` (`sanitizeHref`), `data-vbb-click-newtab="true"`, `data-vbb-click-selector` |
| position.absolute | `vbb-pos-abs` | `--vbb-pos-x/-y`, `-x-t/-y-t`, `-x-m/-y-m`, `--vbb-pos-z` | |
| hideOn[device] | `vbb-hide-{device}` | | |
| stillOn[device] === false | `vbb-still-{device}` | | |
| typography | `vbb-layer-typo` (only if tablet/mobile size) | `font-family:'X', category`, `font-weight`, `font-style`, `text-transform`, `text-decoration`, `line-height`, `letter-spacing`, `font-size`, `--vbb-font-size-tablet`, `--vbb-font-size-mobile` | |

Value guards: effect names must match `/^[A-Za-z][A-Za-z0-9]{0,40}$/`; font family `/^[A-Za-z][A-Za-z0-9 -]{0,50}$/`; position lengths
`/^-?\d*\.?\d+(px|%|em|rem|vw|vh)?$/` (numbers → px); links allow `http(s):`, `mailto:`, `tel:`, `/`, `#`, `www.` (→ `https://`), everything
else → `#`.

## Deprecation for the first build (`vbbLegacyColors`)

The first 3.0.0 build saved hover colours as `rgba()`. `wp_kses_post()` strips declarations containing `rgba(`, so later builds convert
to hex. To keep old blocks valid:

- `layerAttributes.js` appends one deprecation to **every block type with a static save**: same attributes, same save, `supports.vbbLegacyColors: true`.
- `layerSaveProps.js` sees that flag and calls `buildLayerProps(layer, { legacyColors: true })` (keeps rgba).
- Server side, `Layers::prepareContent()` converts `rgb()/rgba()` inside `--vbb-hover-*` to hex before kses, so old pages render correctly
  without re-saving.

Verified: a block saved with `--vbb-hover-color:rgba(255, 0, 0, 0.5);--vbb-hover-bg:rgba(0, 0, 255, 0.25)` is valid in the editor, not
dirty, and renders `--vbb-hover-color:#ff000080;--vbb-hover-bg:#0000ff40` on the site. **Never remove this deprecation.**

## Editor side

- `layerAttributes.js` (`blocks.registerBlockType`): adds `vbbLayer` (if missing) and the deprecation.
- `layerSaveProps.js`:
  - `blocks.getSaveContent.extraProps`: merges data attrs, appends classes, merges style (layer style last).
  - `editor.BlockListBlock`: same props on the canvas wrapper + `data-vbb-hidden-on="Hidden on Mobile, …"` (editor only); loads saved
    Google fonts; injects a `<style data-vbb-editor-typo="{clientId}">` with `!important` typography into the canvas document
    (re-added when the preview device changes).
- `LayerControls.js` (`editor.BlockEdit`): renders the panels listed in [EDITOR-ALL-OPTIONS.md](EDITOR-ALL-OPTIONS.md#blocks-inside-a-section--layer-panels).
- `AccordionPanel.js`: panels carry `itemPanelBody` so the section's `tabController` ignores them.

## Frontend runtime

`src/Layers/runtime.js`, bundled in `view.js`, starts on `DOMContentLoaded` (independent of the video code).

1. For each `.wp-block-vbb-video-bg`: collect its **own** `[data-vbb-entry]` and `.vbb-count` elements (not those of nested sections).
2. Click layers that are not links/buttons get `role="button"` and `tabindex="0"` (verified).
3. No entries/counters → stop. Reduced motion → counters show their final value; nothing hidden.
4. Otherwise add `vbb-anim-ready` to the section, reset counters to 0, split words (`vbb-words`), add `vbb-anim-pending` (hidden).
5. IntersectionObserver (`threshold 0`, `rootMargin 0 0 -10% 0`): on enter → `playEntry` + `runCount`; on leave → re-arm only `every` layers.
6. `playEntry`: `once` plays once; `every` replays on each entry; `repeat` cycles `data-vbb-repeat` times (0 = forever) with
   `data-vbb-repeat-gap` pause (later runs skip the delay via `vbb-anim-again`); when the entry ends, the loop class starts
   (`animate__animated vbb-loop animate__{loop}`).
7. Counter: finds the first number in the text (keeps `,` grouping and decimals), counts from 0 with ease-out cubic over
   `duration` (default 1.2 s), optional prefix/suffix override, optional SVG ring (default size 48, thickness 3, track `rgba(255,255,255,0.2)`).
8. Click: one delegated `click` + `keydown` (Enter/Space) listener on `document`; `url` → `location.href` or `window.open(..., 'noopener,noreferrer')`;
   `scroll` → `querySelector(selector).scrollIntoView({behavior:'smooth'})` (invalid selectors ignored).

Verified on the site: entry classes applied before reveal, words split into 3 spans, counter ring SVG mounted, repeat ×2 then
`vbbFloat` loop with iteration count 3, hover scale 1.2 + colour + gradient, scroll click moved the page 0 → 787 px, Google fonts
(`Roboto` + `Roboto:wght@700`) enqueued, responsive font sizes 48/32/20 px, absolute position fallbacks (tablet x 30% → mobile inherits).

## Styles

`Layers/style.scss` (site + canvas): timing via animate.css `--animate-duration`; directional effects remapped to `vbbFadeIn*`/`vbbSlideIn*`
keyframes that honour `--vbb-anim-distance`; custom keyframes `vbbFloat`, `vbbRotateIn{TopLeft,TopRight,BottomLeft,BottomRight}`,
`vbbSpinInUp`, `vbbFlipInRight`; hover rules only under `(hover: hover) and (pointer: fine)`; button typography inheritance rules;
responsive hide (site only, via `body:not(.wp-admin):not(.block-editor-iframe__body):not(.editor-styles-wrapper)`) and still rules per band;
reduced-motion overrides.

`Layers/editor.scss`: badges, freezing animation/transition on the canvas, hidden-on labels, making core wrappers `position: static` when
they contain an absolute layer, z-index floor 10 for absolute layers inside groups.

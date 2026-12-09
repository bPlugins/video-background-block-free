# Design and Styling

## Stylesheets

| Source | Built to | Loaded on | Purpose |
|--------|----------|-----------|---------|
| `src/style.scss` | `build/view.css` (via `view.js`) | site + editor (`block.json` `style`) | section structure, layers, overlay effects |
| `node_modules/animate.css` | `build/view.css` | site + editor | all of animate.css 4.1.1 (~70 KB of the 113 KB file) |
| `src/Layers/style.scss` | `build/view.css` | site + editor | layer animations, hover, position, responsive hide/still, typography helpers |
| `src/editor.scss` + `src/Layers/editor.scss` + bpl-tools SCSS | `build/index.css` | editor only (`editorStyle`) | inspector UI, canvas freeze, badges |
| `src/admin/*.scss` | `build/admin-dashboard.css`, `admin-post.css` | admin screens | dashboard, CPT list |
| `src/template-library/*.scss` | `build/template-library.css` | block editor | template modal |
| inline `<style>` | — | per section | per-instance values (see [FRONTEND-ALL-FEATURES.md](FRONTEND-ALL-FEATURES.md#13-inline-style-scoped-to-vbbvideobg-n)) |

`*-rtl.css` files are still generated: the RTL filter in `webpack.config.js` does not match the current `@wordpress/scripts` plugin
shape, so it is a no-op. Nothing enqueues the RTL files.

## Class names (public contract — never rename)

| Class | Element | Since |
|-------|---------|-------|
| `wp-block-vbb-video-bg` | wrapper | 1.0 |
| `vbbVideoPlayer` | `<video>` | 1.0 |
| `vbbVideoOverlay` | overlay | 1.0 |
| `vbbVideoContent` | content wrapper | 1.0 |
| `vbbPosterLayer` | poster | 2.x |
| `vbbVideoEmbed` | YouTube/Vimeo iframe | 2.x |
| `vbbOverlayNoise` | wrapper modifier | 2.x |
| `vbbReducedMotion` | wrapper modifier (runtime) | 2.x |
| `vbb-layer` and all `vbb-*` layer classes | inner blocks | 3.0 |

Themes and users may target these in custom CSS; the section id `vbbVideoBG-N` is **not** stable and must not be relied on.

## Z-index stack (inside the section; verified computed values)

| Layer | z-index | Position |
|-------|---------|----------|
| `.vbbPosterLayer` | 1 | absolute, inset 0, `transform: scale(1.05)` (hides blur edges), `pointer-events:none` |
| `.vbbVideoPlayer` / `.vbbVideoEmbed` | 2 | absolute; iframe centred with translate(-50%,-50%), `pointer-events:none` |
| `.vbbVideoOverlay` | 5 | absolute, `pointer-events:none`; `::before` pattern/noise, `::after` vignette |
| `.vbbVideoContent` and `*` inside | 10 | the content box is `position: static` (its own z-index does nothing); its **direct children are flex items**, and a flex item with a z-index stacks even when static, so they paint above the overlay. Keep `display:flex` (see [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md#stacking-order-do-not-change)) |
| layer `vbb-pos-abs` | `--vbb-pos-z` (default 11) | absolute relative to the section |

The wrapper is `position: relative; overflow: hidden;` and sets `box-sizing: border-box` on all descendants.

## Custom properties

Section level (inline `<style>` / overlay `style`): `--vbb-video-fit`, `--vbb-overlay-opacity`, `--vbb-overlay-blend`, `--vbb-overlay-pattern`,
`--vbb-overlay-pattern-opacity`, `--vbb-overlay-noise`, `--vbb-overlay-vignette`, `--vbb-overlay-float`, `--vbb-overlay-pulse`,
`--vbb-poster-color` (runtime), `--vbb-fit-ml`, `--vbb-fit-mr`.
Layer level: listed in [LAYER-SYSTEM.md#saved-markup-vocabulary](LAYER-SYSTEM.md#saved-markup-vocabulary).

Overlay effects:
- Pattern `::before`: `background-image: var(--vbb-overlay-pattern)`, size 24×24, opacity `--vbb-overlay-pattern-opacity`, animation `--vbb-overlay-float` (`vbbOverlayFloat 16s`).
- Noise: `.vbbOverlayNoise .vbbVideoOverlay::before` replaces the pattern image with fine stripes + `mix-blend-mode: overlay` (pattern and noise cannot be combined — verified).
- Vignette `::after`: radial gradient, opacity `--vbb-overlay-vignette`, animation `--vbb-overlay-pulse` (`vbbOverlayPulse 12s`).
- `--vbb-overlay-noise` is printed but **no CSS reads it** (noise is driven by the class).

## Default look (attributes untouched)

- Section: `min-height: 700px`, content padding `20px 30px`, content centred vertically and horizontally, text `#fff`.
- Overlay: `background: #000000b3` (black 70 %).
- Inner template (inserted by `Edit.js`): `core/heading` 40px white, `core/paragraph` 20px white, `core/button` with a gradient background.
  These are stored in the inner blocks' own attributes, not in section CSS.
- `.vbbVideoContent p { max-width: 100% }` overrides theme content widths for paragraphs.

## Editor-only styling

- `editor.scss`: sidebar controls, `.vbbVideoContent .block-editor-block-list__layout > * { max-width: 100% }`, ClipBoard box.
- `Layers/editor.scss`: "NEW" badges, `animation:none; transition:none` on `.vbb-layer` in the canvas (except `.vbb-previewing`),
  hidden-on look (opacity .45, dashed outline, label from `data-vbb-hidden-on`), `position: static` for core wrappers that hold an
  absolute layer, z-index floor 10.
- The editor `<style>` from `Style.js` produces the same rules as `render.php` for the canvas, keyed on `#block-{clientId}`.
  Differences: invalid overlay colours render **transparent** in the editor but `#000000b3` on the site (verified with hostile input).

## Theme interaction (Twenty Twenty-Five)
- `alignfull` (default) spans the viewport; `alignwide` uses the theme's wide size.
- The theme's block gap applies between inner blocks; the section itself adds no margins.
- Theme button styles are overridden by the template's gradient only because the template sets it on the button block.

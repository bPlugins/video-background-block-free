# Backward Compatibility

The frozen output is described in [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md). This file explains **why** old content still works, what
mechanisms exist, and how to change things without breaking it.

## 1. Mechanisms that keep old content working

| Mechanism | Where | Protects |
|-----------|-------|----------|
| Dynamic block: `save()` = `<InnerBlocks.Content />` since 1.0.0 | `src/index.js` | the section never fails validation; any markup change in `render.php` is applied to all pages without re-saving (**risk and benefit**) |
| Legacy `video` / `poster` fallback | `render.php` (desktop mp4 / poster fallback), `Edit.js` migration | 1.0.x blocks that only have `video{}` / `poster{}` |
| String fallbacks for `video`, `poster`, `bgOverlay` | `render.php`, `Edit.js` | defensive only; WP resets wrongly-typed attributes to defaults, so unreachable for real data (verified) |
| `bgOverlay` not array → `#000000b3` | `render.php` | missing overlay |
| Defaults applied in PHP for every newer attribute (`?? default`) | `render.php` | content saved before an attribute existed |
| `vbbLegacyColors` deprecation on every static block | `src/Layers/layerAttributes.js`, `layerSaveProps.js` | 3.0.0 first-build layers with `rgba()` hover colours stay valid |
| `Layers::prepareContent()` rgb→hex | `includes/Layers.php` | same layers render their hover colours although kses strips `rgba(` |
| `vbbLayer` registered server-side for all blocks | `Layers::addAttribute` | REST/server render accept the attribute (no "invalid attribute" on dynamic core blocks) |
| "Empty means nothing" in `buildLayerProps` | `src/Layers/layerProps.js` | core blocks inside sections that never used layers keep byte-identical markup |
| No server-side Pro gating | `render.php`, `view.js` | Pro → Free downgrade, imported templates |
| Activation deactivates `video-background-block` and `-pro` | `index.php` | no double registration of `vbb/video-bg` |

## 2. Version matrix (verified with real saved content)

| Content from | Editor | Frontend | Notes |
|--------------|--------|----------|-------|
| 1.0.0 / 1.0.2 (`cId`, `video{}`, `poster{}`, custom overlay `#ff000080`, 400px, `flex-end`/`right`) | valid, **dirty** on open (migration) | ✅ identical to what 2.x/3.x print | 1.0.0's purple overlay default (`#4527a49e`) was already replaced by black in 1.0.5; untouched overlays have been black since then |
| 1.0.5 – 2.0.5 (same 38-attr schema) | valid, clean | ✅ | |
| 3.0.0 layers (rgba hover colours) | valid via deprecation, clean | ✅ colours converted to hex | |
| 3.0.0 / 3.0.1 (hex) | valid | ✅ | |
| Pro content (all options) | valid; Free sidebar cannot edit Pro values | ✅ fully | |
| Templates imported from the library | valid | ✅ | media may be hot-linked from bblockswp.com |
| Shortcode `[vbb id]` in other builders | n/a | ✅ | |

## 3. What breaks old users (do not do)

1. Renaming any class in the baseline (`wp-block-vbb-video-bg`, `vbbVideoPlayer`, `vbbVideoOverlay`, `vbbVideoContent`, `vbbPosterLayer`,
   `vbbVideoEmbed`, `vbbOverlayNoise`, `vbbReducedMotion`, every `vbb-*` layer class) — custom CSS and saved layer markup depend on them.
2. Changing any **default** in `block.json` — defaults are not serialized, so every untouched block changes. Includes `minHeight 700px`,
   padding `20px/30px`, overlay `#000000b3`, `align full`, `center/center`, `ytNoCookie true`, `muted true`, `posterOptions.dominantAuto true`.
3. Changing attribute **types** (e.g. making `video` a string) — WordPress drops values with the wrong type.
4. Changing the output of `buildLayerProps()` for an existing `vbbLayer` value (class order, style order, value format, `px` units, hex
   colours) — every core block inside a section becomes **invalid** ("This block contains unexpected or invalid content").
5. Removing the `vbbLegacyColors` deprecation or `prepareContent()`.
6. Removing `vbbLayer` registration (JS filter or PHP filter) — also happens when the plugin is **deactivated**: core blocks with layer
   classes/data in their saved HTML then show as invalid (source analysis; not reproduced in the test pass).
7. Changing breakpoints (1024 / 767) or fallback order — see [RESPONSIVE-BEHAVIOR.md](RESPONSIVE-BEHAVIOR.md).
8. Changing `.vbbVideoContent` away from `display:flex` or wrapping inner blocks — content would fall under the overlay
   ([OLD-USER-BASELINE.md](OLD-USER-BASELINE.md#stacking-order-do-not-change)).
9. Gating rendering by Pro status.
10. Turning on `wp_kses_post` fixes that **change** what old pages show without a migration plan (for example, allowing nested `<style>`
    would suddenly change how nested sections look — see KNOWN-ISSUES #1). Any fix that alters existing output must be opt-in.

## 4. How to change things safely

- **New attribute:** add with a default that reproduces today's output exactly; read it in PHP with `?? <same default>`; never repurpose an old one.
- **New CSS:** scope it under a new class/attribute that only new content gets; do not restyle existing selectors.
- **Changing saved markup of a static block:** add a `deprecated` entry with the old `save` + attributes *before* changing `save`.
- **Changing `buildLayerProps`:** only add output for **new** keys of `vbbLayer`; unchanged keys must produce identical strings. Add a
  deprecation if anything for an existing key must change.
- **`render.php` change:** diff the HTML of page 21 and the compat fixtures before/after (see [TESTING-REPORT.md](TESTING-REPORT.md#re-running-the-tests)).
- **Removing a feature from Free UI:** keep rendering it.
- Keep twin code in sync: `GetCSS.php` ↔ `Style.js` sanitizers; `Layers.php` ↔ `layerProps.js`/`allowedLayerBlocks.js`/`utils.js`;
  `render.php` embed builders ↔ `view.js`/`Edit.js`.

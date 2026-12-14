# Development Rules

These rules exist to protect existing users. When a rule conflicts with a feature request, the rule wins unless the owner decides otherwise.

## Non-negotiable

1. **Never change what an existing page shows or does** — markup, classes, CSS, defaults, animations, layout, editor validity — unless the
   change is explicitly approved as a visible change. Reference: [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md).
2. **Never change a `block.json` default or attribute type.** Add new attributes instead.
3. **Never change `buildLayerProps()` output for existing `vbbLayer` values.** Never remove the `vbbLegacyColors` deprecation or
   `Layers::prepareContent()`.
4. **Never gate rendering by plan.** Free must render everything Pro saves.
5. **Never rename stored or public names**: CSS classes and `data-*` attributes in saved HTML (`vbb*`, `animate__*`), custom properties,
   the block name `vbb/video-bg`, the CPT `vbb`, the shortcode `[vbb]`, options (`vbbFavoritesTemplates`, `vbbDeleteDataOnUninstall`,
   `vbbOptions` with its `template_consent` key, `video_background_block_google_fonts`) and the meta `_vbb_templates_image_hash`.
   Code-only names use the full prefix since STD-8 (see CURRENT-STATE §3.1): `VIDEO_BACKGROUND_BLOCK_*` constants, the
   `VideoBackgroundBlock\` namespace, `video_background_block_*` AJAX/nonce/filter names, `video-background-block-*` handles.
   Rename an AJAX action only in PHP and JS together, and keep a renamed filter working with `apply_filters_deprecated()`.
   Never reuse Pro's `VBB_*` / `VBB\` names in Free. `render.php` runs once per section: helpers live in `includes/Render.php`.
   New global CSS must be scoped to the plugin (`build-tools/scope-global-css-plugin.js` does this for animate.css and bpl-tools).
6. **Never edit `build/` by hand.** Edit `src/`, run `npm run build` (needs `../bpl-tools`), commit both.
7. **Keep breakpoints 1024 / 767** and the existing per-device fallbacks.

## Where to make a change

| Change | Files (keep twins in sync) |
|--------|---------------------------|
| Section frontend markup/CSS | `src/render.php` **and** `src/Components/Common/Style.js` (editor canvas) **and** `src/style.scss` |
| Sanitizing a CSS value | `includes/GetCSS.php` **and** sanitizers at the top of `Style.js` |
| Embed URL rules | `render.php` helpers **and** `view.js` **and** `Edit.js` |
| Responsive source logic | `view.js` (+ `render.php` initial `src`) |
| Section controls | `src/Components/Backend/Settings/Settings.js` (+ `bpl-tools` components) |
| Layer option | `src/Layers/options.js`, a panel in `src/Layers/Panels/`, `layerProps.js`, `runtime.js`, `Layers/style.scss`; PHP `Layers.php` if fonts/colours |
| Incapable blocks | `LAYER_INCAPABLE_BLOCKS` (`allowedLayerBlocks.js`) **and** `Layers::INCAPABLE_BLOCKS` |
| Google font URL | `fontUrls()` in `src/Layers/utils.js` **and** `Layers::fontUrls()` |
| Hover colour format | `cssColor()` **and** `Layers::hexColors()` |
| Admin dashboard | `src/admin/**`, data in `src/admin/utils/data.js`, PHP in `includes/adminMenu.php` |
| Template library | `src/template-library/**`, `includes/Templates/*.php` |

## Checklist before merging any change

- [ ] Does the change alter output for **existing** attribute values? If yes → stop, make it opt-in or add a deprecation/migration.
- [ ] New attribute has a default that reproduces today's output; PHP reads it with `?? <same default>`.
- [ ] Static-save output changed? → `deprecated` entry added first, tested with old markup.
- [ ] Twins updated (PHP ↔ JS).
- [ ] Every new printed value is sanitized (`GetCSS::*`) and escaped (`esc_attr`, `esc_url`, `esc_html`); new AJAX actions check nonce and capability.
- [ ] `npm run build` done; `build/` committed; `build/render.php` equals `src/render.php`.
- [ ] Ran the test scripts ([TESTING-REPORT.md](TESTING-REPORT.md#re-running-the-tests)) before and after: page 21 and every compat fixture render
      the same at 1440/900/390 px, no new console errors, all blocks valid and not dirty (except the known `legacy1x` migration).
- [ ] Checked the editor: section panels, toolbar, layer panels, preview animation, reload validity.
- [ ] Checked the admin dashboard, CPT + shortcode, template library import.
- [ ] Changelog in `readme.txt` (and `src/admin/utils/data.js`) updated; version bumped in `index.php` header, `VIDEO_BACKGROUND_BLOCK_VERSION`, `Stable tag`.

## Practical notes

- `render.php` is included per block render; helper functions are declared inside it with `function_exists` guards — keep that pattern
  (it runs once per section on a page, and another copy of `render.php`, e.g. an older/Pro build, may already have declared them).
- `extract($attributes)` is used: a new attribute name becomes a local variable in `render.php`; avoid names that clash with existing locals
  (`$id`, `$styles`, `$content`, `$block`).
- Inner content passes through `wp_kses_post`; new markup that must survive inside a section must be kses-safe (no `<style>`, `<iframe>`,
  `<form>`; inline `style` declarations using functions other than the few WordPress allows, e.g. `rgba(`, are dropped by
  `safecss_filter_attr` — the reason layer colours are saved as hex).
- The editor canvas is an iframe (block themes, WP 7.x); styles for the canvas must be in `index.css`/`view.css` or injected into the iframe
  document (see `layerSaveProps.js` typography injection).
- Layer animations must stay frozen in the editor (`Layers/editor.scss`); use the preview mechanism instead.
- Don't add `wp_ajax_nopriv_` handlers or REST routes without a review.
- Known problems and their compat notes: [KNOWN-ISSUES.md](KNOWN-ISSUES.md). Fixing one of them is a behaviour change for someone; check its **Compat** note first.

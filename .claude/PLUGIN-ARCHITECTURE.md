# Plugin Architecture

## 1. Module map

```
                         ┌──────────────────────────── index.php ────────────────────────────┐
                         │ activation hook (deactivate other copies)                           │
                         │ bvbb_fs() → vendor/freemius-lite (opt-in, telemetry)                │
                         │ require includes/*                                                  │
                         │ VBBPlugin: init→register_block_type(build/)                        │
                         │            enqueue_block_editor_assets→template library             │
                         │            plugin_action_links, default_title, default_content      │
                         └───────┬───────────────┬───────────────┬───────────────┬────────────┘
                                 │               │               │               │
        includes/GetCSS.php  includes/Layers.php  includes/Templates/   includes/adminMenu.php   includes/admin/Deal.php
        CSS sanitizers +     vbbLayer attr on all  AJAX: categories,     menu, dashboard root,     sale submenu (until
        bg/space CSS         blocks; rgba→hex;     list, import (image   CPT `vbb`, [vbb]          2026-12-07)
        (used by render.php) Google font enqueue   sideload), counts,    shortcode, license +      includes/class-vbb-
                                                   favourites            uninstall-flag AJAX       promo-banner.php

  build/block.json ─► editorScript build/index.js      (src/index.js)
                      editorStyle  build/index.css
                      style        build/view.css      (src/view.js imports style.scss, Layers/style.scss, animate.css)
                      viewScript   build/view.js       (src/view.js + src/Layers/runtime.js)
                      render       build/render.php    (src/render.php, copied by --webpack-copy-php)
  enqueued by PHP:    build/template-library.js/.css   (editor only, cap edit_posts)
                      build/admin-dashboard.js/.css    (dashboard + deal pages)
                      build/admin-post.js/.css         (vbb CPT list/edit screens)
```

## 2. PHP execution flow (every request)

1. WordPress loads `index.php`.
2. `register_activation_hook` (only on activation): deactivates `video-background-block/index.php` and `video-background-block-pro/index.php`.
3. If `bvbb_fs()` already exists (another copy, e.g. Pro, loaded first) → `bvbb_fs()->set_basename(true, __FILE__)` and **stop**
   (nothing else from this copy loads).
4. Define `VBB_VERSION` (`time()` on `localhost`/`plugins.local`, else `'3.0.1'`), `VBB_DIR_URL`, `VBB_DIR_PATH`.
5. `bvbb_fs()` requires `vendor/freemius-lite/start.php` and calls `fs_lite_dynamic_init($config)`; fires `bvbb_fs_loaded`.
6. Requires, in order: `GetCSS.php`, `Layers.php` (→ `Layers::init()` adds `register_block_type_args` filter), `Templates/Templates.php`
   (→ `Image.php`; instantiates `Templates`, registers 5 AJAX actions), `adminMenu.php` (instantiates `VBB_Admin_Menu`),
   `class-vbb-promo-banner.php` (instantiates `vbb_PromoBanner`), `admin/Deal.php` (instantiates `Deal`).
7. `new VBBPlugin` registers its hooks.
8. `init`: `register_block_type( __DIR__ . '/build' )` (reads `build/block.json`); `VBB_Admin_Menu::onInit` registers CPT `vbb`.
   While each block type registers, `Layers::addAttribute` adds `vbbLayer` to its attributes (all types except the incapable list).

## 3. Editor flow

1. `enqueue_block_editor_assets` → WordPress enqueues `build/index.js` + `index.css` (block.json) and `VBBPlugin::enqueueTemplateLibrary`
   enqueues `build/template-library.js/.css` plus inline `const vbbtemplatenonce = "…"`.
2. `src/index.js` runs: imports `editor.scss`, `block.json`, `Edit`, icon, and `./Layers` (side effects), then `registerBlockType(metadata,
   { icon, edit: Edit, save: () => <InnerBlocks.Content /> })`.
3. `./Layers/index.js` registers three hooks:
   - `blocks.registerBlockType` `vbb/layer-attributes` — adds `vbbLayer` + a `vbbLegacyColors` deprecation to every capable block type;
   - `blocks.getSaveContent.extraProps` `vbb/layer-save-props` — writes layer classes/data/style into saved HTML;
   - `editor.BlockListBlock` `vbb/layer-editor-props` — same props on the canvas wrapper + editor-only typography CSS;
   - `editor.BlockEdit` `vbb/layer-controls` — sidebar panels for blocks inside a section.
4. Inserting the block: `Edit` (wrapped by `withSelect` for `deviceType`, post type and post id) renders `Settings` (Inspector +
   BlockControls), `ClipBoard` (only on post type `vbb`), the wrapper with `Style` (`<style>` scoped to `#block-{clientId}`), poster
   layer, `<video>`/`<iframe>`, overlay and `InnerBlocks` with the default template.
5. On mount `Edit` migrates legacy `video`/`poster`/`bgOverlay` into the new attributes (marks the post dirty if it changes anything).
6. `template-library/index.js` waits for `domReady`, then inserts a button into the editor header toolbar (re-placed via
   `MutationObserver` + `wp.data.subscribe`). Clicking it mounts the shared `bpl-tools/TemplateLibrary` modal, which talks to the `vbb_*`
   AJAX actions.
7. Saving stores the block comment + inner blocks only.

## 4. Frontend flow

1. `the_content` → `do_blocks` → for each `vbb/video-bg`, WordPress renders inner blocks first (so a nested section gets a lower
   `wp_unique_id`), then includes `build/render.php` with `$attributes`, `$content`, `$block`.
2. `render.php`:
   - `wp_unique_id('vbbVideoBG-')`, `extract($attributes)`;
   - `VBB\Layers::enqueueFonts($block)` (Google Fonts from inner blocks' `vbbLayer.typo`);
   - legacy fallbacks (`video`/`poster` → desktop sources; string `bgOverlay` → object);
   - per-device fallbacks; sanitizes CSS values through `VBB\GetCSS`;
   - builds the `<style>` string and prints the wrapper (`get_block_wrapper_attributes`) + 22 `data-*` attributes, poster layer,
     `<video>` or `<iframe>`, overlay, and `wp_kses_post( Layers::prepareContent( $content ) )`.
3. Because the block rendered, WordPress enqueues `view.css` (style) and `view.js` (viewScript, `defer`).
4. `view.js` (bundle):
   - `Layers/runtime.js` starts on `DOMContentLoaded`: hides entry layers, observes sections, plays entries/loops/counters, binds the
     delegated click/keydown handler.
   - The video code starts on `window.load`: IntersectionObserver (threshold 0.2) → `applyResponsiveSources()` (device sources, poster,
     dominant colour, playback settings, segment loop, audio-on-click, embed URL) → `play()`; pause when out of view. `resize`
     (debounced 200 ms) re-applies sources to visible sections.

## 5. Shortcode flow

`[vbb id="N"]` (`VBB_Admin_Menu::onAddShortcode`) → loads post N of type `vbb` → status/permission checks (publish; private needs
`read_post`; draft/pending/future need `edit_post`; password form if protected) → `apply_filters('the_content', $post->post_content)`
with the global `$post` swapped → the normal frontend flow above.

## 6. Admin flow

- `admin_menu`: top-level "Video Background" (`video-background-block-dashboard`, `dashicons-format-video`, position 26), submenu
  "Help and Demos" (same slug), CPT "Shortcodes" (via `show_in_menu`), and — only while the sale runs — "Black Friday" (priority 20).
- `admin_enqueue_scripts`: on any hook containing `video-background-block-dashboard` → `admin-dashboard.js/.css` (+ `apbAdmin.nonce`);
  on `edit.php`/`post.php`/`post-new.php` for post type `vbb` → `admin-post.js/.css`.
- The dashboard page prints `<div id="video-background-block-dashboard" data-info="{…}">`; `src/admin/dashboard.js` mounts a
  `HashRouter` app (Welcome, Demos, Pricing, Feature Comparison, Settings, Our Plugins) and the deal page into `#vbbDeal`.
- `admin_notices`/`admin_head`/`admin_footer`: promo banner on plugin screens while the deal is active.

## 7. Data flow between editor and frontend

```
Sidebar control ─► setAttributes ─► block attributes (JSON comment)
                                       │
           ┌───────────────────────────┼───────────────────────────────┐
           ▼                           ▼                               ▼
  Style.js (editor <style>)    render.php (<style> + data-*)    view.js reads data-* at runtime
  mirrors render.php CSS       sanitized by GetCSS.php           (device sources, playback, audio, embed URL)

Layer panel ─► vbbLayer ─► buildLayerProps() ─► saved classes / data-vbb-* / inline vars in inner block HTML
                                             └► same props on the editor canvas (BlockListBlock filter)
                         frontend: Layers/style.scss (CSS) + Layers/runtime.js (JS) + Layers::enqueueFonts (PHP)
```

The CSS-producing code exists **twice** — `src/Components/Common/Style.js` (editor) and `src/render.php` (site). The sanitizers exist
twice too (`Style.js` top ↔ `includes/GetCSS.php`), as do `fontUrls` (`Layers/utils.js` ↔ `Layers::fontUrls`), `cssColor`
(↔ `Layers::hexColors`) and `LAYER_INCAPABLE_BLOCKS` (↔ `Layers::INCAPABLE_BLOCKS`). Keep each pair in sync.

## 8. External services contacted

| Service | When | From |
|---------|------|------|
| `templates.bplugins.com/wp-json/gutenberg-templates/v1` | template library AJAX (filterable via `vbb_template_library_api`) | server (`wp_remote_get`, 8 s timeout) |
| template asset hosts (`bplugins.com`, `bblockswp.com`, …) | template preview/import; images from `*.bplugins.com` / site host are sideloaded | browser / server |
| `fonts.googleapis.com` | a layer uses a Google font | visitor's browser |
| `youtube(-nocookie).com`, `player.vimeo.com` | YouTube/Vimeo sections | visitor's browser |
| `ps.w.org` (icons/banners), `bplugins.com` links | admin dashboard/banner | admin browser |
| Freemius API | opt-in / telemetry (Freemius Lite) | server |

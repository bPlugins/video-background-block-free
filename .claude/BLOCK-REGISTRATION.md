# Block Registration

## Server side

`index.php` → `VBBPlugin::onInit()` on `init`:

```php
register_block_type( __DIR__ . '/build' );   // reads build/block.json
```

`build/block.json` is a copy of `src/block.json` (verified identical). Key metadata:

| Key | Value | Consequence |
|-----|-------|-------------|
| `apiVersion` | `2` | WP 6.9+ logs "Block with API version 2 or lower is deprecated" in the editor (verified). Moving to 3 changes iframe-editor behaviour — test before changing |
| `name` | `vbb/video-bg` | **never rename** (stored in every post) |
| `title` / `description` | "Video Background" / "Use video as background in section." | |
| `category` | `widgets` | |
| `keywords` | video background, background, video | |
| `textdomain` | `video-background` | |
| `attributes` | 38 attributes (see [ATTRIBUTES-AND-DEFAULTS.md](ATTRIBUTES-AND-DEFAULTS.md)) | `vbbLayer` is **not** added to this block (it is in the incapable list) |
| `supports` | `align: ["wide","full"]`, `html: false` | adds core `align` toolbar; WP also adds `lock`, `metadata`, `className`, `style` attributes (verified in editor) |
| `example` | `{attributes:{preview:true}}` | `preview` is not a real attribute; the inserter preview just renders defaults |
| `editorScript` | `file:./index.js` | |
| `editorStyle` | `file:./index.css` | |
| `style` | `file:./view.css` | enqueued on the frontend when the block renders **and** in the editor canvas. Handle `vbb-video-bg-style`; served with `?ver=<WP version>` because block.json has no `version` (verified `ver=7.2`) |
| `render` | `file:./render.php` | dynamic render |
| `viewScript` | `file:./view.js` | handle `vbb-video-bg-view-script`, `defer`, `ver` from `view.asset.php` |
| `version` | *(absent)* | see `style` row |

`Layers::addAttribute` runs on `register_block_type_args` for every block type but returns early for `vbb/video-bg`.

## Client side

`src/index.js`:

```js
registerBlockType(metadata, {
	icon: videoBGIcon,
	edit: Edit,
	save: () => <InnerBlocks.Content />
});
```

- No `deprecated` entries on `vbb/video-bg` itself (verified `deprecated: 0`). The section's own save output has always been
  `<InnerBlocks.Content />` (1.0.0 used the same `save`), so the section block can never fail validation; only inner blocks can.
- The JS `blocks.registerBlockType` filter from the layer system skips `vbb/video-bg` (`canCarryLayer` false).

## Save / render model

```
post_content:  <!-- wp:vbb/video-bg {attrs} --> [inner blocks' static HTML] <!-- /wp:vbb/video-bg -->
render:        render.php($attributes, $content = rendered inner blocks, $block)
```

Consequences:

1. Changes to `render.php` apply retroactively to every saved section — no validation errors, but visual changes are immediate for
   all users. That is both the main compatibility risk and the main tool for fixing things.
2. Inner blocks are static (or their own dynamic renders) and are validated by WordPress in the editor; the layer `extraProps` filter
   participates in their validation.
3. `$content` is passed through `VBB\Layers::prepareContent()` and `wp_kses_post()` before output.

## Shortcode CPT registration

`register_post_type('vbb', …)` on `init` with `template => [['vbb/video-bg']]`, `template_lock => 'all'`, `show_in_rest => true`.
Verified in the editor: template lock `all`, one `vbb/video-bg` block, inner blocks still editable (lock `all` applies to the root list).

## Block in other editors

- Post/page editor: yes (verified).
- `vbb` CPT editor: yes, locked; `ClipBoard` shortcode box appears on the canvas above the block (verified).
- Site editor / widgets: not tested. `Edit` calls `select('core/editor').getDeviceType()` unguarded — if `core/editor` is not
  registered in a context, this would throw (*source*, untested).

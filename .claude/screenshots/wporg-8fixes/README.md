# 8 checklist fails fixed (2026-12-14)

The second WP.org checklist run (main `e94f39f`, tag `3.0.2`) failed 8 rules. All 8 are fixed in this round, on
`plugins.local` (WP 7.2, PHP 8.2, Twenty Twenty-Five) with bpl-tools v3.0.0 (`26a18fe`) and a production build.
No version change, no SVN change.

## What changed

| Rule | Fix | Files |
|---|---|---|
| LIC-3 | `video-background-block.zip` rebuilt from the current code: top-level `video-background-block/` folder, LF line endings, readme names tag 3.0.2. Tag 3.0.2 not moved | `video-background-block.zip` |
| TRL-4 | Dead `isPremium={false}` prop and its comment removed (`grep -c isPremium build/*.js` = 0) | `src/template-library/TemplateLibrary.js`, `src/admin/Components/Layout.js` (comment) |
| TRL-5 | Shortcodes (`vbb` post type): blocks can be added inside the section; the section itself stays locked | `src/Components/Backend/Edit.js` (`templateLock={'vbb' === CPTType ? false : undefined}`) |
| TRL-6 | `lockPro()` → `withoutProContent()`, wording "Pro templates are listed so users can see them; their content comes with the Pro plugin and is not sent to the free plugin." | `includes/Templates/Templates.php`, `TemplateLibrary.js` |
| STD-7 | New webpack step `build-tools/scope-global-css-plugin.js`: `view.css` keeps only the 17 animate.css effects the plugin offers, keyframes renamed `vbb-*`, `.animate__*` scoped `:where(.wp-block-vbb-video-bg)`, no `:root` rule (var() fallbacks); bpl-tools `.gap*`/`.mt*`/`.mb*`/`.ml*`/`.mr*` and the dashicon override scoped to the plugin's panels and popovers; the two core editor overrides scoped to this block; `@keyframes slideUp` → `vbb-slideUp` | `build-tools/scope-global-css-plugin.js`, `webpack.config.js` |
| STD-8 | Code-only names get the full prefix (table in `CURRENT-STATE.md` §3.1). Old filter name kept through `apply_filters_deprecated()`. Stored names unchanged | `index.php`, `includes/*`, `src/render.php`, `TemplateLibrary.js`, `App.js`, `post.js` |
| LIB-4 | `wp_style_add_data( …, 'rtl', 'replace' )` for the dashboard, Shortcodes and Template Library styles; `example.preview` removed from `block.json`; dead code removed from `Image.php`; bpl-tools components imported by file (the barrel's `style.scss` imported explicitly, so the CSS is unchanged); animate.css trimmed (STD-7) | `includes/adminMenu.php`, `index.php`, `src/block.json`, `includes/Templates/Image.php`, `Settings.js`, `PositionPanel.js` |
| RDM-1 | Screenshot captions 1 and 2 and 36 Pro template captions marked "(Pro)"; changelog 2.0.3 "New (Pro):" in readme and dashboard; five Pro demo titles "(Pro)" | `readme.txt`, `src/admin/utils/data.js` |

`view.css` went from 83 KB to 28 KB. `view.js` is byte-identical to before.

## Old-user tests

| Test | Result |
|---|---|
| Regression kit: 19 fixtures + 2 site pages, desktop/tablet/mobile + editor, before vs after ([page-diff.txt](page-diff.txt)) | Same HTML, CSS, videos, iframes, editor validity. Only diff: `animationName` `pulse/bounce/zoomIn → vbb-*` (the rename) |
| Screenshots | 115/126 page shots pixel-identical; the rest are YouTube/Vimeo iframe load timing and the bblockswp.com video frame |
| UI capture: every panel, toolbar, Template Library, dashboard routes, Shortcodes ([ui-diff.txt](ui-diff.txt)) | Only the intended changes: Demos "(Pro)" titles, Shortcodes section unlocked, WordPress nonce. Panel screenshots differ only by text anti-aliasing |
| `index.css` rule by rule ([index-css-diff.txt](index-css-diff.txt)) | Same 297 rules; 42 got a scope, none removed or added |
| Animations on the front end ([custom-checks.json](custom-checks.json)) | Loops run as `vbb-bounce`, `vbb-pulse`, `vbbFloat`; entry effects finish visible |
| Shortcodes editor | Can add paragraph/image/group inside; section not removable; root still locked; old Shortcode post opens valid, not dirty |
| Template Library with the new AJAX names | Categories, 50 templates (Pro content empty, 28 Pro / 22 free), counts, favorites, import of a free template all succeed; old action names return 400 `0`; a bad nonce is refused; modal opens with `vbb-slideUp` |
| Dashboard | Google Fonts toggle and uninstall toggle save and restore; Shortcodes copy button works |
| RTL (WP-CLI with RTL text direction) | The three admin/editor styles load their `-rtl.css` |
| Deprecated filter | `vbb_template_library_api` and `video_background_block_template_library_api` both change the API URL |
| Free + Pro 3.0.0 ([pro-*.json](.)) | Free → Pro, Pro → Free, Pro deactivated, bulk activate both: no fatal, no "already defined" warning, no "unexpected output" notice; front end, dashboard and editor fine |
| Plugin Check ([pcp.txt](pcp.txt)) | 0 errors, 1 warning (the known readme/header name mismatch) |
| `php -l`, eslint | Pass |

The test site was restored: fixtures, auto-drafts and the test option deleted, Free active, Pro copy removed.

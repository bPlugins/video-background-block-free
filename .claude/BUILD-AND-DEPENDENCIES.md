# Build and Dependencies

## Toolchain

| Item | Value |
|------|-------|
| Builder | `@wordpress/scripts` ^31.4 (webpack 5) + `eslint-webpack-plugin` ^5 |
| Runtime deps bundled | `animate.css` ^4.1.1 (frontend + editor), `react-router-dom` ^7.13 (admin dashboard) |
| Shared library | `../bpl-tools` (sibling folder, imported by relative path `../../../../bpl-tools/...`; **not** an npm dependency). Tested at commit `a82a330`. Builds fail without it |
| Release helpers | `gulpfile.mjs` (`clean`, Freemius deploy via `gulp-freemius-deploy`, keys from `.env`). `gulp`, `del`, `gulp-freemius-deploy`, `dotenv` are **not** in `package.json` and not installed in `node_modules` |
| PHP SDK | `vendor/freemius-lite` (committed) |

## `package.json` scripts

| Script | Command | Notes |
|--------|---------|-------|
| `start` | `wp-scripts start --webpack-copy-php` | watch; copies `src/render.php` → `build/render.php` |
| `build` | `wp-scripts build --webpack-copy-php` | production build |
| `lint`, `lint:js`, `lint:css`, `format` | eslint / wp-scripts | |
| `i18n-pot` / `i18n-json` / `i18n-mo` / `i18n` | WP-CLI `wp i18n …` | pot excludes `src`, so it scans `build/` |
| `plugin-zip` | `wp-scripts plugin-zip` | |
| `zip` | `zip -r video-background-block.zip build includes languages public vendor index.php plugin.php readme.txt` | `public/` and `plugin.php` **do not exist** (zip warns and skips them) |
| `bundle` | `gulp clean && lint && build && i18n && zip` | needs gulp installed globally/locally |
| `fs-deploy` | `gulp freemius-deploy` | |

## Webpack (`webpack.config.js`)

Entries = default `src/**/block.json` entries (`index`, `view`) + `admin-dashboard` (`src/admin/dashboard.js`), `admin-post`
(`src/admin/post.js`), `template-library` (`src/template-library/index.js`). `optimization: {}` replaces the default (minification still
on in production mode). The plugin filter meant to drop `[name]-rtl.css` does not match the current RtlCssPlugin shape, so `*-rtl.css`
files are still emitted (unused).

## Outputs in `build/` (committed)

| File | Size | Loaded by |
|------|------|-----------|
| `block.json`, `render.php` | 5.6 KB, 16 KB | `register_block_type( __DIR__ . '/build' )` |
| `index.js` / `index.css` | **2.68 MB** / 123 KB | editor (`editorScript` / `editorStyle`) |
| `view.js` / `view.css` | 32 KB / **113 KB** (all of animate.css) | site (`viewScript` / `style`; `style` also in editor) |
| `bpl-icons-bootstrap.js`, `bpl-icons-fontawesome.js`, `bpl-icons-lucid.js` | 1.3 MB, 1.7 MB, 165 KB | lazy chunks from bpl-tools `IconLibrary` (loaded on demand) |
| `admin-dashboard.js/.css` | 663 KB / 128 KB | dashboard + deal page |
| `admin-post.js/.css` | 3 KB / 1.6 KB | `vbb` CPT screens |
| `template-library.js/.css` | 260 KB / 59 KB | block editor |
| `*.asset.php` | | dependency + version hash for each entry |
| `*.map` | | source maps (untracked in git right now) |

`block.json` has no `version`, so `view.css`/`view.js`/`index.*` are enqueued with `?ver=<WordPress version>` (verified `ver=7.2`);
browsers can keep a stale copy after a plugin update until WordPress itself updates.

## i18n

- Text domain `video-background` (plugin header, `block.json`, JS `__()`), while the wordpress.org slug is `video-background-block`.
  wordpress.org language packs are made for the slug's domain, so community translations will not load.
- No `load_plugin_textdomain` (WP ≥ 4.6 loads by slug, which does not match). `wp_set_script_translations` is set for
  `vbb-template-library`, `vbb-admin-dashboard`, `vbb-admin-post` with path `languages/`; the block editor script gets translations from
  `block.json` `textdomain`.
- `languages/` contains only `en_US` files (`.pot`, `.po`, `.mo`, three JSON).

## Environment used for this documentation
Local (by Flywheel) site `http://plugins.local`, WordPress 7.2, PHP 8.2.29, theme Twenty Twenty-Five 1.5; only this plugin active.
Playwright 1.57 with Chromium 1254 (`VBB_CHROME`). No rebuild was done; `build/` was tested as committed.

## Requirements (header)
`Requires at least: 6.5`, `Requires PHP: 7.4`. A grep of `index.php`, `includes/` and `render.php` found no PHP 8-only syntax
(`str_contains`/`str_starts_with`, nullsafe `?->`, `match`, `fn`). Only PHP 8.2 was actually run. JS uses the React that WordPress
provides (the `react` import is mapped to the `react` script handle by the dependency extraction plugin).

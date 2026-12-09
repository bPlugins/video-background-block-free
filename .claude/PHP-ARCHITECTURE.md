# PHP Architecture

All PHP is loaded from `index.php`. Namespaces: `VBB` (GetCSS, Layers), `VBB\Templates`, `VBB\Admin`; global classes `VBBPlugin`,
`VBB_Admin_Menu`, `vbb_PromoBanner`; global functions `bvbb_fs()` and the `vbb_*` helpers declared inside `render.php`.

## `index.php`

| Symbol | Kind | Details |
|--------|------|---------|
| activation closure | `register_activation_hook` | deactivates `video-background-block/index.php` and `video-background-block-pro/index.php` |
| `bvbb_fs()` | global function | singleton Freemius Lite instance (`global $bvbb_fs`); returns `null` if `vendor/freemius-lite/start.php` is missing. Config: id `20161`, slug `video-background-block`, premium slug `video-background-block-pro`, `is_premium:false`, `has_paid_plans:true`, menu slug `video-background-block-dashboard`, first-path `admin.php?page=video-background-block-dashboard#/welcome` |
| `bvbb_fs_loaded` | action fired | after init |
| `VBB_VERSION` | constant | `time()` when `HTTP_HOST` is `localhost`/`plugins.local`, else `'3.0.1'` (only used by admin CSS + deal page) |
| `VBB_DIR_URL`, `VBB_DIR_PATH` | constants | plugin URL/path (with trailing slash) |
| `VBBPlugin::onInit` | `init` | `register_block_type( __DIR__ . '/build' )` |
| `VBBPlugin::enqueueTemplateLibrary` | `enqueue_block_editor_assets` | requires `edit_posts`; enqueues `vbb-template-library` script (deps from asset file + `wp-util`, in header) and style; script translations; inline `const vbbtemplatenonce = "<nonce vbb_template>";` before the script |
| `VBBPlugin::defaultTitle` | `default_title` | for **pages** only: `?title=` → `sanitize_text_field` |
| `VBBPlugin::defaultContent` | `default_content` | for pages, `?content=` string and `current_user_can('edit_pages')` → `wp_kses_post( wp_unslash() )` (security fix from 2.0.4) |
| `VBBPlugin::pluginActionLinks` | `plugin_action_links` | deal active → red "Get Pro Now and Save 45% in this BFCM!" to the deal page; otherwise "Upgrade to Pro" → bplugins pricing (`utm_campaign=bfcm2026`) |

Note: `plugin_action_links` runs for every plugin row; the method filters by `plugin_basename(__FILE__)`.

## `includes/GetCSS.php` — `VBB\GetCSS`

| Method | Contract |
|--------|----------|
| `isValidCSS($prop, $value)` | `"$prop: $value;"` unless value is empty (0/'0' allowed) |
| `sanitizeValue($v, $default='')` | `''`/`null` pass through; non-scalar → default; must match `/^[a-z0-9#%.,\s()+\-*\/_!]+$/i`, contain no `url(`/`expression(`, balanced parentheses |
| `sanitizeColor($v, $d)` | sanitizeValue + `/^(#[0-9a-f]{3,8}|[a-z]+|[a-z-]+\(.*\))$/is` |
| `sanitizeLength($v, $d)` | sanitizeValue + number with unit (px, em, rem, %, vh, vw, vmin, vmax, svh, lvh, dvh, svw, lvw, dvw, ch, ex, pt, pc, cm, mm, in, q) or `auto/none/inherit/initial/unset/revert/fit-content/min-content/max-content` or `calc|min|max|clamp|var(...)` |
| `sanitizeKeyword($v, $d)` | `/^[a-z-]+$/i` |
| `sanitizeUrl($url)` | `esc_url_raw`, then `''` if it contains whitespace, `(`, `)`, quotes or backslash |
| `getBackgroundCSS($bg, $isSolid, $isGradient, $isImage)` | `type` gradient → `background: <gradient>`; image → `background: url(...)` + overlay colour/position/size/repeat/attachment + `background-blend-mode: overlay`; else `background: <color>` (default `#000000b3`). Default gradient `linear-gradient(135deg, #0040E3, #18D4FD)` |
| `getSpaceCSS($space)` | `side` 2 (default) → `"vertical horizontal"`, else `"top right bottom left"`; each sanitized as length, fallback `0px` |

JS twins: top of `src/Components/Common/Style.js` (sanitizers) and `bpl-tools/utils/getCSS.js` (`getBackgroundCSS`, `getSpaceCSS`).

## `includes/Layers.php` — `VBB\Layers`

| Method | Hook / caller | Contract |
|--------|--------------|----------|
| `INCAPABLE_BLOCKS` | const | `vbb/video-bg, core/shortcode, core/html, core/freeform, core/missing` (twin: `LAYER_INCAPABLE_BLOCKS`) |
| `init()` | file load | `add_filter('register_block_type_args', addAttribute, 10, 2)` |
| `addAttribute($args, $name)` | `register_block_type_args` | adds `vbbLayer: {type: object, default: []}` to **every** other block type (core and third-party) so REST/dynamic rendering accept it |
| `prepareContent($content)` | `render.php` | only when content contains `--vbb-hover-` and `rgb`: converts `rgb()/rgba()` inside `--vbb-hover-(color|bg|bg-image)` declarations to hex (so kses keeps them) |
| `hexColors($value)` | helper | rgb/rgba → `#rrggbb[aa]` (twin of `cssColor()`) |
| `enqueueFonts($block)` | `render.php` | walks `$block->parsed_block['innerBlocks']` recursively, collects `fontUrls()` of every `attrs.vbbLayer.typo`, registers/enqueues one style per URL (handle `vbb-font-<slug>`, `ver` null) |
| `fontUrls($typo)` | helper | no URL for `Default`, `isUploadFont === false`, or family not matching `/^[A-Za-z][A-Za-z0-9 \-]{0,50}$/`; returns family URL + `:wght@N` (if ≠400) + `:ital,wght@1,N` (if italic) |

## `includes/Templates/Templates.php` — `VBB\Templates\Templates`

Constants: `PLUGIN_SLUG = 'video-background-block'`, `API = 'https://templates.bplugins.com/wp-json/gutenberg-templates/v1'`
(filter `vbb_template_library_api`), `TIMEOUT = 8`, `MAX_PER_PAGE = 50`, `MAX_FAVORITES = 200`.

Every action calls `guard()`: nonce `_wpnonce` against action `vbb_template` + capability `edit_posts` (errors are `wp_send_json_error`
with HTTP 200). `type()` accepts only `pages` or `patterns`.

| AJAX action (`wp_ajax_` only) | Method | Behaviour |
|------------------------------|--------|-----------|
| `vbb_templates_main` | `templatesMain` | GET `/taxonomy/taxonomies/plugin,type,{patterns|pages}-category`, keep only categories used by this plugin's templates (minus `free`/`pro`), replace counts with own counts; fallback `taxonomies-data.json` (missing) |
| `vbb_templates` | `templates` | GET `/blocks` with type/start/end/limit/plugin/category/keywords/fields; `lockPro()` blanks `original_content` of templates in category `pro`; local fallback with search/pagination (file missing) |
| `vbb_template_import` | `templateImport` | returns posted `original_content` (unsanitized by design — block delimiters); if user can `upload_files`, `Image::maybe_import_images()` |
| `vbb_template_counts` | `templateCounts` | totals all/free/pro and per category |
| `vbb_template_favorites` | `templateFavorites` | optional write of `favorites` JSON (ints, ≤200 each) to option `vbbFavoritesTemplates` (autoload false); returns the option |

`get()`: if the API URL is on this site's REST root it dispatches internally with `rest_do_request`, otherwise `wp_remote_get`.

## `includes/Templates/Image.php` — `VBB\Templates\Image`

`maybe_import_images($content)`: finds URLs, keeps images (`jpe?g|png|gif|webp`) whose host is `bplugins.com`, `*.bplugins.com`, the
site's own host, or `video-background-new-features.local`; skips `-150x`, `-300x`, `-1024x` sizes; imports at most 30
(`MAX_IMAGES`). `import()` reuses an attachment by meta `_vbb_templates_image_hash` (sha1 of URL) or by `_wp_attached_file LIKE %/name%`,
otherwise `download_url` (30 s) + `media_handle_sideload`. URLs are replaced both plain and JSON-escaped (`\/`). Videos are never
sideloaded; templates hosted on `bblockswp.com` (verified) stay hot-linked.

## `includes/adminMenu.php` — `VBB_Admin_Menu` (`$post_type = 'vbb'`)

| Hook | Method | Notes |
|------|--------|-------|
| `admin_menu` | `adminMenu` | top-level `video-background-block-dashboard` (cap `manage_options`, icon `dashicons-format-video`, position 26) + submenu "Help and Demos" (same slug). Verified: the top-level link resolves to `edit.php?post_type=vbb` because the CPT is the first submenu |
| — | `renderDashboardPage` | `<div id="video-background-block-dashboard" data-info="{version, licenseActiveNonce (vbbLicenseActive), adminUrl, deleteDataOnUninstall, uninstallNonce}">` |
| `admin_enqueue_scripts` | `adminEnqueueScripts` | dashboard/deal hooks → `vbb-admin-dashboard` (+`wp_localize_script` `apbAdmin.nonce` = `vbb_license_nonce`); CPT screens → `vbb-admin-post` |
| `init` | `onInit` | `register_post_type('vbb')`: labels "Shortcodes", `public:false`, `show_ui`, `show_in_rest`, `show_in_menu` dashboard slug, `capability_type: page`, supports title+editor, template `[['vbb/video-bg']]`, `template_lock: 'all'` |
| shortcode `vbb` | `onAddShortcode` | see [PLUGIN-ARCHITECTURE.md §5](PLUGIN-ARCHITECTURE.md#5-shortcode-flow); `displayContent()` swaps `$GLOBALS['post']`, `setup_postdata`, `the_content`, restores |
| `manage_vbb_posts_columns` / `manage_vbb_posts_custom_column` | | adds "Shortcode" column with a readonly input `[vbb id="N"]` + `copyBPlAdminShortcode()` |
| `use_block_editor_for_post` (999) | | forces the block editor for `vbb` posts |
| `wp_ajax_get_license_status`, `wp_ajax_activate_freemius_license`, `wp_ajax_deactivate_freemius_license` | | `manage_options` + nonce `vbb_license_nonce`; call Freemius methods if present (activation uses `activate_migrated_license`; deactivation binds a closure to call private `_deactivate_license`). No route in the Free dashboard calls them (no Activation route) |
| `wp_ajax_vbbSaveUninstallOption` | `vbbSaveUninstallOption` | nonce `vbb_save_uninstall_option` + `manage_options`; stores bool `vbbDeleteDataOnUninstall`. **Nothing reads this option on uninstall** |

## `includes/admin/Deal.php` — `VBB\Admin\Deal`

Constants `SLUG = 'video-background-block-dashboard-deal'` (contains the dashboard slug so admin assets load), `PARENT`,
`END = '2026-12-07 23:59:59 UTC'`, `DISCOUNT = 45`, `UP_TO = 0`, `COUPON = 'BFCM2026'`.
`isActive()` = not past `END` and not `can_use_premium_code()`. `adminMenu()` (priority 20) adds the "Black Friday 45% OFF" submenu only
while active; `renderPage()` prints `<div id='vbbDeal' data-info='{version,endTime(ms),discount,upTo,coupon,dashboardUrl}'>`.
Verified on 2026-12-09: inactive — no submenu, no banner, URL returns the WordPress permission error page.

## `includes/class-vbb-promo-banner.php` — `vbb_PromoBanner`

`admin_notices` (render), `admin_head` (inline CSS), `admin_footer` (inline JS). Shown only when the deal is active, on screens whose id/base/
`page` contains `video-background` or post type `vbb`, and not on the deal page itself. Dismiss stores `localStorage`
`vbb_promo_banner_dismissed_permanent = '1'` (per browser, permanent).

## `render.php` (`build/render.php`)

Variables available: `$attributes`, `$content`, `$block`. Declares global helpers guarded by `function_exists`:
`vbb_has_space_value`, `vbb_resolve_space`, `vbb_extract_youtube_id` (youtu.be/, `?v=`, `/embed/`), `vbb_extract_vimeo_id` (last numeric
path segment), `vbb_build_youtube_embed($url, $no_cookie)`, `vbb_build_vimeo_embed($url)`. Full output contract:
[FRONTEND-ALL-FEATURES.md](FRONTEND-ALL-FEATURES.md) and [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md).

## Hooks this plugin **adds** (public extension points)

| Hook | Type | Where |
|------|------|-------|
| `bvbb_fs_loaded` | action | `index.php` |
| `vbb_template_library_api` | filter (API base URL) | `Templates::api()` |
| `[vbb id=""]` | shortcode | `VBB_Admin_Menu` |
| global functions `vbb_build_youtube_embed()` etc. | functions | `render.php` |

There are no REST routes and no `wp_ajax_nopriv_` actions.

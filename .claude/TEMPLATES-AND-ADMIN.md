# Templates and Admin

## Admin menu (verified)

| Item | Slug / URL | Capability | Source |
|------|-----------|------------|--------|
| Top-level "Video Background" (dashicons-format-video, position 26) | `video-background-block-dashboard` → the link resolves to `edit.php?post_type=vbb` because the CPT is the first submenu | `manage_options` | `VBB_Admin_Menu::adminMenu` |
| "Shortcodes" (CPT list) | `edit.php?post_type=vbb` | `capability_type: page` | `register_post_type('vbb')` |
| "Add New" | `post-new.php?post_type=vbb` | | |
| "Help and Demos" (dashboard) | `admin.php?page=video-background-block-dashboard` | `manage_options` | |
| "Black Friday 45% OFF" | `admin.php?page=video-background-block-dashboard-deal` | only while `Deal::isActive()` | `VBB\Admin\Deal` |
| Freemius "Opt In" link and plugin-row links | plugins screen | | Freemius Lite |

Plugin row action link (verified 2026-12-09, deal ended): "Upgrade to Pro" → `https://bplugins.com/products/video-background-block/pricing/?utm_…campaign=bfcm2026`.

## Dashboard (`build/admin-dashboard.js`, React + `react-router-dom` 7 hash router)

Mount: `<div id="video-background-block-dashboard" data-info='{version, licenseActiveNonce, adminUrl, deleteDataOnUninstall, uninstallNonce}'>`.
Content is mostly from `src/admin/utils/data.js` + bpl-tools `Admin` components.

| Route | Verified | Content |
|-------|----------|---------|
| `#/welcome` | ✅ no errors | hero, how-to tabs (Gutenberg, Shortcode, Elementor, PHP), changelog |
| `#/demos` | ✅ | demo cards (bblockswp.com demo URLs, video previews) |
| `#/pricing` | ✅ | Freemius pricing (product 20161) |
| `#/feature-comparison` | ✅ | Free vs Pro table (`proFeatures`) |
| `#/settings` | ✅ | "Delete data on uninstall" toggle → AJAX `vbbSaveUninstallOption` → option `vbbDeleteDataOnUninstall` (**never used**: no uninstall routine) |

The deal page (`#vbbDeal`, same bundle) shows a countdown to `2026-12-07 23:59:59 UTC`, 45 % off, coupon `BFCM2026`. On 2026-12-09 it is
inactive: no submenu, no banner, the URL shows "Sorry, you are not allowed to access this page."

## Promo banner (`includes/class-vbb-promo-banner.php`)
Shown only while the deal is active on plugin screens (`video-background` in screen id/base/page, or post type `vbb`), not on the deal page.
Inline CSS/JS; dismiss writes `localStorage.vbb_promo_banner_dismissed_permanent = '1'` (per browser, never reappears, nothing stored server-side).

## Shortcode CPT `vbb`
- `public:false`, `show_ui`, `show_in_rest`, `show_in_menu` under the dashboard, supports title + editor.
- Block template `[['vbb/video-bg']]` with `template_lock: 'all'` → exactly one section; inner blocks can still be edited (lock is on the top level).
- The list table adds a "Shortcode" column with a readonly input `[vbb id="N"]` and a copy button (`build/admin-post.js`, `copyBPlAdminShortcode`).
- In the editor, `ClipBoard.js` shows "Copy this shortcode…" with `[vbb id=N]` on the canvas (verified `[vbb id=261]`).
- `use_block_editor_for_post` forced to true for `vbb` posts (priority 999).
- Output: `[vbb id="N"]` → the published post's content through `the_content` (see [FRONTEND-ALL-FEATURES.md](FRONTEND-ALL-FEATURES.md#4-shortcode-vbb-idn)).

## Template library

| Part | Detail |
|------|--------|
| Entry | `build/template-library.js` (`src/template-library/index.js`), enqueued by `VBBPlugin::enqueueTemplateLibrary` on `enqueue_block_editor_assets` for users with `edit_posts`; adds a header button that opens bpl-tools `TemplateLibrary` |
| Nonce | inline `const vbbtemplatenonce = "…"` (action `vbb_template`) |
| Server | `VBB\Templates\Templates` AJAX actions `vbb_templates_main`, `vbb_templates`, `vbb_template_import`, `vbb_template_counts`, `vbb_template_favorites` (see [PHP-ARCHITECTURE.md](PHP-ARCHITECTURE.md)) |
| Remote API | `https://templates.bplugins.com/wp-json/gutenberg-templates/v1` (filter `vbb_template_library_api`), timeout 8 s |
| Offline fallback | `includes/Templates/templates-data.json` and `taxonomies-data.json` — **both files are missing**, so with the API down the library is empty |
| Counts (verified) | 66 templates, 36 Pro, 30 Free |
| Pro templates | `original_content` blanked server-side; "Get Pro" opens an AdvertiseCard modal (screenshot `template-pro-click.png`) |
| Import | inserts the parsed blocks at the cursor; images on `bplugins.com` hosts are sideloaded to the media library (max 30, deduplicated by URL hash). Media on `bblockswp.com` (all videos/posters of the tested template) **stay hot-linked** |
| Favorites | option `vbbFavoritesTemplates` (site-wide, not per user; autoload off) |

Imported templates use Pro attributes and layer settings freely; they render in Free because nothing is gated server-side.

## Freemius Lite (`vendor/freemius-lite`)
`bvbb_fs()` config in `index.php`. Provides opt-in, plugin-row links, pricing data. The license AJAX handlers in `adminMenu.php`
(`get_license_status`, `activate_freemius_license`, `deactivate_freemius_license`) exist but no Free route calls them.

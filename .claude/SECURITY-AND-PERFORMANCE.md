# Security and Performance

## Security

### Output escaping and sanitizing (frontend)

| Output | Protection | Verified |
|--------|-----------|----------|
| Inline `<style>` values | `GetCSS::sanitizeLength/Keyword/Color/Url/Value`, `getSpaceCSS`, `getBackgroundCSS`, then the whole block through `esc_html()` | hostile block (`minHeight: '700px;}</style><script>alert(1)</script>'`, `textAlign: 'left;color:red'`, `verticalAlign: 'center}'`, `videoFit: 'cover;x'`, overlay `'red;}body{display:none'`, poster URL `'…a.jpg) no-repeat;}'`, padding `'1px;}h1{'`, `blurAmount: '5;}'`, `dominantColor: 'url(javascript:1)'`, `youtubeUrl: "x' onload='alert(1)"`) → no script ran, no CSS breakout. Results: min-height 700px, alignment center/center, overlay `#000000b3`, padding `0px 2px`, blur 5px (cast to int), poster colour `#000000`; the valid `minHeightTablet: calc(100vh - 10px)` was kept (890 px at 900 px tall) |
| `data-*` attributes, `src`, `poster` | `esc_attr()` | ✅ |
| Overlay `style` attribute | each custom property `esc_attr()`; values from whitelists | ✅ |
| Inner blocks content | `wp_kses_post( Layers::prepareContent( $content ) )` | ✅ — strips script/style/iframe/form/input (also legitimate ones, see KNOWN-ISSUES) |
| YouTube / Vimeo ids | extracted id embedded in a fixed URL template, then `esc_attr` | ✅ |
| Layer click URL | `sanitizeHref()` in JS before save: only `http(s):`, `mailto:`, `tel:`, `/`, `#`, `www.` | `javascript:alert(1)` saved as `data-vbb-click-url="#"` ✅ |
| Layer runtime | uses `textContent`, builds SVG with `createElementNS`; `querySelector` wrapped in try/catch; `window.open(…, 'noopener,noreferrer')` | source review |
| Google Fonts | family must match `/^[A-Za-z][A-Za-z0-9 \-]{0,50}$/` in both PHP and JS | ✅ |
| Editor `<style>` (`Style.js`) | JS twins of the PHP sanitizers | ✅ (invalid overlay → transparent in the editor) |

`esc_html()` on CSS: it turns `'`, `"`, `&`, `<`, `>` into entities. That is safe (it is what stops `</style>` breakouts), but any legitimate
CSS value that needs quotes (e.g. a font family or `url("…")`) cannot be printed in that `<style>`. Current values never need quotes.

### Admin / AJAX

| Endpoint | Nonce | Capability |
|----------|-------|-----------|
| `vbb_templates_main`, `vbb_templates`, `vbb_template_import`, `vbb_template_counts`, `vbb_template_favorites` | `vbb_template` (`_wpnonce`) | `edit_posts`; image sideload additionally `upload_files` |
| `vbbSaveUninstallOption` | `vbb_save_uninstall_option` | `manage_options` |
| `get_license_status`, `activate_freemius_license`, `deactivate_freemius_license` | `vbb_license_nonce` | `manage_options` |

No `wp_ajax_nopriv_` actions and no REST routes are registered.

Notes:
- `vbb_template_import` returns the posted `original_content` unchanged (it is block markup inserted by the same user). An `edit_posts` user
  cannot gain anything they could not paste into the editor; content is still filtered by `unfiltered_html` rules on save.
- `Image::maybe_import_images` only fetches from an allow-list of hosts (bplugins.com and subdomains, the site's own host, one `.local` dev
  host), at most 30 images, with `download_url` (30 s timeout) → `media_handle_sideload` (WP file type checks apply).
- `vbbFavoritesTemplates` is a site-wide option writable by any `edit_posts` user (ints only, capped at 200).
- `default_content` from `?content=` is used only for pages by users with `edit_pages` and passes through `wp_kses_post` (fixed in 2.0.4).
- Promo banner dismiss is client-side only.
- The license handlers call a private Freemius method through a bound closure (`_deactivate_license`); fragile across SDK updates.

### Privacy / external requests

| Request | When |
|---------|------|
| `youtube-nocookie.com` (default) or `youtube.com` | YouTube sections |
| `player.vimeo.com` (`dnt=1`) | Vimeo sections |
| `fonts.googleapis.com` | layer typography with a Google font (site and editor) |
| `templates.bplugins.com` | template library (admin only) |
| bplugins.com / bblockswp.com media | imported templates (hot-linked videos/posters) |
| Freemius | opt-in only |

## Performance

| Item | Measurement / source | Impact |
|------|----------------------|--------|
| `view.css` | 113 KB (≈70 KB is the whole animate.css), loaded on every page with the block and in the editor | could be cut to the used keyframes; **careful:** class names `animate__*` are part of saved markup |
| `view.js` | 32 KB, only on pages with the block | fine |
| `index.js` | 2.68 MB editor bundle (bpl-tools controls, Google font list, etc.) | slow editor load on weak connections |
| Icon chunks | 1.3 MB + 1.7 MB + 165 KB, lazy | only when an icon picker opens |
| Cache busting | assets use `ver=<WP version>` | stale CSS/JS after plugin updates |
| Video | `<video autoplay>` without `preload`; all devices get the first non-empty source in HTML, then JS swaps to the device source and calls `load()` on `window.load` + intersection → mobile may start downloading the desktop file first (source analysis, not measured) | bandwidth on mobile |
| Video pause | IntersectionObserver pauses `<video>` when < 20 % visible | good |
| Iframes | `src` reassigned every time the section re-enters the viewport or on resize → the embed reloads, re-buffers | wasted requests, visible restart |
| Dominant colour | loads the poster a second time as an `Image` with `crossOrigin` and draws it to canvas | extra request; throws a `SecurityError` (uncaught, in `onload`) if the poster host sends no CORS headers (source analysis) |
| Google Fonts | one `<link>` per family/weight, `ver=null` | normal |
| Reduced motion | video hidden, never loaded beyond initial HTML source | good |
| Layer runtime | one IntersectionObserver per section, delegated click handler | light |
| `wp_unique_id` ids | changes when block order changes | breaks page-cache-dependent custom CSS only |

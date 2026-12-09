# Responsive Behaviour

## Breakpoints

| Device | Width | CSS (`render.php`, layer styles) | JS (`view.js` `getDevice`, `runtime`) | Editor (`Style.js`) |
|--------|-------|----------------------------------|----------------------------------------|---------------------|
| Desktop | > 1024 px | base rules | `innerWidth > 1024` | base |
| Tablet | 768–1024 px | `@media (max-width: 1024px)` | `<= 1024` | same media queries inside the canvas iframe |
| Mobile | ≤ 767 px | `@media (max-width: 767px)` | `<= 767` | same |

Layer CSS (`Layers/style.scss`) uses the same bands: `(min-width: 1025px)`, `(min-width: 768px) and (max-width: 1024px)`, `(max-width: 767px)`.

## Per-device fallback table (verified on the site)

| Value | Tablet uses | Mobile uses | Where |
|-------|-------------|-------------|-------|
| Min height | `minHeightTablet` → desktop | `minHeightMobile` → **desktop** | `render.php` |
| Padding | `paddingTablet` → desktop | `paddingMobile` → **desktop** | `vbb_resolve_space` |
| Poster (CSS) | tablet → desktop | mobile → **tablet** → desktop | `render.php` media queries |
| Poster (JS inline style, overrides CSS) | tablet → desktop | mobile → **desktop** | `view.js` |
| Self-hosted source | `data-src-tablet` → desktop | `data-src-mobile` → **desktop** | `view.js` |
| YouTube / Vimeo URL | tablet → desktop | mobile → **desktop** (verified: Vimeo mobile skipped the tablet URL) | `view.js` |
| Initial `<source src>` before JS | first non-empty of desktop, tablet, mobile | | `render.php` |
| Layer absolute X/Y | tablet → desktop | mobile → tablet → desktop (verified tablet x=30% carried to mobile) | `Layers/style.scss` vars |
| Layer font size | tablet → desktop | mobile → tablet → desktop | `--vbb-font-size-*` |

### Inconsistencies
1. **Poster on mobile:** CSS says mobile → tablet → desktop, but `view.js` then writes an inline `background-image` with mobile → desktop.
   With only a tablet poster set, mobile briefly shows the tablet poster and then switches to the desktop one after JS runs.
2. **Mobile skips tablet** for sources, embeds, min-height and padding, while layers cascade mobile → tablet → desktop.
3. **The editor YouTube/Vimeo preview** picks the URL from the **admin window width**, not the editor's device preview (`Edit.js`).
4. Device changes are only re-applied on `resize` for sections **in the viewport**; a section scrolled off-screen gets its new source when it
   next enters the viewport (observer).
5. `getDevice()` uses `window.innerWidth`, CSS media queries use the viewport width including the scrollbar in some browsers; at exactly
   1024/767 px both agree, but a 1–17 px band can differ when a vertical scrollbar is present.

**Do not "fix" these by changing fallbacks:** existing pages rely on the current result. Any change must keep the current output for
existing attribute combinations (see [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md)).

## Measured layout (default block, Twenty Twenty-Five)

| Width | Height | Content padding | Heading |
|-------|--------|-----------------|---------|
| 1440 | 700 | 20px 30px | 40px |
| 900 | 700 | 20px 30px | 40px |
| 390 | 811 (content overflow grows the section) | 20px 30px | 40px (core heading has no responsive size) |

## Layer responsive controls
- **Hide on device** → class `vbb-hide-{device}` → `display:none !important` in that band on the site only (verified hide-desktop).
  The editor shows the block faded with a "Hidden on …" label.
- **Animate on device = off** → class `vbb-still-{device}` → entry/loop/hover disabled in that band; the element is shown statically (verified
  still-tablet).
- **Reduced motion** (`prefers-reduced-motion: reduce`): section video hidden, poster shown (`vbbReducedMotion`); layer animations disabled,
  counters show final values.

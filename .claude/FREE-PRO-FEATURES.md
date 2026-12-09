# Free vs Pro

This repository is the **Free** plugin (`video-background-block`, Freemius id 20161, `is_premium:false`). The Pro plugin
(`video-background-block-pro`) is a separate codebase. Activating this plugin deactivates both `video-background-block/index.php`
(an older folder name) and `video-background-block-pro/index.php` (`register_activation_hook` in `index.php`).

## Gating model

- **No server-side gating.** `render.php` and `view.js` honour every attribute. Pro-saved content renders fully in Free (verified with the
  `proSelfFull`, YouTube, Vimeo and Pro-layer cases in [TESTING-REPORT.md](TESTING-REPORT.md)).
- **Gating is UI-only:** Free simply does not render the controls; an `AdvertiseCard` (bpl-tools `ProControls`) links to
  `/wp-admin/admin.php?page=video-background-block-dashboard#/pricing`.
- `isPremiumActive()` / `vbbpipecheck` in `src/Layers/utils.js` are leftovers from the merged codebase and are **never called** in Free.
- The template library passes `isPremium={false}`; Pro templates show "Get Pro" which opens an AdvertiseCard modal. Pro template content
  is blanked server-side by `Templates::lockPro()`.
- `Deal::isActive()` and the promo banner check `bvbb_fs()->can_use_premium_code()`.

## Feature matrix (by code, verified in the editor)

| Feature | Free control | Renders in Free | Attribute(s) |
|---------|--------------|-----------------|--------------|
| Self-hosted video desktop (MP4 / WebM / OGG) | ✅ | ✅ | `videoSources.desktop.*`, `video` |
| Tablet / mobile video sources | ❌ (switcher shows no fields) | ✅ | `videoSources.tablet/mobile` |
| YouTube / Vimeo background | ❌ (no source-type selector; URL fields only if already youtube/vimeo) | ✅ | `sourceType`, `youtubeUrl*`, `vimeoUrl*`, `ytNoCookie` |
| Desktop poster | ✅ | ✅ | `posterSources.desktop`, `poster` |
| Tablet / mobile posters | ❌ | ✅ | `posterSources.tablet/mobile` |
| Poster show / blur / dominant colour | ❌ | ✅ | `posterOptions` |
| Overlay colour / gradient / image | ❌ | ✅ (default `#000000b3`) | `bgOverlay` |
| Overlay opacity, blend, pattern, animation, noise, vignette | ❌ | ✅ | `overlay*` |
| Min height / padding (all devices) | ❌ | ✅ (defaults 700px, 20px 30px) | `minHeight*`, `padding*` |
| Vertical / text alignment, block align | ✅ toolbar | ✅ | `verticalAlign`, `textAlign`, `align` |
| Video fit, focus point | ❌ | ✅ | `videoFit`, `focusPoint` |
| Segment loop, playback rate | ❌ | ✅ | `startTime`, `endTime`, `playbackRate` |
| Audio (muted, volume, unmute on click) | ❌ (Audio panel = ad) | ✅ | `muted`, `volume`, `audioOnClick` |
| Display conditions | ❌ (panel = ad) | — no attribute exists | — |
| Layer entry: 12 basic effects, "Start after" 0/0.2/0.5/1 s, plays once | ✅ | ✅ | `vbbLayer.entry.effect/delay` |
| Layer entry: Rotate In ×4, Spin In Up, Flip In Right; exact delay/duration/distance; play every/repeat | ❌ | ✅ | `vbbLayer.entry.*` |
| Loop Pulse/Bounce + speed | ✅ | ✅ | `vbbLayer.loop.effect/speed` |
| Loop Float/Flash/Shake/Swing, loop count | ❌ | ✅ | `vbbLayer.loop.*` |
| Word by Word | ❌ | ✅ | `vbbLayer.words` |
| Number Counter (+ ring) | ❌ | ✅ | `vbbLayer.count` |
| Hover Grow/Lift/Fade + amount/speed | ✅ | ✅ | `vbbLayer.hover.effect/amount/speed` |
| Hover colours (text, solid/gradient bg) | ❌ | ✅ | `vbbLayer.hover.colorOn/colors` |
| Click: link / scroll | ✅ | ✅ | `vbbLayer.click` |
| Layer typography (Google Fonts, responsive size) | ✅ | ✅ | `vbbLayer.typo` |
| Fit to content, absolute position, z-index | ✅ | ✅ | `vbbLayer.fitContent/position` |
| Hide / still per device | ✅ | ✅ | `vbbLayer.visibility` |
| Template library | ✅ free templates (30 of 66) | — | AJAX `vbb_template_*` |
| Shortcode CPT `[vbb id]` | ✅ | ✅ | CPT `vbb` |

## Marketing vs code mismatches (readme.txt)

| readme.txt says | Code / UI reality |
|-----------------|-------------------|
| Free: "Overlay Color", "Custom Height", "Padding Controls" | No such controls in the Free sidebar (only defaults apply) |
| Pro: "Self-hosted Video Support – Use MP4, WebM, and OGG videos" | Free already has desktop MP4/WebM/OGG fields |
| FAQ: core free, Pro has "YouTube/Vimeo backgrounds, overlay patterns, playback controls" | Correct for the UI; all of them still render in Free when the attributes exist |
| `License: GPLv3 or later` | `index.php` header says `GPL-2.0-or-later`; `package.json` says `ISC` |
| `Tested up to: 7.1` | Verified running on 7.2 |

## Rule for future changes
Moving a feature between Free and Pro must only change **controls**. Never make `render.php`/`view.js` ignore an attribute in Free:
users who downgrade from Pro, imported templates and old content depend on it.

# Editor — All Options (Free, verified in the block editor)

> **Updated state (2026-12-12):** Tablet/Mobile preview now shows a device note in Video Sources, the vertical toolbar is
> named "Vertical alignment", the canvas follows the device preview, `apiVersion 3` (no API-version warning), and the
> Shortcodes editor locks the section's inner blocks. Current labels per panel: [CURRENT-STATE.md §5](CURRENT-STATE.md#5-editor-ui-now-captured).

Tested in WP 7.2 with Playwright: inserted the block, opened every panel, switched device previews, typed values, used the toolbars,
saved, reloaded and checked validity. Screenshots: `screenshots/editor-*.png`.

## Section block (`vbb/video-bg`) — sidebar

Sidebar order (verified): block card → bBlocks ad ("Need more block like this? Checkout the bundle ➡ bBlocks") → **Help** →
**Video Sources** (open) → **Poster** → **Audio** → **Display Conditions** → *AdvertiseCard* → **Advanced** (WordPress core).
Panels with class `bPlPanelBody` behave as an accordion: opening one closes the others (`tabController`).

### 1. Help
- Location: first panel. Component: bpl-tools `HelpPanel` (`slug='video-background-block'`, docs `https://bblockswp.com/docs/video-background-block`).
- No attributes.

### 2. Video Sources (open by default)

| # | Option | Shown when | Default | Values | Attribute(s) written | Editor preview | Frontend |
|---|--------|-----------|---------|--------|----------------------|----------------|----------|
| — | "Go for Pro Plan" AdvertiseCard | always | — | link to `#/pricing` | — | — | — |
| — | "Responsive Video URLs" + device switcher (Desktop/Tablet/Mobile icons) | always | current device | switches the **editor preview device** | — (editor preference) | canvas width changes | — |
| 1 | **MP4 URL** \* (required marker) | `sourceType=self` **and** preview device Desktop | empty | text URL or media-library upload button (video) | `videoSources.desktop.mp4` **and** `video` (`id` null) | video reloads and plays muted | `<source type=video/mp4>` |
| — | orange note "Desktop MP4 is required; Tablet, Mobile, and other video URLs are optional." | same | | | | | |
| 2 | **WebM URL (optional)** | same | empty | URL / upload | `videoSources.desktop.webm` | listed **before** MP4, so browsers that support WebM play it (verified `currentSrc` = webm) | `<source type=video/webm>` first |
| 3 | **OGG URL (optional)** | same | empty | URL / upload | `videoSources.desktop.ogg` | second source | `<source type=video/ogg>` |
| 4 | YouTube URL (Desktop/Tablet/Mobile) | `sourceType=youtube` (cannot be selected in Free) | empty | text | `youtubeUrl`, `youtubeUrlTablet`, `youtubeUrlMobile` — one field per preview device | iframe (URL chosen by admin window width) | iframe, swapped per device by `view.js` |
| 5 | Use no-cookie domain | `sourceType=youtube` | on | toggle | `ytNoCookie` | | `youtube-nocookie.com` vs `youtube.com` |
| 6 | Vimeo URL (Desktop/Tablet/Mobile) | `sourceType=vimeo` | empty | text | `vimeoUrl*` | iframe | iframe |

Limitations (verified):
- In **Tablet** or **Mobile** preview with a self-hosted source, the panel shows only the ad and the "Responsive Video URLs" row —
  **no fields** (screenshot `editor-tablet-sources.png`). Tablet/mobile sources can't be edited in Free.
- No source-type selector exists in Free; YouTube/Vimeo fields only appear for blocks that already have that `sourceType`.
- Picking from the media library stores only the URL (`id: null`, empty `alt`/`title`).
- The canvas always previews **desktop** sources, whatever the preview device.

### 3. Poster (closed by default)

| Option | Default | Values | Attributes | Editor | Frontend |
|--------|---------|--------|-----------|--------|----------|
| **Desktop Poster** | empty | image URL or media upload | `posterSources.desktop` **and** `poster` | poster layer background + `<video poster>` (verified) | poster layer + `poster` attr + `data-poster-desktop`; dominant colour computed (auto) |
| AdvertiseCard | — | — | — | — | — |

### 4. Audio — AdvertiseCard only (Pro: `muted`, `volume`, `audioOnClick`).
### 5. Display Conditions — AdvertiseCard only (no attribute exists in this codebase for display conditions).
### 6. Standalone AdvertiseCard after the panels.
### 7. Advanced (WordPress core)
"Additional CSS class(es)" → `className` on the wrapper; "Additional CSS" (WP 7.x per-block custom CSS) → `style` support.

## Section block — toolbar

Verified toolbar buttons: `Video Background` (block switcher) · `Align block` · `Align text` (vertical) · `Align text` (horizontal) · `Options`.

| Control | Default | Choices | Attribute | Effect (verified) |
|---------|---------|---------|-----------|-------------------|
| Align block (core) | Full width | Wide, Full (and none) | `align` | `alignfull` / `alignwide` |
| Vertical alignment (custom `AlignmentToolbar`, aria-label "Align text") | center | Content in top (`flex-start`), Content in center (`center`), Content in bottom (`flex-end`) | `verticalAlign` | `.vbbVideoContent { justify-content }` |
| Text alignment | center | Align text left / center / right | `textAlign` | `text-align`; `--vbb-fit-ml/mr` (left → 0/auto) |

Both alignment controls reuse `AlignmentToolbar`, so both have the accessible name "Align text" (only the icons differ).

## Section block — canvas

- Wrapper id `block-{clientId}`; `<style>` from `Style.js` mirrors `render.php` CSS (verified identical computed min-height 700px,
  padding 20px 30px, overlay `rgba(0,0,0,0.7)`).
- Video autoplays muted in the canvas; segment/rate/volume settings are applied there too.
- Inner blocks: default template (heading, paragraph, buttons → button). Any block may be added; nested sections allowed.
- On the `vbb` CPT: a "Copy this shortcode and paste it into your post, page, or text widget content" box with a button showing
  `[vbb id=N]` (copy to clipboard, shows "Copied Shortcode!") is rendered on the canvas above the block (screenshot `cpt-editor.png`).

## Blocks inside a section — Layer panels

Shown only when the selected block is (at any depth) inside a `vbb/video-bg` and is not an incapable block. Every panel has an
orange "NEW" badge and they form their own accordion. Verified panel sets:

| Selected block | Panels |
|----------------|--------|
| `core/heading`, `core/paragraph` | Typography, Animation, Loop Animation, Word by Word, Number Counter, Hover & Click, Layout & Sizing, Position, Responsive |
| `core/button` | Typography, Animation, Loop Animation, Hover & Click, Layout & Sizing, Position, Responsive |
| other capable blocks (group, image, buttons …) | Animation, Loop Animation, Hover & Click, Layout & Sizing, Position, Responsive |
| block outside any section | none (verified 0 panels) |

Note: when `core/buttons` (the wrapper) was selected, the test found no inspector panels at all. That observation was not
investigated further (possibly the inspector opened on another tab).

| Panel | Controls (Free) | Default | Attribute path | Notes (verified) |
|-------|-----------------|---------|----------------|------------------|
| **Typography** (text blocks only) | bpl-tools `Typography` "Font" (family incl. Google fonts, weight/variant, size per device, style, transform, decoration, line height, letter spacing) | Default | `vbbLayer.typo` | font `<link>` injected into editor + canvas; editor CSS with `!important` overrides core typography on the canvas; on the site PHP enqueues Google Fonts |
| **Animation** | Entry animation select (None, Fade In, Fade In Up/Down/Left/Right, Zoom In, Slide In Up/Down/Left/Right, Bounce In, Flip In); when set: "Start after" (None, 0.2s, 0.5s, 1s), "Preview animation" button, hint | None | `entry.effect`, `entry.delay` | Preview adds `vbb-previewing animate__animated animate__{effect}` to the canvas block once (verified). Help text "Plays once, when the section scrolls into view." + AdvertiseCard |
| **Loop Animation** | Loop animation (None, Pulse, Bounce); Speed (Slow 3s, Normal 2s, Fast 1.2s) | None / Normal | `loop.effect`, `loop.speed` | hint "Starts after the entry animation finishes." when an entry exists; AdvertiseCard |
| **Word by Word** | AdvertiseCard only (Pro) | — | `words` | |
| **Number Counter** | AdvertiseCard only (Pro) | — | `count` | |
| **Hover & Click** | On hover (None, Grow, Lift, Fade); Amount/Distance (px)/Opacity range (Grow 1–1.4 step .01 init 1.05; Lift 2–24 init 6; Fade 0.2–1 init 0.7); Speed (seconds) 0.05–1.5 (0.3); On click (Nothing, Open a link, Scroll to a section); Link + "Open in a new tab"; "Section to scroll to" (CSS selector, e.g. `#contact`) | None / Nothing | `hover.effect/amount/speed`, `click.action/url/newTab/selector` | selecting an effect resets amount to its initial value. On buttons a help text says they already link. Unsafe links (`javascript:` etc.) are saved as `data-vbb-click-url="#"` (verified) while the raw value stays in the JSON |
| **Layout & Sizing** | Fit to Content toggle | off | `fitContent` | `width: fit-content`, side margins from section text alignment |
| **Position** | Absolute position toggle; Offset (device) row with device switcher; From left (X) / From top (Y) unit controls (px, %, em); "Empty values use the larger screen's position." on tablet/mobile; Layer order (z-index) 0–99 (11) | off | `position.absolute`, `position.{desktop,tablet,mobile}.{x,y}`, `position.z` | verified saved `--vbb-pos-x:40px;--vbb-pos-y:60px` |
| **Responsive** | Hide on Desktop / Tablet / Mobile; when the block has any entry/loop/hover effect: Animate on Desktop / Tablet / Mobile (disabled when hidden on that device) | visible / animated | `visibility.hideOn.*`, `visibility.stillOn.*` (false = still) | editor fades hidden blocks (opacity .45, dashed outline, "Hidden on …" label) |

Free-hidden Pro options (not rendered, AdvertiseCard instead): extra entry effects (Rotate In ×4, Spin In Up, Flip In Right), "Every
time"/"Repeat" play modes, repeat count/gap, exact delay/duration/distance, Float/Flash/Shake/Swing loops, loop count, Word by Word,
Number Counter, hover colours. Content saved with these values **still renders** in Free (verified).

## Editor console output (verified, no errors)

Four deprecation warnings appear on every editor load with the block:

1. `Block with API version 2 or lower is deprecated since version 6.9 … "vbb/video-bg"`
2. `Using custom components as toolbar controls is deprecated since version 5.6` (the custom `AlignmentToolbar` usage)
3. `global-styles-css-custom-properties-inline-css was added to the iframe incorrectly` (WP core / theme, not the plugin)
4. `The template prop of InnerBlocks and useInnerBlocksProps is deprecated since version 7.2`

Plus `Allow attribute will take precedence over 'allowfullscreen'` when a YouTube/Vimeo iframe is on the canvas.

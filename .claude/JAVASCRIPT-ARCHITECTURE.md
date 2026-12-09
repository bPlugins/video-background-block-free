# JavaScript Architecture

Built with `@wordpress/scripts` 31 (webpack, Babel, Sass). React comes from WordPress (`react`, `react-dom`, `react-jsx-runtime` externals).

## Entry points → bundles

| Entry (source) | Bundle | Loaded where | Dependencies (`*.asset.php`) |
|----------------|--------|--------------|------------------------------|
| `src/index.js` (from block.json `editorScript`) | `build/index.js` + `index.css` | block editor | react, react-dom, react-jsx-runtime, wp-block-editor, wp-blocks, wp-components, wp-compose, wp-data, wp-element, wp-hooks, wp-i18n, wp-keyboard-shortcuts |
| `src/view.js` (block.json `viewScript` + `style`) | `build/view.js` + `view.css` | frontend pages that render the block (and `view.css` in the editor canvas) | none |
| `src/template-library/index.js` | `build/template-library.js/.css` | block editor (PHP enqueue, cap `edit_posts`) | react, react-dom, react-jsx-runtime, wp-block-editor, wp-blocks, wp-components, wp-data, wp-dom-ready, wp-element, wp-i18n (+ `wp-util` added in PHP) |
| `src/admin/dashboard.js` | `build/admin-dashboard.js/.css` | dashboard + deal admin pages | react, react-dom, react-jsx-runtime, wp-api-fetch, wp-data, wp-element, wp-i18n (+ `wp-util`) |
| `src/admin/post.js` | `build/admin-post.js/.css` | `vbb` CPT list/edit | none |

## Editor: component hierarchy

```
registerBlockType('vbb/video-bg')
└─ Edit  (withSelect → device, CPTType, currentPostId)            src/Components/Backend/Edit.js
   ├─ Settings                                                     src/Components/Backend/Settings/Settings.js
   │  ├─ InspectorControls
   │  │  ├─ .bPlInspectorInfo > BBlocksAds                         bpl-tools/Components/Utility
   │  │  ├─ HelpPanel (slug, docsLink)                             bpl-tools
   │  │  ├─ PanelBody "Video Sources" (open)
   │  │  │  ├─ AdvertiseCard                                       bpl-tools/ProControls
   │  │  │  ├─ PanelRow: Label "Responsive Video URLs" + Device    (Device sets the editor preview device)
   │  │  │  ├─ [self, desktop] MP4* / WebM / OGG InlineMediaUpload
   │  │  │  ├─ [youtube] TextControl per device + ToggleControl "Use no-cookie domain"
   │  │  │  └─ [vimeo]   TextControl per device
   │  │  ├─ PanelBody "Poster": InlineMediaUpload Desktop Poster + AdvertiseCard
   │  │  ├─ PanelBody "Audio": AdvertiseCard
   │  │  ├─ PanelBody "Display Conditions": AdvertiseCard
   │  │  └─ AdvertiseCard
   │  └─ BlockControls
   │     ├─ AlignmentToolbar (verticalAlign: flex-start | center | flex-end, custom icons)
   │     └─ AlignmentToolbar (textAlign: left | center | right)
   ├─ ClipBoard (only when post type === 'vbb')                    src/Components/Backend/ClipBoard.js
   └─ div useBlockProps({ id: `block-${clientId}`, className: overlayNoise ? 'vbbOverlayNoise' : '' })
      ├─ Style (<style> for #block-{clientId})                     src/Components/Common/Style.js
      ├─ .vbbPosterLayer (inline background-image: desktop poster)
      ├─ <video.vbbVideoPlayer> (desktop sources only) | <iframe.vbbVideoEmbed>
      ├─ .vbbVideoOverlay (inline overlay custom properties)
      └─ .vbbVideoContent > InnerBlocks(template)
```

### `Edit.js` effects (in order)

| Effect | Deps | Purpose |
|--------|------|---------|
| `tabController()` | `isSelected` | bpl-tools accordion: clicking a `.bPlPanelBody:not(.itemPanelBody)` header closes the other open ones (verified) |
| migration | `videoSources, posterSources, video, poster, bgOverlay` (runs once via `migratedRef`) | copies legacy `video`/`poster` into `videoSources.desktop.mp4`/`posterSources.desktop`; string/missing `bgOverlay` → `{color}`; `setAttributes` only if something changed (makes the post dirty) |
| reload | desktop mp4/webm/ogg, `sourceType` | `video.load()` when sources change |
| playback | `sourceType, startTime, endTime, playbackRate, muted, volume, audioOnClick` | applies rate/muted/volume, start on `loadedmetadata`, segment loop on `timeupdate` |

`pickResponsiveUrl()` / `getDevice()` in Edit.js use `window.innerWidth` of the **admin window**, not the editor's preview device, to
pick the YouTube/Vimeo URL shown on the canvas.

### Settings helpers

- `getVideoUrl(device, format)` — `videoSources[device][format].url`, fallback `video.url` for desktop mp4.
- `updateVideoSource(device, format, url)` — writes `videoSources`; desktop mp4 also writes `video`. Stored objects are
  `{id:null, url, alt:'', title:''}`.
- `getPosterUrl` / `updatePosterSource` — same pattern for posters (`poster` mirror for desktop).
- The `deviceT` prop comes from `core/editor` `getDeviceType()`; in Free only the desktop branch renders fields for self-hosted.

## Editor: Layer system (global filters)

Registered by `src/Layers/index.js` (imported from `src/index.js`). Detailed in [LAYER-SYSTEM.md](LAYER-SYSTEM.md).

| Hook | Namespace | File |
|------|-----------|------|
| `blocks.registerBlockType` | `vbb/layer-attributes` | `layerAttributes.js` |
| `blocks.getSaveContent.extraProps` | `vbb/layer-save-props` | `layerSaveProps.js` |
| `editor.BlockListBlock` | `vbb/layer-editor-props` | `layerSaveProps.js` |
| `editor.BlockEdit` | `vbb/layer-controls` | `LayerControls.js` |

These run for **every block type in the editor**, not only inside sections. They are written to be no-ops for empty `vbbLayer`.

## Editor: Template library

`template-library/index.js`: on `domReady`, if a block-editor shell exists, creates `div.vbbTemplateLibrary`, renders `<TemplateLibrary/>`
once `wp.ajax` exists (polls up to 10 s), and appends it to the first toolbar found among `.editor-document-tools`,
`.editor-header__toolbar`, `.edit-post-header-toolbar`, `.editor-header__center`, `.editor-header`, `.edit-post-header` (re-placed by a
`MutationObserver` on `body` and `wp.data.subscribe`). Verified parent: `.editor-document-tools.edit-post-header-toolbar`.

`TemplateLibrary.js`: renders a lookalike `button.bPlTemplatesButton` until clicked, then mounts `bpl-tools/TemplateLibrary` with
`prefix='vbb'`, `types={['patterns']}`, `perPage={9}`, the four `vbb_*` AJAX actions, `nonce = vbbtemplatenonce`, `isPremium={false}`,
and auto-clicks its button. A capture-phase document click handler turns clicks on `.templateImportBtn.isPro` into a `Modal` with an
`AdvertiseCard` (verified).

## Frontend: `src/view.js`

Imports (bundled into `view.css`/`view.js`): `animate.css` (whole library), `./style.scss`, `./Layers/style.scss`, `./Layers/runtime`.

| Function | Role |
|----------|------|
| `getDevice()` | `≤767` mobile, `≤1024` tablet, else desktop (from `window.innerWidth`) |
| `prefersReducedMotion()` | media query |
| `getYouTubeId`, `getVimeoId`, `getYouTubeEmbed(url, noCookie)`, `getVimeoEmbed(url)` | same rules as the PHP helpers |
| `applyDominantColor(block, posterUrl)` | auto: average colour of the poster on a 16×16 canvas (image loaded with `crossOrigin='anonymous'`) → `--vbb-poster-color`; else `data-poster-color` |
| `applyResponsiveSources(block)` | reduced motion → add `vbbReducedMotion` and stop. Else: poster inline `background-image` (device→desktop), dominant colour, video rate/muted/volume, per-device `<source>` swap (`data-src-{device}` → desktop), `poster` attribute, `load()` on first run or device change, start time, segment loop, audio-on-click handler, iframe `src` rebuilt from `data-{type}-url-{device}` → desktop |
| `initVideoBackgrounds()` | on `window.load`: IntersectionObserver (threshold 0.2) — in view: apply sources + force muted/autoplay/playsinline/loop attributes + `play()`; out of view: `pause()` |
| resize handler | debounced 200 ms: `applyResponsiveSources` for sections in the viewport |

Data attributes read: `posterDesktop/Tablet/Mobile`, `posterAuto`, `posterColor`, `playbackRate`, `muted`, `volume`, `audioOnClick`,
`startTime`, `endTime`, `embedType`, `ytNoCookie`, `youtubeUrlDesktop/Tablet/Mobile`, `vimeoUrlDesktop/Tablet/Mobile`; on `<source>`:
`srcDesktop/Tablet/Mobile`. Written: `video.dataset.vbbInitDone`, `vbbDevice`, `startBound`, `segmentBound`, `block.dataset.audioClickBound`.
`data-video-fit`, `data-focus-x/y` are rendered but not read by JS (CSS uses them via the `<style>`).

## Frontend: `src/Layers/runtime.js`

Independent of the video code; starts on `DOMContentLoaded`. See [LAYER-SYSTEM.md](LAYER-SYSTEM.md#frontend-runtime).

## Admin: dashboard

`src/admin/dashboard.js` → `mount(id, render)` reads `data-info` JSON, renders with `createRoot` (from `react-dom/client`), removes the
attribute. Mounts `App` into `#video-background-block-dashboard` and bpl-tools `DealPage` into `#vbbDeal`.
`App.js`: `HashRouter` routes `/` & `/welcome` (Welcome), `/demos`, `/pricing`, `/feature-comparison` (plans free/pro), `/our-plugins`,
`/settings` (`ajaxAction='vbbSaveUninstallOption'`), `*` → `/welcome`. `Layout.js` nav: Welcome, Demos, Pricing, Feature Comparison,
Settings. Content comes from `src/admin/utils/data.js` (`dashboardInfo`, `dealPageInfo`, `welcomeInfo`, `demoInfo`, `pricingInfo`).

## Admin: CPT list

`src/admin/post.js` defines `window.copyBPlAdminShortcode(id)` (select + `document.execCommand('copy')`, tooltip "Copied Successfully!").

## Shared code from `bpl-tools` (compiled in)

`Components`: `Label`, `BBlocksAds`, `HelpPanel`, `InlineMediaUpload`, `Device`, `Typography`; `ProControls`: `AdvertiseCard`;
`utils/functions`: `tabController`; `utils/getCSS`: `getBackgroundCSS`, `getSpaceCSS`; `utils/options`: `pxUnit`, `perUnit`, `emUnit`;
`TemplateLibrary`; `Admin/*`: `Welcome`, `Demos`, `Pricing`, `FeatureCompare`, `OurPlugins`, `Settings`, `Header`, `DealPage`.
The Typography component pulls the IconLibrary, which is why `build/bpl-icons-*.js` chunks exist.

## Globals used / defined

| Global | Defined by | Used by |
|--------|-----------|---------|
| `vbbtemplatenonce` | inline script (PHP) | `TemplateLibrary.js` |
| `apbAdmin.nonce` | `wp_localize_script` | (license AJAX; not used by any Free route) |
| `window.copyBPlAdminShortcode` | `admin/post.js` | CPT list column `onclick` |
| `vbbpipecheck` | **nobody** | `Layers/utils.js isPremiumActive()` (function unused) |
| `wp.ajax` | `wp-util` | bpl-tools TemplateLibrary / admin Settings |

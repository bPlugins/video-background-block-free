# Hard test: wordpress.org 3.0.1 → 3.0.2 real upgrade (2026-12-15)

**Rai: old user-der content, style, functionality ba UI-te kono regression paoa jayni.** Je parthokko ashche, shob age approve kora fix ba ichchakrito change. Ekta khub rare edge case niche "Jene rakhun"-e ache.

Code: `development` `be09a65` (release zip `video-background-block.zip`, `build/`-er shathe byte-by-byte same). Kono code change kora hoyni.

## Ki korechi

1. wordpress.org theke **asol 3.0.1 zip** fresh download kore `video-background-block` folder-e install o activate korlam.
2. 3.0.1 diyei old-user content toiri korlam:
   - regression kit-er 19 fixture (1.0.x, Pro-saved, YouTube/Vimeo, nested, embed, hostile, layer, Shortcode)
   - **3.0.1-er nijer editor** diye save kora 5 ta "hard" page:
     - 24 ta entry effect
     - 8 ta loop effect, eka ar entry-er pore
     - word-by-word, play every/repeat, counter
     - overlay animation
     - user custom CSS: `--animate-*` override, ar block-er bhitore/baire nijer `animate__` class
   - **3.0.1-er Template Library** diye 30 ta free template import (66 tar moddhe 36 ta Pro, oder content Free-e ashe na)
   - 3.0.1-er moto setting: Google Fonts option nei, "Delete data on uninstall" = on
3. 3.0.1-e shob capture: 21 page × desktop/tablet/mobile + editor, UI, hard measurement.
4. **WordPress update-er moto upgrade:** plugin active rekhe folder-er file 3.0.2 release zip diye replace.
5. 3.0.2-e ekই content abar capture kore 3.0.1-er shathe milalam.
6. Puro test-e `WP_DEBUG_LOG` on rakhlam.

## Result

| Test | Result |
|---|---|
| Upgrade | Plugin active thake, front 200, kono fatal ba notice nei |
| Google Fonts migration | Option nijei `1` hoy (site Roboto use kore), tai font ager motoi load hoy |
| "Delete data on uninstall" setting | `1` theke jay; dashboard "Data deletion is enabled" dekhay |
| Template consent | Ager value-tai thake |
| PHP debug log (3.0.1 + 3.0.2, shob page, editor, admin) | **0 ta line** (probe notice diye prove kora je log kaj kore) |
| Editor-e block validity (21 fixture + 5 hard + 5 template page, mot 380+ block) | **0 invalid**, kono page "unsaved changes" dekhay na |
| Animation CSS, rule by rule (3.0.1 vs 3.0.2 `view.css` ar RTL) | 17 ta keyframe-er bhitorer lekha hubohu same (shudhu `vbb-` naam). `vbb*` keyframe byte-same. Protita `.animate__*` class ar modifier (`infinite`, `repeat-*`, `delay-*`, `fast`/`slow`) same. Baki 51 ta rule same. Bistarito: `css-301-vs-302.txt` |
| Free/Pro/purono version-e jekono effect value | 24 ta value-r (17 animate.css + 7 `vbb*`) protita class ar keyframe 3.0.2-e ache |
| Front-end animation, 282 measurement (`old.json` vs `new.json`) | Animation naam (`X` → `vbb-X`), duration, delay, iteration, visibility, word split, counter same. Shesh opacity same. 10 ta chhoto parthokko shudhu infinite loop alada muhurte sample howar karone |
| Template content | 30 ta template-e 14 ta effect use hoy, shobgulo ache. 3.0.2-er import-o 30/30 safol, poster Media Library-te copy hoy |
| Overlay animation | `vbbOverlayFloat` / `vbbOverlayPulse` chole |
| 3.0.1-e banano Shortcode post | Valid, dirty na. Section-er bhitore block dhuke (TRL-5), section muche fela jay na |
| Apnar draft (page 732, `vbb` 731) | Valid, dirty na |
| Editor warning | 3.0.2-e duita deprecation warning kom (API version 2, toolbar) |

## Je parthokko gulo dekhbe (shob approve kora / ichchakrito)

| Kothay | Ki | Karon |
|---|---|---|
| `multiNested` | Bhitorer section-er height ar video ekhon kaj kore | Fix #1 |
| `kses` | Section-er bhitorer YouTube embed ar form ekhon dekhay | Fix #2 |
| `tabletOnly`, `proVimeo`, `ytTablet` mobile | Phone ekhon tablet-er height, padding, video nay | Fix #4 |
| Onek page-er HTML | `--vbb-poster-color`, attribute-er order, `style`-er sheshe `;`. Computed CSS same | Fix #6 / #2 |
| `badEmbeds`, `hostile` | Bhul URL-e `esc_url` | SEC-3 |
| `layersPro`, `layersFree` | `animationName` `pulse` → `vbb-pulse` | STD-7 |
| Noise overlay | Gradient-er lekha `transparent 0` → `transparent 1px`, browser ekই bhabe draw kore | cssnano |
| Editor Tablet/Mobile | "separate video is a Pro feature" note | Fix #3 |
| Toolbar | "Vertical alignment" tooltip | Fix #15 |
| Template Library, Plugins row, Our Plugins | Connect step, "Opt In" nei, Our Plugins nei | Consent / freemius-lite removal |
| Demos page | 72 ta card-i ache; titles-e "(Pro)", link "Preview" → "Open demo" (notun tab) | RDM-1 / bpl-tools v3 |
| Settings | Notun "Load Google Fonts" card | REM-1 |

Screenshot: 126 tar moddhe 68 ta hubohu same. 10 ta test page publish korar karone theme-er menu boro hoye page 45/86 px lomba hoyeche, tai header bad diye niche theke align kore milano hoyeche (`shots2.txt`). Boro parthokko shudhu fix #1, #2, #4-er page-e. `proYoutube` desktop-e youtube.com player alada obosthay dhora poreche; HTML ar iframe URL byte-by-byte same, abar capture korleo ekই (`yt-side.jpg`), tai eta YouTube-er dik theke.

## Jene rakhun (rare edge case)

- **Block-er baire `animate__` class:** keu jodi section-er **baire** onno block-e nije `animate__animated animate__bounce` class diye thake, 3.0.1-e sheta animate korto, karon plugin pura animate.css global-bhabe load korto. 3.0.2-e sheta ar animate kore na, karon animate.css ekhon shudhu block-er bhitore (STD-7, wordpress.org-er niyom). Block-er bhitore user-er nijer class ekhono kaj kore (test kora). Eta plugin-er feature chilo na, tai shombhabona khub kom.
- **`--animate-duration` override:** site-wide override 3.0.1-eo layer-e kaj korto na, ekhono kore na, tai notun kono parthokko nei.

## Site-er obostha

Test-er shob page, fixture, `vbb` post ar import kora media muche diyechi. 3.0.1-er folder sorie Free plugin abar active korechi. Google Fonts `0`-te ferot, `vbbDeleteDataOnUninstall` muche diyechi, wp-config ager moto, debug.log muche diyechi. Page/post ID list test-er ager list-er hubohu same (24 page, 3 media, 1 `vbb`).

## Files

- `page-diff.txt`: 3.0.1 vs 3.0.2 page diff (kit-er `diff.mjs`)
- `ui-diff.txt`: UI diff
- `shots2.txt`: screenshot pixel diff, header bad diye
- `old.json` / `new.json`: hard measurement
- `tpl-old.json` / `tpl-new.json`: template import
- `last.json`: overlay ar Shortcode/draft editor check
- `css-301-vs-302.txt`: CSS rule-by-rule
- `*-side.jpg`: 3.0.1 (bam) vs 3.0.2 (dan)
- `admin-dashboard-*-before/after.jpg`
- `hard.mjs`, `tpl.mjs`, `csscmp.cjs`: test script

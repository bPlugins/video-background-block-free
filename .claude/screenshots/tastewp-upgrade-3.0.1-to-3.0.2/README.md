# TasteWP: wordpress.org 3.0.1 → 3.0.2 zip upgrade (2026-12-17)

Site: a fresh TasteWP site (WordPress 7.x, Twenty Twenty-Five). No plugin code was changed.

## Ki korechi
1. wordpress.org theke **Video Background Block 3.0.1** install ar activate (Plugins → Add New).
2. 3.0.1 diye test content:
   - regression kit-er 19 ta old-user fixture + 1 ta `vbb` Shortcode post
   - 3.0.1-er nijer editor-e banano 5 ta "hard" page (24 ta entry effect, 8 ta loop, play mode, overlay, nijer `animate__` class)
   - 3.0.1-er Template Library diye 66 ta template load, 30 ta free template import (5 ta page)
3. "Before" capture: 29 page × desktop/tablet/mobile + editor, puro UI, 282 ta animation measurement.
4. `video-background-block.zip` (3.0.2, git HEAD-er hubohu same, 34 file) upload → **Replace current with uploaded**.
5. Same capture abar, tarpor milano. 3.0.2 diye template abar import (Connect-er por). Plugin Check (wordpress.org theke install) chalano.

## Result
| Check | Result |
|---|---|
| Upgrade | "Plugin updated successfully", plugin active ache, version 3.0.2 |
| PHP error (fatal/warning/notice) | 87 ta front view-e 0 ta |
| Editor block validity | 29 ta page-e 0 invalid. `legacy1x` age-o dirty, ekhono dirty (purono, iccha kore rakha) |
| Console error | Same: shudhu bblockswp.com CORS, Vimeo, ar hostile fixture-er fake host |
| Screenshot | 174 tar moddhe 163 ta 1%-er kom parthokko; baki gulo nicher approved fix |
| Animation (282 measurement) | Same. Shudhu loop-er majhkhane opacity-r timing noise |
| Template Library | 3.0.1: 66/30. 3.0.2 (Connect-er por): 66/30, same 14 ta effect |
| Plugin Check | **0 error**, 1 warning (`mismatched_plugin_name`, ager motoi) |

## Je parthokko gulo dekhbe (shob age approve kora)
- `multiNested`: nested section-er video dekhay (#1)
- `kses`: section-er bhitore YouTube embed ar form dekhay (#2)
- `tabletOnly`, `ytTablet`: phone-e tablet-er setting (#4)
- `--vbb-poster-color`, HTML attribute-er order (#6, render clean-up). CSS same
- `badEmbeds`, `hostile`: bhul URL-e `esc_url` (SEC-3). Hostile fake-attack fixture, kono real user content na
- animation-er naam `pulse` → `vbb-pulse` (STD-7). Keyframe same, animation chole
- Editor-e 2 ta purono deprecation warning chole geche
- UI: Template Library-te prothome "Connect" screen; Settings-e "Load Google Fonts" (ei site-e nijei ON, karon Google font use hoy); Demos-e "(Pro)" label; Opt In link nei; Pricing/Feature Comparison-e "Buy/Get Pro" button nei; Shortcodes-e section-er bhitore block add kora jay
- Rare edge case (ager motoi): section-er **baire** nijer `animate__bounce` class ar animate kore na (`custom` page)

## Files
`page-diff.txt`, `ui-diff.txt`, `hard-compare.txt`, `shots.txt`, `pcp-result.txt`, upload ar Connect screenshot.

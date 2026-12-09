# Video Background Block (Free) — Knowledge Base

Verified documentation of the plugin in this folder, written for developers (and Claude sessions) who will change it.
Everything here was checked against the source at commit `2ceea8e` (v3.0.1) **and** in a running WordPress
(Local site `http://plugins.local`, WP 7.2, PHP 8.2.29, Twenty Twenty-Five 1.5) with Playwright on 2026-12-09.

> **The one rule:** existing users' saved content must look and behave exactly as it does today.
> Read [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md) and [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md) before touching any code.

## Read in this order

| # | File | What it answers |
|---|------|-----------------|
| 1 | [PROJECT-OVERVIEW.md](PROJECT-OVERVIEW.md) | What the plugin is, versions, environment, one-page summary |
| 2 | [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md) | **The frozen contract**: markup, classes, CSS, defaults, behaviour old users depend on |
| 3 | [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md) | Do / don't rules and the change checklist |
| 4 | [PLUGIN-ARCHITECTURE.md](PLUGIN-ARCHITECTURE.md) | Architecture map, execution flows, module connections |
| 5 | [COMPLETE-FILE-STRUCTURE.md](COMPLETE-FILE-STRUCTURE.md) | Every file and what it is responsible for |
| 6 | [PHP-ARCHITECTURE.md](PHP-ARCHITECTURE.md) | Every PHP class, function, hook, AJAX action, option |
| 7 | [JAVASCRIPT-ARCHITECTURE.md](JAVASCRIPT-ARCHITECTURE.md) | Every JS entry, component, filter and runtime |
| 8 | [BLOCK-REGISTRATION.md](BLOCK-REGISTRATION.md) | `block.json`, registration, save/render model |
| 9 | [ATTRIBUTES-AND-DEFAULTS.md](ATTRIBUTES-AND-DEFAULTS.md) | Every attribute, default, who reads/writes it, schema history |
| 10 | [EDITOR-ALL-OPTIONS.md](EDITOR-ALL-OPTIONS.md) | Every sidebar/toolbar control, tested in the editor |
| 11 | [LAYER-SYSTEM.md](LAYER-SYSTEM.md) | The `vbbLayer` system (animations, typography, hover/click, position, responsive) |
| 12 | [FRONTEND-ALL-FEATURES.md](FRONTEND-ALL-FEATURES.md) | `render.php` output and `view.js` runtime, tested on the site |
| 13 | [DESIGN-AND-STYLING.md](DESIGN-AND-STYLING.md) | CSS architecture, class names, custom properties, z-index stack |
| 14 | [RESPONSIVE-BEHAVIOR.md](RESPONSIVE-BEHAVIOR.md) | Breakpoints and per-device fallbacks (incl. inconsistencies) |
| 15 | [FREE-PRO-FEATURES.md](FREE-PRO-FEATURES.md) | What Free exposes vs. what Free still renders |
| 16 | [TEMPLATES-AND-ADMIN.md](TEMPLATES-AND-ADMIN.md) | Template library, dashboard, shortcode CPT, deal page, promo banner, Freemius |
| 17 | [BACKWARD-COMPATIBILITY.md](BACKWARD-COMPATIBILITY.md) | Migrations, deprecations, version matrix, how to change things safely |
| 18 | [BUILD-AND-DEPENDENCIES.md](BUILD-AND-DEPENDENCIES.md) | Build pipeline, `bpl-tools`, outputs, i18n, release |
| 19 | [SECURITY-AND-PERFORMANCE.md](SECURITY-AND-PERFORMANCE.md) | Sanitizing/escaping, capabilities, nonces, asset weight |
| 20 | [TESTING-REPORT.md](TESTING-REPORT.md) | What was tested, how, and the results |
| 21 | [KNOWN-ISSUES.md](KNOWN-ISSUES.md) | Every defect/inconsistency found, with evidence and a backward-compat warning |

Supporting material:

- `screenshots/` — editor and frontend captures referenced from the docs.
- `testing/` — the Playwright scripts used for the test pass (see [TESTING-REPORT.md](TESTING-REPORT.md#re-running-the-tests)).

## Five facts you must not forget

1. **The block is dynamic.** `save()` stores only `<InnerBlocks.Content />`; the section wrapper, `<style>`, `<video>`/`<iframe>`
   and overlay are produced by `build/render.php` on every request. A change to `render.php` changes **every existing page** at once.
2. **The Free sidebar exposes very few controls**, but `render.php`/`view.js` honour **every** attribute (YouTube, Vimeo, overlays,
   responsive sources, segment loop, audio…). Content saved by Pro, by templates, or by older versions renders fully in Free.
3. **The layer system (`vbbLayer`) writes classes, `data-vbb-*` attributes and inline custom properties into the saved HTML of
   core blocks.** That output must stay byte-identical for the same attributes or blocks become invalid on reload.
4. **Everything inside a section goes through `wp_kses_post()`.** `<style>`, `<iframe>`, `<form>`, `<input>`, `<script>` inside the
   section are stripped today (nested sections, YouTube embeds and search forms all break — see [KNOWN-ISSUES.md](KNOWN-ISSUES.md)).
5. **Source files are `src/`; WordPress loads `build/`.** `src/render.php` is copied to `build/render.php` by `npm run build`.
   `build/` is committed. Never edit `build/` by hand.

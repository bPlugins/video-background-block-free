/**
 * Keeps this plugin's CSS out of the global namespace (WordPress.org guideline: prefix everything).
 *
 * Runs on the emitted CSS, after minification, like strip-unused-css-rules-plugin.js. Every change
 * keeps what this plugin renders looking and behaving exactly as before:
 *
 * view.css (block style, front end and editor canvas) — from animate.css:
 * - Only the effects a section can use are kept: every effect the Free or the Pro editor ever offered
 *   and every effect the 66 library templates use (KEEP_EFFECTS). The utility classes stay.
 * - Its keyframes get this plugin's prefix (`fadeIn` → `vbb-fadeIn`), and every `animation` /
 *   `animation-name` in the file follows, so a theme's own `@keyframes fadeIn` can no longer
 *   replace ours, and ours never replace the theme's.
 * - Its `.animate__*` rules only match inside a section: `:where(.wp-block-vbb-video-bg) .animate__x`.
 *   `:where()` adds no specificity, so every rule wins and loses exactly as before. The class names
 *   stay, because saved posts contain them (Layers/layerProps.js saves `animate__animated animate__pulse`).
 * - `:root { --animate-duration … }` is dropped; each `var(--animate-…)` carries the same default
 *   as its fallback, so the values are unchanged and nothing is set on <html>.
 *
 * index.css (editor) — from the shared bpl-tools component styles:
 * - The spacing utilities (`.mt20`, `.gap10`, …) only apply inside this plugin's inspector panels and
 *   popovers (`.bPlPanelBody`, `.bPlDropdownPopover`), the only places that use them.
 * - The three core overrides only apply to this plugin's block (or to editors that contain it).
 *
 * template-library.css: `@keyframes slideUp` → `vbb-slideUp`.
 *
 * The shared bpl-tools sources are not changed here (other plugins use them).
 */
const postcss = require('postcss');

// animate.css effects that sections can use. Free and Pro option lists (src/Layers/options.js, every
// version in git) and the templates on templates.bplugins.com use only these; `fadeIn` is also used by
// the Word-by-word runtime (src/Layers/runtime.js).
const KEEP_EFFECTS = [
	'bounce', 'flash', 'headShake', 'pulse', 'swing',
	'bounceIn', 'fadeIn', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'fadeInUp', 'flipInX', 'zoomIn',
	'slideInDown', 'slideInLeft', 'slideInRight', 'slideInUp'
];

// animate.css utility classes (not effects): always kept.
const UTILITY = /^(animated|infinite|repeat-\d|delay-\d+s|faster|fast|slow|slower)$/;

const SECTION = '.wp-block-vbb-video-bg';
const OWN_SCOPE = /\.vbb-layer|\.vbb-word|\.wp-block-vbb-video-bg/;
const VAR_DEFAULTS = { '--animate-duration': '1s', '--animate-delay': '1s', '--animate-repeat': '1' };

const EDITOR_PANELS = ':where(.bPlPanelBody,.bPlDropdownPopover)';
const SPACING_UTILITY = /^\.(gap|mt|mb|ml|mr)\d+$/;
const EDITOR_OVERRIDES = {
	'.edit-post-visual-editor .editor-styles-wrapper': [`.edit-post-visual-editor .editor-styles-wrapper:has(${SECTION})`],
	'.block-editor-block-list__block[data-align=full]': [`.block-editor-block-list__block${SECTION}[data-align=full]`, `${SECTION} .block-editor-block-list__block[data-align=full]`],
	'.wp-block[data-align=full]': [`.wp-block${SECTION}[data-align=full]`, `${SECTION} .wp-block[data-align=full]`],
	'.components-button.has-icon .dashicon': [`${EDITOR_PANELS} .components-button.has-icon .dashicon`]
};

const inKeyframes = node => node.parent && 'atrule' === node.parent.type && /keyframes$/i.test(node.parent.name);

/** Renames keyframes (old name → new name) and every animation reference to them in the same file. */
const renameKeyframes = (root, rename) => {
	root.walkAtRules(/keyframes$/i, at => {
		if (rename(at.params)) at.params = rename(at.params);
	});
	root.walkDecls(/^(-webkit-)?animation(-name)?$/i, decl => {
		decl.value = decl.value.split(',').map(part => part.replace(/[A-Za-z_][\w-]*/g, word => rename(word) || word)).join(',');
	});
};

const processView = root => {
	const effectOf = cls => {
		const m = /^\.animate__([A-Za-z][\w-]*)$/.exec(cls);
		return m && !UTILITY.test(m[1]) ? m[1] : null;
	};
	const unusedEffect = name => name && !/^vbb/.test(name) && !KEEP_EFFECTS.includes(name);

	// 1. Drop the effects no section can use.
	root.walkRules(rule => {
		if (inKeyframes(rule)) return;
		const keep = rule.selectors.filter(sel => {
			const classes = sel.match(/\.animate__[A-Za-z][\w-]*/g) || [];
			return !classes.some(cls => unusedEffect(effectOf(cls)));
		});
		if (!keep.length) rule.remove();
		else if (keep.length !== rule.selectors.length) rule.selectors = keep;
	});
	root.walkAtRules(/keyframes$/i, at => {
		if (unusedEffect(at.params)) at.remove();
	});

	// 2. Prefix the remaining animate.css keyframes.
	const names = new Set();
	root.walkAtRules(/keyframes$/i, at => {
		if (!/^vbb/i.test(at.params)) names.add(at.params);
	});
	renameKeyframes(root, name => (names.has(name) ? `vbb-${name}` : null));

	// 3. Scope the animate.css classes to sections, and 4. drop the :root variables.
	root.walkRules(rule => {
		if (inKeyframes(rule)) return;
		if (rule.selectors.every(sel => ':root' === sel.trim()) && rule.nodes.every(d => 'decl' === d.type && d.prop.startsWith('--animate-'))) {
			rule.remove();
			return;
		}
		rule.selectors = rule.selectors.map(sel => (/\.animate__/.test(sel) && !OWN_SCOPE.test(sel) ? `:where(${SECTION}) ${sel.trim()}` : sel));
	});
	root.walkDecls(decl => {
		decl.value = decl.value.replace(/var\(\s*(--animate-(?:duration|delay|repeat))\s*\)/g, (all, name) => `var(${name},${VAR_DEFAULTS[name]})`);
	});
};

const processEditor = root => {
	root.walkRules(rule => {
		if (inKeyframes(rule)) return;
		const selectors = [];
		rule.selectors.forEach(sel => {
			const s = sel.trim().replace(/\[data-align=["']?full["']?\]/, '[data-align=full]');
			if (SPACING_UTILITY.test(s)) selectors.push(`${EDITOR_PANELS} ${s}`);
			else if (EDITOR_OVERRIDES[s]) selectors.push(...EDITOR_OVERRIDES[s]);
			else selectors.push(sel);
		});
		rule.selectors = selectors;
	});
};

const processTemplateLibrary = root => {
	renameKeyframes(root, name => ('slideUp' === name ? 'vbb-slideUp' : null));
};

const PROCESSORS = [
	[/^view(-rtl)?\.css$/, processView],
	[/^index(-rtl)?\.css$/, processEditor],
	[/^template-library(-rtl)?\.css$/, processTemplateLibrary]
];

class ScopeGlobalCssPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('ScopeGlobalCssPlugin', compilation => {
			compilation.hooks.processAssets.tap(
				{ name: 'ScopeGlobalCssPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE },
				assets => {
					Object.keys(assets).forEach(name => {
						const match = PROCESSORS.find(([test]) => test.test(name));
						if (!match) return;
						const css = assets[name].source().toString();
						const root = postcss.parse(css);
						match[1](root);
						const out = root.toString();
						if (out !== css) compilation.updateAsset(name, new sources.RawSource(out));
					});
				}
			);
		});
	}
}

module.exports = ScopeGlobalCssPlugin;

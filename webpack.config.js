const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const path = require('path');
const webpack = require('webpack');
const StripUnusedCssRulesPlugin = require('./build-tools/strip-unused-css-rules-plugin');
const ScopeGlobalCssPlugin = require('./build-tools/scope-global-css-plugin');

// The *-rtl.css files are kept on purpose: WordPress loads view-rtl.css / index-rtl.css on right-to-left sites.
const plugins = defaultConfig.plugins;

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/admin/dashboard.js',
		'admin-post': './src/admin/post.js',
		'template-library': './src/template-library/index.js'
	} ,
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules,
			// No "Our Plugins" link in the bpl-tools free Header (the Our Plugins page was removed)
			{
				test: /bpl-tools[\\/]Admin[\\/]Header[\\/]Free\.js$/,
				enforce: 'pre',
				use: [require.resolve('./build-tools/no-our-plugins-loader.js')]
			},
			// Pricing and Feature Comparison use the bundled product data instead of fetching it from api.bplugins.com
			{
				test: /bpl-tools[\\/]Admin[\\/](Pricing|FeatureCompare)[\\/]index\.js$/,
				enforce: 'pre',
				use: [require.resolve('./build-tools/bundled-product-loader.js')]
			},
			// Free edition of the bpl-tools components this plugin renders: the never-passed `isPremium` prop becomes `false`
			{
				test: /bpl-tools[\\/](Admin[\\/]Welcome[\\/](Overview[\\/])?index|ProControls[\\/]AdvertiseCard[\\/]index)\.js$/,
				enforce: 'pre',
				use: [require.resolve('./build-tools/free-edition-loader.js')]
			},
			// Give the bpl-tools gettext calls this plugin's text domain
			{
				test: /\.js$/,
				include: [path.resolve(__dirname, 'src'), path.resolve(__dirname, '../bpl-tools')],
				exclude: /node_modules/,
				enforce: 'pre',
				use: [{
					loader: path.resolve(__dirname, 'build-tools/bpl-tools-i18n-loader.js'),
					options: {
						domain: 'video-background-block'
					}
				}]
			}
		]
	},
	plugins: [
		...plugins,
		new ESLintPlugin({
			configType: 'eslintrc'
		}),
		// Drop CSS rules for classes this plugin never renders (`.labelPro`, `.planBadge.isPro`, `.linkButton`)
		new StripUnusedCssRulesPlugin(),
		// Prefix or scope the global CSS names: animate.css keyframes and classes (view.css), the bpl-tools utility classes
		// and core editor overrides (index.css), @keyframes slideUp (template-library.css)
		new ScopeGlobalCssPlugin(),
		// The block never renders the bpl-tools Ace code editor: build it as an empty component (keeps Ace and its remote URL strings out of build/)
		new webpack.NormalModuleReplacementPlugin(
			/bpl-tools[\\/]Components[\\/]CustomCodeEditor[\\/]CustomCodeEditor\.js$/,
			path.resolve(__dirname, 'build-tools/stub-custom-code-editor.js')
		),
		// The block never renders the bpl-tools icon picker: build it as an empty component (no build/bpl-icons-*.js files)
		new webpack.NormalModuleReplacementPlugin(
			/bpl-tools[\\/]Components[\\/]IconLibrary[\\/]IconLibrary\.js$/,
			path.resolve(__dirname, 'build-tools/stub-icon-library.js')
		),
		// Add a direct-access guard to the generated build/*.asset.php files (WordPress includes them with ABSPATH defined)
		{
			apply(compiler) {
				const { Compilation, sources } = compiler.webpack;
				compiler.hooks.thisCompilation.tap('VbbAssetPhpGuard', compilation => {
					compilation.hooks.processAssets.tap({ name: 'VbbAssetPhpGuard', stage: Compilation.PROCESS_ASSETS_STAGE_REPORT }, assets => {
						Object.keys(assets).filter(file => /\.asset\.php$/.test(file)).forEach(file => {
							const src = assets[file].source().toString();
							if (src.startsWith('<?php return ')) {
								compilation.updateAsset(file, new sources.RawSource(src.replace('<?php return ', "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } return ")));
							}
						});
					});
				});
			}
		}
	],
	// No splitChunks here on purpose: every stylesheet of an entry stays in that entry's CSS file (block.json names them).
	optimization: {
		minimizer: [
			// Keep third-party license comments inside the bundles instead of writing separate *.LICENSE.txt files
			new TerserPlugin({
				exclude: /^admin-dashboard\.js$/,
				extractComments: false,
				terserOptions: {
					format: {
						comments: /@license|@preserve|^!/i
					}
				}
			}),
			// admin-dashboard.js: same, but functions that take arguments are not inlined. Inlined, react-router's
			// `dedupe(h)` becomes `(f=h,[...new Set(f)])`, which the gettext parser of `wp i18n make-pot` (and so
			// translate.wordpress.org) cannot read, and none of the dashboard strings reach the .pot file.
			new TerserPlugin({
				include: /^admin-dashboard\.js$/,
				extractComments: false,
				terserOptions: {
					compress: {
						inline: 1
					},
					format: {
						comments: /@license|@preserve|^!/i
					}
				}
			})
		]
	}
};

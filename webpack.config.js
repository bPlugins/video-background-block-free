const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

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
	plugins: [
		...plugins,
		new ESLintPlugin({
			configType: 'eslintrc'
		})
	],
	optimization: {}
};

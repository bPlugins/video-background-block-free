/**
 * Webpack pre-loader for the bpl-tools dashboard components Admin/Pricing and Admin/FeatureCompare.
 *
 * Those components fetch the plan prices and features from api.bplugins.com when the page opens.
 * WordPress.org does not allow that request without opt-in, so this plugin bundles the data
 * (src/admin/utils/product-20161.json) and this loader replaces the fetch() call with
 * src/admin/utils/bundledProduct.js, which returns the bundled data as a fetch() Response.
 * The pages show the same content; nothing is requested from api.bplugins.com.
 * The shared bpl-tools files are not changed (other products use them).
 *
 * The build fails if a component no longer has exactly one such fetch() call, so a bpl-tools change
 * is noticed instead of being half-applied.
 */
'use strict';

const path = require('path');

const FETCH = /fetch\(\s*`https:\/\/api\.bplugins\.com\/wp-json\/bpl\/v1\/products\/\$\{\s*([A-Za-z_$][\w$]*)\s*\}`\s*,\s*\{[^{}]*\}\s*\)/g;
const HELPER = path.resolve(__dirname, '../src/admin/utils/bundledProduct.js').replace(/\\/g, '/');

module.exports = function bundledProductLoader(source) {
	const found = source.match(FETCH) || [];

	if (1 !== found.length) {
		throw new Error(`bundled-product-loader: expected one api.bplugins.com fetch() in ${this.resourcePath}, found ${found.length}`);
	}

	const replaced = source.replace(FETCH, 'vbbBundledProduct( $1 )');

	// Relative to the component, so no local folder path ends up in the build
	let helper = path.relative(path.dirname(this.resourcePath), HELPER).replace(/\\/g, '/');
	if (!helper.startsWith('.')) helper = `./${helper}`;

	return `import vbbBundledProduct from ${JSON.stringify(helper)};\n${replaced}`;
};

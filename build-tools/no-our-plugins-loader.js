/**
 * Webpack pre-loader for ../bpl-tools/Admin/Header/Free.js (the free dashboard header, src/admin/Components/Layout.js).
 *
 * The header shows an "Our Plugins" link (to the #our-plugins page, which listed other bPlugins plugins from
 * api.wordpress.org and could install and activate them) when the `displayOurPlugins` prop is true. This plugin
 * removed that page and no longer passes the prop. Here `props.displayOurPlugins` becomes `false`, so the minifier
 * drops the link from the build. bpl-tools itself is not changed.
 *
 * The build fails if `props.displayOurPlugins` is not found exactly once, so a bpl-tools change is noticed.
 */
'use strict';

const USE = /\bprops\.displayOurPlugins\b/g;

module.exports = function noOurPluginsLoader(source) {
	const found = source.match(USE) || [];

	if (1 !== found.length) {
		throw new Error(`no-our-plugins-loader: expected props.displayOurPlugins once in ${this.resourcePath}, found ${found.length}`);
	}

	return source.replace(USE, 'false');
};

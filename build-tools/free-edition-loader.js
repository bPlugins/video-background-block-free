/**
 * Webpack pre-loader for the bpl-tools components that have a Pro-edition switch and that this free plugin
 * renders: Admin/Welcome, Admin/Welcome/Overview and ProControls/AdvertiseCard.
 *
 * These components read an `isPremium` prop to show the Pro edition (no "Upgrade" panels, a "Pro Plan" badge,
 * the support card). This free plugin never passes that prop, so it is always undefined (or its default `false`)
 * and the free edition is shown. Here the prop is taken out of the destructuring and every other use becomes
 * `false`; the minifier then drops the Pro-edition branches, so the free build has no `isPremium` code
 * (WordPress.org review: no Pro code in the free plugin). What the dashboard and the editor show does not change.
 * bpl-tools itself is not changed here (other products use it).
 *
 * The build fails if a component no longer destructures `isPremium` exactly once, so a bpl-tools change is
 * noticed instead of being half-applied.
 */
'use strict';

// `{ isPremium, …` or `, isPremium = false, …`
const DESTRUCTURED = /([{,]\s*)isPremium(?:\s*=\s*false)?\s*,\s*/g;

module.exports = function freeEditionLoader(source) {
	const found = source.match(DESTRUCTURED) || [];

	if (1 !== found.length) {
		throw new Error(`free-edition-loader: expected isPremium to be destructured once in ${this.resourcePath}, found ${found.length}`);
	}

	return source.replace(DESTRUCTURED, '$1').replace(/\bisPremium\b/g, 'false');
};

/**
 * Plan prices and features for the dashboard Pricing and Feature Comparison pages, bundled with the
 * plugin so that these pages make no request to an external server (WordPress.org guidelines 7 and 9).
 *
 * The bpl-tools components fetch this data from api.bplugins.com. At build time
 * build-tools/bundled-product-loader.js replaces that fetch() call with this function, which returns the
 * bundled data in the same shape as a fetch() Response, so the pages show the same content.
 * product-20161.json is the id, slug, title and plans of the API response (the only fields those pages read),
 * copied on 2026-12-14. Prices and ids are unchanged. The free plan's "Video Overlay Color", "Section Height Control" and
 * "Section Padding Settings" rows were removed from both plans: the free editor has no overlay, height or padding controls,
 * and the Pro rows "Overlay Color & Gradient" and "Min Height & Padding Controls" already list them (WordPress.org review RDM-1).
 * To update the prices or features, copy the same fields of a new API response and remove those rows again.
 */
import product from './product-20161.json';

const bundledProduct = (productId) => {
	const found = parseInt(productId, 10) === parseInt(product.id, 10);

	return Promise.resolve({
		ok: found,
		status: found ? 200 : 404,
		statusText: found ? 'OK' : 'Not Found',
		// A fresh copy each time, like a new response.
		json: () => Promise.resolve(JSON.parse(JSON.stringify(product)))
	});
};

export default bundledProduct;

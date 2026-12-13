// Deletes everything fixtures.mjs created (pages titled "VBB TEST", the shortcode post, test media) and prints
// what is left on the site. Usage: node cleanup.mjs
import fs from 'fs';
import { launch, login, rest, BASE, STATE, readJSON } from './lib.mjs';

const st = readJSON(STATE, { pages: {}, media: {} });
const b = await launch();
const { page, nonce } = await login(b);
const out = [];
const found = [];
for (const status of ['publish', 'draft', 'trash', 'private']) {
	const r = await rest(page, nonce, 'GET', `/wp/v2/pages?search=VBB%20TEST&per_page=100&status=${status}&_fields=id,title`);
	if (Array.isArray(r)) found.push(...r.filter(p => /^VBB TEST/.test(p.title?.rendered || '')));
}
const ids = new Set([...Object.values(st.pages || {}), ...found.map(p => p.id)]);
for (const id of ids) { const r = await rest(page, nonce, 'DELETE', `/wp/v2/pages/${id}?force=true`); out.push(['page', id, r.deleted ?? r.code]); }
if (st.vbb) { const v = await rest(page, nonce, 'DELETE', `/wp/v2/vbb/${st.vbb}?force=true`); out.push(['vbb', st.vbb, v.deleted ?? v.code]); }
for (const m of Object.values(st.media || {})) { const r = await rest(page, nonce, 'DELETE', `/wp/v2/media/${m.id}?force=true`); out.push(['media', m.id, r.deleted ?? r.code]); }
const left = await rest(page, nonce, 'GET', '/wp/v2/media?search=vbbtest&per_page=100&_fields=id');
for (const m of Array.isArray(left) ? left : []) { const r = await rest(page, nonce, 'DELETE', `/wp/v2/media/${m.id}?force=true`); out.push(['media-extra', m.id, r.deleted ?? r.code]); }
const counts = {};
for (const t of ['pages', 'posts', 'media', 'vbb']) { const r = await page.request.get(`${BASE}/wp-json/wp/v2/${t}?per_page=1&status=any`, { headers: { 'X-WP-Nonce': nonce } }); counts[t] = r.headers()['x-wp-total']; }
fs.rmSync(STATE, { force: true });
console.log(JSON.stringify({ out, counts }));
await b.close();

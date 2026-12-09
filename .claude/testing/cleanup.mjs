import { launch, login, rest } from './lib.mjs';
const browser = await launch();
const { page, nonce } = await login(browser);
const out = [];
for (const status of ['draft', 'publish', 'auto-draft', 'private', 'trash']) {
  const pages = await rest(page, nonce, 'GET', `/wp/v2/pages?per_page=100&status=${status}&search=VBB%20TEST&_fields=id,title,status`);
  if (Array.isArray(pages)) for (const p of pages) if (/VBB TEST/.test(p.title.rendered)) { const r = await rest(page, nonce, 'DELETE', `/wp/v2/pages/${p.id}?force=true`); out.push(['page', p.id, p.title.rendered, r.deleted]); }
}
const vbb = await rest(page, nonce, 'GET', `/wp/v2/vbb?per_page=100&status=publish,draft&_fields=id,title`);
if (Array.isArray(vbb)) for (const p of vbb) if (/VBB TEST/.test(p.title.rendered)) { const r = await rest(page, nonce, 'DELETE', `/wp/v2/vbb/${p.id}?force=true`); out.push(['vbb', p.id, r.deleted]); }
const media = await rest(page, nonce, 'GET', `/wp/v2/media?per_page=100&search=vbbtest&_fields=id,source_url`);
for (const m of media) { const r = await rest(page, nonce, 'DELETE', `/wp/v2/media/${m.id}?force=true`); out.push(['media', m.id, m.source_url.split('/').pop(), r.deleted]); }
const recent = await rest(page, nonce, 'GET', `/wp/v2/media?per_page=20&after=2026-12-09T00:00:00&_fields=id,source_url`);
console.log(out.map(o => o.join(' ')).join('\n'));
console.log('media still uploaded today:', JSON.stringify(recent));
const left = await rest(page, nonce, 'GET', `/wp/v2/pages?per_page=100&status=draft,publish,private&_fields=id,title`);
console.log('remaining pages:', JSON.stringify(left.map(p => p.id + ':' + p.title.rendered)));
await browser.close();

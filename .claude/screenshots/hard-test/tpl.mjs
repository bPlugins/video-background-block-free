// Import every free template with the INSTALLED version's own AJAX and save them as pages.
// Usage: node tpl.mjs old|new   (old = 3.0.1 names, new = 3.0.2 names). Adds the pages to hard-state.json.
import fs from 'fs';
const KIT = 'd:/Local/plugins/app/public/wp-content/plugins/video-background-block-free/.claude/testing/regression/';
const { launch, login, rest, openEditor, BASE } = await import('file:///' + KIT + 'lib.mjs');
const H = 'C:/Users/shiha/AppData/Local/Temp/claude/s/091418756704/scratchpad/hard/';
const which = process.argv[2];
const b = await launch();
const { page, nonce } = await login(b);
const scratch = await rest(page, nonce, 'POST', '/wp/v2/pages', { title: 'VBB HARD tpl scratch', status: 'draft', content: '' });
await openEditor(page, scratch.id);
const res = await page.evaluate(async which => {
	const n = 'old' === which ? vbbtemplatenonce : window.videoBackgroundBlockTemplateLibrary.nonce;
	const pre = 'old' === which ? 'vbb_' : 'video_background_block_';
	const ajax = async data => {
		const fd = new FormData();
		Object.entries(data).forEach(([k, v]) => fd.append(k, v));
		const r = await fetch(window.ajaxurl || '/wp-admin/admin-ajax.php', { method: 'POST', body: fd, credentials: 'same-origin' });
		const t = await r.text();
		try { return JSON.parse(t); } catch (e) { return { raw: t.slice(0, 200), status: r.status }; }
	};
	const all = [];
	for (let p = 1; p <= 3; p++) {
		const r = await ajax({ action: pre + 'templates', _wpnonce: n, type: 'patterns', category: 'all', pageNumber: p, perPage: 50 });
		const list = r?.data?.patterns || r?.data?.data || r?.data || [];
		const arr = Array.isArray(list) ? list : (list.patterns || []);
		if (!arr.length) { all.push({ debug: JSON.stringify(r).slice(0, 300) }); break; }
		all.push(...arr);
		if (arr.length < 50) break;
	}
	const items = all.filter(x => x.ID);
	const out = [];
	for (const t of items) {
		const title = (t.title?.rendered || t.title || '').toString();
		if (!t.original_content) { out.push({ id: t.ID, title, empty: true }); continue; }
		const imp = await ajax({ action: pre + 'template_import', _wpnonce: n, original_content: t.original_content });
		const content = typeof imp?.data === 'string' ? imp.data : (imp?.data?.content || '');
		out.push({ id: t.ID, title, ok: !!imp?.success, len: content.length, content });
	}
	return { total: items.length, debug: all.filter(x => x.debug), out };
}, which);
await rest(page, nonce, 'DELETE', `/wp/v2/pages/${scratch.id}?force=true`);
const ok = res.out.filter(x => x.ok && x.len);
const effects = new Set();
for (const t of ok) for (const m of t.content.matchAll(/"effect":"([A-Za-z0-9]+)"/g)) effects.add(m[1]);
const st = JSON.parse(fs.readFileSync(H + 'hard-state.json', 'utf8'));
// 6 templates per page keeps each page a sensible size.
for (let i = 0; i < ok.length; i += 6) {
	const content = ok.slice(i, i + 6).map(t => t.content).join('\n\n');
	const k = `tpl${which}${i / 6 + 1}`;
	st.pages[k] = (await rest(page, nonce, 'POST', '/wp/v2/pages', { title: `VBB HARD ${k}`, status: 'publish', content })).id;
}
fs.writeFileSync(H + 'hard-state.json', JSON.stringify(st, null, 1));
fs.writeFileSync(H + `tpl-${which}.json`, JSON.stringify({ total: res.total, debug: res.debug, imported: ok.length, empty: res.out.filter(x => x.empty).length, failed: res.out.filter(x => !x.empty && !(x.ok && x.len)).map(x => x.title), effects: [...effects], titles: ok.map(x => x.title) }, null, 1));
console.log(JSON.stringify({ total: res.total, imported: ok.length, empty: res.out.filter(x => x.empty).length, effects: [...effects], debug: res.debug }));
await b.close();

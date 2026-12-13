// Records the plugin's UI: every inspector panel of the section block (per preview device), the layer panels of an
// inner block, the block toolbar, the Template Library modal, every admin dashboard page, the Shortcodes screens
// and the Plugins-row links. Usage: node ui.mjs <label>
// Writes <WORK>/ui-<label>.json (labels/texts, diff with ui-diff.mjs) and screenshots in <WORK>/ui-<label>/.
// Creates one draft page "VBB TEST ui" and deletes it at the end.
import fs from 'fs';
import { launch, login, rest, openEditor, BASE, WORK, writeJSON } from './lib.mjs';

const label = process.argv[2];
if (!label) throw new Error('usage: node ui.mjs <label>');
const DIR = `${WORK}ui-${label}/`;
fs.mkdirSync(DIR, { recursive: true });
const out = { editor: {}, layers: {}, toolbar: {}, library: {}, admin: {}, logs: [] };

const b = await launch();
const { page, nonce } = await login(b, { width: 1600, height: 1100 });
page.on('dialog', d => d.accept().catch(() => {}));
page.on('console', m => { if (['error', 'warning'].includes(m.type())) out.logs.push(`${m.type()}: ${m.text().slice(0, 160)}`); });
const shot = name => page.screenshot({ path: DIR + name + '.png' });

// Opens the sidebar's panels one at a time (the plugin's panels are an accordion: opening one closes the others),
// records each panel's texts and controls, and screenshots it.
const walkPanels = async prefix => {
	const sel = '.interface-complementary-area .components-panel__body, .editor-sidebar .components-panel__body';
	const n = await page.evaluate(s => document.querySelectorAll(s).length, sel);
	const res = [];
	for (let i = 0; i < n; i++) {
		await page.evaluate(([s, i]) => {
			const p = document.querySelectorAll(s)[i];
			if (p && !p.classList.contains('is-opened')) p.querySelector('.components-panel__body-title button')?.click();
		}, [sel, i]);
		await page.waitForTimeout(700);
		const r = await page.evaluate(([s, i]) => {
			const p = document.querySelectorAll(s)[i];
			if (!p) return null;
			const txt = el => (el?.textContent || '').replace(/\s+/g, ' ').trim();
			p.scrollIntoView({ block: 'start' });
			return {
				title: txt(p.querySelector('.components-panel__body-title')),
				controls: [...p.querySelectorAll('label, .components-base-control__label, legend, button[aria-label], h3, h4, p, select, input, textarea, [role=radio], [role=tab]')]
					.map(e => e.tagName === 'INPUT' ? `input[${e.type}]=${e.type === 'checkbox' || e.type === 'radio' ? e.checked : e.value}` : e.tagName === 'SELECT' ? `select=${e.value} (${[...e.options].map(o => o.value).join('|')})` : e.getAttribute('aria-label') ? `[${e.getAttribute('aria-label')}${e.getAttribute('aria-checked') === 'true' || e.getAttribute('aria-pressed') === 'true' ? ' ✓' : ''}]` : txt(e))
					.filter(Boolean).filter((v, i, a) => a.indexOf(v) === i)
			};
		}, [sel, i]);
		if (!r) continue;
		res.push(r);
		await page.waitForTimeout(200);
		await shot(`${prefix}-${String(i).padStart(2, '0')}-${r.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase().slice(0, 30)}`);
	}
	return res;
};

// ---- Editor: section block ----
const pg = await rest(page, nonce, 'POST', '/wp/v2/pages', { title: 'VBB TEST ui', status: 'draft', content: '' });
await openEditor(page, pg.id);
await page.evaluate(async () => {
	wp.data.dispatch('core/block-editor').resetBlocks([wp.blocks.createBlock('vbb/video-bg')]);
	await new Promise(r => setTimeout(r, 2000));
	const [sec] = wp.data.select('core/block-editor').getBlocks();
	wp.data.dispatch('core/block-editor').selectBlock(sec.clientId);
	wp.data.dispatch('core/interface').enableComplementaryArea('core', 'edit-post/block');
});
await page.waitForTimeout(2500);
for (const dev of ['Desktop', 'Tablet', 'Mobile']) {
	await page.evaluate(d => wp.data.dispatch('core/editor').setDeviceType(d), dev);
	await page.waitForTimeout(1500);
	out.editor[dev] = await walkPanels(`section-${dev.toLowerCase()}`);
}
await page.evaluate(() => wp.data.dispatch('core/editor').setDeviceType('Desktop'));
await page.waitForTimeout(1200);

// Block toolbar of the section.
out.toolbar.section = await page.evaluate(() => [...document.querySelectorAll('.block-editor-block-toolbar button, .block-editor-block-toolbar [role=button]')].map(b => b.getAttribute('aria-label') || b.textContent.trim()).filter(Boolean));
await page.screenshot({ path: DIR + 'section-toolbar.png', clip: { x: 0, y: 0, width: 1600, height: 220 } });
// Header buttons added by the plugin (Template Library).
out.toolbar.header = await page.evaluate(() => [...document.querySelectorAll('.editor-header button, .edit-post-header button')].map(b => b.getAttribute('aria-label') || b.textContent.trim()).filter(Boolean));

// ---- Editor: layer panels of an inner block ----
for (const name of ['core/heading', 'core/paragraph', 'core/buttons', 'core/button']) {
	const ok = await page.evaluate(n => {
		const all = []; const walk = bs => bs.forEach(x => { all.push(x); walk(x.innerBlocks); }); walk(wp.data.select('core/block-editor').getBlocks());
		const blk = all.find(x => x.name === n);
		if (!blk) return false;
		wp.data.dispatch('core/block-editor').selectBlock(blk.clientId);
		return true;
	}, name);
	if (!ok) continue;
	await page.waitForTimeout(1500);
	// Layer panels can sit in the Settings or the Styles tab.
	const tabs = await page.evaluate(() => [...document.querySelectorAll('.block-editor-block-inspector [role=tab]')].map(t => t.getAttribute('aria-label') || t.textContent.trim()));
	out.layers[name] = { tabs: tabs.length ? tabs : ['(no tabs)'] };
	for (const t of tabs.length ? tabs : [null]) {
		if (t) await page.evaluate(tt => [...document.querySelectorAll('.block-editor-block-inspector [role=tab]')].find(x => (x.getAttribute('aria-label') || x.textContent.trim()) === tt)?.click(), t);
		await page.waitForTimeout(800);
		out.layers[name][t || 'all'] = await walkPanels(`layer-${name.replace('/', '-')}-${(t || 'all').replace(/\s+/g, '').toLowerCase()}`);
	}
}

// ---- Template Library modal ----
const libBtn = page.getByRole('button', { name: 'Video Background Templates' }).first();
if (await libBtn.count()) {
	await libBtn.click().catch(() => {});
	await page.waitForTimeout(3000);
	out.library = await page.evaluate(() => { const m = [...document.querySelectorAll('.components-modal__frame, [role=dialog]')].pop(); return m ? (m.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 1500) : 'no modal'; });
	await shot('template-library');
	await page.keyboard.press('Escape').catch(() => {});
} else out.library = 'button not found';

await rest(page, nonce, 'DELETE', `/wp/v2/pages/${pg.id}?force=true`);

// ---- Admin screens ----
const adminText = () => page.evaluate(() => {
	const root = document.querySelector('#wpbody-content');
	const txt = el => (el?.textContent || '').replace(/\s+/g, ' ').trim();
	return {
		headings: [...root.querySelectorAll('h1, h2, h3')].map(txt).filter(Boolean).slice(0, 40),
		nav: [...root.querySelectorAll('nav a, [role=tab], .nav-tab')].map(a => txt(a) + (a.getAttribute('href') ? ' → ' + a.getAttribute('href').replace(/^.*\/wp-admin\//, '') : '')).filter(Boolean),
		controls: [...root.querySelectorAll('button, label, input[type=checkbox], a.button')].map(e => e.tagName === 'INPUT' ? `checkbox=${e.checked}` : txt(e) || e.getAttribute('aria-label')).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).slice(0, 80)
	};
});
await page.goto(`${BASE}/wp-admin/admin.php?page=video-background-block-dashboard`);
await page.waitForTimeout(4000);
const routes = await page.evaluate(() => [...new Set([...document.querySelectorAll('#wpbody-content a[href*="#/"]')].map(a => a.getAttribute('href').replace(/^.*#/, '#')))]);
out.admin.routes = routes;
for (const r of ['#/', ...routes.filter(x => x !== '#/')]) {
	await page.goto(`${BASE}/wp-admin/admin.php?page=video-background-block-dashboard${r}`);
	await page.waitForTimeout(4500);
	out.admin['dashboard' + r] = await adminText();
	await page.screenshot({ path: DIR + 'admin-dashboard' + r.replace(/[#/]+/g, '-').replace(/-$/, '') + '.png', fullPage: true });
}
out.admin.menu = await page.evaluate(() => [...document.querySelectorAll('#adminmenu li')].filter(li => /video|vbb/i.test(li.innerHTML)).map(li => li.textContent.replace(/\s+/g, ' ').trim()));
for (const [k, url] of [['shortcodes-list', 'edit.php?post_type=vbb'], ['shortcodes-new', 'post-new.php?post_type=vbb'], ['plugins', 'plugins.php']]) {
	await page.goto(`${BASE}/wp-admin/${url}`);
	await page.waitForTimeout(k === 'shortcodes-new' ? 6000 : 2500);
	if (k === 'shortcodes-new') {
		out.admin[k] = await page.evaluate(() => {
			const blocks = window.wp?.data?.select('core/block-editor')?.getBlocks?.() || [];
			const be = wp.data.select('core/block-editor');
			return { postId: wp.data.select('core/editor').getCurrentPostId(), blocks: blocks.map(x => x.name), innerBlocks: blocks[0]?.innerBlocks.map(x => x.name) || [], templateLock: be.getTemplateLock?.() ?? null, sectionLock: blocks[0] ? be.getTemplateLock(blocks[0].clientId) ?? null : null, canInsertParagraphInside: blocks[0] ? be.canInsertBlockType('core/paragraph', blocks[0].clientId) : null };
		}).catch(e => ({ error: e.message }));
		// Opening "Add New" creates an auto-draft; remove it again.
		if (out.admin[k]?.postId) await rest(page, nonce, 'DELETE', `/wp/v2/vbb/${out.admin[k].postId}?force=true`).catch(() => {});
		delete out.admin[k]?.postId;
		await page.keyboard.press('Escape').catch(() => {});
	} else if (k === 'plugins') {
		out.admin[k] = await page.evaluate(() => { const row = [...document.querySelectorAll('tr[data-slug]')].find(r => /video-background/.test(r.dataset.slug)); return row ? { slug: row.dataset.slug, links: [...row.querySelectorAll('.row-actions a, .plugin-version-author-uri a')].map(a => a.textContent.trim() + ' → ' + a.getAttribute('href').replace(/^.*\/wp-admin\//, '')) } : 'row not found'; });
	} else out.admin[k] = await adminText();
	await page.screenshot({ path: DIR + 'admin-' + k + '.png', fullPage: k !== 'shortcodes-new' });
}

out.logs = [...new Set(out.logs)];
writeJSON(`${WORK}ui-${label}.json`, out);
console.log('saved', `${WORK}ui-${label}.json`);
await b.close();

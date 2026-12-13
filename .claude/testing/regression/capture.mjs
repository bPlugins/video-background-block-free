// Captures every fixture page (and every published page of the site that uses the block) on desktop, tablet
// and mobile, plus each page in the editor. Usage: node capture.mjs <label> [onlyKey]
// Writes <WORK>/<label>.json and screenshots in <WORK>/<label>/. Compare two captures with diff.mjs.
import fs from 'fs';
import { execSync } from 'child_process';
import { launch, login, rest, BASE, KIT, WORK, STATE, readJSON } from './lib.mjs';

const label = process.argv[2];
const only = process.argv[3];
if (!label) throw new Error('usage: node capture.mjs <label> [onlyKey]');
fs.mkdirSync(WORK + label, { recursive: true });
const st = readJSON(STATE, null);
if (!st) throw new Error('run fixtures.mjs first');

const git = (cwd, cmd) => { try { return execSync(cmd, { cwd, encoding: 'utf8' }).trim(); } catch (e) { return ''; } };
const plugin = KIT + '../../../';
const out = {
	meta: {
		label, when: new Date().toISOString(), base: BASE,
		pluginCommit: git(plugin, 'git rev-parse --short HEAD'), pluginDirty: git(plugin, 'git status --porcelain -- src includes index.php build').split('\n').filter(Boolean).length,
		bplToolsCommit: git(plugin + '../bpl-tools', 'git rev-parse --short HEAD')
	},
	front: {}, editor: {}
};

const b = await launch();
const { ctx, page, nonce } = await login(b);
page.on('dialog', d => d.accept().catch(() => {}));

// Real pages on the site that contain the block (old users' own content on this site).
const pages = { ...st.pages };
const sitePages = await rest(page, nonce, 'GET', '/wp/v2/pages?search=vbb%2Fvideo-bg&status=publish&per_page=50&_fields=id,link,title');
if (Array.isArray(sitePages)) sitePages.filter(p => !/^VBB TEST/.test(p.title?.rendered || '')).forEach(p => { pages['site-' + p.id] = p.id; });
const links = Object.fromEntries((Array.isArray(sitePages) ? sitePages : []).map(p => [p.id, p.link]));

const PROPS = ['display', 'position', 'zIndex', 'minHeight', 'height', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'marginLeft', 'marginRight', 'backgroundColor', 'backgroundImage', 'backgroundPosition', 'opacity', 'color', 'fontSize', 'fontFamily', 'fontWeight', 'fontStyle', 'textTransform', 'letterSpacing', 'lineHeight', 'objectFit', 'objectPosition', 'filter', 'mixBlendMode', 'justifyContent', 'textAlign', 'left', 'top', 'animationName', 'transform', 'visibility', 'cursor'];
const snap = PROPS => {
	document.getAnimations().forEach(a => { try { a.pause(); a.currentTime = 0; } catch (e) {} });
	const root = document.querySelector('main') || document.body;
	const els = [root, ...root.querySelectorAll('*')].filter(e => !['SCRIPT', 'NOSCRIPT'].includes(e.tagName));
	const path = e => { const p = []; while (e && e !== root) { p.unshift(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.classList.length ? '.' + [...e.classList].slice(0, 2).join('.') : '')); e = e.parentElement; } return p.join('>'); };
	const css = {};
	els.forEach((e, i) => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); css[i + ':' + path(e)] = Object.fromEntries([...PROPS.map(p => [p, cs[p]]), ['before', getComputedStyle(e, '::before').backgroundImage.slice(0, 80)], ['after', getComputedStyle(e, '::after').opacity], ['box', `${Math.round(r.width)}x${Math.round(r.height)}`]]); });
	return {
		html: root.outerHTML,
		css,
		videos: [...document.querySelectorAll('video')].map(v => ({ src: v.currentSrc.split('/').pop(), muted: v.muted, rate: v.playbackRate, vol: v.volume })),
		iframes: [...document.querySelectorAll('main iframe, .entry-content iframe')].map(f => f.getAttribute('src')),
		assets: [...document.querySelectorAll('link[rel=stylesheet], script[src]')].map(e => (e.href || e.src).replace(location.origin, '').replace(/ver=[^&]+/, 'ver=*')).filter(u => /video-background-block|fonts\.googleapis/.test(u))
	};
};

for (const [k, id] of Object.entries(pages)) {
	if (only && only !== k) continue;
	out.front[k] = {};
	const url = links[id] || `${BASE}/?page_id=${id}&preview=true`;
	for (const [dev, w, h] of [['desktop', 1440, 900], ['tablet', 900, 1100], ['mobile', 390, 844]]) {
		const fp = await ctx.newPage();
		await fp.setViewportSize({ width: w, height: h });
		const logs = [];
		fp.on('console', m => { if (['error', 'warning'].includes(m.type())) logs.push(`${m.type()}: ${m.text().slice(0, 200)}`); });
		fp.on('pageerror', e => logs.push('pageerror: ' + e.message));
		for (let t = 0; t < 4; t++) {
			await fp.goto(url, { waitUntil: 'load' });
			if (!(await fp.content()).includes('502 Bad Gateway')) break;
			logs.length = 0;
			await fp.waitForTimeout(3000);
		}
		await fp.waitForTimeout(4500);
		const s = await fp.evaluate(snap, PROPS);
		await fp.screenshot({ path: `${WORK}${label}/${k}-${dev}.png`, fullPage: true });
		out.front[k][dev] = { ...s, logs };
		await fp.close();
	}

	const elogs = [];
	const onc = m => { if (['error', 'warning'].includes(m.type())) elogs.push(`${m.type()}: ${m.text().slice(0, 160)}`); };
	page.on('console', onc);
	await page.goto(`${BASE}/wp-admin/post.php?post=${id}&action=edit`);
	await page.waitForFunction(() => window.wp?.data?.select('core/editor')?.getCurrentPostId?.() && window.wp.blocks.getBlockType('vbb/video-bg'), null, { timeout: 90000 });
	await page.evaluate(() => {
		try { wp.data.dispatch('core/preferences').set('core', 'welcomeGuide', false); } catch (e) {}
		try { wp.data.dispatch('core/interface').disableComplementaryArea('core'); } catch (e) {}
	});
	await page.waitForTimeout(3500);
	const ed = {};
	ed.validity = await page.evaluate(() => { const o = []; const walk = (bs, d) => bs.forEach(x => { o.push('  '.repeat(d) + x.name + (x.isValid ? '' : ' INVALID')); walk(x.innerBlocks, d + 1); }); walk(wp.data.select('core/block-editor').getBlocks(), 0); return o; });
	ed.dirty = await page.evaluate(() => wp.data.select('core/editor').isEditedPostDirty());
	for (const dev of ['Desktop', 'Tablet', 'Mobile']) {
		await page.evaluate(d => { wp.data.dispatch('core/editor').setDeviceType(d); wp.data.dispatch('core/block-editor').clearSelectedBlock(); }, dev);
		await page.waitForTimeout(2500);
		const fr = page.frame({ name: 'editor-canvas' });
		ed[dev] = fr ? await fr.evaluate(() => [...document.querySelectorAll('.wp-block-vbb-video-bg')].map(el => {
			const q = s => el.querySelector(':scope > ' + s);
			const cs = getComputedStyle(el);
			const c = q('.vbbVideoContent') && getComputedStyle(q('.vbbVideoContent'));
			const o = q('.vbbVideoOverlay') && getComputedStyle(q('.vbbVideoOverlay'));
			const p = q('.vbbPosterLayer') && getComputedStyle(q('.vbbPosterLayer'));
			const v = q('video');
			const f = el.querySelector('iframe');
			return { minH: cs.minHeight, h: Math.round(el.getBoundingClientRect().height), pad: c && c.padding, jc: c && c.justifyContent, ta: c && c.textAlign, overlay: o && (o.backgroundColor + ' ' + o.backgroundImage.slice(0, 60)), op: o && o.opacity, poster: p && p.backgroundImage.split('/').pop(), video: v && v.currentSrc.split('/').pop(), iframe: f && f.getAttribute('src') };
		})) : 'no canvas';
		await page.screenshot({ path: `${WORK}${label}/${k}-editor-${dev.toLowerCase()}.png` });
	}
	await page.evaluate(() => wp.data.dispatch('core/editor').setDeviceType('Desktop'));
	page.off('console', onc);
	ed.logs = [...new Set(elogs)];
	out.editor[k] = ed;
	console.log('done', k);
}

const file = WORK + label + (only ? '-' + only : '') + '.json';
fs.writeFileSync(file, JSON.stringify(out));
console.log('saved', file);
await b.close();

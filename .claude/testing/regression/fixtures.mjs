// Creates the fixture pages on the test site (draft pages titled "VBB TEST reg …", one `vbb` shortcode post, test media).
// Usage: node fixtures.mjs
// Cases built in the editor are frozen in built-cases.json the first time; later runs reuse that file, so a
// change in the editor's save output shows up as INVALID blocks instead of silently changing the fixture.
import fs from 'fs';
import { launch, login, rest, openEditor, BASE, KIT, STATE, readJSON, writeJSON } from './lib.mjs';
import { buildCases } from './cases.mjs';

const st = readJSON(STATE, {});
const b = await launch();
const { page, nonce } = await login(b);
page.on('dialog', d => d.accept().catch(() => {}));

st.media = st.media || {};
for (const f of fs.readdirSync(KIT + 'media')) {
	if (st.media[f]) continue;
	const type = f.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg';
	const r = await page.request.post(`${BASE}/wp-json/wp/v2/media`, { headers: { 'X-WP-Nonce': nonce, 'Content-Disposition': `attachment; filename="${f}"`, 'Content-Type': type }, data: fs.readFileSync(KIT + 'media/' + f) });
	const j = await r.json();
	st.media[f] = { id: j.id, url: j.source_url };
}

const cases = buildCases(st.media);

const BUILT = KIT + 'built-cases.json';
let built = readJSON(BUILT, null);
if (!built) {
	const scratch = await rest(page, nonce, 'POST', '/wp/v2/pages', { title: 'VBB TEST reg scratch', status: 'draft', content: '' });
	await openEditor(page, scratch.id);
	built = await page.evaluate(async () => {
		const c = wp.blocks.createBlock;
		// 3.0.0 first build: hover colours saved as rgba() (validated through the vbbLegacyColors deprecation).
		const legacyH = c('core/heading', { content: 'Legacy rgba hover', vbbLayer: { hover: { colorOn: true, colors: { color: 'rgba(255, 0, 0, 0.5)', bgType: 'solid', bg: 'rgba(0, 0, 255, 0.25)' } } } });
		const legacy = wp.blocks.serialize([c('vbb/video-bg', {}, [legacyH])]).replace('#ff000080', 'rgba(255, 0, 0, 0.5)').replace('#0000ff40', 'rgba(0, 0, 255, 0.25)');
		// Pro layer features (Free renders them, cannot edit them).
		const pro = c('vbb/video-bg', { minHeight: '900px', textAlign: 'left' }, [
			c('core/heading', { content: 'Words <strong>bold</strong> here', vbbLayer: { entry: { effect: 'fadeInUp', duration: 0.6, delay: 0.2, distance: 40, play: 'every' }, words: { enabled: true, offset: 0.1 }, typo: { fontFamily: 'Roboto', fontCategory: 'sans-serif', fontWeight: 700, fontVariant: '700', fontSize: { desktop: 48, tablet: 32, mobile: 20 } } } }),
			c('core/paragraph', { content: 'Total: 1,250+ users', vbbLayer: { count: { enabled: true, duration: 1, ring: { enabled: true, value: 75, size: 80, thickness: 6, color: '#ff0000' } } } }),
			c('core/paragraph', { content: 'Repeat x2', vbbLayer: { entry: { effect: 'vbbSpinInUp', play: 'repeat', repeat: 2, gap: 0.5 }, loop: { effect: 'vbbFloat', count: 3 } } }),
			c('core/paragraph', { content: 'Fit + hover colours', vbbLayer: { fitContent: true, hover: { effect: 'scale', amount: 1.2, speed: 0.2, colorOn: true, colors: { color: '#ff0', bgType: 'gradient', gradient: 'linear-gradient(90deg,#f00,#00f)' } }, click: { action: 'scroll', selector: '#target' } } }),
			c('core/paragraph', { content: 'Loop only', vbbLayer: { loop: { effect: 'pulse', speed: 3 } } }),
			c('core/paragraph', { content: 'Abs responsive', vbbLayer: { position: { absolute: true, z: 3, desktop: { x: '10px', y: '20px' }, tablet: { x: '30%' }, mobile: { y: '5em' } }, visibility: { hideOn: { desktop: true } } } }),
			c('core/buttons', {}, [c('core/button', { text: 'Btn link', url: 'https://example.com', vbbLayer: { hover: { effect: 'lift', amount: 6 } } })])
		]);
		const target = c('core/heading', { content: 'Target', anchor: 'target' });
		// Every Free layer control.
		const free = c('vbb/video-bg', { minHeight: '600px' }, [
			c('core/heading', { content: 'Free entry + typography', vbbLayer: { entry: { effect: 'fadeInLeft', delay: 0.5 }, typo: { fontWeight: 600, textTransform: 'uppercase', textDecoration: 'underline', lineHeight: 1.4, letterSpace: 2, fontStyle: 'italic', fontSize: { desktop: 40, tablet: 30, mobile: 22 } } } }),
			c('core/paragraph', { content: 'Bounce loop, fast', vbbLayer: { loop: { effect: 'bounce', speed: 1.2 } } }),
			c('core/paragraph', { content: 'Fade hover + link in new tab', vbbLayer: { hover: { effect: 'fade', amount: 0.7 }, click: { action: 'url', url: 'https://example.com/x', newTab: true } } }),
			c('core/paragraph', { content: 'Unsafe link', vbbLayer: { click: { action: 'url', url: 'javascript:alert(1)' } } }),
			c('core/paragraph', { content: 'Hidden on tablet + mobile, still on desktop', vbbLayer: { entry: { effect: 'zoomIn' }, visibility: { hideOn: { tablet: true, mobile: true }, stillOn: { desktop: false } } } }),
			c('core/paragraph', { content: 'Abs on mobile only', vbbLayer: { position: { absolute: true, mobile: { x: '0px', y: '0px' } }, fitContent: true } }),
			c('core/image', { url: '', alt: 'empty image', vbbLayer: { entry: { effect: 'bounceIn' } } })
		]);
		// A section exactly as a user inserts it today (Edit.js inner-block template).
		const def = c('vbb/video-bg');
		wp.data.dispatch('core/block-editor').resetBlocks([def]);
		await new Promise(r => setTimeout(r, 2500));
		const inserted = wp.blocks.serialize(wp.data.select('core/block-editor').getBlocks());
		return { legacyRgbaLayer: legacy, layersPro: wp.blocks.serialize([pro, target]), layersFree: wp.blocks.serialize([free]), defaultInserted: inserted };
	});
	await rest(page, nonce, 'DELETE', `/wp/v2/pages/${scratch.id}?force=true`);
	writeJSON(BUILT, built);
}
Object.assign(cases, built);

if (!st.vbb) {
	const blk = `<!-- wp:vbb/video-bg {"minHeight":"220px","bgOverlay":{"color":"#80008080"}} -->\n<!-- wp:paragraph -->\n<p>From shortcode</p>\n<!-- /wp:paragraph -->\n<!-- /wp:vbb/video-bg -->`;
	st.vbb = (await rest(page, nonce, 'POST', '/wp/v2/vbb', { title: 'VBB TEST reg shortcode', status: 'publish', content: blk })).id;
}
cases.shortcode = `<!-- wp:shortcode -->\n[vbb id="${st.vbb}"]\n<!-- /wp:shortcode -->\n\n<!-- wp:paragraph -->\n<p>[vbb id="999999"] invalid id</p>\n<!-- /wp:paragraph -->`;

st.pages = st.pages || {};
for (const [k, content] of Object.entries(cases)) {
	if (!st.pages[k]) st.pages[k] = (await rest(page, nonce, 'POST', '/wp/v2/pages', { title: `VBB TEST reg ${k}`, status: 'draft', content })).id;
}
writeJSON(STATE, st);
console.log(JSON.stringify({ pages: st.pages, vbb: st.vbb }));
await b.close();

// Extra old-user checks, run on wp.org 3.0.1 and again after the upgrade to 3.0.2.
// Usage: node hard.mjs create        (once, on 3.0.1: content saved by the 3.0.1 editor)
//        node hard.mjs check <label> (frontend + editor measurements → <label>.json)
import fs from 'fs';
const KIT = 'd:/Local/plugins/app/public/wp-content/plugins/video-background-block-free/.claude/testing/regression/';
const { launch, login, rest, openEditor, BASE } = await import('file:///' + KIT + 'lib.mjs');
const H = 'C:/Users/shiha/AppData/Local/Temp/claude/s/091418756704/scratchpad/hard/';
const STATE = H + 'hard-state.json';
const mode = process.argv[2];
const label = process.argv[3] || 'x';

const ENTRY = ['bounce', 'bounceIn', 'fadeIn', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'fadeInUp', 'flash', 'flipInX', 'headShake', 'pulse', 'slideInDown', 'slideInLeft', 'slideInRight', 'slideInUp', 'swing', 'zoomIn', 'vbbFlipInRight', 'vbbFloat', 'vbbRotateInBottomLeft', 'vbbRotateInBottomRight', 'vbbRotateInTopLeft', 'vbbRotateInTopRight', 'vbbSpinInUp'];
const LOOP = ['bounce', 'flash', 'headShake', 'pulse', 'swing', 'vbbFloat', 'fadeIn', 'zoomIn'];

const b = await launch();
const { page, nonce } = await login(b);
page.on('dialog', d => d.accept().catch(() => {}));

if ('create' === mode) {
	const scratch = await rest(page, nonce, 'POST', '/wp/v2/pages', { title: 'VBB HARD scratch', status: 'draft', content: '' });
	await openEditor(page, scratch.id);
	const pages = await page.evaluate(({ ENTRY, LOOP }) => {
		const c = wp.blocks.createBlock;
		const ser = blocks => wp.blocks.serialize(blocks);
		// Every entry effect, played once, on its own paragraph.
		const entry = c('vbb/video-bg', { minHeight: '300px' }, ENTRY.map(e => c('core/paragraph', { content: `entry ${e}`, vbbLayer: { entry: { effect: e, duration: 0.6 } } })));
		// Every loop effect alone (pure CSS class), and loop after entry (runtime starts it).
		const loop = c('vbb/video-bg', { minHeight: '300px' }, [
			...LOOP.map(e => c('core/paragraph', { content: `loop ${e}`, vbbLayer: { loop: { effect: e, speed: 2 } } })),
			...LOOP.map(e => c('core/paragraph', { content: `entry+loop ${e}`, vbbLayer: { entry: { effect: 'fadeIn', duration: 0.4 }, loop: { effect: e, speed: 2 } } }))
		]);
		// Word by word + every play mode.
		const modes = c('vbb/video-bg', { minHeight: '300px' }, [
			c('core/heading', { content: 'Word by word heading here', vbbLayer: { entry: { effect: 'fadeInUp', duration: 0.4 }, words: { enabled: true, offset: 0.05 } } }),
			c('core/paragraph', { content: 'play every', vbbLayer: { entry: { effect: 'zoomIn', play: 'every', duration: 0.4 } } }),
			c('core/paragraph', { content: 'play repeat 2', vbbLayer: { entry: { effect: 'bounceIn', play: 'repeat', repeat: 2, gap: 0.2, duration: 0.4 } } }),
			c('core/paragraph', { content: 'Counter 2,500+', vbbLayer: { count: { enabled: true, duration: 0.5 } } })
		]);
		// Overlay animation + pattern overlay.
		const overlay = c('vbb/video-bg', { minHeight: '300px', overlayAnimate: true }, [c('core/paragraph', { content: 'overlay animate' })]);
		// User custom CSS: a site that sped animate.css up through its documented variables,
		// plus a block OUTSIDE the section that borrowed the animate.css classes.
		const custom = [
			c('core/html', { content: '<style>:root{--animate-duration:3s;--animate-delay:0.5s;--animate-repeat:2}</style>' }),
			c('core/paragraph', { content: 'outside bounce', className: 'animate__animated animate__bounce' }),
			c('core/paragraph', { content: 'outside fadeIn infinite', className: 'animate__animated animate__fadeIn animate__infinite' }),
			c('vbb/video-bg', { minHeight: '300px' }, [
				c('core/paragraph', { content: 'loop pulse (default speed)', vbbLayer: { loop: { effect: 'pulse' } } }),
				c('core/paragraph', { content: 'entry fadeInUp (default duration)', vbbLayer: { entry: { effect: 'fadeInUp' } } }),
				c('core/paragraph', { content: 'inside user class bounce', className: 'animate__animated animate__bounce' })
			])
		];
		return { entry: ser([entry]), loop: ser([loop]), modes: ser([modes]), overlay: ser([overlay]), custom: ser(custom) };
	}, { ENTRY, LOOP });
	await rest(page, nonce, 'DELETE', `/wp/v2/pages/${scratch.id}?force=true`);
	const st = { pages: {} };
	for (const [k, content] of Object.entries(pages)) {
		st.pages[k] = (await rest(page, nonce, 'POST', '/wp/v2/pages', { title: `VBB HARD ${k}`, status: 'publish', content })).id;
	}
	fs.writeFileSync(STATE, JSON.stringify(st, null, 1));
	console.log(JSON.stringify(st));
	await b.close();
	process.exit(0);
}

const st = JSON.parse(fs.readFileSync(STATE, 'utf8'));
const out = { label, pages: {} };
for (const [k, id] of Object.entries(st.pages)) {
	const errors = [];
	const onConsole = m => { if ('error' === m.type()) errors.push(m.text().slice(0, 200)); };
	const onErr = e => errors.push('pageerror ' + String(e).slice(0, 200));
	page.on('console', onConsole);
	page.on('pageerror', onErr);
	await page.goto(`${BASE}/?page_id=${id}`, { waitUntil: 'load' });
	await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
	await page.waitForTimeout(400);
	await page.evaluate(() => window.scrollTo(0, 0));
	// Mid-animation sample, then the settled state.
	await page.waitForTimeout(250);
	const sample = el => el;
	const measure = () => page.evaluate(() => {
		const kf = new Set();
		const walk = rules => { for (const r of rules) { if (r.type === 7) kf.add(r.name); else if (r.cssRules) { try { walk(r.cssRules); } catch (e) {} } } };
		for (const s of document.styleSheets) { try { walk(s.cssRules); } catch (e) {} }
		const rows = [];
		document.querySelectorAll('.entry-content p, .entry-content h2, .wp-block-post-content p, .wp-block-post-content h2').forEach(el => {
			const cs = getComputedStyle(el);
			const names = cs.animationName.split(',').map(s => s.trim());
			rows.push({
				text: el.textContent.trim().slice(0, 40),
				anim: cs.animationName,
				dur: cs.animationDuration,
				delay: cs.animationDelay,
				iter: cs.animationIterationCount,
				opacity: cs.opacity,
				visibility: cs.visibility,
				kfOk: names.every(n => 'none' === n || kf.has(n)),
				words: el.querySelectorAll('.vbb-word, [class*="word"]').length
			});
		});
		const ov = document.querySelector('.wp-block-vbb-video-bg');
		const ovs = [];
		document.querySelectorAll('.wp-block-vbb-video-bg *').forEach(e => { const a = getComputedStyle(e).animationName; if (/Overlay/.test(a)) ovs.push(a); });
		return { rows, overlayAnims: [...new Set(ovs)] };
	});
	const early = await measure();
	await page.waitForTimeout(6000);
	const late = await measure();
	page.off('console', onConsole);
	page.off('pageerror', onErr);
	// Editor: block validity and dirty state with the installed version.
	await openEditor(page, id);
	await page.waitForTimeout(1500);
	const ed = await page.evaluate(() => {
		const all = [];
		const walk = bs => bs.forEach(x => { all.push(x); walk(x.innerBlocks); });
		walk(wp.data.select('core/block-editor').getBlocks());
		return { blocks: all.length, invalid: all.filter(x => !x.isValid).map(x => x.name), dirty: wp.data.select('core/editor').isEditedPostDirty() };
	});
	out.pages[k] = { id, early, late, errors, editor: ed };
	console.error(k, 'rows', late.rows.length, 'invalid', ed.invalid.length, 'errors', errors.length);
}
fs.writeFileSync(H + label + '.json', JSON.stringify(out, null, 1));
await b.close();

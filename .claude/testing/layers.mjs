import { launch, login, watch, openEditor, BASE, OUT, rest } from './lib.mjs';
import fs from 'fs';
const created = JSON.parse(fs.readFileSync('created.json'));
const browser = await launch();
const { ctx, page, nonce } = await login(browser);
await openEditor(page, `${BASE}/wp-admin/post-new.php?post_type=page`);
const markup = await page.evaluate(() => {
  const c = wp.blocks.createBlock;
  const s = c('vbb/video-bg', { minHeight: '900px', textAlign: 'left' }, [
    c('core/heading', { content: 'Words <strong>bold</strong> here', vbbLayer: { entry: { effect: 'fadeInUp', duration: 0.6, delay: 0.2, distance: 40, play: 'every' }, words: { enabled: true, offset: 0.1 }, typo: { fontFamily: 'Roboto', fontCategory: 'sans-serif', fontWeight: 700, fontVariant: '700', fontSize: { desktop: 48, tablet: 32, mobile: 20 } } } }),
    c('core/paragraph', { content: 'Total: 1,250+ users', vbbLayer: { count: { enabled: true, duration: 1, prefix: undefined, suffix: undefined, ring: { enabled: true, value: 75, size: 80, thickness: 6, color: '#ff0000' } } } }),
    c('core/paragraph', { content: 'Repeat x2', vbbLayer: { entry: { effect: 'vbbSpinInUp', play: 'repeat', repeat: 2, gap: 0.5 }, loop: { effect: 'vbbFloat', count: 3 } } }),
    c('core/paragraph', { content: 'Fit + hover colours', vbbLayer: { fitContent: true, hover: { effect: 'scale', amount: 1.2, speed: 0.2, colorOn: true, colors: { color: '#ff0', bgType: 'gradient', gradient: 'linear-gradient(90deg,#f00,#00f)' } }, click: { action: 'scroll', selector: '#target' } } }),
    c('core/paragraph', { content: 'Loop only', vbbLayer: { loop: { effect: 'pulse', speed: 3 } } }),
    c('core/paragraph', { content: 'Abs responsive', vbbLayer: { position: { absolute: true, z: 3, desktop: { x: '10px', y: '20px' }, tablet: { x: '30%' }, mobile: { y: '5em' } }, visibility: { hideOn: { desktop: true } } } }),
  ]);
  const target = c('core/heading', { content: 'Target', anchor: 'target' });
  return wp.blocks.serialize([s, target]);
});
console.log('LAYER MARKUP\n' + markup);
const p = await rest(page, nonce, 'POST', '/wp/v2/pages', { title: 'VBB TEST layersPro (temp)', status: 'draft', content: markup });
created.pages.layersPro = p.id; fs.writeFileSync('created.json', JSON.stringify(created, null, 1));
// editor validity on reload
await openEditor(page, `${BASE}/wp-admin/post.php?post=${p.id}&action=edit`);
await page.waitForTimeout(2000);
console.log('VALID', JSON.stringify(await page.evaluate(() => { const walk = bs => bs.flatMap(b => [b.isValid, ...walk(b.innerBlocks)]); return { all: walk(wp.data.select('core/block-editor').getBlocks()), dirty: wp.data.select('core/editor').isEditedPostDirty() }; })));
await page.screenshot({ path: OUT + 'layers-editor.png' });
for (const id of [p.id, created.pages.ui || 258]) {
  for (const [dev, w] of [['desktop', 1440], ['tablet', 900], ['mobile', 390]]) {
    const fp = await ctx.newPage(); await fp.setViewportSize({ width: w, height: 1000 });
    const logs = []; watch(fp, logs);
    await fp.goto(`${BASE}/?page_id=${id}&preview=true`, { waitUntil: 'load' });
    const early = await fp.evaluate(() => [...document.querySelectorAll('.wp-block-vbb-video-bg .vbb-layer')].map(l => l.className));
    await fp.waitForTimeout(3500);
    const info = await fp.evaluate(() => ({
      fonts: [...document.querySelectorAll('link[id^="vbb-font"]')].map(l => l.href),
      layers: [...document.querySelectorAll('.wp-block-vbb-video-bg .vbb-layer')].map(l => { const cs = getComputedStyle(l); return { text: l.innerText.slice(0, 30), cls: l.className, disp: cs.display, op: cs.opacity, pos: cs.position, left: cs.left, top: cs.top, z: cs.zIndex, fs: cs.fontSize, ff: cs.fontFamily.slice(0, 30), fw: cs.fontWeight, w: Math.round(l.getBoundingClientRect().width), ml: cs.marginLeft, anim: cs.animationName, iter: cs.animationIterationCount, words: l.querySelectorAll('.vbb-word').length, svg: !!l.querySelector('svg'), role: l.getAttribute('role'), tab: l.getAttribute('tabindex') }; })
    }));
    console.log(`\n== page ${id} [${dev}] early=${JSON.stringify(early)}`);
    console.log(JSON.stringify(info, null, 0));
    if (logs.length) console.log('LOGS', JSON.stringify(logs));
    if (id === p.id && dev === 'desktop') {
      const hov = fp.locator('p:has-text("Fit + hover colours")');
      await hov.hover(); await fp.waitForTimeout(500);
      console.log('HOVER', JSON.stringify(await hov.evaluate(e => { const cs = getComputedStyle(e); return { t: cs.transform, c: cs.color, bgi: cs.backgroundImage.slice(0, 60) }; })));
      const y0 = await fp.evaluate(() => scrollY); await hov.click(); await fp.waitForTimeout(1200);
      console.log('SCROLL CLICK', y0, '->', await fp.evaluate(() => scrollY));
      await fp.screenshot({ path: OUT + 'layers-front-desktop.png' });
    }
    if (id === p.id && dev === 'mobile') await fp.screenshot({ path: OUT + 'layers-front-mobile.png' });
    await fp.close();
  }
}
await browser.close();

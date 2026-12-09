import { chromium } from 'playwright';
const url = process.argv[2] || 'http://plugins.local/video-background-block/';
const out = process.env.VBB_OUT || './shots/';
const browser = await chromium.launch({ executablePath: process.env.VBB_CHROME || undefined });
const sizes = { desktop: [1440, 900], tablet: [900, 1100], mobile: [390, 844] };
for (const [name, [w, h]] of Object.entries(sizes)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const logs = [];
  page.on('console', m => { if (['error','warning'].includes(m.type())) logs.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', e => logs.push('pageerror: ' + e.message));
  page.on('requestfailed', r => logs.push('reqfail: ' + r.url()));
  await page.goto(url, { waitUntil: 'load' });
  const before = await page.evaluate(() => {
    const b = document.querySelector('.wp-block-vbb-video-bg');
    return { classes: b.className, h2: document.querySelector('.wp-block-vbb-video-bg h2')?.className };
  });
  await page.locator('.wp-block-vbb-video-bg').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500);
  const info = await page.evaluate(() => {
    const b = document.querySelector('.wp-block-vbb-video-bg');
    const cs = el => el ? getComputedStyle(el) : null;
    const c = b.querySelector('.vbbVideoContent'), o = b.querySelector('.vbbVideoOverlay'), v = b.querySelector('video'), p = b.querySelector('.vbbPosterLayer');
    return {
      blockClasses: b.className, rect: b.getBoundingClientRect().toJSON(),
      blockMinH: cs(b).minHeight, position: cs(b).position, overflow: cs(b).overflow,
      content: { minH: cs(c).minHeight, padding: cs(c).padding, justify: cs(c).justifyContent, textAlign: cs(c).textAlign, display: cs(c).display, z: cs(c).zIndex, color: cs(c).color },
      overlay: { bg: cs(o).backgroundColor, opacity: cs(o).opacity, z: cs(o).zIndex, blend: cs(o).mixBlendMode },
      poster: { display: cs(p).display, z: cs(p).zIndex, bg: cs(p).backgroundColor, transform: cs(p).transform, posterVar: b.style.getPropertyValue('--vbb-poster-color') },
      video: v ? { z: cs(v).zIndex, fit: cs(v).objectFit, muted: v.muted, paused: v.paused, autoplay: v.autoplay, loop: v.loop, srcCount: v.querySelectorAll('source').length, initDone: v.dataset.vbbInitDone, device: v.dataset.vbbDevice, networkState: v.networkState } : null,
      h2: { cls: b.querySelector('h2')?.className, opacity: cs(b.querySelector('h2')).opacity, fontSize: cs(b.querySelector('h2')).fontSize },
    };
  });
  await page.screenshot({ path: `${out}front-${name}.png`, fullPage: false });
  console.log(name, JSON.stringify({ before, info, logs }, null, 1));
  await ctx.close();
}
// reduced motion
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(1500);
console.log('reduced-motion', JSON.stringify(await page.evaluate(() => { const b = document.querySelector('.wp-block-vbb-video-bg'); return { cls: b.className, h2: b.querySelector('h2').className, videoDisplay: getComputedStyle(b.querySelector('video')).display }; })));
await browser.close();

import { launch, login, watch, openEditor, BASE, OUT, rest } from './lib.mjs';
import fs from 'fs';
const created = JSON.parse(fs.readFileSync('created.json'));
const only = process.argv[2];
const browser = await launch();
const { ctx, page, nonce } = await login(browser);
const results = {};
for (const [k, id] of Object.entries(created.pages)) {
  if (only && k !== only) continue;
  const R = results[k] = { id };
  // ---------- editor ----------
  const logs = []; watch(page, logs);
  await openEditor(page, `${BASE}/wp-admin/post.php?post=${id}&action=edit`);
  await page.waitForTimeout(2500);
  R.editor = await page.evaluate(() => {
    const walk = bs => bs.flatMap(b => [{ n: b.name, v: b.isValid, issues: (b.validationIssues || []).map(i => String(i.args?.[0] || '').slice(0, 120)) }, ...walk(b.innerBlocks)]);
    const ed = wp.data.select('core/editor');
    const blocks = wp.data.select('core/block-editor').getBlocks();
    const vbbs = []; const f = bs => bs.forEach(b => { if (b.name === 'vbb/video-bg') vbbs.push(b.attributes); f(b.innerBlocks); }); f(blocks);
    return { blocks: walk(blocks), dirty: ed.isEditedPostDirty(), edits: Object.keys(ed.getPostEdits()), contentChanged: ed.getEditedPostContent() !== ed.getCurrentPost().content?.raw, vbbAttrs: vbbs.map(a => ({ video: a.video, poster: a.poster, bgOverlay: a.bgOverlay, desktopMp4: a.videoSources?.desktop?.mp4?.url, cId: a.cId, minHeight: a.minHeight, textAlign: a.textAlign })) };
  });
  if (R.editor.contentChanged) R.editor.editedContent = (await page.evaluate(() => wp.data.select('core/editor').getEditedPostContent())).slice(0, 1500);
  const cv = await page.evaluate(() => { const d = document.querySelector('iframe[name="editor-canvas"]')?.contentDocument || document; return [...d.querySelectorAll('.wp-block-vbb-video-bg')].map(b => ({ h: Math.round(b.getBoundingClientRect().height), overlay: getComputedStyle(b.querySelector(':scope > .vbbVideoOverlay')).backgroundImage !== 'none' ? getComputedStyle(b.querySelector(':scope > .vbbVideoOverlay')).backgroundImage.slice(0, 80) : getComputedStyle(b.querySelector(':scope > .vbbVideoOverlay')).backgroundColor, iframe: b.querySelector(':scope > iframe')?.src, video: b.querySelector(':scope > video')?.currentSrc })); });
  R.editorCanvas = cv;
  await page.screenshot({ path: `${OUT}compat-editor-${k}.png` });
  R.editorLogs = [...new Set(logs)].filter(l => !/API version 2|custom components as toolbar|global-styles-css|template prop of InnerBlocks/.test(l));
  page.removeAllListeners('console'); page.removeAllListeners('pageerror');
  // ---------- frontend preview ----------
  R.front = {};
  for (const [dev, w] of [['desktop', 1440], ['tablet', 900], ['mobile', 390]]) {
    const fp = await ctx.newPage();
    await fp.setViewportSize({ width: w, height: 900 });
    const flogs = []; watch(fp, flogs);
    await fp.goto(`${BASE}/?page_id=${id}&preview=true`, { waitUntil: 'load' });
    await fp.waitForTimeout(2500);
    R.front[dev] = await fp.evaluate(() => [...document.querySelectorAll('.wp-block-vbb-video-bg')].map(b => {
      const cs = e => e && getComputedStyle(e);
      const c = b.querySelector(':scope > .vbbVideoContent'), o = b.querySelector(':scope > .vbbVideoOverlay'), p = b.querySelector(':scope > .vbbPosterLayer'), v = b.querySelector(':scope > video'), i = b.querySelector(':scope > iframe');
      return {
        id: b.id, cls: b.className, h: Math.round(b.getBoundingClientRect().height), minH: cs(b).minHeight,
        content: { minH: cs(c).minHeight, pad: cs(c).padding, jc: cs(c).justifyContent, ta: cs(c).textAlign },
        overlay: { bg: cs(o).backgroundColor, img: cs(o).backgroundImage.slice(0, 90), op: cs(o).opacity, blend: cs(o).mixBlendMode, before: cs(o, '::before') && getComputedStyle(o, '::before').backgroundImage.slice(0, 60), beforeAnim: getComputedStyle(o, '::before').animationName, afterOp: getComputedStyle(o, '::after').opacity, afterAnim: getComputedStyle(o, '::after').animationName },
        poster: { display: cs(p).display, img: cs(p).backgroundImage.slice(-40), filter: cs(p).filter, pos: cs(p).backgroundPosition, color: cs(p).backgroundColor },
        video: v && { cur: (v.currentSrc || '').split('/').pop(), srcs: [...v.querySelectorAll('source')].map(s => s.type + ':' + (s.getAttribute('src') || '').split('/').pop()), muted: v.muted, rate: v.playbackRate, vol: v.volume, t: +v.currentTime.toFixed(2), paused: v.paused, fit: cs(v).objectFit, opos: cs(v).objectPosition, poster: (v.poster || '').split('/').pop() },
        iframe: i && i.src,
        styleTagLen: b.querySelector(':scope > style')?.textContent.length,
        layers: [...b.querySelectorAll('.vbb-layer')].map(l => ({ t: l.tagName, cls: l.className, style: l.getAttribute('style'), disp: cs(l).display, op: cs(l).opacity }))
      };
    }));
    R.front[dev + 'Logs'] = [...new Set(flogs)];
    if (dev === 'desktop') {
      R.front.html = (await fp.content()).match(/<div[^>]*wp-block-vbb-video-bg[\s\S]*?<div class='vbbVideoContent'>/g)?.map(s => s.slice(0, 2600));
      // wait to observe the segment loop
      if (k === 'proSelfFull') { await fp.waitForTimeout(3000); R.front.segmentT = await fp.evaluate(() => document.querySelector('video').currentTime); await fp.click('.wp-block-vbb-video-bg'); await fp.waitForTimeout(500); R.front.afterClick = await fp.evaluate(() => { const v = document.querySelector('video'); return { muted: v.muted, vol: v.volume, bound: v.closest('.wp-block-vbb-video-bg').dataset.audioClickBound }; }); }
    }
    await fp.screenshot({ path: `${OUT}compat-front-${k}-${dev}.png` });
    await fp.close();
  }
}
fs.writeFileSync('verify-' + (only || 'all') + '.json', JSON.stringify(results, null, 1));
console.log(JSON.stringify(results, null, 1).slice(0, 200000));
await browser.close();

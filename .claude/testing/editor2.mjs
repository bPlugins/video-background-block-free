import { launch, login, watch, openEditor, BASE, OUT, rest } from './lib.mjs';
import fs from 'fs';
const M = JSON.parse(fs.readFileSync('media.json'));
const browser = await launch();
const { page, nonce } = await login(browser);
const logs = []; watch(page, logs);
await openEditor(page, `${BASE}/wp-admin/post-new.php?post_type=page`);
await page.evaluate(() => {
  wp.data.dispatch('core/editor').editPost({ title: 'VBB TEST UI (temp)' });
  const b = wp.blocks.createBlock('vbb/video-bg');
  wp.data.dispatch('core/block-editor').insertBlocks(b);
  wp.data.dispatch('core/block-editor').selectBlock(b.clientId);
  wp.data.dispatch('core/edit-post').openGeneralSidebar('edit-post/block');
});
await page.waitForTimeout(2000);
const vbb = () => page.evaluate(() => wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'));
// inline media inputs
const inputs = await page.$$eval('.block-editor-block-inspector input', els => els.map(e => ({ ph: e.placeholder, type: e.type })));
console.log('INSPECTOR INPUTS', JSON.stringify(inputs));
await page.fill('.block-editor-block-inspector input[placeholder="MP4 URL"]', M['vbbtest-red.mp4'].url);
await page.fill('.block-editor-block-inspector input[placeholder="WebM URL"]', M['vbbtest-orange.webm'].url);
await page.waitForTimeout(800);
let a = (await vbb()).attributes;
console.log('AFTER MP4/WEBM', JSON.stringify({ video: a.video, desk: a.videoSources.desktop }));
// Poster panel
await page.click('.block-editor-block-inspector .components-panel__body-toggle:has-text("Poster")');
await page.waitForTimeout(500);
console.log('POSTER PANEL', await page.$eval('.block-editor-block-inspector .components-panel__body.is-opened', e => e.innerText.replace(/\s+/g, ' ')));
const posterInput = await page.$('.block-editor-block-inspector input[placeholder="Enter image URL"]');
if (posterInput) { await posterInput.fill(M['vbbtest-poster-red.jpg'].url); await page.waitForTimeout(500); }
a = (await vbb()).attributes;
console.log('AFTER POSTER', JSON.stringify({ poster: a.poster, ps: a.posterSources.desktop }));
// Audio panel
await page.click('.block-editor-block-inspector .components-panel__body-toggle:has-text("Audio")');
await page.waitForTimeout(400);
console.log('AUDIO PANEL', await page.$eval('.block-editor-block-inspector .components-panel__body.is-opened', e => e.innerText.replace(/\s+/g, ' ')));
// media library button?
console.log('MEDIA BUTTONS', JSON.stringify(await page.$$eval('.block-editor-block-inspector button', els => els.map(e => e.getAttribute('aria-label') || e.innerText.trim()).filter(Boolean))));
// Tablet mode: Video Sources content
await page.evaluate(() => wp.data.dispatch('core/editor').setDeviceType('Tablet'));
await page.waitForTimeout(1500);
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.clientId); });
await page.waitForTimeout(800);
const vsOpen = await page.$('.block-editor-block-inspector .components-panel__body.is-opened .components-panel__body-toggle:has-text("Video Sources")');
if (!vsOpen) await page.click('.block-editor-block-inspector .components-panel__body-toggle:has-text("Video Sources")');
await page.waitForTimeout(500);
console.log('TABLET VIDEO SOURCES', await page.$eval('.block-editor-block-inspector .components-panel__body.is-opened', e => e.innerText.replace(/\s+/g, ' ')));
await page.screenshot({ path: OUT + 'editor-tablet-sources.png' });
await page.evaluate(() => wp.data.dispatch('core/editor').setDeviceType('Desktop'));
await page.waitForTimeout(1500);
// Toolbar: vertical align top & text align left
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.clientId); });
await page.waitForTimeout(800);
const alignBtns = await page.$$('.block-editor-block-toolbar button[aria-label="Align text"]');
console.log('ALIGN TEXT BUTTONS', alignBtns.length);
await alignBtns[0].click(); await page.waitForTimeout(400);
console.log('VERTICAL MENU', JSON.stringify(await page.$$eval('.components-dropdown-menu__menu button, .components-popover button', els => els.map(e => e.innerText.trim() || e.getAttribute('aria-label')))));
await page.click('.components-popover button:has-text("Content in top")').catch(e => console.log('no top', e.message));
await page.waitForTimeout(400);
await alignBtns[1].click(); await page.waitForTimeout(400);
console.log('TEXT MENU', JSON.stringify(await page.$$eval('.components-popover button', els => els.map(e => e.innerText.trim() || e.getAttribute('aria-label')))));
await page.click('.components-popover button:has-text("Align text left")').catch(e => console.log('no left', e.message));
await page.waitForTimeout(400);
a = (await vbb()).attributes;
console.log('ALIGN ATTRS', a.verticalAlign, a.textAlign, a.align);
const cv = await page.evaluate(() => { const d = document.querySelector('iframe[name="editor-canvas"]').contentDocument; const b = d.querySelector('.wp-block-vbb-video-bg'); const c = b.querySelector('.vbbVideoContent'); const v = b.querySelector('video'); return { justify: getComputedStyle(c).justifyContent, ta: getComputedStyle(c).textAlign, fitml: getComputedStyle(c).getPropertyValue('--vbb-fit-ml'), videoSrcs: [...v.querySelectorAll('source')].map(s => s.type + ' ' + s.src), poster: v.poster, posterLayerBg: getComputedStyle(b.querySelector('.vbbPosterLayer')).backgroundImage, currentSrc: v.currentSrc, ready: v.readyState }; });
console.log('CANVAS AFTER', JSON.stringify(cv));
await page.waitForTimeout(1500);
await page.screenshot({ path: OUT + 'editor-ui-configured.png' });
// Layer settings via UI on heading
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.innerBlocks[0].clientId); });
await page.waitForTimeout(800);
const openPanel = async title => { await page.click(`.block-editor-block-inspector .vbbLayerPanel .components-panel__body-toggle:has-text("${title}")`); await page.waitForTimeout(400); };
await openPanel('Animation');
await page.selectOption('.vbbLayerPanel.is-opened select', 'fadeInLeft');
await page.waitForTimeout(300);
const sels = await page.$$('.vbbLayerPanel.is-opened select');
console.log('anim selects', sels.length, JSON.stringify(await page.$$eval('.vbbLayerPanel.is-opened select', s => s.map(x => [...x.options].map(o => o.value)))));
await sels[1].selectOption('0.5');
await page.click('.vbbLayerPanel.is-opened button:has-text("Preview animation")');
await page.waitForTimeout(200);
console.log('PREVIEWING CLASS', await page.evaluate(() => document.querySelector('iframe[name="editor-canvas"]').contentDocument.querySelector('.wp-block-vbb-video-bg h2').className));
await openPanel('Loop Animation');
await page.selectOption('.vbbLayerPanel.is-opened select', 'pulse');
await page.waitForTimeout(300);
console.log('LOOP PANEL', await page.$eval('.vbbLayerPanel.is-opened', e => e.innerText.replace(/\s+/g, ' ')));
await page.$$('.vbbLayerPanel.is-opened select').then(s => s[1].selectOption('1.2'));
await openPanel('Hover & Click');
let hs = await page.$$('.vbbLayerPanel.is-opened select');
await hs[0].selectOption('lift'); await page.waitForTimeout(300);
console.log('HOVER PANEL', await page.$eval('.vbbLayerPanel.is-opened', e => e.innerText.replace(/\s+/g, ' ')));
hs = await page.$$('.vbbLayerPanel.is-opened select');
await hs[1].selectOption('url'); await page.waitForTimeout(300);
await page.fill('.vbbLayerPanel.is-opened input[placeholder="https://"]', 'javascript:alert(1)');
await page.waitForTimeout(300);
await openPanel('Layout & Sizing');
await page.click('.vbbLayerPanel.is-opened input[type=checkbox]');
await openPanel('Responsive');
const rc = await page.$$('.vbbLayerPanel.is-opened input[type=checkbox]');
console.log('RESPONSIVE TOGGLES', rc.length, await page.$eval('.vbbLayerPanel.is-opened', e => e.innerText.replace(/\s+/g, ' ')));
await rc[2].click(); // hide on mobile
await page.waitForTimeout(300);
const rc2 = await page.$$('.vbbLayerPanel.is-opened input[type=checkbox]');
await rc2[4].click(); // animate on tablet -> false
await page.waitForTimeout(300);
// paragraph: position absolute
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.innerBlocks[1].clientId); });
await page.waitForTimeout(800);
await openPanel('Position');
await page.click('.vbbLayerPanel.is-opened input[type=checkbox]');
await page.waitForTimeout(400);
console.log('POSITION PANEL', await page.$eval('.vbbLayerPanel.is-opened', e => e.innerText.replace(/\s+/g, ' ')));
const nums = await page.$$('.vbbLayerPanel.is-opened input[type=number]');
console.log('position number inputs', nums.length);
await nums[0].fill('40'); await nums[1].fill('60'); await page.keyboard.press('Tab');
await page.waitForTimeout(400);
// Typography on paragraph via the panel
await openPanel('Typography');
console.log('TYPO PANEL HTML', (await page.$eval('.vbbLayerPanel.is-opened', e => e.innerText.replace(/\s+/g, ' '))).slice(0, 300));
await page.screenshot({ path: OUT + 'editor-typography-panel.png' });
const layers = await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); return b.innerBlocks.map(x => ({ n: x.name, l: x.attributes.vbbLayer })); });
console.log('LAYER ATTRS', JSON.stringify(layers));
// buttons group
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.innerBlocks[2].clientId); });
await page.waitForTimeout(1500);
console.log('BUTTONS(group) PANELS', JSON.stringify(await page.$$eval('.block-editor-block-inspector .components-panel__body-title', e => e.map(x => x.innerText.trim()))));
// Save
await page.evaluate(() => wp.data.dispatch('core/editor').savePost());
await page.waitForFunction(() => !wp.data.select('core/editor').isSavingPost() && wp.data.select('core/editor').getCurrentPostId(), null, { timeout: 30000 });
await page.waitForTimeout(1500);
const id = await page.evaluate(() => wp.data.select('core/editor').getCurrentPostId());
const raw = await rest(page, nonce, 'GET', `/wp/v2/pages/${id}?context=edit`);
console.log('POST', id, raw.status);
console.log('RAW CONTENT\n' + raw.content.raw);
fs.writeFileSync('ui-post-id.txt', String(id));
// reload editor -> validity
await openEditor(page, `${BASE}/wp-admin/post.php?post=${id}&action=edit`);
await page.waitForTimeout(2000);
const valid = await page.evaluate(() => { const walk = bs => bs.flatMap(b => [{ n: b.name, v: b.isValid }, ...walk(b.innerBlocks)]); return walk(wp.data.select('core/block-editor').getBlocks()); });
console.log('VALIDITY AFTER RELOAD', JSON.stringify(valid));
console.log('LOGS', JSON.stringify([...new Set(logs)], null, 1));
await browser.close();

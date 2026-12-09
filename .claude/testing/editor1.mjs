import { launch, login, watch, openEditor, BASE, OUT, rest } from './lib.mjs';
const browser = await launch();
const { page, nonce } = await login(browser);
const logs = []; watch(page, logs);
const wpInfo = await rest(page, nonce, 'GET', '/');
console.log('WP', wpInfo.name, wpInfo.namespaces?.length);
const me = await rest(page, nonce, 'GET', '/wp/v2/users/me?context=edit');
console.log('USER roles', me.roles);
const plugins = await rest(page, nonce, 'GET', '/wp/v2/plugins');
console.log('ACTIVE PLUGINS', JSON.stringify(plugins.filter?.(p => p.status === 'active').map(p => p.plugin + '@' + p.version)));
const theme = await rest(page, nonce, 'GET', '/wp/v2/themes?status=active');
console.log('THEME', theme[0]?.stylesheet, theme[0]?.version);

await openEditor(page, `${BASE}/wp-admin/post-new.php?post_type=page`);
const bt = await page.evaluate(() => {
  const t = wp.blocks.getBlockType('vbb/video-bg');
  return { title: t.title, category: t.category, supports: t.supports, attrKeys: Object.keys(t.attributes), apiVersion: t.apiVersion, deprecated: (t.deprecated || []).length,
    layerAttrOnHeading: !!wp.blocks.getBlockType('core/heading').attributes.vbbLayer,
    headingDeprecations: (wp.blocks.getBlockType('core/heading').deprecated||[]).filter(d=>d.supports?.vbbLegacyColors).length,
    layerOnVbb: !!t.attributes.vbbLayer, layerOnHtml: !!wp.blocks.getBlockType('core/html').attributes.vbbLayer };
});
console.log('BLOCKTYPE', JSON.stringify(bt));
const tl = await page.evaluate(() => { const el = document.querySelector('.vbbTemplateLibrary'); return el ? { parent: el.parentElement.className, text: el.innerText } : null; });
console.log('TEMPLATE BUTTON', JSON.stringify(tl));

await page.evaluate(() => {
  const b = wp.blocks.createBlock('vbb/video-bg');
  wp.data.dispatch('core/block-editor').insertBlocks(b);
  wp.data.dispatch('core/block-editor').selectBlock(b.clientId);
  wp.data.dispatch('core/edit-post').openGeneralSidebar('edit-post/block');
});
await page.waitForTimeout(2500);
const state = await page.evaluate(() => {
  const be = wp.data.select('core/block-editor');
  const b = be.getBlocks().find(x => x.name === 'vbb/video-bg');
  const walk = bs => bs.map(x => ({ name: x.name, attrs: x.attributes, inner: walk(x.innerBlocks) }));
  return { attrs: b.attributes, inner: walk(b.innerBlocks), valid: b.isValid };
});
console.log('NEW BLOCK', JSON.stringify(state));
const panels = async () => page.evaluate(() => [...document.querySelectorAll('.block-editor-block-inspector .components-panel__body')].map(p => ({ title: p.querySelector('.components-panel__body-title')?.innerText?.trim(), open: p.classList.contains('is-opened'), text: p.innerText.replace(/\s+/g, ' ').slice(0, 600) })));
console.log('PANELS(desktop)', JSON.stringify(await panels(), null, 1));
const insp = await page.evaluate(() => document.querySelector('.block-editor-block-inspector')?.innerText.replace(/\s+/g, ' ').slice(0, 2500));
console.log('INSPECTOR TEXT', insp);
await page.screenshot({ path: OUT + 'editor-new-block.png' });
// toolbar
const toolbar = await page.evaluate(() => [...document.querySelectorAll('.block-editor-block-toolbar button')].map(b => b.getAttribute('aria-label')).filter(Boolean));
console.log('TOOLBAR', JSON.stringify(toolbar));
// open each closed panel
const titles = await page.$$('.block-editor-block-inspector .components-panel__body:not(.is-opened) .components-panel__body-toggle');
for (const t of titles) { await t.click().catch(() => {}); await page.waitForTimeout(300); }
console.log('PANELS(all opened)', JSON.stringify(await panels(), null, 1));
await page.screenshot({ path: OUT + 'editor-panels-open.png' });
// canvas computed
const canvas = page.frameLocator('iframe[name="editor-canvas"]');
const cv = await page.evaluate(() => {
  const d = document.querySelector('iframe[name="editor-canvas"]')?.contentDocument || document;
  const b = d.querySelector('.wp-block-vbb-video-bg'); const cs = e => getComputedStyle(e);
  return { id: b.id, cls: b.className, minH: cs(b).minHeight, h: b.getBoundingClientRect().height, styleTag: b.querySelector('style')?.innerHTML.slice(0, 400), overlayBg: cs(b.querySelector('.vbbVideoOverlay')).backgroundColor, padding: cs(b.querySelector('.vbbVideoContent')).padding };
});
console.log('CANVAS', JSON.stringify(cv));
// Device modes
for (const dev of ['Tablet', 'Mobile', 'Desktop']) {
  await page.evaluate(d => wp.data.dispatch('core/editor').setDeviceType(d), dev);
  await page.waitForTimeout(1500);
  await page.evaluate(() => { const be = wp.data.select('core/block-editor'); const b = be.getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.clientId); });
  await page.waitForTimeout(800);
  const t = await page.evaluate(() => [...document.querySelectorAll('.block-editor-block-inspector .components-panel__body')].slice(0, 3).map(p => p.innerText.replace(/\s+/g, ' ').slice(0, 300)));
  console.log('DEVICE', dev, JSON.stringify(t));
  await page.screenshot({ path: OUT + `editor-device-${dev}.png` });
}
// select heading inner block -> layer panels
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.innerBlocks[0].clientId); });
await page.waitForTimeout(1200);
console.log('HEADING PANELS', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('.block-editor-block-inspector .vbbLayerPanel .components-panel__body-title')].map(e => e.innerText.trim()))));
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.innerBlocks[2].innerBlocks[0].clientId); });
await page.waitForTimeout(1000);
console.log('BUTTON PANELS', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('.block-editor-block-inspector .vbbLayerPanel .components-panel__body-title')].map(e => e.innerText.trim()))));
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.innerBlocks[2].clientId); });
await page.waitForTimeout(1000);
console.log('BUTTONS(group) PANELS', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('.block-editor-block-inspector .vbbLayerPanel .components-panel__body-title')].map(e => e.innerText.trim()))));
// Open each layer panel on heading and dump text
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks().find(x => x.name === 'vbb/video-bg'); wp.data.dispatch('core/block-editor').selectBlock(b.innerBlocks[0].clientId); });
await page.waitForTimeout(800);
const n = await page.$$eval('.block-editor-block-inspector .vbbLayerPanel', els => els.length);
for (let i = 0; i < n; i++) {
  const p = (await page.$$('.block-editor-block-inspector .vbbLayerPanel'))[i];
  await (await p.$('.components-panel__body-toggle')).click(); await page.waitForTimeout(500);
  const txt = await p.evaluate(e => ({ title: e.querySelector('.components-panel__body-title').innerText.trim(), text: e.innerText.replace(/\s+/g, ' ').slice(0, 700), selects: [...e.querySelectorAll('select')].map(s => ({ label: s.closest('.components-base-control')?.querySelector('label')?.innerText, opts: [...s.options].map(o => o.value + '=' + o.text) })) }));
  console.log('LAYERPANEL', JSON.stringify(txt));
  if (i === 1) await page.screenshot({ path: OUT + 'editor-layer-animation.png' });
}
// a block outside a section has no layer panels
await page.evaluate(() => { const p = wp.blocks.createBlock('core/paragraph', { content: 'outside' }); wp.data.dispatch('core/block-editor').insertBlocks(p); wp.data.dispatch('core/block-editor').selectBlock(p.clientId); });
await page.waitForTimeout(800);
console.log('OUTSIDE PANELS', await page.$$eval('.block-editor-block-inspector .vbbLayerPanel', e => e.length));
const content = await page.evaluate(() => wp.data.select('core/editor').getEditedPostContent());
console.log('SAVED CONTENT (new default block)\n' + content);
console.log('LOGS', JSON.stringify(logs, null, 1));
await browser.close();

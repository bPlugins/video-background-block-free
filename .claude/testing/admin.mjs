import { launch, login, watch, openEditor, BASE, OUT, rest } from './lib.mjs';
import fs from 'fs';
const created = JSON.parse(fs.readFileSync('created.json'));
const browser = await launch();
const { ctx, page, nonce } = await login(browser);
// nested raw html
await page.goto(`${BASE}/?page_id=${created.pages.multiNested}&preview=true`);
const nested = await page.evaluate(() => { const inner = document.querySelectorAll('.wp-block-vbb-video-bg')[1]; return { outerHTML: inner.outerHTML.slice(0, 2500), visibleText: inner.innerText.slice(0, 300) }; });
console.log('NESTED INNER', JSON.stringify(nested, null, 1));
// nested youtube: does iframe survive kses?
const ny = await rest(page, nonce, 'POST', '/wp/v2/pages', { title: 'VBB TEST nestedYoutube (temp)', status: 'draft', content: `<!-- wp:vbb/video-bg -->\n<!-- wp:vbb/video-bg {"sourceType":"youtube","youtubeUrl":"https://youtu.be/aqz-KE-bpKQ","minHeight":"200px"} -->\n<!-- wp:paragraph -->\n<p>inner yt</p>\n<!-- /wp:paragraph -->\n<!-- /wp:vbb/video-bg -->\n<!-- /wp:vbb/video-bg -->` });
created.pages.nestedYoutube = ny.id; fs.writeFileSync('created.json', JSON.stringify(created, null, 1));
await page.goto(`${BASE}/?page_id=${ny.id}&preview=true`);
console.log('NESTED YT', JSON.stringify(await page.evaluate(() => { const inner = document.querySelectorAll('.wp-block-vbb-video-bg')[1]; return { iframe: !!inner.querySelector('iframe'), style: !!inner.querySelector('style'), html: inner.outerHTML.slice(0, 600) }; })));
// Dashboard
const logs = []; watch(page, logs);
for (const hash of ['welcome', 'demos', 'pricing', 'feature-comparison', 'settings']) {
  await page.goto(`${BASE}/wp-admin/admin.php?page=video-background-block-dashboard#/${hash}`);
  await page.waitForTimeout(2500);
  const t = await page.evaluate(() => { const r = document.getElementById('video-background-block-dashboard'); return { mounted: !!r?.children.length, nav: [...document.querySelectorAll('.bPlDashboardNav a')].map(a => a.innerText), text: r?.innerText.replace(/\s+/g, ' ').slice(0, 350) }; });
  console.log('DASH', hash, JSON.stringify(t));
  await page.screenshot({ path: `${OUT}dash-${hash}.png` });
}
console.log('DASH LOGS', JSON.stringify([...new Set(logs)]));
// menu
console.log('MENU', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('#toplevel_page_video-background-block-dashboard a')].map(a => a.innerText.trim() + ' -> ' + a.getAttribute('href')))));
console.log('PROMO BANNER', await page.evaluate(() => !!document.getElementById('vbb-promo-banner')));
await page.goto(`${BASE}/wp-admin/admin.php?page=video-background-block-dashboard-deal`);
console.log('DEAL PAGE', (await page.content()).includes('vbbDeal'), await page.title());
// plugins page action links
await page.goto(`${BASE}/wp-admin/plugins.php`);
console.log('ACTION LINKS', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('tr[data-plugin="video-background-block-free/index.php"] .row-actions a')].map(a => a.innerText + ' -> ' + a.href))));
// CPT list
await page.goto(`${BASE}/wp-admin/edit.php?post_type=vbb`);
await page.waitForTimeout(800);
console.log('CPT LIST', JSON.stringify(await page.evaluate(() => ({ cols: [...document.querySelectorAll('thead th')].map(t => t.innerText.trim()), sc: [...document.querySelectorAll('.bPlAdminShortcode input')].map(i => i.value), copyFn: typeof window.copyBPlAdminShortcode }))));
await page.screenshot({ path: `${OUT}cpt-list.png` });
// CPT editor
const elogs = []; watch(page, elogs);
await openEditor(page, `${BASE}/wp-admin/post.php?post=${created.vbb}&action=edit`);
await page.waitForTimeout(2000);
console.log('CPT EDITOR', JSON.stringify(await page.evaluate(() => ({ lock: wp.data.select('core/block-editor').getTemplateLock(), template: wp.data.select('core/block-editor').getSettings().template, blocks: wp.data.select('core/block-editor').getBlocks().map(b => b.name), postType: wp.data.select('core/editor').getCurrentPostType() }))));
await page.evaluate(() => { const b = wp.data.select('core/block-editor').getBlocks()[0]; wp.data.dispatch('core/block-editor').selectBlock(b.clientId); wp.data.dispatch('core/edit-post').openGeneralSidebar('edit-post/block'); });
await page.waitForTimeout(1200);
console.log('CPT CLIPBOARD', await page.evaluate(() => [...document.querySelectorAll('.block-editor-block-inspector button')].map(b => b.innerText).filter(t => t.includes('vbb')).join('|')));
await page.screenshot({ path: `${OUT}cpt-editor.png` });
// Template library
await openEditor(page, `${BASE}/wp-admin/post-new.php?post_type=page`);
await page.click('.vbbTemplateLibrary .bPlTemplatesButton');
await page.waitForTimeout(8000);
const tl = await page.evaluate(() => { const m = document.querySelector('.components-modal__frame'); return m ? { title: m.querySelector('h1')?.innerText, text: m.innerText.replace(/\s+/g, ' ').slice(0, 900), templates: m.querySelectorAll('.template').length, pro: m.querySelectorAll('.templateImportBtn.isPro').length } : null; });
console.log('TEMPLATE LIB', JSON.stringify(tl));
await page.screenshot({ path: `${OUT}template-library.png` });
// import first free template
const imported = await page.evaluate(async () => { const btn = [...document.querySelectorAll('.templateImportBtn:not(.isPro)')][0]; if (!btn) return 'no free btn'; btn.click(); return 'clicked ' + btn.innerText; });
console.log('IMPORT', imported);
await page.waitForTimeout(12000);
const after = await page.evaluate(() => { const walk = bs => bs.flatMap(b => [{ n: b.name, v: b.isValid }, ...walk(b.innerBlocks)]); return { modalOpen: !!document.querySelector('.components-modal__frame'), blocks: walk(wp.data.select('core/block-editor').getBlocks()).slice(0, 40), attrs: JSON.stringify(wp.data.select('core/block-editor').getBlocks()[0]?.attributes || {}).slice(0, 900) }; });
console.log('AFTER IMPORT', JSON.stringify(after));
// Pro template click -> ad modal
if (after.modalOpen === false) { await page.click('.vbbTemplateLibrary .bPlTemplatesButton').catch(() => {}); await page.waitForTimeout(6000); }
const proClick = await page.evaluate(() => { const b = document.querySelector('.templateImportBtn.isPro'); if (!b) return 'no pro btn'; b.click(); return 'clicked'; });
await page.waitForTimeout(1500);
console.log('PRO CLICK', proClick, JSON.stringify(await page.evaluate(() => ({ adModal: !!document.querySelector('.vbbTemplateProModal'), href: location.href }))));
await page.screenshot({ path: `${OUT}template-pro-click.png` });
console.log('EDITOR LOGS', JSON.stringify([...new Set(elogs)].filter(l => !/API version 2|custom components as toolbar|global-styles-css|template prop of InnerBlocks/.test(l))));
await browser.close();

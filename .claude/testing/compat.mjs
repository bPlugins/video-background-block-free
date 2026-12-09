import { launch, login, watch, openEditor, BASE, OUT, rest } from './lib.mjs';
import { cases } from './cases.mjs';
import fs from 'fs';
const browser = await launch();
const { page, nonce } = await login(browser);
const created = JSON.parse(fs.existsSync('created.json') ? fs.readFileSync('created.json') : '{}');
// legacy rgba layer case: build current markup in the editor, then rewrite to the first-build form
await openEditor(page, `${BASE}/wp-admin/post-new.php?post_type=page`);
const legacyLayer = await page.evaluate(() => {
  const h = wp.blocks.createBlock('core/heading', { content: 'Legacy rgba hover', vbbLayer: { hover: { colorOn: true, colors: { color: 'rgba(255, 0, 0, 0.5)', bgType: 'solid', bg: 'rgba(0, 0, 255, 0.25)' } } } });
  const s = wp.blocks.createBlock('vbb/video-bg', {}, [h]);
  const current = wp.blocks.serialize([s]);
  return { current };
});
const legacyMarkup = legacyLayer.current.replace('#ff000080', 'rgba(255, 0, 0, 0.5)').replace('#0000ff40', 'rgba(0, 0, 255, 0.25)');
console.log('CURRENT LAYER MARKUP\n' + legacyLayer.current);
console.log('LEGACY LAYER MARKUP\n' + legacyMarkup);
cases.legacyRgbaLayer = legacyMarkup;
// shortcode CPT
const cpt = await rest(page, nonce, 'POST', '/wp/v2/vbb', { title: 'VBB TEST shortcode (temp)', status: 'publish', content: `<!-- wp:vbb/video-bg {"minHeight":"220px","bgOverlay":{"color":"#80008080"}} -->\n<!-- wp:paragraph -->\n<p>From shortcode</p>\n<!-- /wp:paragraph -->\n<!-- /wp:vbb/video-bg -->` });
console.log('CPT', cpt.id, cpt.status, cpt.code || '');
created.vbb = cpt.id;
cases.shortcode = `<!-- wp:shortcode -->\n[vbb id="${cpt.id}"]\n<!-- /wp:shortcode -->\n\n<!-- wp:paragraph -->\n<p>[vbb id="999999"] invalid id should render nothing</p>\n<!-- /wp:paragraph -->`;
created.pages = created.pages || {};
for (const [k, content] of Object.entries(cases)) {
  const p = await rest(page, nonce, 'POST', '/wp/v2/pages', { title: `VBB TEST ${k} (temp)`, status: 'draft', content });
  created.pages[k] = p.id;
  console.log('created', k, p.id, p.code || '');
}
fs.writeFileSync('created.json', JSON.stringify(created, null, 1));
await browser.close();

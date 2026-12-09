import { launch, login, BASE, rest } from './lib.mjs';
const browser = await launch();
const { page, nonce } = await login(browser);
const inner = `<!-- wp:embed {"url":"https://www.youtube.com/watch?v=aqz-KE-bpKQ","type":"video","providerNameSlug":"youtube","responsive":true} -->
<figure class="wp-block-embed is-type-video is-provider-youtube wp-block-embed-youtube"><div class="wp-block-embed__wrapper">
https://www.youtube.com/watch?v=aqz-KE-bpKQ
</div></figure>
<!-- /wp:embed -->

<!-- wp:search {"label":"Search","buttonText":"Search"} /-->

<!-- wp:html -->
<iframe src="https://example.com" title="x"></iframe><form><input type="email" placeholder="mail"><button>Go</button></form>
<!-- /wp:html -->

<!-- wp:shortcode -->
[gallery]
<!-- /wp:shortcode -->`;
const p = await rest(page, nonce, 'POST', '/wp/v2/pages', { title: 'VBB TEST kses (temp)', status: 'draft', content: `<!-- wp:vbb/video-bg -->\n${inner}\n<!-- /wp:vbb/video-bg -->\n\n${inner}` });
await page.goto(`${BASE}/?page_id=${p.id}&preview=true`);
await page.waitForTimeout(3000);
const r = await page.evaluate(() => {
  const sec = document.querySelector('.wp-block-vbb-video-bg .vbbVideoContent');
  const outside = document.querySelector('.wp-block-vbb-video-bg').parentElement;
  const probe = root => ({ embedIframe: !!root.querySelector('.wp-block-embed iframe'), searchForm: !!root.querySelector('form.wp-block-search, .wp-block-search form'), searchInput: !!root.querySelector('.wp-block-search input'), htmlIframe: !!root.querySelector('iframe[src*="example.com"]'), htmlInput: !!root.querySelector('input[type=email]'), htmlButton: [...root.querySelectorAll('button')].some(b => b.innerText === 'Go') });
  const all = document.querySelector('.entry-content, .wp-block-post-content') || document.body;
  return { insideSection: probe(sec), wholePage: probe(all), insideHtml: sec.innerHTML.slice(0, 900) };
});
console.log(JSON.stringify(r, null, 1));
const d = await rest(page, nonce, 'DELETE', `/wp/v2/pages/${p.id}?force=true`);
console.log('deleted', p.id, d.deleted);
await browser.close();

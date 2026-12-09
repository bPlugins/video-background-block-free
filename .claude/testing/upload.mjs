import { launch, login, BASE } from './lib.mjs';
import fs from 'fs';
const browser = await launch();
const { page, nonce } = await login(browser);
const dir = './media/';
const out = {};
for (const f of fs.readdirSync(dir)) {
  const type = f.endsWith('.mp4') ? 'video/mp4' : f.endsWith('.webm') ? 'video/webm' : 'image/jpeg';
  const r = await page.request.post(`${BASE}/wp-json/wp/v2/media`, { headers: { 'X-WP-Nonce': nonce, 'Content-Disposition': `attachment; filename="${f}"`, 'Content-Type': type }, data: fs.readFileSync(dir + f) });
  const j = await r.json();
  out[f] = { id: j.id, url: j.source_url };
}
fs.writeFileSync('media.json', JSON.stringify(out, null, 1));
console.log(out);
await browser.close();

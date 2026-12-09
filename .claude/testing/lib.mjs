import { chromium } from 'playwright';
export const BASE = process.env.VBB_BASE || 'http://plugins.local';
export const OUT = process.env.VBB_OUT || './shots/';
export async function launch() {
  return chromium.launch({ executablePath: process.env.VBB_CHROME || undefined });
}
export async function login(browser, viewport = { width: 1600, height: 1000 }) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/wp-login.php`);
  await page.fill('#user_login', process.env.VBB_WP_USER || '');
  await page.fill('#user_pass', process.env.VBB_WP_PASS || '');
  await Promise.all([page.waitForNavigation(), page.click('#wp-submit')]);
  const nonce = await (await page.request.get(`${BASE}/wp-admin/admin-ajax.php?action=rest-nonce`)).text();
  return { ctx, page, nonce };
}
export function watch(page, logs) {
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) logs.push(`${m.type()}: ${m.text().slice(0, 300)}`); });
  page.on('pageerror', e => logs.push('pageerror: ' + e.message.slice(0, 300)));
}
export async function rest(page, nonce, method, path, data) {
  const r = await page.request.fetch(`${BASE}/wp-json${path}`, { method, headers: { 'X-WP-Nonce': nonce, 'Content-Type': 'application/json' }, data: data ? JSON.stringify(data) : undefined });
  return r.json();
}
export async function openEditor(page, url) {
  await page.goto(url);
  await page.waitForFunction(() => window.wp?.data?.select('core/editor')?.getCurrentPostId?.() && window.wp.blocks.getBlockType('vbb/video-bg'), null, { timeout: 60000 });
  await page.evaluate(() => {
    try { wp.data.dispatch('core/preferences').set('core/edit-post', 'welcomeGuide', false); } catch (e) {}
    try { wp.data.dispatch('core/preferences').set('core', 'welcomeGuide', false); } catch (e) {}
  });
  await page.keyboard.press('Escape').catch(() => {});
  await page.waitForTimeout(1500);
}

// Shared helpers for the old-user regression kit. See README.md in this folder.
// Credentials come from VBB_WP_USER / VBB_WP_PASS (never write them into a file).
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

export const KIT = path.dirname(fileURLToPath(import.meta.url)).replace(/\\/g, '/') + '/';
export const BASE = process.env.VBB_BASE || 'http://plugins.local';
// Run-time files (state, screenshots, captures) live outside git by default.
export const WORK = (process.env.VBB_WORK || KIT + 'runs/').replace(/\\/g, '/').replace(/\/?$/, '/');
fs.mkdirSync(WORK, { recursive: true });

// Playwright is not a dependency of the plugin. Point VBB_PLAYWRIGHT at any installed copy
// (e.g. C:/…/node_modules/playwright/index.mjs) or install it next to this kit.
const pw = await import(process.env.VBB_PLAYWRIGHT ? pathToFileURL(process.env.VBB_PLAYWRIGHT).href : 'playwright');
const chromium = pw.chromium || pw.default.chromium;

export const launch = () => chromium.launch({ executablePath: process.env.VBB_CHROME || undefined });

export async function login(browser, viewport = { width: 1600, height: 1000 }) {
	if (!process.env.VBB_WP_USER || !process.env.VBB_WP_PASS) throw new Error('Set VBB_WP_USER and VBB_WP_PASS');
	const ctx = await browser.newContext({ viewport });
	const page = await ctx.newPage();
	await page.goto(`${BASE}/wp-login.php`);
	await page.fill('#user_login', process.env.VBB_WP_USER);
	await page.fill('#user_pass', process.env.VBB_WP_PASS);
	await Promise.all([page.waitForURL(/wp-admin/, { timeout: 90000, waitUntil: 'domcontentloaded' }), page.click('#wp-submit')]);
	const nonce = await (await page.request.get(`${BASE}/wp-admin/admin-ajax.php?action=rest-nonce`)).text();
	return { ctx, page, nonce };
}

export async function rest(page, nonce, method, p, data) {
	const r = await page.request.fetch(`${BASE}/wp-json${p}`, { method, headers: { 'X-WP-Nonce': nonce, 'Content-Type': 'application/json' }, data: data ? JSON.stringify(data) : undefined });
	return r.json();
}

export async function openEditor(page, id) {
	await page.goto(`${BASE}/wp-admin/post.php?post=${id}&action=edit`);
	await page.waitForFunction(() => window.wp?.data?.select('core/editor')?.getCurrentPostId?.() && window.wp.blocks.getBlockType('vbb/video-bg'), null, { timeout: 90000 });
	await page.evaluate(() => {
		try { wp.data.dispatch('core/preferences').set('core/edit-post', 'welcomeGuide', false); } catch (e) {}
		try { wp.data.dispatch('core/preferences').set('core', 'welcomeGuide', false); } catch (e) {}
		// The Settings sidebar changes the canvas width, so every capture runs with it closed.
		try { wp.data.dispatch('core/interface').disableComplementaryArea('core'); } catch (e) {}
	});
	await page.keyboard.press('Escape').catch(() => {});
	await page.waitForTimeout(2000);
}

export const readJSON = (f, fallback) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : fallback);
export const writeJSON = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 1));
export const STATE = WORK + 'state.json';

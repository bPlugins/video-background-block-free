// Compares two ui.mjs results. Usage: node ui-diff.mjs <ui-before.json> <ui-after.json>
// Lists every panel, control label, toolbar button, Template Library text, admin page text and console message
// that was added or removed. Screenshot folders (ui-<label>/) can then be checked side by side for those items.
import fs from 'fs';

const [a, b] = process.argv.slice(2).map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
const report = [];
const flat = (v, p = '', o = {}) => {
	if (Array.isArray(v) && v.every(x => 'string' === typeof x)) { o[p] = v; return o; }
	if (Array.isArray(v)) { v.forEach((x, i) => flat(x, `${p}/${x?.title ?? i}`, o)); return o; }
	if (v && 'object' === typeof v) { Object.entries(v).forEach(([k, x]) => flat(x, p ? `${p}/${k}` : k, o)); return o; }
	o[p] = [String(v)];
	return o;
};
// Warnings caused by the test scripts themselves, not by the plugin.
const NOISE = /interface scope is deprecated/;
[a, b].forEach(x => { if (Array.isArray(x.logs)) x.logs = x.logs.filter(l => !NOISE.test(l)); });
const A = flat(a), B = flat(b);
for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
	if (!A[k]) { report.push(`+ ${k}: ${B[k].join(' · ').slice(0, 300)}`); continue; }
	if (!B[k]) { report.push(`- ${k}: ${A[k].join(' · ').slice(0, 300)}`); continue; }
	const gone = A[k].filter(x => !B[k].includes(x)), added = B[k].filter(x => !A[k].includes(x));
	const order = !gone.length && !added.length && A[k].join('\u0000') !== B[k].join('\u0000');
	if (gone.length || added.length || order) report.push(`~ ${k}` + (gone.length ? `\n   - ${gone.join('\n   - ')}` : '') + (added.length ? `\n   + ${added.join('\n   + ')}` : '') + (order ? '\n   (same items, different order)' : ''));
}
console.log(report.length ? report.join('\n') : 'NO UI DIFFERENCES');

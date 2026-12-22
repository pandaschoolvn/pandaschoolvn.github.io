// Soát kho Ngữ văn 6–9: cú pháp, đáp án trùng, đáp án đúng dài trội, số câu khác nhau mỗi bài. Chạy: node tools/vancheck.js . [show 9.2 | dai]
const fs = require('fs'), vm = require('vm'), path = require('path'), root = process.argv[2] || '.';
const src = fs.readFileSync(path.join(root, 'tools/check.js'), 'utf8'), files = src.match(/for \(const f of (\[[^\]]+\])/)[1];
const el = () => ({ style: {}, classList: { add() { }, remove() { }, toggle() { } }, appendChild() { }, addEventListener() { }, querySelector: () => el(), querySelectorAll: () => [], setAttribute() { } });
const ctx = { console, setTimeout() { }, setInterval() { }, clearInterval() { }, clearTimeout() { }, navigator: {}, location: { hash: '', search: '' }, addEventListener() { }, document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of eval(files)) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const D = ctx.VAN_DATA, all = []; let bad = 0; const say = (...a) => { bad++; console.log(...a); };
Object.entries(D.W).forEach(([k, r]) => r.forEach(x => all.push([k, x]))); for (const o of ['GEN', 'GR']) Object.entries(D[o]).forEach(([k, s]) => D.L(s).forEach(x => all.push([o + ':' + k, x])));
D.WR.forEach((w, i) => D.L(w[1]).forEach(x => all.push(['WR' + i, x]))); D.COMMON.forEach(x => all.push(['COMMON', x])); D.PASS.forEach((p, i) => p.qs.forEach(x => all.push(['PASS' + i + p.g, x])));
let dai = 0, ex = 0; const seen = new Set();
all.forEach(([k, r]) => {
  if (r.length !== 5 && !(r.length === 4)) say('SỐ Ô', k, r.join('|')); if (r.some(x => !x || !x.trim())) say('Ô TRỐNG', k, r[0]);
  if (new Set(r.slice(1).map(x => x.trim().toLowerCase())).size !== r.length - 1) say('ĐÁP ÁN TRÙNG', k, r[0]);
  if (!k.startsWith('PASS')) { const id = k + r[0]; if (seen.has(id)) say('CÂU TRÙNG', k, r[0]); seen.add(id); }
  if (r.ex) ex++; const m = Math.max(...r.slice(2).map(x => x.length)); if (r[1].length > 24 && r[1].length > m * 2.2) { dai++; if (process.argv[3] === 'dai') console.log(k, r.join(' | ')); }
});
console.log('câu trong kho:', all.length, '· có lời giải riêng:', ex, '· đáp án đúng dài trội:', dai);
for (const k of Object.keys(D.W)) { const [g, key] = k.split(/:(.*)/); if (!ctx.CURRICULUM[g].van.some(T => T.l.some(t => t.toLowerCase().includes(key.toLowerCase())))) say('KHÔNG KHỚP BÀI NÀO', k); }
const R = vm.runInContext(`(() => { const o = []; for (let g = 6; g <= 9; g++) topicsOf(g, 'van').forEach((T, ci) => T.l.forEach((t, li) => { if (lessonKind(t) !== 'lesson') return; const f = rawGen(g, 'van', ci, li), s = new Set(); if (f) for (let i = 0; i < 700; i++) { const q = f(); s.add((q.pass || '').slice(0, 30) + q.q); } o.push([g, ci, li, t, s.size, [...s].slice(0, 6)]); })); return o; })()`, ctx);
for (const g of [6, 7, 8, 9]) { const L = R.filter(r => r[0] === g); console.log('lớp', g, ':', L.length, 'bài · ít nhất', Math.min(...L.map(r => r[4])), '· dưới 15 câu:', L.filter(r => r[4] < 15).map(r => r[3] + ' ' + r[4]).join('; ') || 'không'); }
if (process.argv[3] === 'show') R.filter(r => r[0] + '.' + r[1] === process.argv[4]).forEach(r => console.log('\n' + r[3], r[4] + '\n  ' + r[5].join('\n  ')));
console.log('lỗi:', bad);

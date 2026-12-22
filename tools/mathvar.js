// Đếm số kiểu câu khác nhau (bỏ số, tên riêng, tên đồ vật) của mỗi bài Toán: node tools/mathvar.js . <lớp> [show]
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.', g = +process.argv[3] || 3, show = process.argv[4];
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { } });
const ctx = { console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, setTimeout, clearTimeout, setInterval, clearInterval,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
const all = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
for (const f of all.slice(0, all.indexOf('js/content.js') + 1)) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
ctx.G = g; ctx.SHOW = show;
console.log(vm.runInContext(`(() => { const L = [], NM = new RegExp('(^|[^\\\\p{L}])(' + NAMES.join('|') + ')(?=[^\\\\p{L}]|$)', 'gu');
  topicsOf(G, 'toan').forEach((T, ci) => (T.l.length ? T.l.map((t, i) => [t, i]) : [[T.t, -1]]).forEach(([t, li]) => { if (lessonKind(t) !== 'lesson') return;
    const f = rawGen(G, 'toan', ci, li), M = {}; let lv = 0;
    for (let i = 0; i < 400; i++) { const q = f(), s = q.q.replace(/<span class="fr">.*?<\\/span>/g, '#').replace(/<[^>]+>/g, ' ').replace(/[\\d.,]*\\d/g, '#').replace(NM, '$1X').replace(/\\s+/g, ' ').trim(); if (/(Hỏi|Tính|Tìm) .*[?.]$/.test(s) && s.length > 60) lv++; (M[s] = M[s] || [0, q])[0]++; }
    const ks = Object.keys(M); L.push(String(ks.length).padStart(3) + ' kiểu, ' + String(Math.round(lv / 4)).padStart(3) + '% lời văn | ' + T.t.slice(0, 12) + ' | ' + t.slice(0, 80));
    if (SHOW) ks.sort((a, b) => M[b][0] - M[a][0]).slice(0, 40).forEach(k => L.push('       ' + M[k][0] + '× ' + M[k][1].q.replace(/<[^>]+>/g, ' ').slice(0, 170) + ' => ' + (M[k][1].ans || M[k][1].ch[M[k][1].a]).toString().replace(/<[^>]+>/g, ' ')));
  })); return L.join('\\n'); })()`, ctx));

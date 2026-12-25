// Kiểm tra câu Tiếng Anh lớp 3, 5 theo Unit (js/en35.js). Chạy: node tools/encheck.js . [show 3.7]
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.', show = process.argv[3] === 'show' ? process.argv[4] : '';
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { }, toggle() { }, contains() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { }, insertAdjacentHTML() { }, onclick: null });
const ctx = { console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, isFinite, setTimeout, clearTimeout, setInterval, clearInterval, document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; ctx.SHOW = show; vm.createContext(ctx);
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/cloud.js');
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const r = vm.runInContext(`(() => {
  const E = EN35, bad = [], out = [], T = (n, c, i) => { if (!c) bad.push(n + ' ' + JSON.stringify(i || '').slice(0, 200)); }; let n = 0, long = 0, nd = 0;
  for (const g of [3, 5]) for (let k = 1; k <= 20; k++) {
    const id = g + '.' + k, u = E.U[id]; if (!u) { bad.push('thiếu ' + id); continue; }
    T(id + ' đủ mục', u.w.length >= 8 && u.s.length >= 6 && u.d.length >= 4 && u.r.length && u.t.length >= 2 && u.trap);
    T(id + ' từ trùng', new Set(u.w.map(x => x[0])).size === u.w.length && new Set(u.w.map(x => x[1])).size === u.w.length, u.w); T(id + ' nghĩa trống', u.w.every(x => x[1]));
    T(id + ' câu trùng', new Set(u.s.map(x => x.full)).size === u.s.length && new Set(u.s.map(x => x.vi)).size === u.s.length);
    u.s.forEach(x => { T(id + ' điền từ', x.bad.length === 3 && new Set([x.ok, ...x.bad]).size === 4 && /[.?!]$/.test(x.full) && /[.?!]$/.test(x.vi) && !/[{}\\/]/.test(x.full), x); });
    [...u.d, ...u.r.flatMap(x => x.qs)].forEach(x => T(id + ' hỏi đáp', x[2].length === 3 && new Set([x[1], ...x[2]]).size === 4 && x[0], x));
    u.d.forEach(x => { nd++; if (x[2].every(y => y.length < x[1].length)) long++; });
    for (const kind of Object.keys(E.K)) { const S = new Set(); for (let i = 0; i < 60; i++) { const q = E.make(u, kind); n++; T(id + ' ' + kind, q && q.ch.length >= 3 && new Set(q.ch).size === q.ch.length && q.ch[q.a] && q.ex && !/undefined|null|NaN/.test(JSON.stringify(q)), q); S.add(q.q + (q.say || '')); if (SHOW === id && S.size > (S.sz || 0)) { S.sz = S.size; out.push(kind + ': ' + q.q.replace(/<[^>]+>/g, ' ') + (q.say ? ' [đọc: ' + q.say + ']' : '') + ' → ' + q.ch[q.a] + ' | ' + q.ch.filter((_, j) => j !== q.a).join(' | ')); } } }
    for (let i = 0; i < 30; i++) { const q = E.orderQ(u); T(id + ' xếp từ', q && fracOf(q, (() => { const L = [...q.tiles], w = [...q.ans.slice(0, -1).split(' '), q.ans.slice(-1)]; return w.map(x => { const j = L.indexOf(x); L[j] = null; return j; }); })()) === 1, q); }
  }
  // thẻ Trọng tâm: mọi lớp, mọi bài học đều có
  for (const g of [1, 2, 3, 4, 5, 6, 7, 8, 9]) topicsOf(g, 'en').forEach(t => { if (!/Unit|Review|Funtime/.test(t.t)) return; const x = E.tipsFor(g, t.t); T('trọng tâm ' + g + ' ' + t.t, x && x[0].length >= 2 && x[0].every(y => y && y.length < 220 && !/undefined| \\| /.test(y)) && x[1], x); });
  // số câu khác nhau của mỗi bài
  const few = []; for (const g of [3, 5]) topicsOf(g, 'en').forEach((t, ci) => t.l.forEach((x, li) => { if (lessonKind(x) !== 'lesson') return; const f = rawGen(g, 'en', ci, li), M = new Set(); for (let i = 0; i < 700; i++) { const q = f(); if (q) M.add(q.q + '|' + (q.say || '') + '|' + (q.ch ? q.ch[q.a] : q.ans)); } few.push([M.size, g + ' ' + t.t + ' / ' + x]); }));
  few.sort((a, b) => a[0] - b[0]); return { bad, out, n, long, nd, few: few.slice(0, 6), med: few[few.length >> 1][0], cnt: few.length };
})()`, ctx);
r.out.forEach(x => console.log(x)); [...new Set(r.bad)].slice(0, 30).forEach(b => console.log('SAI', b));
console.log('bài', r.cnt, '· ít câu nhất', r.few.map(x => x.join(': ')).join(' ; '), '· trung vị', r.med); console.log('câu', r.n, '· hỏi đáp có đáp án đúng dài nhất', r.long + '/' + r.nd, '· lỗi', r.bad.length); process.exit(r.bad.length ? 1 : 0);

// Kiểm tra Phiêu lưu của Gấu: mọi lớp, mọi vùng, mọi chặng ra đủ câu trắc nghiệm hợp lệ. node tools/advcheck2.js .
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.';
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { }, toggle() { } }, style: {}, querySelector: () => null, querySelectorAll: () => [], appendChild() { }, insertAdjacentHTML() { }, onclick: null });
const ctx = { console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, isFinite, setTimeout, clearTimeout, setInterval, clearInterval,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => !/cloud/.test(f));
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const res = vm.runInContext(`(() => {
  const errs = [], per = {}; let total = 0;
  for (let g = 1; g <= 9; g++) { let n = 0;
    for (let L = 0; L < ADVENTURE.LANDS.length; L++) for (let k = 0; k < 6; k++) {
      const next = ADVENTURE.questionMaker(g, L, k); if (!next) { errs.push([g, L, k, 'NO GEN']); continue; }
      for (let i = 0; i < 25; i++) { const q = next(); if (!q) { errs.push([g, L, k, 'RAN OUT at ' + i]); break; }
        total++; n++; const txt = q.q + ' ' + q.ch.join(' ');
        if (/NaN|undefined|Infinity/.test(txt)) errs.push([g, L, k, 'BAD ' + txt.slice(0, 120)]);
        if (!(q.a >= 0 && q.a < q.ch.length) || new Set(q.ch.map(String)).size !== q.ch.length) errs.push([g, L, k, 'CH ' + q.ch.join('|')]);
      } }
    const h = ADVENTURE.hardMaker(g); const kinds = new Set(); // câu khó (đường khó, Tháp)
    for (let i = 0; i < 400; i++) { const q = h(); if (!q) { errs.push([g, 'hard', 'NULL']); break; } total++; kinds.add(q._s); const txt = q.q + ' ' + q.ch.join(' ');
      if (/NaN|undefined|Infinity/.test(txt)) errs.push([g, 'hard', 'BAD ' + txt.slice(0, 120)]);
      if (!(q.a >= 0 && q.a < q.ch.length) || new Set(q.ch.map(String)).size !== q.ch.length) errs.push([g, 'hard', 'CH ' + q.q.slice(0, 80) + q.ch.join('|')]); }
    if (kinds.size < 3) errs.push([g, 'hard', 'thiếu môn: ' + [...kinds]]);
    per[g] = n; }
  for (let L = 0; L < ADVENTURE.LANDS.length; L++) { if (ADVD.STORY[L].a.length < 3 || ADVD.SCENE[L].length !== 3) errs.push(['truyện', L]); for (let k = 0; k < 6; k++) if (!ADVENTURE.foe(L, k).tr.every(t => ADVD.TRICK[t])) errs.push(['chiêu', L, k]); }
  for (let n = 1; n <= 130; n++) { const f = ADVENTURE.towerFoe(n); if (!f.ic || !f.name || !(f.hp > 0) || !f.tr.length || !f.tr.every(t => ADVD.TRICK[t]) || !f.zone || n % 5 === 0 && ADVENTURE.floorKind(n) !== 'fight') errs.push(['tháp', n]); }
  if (new Set(ADVENTURE.GEAR.map(g => g[0])).size !== 38) errs.push(['đồ', ADVENTURE.GEAR.length]);
  const p = { grade: 5, lessons: {}, games: {}, exams: [], journey: null };
  const st = ADVENTURE.stats(p);
  return { errs, per, total, st, foes: [0, 7, 11].map(L => [ADVENTURE.foe(L, 0), ADVENTURE.foe(L, 5)]) };
})()`, ctx);
console.log('questions:', res.total, JSON.stringify(res.per));
console.log('hero lv1:', JSON.stringify(res.st));
console.log('foes:', JSON.stringify(res.foes.map(x => x.map(f => f.name + ' hp' + f.hp + ' atk' + f.atk))));
console.log('errors:', res.errs.length); res.errs.slice(0, 30).forEach(e => console.log(e.join(' :: ')));

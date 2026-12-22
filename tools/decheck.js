// Kiểm tra bộ đề lớp 1–9 (dethi2.js, dethi3.js, dethi3v.js): node tools/decheck.js . [show]
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.', show = process.argv[3] === 'show';
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { }, onclick: null });
const ctx = { window: {}, console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, setTimeout, clearTimeout, setInterval, clearInterval,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const ALL = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]), STOP = ALL.indexOf('js/dethi3v.js');
for (const f of ALL.slice(0, STOP + 1).concat(ALL.slice(STOP + 1).filter(f => /tntv|thibank|vio|advmath/.test(f))))
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
ctx.SHOW = show;
const r = vm.runInContext(`(() => {
  const errs = [], cnt = {}; let n = 0;
  const bad = t => /NaN|undefined|Infinity|null|\\[object/.test(t);
  for (let g = 1; g <= 9; g++) for (const s of SUBJECTS(g).map(x => x.id)) for (const term of ['gk1', 'ck1', 'gk2', 'ck2']) for (let k = 1; k <= DETHI.nDe(g, s); k++) {
    let d; try { d = DETHI.buildDe(g, s, term, k); } catch (e) { errs.push([g, s, term, k, 'THROW ' + e.stack.split('\\n').slice(0, 2).join(' ')]); continue; }
    if (!d || !d.qs.length) { errs.push([g, s, term, k, 'EMPTY']); continue; }
    n++; const pts = d.qs.reduce((a, q) => a + (q.pt || 0), 0) + (d.paper || []).reduce((a, x) => a + x.max, 0);
    const want = d.half ? 20 : 10; if (Math.abs(pts - want) > 1e-6) errs.push([g, s, term, k, 'PTS ' + pts]);
    d.qs.forEach((q, i) => {
      const txt = JSON.stringify(q); if (bad(txt)) errs.push([g, s, term, k, 'BAD ' + txt.slice(0, 160)]);
      if (q.type === 'multi') q.parts.forEach(p => { if (!isFinite(+p.ans) || +p.ans < 0) errs.push([g, s, term, k, 'MULTI ' + p.q + '=' + p.ans]); });
      else if (q.type === 'ds') { if (q.items.length !== 4) errs.push([g, s, term, k, 'DS']); }
      else if (q.type === 'match') { if (q.left.length < 3 || new Set(q.right).size !== q.left.length || q.ans.some(x => x < 0)) errs.push([g, s, term, k, 'MATCH']); }
      else if (q.type === 'order') { if (q.tiles.length < 3) errs.push([g, s, term, k, 'ORD']); }
      else if (q.type === 'input') { if (!isFinite(+q.ans)) errs.push([g, s, term, k, 'ANS ' + q.ans]); }
      else if (!q.ch || new Set(q.ch.map(String)).size !== q.ch.length || !(q.a >= 0)) errs.push([g, s, term, k, 'MC ' + txt.slice(0, 120)]);
    });
    if (SHOW && k === 1 && (term === 'ck1' || term === 'ck2')) { console.log('=== Lớp ' + g + ' ' + s + ' ' + term + ' (' + d.minutes + "')"); d.qs.forEach((q, i) => console.log((i + 1) + '. [' + (+q.pt.toFixed(2)) + 'đ ' + (q.sec || '') + '] ' + q.q.replace(/<[^>]+>/g, ' ').slice(0, 110) + ' || ' + (q.type === 'multi' ? q.parts.map(p => p.q + '=' + p.ans).join('; ') : q.type === 'ds' ? q.items.map(x => x.s + (x.ok ? ' Đ' : ' S')).join('; ') : q.type === 'order' ? q.tiles.join('/') + ' -> ' + q.full : q.type === 'match' ? q.left.map((l, i) => l + ' = ' + q.right[q.ans[i]]).join('; ') : q.type === 'input' ? q.ans : q.ch.join(' | ').replace(/<[^>]+>/g, '') + ' => ' + q.ch[q.a]))); (d.paper || []).forEach(x => console.log('  ✍ ' + x.name + ' ' + x.max + 'đ: ' + x.html.replace(/<[^>]+>/g, ' ').slice(0, 120))); }
  }
  return { n, errs: errs.slice(0, 40), nerr: errs.length };
})()`, ctx);
console.log('đề:', r.n, 'errors:', r.nerr); r.errs.forEach(e => console.log(e.join(' | ')));

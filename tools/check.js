const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2];
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { }, onclick: null });
const ctx = { window: {}, console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, setTimeout, clearTimeout, setInterval, clearInterval,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data/curriculum.js', 'js/core.js', 'js/math.js', 'js/math2.js', 'js/math35.js', 'js/toan3.js', 'js/toan5.js', 'js/toanthem.js', 'js/toanthem2.js', 'js/toanthem3.js', 'js/toanthem4.js', 'js/toanthem5.js', 'js/toanthem6.js', 'js/toanthem7.js', 'js/lang.js', 'js/english.js', 'js/nghe.js', 'js/en12.js', 'js/en35.js', 'js/entips.js', 'js/tiengviet.js', 'js/docthem.js', 'js/tiengviet1.js', 'js/docthem2.js', 'js/nguvan.js', 'js/vanthem.js', 'js/vanthem2.js', 'js/vande.js', 'js/advvan.js', 'js/advanced.js', 'js/advmath2.js', 'js/advmath3.js', 'js/advmath4.js', 'js/advmath5.js', 'js/advhard.js', 'js/vio.js', 'js/vio2.js', 'js/advtv.js', 'js/advtv2.js', 'js/content.js', 'js/monkhac.js', 'js/mk3.js', 'js/mk5.js', 'js/mk5b.js', 'js/mk4.js', 'js/mk4b.js', 'js/mk4c.js', 'js/mkdd.js', 'js/mk12.js', 'js/tin67.js', 'js/tin89.js', 'js/gdcd.js', 'js/cn69.js', 'js/khtn6.js', 'js/khtn7.js', 'js/khtn8.js', 'js/khtn9.js', 'js/lsdl6.js', 'js/lsdl7.js', 'js/lsdl8.js', 'js/lsdl9.js', 'js/mkthem3.js', 'js/mkthem5.js', 'js/mkthem5b.js', 'js/quiz.js', 'js/screens.js', 'js/viet.js', 'js/dethi.js', 'js/games.js', 'js/tntv.js', 'js/khothem.js', 'js/thibank.js'])
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const res = vm.runInContext(`(() => {
  const errs = [], cov = {}; let total = 0;
  for (let g = 1; g <= 9; g++) for (const s of SUBJECTS(g).map(x => x.id)) {
    const tops = topicsOf(g, s); let n = 0, ok = 0;
    tops.forEach((T, ci) => (T.l.length ? T.l.map((t, li) => li) : [-1]).forEach(li => {
      n++; const r = resolveLesson(g, s, ci, li); if (!r.gen) return; ok++;
      for (let k = 0; k < 40; k++) {
        let q; try { q = r.gen(); } catch (e) { errs.push([g, s, r.title, 'THROW ' + e.message]); return; }
        total++;
        const txt = q.q + ' ' + (q.ch || []).join(' ') + ' ' + (q.ans || '');
        if (/NaN|undefined|Infinity|null/.test(txt)) { errs.push([g, s, r.title, 'BAD ' + txt.slice(0, 140)]); return; }
        if (q.type === 'input') { if (!isFinite(+q.ans)) { errs.push([g, s, r.title, 'ANS ' + q.ans]); return; } }
        else {
          if (!q.ch || q.ch.length < 2) { errs.push([g, s, r.title, 'FEW ' + txt.slice(0, 100)]); return; }
          if (new Set(q.ch.map(String)).size !== q.ch.length) { errs.push([g, s, r.title, 'DUP ' + q.ch.join(' | ')]); return; }
          if (!(q.a >= 0 && q.a < q.ch.length)) { errs.push([g, s, r.title, 'IDX ' + q.a]); return; }
        }
      }
    }));
    cov[g + s] = ok + '/' + n;
  }
  return { errs, cov, total };
})()`, ctx);
console.log('questions generated:', res.total);
console.log('coverage:', JSON.stringify(res.cov));
const by = {}; res.errs.forEach(e => { const k = e[3].slice(0, 4) + ' ' + e[0] + e[1]; (by[k] = by[k] || []).push(e); });
console.log('errors:', res.errs.length);
res.errs.slice(0, 60).forEach(e => console.log(e.join(' :: ')));

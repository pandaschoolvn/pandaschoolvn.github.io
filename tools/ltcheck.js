// Kiểm tra khu Luyện thi: node tools/ltcheck.js . [show]
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.', show = process.argv[3] === 'show';
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { }, toggle() { }, contains() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { }, insertAdjacentHTML() { }, onclick: null });
const ctx = { window: {}, console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, isFinite, setTimeout, clearTimeout, setInterval, clearInterval,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; ctx.SHOW = show; vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/cloud.js');
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const res = vm.runInContext(`(() => {
  const { stagesFor, ROUNDS, ARENA } = LT_DEBUG, errs = [], cnt = {}, samples = [];
  const bad = t => /NaN|undefined|Infinity|null|\\[object/.test(String(t));
  const strip = t => String(t).replace(/<[^>]+>/g, '|');
  for (const s of Object.keys(ARENA)) for (let g = ARENA[s].g1; g <= ARENA[s].g2; g++) for (let r = 1; r <= ROUNDS; r++) for (let rep = 0; rep < 6; rep++) {
    let st; try { st = stagesFor(s, g, r); } catch (e) { errs.push([s, g, r, 'THROW ' + e.stack.split('\\n').slice(0, 2).join(' ')]); continue; }
    st.forEach((x, k) => {
      const E = m => errs.push([s, g, r, x.type, m]); cnt[x.type] = (cnt[x.type] || 0) + 1;
      if (rep === 0 && r <= 2 && SHOW) samples.push([s, g, r, x.type, x.title, JSON.stringify(x.items || x.qs.map(q => q.q)).slice(0, 400)]);
      if (bad(JSON.stringify(x.items || '')) ) E('BAD ' + JSON.stringify(x.items).slice(0, 200));
      if (x.type === 'pairs' || x.type === 'match') {
        const need = x.type === 'match' ? (s === 'tv' && g >= 3 ? 3 : 5) : (g <= 2 && s !== 'toan' ? 6 : 6);
        if (x.items.length < need) E('FEW ' + x.items.length + ' ' + x.title);
        const all = x.items.flat().map(strip);
        if (x.type === 'pairs' && new Set(all).size !== all.length) E('DUP ' + all.join(' ; '));
        if (x.type === 'match') { const L = x.items.map(i => strip(i[0])), R = x.items.map(i => strip(i[1])); if (new Set(L).size !== L.length || new Set(R).size !== R.length) E('DUPM ' + all.join(' ; ')); }
      }
      if (x.type === 'sort') {
        if (x.items.length < 5) E('FEW sort ' + x.items.length);
        if (new Set(x.items.map(i => i.v)).size !== x.items.length) E('DUPV');
        if (new Set(x.items.map(i => strip(i.t))).size !== x.items.length) E('DUPT');
        if (x.items.some(i => !isFinite(i.v))) E('VAL');
      }
      if (x.type === 'order') x.items.forEach(i => { if (i.tiles.length < 2 || [...i.tiles].sort().join('|') !== [...i.ans].sort().join('|')) E('ORDER ' + JSON.stringify(i)); });
      if (x.type === 'bank') { if (x.items.length < 4 || x.bank.length !== x.items.length + 2 || new Set(x.bank).size !== x.bank.length || x.items.some(i => !x.bank.includes(i.a) || i.s.split('___').length !== 2)) E('BANK ' + JSON.stringify(x).slice(0, 200)); }
      if (x.type === 'choose') x.items.forEach(i => { const bl = i.parts.filter(t => typeof t !== 'string'); if (!bl.length || bl.some(b => b.opts.length < 2 || !b.opts.includes(b.a) || new Set(b.opts).size !== b.opts.length)) E('CHOOSE ' + JSON.stringify(i)); });
      if (x.type === 'group') { if (x.groups.length < 2 || x.items.length < 6 || new Set(x.items.map(i => i.w)).size !== x.items.length || x.items.some(i => !(i.k >= 0 && i.k < x.groups.length))) E('GROUP ' + JSON.stringify(x).slice(0, 200)); }
      if (x.type === 'typein') { if (x.items.length < 6 || x.items.some(i => !i.a || (i.s.match(/…/g) || []).length !== 1)) E('TYPEIN ' + JSON.stringify(x.items).slice(0, 200)); }
      if (x.type === 'spell') x.items.forEach(i => { if (!i.miss || !/gap/.test(i.mask)) E('SPELL ' + i.word); });
      if (x.type === 'quiz') {
        if (x.qs.length < 8) E('FEWQ ' + x.qs.length);
        x.qs.forEach(q => { const t = q.q + ' ' + (q.ch || []).join(' ') + ' ' + (q.ans ?? ''); if (bad(t)) E('BADQ ' + t.slice(0, 120));
          if (q.type === 'input' ? !isFinite(+q.ans) : !(q.ch && q.a >= 0 && q.a < q.ch.length && new Set(q.ch.map(String)).size === q.ch.length)) E('Q ' + t.slice(0, 120)); });
      }
    });
  }
  return { errs, cnt, samples };
})()`, ctx);
console.log('stages:', JSON.stringify(res.cnt));
console.log('errors:', res.errs.length);
res.errs.slice(0, 40).forEach(e => console.log(e.join(' :: ')));
res.samples.forEach(s => console.log(s.join(' | ')));

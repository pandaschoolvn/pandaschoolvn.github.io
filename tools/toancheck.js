// Kiểm tra các dạng t3_*, t5_*, te3_*, te5_* : tính lại mọi phép tính trong lời giải, phạm vi số, đáp án trùng. node tools/toancheck.js . [show]
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.', show = process.argv[3];
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { } });
const ctx = { console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, setTimeout, clearTimeout, setInterval, clearInterval,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
const all = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
for (const f of all.slice(0, all.indexOf('js/content.js') + 1)) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const JOBS = vm.runInContext(`(() => { const S = new Map(); MATH_RULES.forEach(r => r.skills.forEach(s => { if (/^(te?[35]|tf|tg)_/.test(s[0])) S.set(JSON.stringify(s), s); })); return [...S.values()]; })()`, ctx).filter((_, i) => { const [a, b] = (process.env.PART || '1/1').split('/'); return i % b === a - 1; }); // PART=1/4 … 4/4: chạy song song từng phần
const SK = vm.runInContext('SK', ctx), plain = s => String(s).replace(/(\d)<span class="fr"><b>(.*?)<\/b><b>(.*?)<\/b><\/span>/g, '($1+$2/$3)').replace(/<span class="fr"><b>(.*?)<\/b><b>(.*?)<\/b><\/span>/g, '($1/$2)').replace(/<[^>]+>/g, ' ');
const ev = s => { s = s.replace(/\.(?=\d{3}(?!\d))/g, '').replace(/,/g, '.').replace(/−/g, '-').replace(/[×·]/g, '*').replace(/:/g, '/'); if (!/^[\d\s.+\-*/()]+$/.test(s) || !/\d/.test(s)) return null; try { return Function('return (' + s + ')')(); } catch (e) { return null; } };
const LIM = { '"r":1000}': 1000, '"r":10000,': 10000, '"r":100000': 100000, '"d":2': 100, '"d":3': 1000, '"d":4': 10000, '"d":5': 100000 };
let bad = 0, eq = 0; const seenBad = new Set();
const err = (k, m, q) => { bad++; const id = k + m.replace(/[\d.,]+/g, ""); if (seenBad.has(id)) return; seenBad.add(id); console.log('✗', k, '|', m, '|', plain(q.q).slice(0, 200)); };
for (const [name, p] of JOBS) {
  const K = name + JSON.stringify(p || {}), M = {}; let long = 0, mc = 0;
  for (let i = 0; i < 500; i++) {
    let q; try { q = SK[name](p || {}); } catch (e) { console.log('✗ LỖI', K, e.message); bad++; break; }
    if (!q) { err(K, 'rỗng', { q: '' }); continue; }
    const txt = plain(q.q) + ' # ' + plain(q.ex || '') + ' # ' + (q.ch ? q.ch.map(plain).join(' # ') : q.ans);
    if (/undefined|NaN|Infinity|null|\[object/.test(txt + (q.art || ''))) err(K, 'chữ lạ', q);
    if (q.type === 'mc') { mc++; if (new Set(q.ch.map(plain)).size !== q.ch.length) err(K, 'trùng đáp án', q); if (q.ch.length < 2 || q.a < 0) err(K, 'ít đáp án', q); const L = q.ch.map(c => plain(c).length); if (L[q.a] > Math.max(...L.filter((_, j) => j !== q.a)) + 6) long++; }
    // mọi phép tính "a … b = c" trong lời giải
    for (const seg of plain(q.ex || '').replace(/(\d[\d.,]*)%/g, '($1/100)').replace(/([\d.]+) : (\d+) = ([\d.]+) \(dư (\d+)\)/g, '$1 = $2 × $3 + $4;').split(/;|(?<=\S):(?=\s)|\.(?=\s|$)|Đáp số|#|(?<=\d\)?) *\([a-zA-ZÀ-ÖØ-öø-ỹđĐ%][^()]*\)|[A-Za-zÀ-ÖØ-öø-ỹđĐ²³“”%]+/)) {
      const P = seg.split('='); if (P.length < 2 || /^\s*[+−×·:]\s/.test(seg)) continue; // vế trái còn chữ (phương trình)
      const v = P.map(x => ev(x.replace(/^[\s:,]+|[\s:,]+$/g, '')));
      for (let j = 1; j < v.length; j++) if (v[j] != null && v[j - 1] != null) { eq++; if (Math.abs(v[j] - v[j - 1]) > 1e-6) err(K, 'tính sai: ' + seg.trim(), q); }
    }
    // phạm vi số lớp 3
    if (/^t3_/.test(name)) for (const [k, m] of Object.entries(LIM)) if (JSON.stringify(p || {}).includes(k)) for (const n of (plain(q.q).match(/\d[\d.]*\d|\d/g) || []).concat(q.ans || [])) if (+String(n).replace(/\.(?=\d{3})/g, '') > m) err(K, 'vượt phạm vi ' + n, q);
    const key = plain(q.q).replace(/[\d.,]*\d/g, '#').replace(/[−+±]/g, '±').replace(/(Lan|Mai|Nam|Hùng|Hoa|Minh|An|Bình|Linh|Tú|Phúc|Thảo|Long|Khánh|Vy|Huy)(?![\wà-ỹ])/g, 'X'); (M[key] = M[key] || []).length || M[key].push(q);
  }
  if (long > mc * .3) console.log('! đáp án đúng hay dài nhất', K, long, '/', mc);
  if (show && (show === 'show' || K.includes(show))) { console.log('\n##', K, Object.keys(M).length, 'kiểu'); for (const [q] of Object.values(M)) console.log('-', plain(q.q).replace(/\s+/g, ' '), '⇒', q.ch ? q.ch.map((c, j) => (j === q.a ? '✔' : '') + plain(c)).join(' | ') : q.ans + ' ' + q.unit, '\n     ', plain((q.ex || '').replace(/<\/div>/g, ' / ')).replace(/\s+/g, ' ')); }
}
console.log(JOBS.length, 'dạng;', eq, 'phép tính đã kiểm;', 'lỗi:', bad);

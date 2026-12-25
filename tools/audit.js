// In ra mỗi bài Toán -> các kỹ năng được gán (hoặc NONE), kèm 1 câu mẫu
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2], subj = process.argv[3] || 'toan', only = process.argv[4];
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { } });
const ctx = { console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, setTimeout, clearTimeout, setInterval, clearInterval,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data/curriculum.js', 'js/core.js', 'js/math.js', 'js/math2.js', 'js/math35.js', 'js/toan3.js', 'js/toan5.js', 'js/toanthem.js', 'js/toanthem2.js', 'js/toanthem3.js', 'js/toanthem4.js', 'js/toanthem5.js', 'js/toanthem6.js', 'js/toanthem7.js', 'js/lang.js', 'js/english.js', 'js/nghe.js', 'js/en12.js', 'js/en35.js', 'js/entips.js', 'js/tiengviet.js', 'js/docthem.js', 'js/tiengviet1.js', 'js/docthem2.js', 'js/nguvan.js', 'js/vanthem.js', 'js/vanthem2.js', 'js/vande.js', 'js/advvan.js', 'js/content.js'])
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const out = vm.runInContext(`(() => { const L = [];
 for (let g = 1; g <= 9; g++) { if (${only ? 'g!==' + only : 'false'}) continue; L.push('===== LỚP ' + g);
  topicsOf(g, '${subj}').forEach((T, ci) => { L.push('## ' + T.t);
   (T.l.length ? T.l.map((t, li) => [t, li]) : [[T.t, -1]]).forEach(([t, li]) => {
     const k = lessonKind(t);
     if (k !== 'lesson') { L.push('   [' + k + '] ' + t); return; }
     ${subj === 'toan' ? `const r = MATH_RULES.find(r => g >= r.g1 && g <= r.g2 && r.re.test(t));
     if (!r) { L.push(' ✗ NONE  ' + t); return; }
     let ex = ''; try { const q = SK[r.skills[0][0]](r.skills[0][1] || {}); ex = q.q.replace(/<[^>]+>/g, '').slice(0, 70); } catch (e) { ex = 'ERR ' + e.message; }
     L.push('   ' + t + '  →  ' + r.skills.map(s => s[0]).join(',') + '  | ' + ex);` : `L.push('   ' + t);`}
   }); }); }
 return L.join('\\n'); })()`, ctx);
console.log(out);

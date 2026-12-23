const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2], names = process.argv[3].split(',');
const el = () => ({ classList: { add() { }, remove() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { } });
const ctx = { console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, setTimeout, clearTimeout,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data/curriculum.js', 'js/core.js', 'js/math.js', 'js/math2.js', 'js/math35.js', 'js/toan3.js', 'js/toan5.js', 'js/toanthem.js', 'js/toanthem2.js', 'js/toanthem3.js', 'js/lang.js', 'js/english.js', 'js/nghe.js', 'js/en12.js', 'js/tiengviet.js', 'js/docthem.js', 'js/tiengviet1.js', 'js/docthem2.js', 'js/nguvan.js', 'js/vanthem.js', 'js/vanthem2.js', 'js/vande.js', 'js/advvan.js', 'js/advanced.js', 'js/advmath2.js', 'js/advmath3.js', 'js/advmath4.js', 'js/advmath5.js', 'js/advhard.js', 'js/advtv.js', 'js/advtv2.js', 'js/content.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
ctx.NAMES_ = names;
console.log(vm.runInContext(`NAMES_.map(n => { const [k, p] = n.split(':'); const q = (SK[k] ? SK[k](p ? JSON.parse(p) : {}) : enGenFor(5,k)()); const st = s => String(s).replace(/<sup>(.*?)<\\/sup>/g,'^$1').replace(/<span class="fr"><b>(.*?)<\\/b><b>(.*?)<\\/b><\\/span>/g,'$1/$2').replace(/<[^>]+>/g,''); return '['+k+'] '+st(q.q)+'\\n   → '+(q.type==='input'?q.ans+' '+q.unit:q.ch.map((c,i)=>(i===q.a?'*':'')+st(c)).join(' | '))+'\\n   ✎ '+st(q.ex); }).join('\\n')`, ctx));

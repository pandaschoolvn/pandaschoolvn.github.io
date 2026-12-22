// Soát kho Luyện viết (js/viet.js): tuần nào cũng có đề, đủ gợi ý, bài mẫu đạt chính các tiêu chí soát tự động. Chạy: node tools/vietcheck.js .
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { console, SCREENS: { parent() { } }, document: { addEventListener() { } }, esc: x => x }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(process.argv[2] || '.', 'js/viet.js'), 'utf8'), ctx);
const V = ctx.VIET; let bad = 0; const say = (...a) => { bad++; console.log(...a); };
for (const g of [2, 3, 4, 5]) {
  for (let w = 1; w <= 35; w++) if (!V.forWeek(g, w).length) say('KHÔNG CÓ ĐỀ', g, w);
  for (const t of V.T[g]) {
    if (t.y.length < 3 || t.tu.length < 5 || !t.nho || !t.M || !t.T || !t.K) say('THIẾU', t.id, t.de);
    const m = [t.M, t.T, t.K].join('\n').replace(/<br>/g, '\n');
    V.review(t, m).forEach(r => { if (r.ok === false) say('LỖI', t.id, r.t); else if (r.ok === null) console.log('  (nhắc)', t.id, r.t); });
  }
  console.log('lớp', g, ':', V.T[g].length, 'đề');
}
console.log('lỗi:', bad);

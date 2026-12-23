// Kiểm tra bài đọc hiểu Tiếng Việt lớp 1–5: đủ 4 đáp án khác nhau, câu trích trong lời giải có thật trong bài, đáp án đúng không dài trội. node tools/doccheck.js .
const SR = require('fs').readFileSync((process.argv[2] || '.') + '/tools/vancheck.js', 'utf8').split('const D = ctx.VAN_DATA')[0].replace(/^const /gm, 'var ');
eval(SR);
const out = require('vm').runInContext(`(() => { const o = [], RD = TV_DEBUG.RD;
  for (const x of TV1.RD) for (const p of x[1]) o.push([1, String(x[0]), p.t, p.qs.map(q => [q[0], q[1], q.slice(2), DOC.exOf(p, [q[0], q[1]])])]);
  for (const g in RD) for (const th in RD[g]) for (const p of RD[g][th]) o.push([+g, th, p.t, p.qs.map(q => [q[0], q[1], q[2], q[3] || DOC.exOf(p, q), !!q[3]])]);
  return o; })()`, ctx);
const norm = s => String(s).replace(/<[^>]+>/g, '').replace(/[“”"….,!?:;]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
let err = 0, n = 0, long = 0, gen = 0; const cnt = {}, seen = new Set(), min = {};
const E = (g, th, m) => { err++; console.log('LỖI', g, th, m); };
for (const [g, th, t, qs] of out) {
  cnt[g] = (cnt[g] || 0) + 1; min[g + ' ' + th] = (min[g + ' ' + th] || 0) + 1;
  if (seen.has(t)) E(g, th, 'trùng đoạn ' + t.slice(0, 40)); seen.add(t);
  const T = norm(t);
  for (const [q, a, w, ex, own] of qs) {
    n++; const all = [a, ...w];
    if (w.length !== 3 && !(w.length === 2) || new Set(all.map(norm)).size !== all.length && !/dấu/i.test(q)) E(g, th, 'đáp án: ' + q + ' | ' + all.join(' | '));
    if (!ex) E(g, th, 'thiếu lời giải: ' + q);
    if (/^Đáp án đúng/.test(ex)) gen++;
    if (own) for (const m of ex.matchAll(/(?:có câu|cho biết|đầu bài|đầu tiên|bài viết|trong bài)[^“]*“((?:[^“”]|“[^”]*”)+)”/gi)) for (const k of m[1].split('…')) if (norm(k).split(' ').length > 2 && !T.includes(norm(k)) && !norm(q).includes(norm(k))) E(g, th, 'câu trích không có trong bài: ' + k);
    const L = Math.max(...w.map(x => x.length)); if (a.length > 24 && a.length > L * 1.6) { long++; if (process.argv[3] === 'dai') console.log(g, th, q, '|', all.join(' | ')); }
  }
}
for (const e of require('vm').runInContext('window.LURE_ERR || []', ctx)) E(e, '', 'đáp án thay không khớp đúng 1 câu');
console.log('đoạn đọc theo lớp:', JSON.stringify(cnt), '· ít nhất mỗi chủ điểm:', Math.min(...Object.values(min)), '· câu hỏi:', n, '· đáp án đúng dài trội:', long, '· lời giải chung chung:', gen, '· lỗi:', err);

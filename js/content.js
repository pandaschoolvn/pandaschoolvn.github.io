/* PandaSchool – ghép mục lục (data/curriculum.js) với bộ sinh câu hỏi */
'use strict';
const SUBJECTS = g => [
  { id: 'toan', name: 'Toán', icon: '🔢', color: '#ff8a65' },
  { id: g <= 5 ? 'tv' : 'van', name: g <= 5 ? 'Tiếng Việt' : 'Ngữ văn', icon: '📖', color: '#4fc3f7' },
  { id: 'en', name: 'Tiếng Anh', icon: '🔤', color: '#ba68c8' },
  ...(window.MK ? MK.subjects(g) : []), // lớp 3, 5: các môn khác (monkhac.js), có cờ extra
];
const subjName = (g, s) => (SUBJECTS(g).find(x => x.id === s) || {}).name || s;
const topicsOf = (g, s) => ((window.CURRICULUM[g] || {})[s] || []);
const isExam = t => /Đề thi|Đề kiểm tra|Đề khảo sát|Đề cương|^ÔN TẬP HỌC KÌ|kiểm tra (giữa|cuối)|Test \d/i.test(t);
const isMixed = t => /^Ôn tập chung$|Bài tập cuối|Luyện tập chung|Bài tập ôn tập|^Review|Fun time|Luyện tập \(Trang|Bài tập hàng ngày|BÀI TẬP ÔN TẬP|Bài tập cuối chương/i.test(t);
function lessonKind(t) { return isExam(t) ? 'exam' : isMixed(t) ? 'mixed' : 'lesson'; }
const lessonKey = (g, s, ci, li) => `${g}|${s}|${ci}|${li}`;

/** hàm sinh câu hỏi cho một bài "thường"; null nếu chưa có nội dung */
function rawGen(g, s, ci, li) {
  const f = rawGen0(g, s, ci, li);
  return f && (() => { const q = f(); if (q && typeof q === 'object') q.src = [g, s, ci, li]; return q; }); // src: câu thuộc bài nào (thongke.js dùng)
}
function rawGen0(g, s, ci, li) {
  const T = topicsOf(g, s)[ci]; if (!T) return null;
  const title = li < 0 ? T.t : T.l[li];
  if (window.MK && MK.has(g, s)) return MK.gen(g, s, ci, li);
  if (s === 'toan') return mathGenFor(g, title, T.t);
  if (s === 'en') return enGenFor(g, T.t + ' ' + title, title);
  const bank = tvBankFor(g, title), old = bank.length ? deckGen(bank) : null;
  const nw = s === 'tv' && window.tvGenFor ? tvGenFor(g, T.t, title, li) : s === 'van' && window.vanGenFor ? vanGenFor(g, T.t, title, li, ci) : null;
  return nw || old;
}
/** rút lần lượt từ ngân hàng (xáo trộn, không lặp cho tới khi hết) */
function deckGen(bank) { let deck = []; return () => { if (!deck.length) deck = shuf(bank); return bankQ(deck.pop()); }; }

/** các bài "thường" có nội dung trong khoảng chủ đề [from, to) */
function gensInRange(g, s, from, to) {
  const out = [];
  topicsOf(g, s).slice(from, to).forEach((T, k) => {
    const ci = from + k;
    if (!T.l.length && lessonKind(T.t) === 'lesson') { const f = rawGen(g, s, ci, -1); if (f) out.push(f); }
    T.l.forEach((t, li) => { if (lessonKind(t) === 'lesson') { const f = rawGen(g, s, ci, li); if (f) out.push(f); } });
  });
  return out;
}
/** phạm vi kiến thức của đề thi đặt ở chủ đề ci */
function examScope(g, s, ci, title) {
  const tops = topicsOf(g, s);
  const hk2 = /học kì 2|học kì II|HỌC KÌ II|kì 2|cuối năm|Test 2/i.test(title) || /học kì 2|HỌC KÌ II|kì 2/i.test(tops[ci].t);
  let from = 0;
  if (hk2) { const k = tops.findIndex((T, i) => i < ci && /cuối học kì 1|ÔN TẬP HỌC KÌ I$|Học kì 1|Cuối kì 1|HỌC KÌ 1/i.test(T.t)); if (k >= 0) from = k + 1; }
  if (/cuối năm|cuối học kì 2|Học kì 2|Cuối kì 2/i.test(title + ' ' + tops[ci].t)) from = 0;
  return [from, Math.max(ci, 1)];
}
/** trả về {kind, gen} cho một ô trên bản đồ */
function resolveLesson(g, s, ci, li) {
  const T = topicsOf(g, s)[ci]; const title = li < 0 ? T.t : T.l[li];
  const kind = lessonKind(title);
  if (kind === 'lesson') { const f = rawGen(g, s, ci, li); return { kind, title, gen: f }; }
  if (kind === 'mixed') {
    let gens = gensInRange(g, s, ci, ci + 1);
    for (let back = 1; !gens.length && back <= 4 && ci - back >= 0; back++) gens = gensInRange(g, s, ci - back, ci + 1);
    if (s !== 'toan' && !gens.length) { const f = rawGen(g, s, ci, Math.max(0, li - 1)); if (f) gens = [f]; }
    return { kind, title, gen: gens.length ? () => pick(gens)() : null };
  }
  const [a, b] = examScope(g, s, ci, title);
  let gens = gensInRange(g, s, a, b);
  if (!gens.length && g > 1 && /đầu năm/i.test(title + T.t)) gens = gensInRange(g - 1, s, 0, topicsOf(g - 1, s).length);
  if (!gens.length) gens = gensInRange(g, s, 0, ci + 1);
  if (!gens.length && s !== 'toan') { const f = rawGen(g, s, Math.max(0, ci - 1), 0); if (f) gens = [f]; }
  return { kind, title, gen: gens.length ? () => pick(gens)() : null };
}
/** tạo n câu không trùng nhau */
function buildQs(gen, n) {
  // ưu tiên câu khác hẳn nhau; nếu dạng bài ít biến thể thì cho phép trùng đề nhưng khác thứ tự đáp án
  const out = [], strict = new Set(), loose = new Set(); let guard = 0;
  // mỗi kiểu câu (đề bỏ hết số) chỉ lấy vài câu, để một lượt học có nhiều kiểu khác nhau; tìm lâu không đủ thì nới dần
  const kind = {}, cap = Math.max(2, Math.ceil(n / 4));
  while (out.length < n && guard++ < n * 25) {
    let q; try { q = gen(); } catch (e) { console.warn(e); continue; }
    if (!q) continue;
    const tail = (q.art || '').length + '|' + (q.pass || '').length;
    const k1 = q.q + '|' + (q.ch ? [...q.ch].sort().join() : q.ans) + tail, k2 = q.q + '|' + (q.ch ? q.ch.join() : q.ans) + tail;
    if (guard < n * 15 ? strict.has(k1) : loose.has(k2)) continue;
    const k3 = /\d/.test(q.q) ? q.q.replace(/<[^>]+>/g, '').replace(/[\d.,]*\d/g, '#') : '';
    if (k3 && (kind[k3] || 0) >= cap * (1 + Math.floor(guard / (n * 3)))) continue;
    if (k3) kind[k3] = (kind[k3] || 0) + 1;
    strict.add(k1); loose.add(k2); out.push(q);
  }
  return out;
}
/** bài tiếp theo chưa học (để nút "Học tiếp") */
function nextLesson(p, s) {
  const g = p.grade, tops = topicsOf(g, s);
  for (let ci = 0; ci < tops.length; ci++) {
    const T = tops[ci];
    const list = T.l.length ? T.l.map((t, li) => li) : [-1];
    for (const li of list) {
      const rec = p.lessons[lessonKey(g, s, ci, li)];
      if (rec && rec.best >= 2) continue;
      const r = resolveLesson(g, s, ci, li);
      if (r.gen && r.kind !== 'exam') return { g, s, ci, li, title: r.title, topic: T.t };
    }
  }
  return null;
}

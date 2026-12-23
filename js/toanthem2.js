/* PandaSchool – Toán lớp 1, 2, 4 (23/12, đợt 2): thêm kiểu câu và toán có lời văn cho các bài chỉ có 1–2 kiểu; sửa bài lệch nội dung
   (các ngày trong tuần, đo độ dài lớp 1; điểm – đoạn thẳng, tiền Việt Nam lớp 2; tính chất phép cộng, phép nhân lớp 4). Tự soạn. Dạng tên tc_.
   E(lớp, tên bài, dạng, [nhóm câu], o): nối thêm vào luật đang có của bài (dạng cũ đứng đầu để giữ thẻ Trọng tâm); o.only = bỏ dạng cũ. */
'use strict';
const TC = (() => {
  const B = s => s.trim().split('\n').map(x => { const [b, ex] = x.trim().split(' # '), r = b.split('|'); return () => Q(r[0], r[1], r.slice(2), ex || ''); });
  const mixK = L => { L = L.filter(x => x.length); return () => { for (let i = 0; i < 40; i++) { const q = pick(pick(L))(); if (q) return q; } return null; }; };
  const up = s => s[0].toUpperCase() + s.slice(1), low = s => s[0].toLowerCase() + s.slice(1);
  function E(g, re, name, kinds, o = {}) {
    SK[name] = mixK(kinds); const NEW = [];
    for (const T of CURRICULUM[g].toan) for (const t of T.l) {
      if (!re.test(t)) continue;
      const old = MATH_RULES.find(r => g >= r.g1 && g <= r.g2 && r.re.test(t) && (!r.topic || r.topic.test(T.t))), ks = o.only || !old ? [] : old.skills;
      const x = v => new RegExp('^' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$');
      NEW.push({ g1: g, g2: g, re: x(t), topic: x(T.t), skills: [...ks, ...Array(Math.max(1, ks.length * (o.k || 3))).fill([name])] });
      if (o.tips) SKILL_TIPS[name] = o.tips; else if (o.only && old && !SKILL_TIPS[name]) { const k = old.skills.find(s => SKILL_TIPS[s[0]]); if (k) SKILL_TIPS[name] = SKILL_TIPS[k[0]]; }
    }
    if (!NEW.length) console.warn('toanthem: không có bài khớp', g, re); MATH_RULES.unshift(...NEW);
  }
  return { B, mixK, up, low, E };
})();

(() => {
  const { B, up, low, E } = TC, { f, W, check, best, cmp, digit } = TT, nm = () => pick(NAMES), two = () => sample(NAMES, 2);
  const G = '#2e7d32';

  /* ================= CỘNG, TRỪ: dùng chung, theo đúng phạm vi số của bài ================= */
  const pr = (A, Bb, max, carry) => () => { for (let i = 0; i < 400; i++) { const a = ri(...A), b = ri(...Bb); if (a + b <= max && (carry == null || hasCarry(a, b) === carry)) return [a, b]; } return [A[0], Bb[0]]; };
  const sr = (A, Bb, borrow) => () => { for (let i = 0; i < 400; i++) { const a = ri(...A), b = ri(...Bb); if (a > b && (borrow == null || hasCarry(b, a - b) === borrow)) return [a, b]; } return [A[1], Bb[0]]; };
  const PL = { S: [['Trường Kim Đồng', 'trường Lê Lợi', 'có', 'học sinh'], ['Trại gà thứ nhất', 'trại gà thứ hai', 'có', 'con gà'], ['Đội Một', 'đội Hai', 'trồng được', 'cây'], ['Buổi sáng', 'buổi chiều', 'cửa hàng bán được', 'quả trứng']],
    L: [['Nhà máy thứ nhất', 'nhà máy thứ hai', 'làm được', 'hộp sữa'], ['Tỉnh thứ nhất', 'tỉnh thứ hai', 'trồng được', 'cây'], ['Năm ngoái', 'năm nay', 'bảo tàng đón', 'lượt khách'], ['Xưởng thứ nhất', 'xưởng thứ hai', 'may được', 'chiếc khẩu trang']] };
  const who = m => { if (m <= 100) { const [a, b] = two(); return [a, b, 'có', pick(ITEMS)]; } return pick(m <= 1000 ? PL.S : PL.L); };
  /** kiểu câu cho phép cộng: P() → [a, b]; m = phạm vi số; g = lớp */
  const cong = (P, m, g) => [[
    () => { const [a, b] = P(), n = nm(), u = pick(ITEMS); return m <= 100 ? W(`${n} có ${a} ${u}, mẹ cho thêm ${b} ${u}. Hỏi ${n} có tất cả ${a + b <= 10 ? 'mấy' : 'bao nhiêu'} ${u}?`, a + b, '', [[`Số ${u} ${n} có tất cả là:`, `${a} + ${b} = ${a + b} (${u})`]], '', { ds: u, w: [a - b].filter(x => x > 0) }) : null; },
    () => { const [a, b] = P(), c = who(m); return W(`${c[0]} ${c[2]} ${f(a)} ${c[3]}, ${c[1]} ${c[2]} ${f(b)} ${c[3]}. Hỏi có tất cả bao nhiêu ${c[3]}?`, a + b, '', [[`Số ${c[3]} có tất cả là:`, `${f(a)} + ${f(b)} = ${f(a + b)} (${c[3]})`]], '', { ds: c[3] }); },
    () => { if (g < 2) return null; const [a, b] = P(), c = who(m); return W(`${c[0]} ${c[2]} ${f(a)} ${c[3]}, ${c[1]} ${c[2]} nhiều hơn ${m <= 100 ? c[0] : low(c[0])} ${f(b)} ${c[3]}. Hỏi ${c[1]} ${c[2]} bao nhiêu ${c[3]}?`, a + b, '', [[`Số ${c[3]} ${c[1]} ${c[2]} là:`, `${f(a)} + ${f(b)} = ${f(a + b)} (${c[3]})`]], 'Bài toán về nhiều hơn: làm phép cộng.', { ds: c[3], w: [a - b].filter(x => x > 0) }); },
  ], [
    () => { const [a, b] = P(); return NUM(`Số nào điền vào dấu ?: <b>${f(a)} + ? = ${f(a + b)}</b>`, b, `${f(a)} + ${f(b)} = ${f(a + b)}, nên số cần điền là ${f(b)}.`, '', { min: 0 }); },
    () => { const [a, b] = P(), s = a + b; return check(`${f(a)} + ${f(b)}`, s, m <= 20 ? [s + 1, s - 1] : [hasCarry(a, b) ? s - 10 : s + 10, s + 1], `${f(a)} + ${f(b)} = ${f(s)}.${m > 20 ? ' Đặt tính thẳng cột rồi cộng từ phải sang trái.' : ''}`); },
    () => { const [a, b] = P(), w = Math.max(0, a + b + pick(m <= 20 ? [-1, 0, 1] : [-10, -1, 0, 1, 10])); return cmp(`${f(a)} + ${f(b)}`, a + b, f(w), w); },
    () => best(() => { const [a, b] = P(); return [`${f(a)} + ${f(b)}`, a + b]; }),
    () => { const [a, b] = P(), s = a + b, w = []; for (let i = 0; i < 60 && w.length < 3; i++) { const [x, y] = P(); if (x + y !== s) w.push(`${f(x)} + ${f(y)}`); } return Q(`Phép tính nào có kết quả bằng <b>${f(s)}</b>?`, `${f(a)} + ${f(b)}`, w, `${f(a)} + ${f(b)} = ${f(s)}.`); },
    () => { if (m <= 100) return null; const [a, b] = P(); return digit(a, h => `${h} + ${f(b)} = ${f(a + b)}`, `Lấy ${f(a + b)} − ${f(b)} = ${f(a)}, rồi nhìn chữ số bị che.`); },
  ]];
  const tru = (P, m, g) => [[
    () => { const [a, b] = P(), n = nm(), u = pick(ITEMS); return m <= 100 ? W(`${n} có ${a} ${u}, ${n} cho bạn ${b} ${u}. Hỏi ${n} còn lại ${a - b <= 10 ? 'mấy' : 'bao nhiêu'} ${u}?`, a - b, '', [[`Số ${u} ${n} còn lại là:`, `${a} − ${b} = ${a - b} (${u})`]], '', { ds: u, w: a + b <= m ? [a + b] : [] }) : null; },
    () => { const [a, b] = P(), c = pick(m <= 100 ? [['Trên cành có', 'con chim', 'bay đi'], ['Trong rổ có', 'quả trứng', 'mẹ lấy ra'], ['Trong bãi có', 'chiếc xe', 'chạy đi']] : m <= 1000 ? [['Trong kho có', 'thùng hàng', 'người ta chuyển đi'], ['Thư viện có', 'quyển truyện', 'cho mượn']] : [['Một nhà máy có', 'hộp bánh', 'đã bán'], ['Một trại ươm có', 'cây giống', 'đã bán']]); return W(`${c[0]} ${f(a)} ${c[1]}, ${c[2]} ${f(b)} ${c[1]}. Hỏi còn lại bao nhiêu ${c[1]}?`, a - b, '', [[`Số ${c[1]} còn lại là:`, `${f(a)} − ${f(b)} = ${f(a - b)} (${c[1]})`]], '', { ds: c[1] }); },
    () => { if (g < 2) return null; const [a, b] = P(), c = who(m); return W(`${c[0]} ${c[2]} ${f(a)} ${c[3]}, ${c[1]} ${c[2]} ít hơn ${m <= 100 ? c[0] : low(c[0])} ${f(b)} ${c[3]}. Hỏi ${c[1]} ${c[2]} bao nhiêu ${c[3]}?`, a - b, '', [[`Số ${c[3]} ${c[1]} ${c[2]} là:`, `${f(a)} − ${f(b)} = ${f(a - b)} (${c[3]})`]], 'Bài toán về ít hơn: làm phép trừ.', { ds: c[3] }); },
    () => { if (g < 2) return null; const [a, b] = P(), c = who(m); return W(`${c[0]} ${c[2]} ${f(a)} ${c[3]}, ${c[1]} ${c[2]} ${f(b)} ${c[3]}. Hỏi ${m <= 100 ? c[0] : low(c[0])} ${c[2]} nhiều hơn ${c[1]} bao nhiêu ${c[3]}?`, a - b, '', [[`Số ${c[3]} nhiều hơn là:`, `${f(a)} − ${f(b)} = ${f(a - b)} (${c[3]})`]], 'Muốn biết hơn bao nhiêu, lấy số lớn trừ số bé.', { ds: c[3] }); },
  ], [
    () => { const [a, b] = P(); return NUM(`Số nào điền vào dấu ?: <b>${f(a)} − ? = ${f(a - b)}</b>`, b, `${f(a)} − ${f(b)} = ${f(a - b)}, nên số cần điền là ${f(b)}.`, '', { min: 0 }); },
    () => { const [a, b] = P(); return NUM(`Số nào điền vào dấu ?: <b>? − ${f(b)} = ${f(a - b)}</b>`, a, `Lấy ${f(a - b)} + ${f(b)} = ${f(a)}. Thử lại: ${f(a)} − ${f(b)} = ${f(a - b)}.`, '', { min: 0 }); },
    () => { const [a, b] = P(), d = a - b; return check(`${f(a)} − ${f(b)}`, d, m <= 20 ? [d + 1, d - 1] : [hasCarry(b, d) ? d + 10 : d - 10, d + 1], `${f(a)} − ${f(b)} = ${f(d)}. Thử lại: ${f(d)} + ${f(b)} = ${f(a)}.`); },
    () => { const [a, b] = P(), w = Math.max(0, a - b + pick(m <= 20 ? [-1, 0, 1] : [-10, -1, 0, 1, 10])); return cmp(`${f(a)} − ${f(b)}`, a - b, f(w), w); },
    () => best(() => { const [a, b] = P(); return [`${f(a)} − ${f(b)}`, a - b]; }),
    () => { if (m <= 100) return null; const [a, b] = P(); return digit(b, h => `${f(a)} − ${h} = ${f(a - b)}`, `Lấy ${f(a)} − ${f(a - b)} = ${f(b)}, rồi nhìn chữ số bị che.`); },
  ]];

  /* so sánh, sắp xếp số */
  const soSanh = (lo, hi) => { const S = k => { const s = new Set(); while (s.size < k) s.add(ri(lo, hi)); return [...s]; }; return [[
    () => { const a = S(4), b = Math.random() < .5, v = b ? Math.max(...a) : Math.min(...a); return Q(`Số nào ${b ? 'lớn' : 'bé'} nhất trong các số: <b>${a.map(f).join(', ')}</b>?`, f(v), a.map(f), `${b ? 'Lớn' : 'Bé'} nhất là ${f(v)}.`); },
    () => { const a = S(3), b = Math.random() < .5, s = a.slice().sort((x, y) => b ? x - y : y - x), j = L => L.map(f).join(', '), w = [s.slice().reverse(), [s[1], s[0], s[2]], [s[0], s[2], s[1]]]; return Q(`Xếp các số <b>${j(a)}</b> theo thứ tự từ ${b ? 'bé đến lớn' : 'lớn đến bé'}:`, j(s), w.map(j), `Thứ tự đúng: ${j(s)}.`); },
    () => { const [a, b, c, d] = S(4).sort((x, y) => x - y); return Q('Cách viết nào đúng?', `${f(b)} > ${f(a)}`, [`${f(a)} > ${f(c)}`, `${f(d)} < ${f(b)}`, `${f(c)} = ${f(d)}`], `${f(b)} lớn hơn ${f(a)}.`); },
    () => { const a = ri(lo + 1, hi - 3), k = ri(1, 2); return NUM(`Có mấy số lớn hơn ${f(a)} và bé hơn ${f(a + k + 1)}?`, k, `Đó là ${Array.from({ length: k }, (_, i) => f(a + 1 + i)).join(', ')}.`, '', { inp: 0, min: 0 }); },
    () => { const [a, b] = S(2), [n, k] = two(), u = pick(['viên bi', 'nhãn vở', 'bông hoa']); return Q(`${n} có ${f(a)} ${u}, ${k} có ${f(b)} ${u}. Ai có nhiều hơn?`, a > b ? n : k, [a > b ? k : n, 'Hai bạn bằng nhau'], `${f(Math.max(a, b))} > ${f(Math.min(a, b))}.`); },
  ]]; };

  /* ================= LỚP 1 ================= */
  E(1, /^Nhiều hơn, ít hơn/, 'tc_nhieuit', [[
    () => { const a = ri(3, 8), b = ri(1, a - 1), [x, y] = sample(EMO, 2); return NUM(`Cần thêm mấy ${y} nữa để số ${y} bằng số ${x}?`, a - b, `Nối mỗi ${x} với một ${y}: còn thừa ${a - b} ${x}, nên cần thêm ${a - b} ${y}.`, emojiRow(x, a) + emojiRow(y, b), { inp: 0, min: 1 }); },
    () => { const a = ri(3, 8), b = ri(1, a - 1), [x, y] = sample(EMO, 2); return NUM(`Nối mỗi ${x} với một ${y}. Còn thừa mấy ${x}?`, a - b, `Có ${a} ${x}, nối được ${b} cặp, thừa ${a - b} ${x}.`, emojiRow(x, a) + emojiRow(y, b), { inp: 0, min: 0 }); },
    () => { const L = sample([1, 2, 3, 4, 5, 6, 7], 3), E3 = sample(EMO, 3), b = Math.random() < .5, v = b ? Math.max(...L) : Math.min(...L); return Q(`Hình nào có <b>${b ? 'nhiều' : 'ít'} nhất</b>?`, E3[L.indexOf(v)], E3, `Đếm từng hàng: ${E3.map((e, i) => `${L[i]} ${e}`).join(', ')}.`, L.map((n, i) => emojiRow(E3[i], n)).join('')); },
    () => { const b = ri(3, 6), c = ri(1, 9), t = c > b ? 'Thừa bát' : c < b ? 'Thiếu bát' : 'Vừa đủ'; return Q(`Có ${b} bạn, mỗi bạn cần 1 cái bát. Mẹ lấy ra ${c} cái bát. Số bát thế nào?`, t, ['Thừa bát', 'Thiếu bát', 'Vừa đủ'], `So sánh ${c} cái bát với ${b} bạn: ${t.toLowerCase()}.`, emojiRow('🧒', b) + emojiRow('🥣', c)); },
  ]]);
  E(1, /^So sánh số$/, 'tc_ss10', soSanh(0, 10)); E(1, /^So sánh số có hai chữ số/, 'tc_ss99', soSanh(10, 99));
  E(1, /^Mấy và mấy/, 'tc_mayva', [[
    () => { const a = ri(1, 5), b = ri(1, 5); return NUM(`Gộp ${a} và ${b} được mấy?`, a + b, `${a} và ${b} được ${a + b}.`, emojiRow('🔵', a) + emojiRow('🟢', b), { inp: 0, min: 1 }); },
    () => { const n = ri(4, 10), a = ri(1, n - 1), p = [], s = new Set([n]); while (p.length < 3) { const x = ri(1, 8), y = ri(1, 9 - x + 1); if (!s.has(x + y) || p.length > 1 && x + y !== n) { s.add(x + y); p.push(`${x} và ${y}`); } } return Q(`Hai số nào gộp lại được <b>${n}</b>?`, `${a} và ${n - a}`, p, `${a} và ${n - a} được ${n}.`); },
    () => { const n = ri(3, 10), a = ri(1, n - 1); return NUM(`Có ${n} con chim, ${a} con đậu trên cành, các con còn lại đang bay. Có mấy con đang bay?`, n - a, `${n} gồm ${a} và ${n - a}, nên có ${n - a} con đang bay.`, emojiRow('🐦', n), { inp: 0, min: 1 }); },
    () => { const n = ri(4, 10), a = ri(1, n - 1), k = nm(); return NUM(`${k} có ${n} cái kẹo, cầm ở hai tay. Tay trái có ${a} cái. Tay phải có mấy cái?`, n - a, `${n} gồm ${a} và ${n - a}.`, '', { inp: 0, min: 0 }); },
  ]]);
  const P10 = pr([1, 9], [1, 9], 10), S10 = sr([2, 10], [1, 9]);
  const pic1 = [() => { const [a, b] = P10(), e = pick(EMO); return Q('Phép tính nào phù hợp với hình vẽ: gộp hai hàng lại?', `${a} + ${b} = ${a + b}`, [`${a} + ${b} = ${a + b + 1}`, `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`, `${a + 1} + ${b} = ${a + b + 1}`], `Hàng trên có ${a}, hàng dưới có ${b}, gộp lại có ${a + b}.`, emojiRow(e, a) + emojiRow(e, b)); }];
  E(1, /^Phép cộng trong phạm vi 10/, 'tc_cong10', [...cong(P10, 10, 1), pic1]); E(1, /^Phép trừ trong phạm vi 10/, 'tc_tru10', tru(S10, 10, 1));
  E(1, /^Bảng cộng, bảng trừ|^Ôn tập phép cộng, phép trừ trong phạm vi 10|^Ôn tập các số và phép tính trong phạm vi 10$/, 'tc_ct10', [...cong(P10, 10, 1), ...tru(S10, 10, 1), pic1, [
    () => { const [a, b] = P10(), c = ri(0, a + b); return NUM(`Tính: <b>${a} + ${b} − ${c}</b>`, a + b - c, `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.`, '', { min: 0 }); }]]);
  E(1, /^Ôn tập các số trong phạm vi 10/, 'tc_so10', soSanh(0, 10));
  const P2a = pr([11, 89], [1, 8], 99, false), P2b = pr([11, 80], [11, 80], 99, false), S2a = sr([12, 99], [1, 9], false), S2b = sr([21, 99], [11, 88], false);
  E(1, /^Phép cộng số có hai chữ số với số có một/, 'tc_c21', cong(P2a, 100, 1)); E(1, /^Phép cộng số có hai chữ số với số có hai/, 'tc_c22', cong(P2b, 100, 1));
  E(1, /^Phép trừ số có hai chữ số cho số có một/, 'tc_t21', tru(S2a, 100, 1)); E(1, /^Phép trừ số có hai chữ số cho số có hai/, 'tc_t22', tru(S2b, 100, 1));
  E(1, /^Ôn tập các số và phép tính trong phạm vi 100/, 'tc_on100', [...cong(P2b, 100, 1), ...tru(S2b, 100, 1), ...soSanh(10, 99)]);
  /* độ dài: không nhớ, không vượt quá 100 */
  const ruler = (a, b) => svgWrap(330, 80, `<rect x="10" y="38" width="310" height="34" rx="4" fill="#fff9c4" stroke="#f9a825" stroke-width="2"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${20 + i * 29}" y1="38" x2="${20 + i * 29}" y2="50" stroke="#5d4037" stroke-width="2"/>${T(20 + i * 29, 66, i, 13)}`).join('')}<line x1="${20 + a * 29}" y1="22" x2="${20 + b * 29}" y2="22" stroke="${G}" stroke-width="9" stroke-linecap="butt"/>`);
  const cm1 = [[
    () => { const b = ri(2, 10); return NUM('Thước kẻ có vạch xăng-ti-mét. Đoạn màu xanh dài mấy xăng-ti-mét?', b, `Một đầu ở vạch 0, đầu kia ở vạch ${b}: đoạn dài ${b} cm.`, ruler(0, b), { u: 'cm', inp: 0 }); },
    () => { const [a, b] = P2a(); return NUM(`${a} cm + ${b} cm = ?`, a + b, `Cộng các số rồi viết cm: ${a + b} cm.`, '', { u: 'cm' }); },
    () => { const [a, b] = S2b(); return NUM(`${a} cm − ${b} cm = ?`, a - b, `Trừ các số rồi viết cm: ${a - b} cm.`, '', { u: 'cm' }); },
    () => { const [a, b] = P2b(); return W(`Băng giấy đỏ dài ${a} cm, băng giấy xanh dài ${b} cm. Hỏi cả hai băng giấy dài bao nhiêu xăng-ti-mét?`, a + b, 'cm', [['Cả hai băng giấy dài là:', `${a} + ${b} = ${a + b} (cm)`]]); },
    () => { const [a, b] = S2b(); return W(`Sợi dây dài ${a} cm, cắt đi ${b} cm. Hỏi sợi dây còn lại dài bao nhiêu xăng-ti-mét?`, a - b, 'cm', [['Sợi dây còn lại dài là:', `${a} − ${b} = ${a - b} (cm)`]]); },
    () => { const [a, b] = sample([5, 6, 7, 8, 9, 11, 12, 14, 15], 2), [n, k] = two(); return Q(`Bút chì của ${n} dài ${a} cm, của ${k} dài ${b} cm. Bút chì của ai <b>dài hơn</b>?`, a > b ? n : k, [a > b ? k : n, 'Hai bút dài bằng nhau'], `${Math.max(a, b)} cm dài hơn ${Math.min(a, b)} cm.`); },
  ], B(`
Muốn đo quyển vở bằng thước, em đặt một đầu quyển vở ở vạch số mấy?|0|1|5|10 # Đặt một đầu trùng vạch 0 thì số ở đầu kia chính là độ dài.
Xăng-ti-mét viết tắt là gì?|cm|kg|m|l # Xăng-ti-mét viết là cm.
Chiếc bút chì mới dài khoảng bao nhiêu?|18 cm|2 cm|90 cm # Bút chì mới dài gần bằng một gang tay người lớn.
Cục tẩy dài khoảng bao nhiêu?|4 cm|40 cm|90 cm # Cục tẩy ngắn hơn ngón tay của em.
Đo cái bàn bằng gang tay: bạn Lan được 6 gang, bố được 4 gang. Vì sao khác nhau?|Vì gang tay của bố dài hơn|Vì cái bàn dài ra|Vì bố đếm sai # Gang tay dài thì đo được ít gang hơn.
Để biết chiều dài phòng học, em có thể đo bằng gì?|Bước chân|Cái cân|Đồng hồ # Em bước từ đầu này đến đầu kia và đếm số bước.
Vật nào dùng để đo độ dài?|Thước kẻ|Cái cân|Cái cốc|Đồng hồ # Thước kẻ có vạch xăng-ti-mét.
Bàn học dài 5 gang tay của em, bảng dài 15 gang tay của em. Vật nào dài hơn?|Cái bảng|Cái bàn|Bằng nhau # 15 gang nhiều hơn 5 gang.`), [() => SK.longer()]];
  const TIP1 = [['Đặt một đầu của vật trùng vạch 0 của thước.', 'Đọc số ở đầu còn lại, nhớ viết cm.'], 'Đặt đầu vật ở vạch 1 nên đo bị thừa 1 cm.'];
  E(1, /^Đơn vị đo độ dài/, 'tc_cm1', cm1, { only: 1, tips: TIP1 }); E(1, /^Thực hành ước lượng và đo độ dài/, 'tc_cm1b', cm1, { only: 1, tips: TIP1 });
  /* ngày trong tuần, giờ đúng, tờ lịch */
  const D7 = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], dd = i => D7[(i % 7 + 7) % 7], oth = i => D7.filter((_, k) => k !== (i % 7 + 7) % 7);
  const lich = (thu, ngay, th = '') => svgWrap(130, 130, `<rect x="10" y="10" width="110" height="112" rx="10" fill="#fff" stroke="#c62828" stroke-width="3"/><rect x="10" y="10" width="110" height="30" rx="8" fill="#c62828"/>${T(65, 31, th ? 'Tháng ' + th : 'Tờ lịch', 15, 'middle', '#fff')}${T(65, 86, ngay, 38)}${T(65, 112, thu, 15)}`);
  const ngay7 = [[
    () => { const i = ri(0, 6); return Q(`Hôm nay là <b>${dd(i)}</b>. Ngày mai là thứ mấy?`, dd(i + 1), [dd(i - 1), dd(i + 2), dd(i + 3)], `Sau ${dd(i)} là ${dd(i + 1)}.`); },
    () => { const i = ri(0, 6); return Q(`Hôm nay là <b>${dd(i)}</b>. Hôm qua là thứ mấy?`, dd(i - 1), [dd(i + 1), dd(i + 2), dd(i - 2)], `Trước ${dd(i)} là ${dd(i - 1)}.`); },
    () => { const i = ri(0, 6); return Q(`Ngày nào ở giữa <b>${dd(i)}</b> và <b>${dd(i + 2)}</b>?`, dd(i + 1), sample(oth(i + 1), 3), `Đọc lần lượt: ${dd(i)}, ${dd(i + 1)}, ${dd(i + 2)}.`); },
    () => { const i = ri(0, 6), n = ri(2, 27); return Q('Xem tờ lịch hôm nay. <b>Ngày mai</b> là thứ mấy, ngày mấy?', `${dd(i + 1)}, ngày ${n + 1}`, [`${dd(i - 1)}, ngày ${n - 1}`, `${dd(i + 1)}, ngày ${n}`, `${dd(i)}, ngày ${n + 1}`], `Hôm nay là ${dd(i)}, ngày ${n}. Ngày mai là ${dd(i + 1)}, ngày ${n + 1}.`, lich(dd(i), n)); },
    () => { const i = ri(0, 6), n = ri(1, 28); return Q('Tờ lịch cho biết hôm nay là ngày bao nhiêu?', `Ngày ${n}`, [`Ngày ${n + 1}`, `Ngày ${n + 2}`, n > 1 ? `Ngày ${n - 1}` : 'Ngày 9'], `Số to ở giữa tờ lịch là ${n}.`, lich(dd(i), n)); },
    () => { const i = ri(0, 6); return Q(`Hôm nay là <b>${dd(i)}</b>. ${dd(i)} tuần sau còn mấy ngày nữa?`, '7 ngày', ['5 ngày', '6 ngày', '8 ngày'], 'Một tuần lễ có 7 ngày.'); },
  ], B(`
Một tuần lễ có mấy ngày?|7 ngày|5 ngày|6 ngày|10 ngày # Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ nhật.
Em đi học từ Thứ Hai đến Thứ Sáu. Em đi học mấy ngày trong tuần?|5 ngày|4 ngày|6 ngày|7 ngày # Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu là 5 ngày.
Hai ngày cuối tuần là hai ngày nào?|Thứ Bảy và Chủ nhật|Thứ Hai và Thứ Ba|Thứ Năm và Thứ Sáu|Chủ nhật và Thứ Hai # Hai ngày cuối tuần em thường được nghỉ học.
Tên ngày nào không có chữ “Thứ”?|Chủ nhật|Thứ Bảy|Thứ Hai|Thứ Tư # Ngày cuối tuần gọi là Chủ nhật.
Thứ tự nào đúng?|Thứ Ba, Thứ Tư, Thứ Năm|Thứ Tư, Thứ Ba, Thứ Năm|Thứ Năm, Thứ Tư, Thứ Ba|Thứ Ba, Thứ Năm, Thứ Tư # Đọc theo thứ tự các ngày trong tuần.`)];
  const TIPN = [['Một tuần có 7 ngày: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ nhật.', 'Ngày mai là ngày liền sau, hôm qua là ngày liền trước.'], 'Nhầm hôm qua với ngày mai.'];
  const VI = [['thức dậy', 6], ['ăn sáng', 7], ['tan học buổi trưa', 11], ['ăn tối', 7], ['đi ngủ', 9]];
  const gio1 = [[
    () => { const h = ri(1, 12); return Q('Đồng hồ chỉ mấy giờ?', `${h} giờ`, sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== h), 3).map(x => x + ' giờ'), `Kim dài chỉ số 12, kim ngắn chỉ số ${h}: ${h} giờ.`, clockSVG(h, 0)); },
    () => { const h = ri(1, 11); return Q('Một giờ nữa đồng hồ sẽ chỉ mấy giờ?', `${h + 1} giờ`, [`${h} giờ`, `${h + 2} giờ`, `${h > 1 ? h - 1 : 12} giờ`].filter(x => x !== '13 giờ'), `Bây giờ là ${h} giờ, thêm 1 giờ là ${h + 1} giờ.`, clockSVG(h, 0)); },
    () => { const h = ri(1, 12); return Q(`Lúc ${h} giờ đúng, kim ngắn chỉ vào số mấy?`, h, sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== h), 3), `Lúc giờ đúng, kim ngắn chỉ số giờ, kim dài chỉ số 12.`); },
    () => { const [v, h] = pick(VI), n = nm(); return Q(`Nhìn đồng hồ: ${n} ${v} lúc mấy giờ?`, `${h} giờ`, sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== h), 3).map(x => x + ' giờ'), `Kim dài chỉ số 12, kim ngắn chỉ số ${h}.`, clockSVG(h, 0)); },
    () => { const L = sample([1, 2, 3, 4, 5, 7, 8, 9, 10, 11], 3), i = ri(0, 2); return Q(`Đồng hồ nào chỉ <b>${L[i]} giờ</b>?`, `Đồng hồ thứ ${i + 1}`, [1, 2, 3].map(x => `Đồng hồ thứ ${x}`), `Tìm đồng hồ có kim ngắn chỉ số ${L[i]}, kim dài chỉ số 12.`, `<div class="emo-row">${L.map(h => `<span style="display:inline-block;zoom:.6">${clockSVG(h, 0)}</span>`).join('')}</div>`); },
  ], B(`
Lúc đồng hồ chỉ giờ đúng, kim dài chỉ vào số mấy?|12|6|3|1 # Kim dài chỉ số 12 thì đồng hồ chỉ giờ đúng.
Trên mặt đồng hồ, kim nào chỉ giờ?|Kim ngắn|Kim dài|Cả hai kim đều chỉ phút # Kim ngắn chỉ giờ, kim dài chỉ phút.
Lúc 12 giờ đúng, hai kim đồng hồ thế nào?|Cùng chỉ vào số 12|Cùng chỉ vào số 6|Chỉ hai phía ngược nhau # Lúc 12 giờ, kim ngắn và kim dài trùng nhau ở số 12.
Lúc 6 giờ đúng, hai kim đồng hồ thế nào?|Tạo thành một đường thẳng|Trùng nhau|Cùng chỉ vào số 12 # Kim dài chỉ số 12, kim ngắn chỉ số 6.
Mặt đồng hồ có các số từ 1 đến mấy?|12|10|24|60 # Trên mặt đồng hồ có 12 số.`)];
  const TIPG = [['Kim dài chỉ số 12, kim ngắn chỉ số nào thì là giờ đó.'], 'Nhìn nhầm kim dài thành kim chỉ giờ.'];
  E(1, /^Các ngày trong tuần/, 'tc_ngay7', ngay7, { only: 1, tips: TIPN }); E(1, /^Xem giờ đúng/, 'tc_gio1', gio1, { only: 1, tips: TIPG }); E(1, /^Thực hành xem lịch và giờ/, 'tc_lichgio', [...ngay7, ...gio1], { only: 1, tips: TIPG });
  SK.weekday = SK.tc_ngay7;

  /* ================= LỚP 2 ================= */
  E(2, /^Các thành phần của phép cộng/, 'tc_thanhphan', [[
    () => { const [a, b] = P2b(); return NUM(`Các số hạng là ${a} và ${b}. Tính tổng.`, a + b, `Tổng: ${a} + ${b} = ${a + b}.`, '', { w: [Math.abs(a - b)] }); },
    () => { const [a, b] = S2b(); return NUM(`Số bị trừ là ${a}, số trừ là ${b}. Tính hiệu.`, a - b, `Hiệu: ${a} − ${b} = ${a - b}.`, '', { w: a + b < 100 ? [a + b] : [] }); },
    () => { const [a, b] = P2b(), s = sample([11, 22, 33, 44, 55, 66], 2); return Q(`Phép cộng nào có các số hạng là ${a} và ${b}?`, `${a} + ${b} = ${a + b}`, [`${a + b} − ${b} = ${a}`, `${a + b} + ${b} = ${a + 2 * b}`, `${s[0]} + ${s[1]} = ${s[0] + s[1]}`], `${a} và ${b} đứng hai bên dấu cộng.`); },
    () => { const [a, b] = S2b(); return Q(`Trong phép tính ${a} − ${b} = ${a - b}, <b>số bị trừ</b> là số nào?`, a, [b, a - b, a + b], `Số bị trừ đứng trước dấu trừ: ${a}.`); },
    () => { const [a, b] = S2b(); return Q(`Trong phép tính ${a} − ${b} = ${a - b}, số ${a - b} gọi là gì?`, 'Hiệu', ['Tổng', 'Số trừ', 'Số bị trừ'], 'Kết quả của phép trừ gọi là hiệu.'); },
    () => { const a = ri(11, 80); return NUM(`Hai số hạng đều là ${Math.floor(a / 2)}. Tổng là bao nhiêu?`, 2 * Math.floor(a / 2), `${Math.floor(a / 2)} + ${Math.floor(a / 2)} = ${2 * Math.floor(a / 2)}.`); },
  ]]);
  const honkem = tru(S2b, 100, 2);
  E(2, /^Hơn, kém nhau/, 'tc_honkem', [[honkem[0][3],
    () => { const [a, b] = S2b(), [n, k] = two(); return W(`${n} cao ${100 + a % 20} cm, ${k} cao ${100 + a % 20 - (b % 9 + 1)} cm. Hỏi ${k} thấp hơn ${n} bao nhiêu xăng-ti-mét?`, b % 9 + 1, 'cm', [[`${k} thấp hơn ${n} là:`, `${100 + a % 20} − ${100 + a % 20 - (b % 9 + 1)} = ${b % 9 + 1} (cm)`]]); },
    () => { const b = ri(6, 12), d = ri(20, 35); return W(`Năm nay con ${b} tuổi, mẹ ${b + d} tuổi. Hỏi con kém mẹ bao nhiêu tuổi?`, d, 'tuổi', [['Con kém mẹ số tuổi là:', `${b + d} − ${b} = ${d} (tuổi)`]]); },
    () => { const [a, b] = S2b(); return Q(`Câu nào đúng khi so sánh ${a} và ${b}?`, `${a} hơn ${b} là ${a - b} đơn vị`, [`${a} kém ${b} là ${a - b} đơn vị`, `${b} hơn ${a} là ${a - b} đơn vị`, `${a} hơn ${b} là ${a - b + 10} đơn vị`], `${a} − ${b} = ${a - b}.`); },
    () => { const [a, b] = P2b(); return NUM(`Số nào hơn ${a} là ${b} đơn vị?`, a + b, `Lấy ${a} + ${b} = ${a + b}.`, '', { w: [Math.abs(a - b)] }); },
    () => { const [a, b] = S2b(); return NUM(`Số nào kém ${a} là ${b} đơn vị?`, a - b, `Lấy ${a} − ${b} = ${a - b}.`, '', { w: a + b < 100 ? [a + b] : [] }); }]]);
  const ct2 = (a, b, m) => [...cong(a, m, 2), ...tru(b, m, 2)];
  E(2, /^Ôn tập phép cộng, phép trừ \(không nhớ\)/, 'tc_kn100', ct2(P2b, S2b, 100));
  const P20 = pr([3, 9], [3, 9], 18, true), S20 = sr([11, 18], [2, 9], true);
  E(2, /^Phép cộng \(qua 10\)|^Bảng cộng/, 'tc_c20', [...cong(P20, 20, 2), [() => { const [a, b] = P20(), t = 10 - a; return b <= t ? null : Q(`Tính ${a} + ${b} bằng cách tách để có 10. Cách tách nào đúng?`, `${a} + ${t} + ${b - t}`, [`${a} + ${t + 1} + ${b - t}`, `${a} + ${b} + ${t}`, `${a} + ${t} + ${b}`], `Tách ${b} = ${t} + ${b - t}: ${a} + ${t} = 10, 10 + ${b - t} = ${a + b}.`); }]]);
  E(2, /^Phép trừ \(qua 10\)|^Bảng trừ/, 'tc_t20', [...tru(S20, 20, 2), [() => { const [a, b] = S20(), t = a - 10; return b <= t ? null : Q(`Tính ${a} − ${b} bằng cách trừ để được 10 trước. Cách tách nào đúng?`, `${a} − ${t} − ${b - t}`, [`${a} − ${t} − ${b}`, `${a} − ${t} + ${b - t}`, `${a} − ${b - t} + ${t}`], `Tách ${b} = ${t} + ${b - t}: ${a} − ${t} = 10, 10 − ${b - t} = ${a - b}.`); }]]);
  const cn = [[/^Phép cộng \(có nhớ\) số có hai chữ số với số có một/, 'tc_cn21', cong(pr([12, 89], [2, 9], 99, true), 100, 2)], [/^Phép cộng \(có nhớ\) số có hai chữ số với số có hai/, 'tc_cn22', cong(pr([12, 80], [12, 80], 99, true), 100, 2)],
    [/^Phép trừ \(có nhớ\) số có hai chữ số cho số có một/, 'tc_tn21', tru(sr([21, 98], [2, 9], true), 100, 2)], [/^Phép trừ \(có nhớ\) số có hai chữ số cho số có hai/, 'tc_tn22', tru(sr([31, 98], [12, 79], true), 100, 2)],
    [/^Phép cộng \(không nhớ\) trong phạm vi 1000/, 'tc_ck3', cong(pr([110, 800], [11, 199], 999, false), 1000, 2)], [/^Phép cộng \(có nhớ\) trong phạm vi 1000/, 'tc_cn3', cong(pr([110, 780], [15, 199], 999, true), 1000, 2)],
    [/^Phép trừ \(không nhớ\) trong phạm vi 1000/, 'tc_tk3', tru(sr([220, 999], [11, 199], false), 1000, 2)], [/^Phép trừ \(có nhớ\) trong phạm vi 1000/, 'tc_tn3', tru(sr([220, 999], [15, 199], true), 1000, 2)],
    [/^Ôn tập phép cộng, phép trừ trong phạm vi 1000$/, 'tc_ct1000', ct2(pr([110, 780], [15, 199], 999), sr([220, 999], [15, 199]), 1000)]];
  cn.forEach(([re, k, L]) => E(2, re, k, L, /ct1000/.test(k) ? { only: 1 } : {}));
  /* ki-lô-gam, lít */
  const donvi = (u, V, A, X) => [[
    () => { const [b, a] = P2b().sort((x, y) => x - y); return W(`${V[0]} ${a} ${u}, ${V[1]} ${b} ${u}. Hỏi cả hai ${V[2]} bao nhiêu ${V[3]}?`, a + b, u, [[`Cả hai ${V[2]} số ${V[3]} là:`, `${a} + ${b} = ${a + b} (${u})`]]); },
    () => { const [a, b] = S2b(); return W(`${V[0]} ${a} ${u}, ${V[1]} ${b} ${u}. Hỏi ${V[4]} bao nhiêu ${V[3]}?`, a - b, u, [[`Số ${V[3]} nhiều hơn là:`, `${a} − ${b} = ${a - b} (${u})`]]); },
    () => { const [a, b] = S2b(); return W(`${X[0]} ${a} ${u}, ${X[1]} ${b} ${u}. Hỏi còn lại bao nhiêu ${V[3]}?`, a - b, u, [[`Số ${V[3]} còn lại là:`, `${a} − ${b} = ${a - b} (${u})`]]); },
    () => { const [a, b] = P2b(), c = ri(1, 9); return NUM(`${a} ${u} + ${b} ${u} − ${c} ${u} = ?`, a + b - c, `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.`, '', { u }); },
  ], B(A)];
  const KG = donvi('kg', ['Con lợn cân nặng', 'con chó cân nặng', 'cân nặng', 'ki-lô-gam', 'con lợn nặng hơn con chó'], `
Ki-lô-gam viết tắt là gì?|kg|cm|l|km # Ki-lô-gam viết là kg.
Quả dưa hấu to nặng khoảng bao nhiêu?|3 kg|30 kg|100 kg # Một quả dưa hấu to nặng chừng vài ki-lô-gam.
Con mèo nặng khoảng bao nhiêu?|4 kg|40 kg|90 kg # Mèo nhẹ, bế được bằng một tay.
Vật nào nặng hơn 1 kg?|Bao gạo của mẹ|Cái bút chì|Tờ giấy|Cục tẩy # Bao gạo nặng nhiều ki-lô-gam.
Đĩa cân bên trái có quả bưởi, bên phải có quả cân 1 kg, cân thăng bằng. Quả bưởi nặng bao nhiêu?|1 kg|2 kg|Nhẹ hơn 1 kg # Cân thăng bằng nghĩa là hai bên nặng bằng nhau.
Dụng cụ nào dùng để biết vật nặng bao nhiêu?|Cái cân|Thước kẻ|Ca 1 lít|Đồng hồ # Dùng cân để đo khối lượng.
Đĩa cân có túi gạo bị hạ xuống, đĩa có quả cân 2 kg bị nâng lên. Túi gạo thế nào?|Nặng hơn 2 kg|Nhẹ hơn 2 kg|Nặng đúng 2 kg # Bên nào nặng hơn thì đĩa cân bên đó hạ xuống.`, ['Bao gạo có', 'đã ăn hết']);
  const LIT = donvi('l', ['Thùng thứ nhất chứa', 'thùng thứ hai chứa', 'chứa', 'lít', 'thùng thứ nhất chứa nhiều hơn thùng thứ hai'], `
Lít viết tắt là gì?|l|kg|m|cm # Lít viết là l.
Muốn đong 1 lít nước mắm, dùng vật nào?|Ca 1 lít|Cái cân|Thước kẻ|Cái rổ # Ca 1 lít dùng để đong chất lỏng.
Xô nhựa thường chứa được khoảng bao nhiêu nước?|10 l|1 l|100 l # Xô nước trong nhà chứa chừng 10 lít.
Đổ đầy 1 bình thì được 4 ca 1 lít. Bình chứa bao nhiêu nước?|4 l|1 l|5 l|8 l # 4 ca, mỗi ca 1 lít là 4 lít.
Vật nào chứa được nhiều nước nhất?|Bể bơi|Cái cốc|Ấm trà|Chai nước # Bể bơi to nhất.
Đơn vị nào dùng để đo lượng dầu ăn trong can?|Lít|Mét|Giờ|Xăng-ti-mét # Chất lỏng thường đo bằng lít.
Bình A rót đầy 6 cốc, bình B rót đầy 9 cốc như thế. Bình nào chứa nhiều nước hơn?|Bình B|Bình A|Bằng nhau # 9 cốc nhiều hơn 6 cốc.`, ['Trong thùng có', 'đã dùng hết']);
  E(2, /^Ki-lô-gam$/, 'tc_kg', KG); E(2, /^Lít$/, 'tc_lit', LIT); E(2, /^Thực hành và trải nhiệm với các đơn vị/, 'tc_kglit', [...KG, ...LIT]);
  /* điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng */
  const pt = (x, y, n, dy = -10) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#c62828"/>${T(x, y + dy, n)}`;
  const ln = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${G}" stroke-width="4" stroke-linecap="round"/>`;
  const HK = { 'Đoạn thẳng AB': () => ln(50, 60, 190, 60) + pt(50, 60, 'A') + pt(190, 60, 'B'), 'Đường thẳng AB': () => ln(8, 60, 232, 60) + pt(70, 60, 'A') + pt(170, 60, 'B'), 'Đường cong': () => `<path d="M20,80 C70,0 130,130 220,35" fill="none" stroke="${G}" stroke-width="4"/>` };
  const abc = () => sample(['A', 'B', 'C', 'D', 'E', 'M', 'N', 'P'], 4);
  const diem = [[
    () => { const k = pick(Object.keys(HK)); return Q('Hình vẽ dưới đây là gì?', k, Object.keys(HK), k[0] + k.slice(1) + (k === 'Đoạn thẳng AB' ? ': dừng lại ở hai điểm A và B.' : k === 'Đường thẳng AB' ? ': kéo dài mãi về hai phía, qua A và B.' : ': không thẳng.'), svgWrap(240, 110, HK[k]())); },
    () => { const [a, b, c, d] = abc(), y = ri(35, 80), y4 = y > 57 ? y - 38 : y + 36; return Q('Ba điểm nào <b>thẳng hàng</b>?', `${a}, ${b}, ${c}`, [`${a}, ${b}, ${d}`, `${b}, ${c}, ${d}`, `${a}, ${c}, ${d}`], `${a}, ${b}, ${c} cùng nằm trên một đường thẳng; ${d} nằm ngoài.`, svgWrap(240, 120, ln(12, y, 228, y) + pt(40, y, a) + pt(115, y, b) + pt(200, y, c) + pt(150, y4, d))); },
    () => { const [a, b, c] = abc(), y = 60; return Q('Điểm nào nằm <b>giữa</b> hai điểm kia?', `Điểm ${b}`, [`Điểm ${a}`, `Điểm ${c}`], `Trên đường thẳng, ${b} nằm giữa ${a} và ${c}.`, svgWrap(240, 100, ln(12, y, 228, y) + pt(40, y, a) + pt(ri(90, 150), y, b) + pt(200, y, c))); },
    () => { const n = ri(3, 5), L = ['A', 'B', 'C', 'D', 'E'].slice(0, n), X = L.map((_, i) => 30 + i * 45), Y = L.map((_, i) => i % 2 ? 85 : 35); return NUM('Hình bên có mấy đoạn thẳng?', n - 1, `Đó là ${L.slice(1).map((x, i) => L[i] + x).join(', ')}.`, svgWrap(240, 120, L.slice(1).map((_, i) => ln(X[i], Y[i], X[i + 1], Y[i + 1])).join('') + L.map((x, i) => pt(X[i], Y[i], x, i % 2 ? 22 : -10)).join('')), { inp: 0, min: 1 }); },
    () => { const [a, b] = P2b(); return NUM(`Đoạn thẳng AB dài ${Math.min(a, 40)} cm, đoạn thẳng CD dài hơn AB ${b % 9 + 1} cm. Đoạn thẳng CD dài bao nhiêu?`, Math.min(a, 40) + b % 9 + 1, `${Math.min(a, 40)} + ${b % 9 + 1} = ${Math.min(a, 40) + b % 9 + 1} (cm).`, '', { u: 'cm' }); },
  ], B(`
Nối hai điểm A và B bằng thước, ta được gì?|Đoạn thẳng AB|Đường cong AB|Hình tam giác|Đường tròn # Đoạn thẳng AB có hai đầu là A và B.
Kéo dài đoạn thẳng AB về hai phía, ta được gì?|Đường thẳng AB|Đường cong|Đường gấp khúc|Hình vuông # Đường thẳng không có điểm đầu, điểm cuối.
Đoạn thẳng có mấy đầu?|2 đầu|1 đầu|3 đầu|Không có đầu nào # Đoạn thẳng MN có hai đầu là M và N.
Ba điểm thẳng hàng là ba điểm thế nào?|Cùng nằm trên một đường thẳng|Tạo thành hình tam giác|Cách đều nhau|Nằm trên đường cong # Đặt thước, nếu cả ba điểm cùng nằm trên mép thước thì chúng thẳng hàng.
Hình ảnh nào cho ta đường cong?|Cầu vồng|Mép bàn|Mép thước kẻ|Sợi dây kéo căng # Cầu vồng uốn cong trên bầu trời.
Hình ảnh nào cho ta đoạn thẳng?|Que tính|Vành nón|Cầu vồng|Quả bóng # Que tính thẳng và có hai đầu.
Muốn kiểm tra ba điểm có thẳng hàng không, em dùng gì?|Thước thẳng|Cái cân|Ca 1 lít|Đồng hồ # Đặt mép thước đi qua hai điểm rồi xem điểm thứ ba.
Các bạn xếp hàng dọc thật thẳng giống hình ảnh nào?|Các điểm thẳng hàng|Đường cong|Hình tròn|Hình tam giác # Mỗi bạn như một điểm trên cùng một đường thẳng.`)];
  E(2, /^Điểm, đoạn thẳng/, 'tc_diem', diem, { only: 1, tips: [['Đoạn thẳng có hai đầu; đường thẳng kéo dài mãi về hai phía.', 'Ba điểm thẳng hàng là ba điểm cùng nằm trên một đường thẳng.'], 'Nhầm đoạn thẳng với đường thẳng.'] });
  const gk = [[
    () => { const s = Array.from({ length: 3 }, () => ri(2, 9)), t = s[0] + s[1] + s[2]; return W(`Đường gấp khúc ABCD có AB = ${s[0]} cm, BC = ${s[1]} cm, CD = ${s[2]} cm. Tính độ dài đường gấp khúc ABCD.`, t, 'cm', [['Độ dài đường gấp khúc ABCD là:', `${s.join(' + ')} = ${t} (cm)`]], '', { w: [s[0] + s[1], s[1] + s[2]] }); },
    () => { const n = ri(3, 5), L = 'ABCDEG'.slice(0, n + 1); return NUM(`Đường gấp khúc ${L} gồm mấy đoạn thẳng?`, n, `Các đoạn: ${[...L].slice(1).map((x, i) => L[i] + x).join(', ')}.`, '', { inp: 0, min: 1 }); },
    () => { const a = ri(2, 9), n = pick([2, 5]); return W(`Con kiến bò theo đường gấp khúc gồm ${n} đoạn, mỗi đoạn dài ${a} cm. Hỏi kiến bò bao nhiêu xăng-ti-mét?`, a * n, 'cm', [['Quãng đường kiến bò là:', `${Array(n).fill(a).join(' + ')} = ${a * n} (cm)`]]); },
    () => { const a = ri(5, 30), b = ri(5, 30), t = a + b; return NUM(`Đường gấp khúc MNP dài ${t} cm, đoạn MN dài ${a} cm. Đoạn NP dài bao nhiêu?`, b, `${t} − ${a} = ${b} (cm).`, '', { u: 'cm' }); },
    () => { const k = pick([['hình tứ giác', 4], ['hình tam giác', 3]]); return NUM(`${up(k[0])} có mấy cạnh?`, k[1], `${up(k[0])} có ${k[1]} cạnh.`, '', { inp: 0, min: 1 }); },
  ], B(`
Hình nào là hình tứ giác?|Hình có 4 cạnh|Hình có 3 cạnh|Hình tròn|Hình có 5 cạnh # Hình tứ giác có 4 cạnh và 4 đỉnh.
Hình vuông có phải là hình tứ giác không?|Có, vì hình vuông có 4 cạnh|Không, vì hình vuông có 4 cạnh bằng nhau|Không, vì hình vuông có góc vuông # Hình vuông, hình chữ nhật đều là hình tứ giác.
Muốn tính độ dài đường gấp khúc, em làm thế nào?|Cộng độ dài các đoạn thẳng|Đếm số đoạn thẳng|Lấy đoạn dài nhất|Trừ các đoạn cho nhau # Độ dài đường gấp khúc bằng tổng độ dài các đoạn.
Cắt một góc của tờ giấy hình tam giác (đường cắt thẳng), phần còn lại là hình gì?|Hình tứ giác|Hình tròn|Hình tam giác # Thêm một cạnh mới nên hình còn lại có 4 cạnh.`)];
  E(2, /^Đường gấp khúc|^Ôn tập hình phẳng/, 'tc_gapkhuc', gk); E(2, /^Ôn tập hình học/, 'tc_onhinh2', [...gk, ...diem, [() => SK.tb_trucau()]]);
  /* ngày – tháng, ngày – giờ */
  E(2, /^Ngày – tháng/, 'tc_thang', [[
    () => { const i = ri(0, 6), n = ri(1, 21); return Q(`Ngày ${n} là ${dd(i)}. Ngày ${n + 7} cùng tháng là thứ mấy?`, dd(i), sample(oth(i), 3), 'Sau đúng 7 ngày thì trở lại đúng thứ đó.'); },
    () => { const i = ri(0, 6), n = ri(1, 25), k = ri(2, 5); return Q(`Tờ lịch hôm nay như hình. ${k} ngày nữa là thứ mấy?`, dd(i + k), sample(oth(i + k), 3), `Đếm tiếp ${k} ngày từ ${dd(i)}: ${dd(i + k)}.`, lich(dd(i), n, ri(1, 12))); },
    () => { const n = ri(1, 22), k = ri(2, 7); return NUM(`Hôm nay là ngày ${n} tháng 5. Còn ${k} ngày nữa là sinh nhật ${nm()}. Sinh nhật bạn là ngày mấy tháng 5?`, n + k, `${n} + ${k} = ${n + k}: ngày ${n + k} tháng 5.`, '', { min: 1 }); },
    () => { const m = pick([4, 6, 9, 11]), m2 = pick([1, 3, 5, 7, 8, 10, 12]); return Q('Tháng nào có <b>31 ngày</b>?', `Tháng ${m2}`, [m, ...[4, 6, 9, 11].filter(x => x !== m)].slice(0, 3).map(x => `Tháng ${x}`), 'Tháng 4, 6, 9, 11 có 30 ngày; tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày.'); },
  ], B(`
Một năm có mấy tháng?|12 tháng|10 tháng|7 tháng|24 tháng # Một năm có 12 tháng, từ tháng 1 đến tháng 12.
Ngày Nhà giáo Việt Nam là ngày nào?|20 tháng 11|1 tháng 6|2 tháng 9|8 tháng 3 # Ngày 20 tháng 11 là ngày Nhà giáo Việt Nam.
Ngày Quốc tế Thiếu nhi là ngày nào?|1 tháng 6|20 tháng 11|30 tháng 4|1 tháng 1 # Ngày 1 tháng 6 là ngày Quốc tế Thiếu nhi.
Ngày Quốc khánh nước ta là ngày nào?|2 tháng 9|30 tháng 4|1 tháng 5|22 tháng 12 # Ngày 2 tháng 9 là ngày Quốc khánh.
Tháng nào có ít ngày nhất?|Tháng 2|Tháng 1|Tháng 6|Tháng 12 # Tháng 2 chỉ có 28 hoặc 29 ngày.
Sau ngày 30 tháng 4 là ngày nào?|1 tháng 5|31 tháng 4|1 tháng 4|2 tháng 5 # Tháng 4 có 30 ngày nên hôm sau là ngày 1 tháng 5.`)]);
  /* nhân, chia bảng 2, 5 */
  const nhan2 = t => { const k = () => t || pick([2, 5]); return [[
    () => { const a = k(), n = ri(2, 10), [v, u] = pick(a === 2 ? [['Mỗi con gà có', 'cái chân'], ['Mỗi đôi có', 'chiếc tất'], ['Mỗi xe đạp có', 'bánh xe']] : [['Mỗi bàn tay có', 'ngón tay'], ['Mỗi đĩa có', 'quả cam'], ['Mỗi hộp có', 'cái bút']]), c = v.split(' ').slice(1, -1).join(' '); return W(`${v} ${a} ${u}. Hỏi ${n} ${c} có bao nhiêu ${u}?`, a * n, '', [[`Số ${u} của ${n} ${c} là:`, `${a} × ${n} = ${a * n} (${u})`]], '', { ds: u, w: [a + n] }); },
    () => { const a = k(), n = ri(2, 10); return W(`Mỗi hàng có ${a} bạn. Hỏi ${n} hàng như thế có bao nhiêu bạn?`, a * n, '', [['Số bạn có tất cả là:', `${a} × ${n} = ${a * n} (bạn)`]], '', { ds: 'bạn', w: [a + n] }); },
  ], [
    () => { const a = k(), n = ri(1, 10); return NUM(`Số nào điền vào dấu ?: <b>${a} × ? = ${a * n}</b>`, n, `${a} × ${n} = ${a * n}.`, '', { min: 1 }); },
    () => { const a = k(), n = ri(1, 10), w = Math.max(1, a * n + pick([-a, -1, 0, 1, a])); return cmp(`${a} × ${n}`, a * n, f(w), w); },
    () => { const a = k(), n = ri(2, 9); return check(`${a} × ${n}`, a * n, [a * n + a, a * n - a], `${a} × ${n} = ${a * n}.`); },
    () => best(() => { const a = pick(t ? [t] : [2, 5]), n = ri(1, 10); return [`${a} × ${n}`, a * n]; }),
    () => { const a = k(), i = ri(1, 6), L = [0, 1, 2, 3].map(x => a * (i + x)); return NUM(`Đếm thêm ${a}: ${L.join(', ')}, <b>?</b>`, a * (i + 4), `Mỗi lần thêm ${a}: ${L[3]} + ${a} = ${a * (i + 4)}.`, '', { min: 1 }); },
  ]]; };
  const chia2 = t => { const k = () => t || pick([2, 5]); return [[
    () => { const b = k(), q = ri(2, 10), u = pick(ITEMS); return W(`Chia đều ${b * q} ${u} cho ${b} bạn. Hỏi mỗi bạn được mấy ${u}?`, q, '', [[`Mỗi bạn được số ${u} là:`, `${b * q} : ${b} = ${q} (${u})`]], '', { ds: u, w: [b * q - b] }); },
    () => { const b = k(), q = ri(2, 10), [v, h] = pick([['bông hoa', 'lọ'], ['quả cam', 'đĩa'], ['cái bánh', 'hộp']]); return W(`Có ${b * q} ${v}, cắm hoặc xếp vào mỗi ${h} ${b} ${v}. Hỏi được mấy ${h}?`.replace('cắm hoặc xếp', h === 'lọ' ? 'cắm' : 'xếp'), q, '', [[`Số ${h} là:`, `${b * q} : ${b} = ${q} (${h})`]], '', { ds: h }); },
  ], [
    () => { const b = k(), q = ri(1, 10); return NUM(`Số nào điền vào dấu ?: <b>? : ${b} = ${q}</b>`, b * q, `Lấy ${q} × ${b} = ${b * q}.`, '', { min: 1 }); },
    () => { const b = k(), q = ri(2, 10); return Q(`Từ phép nhân ${b} × ${q} = ${b * q}, ta có phép chia nào?`, `${b * q} : ${b} = ${q}`, [`${b * q} : ${b} = ${q + 1}`, `${q} : ${b} = ${b * q}`, `${b} : ${q} = ${b * q}`], `Lấy tích chia cho ${b} thì được ${q}.`); },
    () => { const b = k(), q = ri(1, 10), w = Math.max(1, q + ri(-1, 1)); return cmp(`${b * q} : ${b}`, q, f(w), w); },
    () => { const b = k(), q = ri(2, 9); return check(`${b * q} : ${b}`, q, [q + 1, q - 1], `${b * q} : ${b} = ${q} vì ${b} × ${q} = ${b * q}.`); },
    () => best(() => { const b = k(), q = ri(1, 10); return [`${b * q} : ${b}`, q]; }),
  ]]; };
  E(2, /^Bảng nhân 2/, 'tc_n2', nhan2(2)); E(2, /^Bảng nhân 5/, 'tc_n5', nhan2(5)); E(2, /^Bảng chia 2/, 'tc_ch2', chia2(2)); E(2, /^Bảng chia 5/, 'tc_ch5', chia2(5));
  E(2, /^Phép nhân$/, 'tc_nhan', [nhan2()[0], [
    () => { const a = pick([2, 5, 3, 4]), n = ri(2, 5), e = pick(EMO); return Q('Phép nhân nào phù hợp với hình vẽ (mỗi hàng là một nhóm)?', `${a} × ${n}`, [`${a} × ${n + 1}`, `${a} + ${n}`, `${a + 1} × ${n}`], `Mỗi hàng ${a} hình, có ${n} hàng: ${a} được lấy ${n} lần.`, emojiRow(e, a).repeat(n)); },
    () => { const a = ri(2, 9), n = ri(2, 5); return Q(`${a} × ${n} viết thành tổng nào?`, Array(n).fill(a).join(' + '), [Array(n + 1).fill(a).join(' + '), Array(n).fill(a + 1).join(' + '), n === 2 ? `${a} + ${n + 7}` : `${a} + ${n}`], `${a} được lấy ${n} lần.`); },
    () => { const a = ri(2, 9), n = ri(2, 5); return NUM(`${a} được lấy ${n} lần. Kết quả là bao nhiêu?`, a * n, `${a} × ${n} = ${Array(n).fill(a).join(' + ')} = ${a * n}.`, '', { w: [a + n] }); }]]);
  E(2, /^Phép chia$/, 'tc_chia', chia2()); E(2, /^Ôn tập phép nhân, phép chia/, 'tc_nc', [...nhan2(), ...chia2()]);
  E(2, /^Thừa số, tích/, 'tc_thuaso', [[
    () => { const a = pick([2, 5]), b = ri(2, 10); return NUM(`Hai thừa số là ${a} và ${b}. Tính tích.`, a * b, `Tích: ${a} × ${b} = ${a * b}.`, '', { w: [a + b] }); },
    () => { const a = pick([2, 5]), b = ri(2, 10); return Q(`Trong phép nhân ${a} × ${b} = ${a * b}, <b>tích</b> là số nào?`, a * b, [a, b, a + b], 'Kết quả của phép nhân gọi là tích.'); },
    () => { const a = pick([2, 5]), b = ri(3, 9); return Q(`Phép nhân nào có các thừa số là ${a} và ${b}?`, `${a} × ${b} = ${a * b}`, [`${a} + ${b} = ${a + b}`, `${a * b} : ${a} = ${b}`, `${a} × ${b + 1} = ${a * (b + 1)}`], `${a} và ${b} đứng hai bên dấu nhân.`); },
    () => { const a = pick([2, 5]), b = ri(2, 9), w = [b + 1, b - 1, a + b].map(x => a * x).filter(x => x !== a * b); return Q(`Hai thừa số nào có tích bằng ${a * b}?`, `${a} và ${b}`, [`${a} và ${b + 1}`, `${a} và ${b - 1}`, `${a + 1} và ${b + 1}`], `${a} × ${b} = ${a * b}.`); },
    () => { const a = pick([2, 5]), b = ri(2, 10); return Q(`Trong phép nhân ${a} × ${b} = ${a * b}, số ${b} gọi là gì?`, 'Thừa số', ['Tích', 'Số hạng', 'Tổng'], 'Các số đem nhân với nhau gọi là thừa số.'); }], nhan2()[0]]);
  E(2, /^Số bị chia, số chia/, 'tc_sbc', [[
    () => { const b = pick([2, 5]), q = ri(2, 10); return NUM(`Số bị chia là ${b * q}, số chia là ${b}. Tính thương.`, q, `Thương: ${b * q} : ${b} = ${q}.`); },
    () => { const b = pick([2, 5]), q = ri(3, 10); return Q(`Trong phép chia ${b * q} : ${b} = ${q}, <b>số bị chia</b> là số nào?`, b * q, [b, q, b + q], 'Số bị chia đứng trước dấu chia.'); },
    () => { const b = pick([2, 5]), q = ri(6, 10); return Q(`Trong phép chia ${b * q} : ${b} = ${q}, <b>thương</b> là số nào?`, q, [b, b * q, b + q], 'Kết quả của phép chia gọi là thương.'); },
    () => { const b = pick([2, 5]), q = ri(2, 10); return Q(`Trong phép chia ${b * q} : ${b} = ${q}, số ${b * q} gọi là gì?`, 'Số bị chia', ['Số chia', 'Thương', 'Tích'], 'Số đem chia gọi là số bị chia.'); },
    () => { const b = pick([2, 5]), q = ri(2, 10); return NUM(`Số chia là ${b}, thương là ${q}. Số bị chia là bao nhiêu?`, b * q, `${q} × ${b} = ${b * q}. Thử lại: ${b * q} : ${b} = ${q}.`); }], chia2()[0]]);
  E(2, /^So sánh các số, tròn trăm/, 'tc_ss_tron', [[
    () => { const L = sample([100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 110, 120, 250, 340, 560, 780], 4), b = Math.random() < .5, v = b ? Math.max(...L) : Math.min(...L); return Q(`Số nào ${b ? 'lớn' : 'bé'} nhất: <b>${L.map(f).join(', ')}</b>?`, f(v), L.map(f), 'So sánh số trăm trước, rồi đến số chục.'); },
    () => { const a = ri(1, 8) * 100; return NUM(`Số tròn trăm nào lớn hơn ${a} và bé hơn ${f(a + 200)}?`, a + 100, `Giữa ${a} và ${f(a + 200)} có số tròn trăm ${f(a + 100)}.`); },
    () => { const a = ri(11, 98) * 10; return NUM(`Số tròn chục liền sau của ${a} là số nào?`, a + 10, `Thêm 10: ${a} + 10 = ${f(a + 10)}.`); },
    () => { const a = ri(11, 99) * 10, b = Math.random() < .3 ? a : ri(11, 99) * 10; return cmp(f(a), a, f(b), b); },
    () => { const L = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).map(x => x * 100), s = L.slice().sort((x, y) => x - y), j = A => A.join(', '); return Q(`Xếp các số ${j(L)} theo thứ tự từ bé đến lớn:`, j(s), [j(s.slice().reverse()), j([s[1], s[0], s[2]]), j([s[0], s[2], s[1]])], `Thứ tự đúng: ${j(s)}.`); },
    () => { const [a, b] = sample([2, 3, 4, 5, 6, 7, 8, 9], 2).map(x => x * 100); return Q(`Trường A có ${a} học sinh, trường B có ${b} học sinh. Trường nào có nhiều học sinh hơn?`, a > b ? 'Trường A' : 'Trường B', [a > b ? 'Trường B' : 'Trường A', 'Bằng nhau'], `${Math.max(a, b)} > ${Math.min(a, b)}.`); }]], { only: 1 });
  E(2, /^So sánh các số có ba/, 'tc_ss3', soSanh(100, 999));
  /* tiền Việt Nam lớp 2: các tờ 100, 200, 500, 1000 đồng */
  const TO = [100, 200, 500], tien = v => f(v) + ' đồng';
  E(2, /^Giới thiệu tiền Việt Nam/, 'tc_tien2', [[
    () => { const L = []; let s = 0; while (L.length < 2 || L.length < 4 && Math.random() < .6) { const t = pick(TO); if (s + t > 1000) break; L.push(t); s += t; } if (L.length < 2) return null; return NUM(`Có các tờ tiền: <b>${L.map(tien).join(', ')}</b>. Tất cả có bao nhiêu tiền?`, s, `${L.join(' + ')} = ${f(s)} (đồng).`, '', { u: 'đồng', w: [s + 100, s - 100, s + 200] }); },
    () => { const t = pick([100, 200, 500]), b = 1000 / t; return NUM(`Đổi 1 tờ 1.000 đồng được mấy tờ ${t} đồng?`, b, `${Array(Math.min(b, 5)).fill(t).join(' + ')}${b > 5 ? ' + …' : ''} = 1.000, cần ${b} tờ.`, '', { inp: 0, min: 1 }); },
    () => NUM('Đổi 1 tờ 200 đồng được mấy tờ 100 đồng?', 2, '100 + 100 = 200.', '', { inp: 0, min: 1 }),
    () => { const [n] = two(), a = ri(2, 9) * 100; return W(`${n} mua một cục tẩy giá ${a} đồng, đưa cô bán hàng tờ 1.000 đồng. Cô trả lại ${n} bao nhiêu tiền?`, 1000 - a, 'đồng', [['Số tiền cô trả lại là:', `1000 − ${a} = ${1000 - a} (đồng)`]], '', { w: [1100 - a, 900 - a].filter(x => x > 0) }); },
    () => { const [n, k] = two(), a = ri(2, 6) * 100, b = ri(1, 3) * 100; return W(`${n} có ${a} đồng, ${k} có nhiều hơn ${n} ${b} đồng. Hỏi ${k} có bao nhiêu tiền?`, a + b, 'đồng', [[`Số tiền ${k} có là:`, `${a} + ${b} = ${a + b} (đồng)`]], '', { w: [a - b].filter(x => x > 0) }); },
    () => { const L = sample([100, 200, 500, 1000], 3), v = Math.max(...L); return Q(`Tờ tiền nào có giá trị <b>lớn nhất</b>: ${L.map(tien).join(', ')}?`, tien(v), L.map(tien), `So sánh các số: ${f(v)} lớn nhất.`); },
    () => { const [a, b] = pick([[[500, 500], '1.000'], [[200, 200, 100], '500'], [[500, 200, 200, 100], '1.000'], [[100, 100, 100], '300']]); return Q(`Cách nào có đúng <b>${b} đồng</b>?`, a.map(tien).join(' + '), ['500 đồng + 200 đồng', '200 đồng + 200 đồng', '500 đồng + 100 đồng'], `${a.join(' + ')} = ${b}.`); },
  ]], { only: 1, tips: [['Các tờ tiền đã học: 100 đồng, 200 đồng, 500 đồng, 1.000 đồng.', 'Cộng giá trị các tờ tiền để biết có tất cả bao nhiêu.'], 'Đếm số tờ tiền thay vì cộng giá trị.'] });
  const bang = o => { const N = sample(['Lan', 'Nam', 'Mai', 'Hùng', 'Hoa'], 3), v = sample([2, 3, 4, 5, 6, 7, 8, 9], 3), e = pick(['🌸', '⭐', '🍎']); return [N, v, e, `<div>${N.map((n, i) => `<div style="text-align:left"><b>${n}</b> ${e.repeat(v[i])}</div>`).join('')}</div>`]; };
  E(2, /^Thu thập, phân loại|^Biểu đồ tranh|^Ôn tập kiểm đếm/, 'tc_bdt', [[
    () => { const [N, v, e, a] = bang(), i = ri(0, 2); return NUM(`Mỗi ${e} là 1 điểm tốt. ${N[i]} có mấy điểm tốt?`, v[i], `Đếm hàng của ${N[i]}: ${v[i]}.`, a, { inp: 0, min: 1 }); },
    () => { const [N, v, e, a] = bang(), m = Math.min(...v); return Q(`Mỗi ${e} là 1 điểm tốt. Ai có <b>ít</b> điểm tốt nhất?`, N[v.indexOf(m)], N, `${N[v.indexOf(m)]} có ${m}, ít nhất.`, a); },
    () => { const [N, v, e, a] = bang(), i = v[0] > v[1] ? 0 : 1; return W(`Mỗi ${e} là 1 điểm tốt. Hỏi ${N[i]} có nhiều hơn ${N[1 - i]} bao nhiêu điểm tốt?`, v[i] - v[1 - i], '', [[`${N[i]} có nhiều hơn ${N[1 - i]} số điểm tốt là:`, `${v[i]} − ${v[1 - i]} = ${v[i] - v[1 - i]} (điểm tốt)`]], '', { ds: 'điểm tốt', art: a, inp: 0 }); },
    () => { const [N, v, e, a] = bang(), s = v[0] + v[1] + v[2]; return W(`Mỗi ${e} là 1 điểm tốt. Hỏi cả ba bạn có bao nhiêu điểm tốt?`, s, '', [['Số điểm tốt của cả ba bạn là:', `${v.join(' + ')} = ${s} (điểm tốt)`]], '', { ds: 'điểm tốt', art: a }); },
    () => { const n = ri(2, 6), m = ri(1, 5), L = shuf([...Array(n).fill('🐱'), ...Array(m).fill('🐶')]); return NUM('Kiểm đếm: có mấy con mèo?', n, `Đánh dấu từng con mèo rồi đếm: ${n} con.`, `<div class="emo-row">${L.join(' ')}</div>`, { inp: 0, min: 1 }); }]]);

  /* ================= LỚP 4 ================= */
  E(4, /^Ôn tập các phép tính trong phạm vi 100 000/, 'tc_pt5', [...cong(pr([10500, 60000], [1500, 30000], 99999), 1e5, 4), ...tru(sr([30000, 99999], [1500, 29000]), 1e5, 4)]);
  E(4, /^Số chẵn, số lẻ/, 'tc_chanle', [[
    () => { const e = Math.random() < .5, x = ri(100, 4999) * 2 + (e ? 0 : 1), w = Array.from({ length: 3 }, () => ri(100, 4999) * 2 + (e ? 1 : 0)); return Q(`Số nào là <b>số ${e ? 'chẵn' : 'lẻ'}</b>?`, f(x), w.map(f), `Số chẵn có chữ số tận cùng 0, 2, 4, 6, 8; số lẻ có chữ số tận cùng 1, 3, 5, 7, 9.`); },
    () => { const n = ri(50, 900) * 2; return NUM(`Số chẵn liền sau của ${f(n)} là số nào?`, n + 2, 'Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị.', '', { w: [n + 1] }); },
    () => { const n = ri(50, 900) * 2 + 1; return NUM(`Số lẻ liền trước của ${f(n)} là số nào?`, n - 2, 'Hai số lẻ liên tiếp hơn kém nhau 2 đơn vị.', '', { w: [n - 1] }); },
    () => { const a = ri(1, 40) * 2, k = ri(3, 8); return NUM(`Từ ${a} đến ${a + 2 * k} có bao nhiêu số chẵn?`, k + 1, `(${a + 2 * k} − ${a}) : 2 + 1 = ${k + 1} (số).`, '', { w: [k, 2 * k] }); },
    () => { const a = ri(10, 80) * 2; return W(`Một dãy phố, bên chẵn có các nhà đánh số ${a}, ${a + 2}, ${a + 4}, … Hỏi nhà thứ năm trong dãy này mang số bao nhiêu?`, a + 8, '', [['Nhà thứ năm cách nhà thứ nhất 4 khoảng, mỗi khoảng hơn 2 đơn vị:', `${a} + 2 × 4 = ${a + 8}`]], '', { ds: '', w: [a + 10, a + 5] }); },
  ], B(`
Tổng của hai số lẻ là số gì?|Số chẵn|Số lẻ|Có thể chẵn, có thể lẻ # Ví dụ 3 + 5 = 8.
Tổng của một số chẵn và một số lẻ là số gì?|Số lẻ|Số chẵn|Có thể chẵn, có thể lẻ # Ví dụ 4 + 3 = 7.
Tổng của hai số chẵn là số gì?|Số chẵn|Số lẻ|Có thể chẵn, có thể lẻ # Ví dụ 6 + 8 = 14.
Số chẵn lớn nhất có ba chữ số là số nào?|998|999|996|900 # 999 là số lẻ, số liền trước nó là 998.
Số lẻ bé nhất có bốn chữ số là số nào?|1.001|1.000|1.011|1.111 # 1.000 là số chẵn, số liền sau nó là 1.001.`)]);
  E(4, /^Biểu thức chữ/, 'tc_bthuc', [[
    () => { const a = ri(5, 40), b = ri(3, 30); return NUM(`Hình chữ nhật có chiều dài a, chiều rộng b (cùng đơn vị đo). Chu vi P = (a + b) × 2. Tính P khi a = ${a + b} cm, b = ${b} cm.`, (a + 2 * b) * 2, `P = (${a + b} + ${b}) × 2 = ${(a + 2 * b) * 2} (cm).`, '', { u: 'cm', w: [a + 2 * b] }); },
    () => { const m = ri(100, 900), n = ri(20, 99), p = ri(2, 9); return NUM(`Tính giá trị của biểu thức <b>m − n × p</b> với m = ${m}, n = ${n}, p = ${p}.`, m - n * p, `${m} − ${n} × ${p} = ${m} − ${n * p} = ${m - n * p}.`, '', { min: -999, w: [(m - n) * p] }); },
    () => { const g = ri(2, 9) * 1000, [n] = two(), k = ri(2, 6); return Q(`Mỗi quyển vở giá ${f(g)} đồng. ${n} mua n quyển vở. Biểu thức nào chỉ số tiền phải trả?`, `${f(g)} × n`, [`${f(g)} + n`, `${f(g)} : n`, `n − ${f(g)}`], `Lấy giá một quyển nhân với số quyển.`); },
    () => { const a = ri(200, 600), b = ri(50, 180); return Q(`Thùng có ${a} l nước, đã dùng a lít. Số lít nước còn lại là:`, `${a} − a`, [`${a} + a`, `a − ${a}`, `${a} × a`], 'Muốn tìm số lít còn lại, lấy số lít có lúc đầu trừ số lít đã dùng.'); },
    () => { const a = ri(3, 9), b = ri(10, 60); return NUM(`Với giá trị nào của a thì <b>a + ${b} = ${b + a * 7}</b>?`, a * 7, `a = ${b + a * 7} − ${b} = ${a * 7}.`, '', {}); },
  ]]);
  E(4, /^Giải bài toán có ba bước/, 'tc_babuoc', [[
    () => { const a = ri(20, 60) * 10, x = ri(5, 15) * 10, y = ri(5, 15) * 10, b = a + x, c = b - y, s = a + b + c; return W(`Ngày thứ nhất cửa hàng bán ${a} kg gạo, ngày thứ hai bán nhiều hơn ngày thứ nhất ${x} kg, ngày thứ ba bán ít hơn ngày thứ hai ${y} kg. Hỏi cả ba ngày bán được bao nhiêu ki-lô-gam gạo?`, s, 'kg', [['Ngày thứ hai bán được số ki-lô-gam gạo là:', `${a} + ${x} = ${b} (kg)`], ['Ngày thứ ba bán được số ki-lô-gam gạo là:', `${b} − ${y} = ${c} (kg)`], ['Cả ba ngày bán được số ki-lô-gam gạo là:', `${a} + ${b} + ${c} = ${s} (kg)`]], '', { w: [a + b, a + x + y] }); },
    () => { const p = ri(5, 12) * 1000, q = ri(3, 9) * 1000, n = ri(3, 6), m = ri(2, 5), t = n * p + m * q; return W(`Mai mua ${n} quyển vở, mỗi quyển giá ${f(p)} đồng và ${m} cái bút, mỗi cái giá ${f(q)} đồng. Hỏi Mai phải trả tất cả bao nhiêu tiền?`, t, 'đồng', [['Số tiền mua vở là:', `${p} × ${n} = ${n * p} (đồng)`], ['Số tiền mua bút là:', `${q} × ${m} = ${m * q} (đồng)`], ['Số tiền Mai phải trả là:', `${n * p} + ${m * q} = ${t} (đồng)`]]); },
    () => { const n = ri(4, 9), a = ri(12, 30), u = ri(2, 5), s = n * a, c = s - u * a, d = pick([2, 3, 4].filter(k => c % k === 0).concat(c % 2 && c % 3 ? [1] : [])); if (d < 2 || u >= n) return null; return W(`Có ${n} thùng, mỗi thùng ${a} gói kẹo. Đã bán ${u} thùng, số gói còn lại chia đều cho ${d} lớp. Hỏi mỗi lớp được bao nhiêu gói kẹo?`, c / d, '', [['Số thùng còn lại là:', `${n} − ${u} = ${n - u} (thùng)`], ['Số gói kẹo còn lại là:', `${a} × ${n - u} = ${c} (gói)`], ['Mỗi lớp được số gói kẹo là:', `${c} : ${d} = ${c / d} (gói)`]], '', { ds: 'gói kẹo' }); },
    () => { const a = ri(15, 40), k = ri(2, 4), b = a * k, r = ri(5, a), s = a + b - r; return W(`Lớp 4A trồng ${a} cây, lớp 4B trồng gấp ${k} lần lớp 4A. Sau cơn bão, ${r} cây bị đổ. Hỏi hai lớp còn lại bao nhiêu cây?`, s, '', [['Lớp 4B trồng được số cây là:', `${a} × ${k} = ${b} (cây)`], ['Hai lớp trồng được số cây là:', `${a} + ${b} = ${a + b} (cây)`], ['Số cây còn lại là:', `${a + b} − ${r} = ${s} (cây)`]], '', { ds: 'cây', w: [b - r > 0 ? b - r : b, a + b] }); },
    () => { const w = ri(8, 25), d = w + ri(3, 15), t = ri(2, 5); return W(`Mảnh vườn hình chữ nhật có chiều rộng ${w} m, chiều dài hơn chiều rộng ${d - w} m. Người ta rào xung quanh, để cửa ra vào rộng ${t} m. Hỏi hàng rào dài bao nhiêu mét?`, 2 * (w + d) - t, 'm', [['Chiều dài mảnh vườn là:', `${w} + ${d - w} = ${d} (m)`], ['Chu vi mảnh vườn là:', `(${d} + ${w}) × 2 = ${2 * (w + d)} (m)`], ['Hàng rào dài là:', `${2 * (w + d)} − ${t} = ${2 * (w + d) - t} (m)`]], '', { w: [2 * (w + d)] }); }]]);
  const gocT = d => d < 90 ? 'Góc nhọn' : d === 90 ? 'Góc vuông' : d < 180 ? 'Góc tù' : 'Góc bẹt', G4 = ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'];
  E(4, /^Đo góc|^Góc nhọn, góc tù/, 'tc_goc4', [[
    () => { const k = pick(['Góc nhọn', 'Góc tù']), g = v => k === 'Góc nhọn' ? v < 90 : v > 90 && v < 180, o = shuf([25, 40, 65, 80, 90, 105, 130, 155, 180]); const c = o.find(g), w = o.filter(v => !g(v)).slice(0, 3); return Q(`Số đo nào là số đo của <b>${k.toLowerCase()}</b>?`, c + '°', w.map(x => x + '°'), 'Góc nhọn bé hơn 90°; góc tù lớn hơn 90° và bé hơn 180°; góc vuông bằng 90°; góc bẹt bằng 180°.'); },
    () => { const [h, d] = pick([[1, 30], [2, 60], [3, 90], [4, 120], [5, 150], [6, 180]]); return Q(`Lúc ${h} giờ đúng, hai kim đồng hồ tạo thành góc gì?`, gocT(d), G4, `Lúc ${h} giờ, góc giữa hai kim bằng ${d}°.`, clockSVG(h, 0)); },
    () => { const L = sample([30, 45, 60, 90, 120, 150, 180], 4), b = Math.random() < .5, v = b ? Math.max(...L) : Math.min(...L); return Q(`Góc nào ${b ? 'lớn' : 'bé'} nhất?`, v + '°', L.map(x => x + '°'), `So sánh số đo: ${v}° ${b ? 'lớn' : 'bé'} nhất.`); },
    () => { const a = ri(2, 7) * 10; return NUM(`Góc vuông AOB được tia OC chia thành hai góc. Góc AOC = ${a}°. Góc COB bằng bao nhiêu độ?`, 90 - a, `90° − ${a}° = ${90 - a}°.`, '', { u: '°', w: [180 - a] }); },
  ], B(`
Dụng cụ dùng để đo góc là gì?|Thước đo góc|Com pa|Thước dây|Cân # Thước đo góc có vạch chia từ 0° đến 180°.
Đơn vị đo góc là gì?|Độ (°)|Xăng-ti-mét|Giây|Mét vuông # Góc được đo bằng độ, kí hiệu °.
Khi đo góc đỉnh O, đặt tâm của thước đo góc ở đâu?|Trùng với đỉnh O|Trên một cạnh bất kì|Ngoài góc|Ở giữa hai cạnh # Tâm thước trùng đỉnh, vạch 0 nằm trên một cạnh của góc.
Góc bẹt bằng mấy góc vuông?|2 góc vuông|1 góc vuông|3 góc vuông|4 góc vuông # 180° = 90° × 2.
Thứ tự các góc từ bé đến lớn là:|Góc nhọn, góc vuông, góc tù, góc bẹt|Góc tù, góc nhọn, góc vuông, góc bẹt|Góc vuông, góc nhọn, góc bẹt, góc tù|Góc bẹt, góc tù, góc vuông, góc nhọn # Nhọn < 90°, vuông = 90°, tù > 90°, bẹt = 180°.
Góc của ê ke dùng để kiểm tra góc nào?|Góc vuông|Góc bẹt|Góc tù|Góc 100° # Ê ke có một góc vuông.
Ba điểm A, O, B thẳng hàng, O nằm giữa. Góc AOB là góc gì?|Góc bẹt|Góc vuông|Góc nhọn|Góc tù # Hai cạnh OA, OB tạo thành một đường thẳng.`)]);
  E(4, /^Làm tròn số đến hàng trăm nghìn/, 'tc_tron4', [[
    () => { const n = ri(1, 9) * 1e5 + ri(1, 99999), r = Math.round(n / 1e5) * 1e5; return NUM(`Dân số một huyện là ${f(n)} người. Làm tròn đến hàng trăm nghìn được bao nhiêu người?`, r, `Chữ số hàng chục nghìn là ${Math.floor(n / 1e4) % 10}, nên làm tròn ${r > n ? 'lên' : 'xuống'}: ${f(r)}.`, '', { w: [r + 1e5, Math.max(1e5, r - 1e5), Math.round(n / 1e4) * 1e4].filter(x => x !== r), inp: 0 }); },
    () => { const r = ri(2, 9) * 1e5, c = r + ri(-49, 49) * 1000, w = [r + ri(51, 90) * 1000, r - ri(51, 90) * 1000, r + 150000]; return Q(`Số nào làm tròn đến hàng trăm nghìn thì được <b>${f(r)}</b>?`, f(c), w.map(f), `${f(c)} gần ${f(r)} nhất.`); },
    () => { const n = ri(1, 9) * 1e5 + ri(1, 99999), r = Math.round(n / 1e5) * 1e5, n1 = nm(); return Q(`Bạn ${n1} nói: “Số ${f(n)} làm tròn đến hàng trăm nghìn là ${f(r)}.” ${n1} nói đúng hay sai?`, 'Đúng', [`Sai, phải là ${f(r + 1e5)}`, `Sai, phải là ${f(Math.max(0, r - 1e5) || 1e4)}`], `Hàng chục nghìn là ${Math.floor(n / 1e4) % 10}: ${Math.floor(n / 1e4) % 10 >= 5 ? 'từ 5 trở lên thì làm tròn lên' : 'bé hơn 5 thì làm tròn xuống'}.`); }]]);
  const PL6 = pr([100000, 700000], [12000, 280000], 999999), SL6 = sr([300000, 999999], [12000, 290000]);
  E(4, /^Phép cộng các số có nhiều/, 'tc_c6', cong(PL6, 1e6, 4)); E(4, /^Phép trừ các số có nhiều/, 'tc_t6', tru(SL6, 1e6, 4)); E(4, /^Ôn tập phép cộng, phép trừ$/, 'tc_ct6', [...cong(PL6, 1e6, 4), ...tru(SL6, 1e6, 4)]);
  /* tính chất phép cộng, phép nhân, phân phối: tách riêng từng bài */
  const tcc = [[
    () => { const x = ri(11, 89), c = ri(100, 900); return NUM(`Tính bằng cách thuận tiện nhất: <b>${x} + ${c} + ${100 - x}</b>`, 100 + c, `(${x} + ${100 - x}) + ${c} = 100 + ${c} = ${f(100 + c)}.`); },
    () => { const x = ri(110, 890), c = ri(120, 990); return NUM(`Tính bằng cách thuận tiện nhất: <b>${x} + ${c} + ${1000 - x}</b>`, 1000 + c, `(${x} + ${1000 - x}) + ${c} = 1.000 + ${c} = ${f(1000 + c)}.`); },
    () => { const x = ri(11, 89), y = ri(11, 89); return NUM(`Tính bằng cách thuận tiện nhất: <b>${x} + ${y} + ${100 - x} + ${100 - y}</b>`, 200, `(${x} + ${100 - x}) + (${y} + ${100 - y}) = 100 + 100 = 200.`); },
    () => { const a = ri(1000, 9000), b = ri(1000, 9000); return NUM(`Không cần tính, điền số thích hợp: ${f(a)} + ${f(b)} = ${f(b)} + <b>?</b>`, a, 'Đổi chỗ các số hạng thì tổng không thay đổi.'); },
    () => { const a = ri(100, 900), b = ri(100, 900), c = ri(100, 900); return NUM(`Điền số thích hợp: (${a} + ${b}) + ${c} = ${a} + (<b>?</b> + ${c})`, b, 'Tính chất kết hợp: (a + b) + c = a + (b + c).'); },
    () => { const x = ri(150, 850), c = ri(200, 700); return W(`Ba thôn có số dân lần lượt là ${x} người, ${c} người và ${1000 - x} người. Hỏi cả ba thôn có bao nhiêu người? (Tính bằng cách thuận tiện)`, 1000 + c, '', [['Số người của cả ba thôn là:', `(${x} + ${1000 - x}) + ${c} = ${1000 + c} (người)`]], '', { ds: 'người' }); },
  ], B(`
a + b = b + a là tính chất gì của phép cộng?|Giao hoán|Kết hợp|Phân phối|Cộng với 0 # Đổi chỗ hai số hạng.
(a + b) + c = a + (b + c) là tính chất gì của phép cộng?|Kết hợp|Giao hoán|Phân phối|Cộng với 0 # Nhóm các số hạng theo cách khác.
a + 0 bằng bao nhiêu?|a|0|1|a × 2 # Số nào cộng với 0 cũng bằng chính số đó.
Để tính nhanh 48 + 175 + 52, nên cộng hai số nào trước?|48 và 52|48 và 175|175 và 52 # 48 + 52 = 100 là số tròn trăm.`)];
  const tcn = [[
    () => { const a = ri(11, 99), [x, y] = pick([[2, 5], [4, 25], [5, 20], [25, 4], [8, 125], [5, 2]]); return NUM(`Tính bằng cách thuận tiện nhất: <b>${x} × ${a} × ${y}</b>`, x * y * a, `(${x} × ${y}) × ${a} = ${f(x * y)} × ${a} = ${f(x * y * a)}.`); },
    () => { const a = ri(100, 999), b = ri(2, 9); return NUM(`Không cần tính, điền số thích hợp: ${a} × ${b} = ${b} × <b>?</b>`, a, 'Đổi chỗ các thừa số thì tích không thay đổi.'); },
    () => { const a = ri(11, 99), b = ri(2, 9), c = ri(2, 9); return NUM(`Điền số thích hợp: (${a} × ${b}) × ${c} = ${a} × (<b>?</b> × ${c})`, b, 'Tính chất kết hợp: (a × b) × c = a × (b × c).'); },
    () => { const n = pick([4, 5, 8]), b = ri(12, 40), c = pick([25, 20, 50]); return W(`Có ${n} thùng, mỗi thùng có ${c} hộp, mỗi hộp có ${b} cái bút. Hỏi có tất cả bao nhiêu cái bút?`, n * c * b, '', [['Số cái bút có tất cả là:', `${n} × ${c} × ${b} = ${n * c * b} (cái bút)`]], `Tính ${n} × ${c} = ${n * c} trước cho nhanh.`, { ds: 'cái bút' }); },
    () => { const a = ri(100, 900), b = ri(2, 9), w = ri(2, 9); return cmp(`${a} × ${b}`, a * b, `${b} × ${a}`, a * b); },
  ], B(`
a × b = b × a là tính chất gì của phép nhân?|Giao hoán|Kết hợp|Phân phối|Nhân với 1 # Đổi chỗ hai thừa số.
(a × b) × c = a × (b × c) là tính chất gì?|Kết hợp|Giao hoán|Phân phối|Nhân với 0 # Nhóm các thừa số theo cách khác.
a × 1 bằng bao nhiêu?|a|1|0|a + 1 # Số nào nhân với 1 cũng bằng chính số đó.
a × 0 bằng bao nhiêu?|0|a|1|a × 10 # Số nào nhân với 0 cũng bằng 0.
Để tính nhanh 25 × 37 × 4, nên nhân hai số nào trước?|25 và 4|25 và 37|37 và 4 # 25 × 4 = 100.`)];
  const tpp = [[
    () => { const a = ri(11, 99), b = ri(11, 89); return NUM(`Tính bằng cách thuận tiện nhất: <b>${a} × ${b} + ${a} × ${100 - b}</b>`, a * 100, `${a} × (${b} + ${100 - b}) = ${a} × 100 = ${f(a * 100)}.`); },
    () => { const a = ri(12, 60), b = ri(3, 9), c = 10 - b; return NUM(`Tính bằng cách thuận tiện nhất: <b>${a} × ${b} + ${a} × ${c}</b>`, a * 10, `${a} × (${b} + ${c}) = ${a} × 10 = ${a * 10}.`); },
    () => { const a = ri(12, 90); return NUM(`Tính nhẩm: <b>${a} × 11</b>`, a * 11, `${a} × (10 + 1) = ${a * 10} + ${a} = ${a * 11}.`); },
    () => { const a = ri(12, 60), b = ri(2, 9), c = ri(2, 9); return Q(`Biểu thức nào bằng <b>${a} × (${b} + ${c})</b>?`, `${a} × ${b} + ${a} × ${c}`, [`${a} × ${b} + ${c}`, `${a} + ${b} × ${c}`, `(${a} + ${b}) × ${c}`], 'Nhân số đó với từng số hạng của tổng rồi cộng các kết quả.'); },
    () => { const a = ri(4, 9), b = ri(12, 40), c = ri(12, 40); return W(`Mỗi bộ quần áo gồm áo giá ${b} nghìn đồng và quần giá ${b + c} nghìn đồng. Hỏi mua ${a} bộ hết bao nhiêu nghìn đồng?`, a * (2 * b + c), 'nghìn đồng', [[`Mua ${a} bộ quần áo hết số tiền là:`, `${a} × (${b} + ${b + c}) = ${a * (2 * b + c)} (nghìn đồng)`]]); },
    () => { const a = ri(12, 60), b = ri(12, 60); return a === b ? null : Q(`<b>${a} × ${b} + ${a}</b> bằng biểu thức nào?`, `${a} × (${b} + 1)`, [`${a} × (${b} + ${a})`, `${b} × (${a} + 1)`, `${a} × ${b} × 2`], `${a} = ${a} × 1 nên ${a} × ${b} + ${a} × 1 = ${a} × (${b} + 1).`); },
    () => { const a = ri(12, 60), b = 100 + ri(1, 3); return NUM(`Tính nhẩm: <b>${a} × ${b}</b>`, a * b, `${a} × (100 + ${b - 100}) = ${f(a * 100)} + ${a * (b - 100)} = ${f(a * b)}.`); }]];
  E(4, /^Tính chất giao hoán và kết hợp của phép cộng/, 'tc_tcc', tcc, { only: 1, tips: [['Đổi chỗ các số hạng thì tổng không đổi: a + b = b + a.', 'Nhóm các số có tổng tròn chục, tròn trăm để tính nhanh.'], 'Đổi chỗ nhưng bỏ sót một số hạng.'] });
  E(4, /^Tính chất giao hoán và kết hợp của phép nhân/, 'tc_tcn', tcn, { only: 1, tips: [['Đổi chỗ các thừa số thì tích không đổi: a × b = b × a.', 'Nhóm 2 × 5, 4 × 25, 8 × 125 để tính nhanh.'], 'Nhóm các thừa số nhưng lại cộng thay vì nhân.'] });
  E(4, /^Tính chất phân phối/, 'tc_tpp', tpp, { only: 1, tips: [['a × (b + c) = a × b + a × c.', 'Thấy thừa số chung thì đưa ra ngoài ngoặc.'], 'Chỉ nhân với số hạng đầu, quên nhân với số hạng sau.'] });
  E(4, /^Tìm hai số biết tổng và hiệu/, 'tc_th4', [[
    () => { const b = ri(12, 90), h = ri(2, 30), a = b + h, L = Math.random() < .5, c = pick([['Lớp 4A và lớp 4B', 'lớp 4A', 'lớp 4B', 'học sinh', 'có'], ['Hai thùng', 'thùng thứ nhất', 'thùng thứ hai', 'lít dầu', 'chứa'], ['Hai đội', 'đội Một', 'đội Hai', 'cây', 'trồng được']]); return W(`${c[0]} ${c[4]} ${a + b} ${c[3]}, ${c[1]} nhiều hơn ${c[2]} ${h} ${c[3]}. Hỏi ${L ? c[1] : c[2]} ${c[4]} bao nhiêu ${c[3]}?`, L ? a : b, '', [[`${up(L ? c[1] : c[2])} ${c[4]} số ${c[3]} là:`, `(${a + b} ${L ? '+' : '−'} ${h}) : 2 = ${L ? a : b} (${c[3]})`]], 'Số lớn = (tổng + hiệu) : 2; số bé = (tổng − hiệu) : 2.', { ds: c[3], w: [L ? b : a] }); },
    () => { const w = ri(8, 60), h = ri(2, 20), d = w + h; return W(`Hình chữ nhật có chu vi ${2 * (w + d)} cm, chiều dài hơn chiều rộng ${h} cm. Tính chiều dài.`, d, 'cm', [['Nửa chu vi hình chữ nhật là:', `${2 * (w + d)} : 2 = ${w + d} (cm)`], ['Chiều dài hình chữ nhật là:', `(${w + d} + ${h}) : 2 = ${d} (cm)`]], 'Tổng chiều dài và chiều rộng là nửa chu vi.', { w: [w] }); },
    () => { const c = ri(6, 14), h = ri(22, 32), m = c + h; return W(`Tuổi mẹ và tuổi con cộng lại là ${m + c} tuổi. Mẹ hơn con ${h} tuổi. Hỏi con bao nhiêu tuổi?`, c, 'tuổi', [['Tuổi con là:', `(${m + c} − ${h}) : 2 = ${c} (tuổi)`]], '', { w: [m] }); },
    () => { const a = ri(10, 90) * 2; return NUM(`Hai số chẵn liên tiếp có tổng là ${2 * a + 2}. Số lớn là số nào?`, a + 2, `Hai số chẵn liên tiếp hơn kém nhau 2: (${2 * a + 2} + 2) : 2 = ${a + 2}.`, '', { w: [a] }); },
    () => { const b = ri(10, 90), h = ri(2, 40); return Q(`Tổng hai số là ${2 * b + h}, hiệu là ${h}. Hai số đó là:`, `${b + h} và ${b}`, [`${b + h + 1} và ${b - 1}`, `${b + 2 * h} và ${b - h < 0 ? 0 : b - h}`, `${2 * b + h} và ${h}`], `Số lớn: (${2 * b + h} + ${h}) : 2 = ${b + h}; số bé: ${2 * b + h} − ${b + h} = ${b}.`); }]]);
  /* nhân, chia lớp 4 */
  const nhan4 = (A, Bb) => { const P = () => [ri(...A), ri(...Bb)]; return [[
    () => { const [a, b] = P(), c = pick([...(a < 1000 ? [['Mỗi thùng có', 'gói bánh', 'thùng']] : []), ['Mỗi kho chứa', 'ki-lô-gam thóc', 'kho'], ['Mỗi ngày nhà máy làm', 'chai nước', 'ngày']]); return W(`${c[0]} ${f(a)} ${c[1]}. Hỏi ${b} ${c[2]} như thế có bao nhiêu ${c[1]}?`.replace('như thế có', c[2] === 'ngày' ? 'làm được' : 'như thế có'), a * b, '', [[`Số ${c[1]} là:`, `${a} × ${b} = ${a * b} (${c[1].split(' ')[0]})`]], '', { ds: c[1] }); },
    () => { const [a, b] = P(), t = ri(50, a); return a > 999 ? W(`Một nhà máy có ${b} xưởng, mỗi xưởng làm được ${f(a)} hộp sữa, đã bán ${f(t)} hộp. Hỏi còn lại bao nhiêu hộp sữa?`, a * b - t, '', [['Số hộp sữa nhà máy làm được là:', `${a} × ${b} = ${a * b} (hộp)`], ['Số hộp sữa còn lại là:', `${a * b} − ${t} = ${a * b - t} (hộp)`]], '', { ds: 'hộp sữa', w: [a * b + t] }) : W(`Một cửa hàng nhập ${b} thùng, mỗi thùng ${f(a)} viên phấn, đã bán ${f(t)} viên. Hỏi còn lại bao nhiêu viên phấn?`, a * b - t, '', [['Số viên phấn nhập về là:', `${a} × ${b} = ${a * b} (viên)`], ['Số viên phấn còn lại là:', `${a * b} − ${t} = ${a * b - t} (viên)`]], '', { ds: 'viên phấn', w: [a * b + t] }); },
  ], [
    () => { const [a, b] = P(); return check(`${f(a)} × ${b}`, a * b, [a * b - 10, a * b + 100], `Đặt tính rồi nhân: ${f(a)} × ${b} = ${f(a * b)}.`); },
    () => { const [a, b] = P(); return NUM(`Tìm số bị chia: <b>? : ${b} = ${f(a)}</b>`, a * b, `Lấy thương nhân với số chia: ${f(a)} × ${b} = ${f(a * b)}.`); },
    () => { const [a, b] = P(), w = a * b + pick([-10, 0, 10]); return cmp(`${f(a)} × ${b}`, a * b, f(w), w); },
    () => best(() => { const [a, b] = P(); return [`${f(a)} × ${b}`, a * b]; })]]; };
  const chia4 = (Bb, Qq) => { const P = () => [ri(...Bb), ri(...Qq)]; return [[
    () => { const [b, q] = P(), c = pick([['quyển vở', 'lớp', 'Mỗi lớp'], ['ki-lô-gam gạo', 'bao', 'Mỗi bao'], ['cây giống', 'xã', 'Mỗi xã']]); return W(`Chia đều ${f(b * q)} ${c[0]} vào ${b} ${c[1]}. Hỏi ${low(c[2])} có bao nhiêu ${c[0]}?`.replace('vào', c[1] === 'bao' ? 'vào' : 'cho'), q, '', [[`${c[2]} có số ${c[0]} là:`, `${b * q} : ${b} = ${q} (${c[0].split(' ')[0]})`]], '', { ds: c[0] }); },
    () => { const [b, q] = P(), r = ri(1, b - 1), n = b * q + r; return W(`Có ${f(n)} quả trứng, xếp vào các khay, mỗi khay ${b} quả. Hỏi xếp được nhiều nhất bao nhiêu khay đầy và còn thừa mấy quả? (Điền số khay)`, q, '', [['Ta có:', `${n} : ${b} = ${q} (dư ${r})`]], `Được ${f(q)} khay đầy, thừa ${r} quả.`, { ds: `khay, thừa ${r} quả`, w: [q + 1] }); },
  ], [
    () => { const [b, q] = P(); return check(`${f(b * q)} : ${b}`, q, [q + 10, q + 1], `Thử lại: ${f(q)} × ${b} = ${f(b * q)}.`); },
    () => { const [b, q] = P(); return NUM(`Tìm thừa số chưa biết: <b>? × ${b} = ${f(b * q)}</b>`, q, `${f(b * q)} : ${b} = ${f(q)}.`); },
    () => { const [b, q] = P(), r = ri(1, b - 1); return NUM(`Trong phép chia ${f(b * q + r)} : ${b}, <b>số dư</b> là bao nhiêu?`, r, `${f(b * q + r)} = ${b} × ${f(q)} + ${r}.`, '', { min: 0 }); },
    () => best(() => { const [b, q] = P(); return [`${f(b * q)} : ${b}`, q]; })]]; };
  E(4, /^Nhân với số có một chữ số/, 'tc_nh1', nhan4([10200, 98000], [3, 9])); E(4, /^Chia cho số có một chữ số/, 'tc_chi1', chia4([3, 9], [1200, 9800]));
  E(4, /^Nhân với số có hai chữ số/, 'tc_nh2', nhan4([102, 480], [12, 48])); E(4, /^Chia cho số có hai chữ số/, 'tc_chi2', chia4([12, 48], [42, 320]));
  E(4, /^Nhân, chia với 10/, 'tc_nc10', [[
    () => { const k = pick([10, 100, 1000]), a = ri(12, 480); return W(`Mỗi hộp có ${a} chiếc ghim. Hỏi ${f(k)} hộp như thế có bao nhiêu chiếc ghim?`, a * k, '', [['Số chiếc ghim là:', `${a} × ${k} = ${a * k} (chiếc)`]], `Nhân với ${f(k)}: viết thêm ${String(k).length - 1} chữ số 0 vào bên phải.`, { ds: 'chiếc ghim', w: [a * k * 10, a * k / 10] }); },
    () => { const k = pick([10, 100, 1000]), a = ri(12, 480); return W(`Chia đều ${f(a * k)} kg thóc vào ${f(k)} bao. Hỏi mỗi bao có bao nhiêu ki-lô-gam thóc?`, a, 'kg', [['Mỗi bao có số ki-lô-gam thóc là:', `${a * k} : ${k} = ${a} (kg)`]], '', { w: [a * 10] }); },
    () => { const k = pick([10, 100, 1000]), a = ri(12, 480); return NUM(`Số nào điền vào dấu ?: <b>${a} × ? = ${f(a * k)}</b>`, k, `${f(a * k)} có thêm ${String(k).length - 1} chữ số 0 so với ${a}.`, '', { w: [10, 100, 1000, 10000].filter(x => x !== k), inp: 0 }); },
    () => { const a = ri(12, 90), k = pick([10, 100]); return cmp(`${a} × ${k}`, a * k, `${f(a * 1000)} : ${1000 / k}`, a * k); },
    () => { const a = ri(12, 90); return NUM(`Tính: <b>${a} × 100 : 10</b>`, a * 10, `${a} × 100 = ${f(a * 100)}; ${f(a * 100)} : 10 = ${a * 10}.`, '', { w: [a, a * 1000] }); }]]);
  E(4, /^Tìm số trung bình cộng/, 'tc_tbc', [[
    () => { const m = ri(20, 60), d = ri(1, 9), e = ri(1, 9), a = m - d, b = m + d + e, c = m - e; return W(`Ba lớp trồng được lần lượt ${a} cây, ${b} cây và ${c} cây. Hỏi trung bình mỗi lớp trồng được bao nhiêu cây?`, m, '', [['Cả ba lớp trồng được số cây là:', `${a} + ${b} + ${c} = ${3 * m} (cây)`], ['Trung bình mỗi lớp trồng được số cây là:', `${3 * m} : 3 = ${m} (cây)`]], '', { ds: 'cây' }); },
    () => { const m = ri(20, 80), d = ri(2, 15); return NUM(`Trung bình cộng của hai số là ${m}. Một số là ${m + d}. Số còn lại là bao nhiêu?`, m - d, `Tổng hai số: ${m} × 2 = ${2 * m}. Số còn lại: ${2 * m} − ${m + d} = ${m - d}.`, '', { w: [m] }); },
    () => { const m = ri(12, 60), n = ri(3, 6); return NUM(`Trung bình cộng của ${n} số là ${m}. Tổng của ${n} số đó là bao nhiêu?`, m * n, `Tổng = trung bình cộng × số các số: ${m} × ${n} = ${m * n}.`, '', { w: [m + n] }); },
    () => { const m = ri(30, 50), d = ri(2, 8) * 2; return W(`Giờ thứ nhất ô tô đi ${m + d} km, giờ thứ hai đi ${m} km, giờ thứ ba đi ${m - d} km. Hỏi trung bình mỗi giờ ô tô đi được bao nhiêu ki-lô-mét?`, m, 'km', [['Quãng đường ô tô đi trong ba giờ là:', `${m + d} + ${m} + ${m - d} = ${3 * m} (km)`], ['Trung bình mỗi giờ ô tô đi được là:', `${3 * m} : 3 = ${m} (km)`]]); },
    () => { const a = ri(11, 40); return NUM(`Trung bình cộng của ba số tự nhiên liên tiếp ${a}, ${a + 1}, ${a + 2} là bao nhiêu?`, a + 1, 'Trung bình cộng của ba số liên tiếp chính là số ở giữa.'); }]]);
  E(4, /^Bài toán liên quan đến rút về đơn vị/, 'tc_rut4', [[
    () => { const u = ri(3, 12), a = ri(3, 8), b = ri(2, 9) + (a === 5 ? 6 : 0); return a === b ? null : W(`May ${a} bộ quần áo hết ${u * a} m vải. Hỏi may ${b} bộ như thế hết bao nhiêu mét vải?`, u * b, 'm', [['May một bộ quần áo hết số mét vải là:', `${u * a} : ${a} = ${u} (m)`], [`May ${b} bộ quần áo hết số mét vải là:`, `${u} × ${b} = ${u * b} (m)`]]); },
    () => { const u = ri(4, 15), a = ri(3, 8), b = ri(2, 9); return a === b ? null : W(`${u * a} quyển vở xếp đều vào ${a} chồng. Hỏi ${u * b} quyển vở xếp được mấy chồng như thế?`, b, '', [['Mỗi chồng có số quyển vở là:', `${u * a} : ${a} = ${u} (quyển)`], [`${u * b} quyển vở xếp được số chồng là:`, `${u * b} : ${u} = ${b} (chồng)`]], 'Bước hai làm phép chia vì tìm số chồng.', { ds: 'chồng', w: [u] }); },
    () => { const p = ri(5, 15) * 1000, a = ri(3, 6), b = ri(7, 10); return W(`Mua ${a} hộp sữa hết ${f(p * a)} đồng. Hỏi mua ${b} hộp sữa như thế hết bao nhiêu tiền?`, p * b, 'đồng', [['Mua một hộp sữa hết số tiền là:', `${p * a} : ${a} = ${p} (đồng)`], [`Mua ${b} hộp sữa hết số tiền là:`, `${p} × ${b} = ${p * b} (đồng)`]]); },
    () => { const u = ri(6, 20), a = ri(3, 7), b = ri(8, 12); return W(`Vòi nước chảy ${a} phút được ${u * a} l. Hỏi vòi đó chảy ${b} phút được bao nhiêu lít nước?`, u * b, 'l', [['Mỗi phút vòi chảy được số lít nước là:', `${u * a} : ${a} = ${u} (l)`], [`${b} phút vòi chảy được số lít nước là:`, `${u} × ${b} = ${u * b} (l)`]]); }]]);
  E(4, /^Dãy số liệu thống kê|^Biểu đồ cột/, 'tc_bd4', [[
    () => { const v = sample([120, 125, 128, 130, 132, 135, 138, 140], 5), b = Math.random() < .5, m = b ? Math.max(...v) : Math.min(...v); return NUM(`Chiều cao của 5 bạn (cm): <b>${v.join('; ')}</b>. Bạn ${b ? 'cao' : 'thấp'} nhất cao bao nhiêu?`, m, `So sánh các số liệu: ${m} ${b ? 'lớn' : 'bé'} nhất.`, '', { u: 'cm', w: v.filter(x => x !== m).slice(0, 3), inp: 0 }); },
    () => { const v = sample([2, 3, 4, 5, 6, 7, 8, 9], 5), i = ri(1, 4); return NUM(`Số giờ đọc sách của 5 bạn được ghi thành dãy số liệu: <b>${v.join('; ')}</b>. Số thứ ${i + 1} trong dãy là số nào?`, v[i], `Đếm từ trái sang phải, số thứ ${i + 1} là ${v[i]}.`, '', { inp: 0, w: v.filter(x => x !== v[i]) }); },
    () => { const v = Array.from({ length: 5 }, () => ri(20, 60)), s = v.reduce((a, b) => a + b); return W(`Số khách vào thư viện trong 5 ngày: <b>${v.join('; ')}</b> (người). Hỏi trong 5 ngày có tất cả bao nhiêu người vào thư viện?`, s, '', [['Số người vào thư viện trong 5 ngày là:', `${v.join(' + ')} = ${s} (người)`]], '', { ds: 'người' }); },
    () => { const v = sample([20, 22, 25, 28, 30, 34, 36], 5), k = pick([24, 27, 29]), n = v.filter(x => x > k).length; return NUM(`Số học sinh của 5 lớp: <b>${v.join('; ')}</b>. Có mấy lớp có nhiều hơn ${k} học sinh?`, n, `Các số lớn hơn ${k}: ${v.filter(x => x > k).join(', ') || 'không có'}.`, '', { inp: 0, min: 0 }); },
    () => { const v = sample([20, 22, 25, 28, 30, 34, 36], 4), s = v.slice().sort((a, b) => a - b), j = A => A.join('; '); return Q(`Viết dãy số liệu ${j(v)} theo thứ tự từ bé đến lớn:`, j(s), [j(s.slice().reverse()), j([s[1], s[0], s[2], s[3]]), j([s[0], s[1], s[3], s[2]])], `Thứ tự đúng: ${j(s)}.`); }]].concat([B(`
Trong biểu đồ cột, cột cao nhất cho biết điều gì?|Số liệu lớn nhất|Số liệu bé nhất|Tổng các số liệu|Số cột # Cột càng cao thì số liệu càng lớn.
Hai cột cao bằng nhau cho biết điều gì?|Hai số liệu bằng nhau|Hai số liệu hơn kém nhau 1|Biểu đồ vẽ sai # Chiều cao của cột chỉ số lượng.
Muốn biết tên của đối tượng trong biểu đồ cột, em đọc ở đâu?|Dưới chân mỗi cột|Trên đỉnh trục đứng|Ngoài biểu đồ|Trong cột cao nhất # Hàng ngang phía dưới ghi tên các đối tượng.`)]));
  E(4, /^Số lần xuất hiện/, 'tc_lan4', [[
    () => { const n = ri(10, 30), s = ri(3, n - 3); return NUM(`Tung đồng xu ${n} lần, mặt sấp xuất hiện ${s} lần. Mặt ngửa xuất hiện mấy lần?`, n - s, `${n} − ${s} = ${n - s} (lần).`, '', { w: [s] }); },
    () => { const v = Array.from({ length: 10 }, () => ri(1, 6)), k = pick(v), n = v.filter(x => x === k).length; return NUM(`Gieo xúc xắc 10 lần, kết quả: <b>${v.join(', ')}</b>. Mặt ${k} chấm xuất hiện mấy lần?`, n, `Đếm số ${k} trong dãy: ${n} lần.`, '', { inp: 0, min: 0 }); },
    () => { const v = sample([3, 4, 5, 6, 7, 8, 9], 3), C = ['đỏ', 'xanh', 'vàng'], m = Math.max(...v); return Q(`Lấy bóng trong hộp nhiều lần (lấy xong bỏ lại): bóng đỏ ${v[0]} lần, bóng xanh ${v[1]} lần, bóng vàng ${v[2]} lần. Màu nào xuất hiện nhiều nhất?`, `Màu ${C[v.indexOf(m)]}`, C.map(c => `Màu ${c}`), `${m} lần là nhiều nhất.`); },
    () => { const v = [ri(3, 9), ri(3, 9), ri(3, 9)], s = v[0] + v[1] + v[2]; return W(`Quay vòng quay: ô kẹo xuất hiện ${v[0]} lần, ô bút ${v[1]} lần, ô sách ${v[2]} lần. Hỏi đã quay tất cả bao nhiêu lần?`, s, '', [['Số lần đã quay là:', `${v.join(' + ')} = ${s} (lần)`]], '', { ds: 'lần' }); }]]);
  /* phân số */
  const F = fr, ps = (d0 = 2, d1 = 9) => { const d = ri(Math.max(3, d0), d1); return [ri(1, d - 1), d]; }, Fr = (n, d) => { const [a, b] = reduce(n, d); return F(a, b); };
  const thanh = (n, d) => svgWrap(d * 30 + 20, 50, Array.from({ length: d }, (_, i) => `<rect x="${10 + i * 30}" y="8" width="30" height="34" fill="${i < n ? '#81c784' : '#fff'}" stroke="${G}" stroke-width="2.5"/>`).join(''));
  E(4, /^Khái niệm phân số/, 'tc_ps1', [[
    () => { const [n, d] = ps(3, 8); return Q('Phân số chỉ phần <b>chưa tô màu</b> là:', F(d - n, d), [F(n, d), F(d, d - n), F(d - n, n)].filter(x => x !== F(d - n, d)), `Có ${d} phần bằng nhau, ${d - n} phần chưa tô.`, thanh(n, d)); },
    () => { const [n, d] = ps(3, 9); return Q(`Phân số ${F(n, d)} có <b>mẫu số</b> là số nào?`, d, [n, n + d, Math.abs(d - n)], 'Mẫu số viết dưới gạch ngang, chỉ số phần bằng nhau được chia ra.'); },
    () => { const [n, d] = ps(3, 9), so = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín']; return Q(`“${up(so[n])} phần ${so[d] === 'bốn' ? 'tư' : so[d]}” viết là:`, F(n, d), [F(d, n), F(n, d + 1), F(n + 1, d)], `Tử số ${n}, mẫu số ${d}.`); },
    () => { const d = ri(4, 9), n = ri(1, d - 2); return W(`Một cái bánh chia thành ${d} phần bằng nhau, ${nm()} ăn ${n} phần. Hỏi còn lại mấy phần?`, d - n, '', [['Số phần bánh còn lại là:', `${d} − ${n} = ${d - n} (phần)`]], `Còn lại ${d - n} trong ${d} phần của cái bánh.`, { ds: 'phần', inp: 0 }); },
    () => { const g = ri(2, 9), b = ri(2, 9); return Q(`Tổ em có ${g} bạn gái và ${b} bạn trai. Số bạn gái bằng mấy phần số bạn của cả tổ?`, F(g, g + b), [F(g, b), F(b, g + b), F(g + b, g)], `Cả tổ có ${g} + ${b} = ${g + b} bạn, trong đó ${g} bạn gái.`); }]]);
  E(4, /^Phân số và phép chia/, 'tc_ps2', [[
    () => { const a = ri(1, 7), b = ri(a + 1, 9); return Q(`Chia đều ${a} cái bánh cho ${b} người. Mỗi người được mấy phần của cái bánh?`, F(a, b), [F(b, a), F(1, a + b), F(a, a + b)], `${a} : ${b} = ${F(a, b)}.`); },
    () => { const a = ri(2, 20); return Q(`Viết số tự nhiên ${a} dưới dạng phân số có mẫu số là 1:`, `<span class="fr"><b>${a}</b><b>1</b></span>`, [F(1, a), F(a, a), F(a, 10)], 'Mọi số tự nhiên đều viết được thành phân số có mẫu số là 1.'); },
    () => { const b = ri(3, 9), c = pick([[ri(1, b - 1), 'bé hơn 1'], [b, 'bằng 1'], [b + ri(1, 5), 'lớn hơn 1']]); return Q(`Phân số ${F(c[0], b)} so với 1 thì thế nào?`, up(c[1]), ['Bé hơn 1', 'Bằng 1', 'Lớn hơn 1'], 'Tử số bé hơn mẫu số thì phân số bé hơn 1; bằng mẫu số thì bằng 1; lớn hơn mẫu số thì lớn hơn 1.'); },
    () => { const b = ri(2, 9), q = ri(2, 9); return NUM(`${F(b * q, b)} = ?`, q, `${b * q} : ${b} = ${q}.`); },
    () => { const L = shuf([[ri(1, 3), 5], [7, 7], [9, 4], [3, 8]]), k = pick(['lớn hơn 1', 'bằng 1']), g = x => k === 'bằng 1' ? x[0] === x[1] : x[0] > x[1]; return Q(`Phân số nào <b>${k}</b>?`, F(...L.find(g)), L.filter(x => !g(x)).map(x => F(...x)), 'So sánh tử số với mẫu số.'); }]]);
  E(4, /^Tính chất cơ bản của phân số/, 'tc_ps3', [[
    () => { const [n, d] = ps(3, 7), k = ri(2, 6); return NUM(`Tìm số thích hợp: ${F(n, d)} = <span class="fr"><b>?</b><b>${d * k}</b></span>`, n * k, `${d} × ${k} = ${d * k} nên tử số cũng nhân với ${k}: ${n} × ${k} = ${n * k}.`); },
    () => { const [n, d] = ps(3, 7), k = ri(2, 6); return NUM(`Tìm số thích hợp: ${F(n * k, d * k)} = <span class="fr"><b>${n}</b><b>?</b></span>`, d, `${n * k} : ${k} = ${n} nên mẫu số cũng chia cho ${k}: ${d * k} : ${k} = ${d}.`); },
    () => { const [n, d] = ps(3, 7), k = ri(2, 5); return Q(`Nhân cả tử số và mẫu số của ${F(n, d)} với ${k} được phân số nào?`, F(n * k, d * k), [F(n * k, d), F(n, d * k), F(n + k, d + k)].filter(x => x !== F(n * k, d * k)), `${n} × ${k} = ${n * k}; ${d} × ${k} = ${d * k}.`); },
    () => { const [n, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4]]), k = ri(2, 4), [x, y] = two(); return Q(`${x} ăn ${F(n, d)} cái bánh, ${y} ăn ${F(n * k, d * k)} cái bánh như thế. Ai ăn nhiều hơn?`, 'Hai bạn ăn bằng nhau', [x, y], `${F(n * k, d * k)} = ${F(n, d)} (cùng chia tử số và mẫu số cho ${k}).`); }]]);
  E(4, /^Rút gọn phân số/, 'tc_ps4', [[
    () => { const L = shuf([[2, 3], [3, 5], [4, 9], [5, 7], [7, 8]]), W3 = shuf([[4, 6], [6, 9], [5, 10], [8, 12], [9, 15]]).slice(0, 3); return Q('Phân số nào là <b>phân số tối giản</b>?', F(...L[0]), W3.map(x => F(...x)), `${F(...L[0])}: tử số và mẫu số không cùng chia hết cho số nào lớn hơn 1.`); },
    () => { const [n, d] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 7]]), k = ri(2, 6); return NUM(`Rút gọn ${F(n * k, d * k)} bằng cách chia cả tử số và mẫu số cho cùng một số để được phân số tối giản. Số đó là số nào?`, k, `${n * k} và ${d * k} cùng chia hết cho ${k}: được ${F(n, d)}.`, '', { inp: 0, min: 2 }); },
    () => { const [n, d] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [1, 4]]), k = ri(3, 8); return Q(`Lớp có ${d * k} học sinh, trong đó ${n * k} bạn thích bơi. Phân số tối giản chỉ số bạn thích bơi so với cả lớp là:`, F(n, d), [F(n, d + 1), F(d - n, d), F(n + 1, d + 2)].filter(x => x !== F(n, d)), `${F(n * k, d * k)} rút gọn được ${F(n, d)}.`); },
    () => { const [n, d] = pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = ri(2, 6), b = nm(); return Q(`${b} rút gọn: ${F(n * k, d * k)} = ${F(n * k, d)}. ${b} sai ở đâu?`, 'Quên chia tử số', ['Quên chia mẫu số', 'Chia sai mẫu số', 'Bạn làm đúng'], `Phải chia cả tử số và mẫu số cho ${k}: ${F(n, d)}.`); }]]);
  E(4, /^Quy đồng/, 'tc_ps5', [[
    () => { const d = ri(2, 5), k = ri(2, 4), n = ri(1, d - 1) || 1, D = d * k; return Q(`Quy đồng ${F(n, d)} với mẫu số ${D} được phân số nào?`, F(n * k, D), [F(n, D), F(n + k, D), F(n * k + 1, D)].filter(x => x !== F(n * k, D)), `${D} : ${d} = ${k}, nhân cả tử số và mẫu số với ${k}.`); },
    () => { const d = ri(2, 6), k = ri(2, 4); return NUM(`Hai phân số ${F(1, d)} và ${F(1, d * k)} có mẫu số chung bé nhất là bao nhiêu?`, d * k, `${d * k} chia hết cho ${d} nên chọn ${d * k} làm mẫu số chung.`, '', { w: [d * d * k] }); },
    () => { const [x, y] = two(), d = pick([3, 4, 5]), k = 2; return Q(`${x} tô ${F(1, d)} tờ giấy, ${y} tô ${F(3, d * k)} tờ giấy như thế. Ai tô nhiều hơn?`, y, [x, 'Bằng nhau'], `${F(1, d)} = ${F(2, d * k)}, mà ${F(2, d * k)} < ${F(3, d * k)}.`); }]]);
  E(4, /^So sánh phân số/, 'tc_ps6', [[
    () => { const d = ri(5, 9), L = sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 4), b = Math.random() < .5, v = b ? Math.max(...L) : Math.min(...L); return Q(`Phân số nào ${b ? 'lớn' : 'bé'} nhất?`, F(v, d), L.map(n => F(n, d)), 'Cùng mẫu số: phân số nào có tử số lớn hơn thì lớn hơn.'); },
    () => { const n = ri(1, 4), L = sample([5, 6, 7, 8, 9, 10, 11], 4), v = Math.min(...L); return Q('Phân số nào lớn nhất?', F(n, v), L.map(d => F(n, d)), 'Cùng tử số: phân số nào có mẫu số bé hơn thì lớn hơn.'); },
    () => { const [x, y] = two(), d = pick([2, 3, 4]), k = pick([2, 3]), a = ri(1, d - 1), c = a * k + pick([-1, 1]); if (c < 1) return null; const w = c > a * k ? y : x; return Q(`${x} đi được ${F(a, d)} quãng đường, ${y} đi được ${F(c, d * k)} quãng đường đó. Ai đi được nhiều hơn?`, w, [w === x ? y : x, 'Bằng nhau'], `${F(a, d)} = ${F(a * k, d * k)}, so sánh với ${F(c, d * k)}.`); },
    () => { const L = [[1, 2], [2, 3], [3, 4]], s = L.map(x => F(...x)), j = A => A.join(' ; '); return Q('Xếp các phân số theo thứ tự từ bé đến lớn: ' + j(shuf(s)), j(s), [j(s.slice().reverse()), j([s[1], s[0], s[2]]), j([s[0], s[2], s[1]])], `Quy đồng mẫu số 12: ${F(6, 12)}, ${F(8, 12)}, ${F(9, 12)}.`); },
    () => { const a = ri(2, 6), b = a + ri(1, 4), c = ri(2, 6), d = c + ri(1, 4); return Q(`So sánh: ${F(b, a)} … ${F(c, d)}`, '>', ['<', '='], `${F(b, a)} > 1, còn ${F(c, d)} < 1.`); }]]);
  const VP = [['quãng đường', 'Ngày thứ nhất sửa được', 'ngày thứ hai sửa được'], ['bể nước', 'Giờ thứ nhất vòi chảy được', 'giờ thứ hai chảy được'], ['cánh đồng', 'Buổi sáng cày được', 'buổi chiều cày được']];
  const psR = (g4) => { const d = pick(g4 ? [4, 5, 6, 8, 9, 10] : [6, 8, 9, 10, 12]); const a = ri(1, d - 2), b = ri(1, d - a - 1) || 1; return [a, b, d]; };
  const cps = () => [[
    () => { const [a, b, d] = psR(1); return Q(`Tính: ${F(a, d)} + ${F(b, d)} = ?`, Fr(a + b, d), [F(a + b, 2 * d), Fr(a + b + 1, d), F(a * b, d)].filter(x => x !== F(a + b, d)), `Cộng hai tử số, giữ nguyên mẫu số: ${F(a + b, d)}${gcd(a + b, d) > 1 ? ' = ' + Fr(a + b, d) : ''}.`); },
    () => { const [a, b, d] = psR(1), v = pick(VP); return Q(`${v[1]} ${F(a, d)} ${v[0]}, ${v[2]} ${F(b, d)} ${v[0]}. Hỏi cả hai lần được mấy phần ${v[0]}?`, Fr(a + b, d), [F(a + b, 2 * d), Fr(Math.abs(a - b) || a + b + 1, d), Fr(a + b + 1, d)], `${F(a, d)} + ${F(b, d)} = ${F(a + b, d)}${gcd(a + b, d) > 1 ? ' = ' + Fr(a + b, d) : ''} (${v[0]}).`); },
    () => { const d = pick([2, 3, 4, 5]), k = pick([2, 3]), a = 1, c = ri(1, d * k - k - 1) || 1; return Q(`Tính: ${F(a, d)} + ${F(c, d * k)} = ?`, Fr(a * k + c, d * k), [F(a + c, d + d * k), F(a + c, d * k), Fr(a * k + c + 1, d * k)], `Quy đồng: ${F(a, d)} = ${F(a * k, d * k)}; ${F(a * k, d * k)} + ${F(c, d * k)} = ${F(a * k + c, d * k)}.`); },
    () => { const [a, b, d] = psR(1), n = nm(); return Q(`${n} tính: ${F(a, d)} + ${F(b, d)} = ${F(a + b, 2 * d)}. ${n} sai ở đâu?`, 'Đã cộng cả hai mẫu số', ['Đã cộng sai tử số', 'Quên quy đồng mẫu số', 'Bạn làm đúng'], `Cùng mẫu số: cộng tử số, giữ nguyên mẫu số: ${F(a + b, d)}.`); },
    () => { const [a, b, d] = psR(1); return NUM(`Tìm số thích hợp: ${F(a, d)} + <span class="fr"><b>?</b><b>${d}</b></span> = ${F(a + b, d)}`, b, `${a + b} − ${a} = ${b}.`, '', { inp: 0, min: 0 }); }]];
  const tps = () => [[
    () => { const [a, b, d] = psR(1); return Q(`Tính: ${F(a + b, d)} − ${F(a, d)} = ?`, Fr(b, d), [Fr(2 * a + b, d), Fr(b + 1, d), F(b, 2 * d)], `Trừ hai tử số, giữ nguyên mẫu số: ${F(b, d)}${gcd(b, d) > 1 ? ' = ' + Fr(b, d) : ''}.`); },
    () => { const [a, b, d] = psR(1), n = nm(); return Q(`${n} có ${F(a + b, d)} m dây, đã dùng ${F(a, d)} m. Hỏi còn lại bao nhiêu mét dây?`, `${Fr(b, d)} m`, [`${Fr(a + b + a, d)} m`, `${Fr(b + 1, d)} m`, `${F(a, 2 * d)} m`], `${F(a + b, d)} − ${F(a, d)} = ${F(b, d)}${gcd(b, d) > 1 ? ' = ' + Fr(b, d) : ''} (m).`); },
    () => { const [n, d] = ps(3, 10); return Q(`Tính: 1 − ${F(n, d)} = ?`, F(d - n, d), [F(n, d), F(1 + n, d), F(d + n, d)].filter(x => x !== F(d - n, d)), `1 = ${`<span class="fr"><b>${d}</b><b>${d}</b></span>`}; ${d} − ${n} = ${d - n}.`); },
    () => { const [n, d] = ps(4, 10), v = pick(['vườn trồng hoa, phần còn lại trồng rau. Phần trồng rau', 'số vở đã phát, phần còn lại để trong tủ. Phần để trong tủ']); return Q(`${F(n, d)} ${v} chiếm mấy phần?`, F(d - n, d), [F(n, d), F(n + 1, d), F(d + n, d)].filter(x => x !== F(d - n, d)), `Coi tất cả là 1: 1 − ${F(n, d)} = ${F(d - n, d)}.`); },
    () => { const d = pick([2, 3, 4, 5]), k = pick([2, 3]), c = ri(1, k - 1) || 1; return Q(`Tính: ${F(1, d)} − ${F(c, d * k)} = ?`, Fr(k - c, d * k), [Fr(k + c, d * k), F(1, d * k + d), Fr(k - c + 1, d * k)], `${F(1, d)} = ${F(k, d * k)}; ${F(k, d * k)} − ${F(c, d * k)} = ${F(k - c, d * k)}.`); },
    () => { const [a, b, d] = psR(1); return NUM(`Tìm số thích hợp: ${F(a + b, d)} − <span class="fr"><b>?</b><b>${d}</b></span> = ${F(b, d)}`, a, `${a + b} − ${b} = ${a}.`, '', { inp: 0, min: 0 }); }]];
  const nps = () => [[
    () => { let [a, b] = ps(3, 7), [c, d] = ps(3, 7); if (a * d === b * c) return null; if (a * d < b * c) [a, b, c, d] = [c, d, a, b]; return Q(`Hình chữ nhật có chiều dài ${F(a, b)} m, chiều rộng ${F(c, d)} m. Diện tích hình chữ nhật là:`, `${Fr(a * c, b * d)} m²`, [`${Fr(a * d + b * c, b * d)} m²`, `${Fr(a * c, b + d)} m²`, `${Fr(a * c + 1, b * d)} m²`], `${F(a, b)} × ${F(c, d)} = ${F(a * c, b * d)}${gcd(a * c, b * d) > 1 ? ' = ' + Fr(a * c, b * d) : ''} (m²).`); },
    () => { const [a, b] = ps(3, 9), n = ri(2, 6); return Q(`Mỗi chai chứa ${F(a, b)} l nước mắm. Hỏi ${n} chai như thế chứa bao nhiêu lít?`, `${Fr(a * n, b)} l`, [`${Fr(a, b * n)} l`, `${Fr(a + n, b)} l`, `${Fr(a * n + 1, b)} l`], `${F(a, b)} × ${n} = ${F(a * n, b)}.`); },
    () => { const [a, b] = ps(3, 7), [c, d] = ps(3, 7), n = nm(); return Q(`Muốn nhân ${F(a, b)} với ${F(c, d)}, em làm thế nào?`, 'Nhân tử số với tử số, mẫu số với mẫu số', ['Quy đồng rồi nhân tử số, giữ mẫu số', 'Nhân chéo tử số với mẫu số', 'Cộng tử số, cộng mẫu số'], `${F(a, b)} × ${F(c, d)} = ${F(a * c, b * d)}.`); }]];
  const chps = () => [[
    () => { const [a, b] = ps(3, 9); return Q(`Phân số đảo ngược của ${F(a, b)} là:`, F(b, a), [F(a, b), F(1, b), F(a + b, a)].filter(x => x !== F(b, a)), 'Đổi chỗ tử số và mẫu số.'); },
    () => { const [a, b] = ps(3, 7), n = ri(2, 6); return Q(`Chia đều ${F(a, b)} kg kẹo cho ${n} bạn. Mỗi bạn được bao nhiêu ki-lô-gam kẹo?`, `${Fr(a, b * n)} kg`, [`${Fr(a * n, b)} kg`, `${Fr(a + 1, b * n)} kg`, `${Fr(a, b + n)} kg`], `${F(a, b)} : ${n} = ${F(a, b * n)}.`); },
    () => { let [a, b] = ps(3, 7), [c, d] = ps(3, 7); if (a * d === b * c) return null; if (a * d < b * c) [a, b, c, d] = [c, d, a, b]; return Q(`Hình chữ nhật có diện tích ${F(a * c, b * d)} m², chiều rộng ${F(c, d)} m. Chiều dài là:`, `${Fr(a, b)} m`, [`${Fr(b, a)} m`, `${Fr(a * c * c, b * d * d)} m`, `${Fr(a + 1, b)} m`], `${F(a * c, b * d)} : ${F(c, d)} = ${F(a * c, b * d)} × ${F(d, c)} = ${Fr(a, b)} (m).`); },
    () => { const [a, b] = ps(3, 7), [c, d] = ps(3, 7); return a * d === b * c ? null : Q(`Phép tính nào bằng ${F(a, b)} : ${F(c, d)}?`, `${F(a, b)} × ${F(d, c)}`, [`${F(a, b)} × ${F(c, d)}`, `${F(b, a)} × ${F(c, d)}`, `${F(b, a)} × ${F(d, c)}`].filter(x => x !== `${F(a, b)} × ${F(d, c)}`), 'Lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược.'); }]];
  const psc = () => [[
    () => { const [n, d] = ps(3, 8), k = ri(3, 9); return gcd(n, d) > 1 ? null : W(`Lớp 4A có ${d * k} học sinh, trong đó ${F(n, d)} số học sinh là nữ. Hỏi lớp 4A có bao nhiêu học sinh nữ?`, n * k, '', [['Số học sinh nữ của lớp 4A là:', `${d * k} × ${F(n, d)} = ${n * k} (học sinh)`]], '', { ds: 'học sinh', w: [(d - n) * k] }); },
    () => { const [n, d] = ps(3, 8), k = ri(5, 20); return gcd(n, d) > 1 ? null : W(`Một cửa hàng có ${d * k} kg gạo, đã bán ${F(n, d)} số gạo đó. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?`, (d - n) * k, 'kg', [['Số ki-lô-gam gạo đã bán là:', `${d * k} × ${F(n, d)} = ${n * k} (kg)`], ['Số ki-lô-gam gạo còn lại là:', `${d * k} − ${n * k} = ${(d - n) * k} (kg)`]], '', { w: [n * k] }); },
    () => { const w = pick([2, 3, 4]), k = ri(4, 12); return W(`Mảnh vườn hình chữ nhật có chiều dài ${(w + 1) * k} m, chiều rộng bằng ${F(w, w + 1)} chiều dài. Tính chiều rộng mảnh vườn.`, w * k, 'm', [['Chiều rộng mảnh vườn là:', `${(w + 1) * k} × ${F(w, w + 1)} = ${w * k} (m)`]]); },
    () => { const [n, d] = pick([[1, 4], [3, 4], [1, 5], [2, 5], [2, 3], [1, 6]]); return NUM(`${F(n, d)} giờ = ? phút`, 60 * n / d, `60 × ${F(n, d)} = ${60 * n / d} (phút).`, '', { u: 'phút' }); }]];
  E(4, /^Phép cộng phân số/, 'tc_cps', cps(), { only: 1 }); E(4, /^Phép trừ phân số/, 'tc_tps', tps(), { only: 1 }); E(4, /^Phép nhân phân số/, 'tc_nps', nps()); E(4, /^Phép chia phân số/, 'tc_chps', chps()); E(4, /^Tìm phân số của một số/, 'tc_psc', psc());
  E(4, /^Ôn tập phép tính với phân số|^Ôn tập phân số/, 'tc_onps', [...cps(), ...tps(), ...nps(), ...chps(), ...psc()], { only: 1 });
  E(4, /^Ôn tập phép tính với số tự nhiên/, 'tc_onstn', [...nhan4([102, 480], [12, 48]), ...chia4([12, 48], [42, 320]), tcc[0], tpp[0]]);
  TC.ps = { F, Fr, ps, thanh, cps, tps, nps, chps, psc }; TC.lich = lich;
})();

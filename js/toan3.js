/* PandaSchool – Toán lớp 3: thêm kiểu câu cho các bài + − × : và biểu thức (23/12, nhóm 4).
   Mỗi bài có: tính, tính nhẩm, tìm số chưa biết, kiểm tra bài làm, so sánh, toán có lời văn (lời giải BG).
   Giữ đúng phạm vi số của bài và thứ tự kiến thức: bài toán hai bước tính chỉ xuất hiện từ Chủ đề 4 trở đi.
   TT = hàm dùng chung với toan5.js. Tên dạng bắt đầu bằng t3_. */
'use strict';
const TT = (() => {
  const f = fmt, r6 = x => +x.toFixed(6), K = L => pick(L)();
  /** câu lời văn đáp số là số, lời giải theo mẫu vở */
  const W = (q, ans, u, steps, note = '', o = {}) => NUM(q, ans, BG(steps, `${f(ans)} ${o.ds || u}`, note), o.art || '', Object.assign({ u, min: ans > 1 ? 1 : .001 }, o));
  /** kiểm tra bài làm của bạn: s = phép tính, r = kết quả đúng, bad = kết quả sai hay gặp, ex = giải thích */
  function check(s, r, bad, ex, F = f) {
    const good = Math.random() < .35, n = pick(NAMES), w = bad.map(r6).filter(x => x > 0 && x !== r), say = v => `Sai, kết quả đúng là ${F(v)}`;
    if (!w.length) return null;
    const sh = pick(w), extra = nearN(r, .001);
    return Q(`Bạn ${n} tính: <b>${s} = ${F(good ? r : sh)}</b>. Em hãy kiểm tra giúp bạn.`, good ? 'Bạn tính đúng' : say(r),
      good ? [say(w[0]), say(extra[0]), say(extra[1])] : ['Bạn tính đúng', ...w.concat(extra).filter(x => x !== sh && x !== r).slice(0, 2).map(say)], ex);
  }
  /** phép tính nào có kết quả lớn nhất / bé nhất: mk() → [chữ, giá trị] */
  function best(mk) {
    const L = []; let g = 0; while (L.length < 4 && g++ < 200) { const x = mk(); if (!L.some(y => Math.abs(y[1] - x[1]) < 1e-9)) L.push(x); }
    const big = Math.random() < .5, v = L.map(x => x[1]), m = big ? Math.max(...v) : Math.min(...v), t = L.find(x => x[1] === m);
    return Q(`Phép tính nào có kết quả ${big ? 'lớn' : 'bé'} nhất?`, t[0], L.map(x => x[0]), L.map(x => `${x[0]} = ${f(x[1])}`).join('; ') + `. ${big ? 'Lớn' : 'Bé'} nhất là ${f(m)}.`);
  }
  /** điền dấu: vế trái s có giá trị v, vế phải t có giá trị w */
  const cmp = (s, v, t, w) => Q(`Điền dấu thích hợp: <b>${s} … ${t}</b>`, v > w ? '>' : v < w ? '<' : '=', ['>', '<', '='], `${s} = ${f(v)}${t === f(w) ? '' : `; ${t} = ${f(w)}`}. Vì ${f(v)} ${v > w ? '>' : v < w ? '<' : '='} ${f(w)} nên điền dấu ${v > w ? '>' : v < w ? '<' : '='}.`);
  /** điền chữ số còn thiếu vào số n trong phép tính mk(n đã che) */
  function digit(n, mk, ex) {
    const s = f(n), pos = [...s].map((c, i) => /\d/.test(c) ? i : -1).filter(i => i > 0), i = pick(pos), d = +s[i], h = s.slice(0, i) + '□' + s.slice(i + 1);
    return Q(`Tìm chữ số thích hợp điền vào ô trống: <b>${mk(h)}</b>`, d, sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d), 3), ex);
  }
  return { f, r6, K, W, check, best, cmp, digit };
})();

(() => {
  const { f, K, W, check, best, cmp, digit } = TT, nm = () => pick(NAMES);
  const seg = (a, b, la, lb) => { const w = 200, m = Math.max(a, b), x = Math.max(24, Math.round(w * a / m)), y = Math.max(24, Math.round(w * b / m)); const L = (len, yy, t) => `<line x1="20" y1="${yy}" x2="${20 + len}" y2="${yy}" stroke="#2e7d32" stroke-width="4"/><line x1="20" y1="${yy - 7}" x2="20" y2="${yy + 7}" stroke="#2e7d32" stroke-width="3"/><line x1="${20 + len}" y1="${yy - 7}" x2="${20 + len}" y2="${yy + 7}" stroke="#2e7d32" stroke-width="3"/>` + T(20 + len / 2, yy - 10, t, 14); return svgWrap(245, 110, L(x, 36, la) + L(y, 90, lb)); };

  /* ================= CỘNG, TRỪ ================= */
  const RG = { 1000: [105, 480], 10000: [1050, 4900], 100000: [10500, 48000] };
  // [nơi thứ nhất, nơi thứ hai, động từ, đơn vị, tên vật]
  const CT = {
    1000: [['Cửa hàng thứ nhất', 'cửa hàng thứ hai', 'bán được', 'kg', 'gạo'], ['Trường Kim Đồng', 'trường Lê Lợi', 'có', 'học sinh', ''], ['Đội Một', 'đội Hai', 'trồng được', 'cây', ''], ['Buổi sáng', 'buổi chiều', 'trại gà thu được', 'quả trứng', '']],
    10000: [['Kho thứ nhất', 'kho thứ hai', 'có', 'kg', 'thóc'], ['Thư viện thứ nhất', 'thư viện thứ hai', 'có', 'quyển sách', ''], ['Xưởng Một', 'xưởng Hai', 'may được', 'chiếc áo', ''], ['Xã Tân Lập', 'xã Tân Tiến', 'trồng được', 'cây', '']],
    100000: [['Nhà máy thứ nhất', 'nhà máy thứ hai', 'làm được', 'hộp sữa', ''], ['Tháng Sáu', 'tháng Bảy', 'bảo tàng đón', 'lượt khách', ''], ['Kho thứ nhất', 'kho thứ hai', 'chứa', 'kg', 'cà phê'], ['Tỉnh thứ nhất', 'tỉnh thứ hai', 'trồng được', 'cây', '']],
  };
  const low = s => s[0].toLowerCase() + s.slice(1), up1 = s => s[0].toUpperCase() + s.slice(1);
  const ob = c => c[3] + (c[4] ? ' ' + c[4] : ''), cau = c => c[3] === 'kg' ? 'ki-lô-gam ' + c[4] : ob(c);
  const nh = r => { const u = r / 10, a = ri(1, 8), b = ri(1, 9 - a); return [a * u, b * u]; }; // số tròn trăm / nghìn / chục nghìn
  const cong = r => {
    const [lo, hi] = RG[r], a = ri(lo, hi), b = ri(lo, hi), s = a + b, c = pick(CT[r]), o = ob(c), q = cau(c), E = `Đặt tính thẳng cột rồi cộng từ phải sang trái: ${f(a)} + ${f(b)} = ${f(s)}.`;
    return [
      () => W(`${c[0]} ${c[2]} ${f(a)} ${o}, ${c[1]} ${c[2]} ${f(b)} ${o}. Hỏi cả hai ${/kho/i.test(c[0]) ? 'kho' : /áng Sáu/.test(c[0]) ? 'tháng' : /uổi/.test(c[0]) ? 'buổi' : 'nơi'} ${c[2]} tất cả bao nhiêu ${q}?`, s, c[3], [[`Số ${q} có tất cả là:`, `${f(a)} + ${f(b)} = ${f(s)} (${c[3]})`]], '', { ds: o, w: [Math.abs(a - b)] }),
      () => { const d = ri(Math.floor(lo / 3), lo); return W(`${c[0]} ${c[2]} ${f(a)} ${o}, ${c[1]} ${c[2]} nhiều hơn ${low(c[0])} ${f(d)} ${o}. Hỏi ${c[1]} ${c[2]} bao nhiêu ${q}?`, a + d, c[3], [[`${up1(c[1])} ${c[2]} số ${q} là:`, `${f(a)} + ${f(d)} = ${f(a + d)} (${c[3]})`]], 'Bài toán về nhiều hơn: làm phép cộng.', { ds: o, w: [a - d] }); },
      () => { const [x, y] = nh(r); return NUM(`Tính nhẩm: ${f(x)} + ${f(y)} = ?`, x + y, `${x * 10 / r} ${r === 1000 ? 'trăm' : r === 10000 ? 'nghìn' : 'chục nghìn'} + ${y * 10 / r} ${r === 1000 ? 'trăm' : r === 10000 ? 'nghìn' : 'chục nghìn'} = ${(x + y) * 10 / r} ${r === 1000 ? 'trăm' : r === 10000 ? 'nghìn' : 'chục nghìn'}. Vậy ${f(x)} + ${f(y)} = ${f(x + y)}.`, '', { min: 1, w: [x + y + r / 10, x + y - r / 10].filter(v => v > 0) }); },
      () => NUM(`Số nào trừ đi ${f(a)} thì được ${f(b)}?`, s, `Muốn tìm số bị trừ, lấy hiệu cộng với số trừ: ${f(b)} + ${f(a)} = ${f(s)}.`, '', { min: 1, w: [Math.abs(a - b)] }),
      () => check(`${f(a)} + ${f(b)}`, s, [hasCarry(a, b) ? (a % 10 + b % 10 >= 10 ? s - 10 : s - 100) : s + 10, s + 100].filter(x => x < r), E),
      () => { const w = s + pick([-10, 0, 0, 10, 100, -100].filter(x => s + x <= r)); return cmp(`${f(a)} + ${f(b)}`, s, f(w), w); },
      () => best(() => { const x = ri(lo, hi), y = ri(lo, hi); return [`${f(x)} + ${f(y)}`, x + y]; }),
      () => digit(a, h => `${h} + ${f(b)} = ${f(s)}`, `Lấy tổng trừ số hạng kia: ${f(s)} − ${f(b)} = ${f(a)}, rồi nhìn chữ số bị che.`),
    ];
  };
  const tru = r => {
    const [lo, hi] = RG[r], b = ri(lo, hi), d = ri(lo, hi), a = b + d, c = pick(CT[r]), o = ob(c), q = cau(c);
    return [
      () => { const k = pick({ 1000: [['Một cửa hàng', 'kg', 'gạo', 'bán'], ['Một trại gà', 'quả trứng', '', 'bán']], 10000: [['Một kho', 'kg', 'thóc', 'xuất đi'], ['Một trại ươm', 'cây giống', '', 'bán']], 100000: [['Một nhà máy', 'hộp sữa', '', 'bán'], ['Một kho', 'kg', 'cà phê', 'xuất đi']] }[r]), z = k[1] + (k[2] ? ' ' + k[2] : ''), zq = k[1] === 'kg' ? 'ki-lô-gam ' + k[2] : z; return W(`${k[0]} có ${f(a)} ${z}, đã ${k[3]} ${f(b)} ${z}. Hỏi còn lại bao nhiêu ${zq}?`, d, k[1], [[`Còn lại số ${zq} là:`, `${f(a)} − ${f(b)} = ${f(d)} (${k[1]})`]], '', { ds: z, w: [a + b < r ? a + b : d + 100] }); },
      () => { const e = ri(Math.floor(lo / 3), lo - 1); return W(`${c[0]} ${c[2]} ${f(a)} ${o}, ${c[1]} ${c[2]} ít hơn ${low(c[0])} ${f(e)} ${o}. Hỏi ${c[1]} ${c[2]} bao nhiêu ${q}?`, a - e, c[3], [[`${up1(c[1])} ${c[2]} số ${q} là:`, `${f(a)} − ${f(e)} = ${f(a - e)} (${c[3]})`]], 'Bài toán về ít hơn: làm phép trừ.', { ds: o, w: [a + e < r ? a + e : a - e + 10] }); },
      () => { const x = Math.max(a, b), y = Math.min(a, b); return W(`${c[0]} ${c[2]} ${f(x)} ${o}, ${c[1]} ${c[2]} ${f(y)} ${o}. Hỏi ${low(c[0])} ${c[2]} nhiều hơn ${c[1]} bao nhiêu ${q}?`, x - y, c[3], [[`${c[0]} ${c[2]} nhiều hơn số ${q} là:`, `${f(x)} − ${f(y)} = ${f(x - y)} (${c[3]})`]], '', { ds: o }); },
      () => { const [x, y] = nh(r); return NUM(`Tính nhẩm: ${f(x + y)} − ${f(x)} = ?`, y, `${f(x + y)} − ${f(x)} = ${f(y)}. Kiểm tra lại: ${f(y)} + ${f(x)} = ${f(x + y)}.`, '', { min: 1, w: [y + r / 10, x + y + x].filter(v => v < r) }); },
      () => NUM(`Tìm số hạng chưa biết: ${f(b)} + ? = ${f(a)}`, d, `Lấy tổng trừ đi số hạng đã biết: ${f(a)} − ${f(b)} = ${f(d)}.`, '', { min: 1 }),
      () => NUM(`Tìm số trừ: ${f(a)} − ? = ${f(d)}`, b, `Lấy số bị trừ trừ đi hiệu: ${f(a)} − ${f(d)} = ${f(b)}.`, '', { min: 1 }),
      () => check(`${f(a)} − ${f(b)}`, d, [a % 10 < b % 10 ? d + 10 : d + 100, d > 100 ? d - 100 : d + 1], `Trừ từ phải sang trái, nhớ khi hàng trên không đủ trừ: ${f(a)} − ${f(b)} = ${f(d)}. Thử lại: ${f(d)} + ${f(b)} = ${f(a)}.`),
      () => { const w = d + pick([-10, 0, 0, 10, 100, -100]); return cmp(`${f(a)} − ${f(b)}`, d, f(w), w); },
      () => best(() => { const y = ri(lo, hi), z = ri(lo, hi); return [`${f(y + z)} − ${f(y)}`, z]; }),
      () => digit(b, h => `${f(a)} − ${h} = ${f(d)}`, `Lấy số bị trừ trừ đi hiệu: ${f(a)} − ${f(d)} = ${f(b)}, rồi nhìn chữ số bị che.`),
    ];
  };
  // hai bước tính cộng trừ (từ Chủ đề 10)
  const ct2 = r => {
    const [lo, hi] = RG[r], c = pick(CT[r]), o = ob(c), q = cau(c);
    return [
      () => { const a = ri(lo, hi - lo), d = ri(Math.floor(lo / 3), lo), m = Math.random() < .5, b = m ? a + d : a - d > 0 ? a - d : a + d, mm = b > a; return W(`${c[0]} ${c[2]} ${f(a)} ${o}, ${c[1]} ${c[2]} ${mm ? 'nhiều' : 'ít'} hơn ${low(c[0])} ${f(d)} ${o}. Hỏi có tất cả bao nhiêu ${q}?`, a + b, c[3], [[`${up1(c[1])} ${c[2]} số ${q} là:`, `${f(a)} ${mm ? '+' : '−'} ${f(d)} = ${f(b)} (${c[3]})`], [`Có tất cả số ${q} là:`, `${f(a)} + ${f(b)} = ${f(a + b)} (${c[3]})`]], '', { ds: o, w: [b, a + d] }); },
      () => { const x = ri(lo, Math.floor(hi / 2)), y = ri(lo, Math.floor(hi / 2)), l = ri(lo, hi), t = x + y + l, U = r === 100000 ? ['lít dầu', 'Một kho dầu', 'l', 'l dầu'] : ['ki-lô-gam thóc', 'Một kho thóc', 'kg', 'kg thóc']; return W(`${U[1]} có ${f(t)} ${U[3]}. Lần đầu xuất đi ${f(x)} ${U[3]}, lần sau xuất đi ${f(y)} ${U[3]}. Hỏi kho còn lại bao nhiêu ${U[0]}?`, l, U[2], [[`Cả hai lần xuất đi số ${U[0]} là:`, `${f(x)} + ${f(y)} = ${f(x + y)} (${U[2]})`], [`Kho còn lại số ${U[0]} là:`, `${f(t)} − ${f(x + y)} = ${f(l)} (${U[2]})`]], '', { ds: U[3], w: [t - x, t - y] }); },
      () => { const a = ri(lo, hi), b = ri(lo, Math.min(hi, r - a - lo)), e = ri(lo, a + b - 1); return NUM(`Tính giá trị của biểu thức: <b>${f(a)} + ${f(b)} − ${f(e)}</b>`, a + b - e, `Tính từ trái sang phải: ${f(a)} + ${f(b)} = ${f(a + b)}; ${f(a + b)} − ${f(e)} = ${f(a + b - e)}.`, '', { min: 0 }); },
    ];
  };
  SK.t3_cs = ({ r = 1000, op = '*' }) => { const L = op === '+' ? cong(r) : op === '-' ? tru(r) : Math.random() < .5 ? cong(r) : tru(r); return K(r > 1000 && Math.random() < .25 ? ct2(r) : L) || SK.t3_cs({ r, op }); };
  /** phép tính trần, đúng phạm vi của bài */
  SK.t3_ct0 = ({ r = 1000, op = '*' }) => { const [lo, hi] = RG[r], o = op === '*' ? pick(['+', '-']) : op, a = ri(lo, hi), b = ri(lo, hi); return o === '+' ? NUM(`${f(a)} + ${f(b)} = ?`, a + b, `${f(a)} + ${f(b)} = ${f(a + b)}. Đặt tính thẳng cột, cộng từ phải sang trái, nhớ sang hàng bên trái.`, '', { inp: .45, min: 1 }) : NUM(`${f(a + b)} − ${f(b)} = ?`, a, `${f(a + b)} − ${f(b)} = ${f(a)}. Trừ từ hàng đơn vị; hàng nào không đủ trừ thì mượn 1 ở hàng bên trái.`, '', { inp: .45, min: 1 }); };

  /** tìm thành phần trong phép cộng, phép trừ */
  SK.t3_tpcs = () => { const a = ri(105, 480), b = ri(105, 480), s = a + b, n = nm(); return K([
    () => NUM(`${n} nghĩ một số. Lấy số đó cộng với ${a} thì được ${s}. Số ${n} nghĩ là số nào?`, b, `Số cần tìm là số hạng: ${s} − ${a} = ${b}.`, '', { min: 1 }),
    () => NUM(`${n} nghĩ một số. Lấy số đó trừ đi ${a} thì được ${b}. Số ${n} nghĩ là số nào?`, s, `Số cần tìm là số bị trừ: ${b} + ${a} = ${s}.`, '', { min: 1, w: [Math.abs(a - b)] }),
    () => { const [x, y, z] = pick([['số hạng chưa biết', 'lấy tổng trừ đi số hạng kia', ['lấy tổng cộng với số hạng kia', 'lấy số hạng kia trừ đi tổng']], ['số bị trừ', 'lấy hiệu cộng với số trừ', ['lấy hiệu trừ đi số trừ', 'lấy số trừ trừ đi hiệu']], ['số trừ', 'lấy số bị trừ trừ đi hiệu', ['lấy số bị trừ cộng với hiệu', 'lấy hiệu trừ đi số bị trừ']]]); return Q(`Muốn tìm ${x}, ta làm thế nào?`, y[0].toUpperCase() + y.slice(1), z.map(t => t[0].toUpperCase() + t.slice(1)), `Muốn tìm ${x}, ta ${y}.`); },
    () => W(`Một cửa hàng có một số ki-lô-gam gạo. Sau khi bán ${a} kg thì còn lại ${b} kg. Hỏi lúc đầu cửa hàng có bao nhiêu ki-lô-gam gạo?`, s, 'kg', [['Lúc đầu cửa hàng có số ki-lô-gam gạo là:', `${b} + ${a} = ${s} (kg)`]], 'Tìm số bị trừ: lấy hiệu cộng với số trừ.', { ds: 'kg gạo', w: [Math.abs(a - b)] }),
    () => W(`Đàn gà có ${s} con, trong đó có ${a} con gà mái, còn lại là gà trống. Hỏi có bao nhiêu con gà trống?`, b, 'con', [['Số con gà trống là:', `${s} − ${a} = ${b} (con)`]], 'Tìm số hạng: lấy tổng trừ số hạng kia.', { ds: 'con gà trống' }),
    () => W(`Thùng có ${s} l nước. Sau khi tưới cây, trong thùng còn ${b} l nước. Hỏi đã dùng bao nhiêu lít nước để tưới cây?`, a, 'l', [['Đã dùng số lít nước để tưới cây là:', `${s} − ${b} = ${a} (l)`]], 'Tìm số trừ: lấy số bị trừ trừ đi hiệu.', { ds: 'l nước' }),
    () => { const L = [[`? + ${a} = ${s}`, b], [`${s} − ? = ${a}`, b], [`? − ${b} = ${a}`, s]], k = ri(0, 2); return Q(`Trong phép tính <b>${L[k][0]}</b>, số cần tìm là thành phần nào?`, ['Số hạng', 'Số trừ', 'Số bị trừ'][k], ['Số hạng', 'Số trừ', 'Số bị trừ', 'Hiệu'], `Số cần tìm là ${['số hạng', 'số trừ', 'số bị trừ'][k]}, giá trị là ${L[k][1]}.`); },
  ]); };

  /* ================= BẢNG NHÂN, BẢNG CHIA ================= */
  // vật có sẵn n phần trong thực tế
  const TU = { 2: [['đôi dép', 'chiếc dép'], ['xe đạp', 'bánh xe']], 3: [['xe ba bánh', 'bánh xe'], ['hình tam giác', 'cạnh']], 4: [['con mèo', 'cái chân'], ['bàn học', 'chân bàn']], 5: [['bông hoa mai', 'cánh hoa'], ['bàn tay', 'ngón tay']], 6: [['con ong', 'cái chân'], ['con bọ rùa', 'cái chân']], 7: [['tuần lễ', 'ngày'], ['bó hoa', 'bông hoa']], 8: [['con nhện', 'cái chân'], ['hộp bánh', 'cái bánh']], 9: [['túi cam', 'quả cam'], ['hàng cây', 'cây']] };
  SK.t3_bang = ({ t }) => { const b = Array.isArray(t) ? pick(t) : t, k = ri(2, 10), p = b * k; return K([
    () => { const [v, x] = pick(TU[b]); return W(`Mỗi ${v} có ${b} ${x}. Hỏi ${k} ${v} có bao nhiêu ${x}?`, p, x, [[`${k} ${v} có số ${x} là:`, `${b} × ${k} = ${p} (${x})`]], '', { w: [b + k, p + b] }); },
    () => { const x = pick(['quyển vở', 'cái kẹo', 'quả cam', 'nhãn vở']); return W(`Cô giáo chia đều ${p} ${x} cho ${b} bạn. Hỏi mỗi bạn được mấy ${x}?`, k, x, [[`Mỗi bạn được số ${x} là:`, `${p} : ${b} = ${k} (${x})`]], '', { w: [p - b] }); },
    () => { const [x, y] = pick([['bông hoa', 'lọ'], ['quả trứng', 'khay'], ['cái bánh', 'hộp'], ['bạn', 'nhóm']]); return W(`Có ${p} ${x} xếp vào các ${y}, mỗi ${y} ${b} ${x}. Hỏi xếp được bao nhiêu ${y}?`, k, y, [[`Xếp được số ${y} là:`, `${p} : ${b} = ${k} (${y})`]], '', { w: [p - b] }); },
    () => { const s = ri(1, 6), d = Math.random() < .5, L = Array.from({ length: 5 }, (_, i) => b * (s + i)); if (d) L.reverse(); const i = ri(1, 4), a = L[i]; return NUM(`Điền số thích hợp: ${L.map((x, j) => j === i ? '…' : x).join('; ')}`, a, `Dãy số ${d ? 'giảm' : 'tăng'} dần ${b} đơn vị, là các tích trong bảng nhân ${b}. Số cần điền là ${a}.`, '', { min: 1, w: [a + 1, a - 1] }); },
    () => { const bad = sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== k), 3); return Q(`Phép nhân nào có kết quả bằng ${p}?`, `${b} × ${k}`, bad.map(x => `${b} × ${x}`), `${b} × ${k} = ${p}.`); },
    () => { const k2 = Math.max(1, Math.min(10, k + pick([-2, -1, 1, 2]))), v = b * k2; return cmp(`${b} × ${k}`, p, f(v), v); },
    () => { const e = pick(EMO), n = Math.min(k, 6); return Q('Phép nhân nào đúng với hình vẽ? (số trong mỗi nhóm × số nhóm)', `${b} × ${n} = ${b * n}`, [`${b} × ${n + 1} = ${b * n + b}`, `${b + 1} × ${n} = ${(b + 1) * n}`, `${b} + ${n} = ${b + n}`], `Mỗi nhóm có ${b} hình, có ${n} nhóm: ${b} × ${n} = ${b * n}.`, Array.from({ length: n }, () => `<div style="display:inline-block;border:2px dashed #a5d6a7;border-radius:12px;padding:2px 6px;margin:3px">${e.repeat(b)}</div>`).join('')); },
    () => { const c = Math.min(k, 9); return NUM(`Biết ${b} × ${c} = ${b * c}. Vậy ${b} × ${c + 1} = ?`, b * (c + 1), `${b} × ${c + 1} hơn ${b} × ${c} đúng ${b} đơn vị: ${b * c} + ${b} = ${b * (c + 1)}.`, '', { min: 1, w: [b * c + 1] }); },
  ]); };

  /** tìm thành phần trong phép nhân, phép chia (trong bảng) */
  SK.t3_tpnc = () => { const a = ri(3, 9), b = ri(3, 9), p = a * b, n = nm(); return K([
    () => NUM(`<b>? × ${a} = ${p}</b>. Số cần điền là:`, b, `Muốn tìm thừa số, lấy tích chia cho thừa số kia: ${p} : ${a} = ${b}.`, '', { min: 1 }),
    () => NUM(`<b>? : ${a} = ${b}</b>. Số cần điền là:`, p, `Muốn tìm số bị chia, lấy thương nhân với số chia: ${b} × ${a} = ${p}.`, '', { min: 1, w: [a + b] }),
    () => NUM(`<b>${p} : ? = ${b}</b>. Số cần điền là:`, a, `Muốn tìm số chia, lấy số bị chia chia cho thương: ${p} : ${b} = ${a}.`, '', { min: 1 }),
    () => NUM(`${n} nghĩ một số. Lấy số đó nhân với ${a} thì được ${p}. Số ${n} nghĩ là số nào?`, b, `Số cần tìm là thừa số: ${p} : ${a} = ${b}.`, '', { min: 1 }),
    () => NUM(`${n} nghĩ một số. Lấy số đó chia cho ${a} thì được ${b}. Số ${n} nghĩ là số nào?`, p, `Số cần tìm là số bị chia: ${b} × ${a} = ${p}.`, '', { min: 1, w: [a + b] }),
    () => { const [x, y, z] = pick([['thừa số chưa biết', 'Lấy tích chia cho thừa số kia', ['Lấy tích nhân với thừa số kia', 'Lấy tích trừ đi thừa số kia']], ['số bị chia', 'Lấy thương nhân với số chia', ['Lấy số chia chia cho thương', 'Lấy thương cộng với số chia']], ['số chia', 'Lấy số bị chia chia cho thương', ['Lấy số bị chia nhân với thương', 'Lấy thương chia cho số bị chia']]]); return Q(`Muốn tìm ${x}, ta làm thế nào?`, y, z, `Muốn tìm ${x}: ${y.toLowerCase()}.`); },
    () => W(`Một số cái bánh được chia đều vào ${a} hộp, mỗi hộp có ${b} cái. Hỏi có tất cả bao nhiêu cái bánh?`, p, 'cái', [['Có tất cả số cái bánh là:', `${b} × ${a} = ${p} (cái)`]], 'Tìm số bị chia: lấy thương nhân với số chia.', { ds: 'cái bánh', w: [a + b] }),
    () => W(`Có ${p} quyển vở chia đều cho một số bạn, mỗi bạn được ${b} quyển. Hỏi có bao nhiêu bạn được chia vở?`, a, 'bạn', [['Số bạn được chia vở là:', `${p} : ${b} = ${a} (bạn)`]], 'Tìm số chia: lấy số bị chia chia cho thương.', { w: [p - b] }),
  ]); };

  /** một phần mấy */
  SK.t3_mpm = () => { const d = ri(2, 9), k = ri(2, 9), n = d * k; return K([
    () => { const [u, x] = pick([['kg', 'gạo'], ['l', 'dầu'], ['m', 'vải']]); return NUM(`${fr(1, d)} của ${n} ${u} ${x} là bao nhiêu?`, k, `${n} : ${d} = ${k} (${u}).`, '', { u, min: 1, w: [n - d] }); },
    () => { const m = Math.min(k, 4), t = d * m, e = pick(EMO); return NUM(`${fr(1, d)} số hình trong tranh là mấy hình?`, m, `Có ${t} hình, chia thành ${d} phần bằng nhau: ${t} : ${d} = ${m} (hình).`, `<div class="emo-row">${Array.from({ length: t }, () => `<span>${e}</span>`).join('')}</div>`, { u: 'hình', min: 1, w: [d] }); },
    () => { const [a, x] = pick([...(n >= 20 && n <= 40 ? [['Lớp 3A có', 'học sinh']] : []), ['Đàn gà có', 'con gà'], ['Vườn có', 'cây cam']]), t = { 'học sinh': 'thích chơi cờ vua', 'con gà': 'là gà trống', 'cây cam': 'đã ra quả' }[x], z = { 'học sinh': 'học sinh thích chơi cờ vua', 'con gà': 'con gà trống', 'cây cam': 'cây cam đã ra quả' }[x], s = x.split(' ')[0] === 'học' ? 'bạn' : x.split(' ')[0]; return W(`${a} ${n} ${x}, ${fr(1, d)} số ${x} ${t}. Hỏi có bao nhiêu ${z}?`, k, s, [[`Số ${z} là:`, `${n} : ${d} = ${k} (${s})`]], `Tìm 1/${d} của một số: lấy số đó chia cho ${d}.`, { ds: z, w: [n - d, n - k] }); },
    () => { const m = nm(); return W(`Sợi dây dài ${n} cm. ${m} cắt đi ${fr(1, d)} sợi dây. Hỏi ${m} đã cắt đi bao nhiêu xăng-ti-mét?`, k, 'cm', [[`${m} đã cắt đi số xăng-ti-mét là:`, `${n} : ${d} = ${k} (cm)`]], '', { w: [n - k] }); },
    () => Q(`Muốn tìm ${fr(1, d)} của một số, ta làm thế nào?`, `Lấy số đó chia cho ${d}`, [`Lấy số đó nhân với ${d}`, `Lấy số đó trừ đi ${d}`, `Lấy số đó cộng với ${d}`], `Chia số đó thành ${d} phần bằng nhau rồi lấy 1 phần.`),
    () => { const e = [2, 3, 4, 5, 6, 8].filter(x => x !== d && 24 % x === 0), [p, q] = sample(e.length > 1 ? e : [3, 4], 2); return Q(`Có 24 cái kẹo. ${fr(1, p)} số kẹo và ${fr(1, q)} số kẹo, phần nào nhiều hơn?`, p < q ? `${fr(1, p)} số kẹo` : `${fr(1, q)} số kẹo`, [p < q ? `${fr(1, q)} số kẹo` : `${fr(1, p)} số kẹo`, 'Hai phần bằng nhau'], `24 : ${p} = ${24 / p} (cái); 24 : ${q} = ${24 / q} (cái). Chia càng nhiều phần thì mỗi phần càng ít.`); },
  ]); };

  /* ================= NHÂN, CHIA VỚI SỐ CÓ MỘT CHỮ SỐ ================= */
  const MAX = { 2: 99, 3: 999, 4: 9999, 5: 99999 };
  const NC = { // [mỗi …, đơn vị nhóm, đơn vị đếm, tên vật]
    2: [['hộp', 'cái', 'bút chì'], ['túi', 'viên', 'kẹo'], ['hàng', 'cái', 'ghế'], ['khay', 'quả', 'trứng']],
    3: [['chuyến xe', 'thùng', 'hàng'], ['bao', 'g', 'đường'], ['ngày', 'l', 'xăng'], ['thùng', 'quyển', 'vở']],
    4: [['chuyến tàu', 'kg', 'hàng'], ['tuần', 'chiếc', 'áo'], ['kho', 'bao', 'xi măng'], ['tháng', 'l', 'nước mắm']],
    5: [['tháng', 'hộp', 'sữa'], ['giờ', 'tờ', 'báo'], ['tuần', 'viên', 'gạch'], ['kho', 'kg', 'thóc']],
  };
  const LEAD = { 'chuyến xe': 'chở', 'chuyến tàu': 'chở', ngày: 'cửa hàng bán được', tuần: 'xưởng làm được', tháng: 'nhà máy làm được', giờ: 'máy in được' };
  const full = u => ({ kg: 'ki-lô-gam', g: 'gam', l: 'lít' })[u] || u;
  const nab = d => { let a, b; do { b = ri(2, 9); a = ri(10 ** (d - 1) + 1, Math.floor(MAX[d] / b)); } while (a < 10 ** (d - 1) + 1 || a * b > MAX[d] || a % 10 === 0); return [a, b]; };
  const u10 = d => 10 ** (d - 1);
  const nhan = d => {
    const [a, b] = nab(d), p = a * b, [g, u, x] = pick(NC[d]), v = LEAD[g] || 'có', o = `${u} ${x}`, oq = `${full(u)} ${x}`;
    return [
      () => W(`Mỗi ${g} ${v} ${f(a)} ${o}. Hỏi ${b} ${g} như thế ${v} bao nhiêu ${oq}?`, p, u, [[`${b} ${g} ${v} số ${oq} là:`, `${f(a)} × ${b} = ${f(p)} (${u})`]], '', { ds: o, w: [a + b] }),
      () => { const m = ri(1, 4), k = ri(2, Math.floor(9 / m)), z = u10(d); return NUM(`Tính nhẩm: ${f(m * z)} × ${k} = ?`, m * z * k, `${m} × ${k} = ${m * k}, viết thêm ${d - 1} chữ số 0 vào bên phải: ${f(m * z * k)}.`, '', { min: 1, w: [m * k * z / 10, (m * k + 1) * z] }); },
      () => NUM(`Tìm số bị chia: ? : ${b} = ${f(a)}`, p, `Lấy thương nhân với số chia: ${f(a)} × ${b} = ${f(p)}.`, '', { min: 1, w: [a + b] }),
      () => check(`${f(a)} × ${b}`, p, [a % 10 * b >= 10 ? p - Math.floor(a % 10 * b / 10) * 10 : p + 10, d === 2 ? p - 1 : p + 100].filter(x => x <= MAX[d]), `Nhân từ phải sang trái, nhớ cộng thêm số nhớ: ${f(a)} × ${b} = ${f(p)}.`),
      () => best(() => { const [x1, y1] = nab(d); return [`${f(x1)} × ${y1}`, x1 * y1]; }),
      () => { const w = p + pick(p + 10 <= MAX[d] ? [-10, 0, 0, 10] : [-10, 0]); return cmp(`${f(a)} × ${b}`, p, f(w), w); },
      () => NUM(`Gấp ${f(a)} lên ${b} lần thì được số nào?`, p, `Gấp lên ${b} lần thì nhân với ${b}: ${f(a)} × ${b} = ${f(p)}.`, '', { min: 1, w: [a + b] }),
      () => NUM(`${Array(b).fill(f(a)).join(' + ')} = ?`, p, `Có ${b} số hạng bằng nhau nên viết thành phép nhân: ${f(a)} × ${b} = ${f(p)}.`, '', { min: 1 }),
    ];
  };
  const chab = d => { let b, q; do { b = ri(2, 9); q = ri(Math.max(11, Math.ceil(10 ** (d - 1) / b)), Math.floor(MAX[d] / b)); } while (q * b > MAX[d] || q < 11 || q * b < 10 ** (d - 1)); return [q * b, b, q]; };
  const chia = d => {
    const [n, b, q] = chab(d);
    const S = { 2: [['cái kẹo', 'bạn', 'Cô giáo có', 'cái'], ['bông hoa', 'lọ', 'Mẹ có', 'bông']], 3: [['quyển vở', 'lớp', 'Nhà trường có', 'quyển'], ['kg gạo', 'bao', 'Cửa hàng có', 'kg']], 4: [['cây giống', 'thôn', 'Trại ươm có', 'cây'], ['kg thóc', 'kho', 'Hợp tác xã có', 'kg']], 5: [['quyển sách', 'tỉnh', 'Nhà xuất bản có', 'quyển'], ['kg gạo', 'chuyến xe', 'Nhà máy có', 'kg']] }[d], [x, y, w, u] = pick(S), xq = x.replace(/^kg/, 'ki-lô-gam');
    const V = /bao|kho|lọ/.test(y), vao = V ? 'vào' : 'cho', co = V ? 'có' : /xe/.test(y) ? 'chở' : 'được';
    return [
      () => W(`${w} ${f(n)} ${x}, chia đều ${vao} ${b} ${y}. Hỏi mỗi ${y} ${co} bao nhiêu ${xq}?`, q, u, [[`Mỗi ${y} ${co} số ${xq} là:`, `${f(n)} : ${b} = ${f(q)} (${u})`]], '', { ds: x, w: [n - b] }),
      () => { const [z, h] = pick([['quả trứng', 'hộp'], ['cái bánh', 'túi'], ['chai nước', 'thùng']]); return W(`Người ta xếp ${f(n)} ${z} vào các ${h}, mỗi ${h} ${b} ${z}. Hỏi xếp được bao nhiêu ${h}?`, q, h, [[`Xếp được số ${h} là:`, `${f(n)} : ${b} = ${f(q)} (${h})`]], '', { w: [n - b] }); },
      () => { const k = ri(2, 4), m = ri(1, Math.floor(9 / k)), z = u10(d); return NUM(`Tính nhẩm: ${f(m * k * z)} : ${k} = ?`, m * z, `${m * k} : ${k} = ${m}, viết thêm ${d - 1} chữ số 0 vào bên phải: ${f(m * z)}.`, '', { min: 1, w: [m * z / 10, (m + 1) * z] }); },
      () => NUM(`Tìm thừa số chưa biết: ? × ${b} = ${f(n)}`, q, `Lấy tích chia cho thừa số kia: ${f(n)} : ${b} = ${f(q)}.`, '', { min: 1, w: [n - b] }),
      () => check(`${f(n)} : ${b}`, q, [q + 10, q > 20 ? q - 10 : q + 1, q + 1], `${f(n)} : ${b} = ${f(q)}. Thử lại: ${f(q)} × ${b} = ${f(n)}.`),
      () => best(() => { const [n1, b1, q1] = chab(d); return [`${f(n1)} : ${b1}`, q1]; }),
      () => { const w = q + pick([-1, 0, 0, 1, 10]); return cmp(`${f(n)} : ${b}`, q, f(w), w); },
      () => { const r = ri(1, b - 1), N = n + r > MAX[d] ? n - b + r : n + r, Q0 = Math.floor(N / b); return Q(`${f(N)} : ${b} = ? (tìm thương và số dư)`, `${f(Q0)} (dư ${r})`, [`${f(Q0)} (dư ${r + 1 < b ? r + 1 : r === 1 ? 0 : r - 1})`, `${f(Q0 + 1)} (dư ${r})`, `${f(Q0 - 1)} (dư ${r})`], `${f(Q0)} × ${b} = ${f(Q0 * b)}; ${f(N)} − ${f(Q0 * b)} = ${r}. Số dư luôn bé hơn số chia.`); },
    ];
  };
  // hai bước tính nhân chia (từ Chủ đề 6)
  const nc2 = d => [
    () => { let [a, b] = nab(d); const p = a * b, [g, u, x] = pick(NC[d].filter(z => z[1] !== 'g' && !/^(ngày|chuyến)/.test(z[0]))), v = LEAD[g] || 'có', c = ri(Math.floor(p / 8) + 1, Math.floor(p / 2)); return W(`Mỗi ${g} ${v} ${f(a)} ${u} ${x}. Trong số ${u === 'kg' || u === 'l' ? full(u) + ' ' : ''}${x} của ${b} ${g}, đã bán ${f(c)} ${u}. Hỏi còn lại bao nhiêu ${full(u)} ${x}?`, p - c, u, [[`${b} ${g} ${v} số ${full(u)} ${x} là:`, `${f(a)} × ${b} = ${f(p)} (${u})`], [`Còn lại số ${full(u)} ${x} là:`, `${f(p)} − ${f(c)} = ${f(p - c)} (${u})`]], '', { ds: `${u} ${x}`, w: [p, p + c <= MAX[d] ? p + c : p - c - 10] }); },
    () => { const [n, b, q] = chab(d), a = ri(Math.floor(n / 3), Math.floor(n / 2)); return W(`Buổi sáng thu hoạch được ${f(a)} kg cà chua, buổi chiều thu hoạch được ${f(n - a)} kg cà chua. Số cà chua đó xếp đều vào ${b} xe. Hỏi mỗi xe chở bao nhiêu ki-lô-gam cà chua?`, q, 'kg', [['Cả hai buổi thu hoạch được số ki-lô-gam cà chua là:', `${f(a)} + ${f(n - a)} = ${f(n)} (kg)`], ['Mỗi xe chở số ki-lô-gam cà chua là:', `${f(n)} : ${b} = ${f(q)} (kg)`]], '', { ds: 'kg cà chua', w: [n] }); },
    () => { const k = ri(2, 5), a = ri(u10(d) + 1, Math.floor(MAX[d] / (k + 1))); return W(`Kho A có ${f(a)} kg thóc, kho B có số thóc gấp ${k} lần kho A. Hỏi cả hai kho có bao nhiêu ki-lô-gam thóc?`, a * (k + 1), 'kg', [['Kho B có số ki-lô-gam thóc là:', `${f(a)} × ${k} = ${f(a * k)} (kg)`], ['Cả hai kho có số ki-lô-gam thóc là:', `${f(a)} + ${f(a * k)} = ${f(a * (k + 1))} (kg)`]], '', { ds: 'kg thóc', w: [a * k] }); },
  ];
  SK.t3_nc0 = ({ d = 2, op = '×' }) => { if (op === '×') { const [a, b] = nab(d); return NUM(`${f(a)} × ${b} = ?`, a * b, `Đặt tính rồi nhân lần lượt từ hàng đơn vị: ${f(a)} × ${b} = ${f(a * b)}`, '', { inp: .45, min: 1 }); } const [n, b, q] = chab(d); return NUM(`${f(n)} : ${b} = ?`, q, `Chia lần lượt từ hàng cao nhất: ${f(n)} : ${b} = ${f(q)}`, '', { inp: .45, min: 1 }); };
  SK.t3_nhan = ({ d = 2 }) => K(d > 2 && Math.random() < .2 ? nc2(d) : nhan(d)) || SK.t3_nhan({ d });
  SK.t3_chia = ({ d = 2 }) => K(d > 2 && Math.random() < .2 ? nc2(d) : chia(d)) || SK.t3_chia({ d });

  /** phép chia hết, phép chia có dư (thương trong bảng chia) */
  SK.t3_du = () => { const b = ri(3, 9), q = ri(2, 9), r = ri(1, b - 1), n = b * q + r; return K([
    () => Q(`${n} : ${b} = ? (tìm thương và số dư)`, `${q} (dư ${r})`, [`${q} (dư ${r === b - 1 ? r - 1 : r + 1})`, `${q + 1} (dư ${r})`, `${q - 1} (dư ${r})`], `${q} × ${b} = ${q * b}; ${n} − ${q * b} = ${r}. Vậy ${n} : ${b} = ${q} (dư ${r}).`),
    () => { const z = Math.random() < .5 ? 0 : r, m = b * q + z; return Q(`Phép chia <b>${m} : ${b}</b> là phép chia hết hay có dư?`, z ? `Có dư (dư ${z})` : 'Chia hết', ['Chia hết', `Có dư (dư ${z === 1 ? 2 : 1})`, `Có dư (dư ${b})`], `${m} : ${b} = ${q}${z ? ` (dư ${z})` : ''}.`); },
    () => Q(`Trong phép chia cho ${b}, số dư lớn nhất có thể là:`, b - 1, [b, b + 1, b - 2], `Số dư luôn bé hơn số chia, nên lớn nhất là ${b} − 1 = ${b - 1}.`),
    () => { const L = sample([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== q), 3).map(x => `${b * x + ri(1, b - 1)} : ${b}`); return Q('Phép chia nào là phép chia hết?', `${b * q} : ${b}`, L, `${b * q} : ${b} = ${q}, không dư. Các phép chia còn lại đều có dư.`); },
    () => NUM(`Một số chia cho ${b} được thương là ${q} và số dư là ${r}. Tìm số đó.`, n, `Số bị chia = thương × số chia + số dư: ${q} × ${b} + ${r} = ${q * b} + ${r} = ${n}.`, '', { min: 1, w: [q * b, q * b - r] }),
    () => { const x = pick(['cái kẹo', 'quyển vở', 'bông hoa', 'quả cam']); return Q(`Có ${n} ${x} chia đều cho ${b} bạn. Mỗi bạn được nhiều nhất mấy ${x} và còn thừa mấy ${x}?`, `Mỗi bạn ${q}, thừa ${r}`, [`Mỗi bạn ${q}, thừa ${r === b - 1 ? r - 1 || 2 : r + 1}`, `Mỗi bạn ${q + 1}, thừa ${r}`, `Mỗi bạn ${q - 1}, thừa ${r}`], BG([['Thực hiện phép chia:', `${n} : ${b} = ${q} (dư ${r})`], [`Vậy mỗi bạn được nhiều nhất ${q} ${x} và còn thừa ${r} ${x}.`, '']], `${q} ${x}, thừa ${r} ${x}`)); },
    () => { const [p, x, y] = pick([['Có', 'bạn đi thuyền', 'thuyền'], ['Cô cần xếp', 'bạn vào bàn ăn', 'bàn'], ['Cô xếp hết', 'quyển sách vào các ngăn', 'ngăn']]), t = { thuyền: 'chở nhiều nhất', bàn: 'ngồi nhiều nhất', ngăn: 'để nhiều nhất' }[y], z = y === 'ngăn' ? 'quyển' : 'bạn'; return W(`${p} ${n} ${x}, mỗi ${y} ${t} ${b} ${z}. Hỏi cần ít nhất bao nhiêu ${y}?`, q + 1, y, [['Thực hiện phép chia:', `${n} : ${b} = ${q} (dư ${r})`], [`${q} ${y} thì còn thừa ${r} ${z}, nên cần thêm 1 ${y}. Số ${y} cần ít nhất là:`, `${q} + 1 = ${q + 1} (${y})`]], '', { w: [q] }); },
    () => { const m = nm(); return W(`${m} có ${n} bông hoa, cắm vào các lọ, mỗi lọ ${b} bông. Hỏi ${m} cắm được nhiều nhất bao nhiêu lọ đủ ${b} bông?`, q, 'lọ', [['Thực hiện phép chia:', `${n} : ${b} = ${q} (dư ${r})`], [`Vậy ${m} cắm được nhiều nhất ${q} lọ, còn thừa ${r} bông hoa.`, '']], '', { w: [q + 1] }); },
  ]); };

  /** gấp, giảm, so sánh gấp mấy lần: op = up / down / cmp */
  SK.t3_gap = ({ op = 'up' }) => { const k = ri(2, 9), a = ri(3, op === 'cmp' ? 9 : Math.min(20, Math.floor(100 / k))), p = a * k, [n1, n2] = sample(NAMES, 2); return K({
    up: [
      () => { const [x, y] = pick([['tuổi', 'tuổi'], ['cái nhãn vở', 'cái'], ['bông hoa', 'bông']]); if (x === 'tuổi') { const c = ri(7, 9), m = ri(4, 5); return W(`Năm nay ${n1} ${c} tuổi, tuổi bố gấp ${m} lần tuổi ${n1}. Hỏi năm nay bố bao nhiêu tuổi?`, c * m, 'tuổi', [['Năm nay tuổi của bố là:', `${c} × ${m} = ${c * m} (tuổi)`]], '', { w: [c + m] }); } return W(`${n1} có ${a} ${x}, ${n2} có số ${x.replace(y + ' ', '')} gấp ${k} lần ${n1}. Hỏi ${n2} có bao nhiêu ${x}?`, p, y, [[`${n2} có số ${x} là:`, `${a} × ${k} = ${p} (${y})`]], '', { ds: x, w: [a + k] }); },
      () => { const m = Math.random() < .5; return NUM(m ? `Số ${a} thêm ${k} đơn vị thì được số nào?` : `Số ${a} gấp lên ${k} lần thì được số nào?`, m ? a + k : p, m ? `Thêm ${k} đơn vị thì cộng: ${a} + ${k} = ${a + k}.` : `Gấp ${k} lần thì nhân: ${a} × ${k} = ${p}.`, '', { min: 1, w: [m ? p : a + k] }); },
      () => W(`Đoạn thẳng AB dài ${a} cm. Đoạn thẳng CD dài gấp ${k} lần đoạn thẳng AB. Hỏi đoạn thẳng CD dài bao nhiêu xăng-ti-mét?`, p, 'cm', [['Đoạn thẳng CD dài là:', `${a} × ${k} = ${p} (cm)`]], '', { w: [a + k], art: k <= 6 ? seg(a, p, a + ' cm', '? cm') : '' }),
      () => { const L = sample([3, 4, 5, 6, 7, 8, 9, 10], 4), i = ri(1, 3), h = Math.min(k, 9); return NUM(`Hàng dưới gấp ${h} lần hàng trên. Số ở ô có dấu ? là:`, L[i] * h, `${L[i]} × ${h} = ${L[i] * h}.`, tableHTML(['Số đã cho'].concat(L), [['Gấp ' + h + ' lần'].concat(L.map((x, j) => j === i ? '?' : j < i ? x * h : ''))]), { min: 1, w: [L[i] + h] }); },
      () => Q('Muốn gấp một số lên một số lần, ta làm thế nào?', 'Lấy số đó nhân với số lần', ['Lấy số đó cộng với số lần', 'Lấy số đó chia cho số lần', 'Lấy số đó trừ đi số lần'], 'Gấp lên bao nhiêu lần thì nhân với bấy nhiêu.'),
      () => { const w = Math.min(9, ri(2, 5)), b = ri(3, 9); return W(`Trong vườn có ${b} cây chanh, số cây cam gấp ${w} lần số cây chanh. Hỏi trong vườn có bao nhiêu cây cam?`, b * w, 'cây', [['Trong vườn có số cây cam là:', `${b} × ${w} = ${b * w} (cây)`]], '', { ds: 'cây cam', w: [b + w] }); },
    ],
    down: [
      () => W(`Mẹ có ${p} quả cam. Sau khi đem biếu, số cam giảm đi ${k} lần. Hỏi mẹ còn lại bao nhiêu quả cam?`, a, 'quả', [['Mẹ còn lại số quả cam là:', `${p} : ${k} = ${a} (quả)`]], '', { ds: 'quả cam', w: [p - k] }),
      () => { const m = Math.random() < .5; return NUM(m ? `Số ${p} bớt đi ${k} đơn vị thì còn bao nhiêu?` : `Số ${p} giảm đi ${k} lần thì được số nào?`, m ? p - k : a, m ? `Bớt đi ${k} đơn vị thì trừ: ${p} − ${k} = ${p - k}.` : `Giảm ${k} lần thì chia: ${p} : ${k} = ${a}.`, '', { min: 0, w: [m ? a : p - k] }); },
      () => { const t = ri(2, 9), h = ri(2, 5); return W(`Đi từ nhà đến trường bằng cách đi bộ hết ${t * h} phút. Nếu đi xe đạp thì thời gian giảm đi ${h} lần. Hỏi đi xe đạp hết bao nhiêu phút?`, t, 'phút', [['Đi xe đạp hết số phút là:', `${t * h} : ${h} = ${t} (phút)`]], '', { w: [t * h - h] }); },
      () => { const L = sample([2, 3, 4, 5, 6, 7, 8, 9, 10], 4), i = ri(1, 3); return NUM(`Hàng dưới là số đã cho giảm đi ${k} lần. Số ở ô có dấu ? là:`, L[i], `${L[i] * k} : ${k} = ${L[i]}.`, tableHTML(['Số đã cho'].concat(L.map(x => x * k)), [['Giảm ' + k + ' lần'].concat(L.map((x, j) => j === i ? '?' : j < i ? x : ''))]), { min: 1, w: [L[i] * k - k] }); },
      () => Q('Muốn giảm một số đi một số lần, ta làm thế nào?', 'Lấy số đó chia cho số lần', ['Lấy số đó trừ đi số lần', 'Lấy số đó nhân với số lần', 'Lấy số đó cộng với số lần'], 'Giảm đi bao nhiêu lần thì chia cho bấy nhiêu.'),
      () => W(`Đoạn thẳng MN dài ${p} cm. Giảm độ dài đoạn thẳng MN đi ${k} lần thì được đoạn thẳng PQ. Hỏi đoạn thẳng PQ dài bao nhiêu xăng-ti-mét?`, a, 'cm', [['Đoạn thẳng PQ dài là:', `${p} : ${k} = ${a} (cm)`]], '', { w: [p - k], art: k <= 6 ? seg(p, a, p + ' cm', '? cm') : '' }),
    ],
    cmp: [
      () => { const [x, y, u] = pick([['con gà', 'con vịt', 'Trong sân có'], ['cây cam', 'cây chanh', 'Trong vườn có'], ['quyển truyện', 'quyển báo', 'Trên giá có']]); return W(`${u} ${p} ${x} và ${a} ${y}. Hỏi số ${x} gấp mấy lần số ${y}?`, k, 'lần', [[`Số ${x} gấp số ${y} một số lần là:`, `${p} : ${a} = ${k} (lần)`]], 'So sánh số lớn gấp mấy lần số bé: lấy số lớn chia cho số bé.', { w: [p - a] }); },
      () => W(`Đoạn thẳng AB dài ${a} cm, đoạn thẳng CD dài ${p} cm. Hỏi đoạn thẳng CD dài gấp mấy lần đoạn thẳng AB?`, k, 'lần', [['Đoạn thẳng CD dài gấp đoạn thẳng AB số lần là:', `${p} : ${a} = ${k} (lần)`]], '', { w: [p - a], art: k <= 6 ? seg(a, p, a + ' cm', p + ' cm') : '' }),
      () => { const m = Math.random() < .5; return NUM(m ? `Số ${p} hơn số ${a} bao nhiêu đơn vị?` : `Số ${p} gấp mấy lần số ${a}?`, m ? p - a : k, m ? `Hơn bao nhiêu thì trừ: ${p} − ${a} = ${p - a}.` : `Gấp mấy lần thì chia: ${p} : ${a} = ${k}.`, '', { min: 1, w: [m ? k : p - a] }); },
      () => { const b = ri(3, 9), t = ri(2, 6), d = b * (t - 1); return W(`${n1} gấp được ${b} con hạc giấy, ${n2} gấp được nhiều hơn ${n1} ${d} con. Hỏi số hạc của ${n2} gấp mấy lần số hạc của ${n1}?`, t, 'lần', [[`${n2} gấp được số con hạc là:`, `${b} + ${d} = ${b * t} (con)`], [`Số hạc của ${n2} gấp số hạc của ${n1} một số lần là:`, `${b * t} : ${b} = ${t} (lần)`]], 'Tìm số hạc của bạn thứ hai trước, rồi mới so sánh.', { w: [d, t - 1] }); },
      () => Q('Muốn biết số lớn gấp mấy lần số bé, ta làm thế nào?', 'Lấy số lớn chia cho số bé', ['Lấy số lớn trừ đi số bé', 'Lấy số lớn nhân với số bé', 'Lấy số bé chia cho số lớn'], 'So sánh gấp mấy lần thì làm phép chia; so sánh hơn bao nhiêu thì làm phép trừ.'),
      () => { const c = pick([2, 3, 4, 5]), m = c * ri(6, 10); return W(`Con lợn cân nặng ${m} kg, con ngỗng cân nặng ${c} kg. Hỏi con lợn cân nặng gấp mấy lần con ngỗng?`, m / c, 'lần', [['Con lợn cân nặng gấp con ngỗng số lần là:', `${m} : ${c} = ${m / c} (lần)`]], '', { w: [m - c] }); },
    ],
  }[op]); };

  /** bài toán giải bằng hai bước tính (số trong phạm vi 1000) */
  SK.t3_hai = () => { const [n1, n2] = sample(NAMES, 2); return K([
    () => { const a = ri(15, 60), d = ri(5, 14), x = pick(['tấm bưu thiếp', 'nhãn vở', 'viên bi']); return W(`${n1} có ${a} ${x}, ${n2} có ít hơn ${n1} ${d} ${x}. Hỏi cả hai bạn có bao nhiêu ${x}?`, 2 * a - d, x, [[`${n2} có số ${x} là:`, `${a} − ${d} = ${a - d} (${x})`], [`Cả hai bạn có số ${x} là:`, `${a} + ${a - d} = ${2 * a - d} (${x})`]], '', { w: [a - d, 2 * a + d] }); },
    () => { const a = ri(8, 24), k = ri(2, 4); return W(`Ngăn trên có ${a} quyển sách, ngăn dưới có số sách gấp ${k} lần ngăn trên. Hỏi cả hai ngăn có bao nhiêu quyển sách?`, a * (k + 1), 'quyển', [['Ngăn dưới có số quyển sách là:', `${a} × ${k} = ${a * k} (quyển)`], ['Cả hai ngăn có số quyển sách là:', `${a} + ${a * k} = ${a * (k + 1)} (quyển)`]], '', { ds: 'quyển sách', w: [a * k, a + k] }); },
    () => { const a = ri(3, 9), k = ri(3, 6), c = ri(2, a * k - 2); return W(`Mẹ mua ${k} hộp bánh, mỗi hộp có ${a} cái. Cả nhà đã ăn ${c} cái. Hỏi còn lại bao nhiêu cái bánh?`, a * k - c, 'cái', [['Mẹ mua số cái bánh là:', `${a} × ${k} = ${a * k} (cái)`], ['Còn lại số cái bánh là:', `${a * k} − ${c} = ${a * k - c} (cái)`]], '', { ds: 'cái bánh', w: [a * k, a * k + c] }); },
    () => { const k = ri(3, 8), q = ri(4, 9), t = k * q, a = ri(6, t - 6); return W(`Bác An hái được ${a} quả bưởi, bác Bình hái được ${t - a} quả bưởi. Hai bác xếp đều số bưởi đó vào ${k} thùng. Hỏi mỗi thùng có bao nhiêu quả bưởi?`, q, 'quả', [['Hai bác hái được số quả bưởi là:', `${a} + ${t - a} = ${t} (quả)`], ['Mỗi thùng có số quả bưởi là:', `${t} : ${k} = ${q} (quả)`]], '', { ds: 'quả bưởi', w: [t] }); },
    () => { const k = ri(2, 6), a = ri(5, 12) * k; return W(`Thùng thứ nhất đựng ${a} l dầu. Số dầu ở thùng thứ hai bằng số dầu ở thùng thứ nhất giảm đi ${k} lần. Hỏi cả hai thùng đựng bao nhiêu lít dầu?`, a + a / k, 'l', [['Thùng thứ hai đựng số lít dầu là:', `${a} : ${k} = ${a / k} (l)`], ['Cả hai thùng đựng số lít dầu là:', `${a} + ${a / k} = ${a + a / k} (l)`]], '', { ds: 'l dầu', w: [a / k, a - k] }); },
    () => { const s = ri(40, 90), a = ri(10, 20), b = ri(5, 15); return W(`Bến xe có ${s} xe ô tô. Lúc đầu có ${a} xe rời bến, sau đó có thêm ${b} xe rời bến. Hỏi bến xe còn lại bao nhiêu xe ô tô?`, s - a - b, 'xe', [['Số xe đã rời bến là:', `${a} + ${b} = ${a + b} (xe)`], ['Bến xe còn lại số xe ô tô là:', `${s} − ${a + b} = ${s - a - b} (xe)`]], 'Có thể trừ lần lượt từng lần.', { ds: 'xe ô tô', w: [s - a, s - a + b] }); },
    () => { const b = ri(4, 8), k = ri(3, 5), a = b * k; return W(`Đàn gà có ${a} con gà mái, số gà trống bằng số gà mái giảm đi ${k} lần. Hỏi số gà mái nhiều hơn số gà trống bao nhiêu con?`, a - b, 'con', [['Số con gà trống là:', `${a} : ${k} = ${b} (con)`], ['Số gà mái nhiều hơn số gà trống là:', `${a} − ${b} = ${a - b} (con)`]], '', { w: [b, a + b] }); },
    () => { const a = ri(20, 45), k = ri(2, 3), x = ri(5, 20); return Q(`Bao gạo to nặng ${a * k} kg, bao bé nặng ${x} kg. Muốn biết bao to nặng hơn bao bé bao nhiêu ki-lô-gam, ta làm phép tính nào?`, `${a * k} − ${x}`, [`${a * k} + ${x}`, `${a * k} : ${k}`, `${a * k} × ${k}`], 'Hỏi “nặng hơn bao nhiêu” thì làm phép trừ.'); },
  ]); };

  /** biểu thức số */
  SK.t3_bt = () => { const a = ri(12, 60), b = ri(3, 9), c = ri(2, 8), n = nm(); return K([
    () => { const [e, r1, s1] = pick([['chỉ có phép cộng, phép trừ', 'Từ trái sang phải', 0], ['có cả cộng, trừ, nhân, chia và không có dấu ngoặc', 'Nhân, chia trước; cộng, trừ sau', 0], ['có dấu ngoặc ( )', 'Trong ngoặc trước', 0]]); return Q(`Biểu thức ${e} thì thực hiện theo thứ tự nào?`, r1, ['Từ phải sang trái', ...(/chỉ có/.test(e) ? ['Cộng trước, trừ sau', 'Trừ trước, cộng sau'] : []), 'Từ trái sang phải', 'Nhân, chia trước; cộng, trừ sau', 'Trong ngoặc trước', 'Cộng, trừ trước; nhân, chia sau'].filter(x => x !== r1 && !(/ngoặc \(/.test(e) && /Nhân, chia trước/.test(x)) && !(/chỉ có/.test(e) && /[Nn]hân|Trong/.test(x))), `${r1}.`); },
    () => { const good = Math.random() < .4, v = a + b * c, w = (a + b) * c; return Q(`${n} tính: <b>${a} + ${b} × ${c} = ${good ? v : w}</b>. Bạn làm đúng hay sai?`, good ? 'Đúng' : `Sai, kết quả là ${v}`, good ? [`Sai, kết quả là ${w}`, `Sai, kết quả là ${v + c}`] : ['Đúng', `Sai, kết quả là ${v + 10}`], `Nhân trước, cộng sau: ${b} × ${c} = ${b * c}; ${a} + ${b * c} = ${v}.`); },
    () => cmp(`(${a} + ${b}) × ${c}`, (a + b) * c, `${a} + ${b} × ${c}`, a + b * c),
    () => { const p = ri(3, 9), q = ri(2, 5), r = ri(4, 20); return Q(`Mỗi hộp có ${p} cái bút, mua ${q} hộp và mua thêm ${r} cái bút lẻ. Biểu thức nào tính số bút đã mua?`, `${p} × ${q} + ${r}`, [`${p} + ${q} + ${r}`, `${p} × (${q} + ${r})`, `(${p} + ${r}) × ${q}`], `${q} hộp có ${p} × ${q} cái bút, thêm ${r} cái: ${p} × ${q} + ${r} = ${p * q + r} (cái).`); },
    () => { const q = ri(3, 6), t = q * ri(3, 9), x = ri(4, t - 4); return Q(`Có ${t - x} bạn nam và ${x} bạn nữ xếp đều thành ${q} hàng. Biểu thức nào tính số bạn ở mỗi hàng?`, `(${t - x} + ${x}) : ${q}`, [`${t - x} + ${x} : ${q}`, `(${t - x} + ${x}) × ${q}`, `${t - x} : ${q} + ${x}`], `Tìm tổng số bạn trước rồi chia cho số hàng: (${t - x} + ${x}) : ${q} = ${t / q} (bạn).`); },
    () => { const L = [[`${a} + ${b} × ${c}`, a + b * c], [`(${a} + ${b}) × ${c}`, (a + b) * c], [`${a} × ${c} − ${b}`, a * c - b], [`${a} × ${c} + ${b}`, a * c + b]], t = pick(L); return new Set(L.map(x => x[1])).size < 4 ? null : Q(`Biểu thức nào có giá trị bằng ${t[1]}?`, t[0], L.map(x => x[0]), L.map(x => `${x[0]} = ${x[1]}`).join('; ') + '.'); },
    () => { const q = ri(3, 9), k = ri(4, 12); return NUM(`Tính giá trị của biểu thức: <b>${a + k * q} − ${k * q} : ${q}</b>`, a + k * q - k, `Chia trước, trừ sau: ${k * q} : ${q} = ${k}; ${a + k * q} − ${k} = ${a + k * q - k}.`, '', { min: 0, w: a % q ? [] : [a / q] }); },
    () => { const q = ri(2, 6), s = ri(20, 60), d = ri(5, 15), z = s - s % q; return NUM(`Tính giá trị của biểu thức: <b>(${z + d} − ${d}) : ${q}</b>`, z / q, `Trong ngoặc trước: ${z + d} − ${d} = ${z}; ${z} : ${q} = ${z / q}.`, '', { min: 1 }); },
    () => { const p = ri(12, 30), k = ri(3, 6), u = ri(100, 300); return W(`Một cửa hàng có ${u} kg gạo, nhập thêm ${k} bao, mỗi bao ${p} kg. Hỏi cửa hàng có tất cả bao nhiêu ki-lô-gam gạo?`, u + p * k, 'kg', [['Cửa hàng nhập thêm số ki-lô-gam gạo là:', `${p} × ${k} = ${p * k} (kg)`], ['Cửa hàng có tất cả số ki-lô-gam gạo là:', `${u} + ${p * k} = ${u + p * k} (kg)`]], `Viết gọn thành một biểu thức: ${u} + ${p} × ${k} = ${u + p * k}.`, { ds: 'kg gạo', w: [u + p + k] }); },
  ]) || SK.t3_bt(); };

  /* ================= THẺ TRỌNG TÂM ================= */
  Object.assign(SKILL_TIPS, {
    t3_ct0: [['Đặt tính thẳng cột theo từng hàng.', 'Tính từ phải sang trái, nhớ sang hàng bên trái.', 'Bài toán “nhiều hơn” thì cộng, “ít hơn” thì trừ; tìm số bị trừ thì cộng.'], 'Quên cộng số nhớ, hoặc quên trả 1 khi trừ có nhớ.'],
    t3_tpnc: [['Tìm thừa số: lấy tích chia cho thừa số kia.', 'Tìm số bị chia: lấy thương nhân với số chia. Tìm số chia: lấy số bị chia chia cho thương.'], 'Tìm số bị chia mà lại làm phép chia.'],
    t3_nc0: [['Nhân: tính từ hàng đơn vị sang trái, nhớ cộng thêm số nhớ.', 'Chia: tính từ hàng cao nhất sang phải.', 'Thử lại phép chia bằng phép nhân.'], 'Nhân có nhớ nhưng quên cộng số nhớ.'],
    t3_gap: [['So sánh số lớn gấp mấy lần số bé: lấy số lớn chia cho số bé.', 'Gấp lên một số lần thì nhân; giảm đi một số lần thì chia.'], 'Nhầm “gấp mấy lần” với “hơn bao nhiêu”.'],
    t3_du: [['Số dư luôn bé hơn số chia.', 'Số bị chia = thương × số chia + số dư.', 'Cần chở hết, xếp hết thì phải thêm 1 lượt cho phần dư.'], 'Để số dư lớn hơn hoặc bằng số chia.'],
  });

  /* ================= LUẬT ================= */
  const R = (re, ...skills) => ({ g1: 3, g2: 3, re, skills }), x2 = (...s) => [s, s];
  MATH_RULES.unshift(
    R(/^Ôn tập phép cộng, phép trừ trong phạm vi 1000$/, ['t3_ct0', { r: 1000 }], ...x2('t3_cs', { r: 1000 })),
    R(/^Tìm thành phần trong phép cộng/, ['findAddSub', { max: 1000 }], ...x2('t3_tpcs')),
    R(/^Ôn tập bảng nhân 2; 5/, ['mulTable', { t: [2, 5] }], ['divTable', { t: [2, 5] }], ...x2('t3_bang', { t: [2, 5] })),
    ...[3, 4, 6, 7, 8, 9].map(t => R(new RegExp('^Bảng nhân ' + t), ['mulTable', { t }], ['divTable', { t }], ...x2('t3_bang', { t }))),
    R(/^Tìm thành phần trong phép nhân/, ['t3_tpnc']),
    R(/^Một phần mấy/, ['fracOf'], ...x2('t3_mpm')),
    R(/^Nhân số có hai chữ số/, ['t3_nc0', { d: 2 }], ...x2('t3_nhan', { d: 2 })),
    R(/^Gấp một số/, ['timesUp', { op: 'up' }], ...x2('t3_gap', { op: 'up' })),
    R(/^Phép chia hết, phép chia có dư/, ['t3_du']),
    R(/^Chia số có hai chữ số/, ['t3_nc0', { d: 2, op: ':' }], ...x2('t3_chia', { d: 2 })),
    R(/^Giảm một số/, ['timesUp', { op: 'down' }], ...x2('t3_gap', { op: 'down' })),
    R(/hai bước tính/, ['twoStep', { max: 1000 }], ...x2('t3_hai'), ['t3_hai']),
    R(/^Nhân số có ba chữ số/, ['t3_nc0', { d: 3 }], ...x2('t3_nhan', { d: 3 })),
    R(/^Chia số có ba chữ số/, ['t3_nc0', { d: 3, op: ':' }], ...x2('t3_chia', { d: 3 })),
    R(/iểu thức số/, ['expr', {}], ...x2('t3_bt')),
    R(/lớn gấp mấy lần/, ...x2('t3_gap', { op: 'cmp' })),
    R(/phép nhân, phép chia trong phạm vi 100, 1000/, ['t3_nc0', { d: 3 }], ['t3_nc0', { d: 3, op: ':' }], ['t3_nhan', { d: 2 }], ['t3_chia', { d: 2 }], ['t3_nhan', { d: 3 }], ['t3_chia', { d: 3 }], ['t3_du'], ['t3_hai']),
    R(/^Phép cộng trong phạm vi 10000$/, ['t3_ct0', { r: 10000, op: '+' }], ...x2('t3_cs', { r: 10000, op: '+' })),
    R(/^Phép trừ trong phạm vi 10000$/, ['t3_ct0', { r: 10000, op: '-' }], ...x2('t3_cs', { r: 10000, op: '-' })),
    R(/^Nhân số có bốn chữ số/, ['t3_nc0', { d: 4 }], ...x2('t3_nhan', { d: 4 })),
    R(/^Chia số có bốn chữ số/, ['t3_nc0', { d: 4, op: ':' }], ...x2('t3_chia', { d: 4 })),
    R(/^Phép cộng trong phạm vi 100000$/, ['t3_ct0', { r: 100000, op: '+' }], ...x2('t3_cs', { r: 100000, op: '+' })),
    R(/^Phép trừ trong phạm vi 100000$/, ['t3_ct0', { r: 100000, op: '-' }], ...x2('t3_cs', { r: 100000, op: '-' })),
    R(/^Nhân số có năm chữ số/, ['t3_nc0', { d: 5 }], ...x2('t3_nhan', { d: 5 })),
    R(/^Chia số có năm chữ số/, ['t3_nc0', { d: 5, op: ':' }], ...x2('t3_chia', { d: 5 })),
    R(/^Ôn tập phép cộng, phép trừ trong phạm vi 100000$/, ['t3_ct0', { r: 100000 }], ...x2('t3_cs', { r: 100000 })),
    R(/^Ôn tập phép nhân, phép chia trong phạm vi 100000$/, ['t3_nc0', { d: 5 }], ['t3_nc0', { d: 5, op: ':' }], ['t3_nhan', { d: 4 }], ['t3_chia', { d: 4 }], ['t3_nhan', { d: 5 }], ['t3_chia', { d: 5 }]),
  );
})();

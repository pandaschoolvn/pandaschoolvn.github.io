/* PandaSchool – Toán lớp 6–9 (23/12, đợt 2): thêm kiểu câu và bài toán thực tế cho các bài chỉ có 1–2 kiểu; sửa các bài lệch nội dung
   (đồng quy, đường xiên lớp 7; phân thức, lập phương, hình chóp, tam giác vuông đồng dạng lớp 8; bất đẳng thức, tần số tương đối, vị trí tương đối, hình trụ – nón – cầu lớp 9).
   Tự soạn. Dùng TC.E ở toanthem2.js: { only: 1 } = bỏ dạng cũ của bài. Tên dạng td_<lớp>_…. */
'use strict';
(() => {
  const { B, E } = TC, { f, W: W0, check, best, cmp } = TT, F = fr, nm = () => pick(NAMES), two = () => sample(NAMES, 2);
  const W = (q, a, u, s, n, o) => W0(q, a, u, s, n, Object.assign(a <= 0 ? { min: -999 } : {}, o));
  const sg = v => v >= 0 ? `+ ${v}` : `− ${-v}`, neg = v => v < 0 ? `(−${-v})` : `${v}`, m = v => v < 0 ? `−${f(-v)}` : f(v), sup = n => `<sup>${n}</sup>`, pw = (a, n) => n === 1 ? `${a}` : `${a}${sup(n)}`;
  const I = (q, a, ex, o = {}) => NUM(q, a, ex, o.art || '', Object.assign(a < 0 || (o.w || []).some(x => x < 0) || /số nguyên|−/.test(q) && !o.u ? { min: -999 } : {}, o));
  const Fr = (n, d) => { if (n < 0) return '−' + Fr(-n, d); const [a, b] = reduce(n, d); return b === 1 ? f(a) : F(a, b); };
  const PY = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [15, 20, 25]], r2 = x => +x.toFixed(2);
  const uni = L => [...new Set(L)];

  /* ================= LỚP 6 ================= */
  E(6, /^Tập hợp$/, 'td_6_tap', [[
    () => { const a = ri(1, 20), n = ri(4, 9); return Q(`Viết tập hợp A các số tự nhiên lớn hơn ${a} và nhỏ hơn ${a + 5} bằng cách liệt kê:`, `A = {${[1, 2, 3, 4].map(i => a + i).join('; ')}}`, [`A = {${[0, 1, 2, 3, 4, 5].map(i => a + i).join('; ')}}`, `A = {${[0, 1, 2, 3, 4].map(i => a + i).join('; ')}}`, `A = {${[1, 2, 3, 4, 5].map(i => a + i).join('; ')}}`], `Không lấy ${a} và ${a + 5} vì đề bài nói “lớn hơn”, “nhỏ hơn”.`); },
    () => { const L = sample([2, 3, 5, 7, 8, 11, 13, 20], 4).sort((x, y) => x - y), x = pick([1, 4, 6, 9, 10, 12]); return Q(`Cho M = {${L.join('; ')}}. Khẳng định nào đúng?`, `${L[1]} ∈ M`, [`${x} ∈ M`, `${L[2]} ∉ M`, `${L[0]} ∉ M`], '∈ đọc là “thuộc”, ∉ đọc là “không thuộc”.'); },
    () => { const w = pick([['HỌC HÀNH', 'H; O; C; A; N'], ['TOÁN', 'T; O; A; N'], ['NHA TRANG', 'N; H; A; T; R; G'], ['CẦN THƠ', 'C; Â; N; T; H; Ơ']]).slice(); const c = w[0] === 'HỌC HÀNH' ? 5 : w[0] === 'TOÁN' ? 4 : 6; return I(`Tập hợp các chữ cái trong từ “${w[0]}” có bao nhiêu phần tử? (không kể dấu thanh)`, c, `Mỗi chữ cái chỉ viết một lần: {${w[1]}} – có ${c} phần tử.`, { inp: 0, min: 1 }); },
    () => { const a = ri(3, 9); return Q(`Tập hợp B = {x ∈ ℕ | x < ${a}} gồm những phần tử nào?`, `{${Array.from({ length: a }, (_, i) => i).join('; ')}}`, [`{${Array.from({ length: a - 1 }, (_, i) => i + 1).join('; ')}}`, `{${Array.from({ length: a + 1 }, (_, i) => i).join('; ')}}`, `{${Array.from({ length: a }, (_, i) => i + 1).join('; ')}}`], 'ℕ là tập hợp số tự nhiên, bắt đầu từ 0.'); },
    () => { const a = ri(3, 9); return Q(`Tập hợp C = {x ∈ ℕ* | x ≤ ${a}} có bao nhiêu phần tử?`, a, [a + 1, a - 1, a + 2], `ℕ* không có số 0: các phần tử là 1, 2, …, ${a}.`); },
  ], B(`
Các phần tử của một tập hợp được viết trong dấu ngoặc nào?|Dấu ngoặc nhọn { }|Dấu ngoặc tròn ( )|Dấu ngoặc vuông [ ]|Không cần dấu ngoặc # Ví dụ A = {1; 2; 3}.
Trong một tập hợp, mỗi phần tử được liệt kê mấy lần?|Một lần|Hai lần|Bao nhiêu lần cũng được|Không cần liệt kê # Mỗi phần tử liệt kê một lần, thứ tự tuỳ ý.
Tập hợp số tự nhiên khác 0 kí hiệu là gì?|ℕ*|ℕ|ℤ|ℚ # ℕ* = {1; 2; 3; …}.
Tập hợp các tháng chỉ có 28 hoặc 29 ngày là:|{tháng Hai}|{tháng Hai; tháng Tư}|{tháng Một}|Không có tháng nào # Chỉ tháng Hai có 28 hoặc 29 ngày.`)]);
  E(6, /^Phép nhân và phép chia số tự nhiên/, 'td_6_nhanchia', [[
    () => { const n = ri(3, 14), a = ri(25, 45), s = n * a + ri(1, a - 1); return W(`Một đoàn có ${f(s)} học sinh đi tham quan bằng xe ${a} chỗ (dành cho học sinh). Cần ít nhất bao nhiêu xe để chở hết số học sinh?`, n + 1, 'xe', [['Ta có:', `${s} : ${a} = ${n} (dư ${s - n * a})`], ['Số xe cần ít nhất là:', `${n} + 1 = ${n + 1} (xe)`]], 'Còn dư học sinh nên phải thêm 1 xe.', { w: [n] }); },
    () => { const g = ri(8, 25) * 1000, n = ri(12, 40), t = ri(5, 15) * 1000 + g; return W(`Cửa hàng nhập ${n} chiếc mũ, giá nhập ${f(g)} đồng một chiếc, bán ra ${f(t)} đồng một chiếc. Bán hết số mũ đó cửa hàng lãi bao nhiêu?`, n * (t - g), 'đồng', [['Mỗi chiếc mũ lãi số tiền là:', `${t} − ${g} = ${t - g} (đồng)`], ['Cửa hàng lãi số tiền là:', `${t - g} × ${n} = ${n * (t - g)} (đồng)`]]); },
    () => { const a = ri(12, 98), [x, y] = pick([[25, 4], [125, 8], [5, 20], [50, 2]]); return I(`Tính hợp lí: <b>${x} · ${a} · ${y}</b>`, x * y * a, `(${x} · ${y}) · ${a} = ${f(x * y)} · ${a} = ${f(x * y * a)}.`); },
    () => { const a = ri(23, 87), b = ri(11, 89); return I(`Tính hợp lí: <b>${a} · ${b} + ${a} · ${100 - b}</b>`, a * 100, `${a} · (${b} + ${100 - b}) = ${a} · 100 = ${f(a * 100)}.`); },
    () => { const b = ri(6, 40), q = ri(8, 60), r = ri(1, b - 1); return I(`Trong một phép chia có số chia là ${b}, thương là ${q}, số dư là ${r}. Tìm số bị chia.`, b * q + r, `a = b · q + r = ${b} · ${q} + ${r} = ${f(b * q + r)}.`, { w: [b * q, b * (q + r)] }); },
    () => { const b = ri(6, 30); return Q(`Trong phép chia một số tự nhiên cho ${b}, số dư lớn nhất có thể là bao nhiêu?`, b - 1, [b, b + 1, 0], 'Số dư luôn nhỏ hơn số chia.'); },
    () => { const a = ri(6, 40), b = ri(12, 60); return I(`Tìm x, biết: <b>${a} · x = ${f(a * b)}</b>`, b, `x = ${f(a * b)} : ${a} = ${b}.`); }]]);
  E(6, /^Luỹ thừa với số mũ tự nhiên/, 'td_6_luythua', [[
    () => { const a = ri(2, 9), n = ri(3, 6); return Q(`Viết gọn tích <b>${Array(n).fill(a).join(' · ')}</b> dưới dạng luỹ thừa:`, pw(a, n), [pw(n, a), `${a} · ${n}`, pw(a, n + 1)].filter(x => x !== pw(a, n)), `Có ${n} thừa số bằng ${a}.`); },
    () => { const a = ri(2, 12), x = ri(2, 9), y = ri(2, 9); return Q(`${pw(a, x)} · ${pw(a, y)} bằng luỹ thừa nào?`, pw(a, x + y), [pw(a, x * y), pw(a * a, x + y), pw(a, Math.abs(x - y) || 1)].filter(s => s !== pw(a, x + y)), 'Nhân hai luỹ thừa cùng cơ số: giữ nguyên cơ số, cộng các số mũ.'); },
    () => { const a = ri(2, 12), y = ri(2, 6), x = y + ri(2, 7); return Q(`${pw(a, x)} : ${pw(a, y)} bằng luỹ thừa nào?`, pw(a, x - y), [pw(a, x + y), pw(1, x - y), pw(a, x - y + 1)], 'Chia hai luỹ thừa cùng cơ số: giữ nguyên cơ số, trừ các số mũ.'); },
    () => { const [a, n] = pick([[2, 3], [2, 4], [2, 5], [3, 3], [3, 4], [4, 3], [5, 3], [2, 6], [10, 4]]); return Q(`Kết quả nào đúng với <b>${pw(a, n)}</b>?`, f(a ** n), [a * n, a + n, n ** a === a ** n ? a ** n + 1 : n ** a].map(f), `${pw(a, n)} = ${Array(n).fill(a).join(' · ')} = ${f(a ** n)}.`); },
    () => { const n = ri(3, 8); return W(`Một tế bào sau mỗi phút tách thành 2 tế bào. Từ 1 tế bào, sau ${n} phút có bao nhiêu tế bào?`, 2 ** n, 'tế bào', [[`Sau ${n} phút, số tế bào là:`, `2${sup(n)} = ${2 ** n} (tế bào)`]], 'Mỗi phút số tế bào gấp đôi.', { w: [2 * n] }); },
    () => { const x = ri(2, 6), a = pick([2, 3, 5]); return I(`Tìm số tự nhiên n, biết: <b>${a}<sup>n</sup> = ${f(a ** x)}</b>`, x, `${f(a ** x)} = ${pw(a, x)} nên n = ${x}.`, { min: 0 }); },
    () => { const [a, x, b, y] = pick([[2, 3, 3, 2], [2, 5, 5, 2], [3, 4, 4, 3], [2, 4, 4, 2], [2, 10, 10, 3]]); return Q(`So sánh: ${pw(a, x)} … ${pw(b, y)}`, a ** x > b ** y ? '>' : a ** x < b ** y ? '<' : '=', ['>', '<', '='], `${pw(a, x)} = ${f(a ** x)}; ${pw(b, y)} = ${f(b ** y)}.`); }]]);
  const gc = (a, b) => b ? gc(b, a % b) : a, lc = (a, b) => a * b / gc(a, b);
  const cop = (lo, hi) => { let a, b; do { a = ri(lo, hi); b = ri(lo, hi); } while (a === b || gc(a, b) > 1); return [a, b]; };
  E(6, /^Ước chung/, 'td_6_ucln', [[
    () => { const g = pick([4, 6, 8, 9, 12, 15]), [a, b] = cop(2, 7); return W(`Lớp 6A có ${g * a} bạn nam và ${g * b} bạn nữ... `.replace('Lớp 6A có', 'Khối 6 có').replace('... ', '. ') + 'Cô muốn chia đều số bạn nam và số bạn nữ vào các nhóm. Có thể chia được nhiều nhất bao nhiêu nhóm?', g, 'nhóm', [['Số nhóm nhiều nhất là:', `ƯCLN(${g * a}; ${g * b}) = ${g} (nhóm)`]], `Mỗi nhóm có ${a} nam và ${b} nữ.`); },
    () => { const g = ri(3, 12), [a, b] = cop(3, 9), l = Math.max(a, b), s = Math.min(a, b); return W(`Một mảnh đất hình chữ nhật dài ${g * l} m, rộng ${g * s} m được chia thành các ô vuông bằng nhau có cạnh là số tự nhiên (m). Cạnh ô vuông lớn nhất là bao nhiêu?`, g, 'm', [['Cạnh ô vuông lớn nhất là:', `ƯCLN(${g * l}; ${g * s}) = ${g} (m)`]]); },
    () => { const [a, b] = cop(4, 25), w = [[a * 2, b * 2], [a * 3, b * 3], [a * 5, b * 5]]; return Q('Hai số nào là hai số <b>nguyên tố cùng nhau</b>?', `${a} và ${b}`, w.map(x => x.join(' và ')), `ƯCLN(${a}; ${b}) = 1.`); },
    () => { const g = pick([6, 8, 10, 12]), [a, b] = cop(2, 7), U = Array.from({ length: g }, (_, i) => i + 1).filter(x => g % x === 0); return Q(`Biết ƯCLN(${g * a}; ${g * b}) = ${g}. Tập hợp các ước chung của hai số là:`, `{${U.join('; ')}}`, [`{${U.slice(1).join('; ')}}`, `{${U.slice(0, -1).join('; ')}}`, `{${[...U, g * 2].join('; ')}}`], 'Ước chung của hai số là các ước của ƯCLN.'); },
    () => { const g = ri(3, 12), k = ri(2, 9); return I(`Tìm ƯCLN(${g}; ${g * k}).`, g, `${g * k} chia hết cho ${g} nên ƯCLN là ${g}.`, { min: 1, w: [g * k, 1] }); },
    () => { const g = pick([2, 3, 4, 5, 6, 8]), [a, b] = cop(2, 9), n = Math.min(a, b), d = Math.max(a, b); return Q(`Rút gọn phân số ${F(n * g, d * g)} về phân số tối giản:`, F(n, d), [F(n + 1, d + 1), F(n, d + 1), F(n + 1, d)], `Chia cả tử và mẫu cho ƯCLN(${n * g}; ${d * g}) = ${g}.`); }]]);
  E(6, /^Bội chung/, 'td_6_bcnn', [[
    () => { const [a, b] = pick([[6, 8], [8, 12], [10, 12], [6, 10], [9, 12], [10, 15], [4, 6], [12, 15]]), [x, y] = two(), v = lc(a, b); return W(`${x} cứ ${a} ngày trực nhật một lần, ${y} cứ ${b} ngày trực nhật một lần. Hôm nay hai bạn cùng trực. Sau ít nhất bao nhiêu ngày hai bạn lại cùng trực?`, v, 'ngày', [['Số ngày ít nhất là:', `BCNN(${a}; ${b}) = ${v} (ngày)`]], '', { w: [a * b, a + b] }); },
    () => { const [a, b] = pick([[8, 10], [10, 12], [8, 12], [9, 12], [6, 9]]), v = lc(a, b), k = ri(1, 2), lo = v * k + 1 - ri(5, v - 3) > 0 ? v * k - ri(3, Math.floor(v / 2)) : 1; return W(`Số học sinh khối 6 khi xếp hàng ${a} hay hàng ${b} đều vừa đủ. Biết số học sinh trong khoảng từ ${v * (k + 1) - 10} đến ${v * (k + 1) + 10}. Tính số học sinh.`, v * (k + 1), 'học sinh', [['Số học sinh là bội chung của hai số, trong đó:', `BCNN(${a}; ${b}) = ${v}`], ['Trong khoảng đã cho, số học sinh là:', `${v} × ${k + 1} = ${v * (k + 1)} (học sinh)`]]); },
    () => { const [a, b] = pick([[4, 6], [6, 8], [9, 6], [10, 15], [12, 8], [6, 10]]), v = lc(a, b); return I(`Mẫu số chung nhỏ nhất của ${F(1, a)} và ${F(5, b)} là bao nhiêu?`, v, `BCNN(${a}; ${b}) = ${v}.`, { min: 1, w: [a * b] }); },
    () => { const [a, b] = pick([[4, 6], [6, 8], [9, 6], [10, 15], [12, 8]]), v = lc(a, b); return Q(`Số nào là <b>bội chung</b> của ${a} và ${b}?`, v * 2, [v + a, v * 2 + b, a + b].filter(x => x % a || x % b), `Bội chung của ${a} và ${b} là bội của BCNN(${a}; ${b}) = ${v}.`); },
    () => { const [a, b] = cop(3, 12); return I(`Hai số ${a} và ${b} nguyên tố cùng nhau. BCNN(${a}; ${b}) = ?`, a * b, `Hai số nguyên tố cùng nhau thì BCNN là tích của chúng: ${a} · ${b} = ${a * b}.`, { min: 1, w: [a + b] }); },
    () => { const a = ri(3, 12), k = ri(2, 8); return I(`${a * k} chia hết cho ${a}. BCNN(${a}; ${a * k}) = ?`, a * k, 'Số lớn chia hết cho số nhỏ thì BCNN là số lớn.', { min: 1, w: [a, a * a * k] }); }]]);
  E(6, /^Phép cộng và phép trừ số nguyên/, 'td_6_congnguyen', [[
    () => { const a = -ri(1, 9), b = ri(3, 14); return W(`Buổi sáng nhiệt độ ở Mẫu Sơn là ${m(a)} °C, đến trưa tăng thêm ${b} °C. Nhiệt độ buổi trưa là bao nhiêu?`, a + b, '°C', [['Nhiệt độ buổi trưa là:', `${m(a)} + ${b} = ${m(a + b)} (°C)`]], '', { w: [b - a, a - b] }); },
    () => { const a = -ri(20, 90), b = ri(5, 40), up = Math.random() < .5; return W(`Tàu ngầm đang ở độ cao ${m(a)} m so với mực nước biển, tàu ${up ? 'nổi lên' : 'lặn xuống'} thêm ${b} m. Độ cao mới của tàu là bao nhiêu?`, up ? a + b : a - b, 'm', [['Độ cao mới của tàu là:', `${m(a)} ${up ? '+' : '−'} ${b} = ${m(up ? a + b : a - b)} (m)`]], '', { w: [up ? a - b : a + b] }); },
    () => { const a = ri(100, 900) * 1000, b = ri(100, 900) * 1000; return a === b ? null : W(`Một người có ${f(a)} đồng trong tài khoản, đã chi ${f(b)} đồng (được phép ghi nợ). Số dư tài khoản khi đó là bao nhiêu?`, a - b, 'đồng', [['Số dư tài khoản là:', `${f(a)} − ${f(b)} = ${m(a - b)} (đồng)`]], a < b ? 'Số âm nghĩa là đang nợ.' : '', { w: [b - a, a + b, -(a + b)] }); },
    () => { const a = ri(-9, -1), b = ri(1, 9); return I(`Chênh lệch nhiệt độ giữa ${b} °C và ${m(a)} °C là bao nhiêu độ?`, b - a, `${b} − ${neg(a)} = ${b} + ${-a} = ${b - a}.`, { w: [b + a], u: '°C' }); }]]);
  E(6, /^Quy tắc dấu ngoặc/, 'td_6_ngoac', [[
    () => { const [a, b, c] = [ri(10, 90), ri(10, 90), ri(10, 90)]; return b === c ? null : Q(`Bỏ dấu ngoặc: <b>${a} − (${b} − ${c})</b>`, `${a} − ${b} + ${c}`, [`${a} − ${b} − ${c}`, `${a} + ${b} − ${c}`, `${a} + ${b} + ${c}`], 'Trước ngoặc có dấu “−”: đổi dấu các số hạng trong ngoặc.'); },
    () => { const [a, b, c] = [ri(10, 90), ri(10, 90), ri(10, 90)]; return b === c ? null : Q(`Bỏ dấu ngoặc: <b>${a} + (−${b} + ${c})</b>`, `${a} − ${b} + ${c}`, [`${a} + ${b} − ${c}`, `${a} − ${b} − ${c}`, `${a} + ${b} + ${c}`], 'Trước ngoặc có dấu “+”: giữ nguyên dấu các số hạng trong ngoặc.'); },
    () => { const a = ri(120, 900), b = ri(11, 99); return I(`Tính hợp lí: <b>${a} − (${a} − ${b})</b>`, b, `${a} − ${a} + ${b} = ${b}.`, { w: [-b, 2 * a - b] }); },
    () => { const a = ri(120, 900), b = ri(11, 99), c = ri(11, 99); return I(`Tính hợp lí: <b>(${a} + ${b}) − (${a} − ${c})</b>`, b + c, `${a} + ${b} − ${a} + ${c} = ${b} + ${c} = ${b + c}.`, { w: [b - c] }); },
    () => { const a = ri(11, 80), b = ri(11, 80), c = ri(1, 9), n = nm(); return Q(`${n} viết: ${a} − (${b} + ${c}) = ${a} − ${b} + ${c}. ${n} sai ở đâu?`, `Chưa đổi dấu của ${c}`, [`Chưa đổi dấu của ${b}`, `Đổi dấu sai số ${a}`, 'Bạn viết đúng'], `Viết đúng: ${a} − ${b} − ${c}.`); }]]);
  E(6, /^Phép nhân số nguyên/, 'td_6_nhannguyen', [[
    () => { const d = ri(5, 12), s = ri(2, 4), x = d, y = ri(1, 9), t = x * 5 - y * s; return W(`Một cuộc thi có 20 câu: mỗi câu đúng được 5 điểm, mỗi câu sai bị −${s} điểm, bỏ qua được 0 điểm. Bạn ${nm()} đúng ${x} câu, sai ${y} câu. Bạn được bao nhiêu điểm?`, t, 'điểm', [['Số điểm của bạn là:', `${x} · 5 + ${y} · (−${s}) = ${m(t)} (điểm)`]], '', { w: [x * 5 + y * s] }); },
    () => { const a = ri(2, 6), n = ri(3, 9); return W(`Nhiệt độ trong kho lạnh mỗi giờ giảm ${a} °C. Sau ${n} giờ nhiệt độ thay đổi bao nhiêu độ? (giảm ghi số âm)`, -a * n, '°C', [['Nhiệt độ thay đổi là:', `(−${a}) · ${n} = −${a * n} (°C)`]], '', { w: [a * n] }); },
    () => { const a = ri(11, 60), b = ri(11, 89); return I(`Tính hợp lí: <b>(−${a}) · ${b} + (−${a}) · ${100 - b}</b>`, -a * 100, `(−${a}) · (${b} + ${100 - b}) = −${f(a * 100)}.`, { w: [a * 100] }); },
    () => { const k = ri(2, 5), e = k % 2 === 0; return Q(`Tích của ${k} số nguyên âm là số gì?`, e ? 'Số nguyên dương' : 'Số nguyên âm', ['Số nguyên dương', 'Số nguyên âm', 'Số 0'], `Có ${k} thừa số âm (${e ? 'số chẵn' : 'số lẻ'} thừa số) nên tích ${e ? 'dương' : 'âm'}.`); },
    () => { const a = ri(2, 12), b = ri(2, 12); return I(`Tìm số nguyên x, biết: <b>−${a} · x = ${a * b}</b>`, -b, `x = ${a * b} : (−${a}) = −${b}.`, { w: [b] }); }]]);
  const pq = (hi = 9) => { const d = ri(3, hi); let n; do n = ri(1, d - 1); while (gc(n, d) > 1); return [n, d]; };
  E(6, /^Mở rộng khái niệm phân số/, 'td_6_psbn', [[
    () => { const [n, d] = pq(), k = ri(2, 6); return I(`Tìm số nguyên x, biết: <span class="fr"><b>x</b><b>${d * k}</b></span> = −${F(n, d)}`, -n * k, `x = −${n} · ${k} = −${n * k}.`, { w: [n * k] }); },
    () => { const [n, d] = pq(); return Q(`Phân số −${F(n, d)} bằng phân số nào?`, `<span class="fr"><b>${n}</b><b>−${d}</b></span>`, [F(n, d), `<span class="fr"><b>−${n}</b><b>−${d}</b></span>`, `−${F(d, n)}`], 'Đổi dấu cả tử và mẫu thì được phân số bằng nó.'); },
    () => { const [a, b] = pq(), k = ri(2, 5), ok = Math.random() < .5, c = a * k + (ok ? 0 : 1); return Q(`Hai phân số ${F(a, b)} và ${F(c, b * k)} có bằng nhau không?`, ok ? 'Có' : 'Không', ['Có', 'Không'], `So sánh tích chéo: ${a} · ${b * k} = ${a * b * k}; ${b} · ${c} = ${b * c}.`); },
    () => { const a = -ri(1, 9), b = ri(2, 9); return -a === b ? null : Q(`Thương của phép chia ${m(a)} : ${b} viết dưới dạng phân số là:`, `<span class="fr"><b>${m(a)}</b><b>${b}</b></span>`, [`<span class="fr"><b>${b}</b><b>${m(a)}</b></span>`, F(-a, b), `<span class="fr"><b>${m(a)}</b><b>−${b}</b></span>`], 'Số bị chia là tử số, số chia là mẫu số.'); }]]);
  E(6, /^So sánh phân số\. Hỗn số/, 'td_6_ss', [[
    () => { const d = ri(5, 12), a = ri(1, d - 1), b = ri(1, d - 1); return a === b ? null : Q(`So sánh: −${F(a, d)} … −${F(b, d)}`, -a > -b ? '>' : '<', ['>', '<', '='], `Cùng mẫu dương: so sánh hai tử −${a} và −${b}.`); },
    () => { const [x, y] = two(), [a, b] = pick([[[2, 3], [3, 5]], [[3, 4], [5, 6]], [[1, 2], [4, 7]], [[5, 8], [7, 12]]]), w = a[0] / a[1] > b[0] / b[1] ? x : y; return Q(`${x} đọc được ${F(...a)} quyển sách, ${y} đọc được ${F(...b)} quyển sách đó. Ai đọc được nhiều hơn?`, w, [w === x ? y : x, 'Bằng nhau'], `Quy đồng: ${F(a[0] * b[1], a[1] * b[1])} và ${F(b[0] * a[1], a[1] * b[1])}.`); },
    () => { const q = ri(1, 6), [n, d] = pq(); return Q(`Viết hỗn số ${q} ${F(n, d)} dưới dạng phân số:`, F(q * d + n, d), [F(q * n + d, d), F(q + n, d), F(q * d * n, d)].filter(x => x !== F(q * d + n, d)), `${q} · ${d} + ${n} = ${q * d + n}.`); },
    () => { const [n, d] = pq(12); return Q(`Số nào lớn nhất?`, F(d + 1, d), [F(n, d), `−${F(n, d)}`, '0'], `${F(d + 1, d)} > 1, còn ${F(n, d)} < 1.`); }]]);
  E(6, /^Phép cộng và phép trừ phân số/, 'td_6_cps', [[
    () => { const [a, b] = pick([[[1, 4], [2, 5]], [[1, 3], [1, 4]], [[2, 7], [1, 3]], [[3, 8], [1, 6]]]), n = a[0] * b[1] + b[0] * a[1], d = a[1] * b[1]; return Q(`Ngày đầu một đội làm được ${F(...a)} công việc, ngày thứ hai làm được ${F(...b)} công việc. Đội còn phải làm bao nhiêu phần công việc?`, Fr(d - n, d), [Fr(n, d), Fr(d - n + 1, d), F(a[0] + b[0], a[1] + b[1])], `1 − ${F(...a)} − ${F(...b)} = ${Fr(d - n, d)}.`); },
    () => { const [n, d] = pq(); return Q(`Số đối của −${F(n, d)} là:`, F(n, d), [`−${F(d, n)}`, `−${F(n, d)}`, F(d, n)], 'Hai số đối nhau có tổng bằng 0.'); },
    () => { const [n, d] = pq(), a = ri(1, 9), b = ri(a + 1, 15); return gc(a, b) > 1 ? null : Q(`Tính hợp lí: ${F(n, d)} + ${F(a, b)} + ${F(d - n, d)}`, F(a + b, b), [F(a, b), F(a + 1, b), F(b - a, b)].filter(x => x !== F(a + b, b)), `(${F(n, d)} + ${F(d - n, d)}) + ${F(a, b)} = 1 + ${F(a, b)} = ${F(a + b, b)}.`); },
    () => { const [n, d] = pq(), k = ri(1, d - 1); return k === n ? null : Q(`Tìm x, biết: x + ${F(k, d)} = ${F(n, d)}`, Fr(n - k, d), [Fr(n + k, d), Fr(k - n, d), Fr(n - k + d, d)], `x = ${F(n, d)} − ${F(k, d)} = ${Fr(n - k, d)}.`); }]]);
  E(6, /^Phép nhân và phép chia phân số/, 'td_6_nps', [[
    () => { const [n, d] = pq(); return Q(`Phân số nghịch đảo của −${F(n, d)} là:`, `−${Fr(d, n)}`, [Fr(d, n), F(n, d), `−${F(n, d)}`], 'Hai số nghịch đảo có tích bằng 1.'); },
    () => { const v = ri(8, 40) / 2, k = pick([[3, 4], [1, 2], [2, 5], [4, 5]]), S = r2(v * k[0] / k[1]); return W(`Một người đi xe đạp với vận tốc ${f(v)} km/h trong ${F(...k)} giờ. Quãng đường đi được là bao nhiêu ki-lô-mét?`, S, 'km', [['Quãng đường đi được là:', `${f(v)} · ${F(...k)} = ${f(S)} (km)`]]); },
    () => { const [n, d] = pq(), k = ri(2, 8); return Q(`Một tấm vải dài ${k * n} m, may mỗi chiếc khăn hết ${F(n, d)} m. May được bao nhiêu chiếc khăn?`, k * d, [k * n, k * d + 1, k + d].filter(x => x !== k * d), `${k * n} : ${F(n, d)} = ${k * n} · ${F(d, n)} = ${k * d} (chiếc).`); },
    () => { const [n, d] = pq(), a = ri(2, 7), b = ri(a + 1, 12); return Q(`Tính hợp lí: ${F(a, b)} · ${F(n, d)} + ${F(a, b)} · ${F(d - n, d)}`, Fr(a, b), [Fr(2 * a, b), Fr(a * n, b * d), Fr(a + 1, b)], `${F(a, b)} · (${F(n, d)} + ${F(d - n, d)}) = ${F(a, b)} · 1.`); }]]);
  E(6, /^Hai bài toán về phân số/, 'td_6_haibt', [[
    () => { const [n, d] = pq(8), k = ri(5, 12); return W(`Lớp 6A có ${d * k} học sinh... `.replace('... ', ', ') + `trong đó ${F(n, d)} số học sinh tham gia câu lạc bộ. Có bao nhiêu học sinh tham gia câu lạc bộ?`, n * k, 'học sinh', [['Số học sinh tham gia câu lạc bộ là:', `${d * k} · ${F(n, d)} = ${n * k} (học sinh)`]]); },
    () => { const [n, d] = pq(8), k = ri(4, 15); return W(`${F(n, d)} số trang của một quyển sách là ${n * k} trang. Quyển sách có bao nhiêu trang?`, d * k, 'trang', [['Số trang của quyển sách là:', `${n * k} : ${F(n, d)} = ${d * k} (trang)`]], 'Biết giá trị một phân số của số đó: lấy giá trị chia cho phân số.', { w: [r2(n * k * n / d)] }); },
    () => { const [n, d] = pq(6), k = ri(20, 60) * 1000; return W(`${nm()} đã tiêu ${F(n, d)} số tiền mang theo, còn lại ${f((d - n) * k)} đồng. Lúc đầu bạn mang bao nhiêu tiền?`, d * k, 'đồng', [['Số tiền còn lại chiếm số phần là:', `1 − ${F(n, d)} = ${F(d - n, d)}`], ['Số tiền mang theo lúc đầu là:', `${f((d - n) * k)} : ${F(d - n, d)} = ${f(d * k)} (đồng)`]]); },
    () => { const [n, d] = pq(8), k = ri(3, 15); return I(`Tìm một số, biết ${F(n, d)} của số đó bằng ${n * k}.`, d * k, `${n * k} : ${F(n, d)} = ${n * k} · ${F(d, n)} = ${d * k}.`); }]]);
  E(6, /^Số thập phân$|^Tính toán với số thập phân/, 'td_6_stp', [[
    () => { const a = ri(11, 99) / 10; return Q(`Số đối của −${f(a)} là:`, f(a), [`−${f(a)}`, f(r2(1 + a)), '0'], 'Hai số đối nhau có tổng bằng 0.'); },
    () => { const a = ri(101, 999), k = pick([10, 100]); return Q(`Viết phân số thập phân −${F(a, k)} dưới dạng số thập phân:`, `−${f(a / k)}`, [`−${f(a / k / 10)}`, f(a / k), `−${f(a / k * 10)}`], `Mẫu ${k} có ${String(k).length - 1} chữ số 0 nên phần thập phân có ${String(k).length - 1} chữ số.`); },
    () => { const a = ri(11, 99) / 10, b = ri(11, 99) / 10; return a === b ? null : Q(`So sánh: −${f(a)} … −${f(b)}`, a < b ? '>' : '<', ['>', '<', '='], 'Với hai số âm, số nào có số đối nhỏ hơn thì lớn hơn.'); },
    () => { const g = ri(12, 45) / 2 * 1, k = ri(12, 48) / 10, t = r2(g * k); return W(`Mỗi ki-lô-gam cam giá ${f(g)} nghìn đồng. Mua ${f(k)} kg cam hết bao nhiêu nghìn đồng?`, t, 'nghìn đồng', [['Số tiền mua cam là:', `${f(g)} · ${f(k)} = ${f(t)} (nghìn đồng)`]]); },
    () => { const a = ri(11, 95) / 10, b = ri(11, 95) / 10; return I(`Tính hợp lí: <b>${f(a)} · ${f(b)} + ${f(a)} · ${f(r2(10 - b))}</b>`, r2(a * 10), `${f(a)} · (${f(b)} + ${f(r2(10 - b))}) = ${f(a)} · 10 = ${f(r2(a * 10))}.`, { inp: .3 }); },
    () => { const a = -ri(11, 60) / 10, b = ri(11, 80) / 10; return Q(`Tính: (${m(a)}) + ${f(b)}`, m(r2(a + b)), [m(r2(a - b)), m(r2(b - a)), m(r2(a + b + 1))], 'Hai số khác dấu: lấy số có phần số lớn hơn trừ số nhỏ hơn, giữ dấu của số có phần số lớn hơn.'); }]]);
  E(6, /^Làm tròn và ước lượng/, 'td_6_tron', [[
    () => { const a = ri(1111, 9999) / 100, b = ri(1111, 9999) / 100; return I(`Ước lượng <b>${f(a)} + ${f(b)}</b> bằng cách làm tròn mỗi số đến hàng đơn vị rồi cộng.`, Math.round(a) + Math.round(b), `${Math.round(a)} + ${Math.round(b)} = ${Math.round(a) + Math.round(b)}.`); },
    () => { const g = ri(18, 95) * 1000 + pick([200, 500, 900]), n = ri(3, 8), r = Math.ceil(g / 1000) * 1000; return Q(`Một quyển sách giá ${f(g)} đồng. Muốn mua ${n} quyển, mang theo ít nhất khoảng bao nhiêu tiền là đủ (làm tròn giá lên hàng nghìn)?`, f(r * n) + ' đồng', [f((r - 1000) * n) + ' đồng', f(r * (n - 1)) + ' đồng', f(r * n / 2) + ' đồng'], `Làm tròn lên ${f(r)} đồng: ${f(r)} · ${n} = ${f(r * n)}.`); },
    () => { const a = ri(1, 9) + ri(101, 999) / 1000; const r = +(Math.round(a * 100) / 100).toFixed(2); return I(`Làm tròn ${f(a)} đến hàng phần trăm.`, r, `Nhìn chữ số hàng phần nghìn: từ 5 trở lên thì cộng 1 vào hàng phần trăm.`, { inp: .3, w: [r2(r + .01), r2(r - .01), +a.toFixed(1)] }); }]]);
  E(6, /^Một số bài toán về tỉ số/, 'td_6_tiso', [[
    () => { const p = pick([10, 20, 25, 30, 40]), g = ri(5, 40) * 20000, v = g * (100 - p) / 100; return W(`Một chiếc áo giá ${f(g)} đồng được giảm giá ${p}%. Giá sau khi giảm là bao nhiêu?`, v, 'đồng', [['Số tiền được giảm là:', `${f(g)} · ${p}% = ${f(g - v)} (đồng)`], ['Giá sau khi giảm là:', `${f(g)} − ${f(g - v)} = ${f(v)} (đồng)`]], '', { w: [g - v] }); },
    () => { const p = pick([20, 25, 40, 60, 75, 80]), n = ri(2, 12) * 20, v = n * p / 100; return W(`Trường có ${n} học sinh lớp 6, trong đó ${p}% biết bơi. Có bao nhiêu học sinh lớp 6 biết bơi?`, v, 'học sinh', [['Số học sinh biết bơi là:', `${n} · ${p}% = ${v} (học sinh)`]]); },
    () => { const p = pick([20, 25, 40, 50, 80]), v = ri(2, 20) * p / 5; return I(`Tìm một số, biết ${p}% của số đó là ${v}.`, r2(v * 100 / p), `${v} : ${p}% = ${v} · 100 : ${p} = ${f(r2(v * 100 / p))}.`); },
    () => { const s = pick([1000, 10000, 100000]), cm = ri(2, 12); return I(`Trên bản đồ tỉ lệ 1 : ${f(s)}, hai điểm cách nhau ${cm} cm. Khoảng cách thực tế là bao nhiêu mét?`, cm * s / 100, `${cm} · ${f(s)} = ${f(cm * s)} (cm) = ${f(cm * s / 100)} (m).`, { u: 'm' }); }]]);
  E(6, /^Điểm và đường thẳng|^Điểm nằm giữa hai điểm/, 'td_6_diem', [B(`
Qua hai điểm phân biệt A và B, vẽ được mấy đường thẳng?|1|2|Vô số|0 # Có một và chỉ một đường thẳng đi qua hai điểm phân biệt.
Qua một điểm A cho trước, vẽ được mấy đường thẳng?|Vô số|1|2|3 # Mỗi hướng cho một đường thẳng.
Hai đường thẳng phân biệt có nhiều nhất mấy điểm chung?|1|2|0|Vô số # Nếu có 2 điểm chung thì chúng trùng nhau.
Hai đường thẳng không có điểm chung thì:|Song song với nhau|Cắt nhau|Trùng nhau|Vuông góc với nhau # Hai đường thẳng song song không có điểm chung.
Hai đường thẳng cắt nhau có mấy điểm chung?|Đúng 1 điểm|2 điểm|Không có điểm nào|Vô số điểm # Điểm chung gọi là giao điểm.
Điểm A nằm trên đường thẳng d kí hiệu là:|A ∈ d|A ∉ d|d ∈ A|A = d # Đọc là “A thuộc d”.
Điểm O nằm trên đường thẳng xy tạo thành mấy tia gốc O?|2 tia|1 tia|3 tia|4 tia # Hai tia Ox và Oy đối nhau.
Tia AB có gốc là điểm nào?|Điểm A|Điểm B|Cả A và B|Không có gốc # Tia AB bắt đầu từ A, đi qua B và kéo dài mãi.
Hai tia đối nhau là hai tia thế nào?|Chung gốc và tạo thành một đường thẳng|Chung gốc bất kì|Không có điểm chung|Song song với nhau # Ví dụ Ox và Oy với O nằm trên đường thẳng xy.
M nằm giữa A và B. Tia MA và tia MB là hai tia gì?|Đối nhau|Trùng nhau|Song song|Vuông góc # M là gốc chung, A và B ở hai phía.
M nằm giữa A và B. Tia AM và tia AB là hai tia gì?|Trùng nhau|Đối nhau|Song song|Không chung gốc # Cùng gốc A và cùng hướng.
Trong ba điểm thẳng hàng, có mấy điểm nằm giữa hai điểm còn lại?|Đúng 1 điểm|2 điểm|3 điểm|Không có điểm nào # Luôn có một và chỉ một điểm nằm giữa.`), [
    () => { const n = ri(4, 8), v = n * (n - 1) / 2; return I(`Cho ${n} điểm, trong đó không có ba điểm nào thẳng hàng. Cứ qua hai điểm vẽ một đường thẳng. Vẽ được bao nhiêu đường thẳng?`, v, `Mỗi điểm nối với ${n - 1} điểm còn lại, mỗi đường thẳng tính 2 lần: ${n} · ${n - 1} : 2 = ${v}.`, { min: 1, w: [n * (n - 1), n] }); }]]);
  E(6, /^Đoạn thẳng\. Độ dài/, 'td_6_doan', [[
    () => { const a = ri(2, 12), b = ri(2, 12); return I(`Điểm M nằm giữa A và B, AM = ${a} cm, MB = ${b} cm. Tính AB.`, a + b, `AB = AM + MB = ${a} + ${b} = ${a + b} (cm).`, { u: 'cm', w: [Math.abs(a - b)] }); },
    () => { const a = ri(2, 12), b = ri(2, 12); return I(`Điểm N nằm giữa C và D, CD = ${a + b} cm, CN = ${a} cm. Tính ND.`, b, `ND = CD − CN = ${a + b} − ${a} = ${b} (cm).`, { u: 'cm' }); },
    () => { const a = ri(3, 8), b = a + ri(1, 5); return Q(`Trên tia Ox lấy A, B sao cho OA = ${a} cm, OB = ${b} cm. Điểm nào nằm giữa hai điểm còn lại?`, 'Điểm A', ['Điểm B', 'Điểm O', 'Không có điểm nào'], `OA < OB (${a} < ${b}) nên A nằm giữa O và B.`); },
    () => { const n = ri(4, 7), v = n * (n - 1) / 2; return I(`Trên một đường thẳng có ${n} điểm. Có bao nhiêu đoạn thẳng tạo thành từ các điểm đó?`, v, `${n} · ${n - 1} : 2 = ${v} (đoạn thẳng).`, { min: 1, w: [n - 1, n] }); },
    () => { const a = ri(150, 600), b = ri(150, 600); return W(`Nhà ${nm()}, trường học và thư viện nằm trên một đường thẳng, trường học ở giữa. Từ nhà đến trường ${a} m, từ trường đến thư viện ${b} m. Từ nhà đến thư viện dài bao nhiêu mét?`, a + b, 'm', [['Quãng đường từ nhà đến thư viện dài là:', `${a} + ${b} = ${a + b} (m)`]]); }]]);
  E(6, /^Trung điểm của đoạn thẳng/, 'td_6_trung', [[
    () => { const a = ri(3, 20); return I(`M là trung điểm của AB, AM = ${a} cm. Tính AB.`, 2 * a, `AB = 2 · AM = ${2 * a} (cm).`, { u: 'cm', w: [a] }); },
    () => { const a = ri(2, 9) * 4; return I(`Đoạn AB = ${a} cm, M là trung điểm của AB, N là trung điểm của AM. Tính AN.`, a / 4, `AM = ${a} : 2 = ${a / 2}; AN = ${a / 2} : 2 = ${a / 4} (cm).`, { u: 'cm', w: [a / 2] }); },
    () => { const a = ri(2, 8); return Q(`Trên tia Ox lấy A, B sao cho OA = ${a} cm, OB = ${2 * a} cm. Khẳng định nào đúng?`, 'A là trung điểm của OB', ['B là trung điểm của OA', 'O là trung điểm của AB', 'Không có trung điểm'], `A nằm giữa O và B, AB = ${2 * a} − ${a} = ${a} = OA.`); },
    () => { const a = ri(20, 90) * 2; return W(`Hai cột cờ cách nhau ${a} m. Người ta trồng một cây ở chính giữa hai cột. Cây cách mỗi cột bao nhiêu mét?`, a / 2, 'm', [['Khoảng cách từ cây đến mỗi cột là:', `${a} : 2 = ${a / 2} (m)`]]); },
  ], B(`
M là trung điểm của AB khi nào?|M nằm giữa A, B và MA = MB|MA = MB|M nằm giữa A và B|MA + MB = 2 · AB # Cần đủ hai điều kiện.
Mỗi đoạn thẳng có mấy trung điểm?|1|2|Vô số|0 # Mỗi đoạn thẳng chỉ có một trung điểm.
MA = MB nhưng M không nằm trên đoạn AB thì M có là trung điểm của AB không?|Không|Có|Chỉ khi AB dài hơn MA # Trung điểm phải nằm trên đoạn thẳng.`)]);
  E(6, /^Góc$|^Số đo góc/, 'td_6_goc', [[
    () => { const [h, d] = pick([[1, 30], [2, 60], [3, 90], [4, 120], [5, 150], [6, 180], [9, 90], [10, 60]]); return I(`Lúc ${h} giờ đúng, góc (không quá 180°) tạo bởi kim giờ và kim phút là bao nhiêu độ?`, d, `Mỗi khoảng giữa hai số cách nhau 30°: ${d}°.`, { u: '°', art: clockSVG(h, 0) }); },
    () => { const a = ri(20, 80); return I(`Tia OM nằm trong góc xOy = ${a + 60}°, góc xOM = ${a}°. Tính góc MOy.`, 60, `${a + 60}° − ${a}° = 60°.`, { u: '°', inp: 0, w: [a, a + 60, 120] }); },
    () => { const n = ri(3, 6), v = n * (n - 1) / 2; return I(`Có ${n} tia chung gốc O, không có hai tia nào trùng nhau. Có bao nhiêu góc đỉnh O?`, v, `${n} · ${n - 1} : 2 = ${v} (góc).`, { min: 1, w: [n, n - 1] }); },
  ], B(`
Góc xOy có đỉnh là điểm nào?|O|x|y|Không có đỉnh # Chữ viết ở giữa là đỉnh.
Hai cạnh của góc ABC là:|Tia BA và tia BC|Tia AB và tia AC|Đoạn AC|Tia CA và tia CB # Đỉnh là B nên hai cạnh là hai tia gốc B.
Góc bẹt có hai cạnh là hai tia gì?|Đối nhau|Trùng nhau|Vuông góc|Song song # Số đo góc bẹt bằng 180°.
Góc lớn hơn 90° và nhỏ hơn 180° là góc gì?|Góc tù|Góc nhọn|Góc vuông|Góc bẹt # Góc tù: từ trên 90° đến dưới 180°.
Hai góc có số đo bằng nhau thì:|Bằng nhau|Bù nhau|Chung đỉnh|Chung cạnh # So sánh hai góc bằng cách so sánh số đo.
Góc 35° và góc 53°, góc nào lớn hơn?|Góc 53°|Góc 35°|Bằng nhau # So sánh số đo: 53 > 35.`)]);
  const thu = (n, k) => { const L = Array.from({ length: n }, () => ri(1, k)); return L; };
  E(6, /^Bảng thống kê và biểu đồ tranh|^Biểu đồ cột$/, 'td_6_bang', [[
    () => { const k = pick([5, 10]), a = ri(3, 8); return W(`Trong biểu đồ tranh, mỗi biểu tượng 🚲 ứng với ${k} xe đạp. Lớp 6A có ${a} biểu tượng 🚲. Lớp 6A có bao nhiêu xe đạp?`, a * k, 'xe', [['Số xe đạp của lớp 6A là:', `${a} × ${k} = ${a * k} (xe)`]], '', { w: [a] }); },
    () => { const k = pick([4, 10]), a = ri(3, 8); return I(`Trong biểu đồ tranh, mỗi biểu tượng 🍎 ứng với ${k} học sinh thích táo. Có ${a * k + k / 2} học sinh thích táo thì cần vẽ bao nhiêu biểu tượng? (nửa biểu tượng tính 0,5)`, a + .5, `${a * k + k / 2} : ${k} = ${f(a + .5)}.`, { inp: 0, w: [a, a + 1] }); },
    () => { const L = sample(['Bóng đá', 'Cầu lông', 'Bơi', 'Cờ vua'], 3), v = sample([5, 7, 8, 9, 11, 12, 14], 3), s = v[0] + v[1] + v[2]; return Q(`Môn thể thao yêu thích: ${L.map((x, i) => `${x} ${v[i]} bạn`).join(', ')}. Khẳng định nào đúng?`, `Có tất cả ${s} bạn được hỏi`, [`Có tất cả ${s + 2} bạn được hỏi`, `${L[v.indexOf(Math.min(...v))]} được yêu thích nhất`, `${L[v.indexOf(Math.max(...v))]} ít bạn thích nhất`], `${v.join(' + ')} = ${s}.`); }]]);
  E(6, /^Kết quả có thể và sự kiện/, 'td_6_ketqua', [[
    () => { const C = sample(['đỏ', 'xanh', 'vàng', 'trắng', 'tím'], 3); return Q(`Hộp có các quả bóng màu ${C.join(', ')}. Lấy ngẫu nhiên 1 quả. Tập hợp các kết quả có thể (về màu) là:`, `{${C.join('; ')}}`, [`{${C.slice(0, 2).join('; ')}}`, `{${C[0]}}`, `{1; 2; 3}`], 'Liệt kê đủ các màu có thể lấy được.'); },
    () => { const k = ri(1, 5); return Q(`Gieo một con xúc xắc. Sự kiện “số chấm lớn hơn ${k}” xảy ra khi nào?`, `Số chấm là ${Array.from({ length: 6 - k }, (_, i) => k + 1 + i).join(', ')}`, [`Số chấm là ${Array.from({ length: k }, (_, i) => 1 + i).join(', ')}`, `Số chấm là ${Array.from({ length: 7 - k }, (_, i) => k + i).join(', ')}`], `Lớn hơn ${k}, không tính ${k}.`); },
    () => { const v = ri(1, 6), ev = pick([['số chấm là số chẵn', v % 2 === 0], ['số chấm là số lẻ', v % 2 === 1], ['số chấm lớn hơn 3', v > 3], ['số chấm nhỏ hơn 3', v < 3]]); return Q(`Gieo xúc xắc được mặt ${v} chấm. Sự kiện “${ev[0]}” có xảy ra không?`, ev[1] ? 'Có xảy ra' : 'Không xảy ra', ['Có xảy ra', 'Không xảy ra'], `Kết quả là ${v} chấm.`); },
    () => { const n = ri(6, 15); return I(`Các thẻ được đánh số từ 1 đến ${n}. Rút ngẫu nhiên 1 thẻ. Có bao nhiêu kết quả có thể?`, n, `Mỗi thẻ là một kết quả: ${n} kết quả.`, { min: 1 }); }]]);
  E(6, /^Xác suất thực nghiệm/, 'td_6_xs', [[
    () => { const n = pick([20, 25, 40, 50]), k = ri(3, n - 3); return Q(`Tung đồng xu ${n} lần, có ${k} lần mặt sấp. Xác suất thực nghiệm của sự kiện “mặt sấp” là:`, Fr(k, n), [Fr(n - k === k ? k + 1 : n - k, n), F(n, k), Fr(k + 1, n)], `Số lần xảy ra : số lần thực hiện = ${F(k, n)}.`); },
    () => { const n = pick([20, 25, 40, 50]), k = ri(3, n - 3); return k * 2 === n ? null : Q(`Bắn bia ${n} lần, trúng ${k} lần. Xác suất thực nghiệm của sự kiện “<b>không trúng</b>” là:`, Fr(n - k, n), [Fr(k, n), F(n, n - k), Fr(k + 1 === n - k ? k + 2 : k + 1, n)], `Số lần không trúng: ${n} − ${k} = ${n - k}.`); },
    () => { const v = [ri(2, 8), ri(2, 8), ri(2, 8), ri(2, 8), ri(2, 8), ri(2, 8)], s = v.reduce((a, b) => a + b), e = v[1] + v[3] + v[5]; return Q(`Gieo xúc xắc ${s} lần, số lần xuất hiện các mặt 1, 2, 3, 4, 5, 6 chấm lần lượt là ${v.join('; ')}. Xác suất thực nghiệm của sự kiện “số chấm chẵn” là:`, Fr(e, s), uni([Fr(s - e, s), Fr(v[1], s), Fr(e + 1, s)]).filter(x => x !== Fr(e, s)), `Số lần được mặt chẵn: ${v[1]} + ${v[3]} + ${v[5]} = ${e}.`); },
    () => { const p = pick([10, 20, 25, 40]), n = pick([40, 60, 80, 100]); return I(`Xác suất thực nghiệm của sự kiện “đi học muộn” của lớp là ${p}%. Trong ${n} lượt đi học, có bao nhiêu lượt đi muộn?`, n * p / 100, `${n} · ${p}% = ${n * p / 100} (lượt).`); }]]);

  /* ================= LỚP 7 ================= */
  E(7, /^Tập hợp các số hữu tỉ|^Cộng, trừ, nhân, chia số hữu tỉ/, 'td_7_huuti', [[
    () => { const [n, d] = pq(); return Q(`Số đối của số hữu tỉ −${F(n, d)} là:`, F(n, d), [F(d, n), `−${F(d, n)}`, `−${F(n, d)}`], 'Hai số đối nhau có tổng bằng 0.'); },
    () => { const [a, d] = pick([[1, 2], [3, 4], [2, 5], [7, 10], [5, 8]]), k = ri(1, 9) / 10; return Q(`Tính: ${F(a, d)} − ${f(k)}`, m(r2(a / d - k)).length > 6 ? m(+(a / d - k).toFixed(3)) : m(+(a / d - k).toFixed(3)), [m(+(a / d + k).toFixed(3)), m(+(a / d - k + 1).toFixed(3)), m(+(a / d - k - .1).toFixed(3))], `${F(a, d)} = ${f(a / d)}; ${f(a / d)} − ${f(k)} = ${m(+(a / d - k).toFixed(3))}.`); },
    () => { const g = ri(4, 30) * 10000, p = pick([10, 15, 20, 25]); return W(`Một đôi giày giá ${f(g)} đồng, được giảm ${p}%. Người mua phải trả bao nhiêu tiền?`, g * (100 - p) / 100, 'đồng', [['Số tiền phải trả là:', `${f(g)} · (1 − ${p}%) = ${f(g * (100 - p) / 100)} (đồng)`]]); },
    () => { const [n, d] = pq(), a = ri(2, 9) * pick([1, -1]); return Q(`Tính hợp lí: ${F(n, d)} · ${neg(a)} + ${F(d - n, d)} · ${neg(a)}`, m(a), [m(-a), m(2 * a), m(a + 1)], `(${F(n, d)} + ${F(d - n, d)}) · ${neg(a)} = ${m(a)}.`); }]]);
  E(7, /^Luỹ thừa với số mũ tự nhiên/, 'td_7_lt', [[
    () => { const [n, d] = pq(), x = ri(2, 6), y = ri(2, 6), b = `(${F(n, d)})`; return Q(`${pw(b, x)} · ${pw(b, y)} bằng:`, pw(b, x + y), [pw(b, x * y), pw(`(${F(n * n, d * d)})`, x + y), pw(b, Math.abs(x - y) + 11)].filter(s => s !== pw(b, x + y)), 'Giữ nguyên cơ số, cộng số mũ.'); },
    () => { const [n, d] = pq(), x = ri(2, 5), y = ri(2, 5), b = `(${F(n, d)})`; return Q(`[${pw(b, x)}]${sup(y)} bằng:`, pw(b, x * y), [pw(b, x + y), pw(b, x * y + 1), pw(b, Math.abs(x - y) + 1)].filter(s => s !== pw(b, x * y)), 'Luỹ thừa của luỹ thừa: giữ nguyên cơ số, nhân hai số mũ.'); },
    () => { const [n, d] = pq(), y = ri(2, 4), x = y + ri(2, 5), b = `(−${F(n, d)})`; return Q(`${pw(b, x)} : ${pw(b, y)} bằng:`, pw(b, x - y), [pw(b, x + y), pw(b, x - y + 1), pw(`(${F(n, d)})`, x - y)].filter((s, i) => i < 2 || (x - y) % 2), 'Giữ nguyên cơ số, trừ số mũ.'); },
    () => { const k = ri(2, 6), e = k % 2 === 0; return Q(`Luỹ thừa (−3)${sup(k)} là số dương hay số âm?`, e ? 'Số dương' : 'Số âm', ['Số dương', 'Số âm', 'Bằng 0'], `Số mũ ${k} là số ${e ? 'chẵn' : 'lẻ'}.`); },
    () => { const a = ri(2, 9), n = ri(2, 4), k = pick([2, 5]); return I(`Tính: ${pw(`0,${k}`, n)} · ${pw(10 / k, n)}`.replace(`0,${k}`, `(0,${k})`), 1 * ((k / 10) * (10 / k)) ** n, `(0,${k} · ${10 / k})${sup(n)} = 1${sup(n)} = 1.`, { inp: 0, w: [10, 0, 10 / k] }); },
    () => { const n = ri(5, 9), a = ri(11, 99) / 10; return Q(`Viết số ${f(a * 10 ** n)} dưới dạng tích với luỹ thừa của 10 (thừa số đầu từ 1 đến dưới 10):`, `${f(a)} · 10${sup(n)}`, [`${f(a)} · 10${sup(n + 1)}`, `${f(a)} · 10${sup(n - 1)}`, `${f(a * 10)} · 10${sup(n)}`], `Dời dấu phẩy ${n} chữ số.`); }]]);
  E(7, /^Số vô tỉ/, 'td_7_can', [[
    () => { const a = ri(3, 30); return W(`Một mảnh vườn hình vuông có diện tích ${f(a * a)} m². Tính độ dài cạnh mảnh vườn.`, a, 'm', [['Độ dài cạnh mảnh vườn là:', `√${a * a} = ${a} (m)`]], '', { w: [a * a / 4, a * 2] }); },
    () => { const n = pick([2, 3, 5, 6, 7, 10, 11, 13, 15, 17, 20]), k = Math.floor(Math.sqrt(n)); return Q(`√${n} nằm giữa hai số nguyên liên tiếp nào?`, `${k} và ${k + 1}`, [`${k + 1} và ${k + 2}`, `${n - 1} và ${n + 1}`, `${k - 1} và ${k}`], `${k * k} < ${n} < ${(k + 1) ** 2}.`); },
    () => { const n = pick([2, 3, 5, 6, 7, 10, 11, 13]), a = ri(2, 9); return Q('Số nào là <b>số vô tỉ</b>?', `√${n}`, [`√${a * a}`, `0,(${a})`, `−${F(a, 11)}`], `${n} không là bình phương của số hữu tỉ nào.`); },
    () => { const a = ri(2, 15); return Q(`Khẳng định nào đúng?`, `√${a * a} = ${a}`, [`√${a * a} = −${a}`, `√${a * a} = ${a * a / 2}`, `√(−${a * a}) = ${a}`], 'Căn bậc hai số học của số không âm a là số x không âm sao cho x² = a.'); },
    () => { const a = ri(2, 9), b = ri(2, 9); return I(`Tính: √${a * a} + √${b * b}`, a + b, `${a} + ${b} = ${a + b}.`, { w: [r2(Math.sqrt(a * a + b * b))] }); },
    () => { const [a, b] = [ri(2, 9), ri(2, 12)]; return I(`Tính độ dài cạnh hình vuông có diện tích bằng diện tích hình chữ nhật ${a} cm × ${a * b * b} cm.`, a * b, `Diện tích ${a} · ${a * b * b} = ${(a * b) ** 2} cm². Cạnh = √${(a * b) ** 2} = ${a * b} (cm).`, { u: 'cm' }); }]]);
  E(7, /^Tập hợp các số thực/, 'td_7_thuc', [[
    () => { const a = ri(1, 99) / 10; return I(`Giá trị tuyệt đối của −${f(a)} là:`, a, `|−${f(a)}| = ${f(a)}.`, { w: [-a], inp: .3 }); },
    () => { const a = ri(2, 15); return Q(`Có bao nhiêu giá trị của x để |x| = ${a}?`, `2 giá trị: x = ${a} và x = −${a}`, [`1 giá trị: x = ${a}`, `1 giá trị: x = −${a}`, 'Không có giá trị nào'], 'Hai số đối nhau có cùng giá trị tuyệt đối.'); },
    () => { const n = pick([2, 3, 5, 7, 11]), v = Math.sqrt(n), a = +(v + pick([-.3, -.2, .2, .3])).toFixed(1); return Q(`So sánh: √${n} … ${f(a)}`, v > a ? '>' : '<', ['>', '<', '='], `√${n} ≈ ${f(+v.toFixed(3))}.`); },
    () => { const a = ri(2, 9), b = ri(2, 9), v = -a - b; return I(`Tính: |−${a}| + |${b}| − |−${a + b}|`, 0, `${a} + ${b} − ${a + b} = 0.`, { inp: 0, w: [2 * (a + b), -2 * a, a] }); },
    () => { const L = [[-Math.sqrt(5), '−√5'], [-1.5, '−1,5'], [0, '0'], [Math.sqrt(3), '√3'], [2.5, '2,5']], x = sample(L, 3).sort((p, q) => p[0] - q[0]), j = A => A.map(z => z[1]).join('; '); return Q(`Xếp theo thứ tự từ bé đến lớn: ${j(shuf(x))}`, j(x), [j(x.slice().reverse()), j([x[1], x[0], x[2]]), j([x[0], x[2], x[1]])], '√3 ≈ 1,73; √5 ≈ 2,24.'); },
  ], B(`
Tập hợp các số thực kí hiệu là gì?|ℝ|ℚ|ℤ|ℕ # Số thực gồm số hữu tỉ và số vô tỉ.
Số nào sau đây <b>không</b> phải số hữu tỉ?|√2|0,5|−3|0,(3) # √2 = 1,41421… là số thập phân vô hạn không tuần hoàn.
Giá trị tuyệt đối của một số thực luôn là số thế nào?|Không âm|Dương|Âm|Bằng 0 # |x| là khoảng cách từ điểm x đến gốc O.
Khẳng định nào đúng?|Mỗi số thực được biểu diễn bởi một điểm trên trục số|Chỉ số hữu tỉ mới biểu diễn được trên trục số|Số 0 không phải số thực|Số vô tỉ không phải số thực # Trục số được lấp đầy bởi các số thực.`)]);
  E(7, /^Góc ở vị trí đặc biệt/, 'td_7_goc', [[
    () => { const a = ri(15, 80); return I(`Tia Oz là tia phân giác của góc xOy = ${2 * a}°. Tính góc xOz.`, a, `${2 * a}° : 2 = ${a}°.`, { u: '°', w: [2 * a] }); },
    () => { const a = ri(15, 80); return I(`Tia Oz là tia phân giác của góc xOy, góc xOz = ${a}°. Tính góc xOy.`, 2 * a, `2 · ${a}° = ${2 * a}°.`, { u: '°', w: [a] }); },
    () => { const a = ri(20, 80) * 2; return I(`Hai góc xOy và yOx' kề bù, góc xOy = ${a}°. Om là tia phân giác của góc yOx'. Tính góc mOx'.`, (180 - a) / 2, `Góc yOx' = 180° − ${a}° = ${180 - a}°; chia đôi: ${(180 - a) / 2}°.`, { u: '°', w: [180 - a, a / 2] }); },
  ], B(`
Hai góc kề bù có tổng số đo bằng bao nhiêu?|180°|90°|360°|100° # Hai góc vừa kề nhau, vừa bù nhau.
Hai góc đối đỉnh thì:|Bằng nhau|Bù nhau|Phụ nhau|Kề nhau # Tính chất hai góc đối đỉnh.
Hai tia phân giác của hai góc kề bù tạo với nhau góc bao nhiêu độ?|90°|180°|45°|60° # Nửa của 180° là 90°.
Hai góc đối đỉnh là hai góc thế nào?|Mỗi cạnh của góc này là tia đối của một cạnh của góc kia|Có chung một cạnh|Có tổng bằng 180°|Có chung đỉnh bất kì # Hai đường thẳng cắt nhau tạo thành hai cặp góc đối đỉnh.`)]);
  E(7, /^Hai đường thẳng song song và dấu hiệu|^Tiên đề Euclid/, 'td_7_ss', [B(`
Qua một điểm nằm ngoài đường thẳng a, vẽ được mấy đường thẳng song song với a?|Chỉ một|Hai|Vô số|Không có # Tiên đề Euclid.
Một đường thẳng cắt hai đường thẳng tạo thành hai góc so le trong bằng nhau thì hai đường thẳng đó:|Song song|Vuông góc|Cắt nhau|Trùng nhau # Dấu hiệu nhận biết hai đường thẳng song song.
Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì:|Song song với nhau|Vuông góc với nhau|Cắt nhau|Trùng nhau # Hai góc đồng vị cùng bằng 90°.
Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì:|Song song với nhau|Vuông góc với nhau|Cắt nhau|Trùng nhau # Tính chất bắc cầu.
a // b và c ⊥ a thì:|c ⊥ b|c // b|c trùng b|c // a # Vuông góc với một trong hai đường song song thì vuông góc với đường kia.
Hai đường thẳng song song, một đường thẳng cắt cả hai. Cặp góc nào <b>không</b> chắc bằng nhau?|Hai góc trong cùng phía|Hai góc so le trong|Hai góc đồng vị|Hai góc đối đỉnh # Hai góc trong cùng phía bù nhau.`), [
    () => { const a = ri(40, 140), ok = Math.random() < .5, b = ok ? a : a + pick([-5, 5, 10]); return Q(`Đường thẳng c cắt a và b tạo thành cặp góc đồng vị ${a}° và ${b}°. a và b có song song không?`, ok ? 'Có' : 'Không', ['Có', 'Không'], ok ? 'Hai góc đồng vị bằng nhau nên a // b.' : 'Hai góc đồng vị không bằng nhau.'); }]]);
  E(7, /^Tổng các góc trong một tam giác/, 'td_7_tong', [[
    () => { const a = ri(20, 70); return I(`Tam giác ABC vuông tại A, B̂ = ${a}°. Tính Ĉ.`, 90 - a, `Hai góc nhọn phụ nhau: 90° − ${a}° = ${90 - a}°.`, { u: '°', w: [180 - a] }); },
    () => { const a = ri(30, 80), b = ri(30, 80); return I(`Tam giác ABC có Â = ${a}°, B̂ = ${b}°. Tính số đo góc ngoài tại đỉnh C.`, a + b, `Góc ngoài bằng tổng hai góc trong không kề với nó: ${a}° + ${b}° = ${a + b}°.`, { u: '°', w: [180 - a - b] }); },
    () => { const [a, b, c] = pick([[1, 2, 3], [2, 3, 4], [1, 1, 2], [3, 4, 5], [2, 3, 5]]), k = 180 / (a + b + c); return I(`Ba góc A, B, C của một tam giác tỉ lệ với ${a}; ${b}; ${c}. Tính góc C.`, c * k, `Mỗi phần ${180} : ${a + b + c} = ${k}°; Ĉ = ${c} · ${k}° = ${c * k}°.`, { u: '°', w: [a * k, b * k] }); },
    () => { const L = [['60°; 50°; 70°', 'Tam giác nhọn'], ['90°; 35°; 55°', 'Tam giác vuông'], ['110°; 40°; 30°', 'Tam giác tù']], x = pick(L); return Q(`Tam giác có ba góc ${x[0]} là tam giác gì?`, x[1], L.map(y => y[1]), 'Xét góc lớn nhất.'); },
    () => Q('Bộ ba số đo nào là ba góc của một tam giác?', pick(['50°; 60°; 70°', '30°; 40°; 110°', '45°; 45°; 90°']), ['60°; 60°; 70°', '90°; 50°; 50°', '30°; 40°; 100°'], 'Tổng ba góc phải bằng 180°.')]]);
  E(7, /^Các trường hợp bằng nhau của tam giác vuông/, 'td_7_vuong', [B(`
Hai tam giác vuông có hai cạnh góc vuông tương ứng bằng nhau thì bằng nhau theo trường hợp nào?|Hai cạnh góc vuông|Cạnh huyền – góc nhọn|Cạnh huyền – cạnh góc vuông|Cạnh góc vuông – góc nhọn kề # Đây là trường hợp c.g.c với góc xen giữa là góc vuông.
Hai tam giác vuông có cạnh huyền và một góc nhọn tương ứng bằng nhau thì:|Bằng nhau (cạnh huyền – góc nhọn)|Chưa chắc bằng nhau|Bằng nhau (hai cạnh góc vuông)|Bằng nhau (c.c.c) # Trường hợp cạnh huyền – góc nhọn.
Hai tam giác vuông có cạnh huyền và một cạnh góc vuông tương ứng bằng nhau thì:|Bằng nhau (cạnh huyền – cạnh góc vuông)|Chưa chắc bằng nhau|Bằng nhau (g.c.g)|Bằng nhau (cạnh huyền – góc nhọn) # Trường hợp đặc biệt của tam giác vuông.
ΔABC vuông tại A, ΔDEF vuông tại D, BC = EF. Cần thêm điều kiện nào để hai tam giác bằng nhau theo cạnh huyền – góc nhọn?|B̂ = Ê|AB = DE|AC = DF|Â = D̂ # Cần một cặp góc nhọn bằng nhau.
ΔABC vuông tại A, ΔDEF vuông tại D, AB = DE. Cần thêm điều kiện nào để bằng nhau theo cạnh huyền – cạnh góc vuông?|BC = EF|AC = DF|B̂ = Ê|Ĉ = F̂ # BC và EF là hai cạnh huyền.
ΔABC vuông tại A, ΔDEF vuông tại D, AB = DE, AC = DF. Kết luận nào đúng?|ΔABC = ΔDEF|ΔABC = ΔEDF|ΔABC = ΔFED|Hai tam giác không bằng nhau # Viết các đỉnh theo đúng thứ tự tương ứng.
Hai tam giác vuông có ba góc bằng nhau từng đôi một thì:|Chưa chắc bằng nhau|Luôn bằng nhau|Bằng nhau theo cạnh huyền – góc nhọn|Có cạnh huyền bằng nhau # Cần ít nhất một cặp cạnh bằng nhau.
M nằm trên tia phân giác góc xOy, MH ⊥ Ox, MK ⊥ Oy. ΔOMH = ΔOMK theo trường hợp nào?|Cạnh huyền – góc nhọn|Hai cạnh góc vuông|c.c.c|Cạnh huyền – cạnh góc vuông # OM là cạnh huyền chung, hai góc tại O bằng nhau.
ΔABC cân tại A, AH ⊥ BC. ΔABH = ΔACH theo trường hợp nào (dùng AB = AC, AH chung)?|Cạnh huyền – cạnh góc vuông|Hai cạnh góc vuông|c.c.c|g.c.g # AB, AC là hai cạnh huyền; AH là cạnh góc vuông chung.`), [
    () => { const [a, b, c] = pick(PY); return I(`ΔABC vuông tại A, ΔDEF vuông tại D, AB = DE, AC = DF. Biết BC = ${c} cm. Tính EF.`, c, 'ΔABC = ΔDEF (hai cạnh góc vuông) nên EF = BC.', { u: 'cm' }); },
    () => { const x = ri(20, 70); return I(`ΔABC = ΔDEF, ΔABC vuông tại A, B̂ = ${x}°. Tính F̂.`, 90 - x, `F̂ = Ĉ = 90° − ${x}° = ${90 - x}°.`, { u: '°', w: [x] }); }]], { only: 1 });
  E(7, /^Tam giác cân/, 'td_7_can2', [[
    () => { const a = ri(10, 70) * 2; return I(`Tam giác ABC cân tại A có Â = ${a}°. Tính B̂.`, (180 - a) / 2, `B̂ = Ĉ = (180° − ${a}°) : 2 = ${(180 - a) / 2}°.`, { u: '°', w: [180 - a] }); },
    () => { const a = ri(4, 15), b = ri(3, 2 * a - 1); return I(`Tam giác cân có cạnh bên ${a} cm, cạnh đáy ${b} cm. Tính chu vi.`, 2 * a + b, `${a} + ${a} + ${b} = ${2 * a + b} (cm).`, { u: 'cm', w: [a + 2 * b, a + b] }); },
    () => { const a = ri(4, 15); return I(`M nằm trên đường trung trực của đoạn AB, MA = ${a} cm. Tính MB.`, a, 'Điểm nằm trên đường trung trực cách đều hai đầu mút.', { u: 'cm', w: [2 * a] }); },
  ], B(`
Tam giác cân có một góc 60° là tam giác gì?|Tam giác đều|Tam giác vuông|Tam giác tù|Tam giác vuông cân # Khi đó cả ba góc đều bằng 60°.
Mỗi góc nhọn của tam giác vuông cân bằng bao nhiêu?|45°|60°|30°|90° # (180° − 90°) : 2 = 45°.
Đường trung trực của đoạn thẳng AB là đường thế nào?|Vuông góc với AB tại trung điểm của AB|Đi qua A và vuông góc với AB|Đi qua trung điểm của AB|Song song với AB # Cần đủ hai điều kiện: vuông góc và đi qua trung điểm.
Tam giác ABC có AB = AC. Kết luận nào đúng?|B̂ = Ĉ|Â = B̂|Â = Ĉ|BC = AB # Hai góc ở đáy của tam giác cân bằng nhau.
Tam giác đều có mỗi góc bằng bao nhiêu độ?|60°|45°|90°|120° # 180° : 3 = 60°.
Trong tam giác cân, đường trung tuyến kẻ từ đỉnh cân còn là đường gì?|Đường cao và đường phân giác|Chỉ là đường cao|Không là đường nào khác|Đường song song với đáy # Các đường này trùng nhau.`)]);
  E(7, /^Tỉ lệ thức/, 'td_7_tlt', [[
    () => { const a = ri(2, 9), b = ri(2, 9), k = ri(2, 6); return I(`Tìm x trong tỉ lệ thức: ${F(a, b)} = <span class="fr"><b>x</b><b>${b * k}</b></span>`, a * k, `x = ${a} · ${b * k} : ${b} = ${a * k}.`); },
    () => { const a = ri(2, 6), b = a + ri(1, 4), k = ri(2, 4); return Q(`Từ đẳng thức ${a} · ${b * k} = ${b} · ${a * k}, lập được tỉ lệ thức nào?`, `${F(a, b)} = ${F(a * k, b * k)}`, [`${F(a, b)} = ${F(b * k, a * k)}`, `${F(a, b * k)} = ${F(a * k, b)}`, `${F(b, a)} = ${F(a * k, b * k)}`], 'Hai tích chéo phải bằng nhau.'); },
    () => { const a = ri(2, 6), b = a + ri(1, 4), k = ri(2, 4); return Q(`Tỉ số nào lập được tỉ lệ thức với ${a} : ${b}?`, `${a * k} : ${b * k}`, [`${b * k} : ${a * k}`, `${a + k} : ${b + k}`, `${a * k} : ${b * k + 1}`], `Rút gọn ${a * k} : ${b * k} được ${a} : ${b}.`); },
    () => { const s = pick([1000, 2000, 5000]), x = ri(2, 9); return W(`Trên bản vẽ tỉ lệ 1 : ${f(s)}, chiều dài một con đường là ${x} cm. Chiều dài thật của con đường là bao nhiêu mét?`, x * s / 100, 'm', [['Chiều dài thật của con đường là:', `${x} · ${f(s)} = ${f(x * s)} (cm) = ${f(x * s / 100)} (m)`]]); },
    () => { const a = ri(2, 5), b = ri(3, 8), k = ri(3, 9); return W(`Pha nước chanh theo tỉ lệ ${a} thìa đường : ${b} cốc nước. Với ${b * k} cốc nước cần bao nhiêu thìa đường?`, a * k, 'thìa', [['Số thìa đường cần là:', `${b * k} · ${a} : ${b} = ${a * k} (thìa)`]]); }]]);
  E(7, /dãy tỉ số bằng nhau/, 'td_7_day', [[
    () => { const [a, b] = cop(2, 7), k = ri(3, 12); return W(`Hai lớp 7A và 7B trồng được ${(a + b) * k} cây, số cây của 7A và 7B tỉ lệ với ${a} và ${b}. Lớp 7A trồng được bao nhiêu cây?`, a * k, 'cây', [['Mỗi phần ứng với số cây là:', `${(a + b) * k} : (${a} + ${b}) = ${k} (cây)`], ['Lớp 7A trồng được số cây là:', `${k} · ${a} = ${a * k} (cây)`]], '', { w: [b * k] }); },
    () => { const [a, b] = cop(2, 8), k = ri(2, 9), g = Math.max(a, b), l = Math.min(a, b); return I(`Tìm x, biết ${`<span class="fr"><b>x</b><b>${g}</b></span>`} = ${`<span class="fr"><b>y</b><b>${l}</b></span>`} và x − y = ${(g - l) * k}.`, g * k, `Tỉ số chung: ${(g - l) * k} : (${g} − ${l}) = ${k}; x = ${g} · ${k} = ${g * k}.`, { w: [l * k] }); },
    () => { const [a, b, c] = pick([[2, 3, 4], [3, 4, 5], [2, 3, 5], [4, 5, 6]]), k = ri(2, 9); return W(`Chu vi một tam giác là ${(a + b + c) * k} cm, ba cạnh tỉ lệ với ${a}; ${b}; ${c}. Tính cạnh dài nhất.`, c * k, 'cm', [['Mỗi phần ứng với:', `${(a + b + c) * k} : (${a} + ${b} + ${c}) = ${k} (cm)`], ['Cạnh dài nhất là:', `${c} · ${k} = ${c * k} (cm)`]], '', { w: [a * k, b * k] }); },
    () => { const [a, b] = cop(2, 7); return Q(`Từ <span class="fr"><b>x</b><b>${a}</b></span> = <span class="fr"><b>y</b><b>${b}</b></span> suy ra tỉ số nào bằng chúng?`, `<span class="fr"><b>x + y</b><b>${a + b}</b></span>`, [`<span class="fr"><b>x + y</b><b>${a * b}</b></span>`, `<span class="fr"><b>x · y</b><b>${a * b}</b></span>`, `<span class="fr"><b>x − y</b><b>${a + b}</b></span>`], 'Tính chất dãy tỉ số bằng nhau: cộng tử với tử, mẫu với mẫu.'); }]]);
  E(7, /^Đại lượng tỉ lệ thuận/, 'td_7_thuan', [[
    () => { const k = ri(2, 9), x = ri(2, 9); return I(`y tỉ lệ thuận với x theo hệ số tỉ lệ ${k}. Tính y khi x = ${x}.`, k * x, `y = ${k}x = ${k} · ${x} = ${k * x}.`, { w: [k + x] }); },
    () => { const k = ri(2, 9), x = ri(2, 9); return I(`y tỉ lệ thuận với x. Khi x = ${x} thì y = ${k * x}. Tìm hệ số tỉ lệ của y đối với x.`, k, `k = y : x = ${k * x} : ${x} = ${k}.`, { w: [k * x * x] }); },
    () => { const g = ri(12, 40), a = ri(2, 6), b = ri(7, 15); return W(`${a} lít dầu nặng ${f(g * a / 20)} kg... `.replace('... ', '. ') + `Hỏi ${b} lít dầu như thế nặng bao nhiêu ki-lô-gam?`, r2(g * b / 20), 'kg', [['Một lít dầu nặng là:', `${f(g * a / 20)} : ${a} = ${f(g / 20)} (kg)`], [`${b} lít dầu nặng là:`, `${f(g / 20)} · ${b} = ${f(r2(g * b / 20))} (kg)`]]); },
    () => { const k = ri(2, 6), x = [1, 2, 3, 4], bad = [1, 2, 3].map(i => x.map((v, j) => v * k + (j === i ? 1 : 0))); return Q(`x nhận các giá trị ${x.join('; ')}. Dãy giá trị nào của y cho thấy y tỉ lệ thuận với x?`, x.map(v => v * k).join('; '), bad.map(b => b.join('; ')), `Tỉ số y : x luôn bằng ${k}.`); },
    () => { const p = ri(20, 60), t = ri(2, 5), t2 = ri(6, 9); return W(`Một ô tô đi đều, ${t} giờ được ${p * t} km. Đi ${t2} giờ được bao nhiêu ki-lô-mét?`, p * t2, 'km', [['Vận tốc của ô tô là:', `${p * t} : ${t} = ${p} (km/h)`], [`Quãng đường đi trong ${t2} giờ là:`, `${p} · ${t2} = ${p * t2} (km)`]]); }]]);
  E(7, /^Đại lượng tỉ lệ nghịch/, 'td_7_nghich', [[
    () => { const [a, x] = pick([[12, 3], [24, 4], [36, 9], [60, 5], [48, 6], [30, 6]]); return I(`y tỉ lệ nghịch với x theo hệ số tỉ lệ ${a}. Tính y khi x = ${x}.`, a / x, `y = ${a} : x = ${a} : ${x} = ${a / x}.`, { w: [a * x] }); },
    () => { const x = ri(2, 9), y = ri(2, 12); return I(`y tỉ lệ nghịch với x. Khi x = ${x} thì y = ${y}. Tìm hệ số tỉ lệ.`, x * y, `a = x · y = ${x} · ${y} = ${x * y}.`, { w: [r2(y / x)] }); },
    () => { const [n, d, n2] = pick([[6, 10, 12], [8, 15, 10], [12, 9, 18], [5, 12, 15], [10, 14, 7], [9, 8, 12]]); return W(`${n} công nhân làm xong công việc trong ${d} ngày. Với ${n2} công nhân (năng suất như nhau) thì làm xong trong bao nhiêu ngày?`, n * d / n2, 'ngày', [['Một công nhân làm xong công việc trong:', `${n} · ${d} = ${n * d} (ngày)`], [`${n2} công nhân làm xong trong:`, `${n * d} : ${n2} = ${n * d / n2} (ngày)`]], 'Số công nhân và số ngày tỉ lệ nghịch.', { w: [r2(d * n2 / n)] }); },
    () => { const [v, t, u] = pick([[40, 3, 60], [50, 6, 60], [45, 4, 60], [60, 2, 40], [30, 4, 40]]); return W(`Đi từ A đến B với vận tốc ${v} km/h hết ${t} giờ. Nếu đi với vận tốc ${u} km/h thì hết bao nhiêu giờ?`, v * t / u, 'giờ', [['Quãng đường AB dài là:', `${v} · ${t} = ${v * t} (km)`], ['Thời gian đi là:', `${v * t} : ${u} = ${f(v * t / u)} (giờ)`]]); },
    () => { const a = pick([12, 24, 60]), x = [1, 2, 3, 4], g = x.map(v => a / v); return Q(`x nhận các giá trị ${x.join('; ')}. Dãy giá trị nào của y cho thấy y tỉ lệ nghịch với x?`, g.join('; '), [x.map(v => a * v).join('; '), g.slice().reverse().join('; '), g.map((v, i) => i === 1 ? v + 1 : v).join('; ')], `Tích x · y luôn bằng ${a}.`); }]]);
  E(7, /^Đại lượng tỉ lệ trong đời sống/, 'td_7_dlds', [[() => SK.td_7_thuan(), () => SK.td_7_nghich()]]);
  const xn = (c, n) => alg(`${c}x${n > 1 ? sup(n) : ''}`);
  E(7, /^Phép nhân đa thức một biến/, 'td_7_nhan', [[
    () => { const a = ri(2, 6), b = ri(1, 9), c = ri(1, 9); return Q(`Tính: ${a}x · (x² + ${b}x − ${c})`, `${a}x³ + ${a * b}x² − ${a * c}x`, [`${a}x³ + ${b}x² − ${c}x`, `${a}x² + ${a * b}x − ${a * c}`, `${a}x³ + ${a * b}x² + ${a * c}x`], 'Nhân đơn thức với từng hạng tử.'); },
    () => { const a = ri(2, 5), b = ri(1, 7), c = ri(1, 7); return Q(`Tính: (${a}x + ${b})(x − ${c})`, polyStr([a, b - a * c, -b * c]), [polyStr([a, b + a * c, -b * c]), polyStr([a, b - a * c, b * c]), polyStr([a, b - c, -b * c])].filter(x => x !== polyStr([a, b - a * c, -b * c])), `${a}x² − ${a * c}x + ${b}x − ${b * c}.`); },
    () => { const a = ri(1, 9), x = ri(2, 9); return W(`Hình chữ nhật có chiều rộng x (cm), chiều dài hơn chiều rộng ${a} cm. Tính diện tích khi x = ${x}.`, x * (x + a), 'cm²', [['Diện tích hình chữ nhật là:', `x(x + ${a}) = ${x} · ${x + a} = ${x * (x + a)} (cm²)`]]); }]]);
  const chia = [
    () => { const c = ri(2, 6), a = ri(2, 6), b = ri(1, 9); return Q(`Tính: (${a * c}x³ + ${b * c}x²) : ${c}x`, `${a}x² + ${b}x`, [`${a}x² + ${b * c}x`, `${a}x³ + ${b}x²`, `${a}x² − ${b}x`], 'Chia từng hạng tử cho đơn thức.'); },
    () => { const a = ri(1, 6), b = ri(1, 6); return Q(`Tính: (x² + ${a + b}x + ${a * b}) : (x + ${a})`, `x + ${b}`, [`x + ${a + b}`, `x − ${b}`, `x + ${a * b}`].filter(x => x !== `x + ${b}`), `(x + ${a})(x + ${b}) = x² + ${a + b}x + ${a * b}.`); },
    () => { const a = ri(1, 6), b = ri(1, 6), r = ri(1, 5); return I(`Đa thức x² + ${a + b}x + ${a * b + r} chia cho x + ${a} được thương x + ${b}. Tìm số dư.`, r, `${a * b + r} − ${a * b} = ${r}.`, { w: [a * b] }); },
    () => { const c = ri(2, 6), m2 = ri(3, 6), n = ri(1, 2); return Q(`Khẳng định nào đúng?`, `x${sup(m2)} : ${xn('', n)} = ${xn('', m2 - n)}`, [`x${sup(m2)} : ${xn('', n)} = x${sup(m2 + n)}`, `x${sup(m2)} : ${xn('', n)} = x${sup(m2 * n + 7)}`], 'Chia hai luỹ thừa cùng cơ số: trừ số mũ.'); }];
  E(7, /^Phép chia đa thức một biến/, 'td_7_chia', [chia]);
  E(7, /^Làm quen với biến cố/, 'td_7_bc', [[
    () => { const n = ri(2, 6), L = [[`Số chấm nhỏ hơn 7`, 'Biến cố chắc chắn'], ['Số chấm bằng 7', 'Biến cố không thể'], [`Số chấm bằng ${n}`, 'Biến cố ngẫu nhiên'], ['Số chấm là số chẵn', 'Biến cố ngẫu nhiên'], ['Số chấm lớn hơn 0', 'Biến cố chắc chắn'], ['Số chấm lớn hơn 6', 'Biến cố không thể']], x = pick(L); return Q(`Gieo một con xúc xắc. Biến cố “${x[0]}” là loại biến cố nào?`, x[1], ['Biến cố chắc chắn', 'Biến cố không thể', 'Biến cố ngẫu nhiên'], 'Xét các mặt từ 1 đến 6 chấm.'); },
    () => { const C = sample(['đỏ', 'xanh', 'vàng'], 2), x = pick([[`Lấy được bóng ${C[0]}`, 'Biến cố ngẫu nhiên'], ['Lấy được bóng đen', 'Biến cố không thể'], [`Lấy được bóng ${C[0]} hoặc ${C[1]}`, 'Biến cố chắc chắn']]); return Q(`Hộp chỉ có bóng ${C[0]} và bóng ${C[1]}. Lấy ngẫu nhiên 1 quả. “${x[0]}” là:`, x[1], ['Biến cố chắc chắn', 'Biến cố không thể', 'Biến cố ngẫu nhiên'], 'Chắc chắn: luôn xảy ra; không thể: không bao giờ xảy ra; ngẫu nhiên: không biết trước.'); },
  ], B(`
“Ngày mai mặt trời mọc ở hướng đông” là:|Biến cố chắc chắn|Biến cố không thể|Biến cố ngẫu nhiên # Luôn xảy ra.
“Tháng Hai có 30 ngày” là:|Biến cố không thể|Biến cố chắc chắn|Biến cố ngẫu nhiên # Tháng Hai có 28 hoặc 29 ngày.
“Ngày mai trời có mưa ở Hà Nội” là:|Biến cố ngẫu nhiên|Biến cố chắc chắn|Biến cố không thể # Không biết trước có xảy ra hay không.
“Tung đồng xu được mặt ngửa” là:|Biến cố ngẫu nhiên|Biến cố chắc chắn|Biến cố không thể # Có thể sấp, có thể ngửa.
“Chọn một bạn trong lớp 7A, bạn đó học lớp 7” là:|Biến cố chắc chắn|Biến cố không thể|Biến cố ngẫu nhiên # Bạn nào trong lớp 7A cũng học lớp 7.`)]);
  E(7, /^Làm quen với xác suất/, 'td_7_xs', [[
    () => { const x = pick([['số chấm là số lẻ', 3], ['số chấm bằng 5', 1], ['số chấm lớn hơn 4', 2], ['số chấm nhỏ hơn 5', 4]]); return Q(`Gieo một con xúc xắc cân đối. Xác suất của biến cố “${x[0]}” là:`, Fr(x[1], 6), [1, 2, 3, 4, 5].filter(k => k !== x[1]).slice(0, 3).map(k => Fr(k, 6)), `Có ${x[1]} kết quả trong 6 kết quả đồng khả năng.`); },
    () => { const n = ri(4, 12); return Q(`Rút ngẫu nhiên 1 thẻ trong ${n} thẻ đánh số từ 1 đến ${n}. Xác suất rút được thẻ số ${ri(1, n)} là:`, F(1, n), [F(1, n - 1), F(1, n + 1), F(n - 1, n)], `${n} thẻ có khả năng như nhau.`); },
  ], B(`
Xác suất của biến cố chắc chắn bằng bao nhiêu?|1|0|0,5|100 # Biến cố chắc chắn có xác suất bằng 1 (hay 100%).
Xác suất của biến cố không thể bằng bao nhiêu?|0|1|0,5|−1 # Không bao giờ xảy ra.
Xác suất của một biến cố có thể nhận giá trị nào?|Từ 0 đến 1|Từ 1 đến 10|Lớn hơn 1|Nhỏ hơn 0 # Xác suất luôn từ 0 đến 1.
Tung đồng xu cân đối, xác suất được mặt sấp là:|½|1|0|¼ # Hai mặt có khả năng như nhau.
Biến cố có xác suất 0,9 so với biến cố có xác suất 0,2 thì:|Dễ xảy ra hơn|Khó xảy ra hơn|Như nhau # Xác suất càng gần 1 thì càng dễ xảy ra.`)]);
  E(7, /^Quan hệ giữa góc và cạnh/, 'td_7_gc', [B(`
Trong tam giác vuông, cạnh nào lớn nhất?|Cạnh huyền|Cạnh góc vuông dài hơn|Hai cạnh góc vuông|Không xác định được # Cạnh huyền đối diện với góc vuông là góc lớn nhất.
Trong tam giác tù, cạnh lớn nhất đối diện với góc nào?|Góc tù|Góc nhọn lớn hơn|Góc nhọn nhỏ hơn|Góc bất kì # Góc tù là góc lớn nhất.
Tam giác ABC có AB > AC. Kết luận nào đúng?|Ĉ > B̂|B̂ > Ĉ|Â > B̂|Ĉ = B̂ # Góc đối diện với cạnh AB là C, đối diện với AC là B.
Tam giác ABC có Â > B̂. Kết luận nào đúng?|BC > AC|AC > BC|AB > BC|AB = AC # Cạnh đối diện với góc lớn hơn thì lớn hơn.`), [
    () => { const a = ri(35, 60), b = ri(61, 85), c = 180 - a - b, L = [[a, 'BC'], [b, 'AC'], [c, 'AB']]; if (a === c || b === c) return null; const s = L.sort((x, y) => x[0] - y[0]).map(x => x[1]), j = x => x.join(' < '); return Q(`Tam giác ABC có Â = ${a}°, B̂ = ${b}°. Sắp xếp ba cạnh từ nhỏ đến lớn:`, j(s), [j(s.slice().reverse()), j([s[1], s[0], s[2]]), j([s[0], s[2], s[1]])], `Ĉ = ${c}°. So sánh các góc đối diện.`); }]]);
  E(7, /đường vuông góc và đường xiên/, 'td_7_xien', [B(`
Trong các đoạn nối điểm A với các điểm trên đường thẳng d, đoạn nào ngắn nhất?|Đoạn vuông góc kẻ từ A đến d|Đoạn xiên bất kì|Đoạn xiên nằm bên trái|Các đoạn bằng nhau # Đường vuông góc ngắn hơn mọi đường xiên.
AH ⊥ d tại H, B thuộc d (B khác H). Đoạn AB gọi là gì?|Đường xiên kẻ từ A đến d|Đường vuông góc|Khoảng cách từ A đến d|Đường trung trực # Đoạn không vuông góc với d là đường xiên.
Khoảng cách từ điểm A đến đường thẳng d là độ dài đoạn nào?|Đoạn vuông góc AH kẻ từ A đến d|Đoạn xiên ngắn nhất|Đoạn xiên dài nhất|Đoạn nối A với một điểm bất kì của d # H là chân đường vuông góc.
Điểm A nằm trên đường thẳng d. Khoảng cách từ A đến d bằng bao nhiêu?|0|1|Không xác định|Bằng một đường xiên # Khi đó A trùng với chân đường vuông góc.
AH ⊥ d tại H, điểm B, C thuộc d, HB < HC. So sánh AB và AC:|AB < AC|AB > AC|AB = AC|Không so sánh được # Điểm càng xa H thì đoạn nối với A càng dài.
AH ⊥ d tại H, điểm B, C thuộc d, HB = HC. So sánh AB và AC:|AB = AC|AB > AC|AB < AC|Không so sánh được # ΔABH = ΔACH (hai cạnh góc vuông).
Muốn bơi từ một điểm trên bờ sang bờ sông đối diện (hai bờ song song) theo đường ngắn nhất, nên bơi theo hướng nào?|Vuông góc với bờ sông|Chếch 45°|Chếch 30°|Dọc theo bờ sông # Đường vuông góc là đường ngắn nhất.
Tam giác ABC vuông tại A. Đường vuông góc kẻ từ B đến đường thẳng AC là:|BA|BC|AC|Đường cao AH # BA ⊥ AC tại A.
Tam giác ABC vuông tại A. BC là đường gì kẻ từ B đến đường thẳng AC?|Đường xiên|Đường vuông góc|Đường trung tuyến|Đường phân giác # BC không vuông góc với AC.`), [
    () => { const [a, b, c] = pick(PY); return I(`Tam giác ABC vuông tại A có AB = ${a} cm, AC = ${b} cm, BC = ${c} cm. Tính khoảng cách từ C đến đường thẳng AB.`, b, `CA ⊥ AB nên khoảng cách từ C đến AB là CA = ${b} cm.`, { u: 'cm', w: [c, a] }); },
    () => { const h = ri(4, 12), L = [h - 1, h - 2, h - 3]; return Q(`Khoảng cách từ A đến đường thẳng d là ${h} cm. Độ dài nào có thể là độ dài đường xiên kẻ từ A đến d?`, `${h + ri(1, 5)} cm`, L.map(x => x + ' cm'), `Đường xiên dài hơn ${h} cm.`); }]], { only: 1 });
  E(7, /^Quan hệ giữa ba cạnh/, 'td_7_bacanh', [[
    () => { const a = ri(2, 6), b = a * 2 + ri(1, 5); return I(`Một tam giác cân có hai cạnh dài ${a} cm và ${b} cm. Tính chu vi.`, 2 * b + a, `Cạnh bên không thể là ${a} vì ${a} + ${a} < ${b}. Chu vi: ${b} + ${b} + ${a} = ${2 * b + a} (cm).`, { u: 'cm', w: [2 * a + b] }); },
    () => { const a = ri(4, 9), b = ri(4, 9), x = Math.abs(a - b) + 1, ok = pick([a + b - 1, Math.max(a, b)]); return Q(`Tam giác có hai cạnh ${a} cm và ${b} cm. Cạnh thứ ba có thể dài bao nhiêu?`, `${ok} cm`, [`${a + b} cm`, `${a + b + 2} cm`, `${a + b + 5} cm`], `Cạnh thứ ba nhỏ hơn ${a} + ${b} = ${a + b} và lớn hơn ${Math.abs(a - b)}.`); },
    () => { const a = ri(20, 60), b = ri(20, 60); return W(`Ba địa điểm A, B, C không thẳng hàng, AB = ${a} km, BC = ${b} km. Quãng đường thẳng từ A đến C chắc chắn ngắn hơn bao nhiêu ki-lô-mét?`, a + b, 'km', [['Theo bất đẳng thức tam giác:', `AC < AB + BC = ${a} + ${b} = ${a + b} (km)`]]); },
    () => Q('Trong tam giác ABC, bất đẳng thức nào luôn đúng?', pick(['AB + AC > BC', 'AB − AC < BC', 'BC + AC > AB']), ['AB + AC < BC', 'AB + BC = AC', 'BC > AB + AC'], 'Tổng hai cạnh bất kì luôn lớn hơn cạnh còn lại.')]]);
  E(7, /ba đường trung tuyến, ba đường phân/, 'td_7_dq1', [[
    () => { const g = ri(2, 12); return I(`G là trọng tâm tam giác ABC, BN là đường trung tuyến, GN = ${g} cm. Tính BG.`, 2 * g, `BG = 2 · GN = ${2 * g} (cm).`, { u: 'cm', w: [3 * g] }); },
    () => { const r = ri(2, 12); return I(`I là giao điểm ba đường phân giác của tam giác ABC. Khoảng cách từ I đến AB là ${r} cm. Tính khoảng cách từ I đến AC.`, r, 'I cách đều ba cạnh của tam giác.', { u: 'cm', w: [2 * r] }); },
    () => { const a = ri(30, 70) * 2; return I(`I là giao điểm ba đường phân giác của tam giác ABC, B̂ = ${a > 100 ? 80 : a}°. Tính góc IBC.`, (a > 100 ? 80 : a) / 2, 'BI là tia phân giác của góc B.', { u: '°', w: [a > 100 ? 80 : a] }); },
  ], B(`
Trọng tâm của tam giác là giao điểm của ba đường nào?|Ba đường trung tuyến|Ba đường phân giác|Ba đường cao|Ba đường trung trực # Trọng tâm cách mỗi đỉnh 2/3 độ dài đường trung tuyến.
Điểm cách đều ba cạnh của tam giác là giao điểm của:|Ba đường phân giác|Ba đường trung tuyến|Ba đường cao|Ba đường trung trực # Điểm trên tia phân giác cách đều hai cạnh của góc.
Đường trung tuyến của tam giác nối đỉnh với điểm nào?|Trung điểm cạnh đối diện|Chân đường vuông góc|Điểm bất kì trên cạnh đối diện|Trọng tâm cạnh bên # Mỗi tam giác có ba đường trung tuyến.
Trong tam giác cân tại A, đường phân giác kẻ từ A đồng thời là:|Đường trung tuyến|Đường song song với BC|Cạnh bên|Đường xiên # Ngoài ra còn là đường cao, đường trung trực.`)]);
  E(7, /ba đường trung trực, ba đường cao/, 'td_7_dq2', [B(`
Giao điểm ba đường cao của tam giác gọi là gì?|Trực tâm|Trọng tâm|Điểm cách đều ba cạnh|Trung điểm # Ba đường cao đồng quy tại trực tâm.
Giao điểm ba đường trung trực của tam giác có tính chất gì?|Cách đều ba đỉnh|Cách đều ba cạnh|Chia mỗi đường theo tỉ lệ 2 : 1|Luôn nằm trên một cạnh # OA = OB = OC.
Trực tâm của tam giác vuông nằm ở đâu?|Trùng với đỉnh góc vuông|Trung điểm cạnh huyền|Bên trong tam giác|Bên ngoài tam giác # Hai cạnh góc vuông cũng là hai đường cao.
Trực tâm của tam giác tù nằm ở đâu?|Bên ngoài tam giác|Bên trong tam giác|Trên một cạnh|Trùng với đỉnh góc tù # Chỉ tam giác nhọn có trực tâm ở bên trong.
Trực tâm của tam giác nhọn nằm ở đâu?|Bên trong tam giác|Bên ngoài tam giác|Trên một cạnh|Tại một đỉnh # Cả ba chân đường cao đều nằm trên các cạnh.
Trong tam giác vuông, giao điểm ba đường trung trực nằm ở đâu?|Trung điểm cạnh huyền|Đỉnh góc vuông|Bên trong tam giác|Bên ngoài tam giác # Trung điểm cạnh huyền cách đều ba đỉnh.
Đường cao của tam giác là đường thế nào?|Kẻ từ một đỉnh và vuông góc với cạnh đối diện|Kẻ từ một đỉnh đến trung điểm cạnh đối diện|Vuông góc với một cạnh tại trung điểm|Chia đôi một góc # Mỗi tam giác có ba đường cao.
Đường trung trực của một cạnh tam giác có luôn đi qua đỉnh đối diện không?|Không, chỉ khi tam giác cân tại đỉnh đó|Có, luôn đi qua|Không bao giờ|Chỉ khi tam giác vuông # Tam giác cân thì đường trung trực của đáy đi qua đỉnh cân.
Ba nhà A, B, C không thẳng hàng muốn đào giếng cách đều cả ba nhà. Giếng đặt ở đâu?|Giao điểm ba đường trung trực của tam giác ABC|Trọng tâm tam giác ABC|Trực tâm tam giác ABC|Trung điểm AB # Điểm cách đều ba đỉnh.
H là trực tâm tam giác ABC. Đường thẳng AH có quan hệ gì với BC?|Vuông góc|Song song|Đi qua trung điểm BC|Trùng nhau # AH là đường cao kẻ từ A.
Tam giác nào có trọng tâm, trực tâm và điểm cách đều ba đỉnh trùng nhau?|Tam giác đều|Tam giác vuông|Tam giác tù|Tam giác vuông cân # Trong tam giác đều các đường này trùng nhau.`), [
    () => { const r = ri(3, 15); return I(`O là giao điểm ba đường trung trực của tam giác ABC, OA = ${r} cm. Tính OC.`, r, 'OA = OB = OC.', { u: 'cm', w: [2 * r] }); },
    () => { const a = ri(25, 75); return I(`Tam giác ABC nhọn, đường cao AH, B̂ = ${a}°. Tính góc BAH.`, 90 - a, `Tam giác ABH vuông tại H: 90° − ${a}° = ${90 - a}°.`, { u: '°', w: [a, 180 - a] }); },
    () => { const a = ri(40, 80); return I(`Tam giác ABC nhọn, hai đường cao BE và CF cắt nhau tại H, Â = ${a}°. Tính góc EHF.`, 180 - a, `Tứ giác AEHF có hai góc vuông nên góc EHF = 180° − ${a}° = ${180 - a}°.`, { u: '°', w: [a, 90 - a] }); },
    () => { const [a, b, c] = pick(PY); return I(`Tam giác ABC vuông tại A, BC = ${2 * c} cm, O là giao điểm ba đường trung trực. Tính OA.`, c, `O là trung điểm của BC nên OA = OB = OC = ${c} (cm).`, { u: 'cm', w: [2 * c] }); }]], { only: 1, tips: [['Ba đường trung trực đồng quy tại điểm cách đều ba đỉnh.', 'Ba đường cao đồng quy tại trực tâm.'], 'Nhầm trực tâm với trọng tâm.'] });
  E(7, /^Hình hộp chữ nhật và hình lập phương|^Hộp quà và chân/, 'td_7_hop', [[
    () => { const [a, b, h] = [ri(3, 12), ri(3, 12), ri(3, 12)]; return I(`Hình hộp chữ nhật có đáy ${a} cm × ${b} cm, cao ${h} cm. Tính diện tích xung quanh.`, 2 * (a + b) * h, `2 · (${a} + ${b}) · ${h} = ${2 * (a + b) * h} (cm²).`, { u: 'cm²', w: [2 * (a + b) * h + 2 * a * b, a * b * h] }); },
    () => { const a = ri(2, 12); return I(`Hình lập phương cạnh ${a} cm. Tính diện tích xung quanh.`, 4 * a * a, `4 · ${a}² = ${4 * a * a} (cm²).`, { u: 'cm²', w: [6 * a * a, a ** 3] }); },
    () => { const [a, b, h] = [ri(6, 20) / 10, ri(5, 12) / 10, ri(5, 12) / 10], v = +(a * b * h * 1000).toFixed(1); return W(`Bể cá hình hộp chữ nhật dài ${f(a)} m, rộng ${f(b)} m, cao ${f(h)} m. Bể chứa được nhiều nhất bao nhiêu lít nước? (1 m³ = 1000 l)`, v, 'l', [['Thể tích bể là:', `${f(a)} · ${f(b)} · ${f(h)} = ${f(+(a * b * h).toFixed(4))} (m³)`], ['Đổi ra lít:', `${f(+(a * b * h).toFixed(4))} m³ = ${f(v)} l`]]); },
    () => { const [a, b, h] = [ri(5, 8), ri(3, 5), pick([3, 4])]; return W(`Phòng học dài ${a} m, rộng ${b} m, cao ${h} m. Sơn bốn bức tường (không trừ cửa). Tính diện tích cần sơn.`, 2 * (a + b) * h, 'm²', [['Diện tích cần sơn là:', `2 · (${a} + ${b}) · ${h} = ${2 * (a + b) * h} (m²)`]], '', { w: [2 * (a + b) * h + a * b] }); },
    () => { const x = pick([['đỉnh', 8], ['cạnh', 12], ['mặt', 6], ['đường chéo', 4]]); return I(`Hình hộp chữ nhật có bao nhiêu ${x[0]}?`, x[1], 'Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh, 4 đường chéo.', { inp: 0, min: 1 }); }]]);
  E(7, /^Hình lăng trụ đứng/, 'td_7_lt3', [[
    () => { const [a, b, c] = pick(PY.slice(0, 4)), h = ri(4, 12); return I(`Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông ${a} cm và ${b} cm, chiều cao ${h} cm. Tính thể tích.`, a * b / 2 * h, `S đáy = ${a} · ${b} : 2 = ${a * b / 2}; V = ${a * b / 2} · ${h} = ${a * b / 2 * h} (cm³).`, { u: 'cm³', w: [a * b * h] }); },
    () => { const S = ri(6, 40), h = ri(3, 12); return I(`Lăng trụ đứng tứ giác có diện tích đáy ${S} cm², chiều cao ${h} cm. Tính thể tích.`, S * h, `V = S đáy · h = ${S} · ${h} = ${S * h} (cm³).`, { u: 'cm³', w: [r2(S * h / 3)] }); },
    () => { const x = pick([['tam giác', 'mặt', 5], ['tam giác', 'đỉnh', 6], ['tam giác', 'cạnh', 9], ['tứ giác', 'mặt', 6], ['tứ giác', 'đỉnh', 8], ['tứ giác', 'cạnh', 12]]); return I(`Hình lăng trụ đứng ${x[0]} có bao nhiêu ${x[1]}?`, x[2], 'Tam giác: 5 mặt, 6 đỉnh, 9 cạnh. Tứ giác: 6 mặt, 8 đỉnh, 12 cạnh.', { inp: 0, min: 1 }); },
    () => Q('Các mặt bên của hình lăng trụ đứng là hình gì?', 'Hình chữ nhật', ['Hình tam giác', 'Hình thang', 'Hình tròn'], 'Các cạnh bên vuông góc với đáy.'),
    () => { const a = ri(3, 8), h = ri(2, 4), l = ri(3, 7); return W(`Chiếc lều trại hình lăng trụ đứng tam giác: đáy tam giác có cạnh ${a} m, chiều cao tương ứng ${h} m, lều dài ${l} m. Tính thể tích phần không gian trong lều.`, a * h * l / 2, 'm³', [['Diện tích đáy là:', `${a} · ${h} : 2 = ${f(a * h / 2)} (m²)`], ['Thể tích là:', `${f(a * h / 2)} · ${l} = ${f(a * h * l / 2)} (m³)`]]); }]]);

  /* ================= LỚP 8 ================= */
  const x2 = 'x²';
  E(8, /^Phép nhân đa thức/, 'td_8_nhan', [[
    () => { const a = ri(2, 6), b = ri(2, 6); return Q(`Tính: ${a}xy · (x − ${b}y)`, `${a}x²y − ${a * b}xy²`, [`${a}x²y − ${b}xy²`, `${a}x² − ${a * b}y²`, `${a}x²y + ${a * b}xy²`], 'Nhân đơn thức với từng hạng tử.'); },
    () => { const a = ri(2, 6), b = ri(2, 6); return a === b ? null : Q(`Tính: (x + ${a}y)(x − ${b}y)`, alg(`x² ${sg(a - b)}xy − ${a * b}y²`), [alg(`x² ${sg(b - a)}xy − ${a * b}y²`), alg(`x² ${sg(a + b)}xy − ${a * b}y²`), `x² − ${a * b}y²`], `x² − ${b}xy + ${a}xy − ${a * b}y².`); },
    () => { const a = ri(2, 6), n = ri(2, 9); return Q(`Tính: ${a}x² · ${n}x³y`, `${a * n}x${sup(5)}y`, [`${a * n}x${sup(6)}y`, `${a + n}x${sup(5)}y`, `${a * n}x${sup(5)}y²`], 'Nhân các hệ số, cộng số mũ của cùng một biến.'); }]]);
  E(8, /^Phép chia đa thức cho đơn thức/, 'td_8_chia', [[
    () => { const c = ri(2, 5), a = ri(2, 6), b = ri(2, 6); return Q(`Tính: (${a * c}x³y² − ${b * c}x²y³) : ${c}x²y`, `${a}xy − ${b}y²`, [`${a}xy − ${b}xy²`, `${a}xy + ${b}y²`, `${a}x²y − ${b}y²`], 'Chia từng hạng tử của đa thức cho đơn thức rồi cộng các kết quả.'); },
    () => { const c = ri(2, 6), a = ri(2, 6); return Q(`Tính: ${a * c}x⁴y³ : ${c}x²y`, `${a}x²y²`, [`${a}x²y³`, `${a}x⁶y⁴`, `${a * c}x²y²`], 'Chia hệ số, trừ số mũ từng biến.'); },
    () => Q('Đơn thức nào chia hết cho 3x²y?', pick(['6x³y²', '9x²y', '12x⁴y³']), ['6xy²', '9x³', '12y²'], 'Mỗi biến của đơn thức chia phải có số mũ không lớn hơn số mũ của nó trong đơn thức bị chia.'),
    () => { const a = ri(2, 6), b = ri(2, 6); return Q(`Hình chữ nhật có diện tích ${a}x²y + ${b}xy² và chiều rộng xy. Chiều dài là:`, `${a}x + ${b}y`, [`${a}x² + ${b}y²`, `${a}x + ${b}`, `${a}xy + ${b}xy`], `(${a}x²y + ${b}xy²) : xy.`); }]]);
  E(8, /^Hiệu hai bình phương/, 'td_8_hdt', [[
    () => { const a = pick([99, 98, 101, 102, 51, 49, 103]), t = a > 75 ? 100 : 50, d = a - t; return I(`Tính nhanh: <b>${a}²</b>`, a * a, `(${t} ${sg(d)})² = ${f(t * t)} ${sg(2 * t * d)} + ${d * d} = ${f(a * a)}.`); },
    () => { const t = pick([30, 40, 50, 100]), d = ri(1, 4); return I(`Tính nhanh: <b>${t + d} · ${t - d}</b>`, t * t - d * d, `(${t} + ${d})(${t} − ${d}) = ${f(t * t)} − ${d * d} = ${f(t * t - d * d)}.`); },
    () => { const a = ri(2, 5), b = ri(1, 7); return Q(`Khai triển: (${a}x + ${b})²`, `${a * a}x² + ${2 * a * b}x + ${b * b}`, [`${a * a}x² + ${b * b}`, `${a * a}x² + ${a * b}x + ${b * b}`, `${a}x² + ${2 * a * b}x + ${b * b}`], '(A + B)² = A² + 2AB + B².'); },
    () => { const a = ri(2, 9); return Q(`Biểu thức nào là bình phương của một hiệu?`, `x² − ${2 * a}x + ${a * a}`, [`x² − ${2 * a}x − ${a * a}`, `x² − ${a}x + ${a * a}`, `x² − ${a * a}`], `(x − ${a})² = x² − ${2 * a}x + ${a * a}.`); },
    () => { const a = ri(2, 9), k = ri(2, 9); return W(`Một hình vuông cạnh ${a + k} cm bị cắt bỏ ở góc một hình vuông cạnh ${k} cm. Tính diện tích phần còn lại.`, (a + k) ** 2 - k * k, 'cm²', [['Diện tích phần còn lại là:', `${a + k}² − ${k}² = (${a + k} − ${k})(${a + k} + ${k}) = ${(a + k) ** 2 - k * k} (cm²)`]]); }]]);
  const P8 = L => polyStr(L).replace(/<sup>2<\/sup>/g, '²').replace(/<sup>3<\/sup>/g, '³'), p3 = (a, s) => P8([1, s * 3 * a, 3 * a * a, s * a ** 3]);
  E(8, /^Lập phương của một tổng/, 'td_8_lp', [[
    () => { const a = ri(1, 5), s = pick([1, -1]); return Q(`Khai triển: (x ${s > 0 ? '+' : '−'} ${a})³`, p3(a, s), [P8([1, 0, 0, s * a ** 3]), p3(a, -s), P8([1, s * a, a * a, s * a ** 3])], '(A ± B)³ = A³ ± 3A²B + 3AB² ± B³.'); },
    () => { const a = ri(1, 5), s = pick([1, -1]); return Q(`Viết ${p3(a, s)} dưới dạng lập phương:`, `(x ${s > 0 ? '+' : '−'} ${a})³`, [`(x ${s > 0 ? '−' : '+'} ${a})³`, `(x ${s > 0 ? '+' : '−'} ${a + 1})³`, `x³ ${s > 0 ? '+' : '−'} ${a + 1}`], `Kiểm tra: 3 · ${a} = ${3 * a}; ${a}³ = ${a ** 3}.`); },
    () => { const a = ri(1, 4), x = 10 - a, z = 100 - a; return I(`Tính nhanh giá trị của ${p3(a, 1)} tại x = ${x}.`, 1000, `(x + ${a})³ = (${x} + ${a})³ = 10³ = 1.000.`, { w: [100, 10000] }); },
    () => { const a = ri(2, 5); return I(`Hệ số của x² trong khai triển (x + ${a})³ là:`, 3 * a, `3 · x² · ${a} = ${3 * a}x².`, { w: [a, 3 * a * a, a ** 3] }); },
    () => { const a = ri(2, 4); return Q(`Khai triển: (${a}x + 1)³`, `${a ** 3}x³ + ${3 * a * a}x² + ${3 * a}x + 1`, [`${a ** 3}x³ + 1`, `${a}x³ + ${3 * a * a}x² + ${3 * a}x + 1`, `${a ** 3}x³ + ${3 * a}x² + ${3 * a * a}x + 1`], 'Lấy A = ' + a + 'x, B = 1.'); },
    () => { const a = ri(3, 9), n = nm(); return Q(`${n} viết: (x + ${a})³ = x³ + ${a ** 3}. ${n} thiếu gì?`, `Thiếu ${3 * a}x² + ${3 * a * a}x`, [`Thiếu ${a}x² + ${a * a}x`, `Thiếu ${3 * a}x`, 'Không thiếu gì'], `(x + ${a})³ = ${p3(a, 1)}.`); }]], { only: 1, tips: [['(A + B)³ = A³ + 3A²B + 3AB² + B³.', '(A − B)³ = A³ − 3A²B + 3AB² − B³.'], 'Viết (A + B)³ = A³ + B³.'] });
  E(8, /^Tổng và hiệu hai lập phương/, 'td_8_th', [[
    () => { const a = ri(1, 6), s = pick([1, -1]), S = s > 0 ? '+' : '−', T0 = s > 0 ? '−' : '+'; return Q(`Viết x³ ${S} ${a ** 3} dưới dạng tích:`, alg(`(x ${S} ${a})(x² ${T0} ${a}x + ${a * a})`), [alg(`(x ${S} ${a})(x² ${S} ${a}x + ${a * a})`), alg(`(x ${T0} ${a})(x² ${S} ${a}x + ${a * a})`), `(x ${S} ${a})³`], 'A³ + B³ = (A + B)(A² − AB + B²); A³ − B³ = (A − B)(A² + AB + B²).'); },
    () => { const a = ri(1, 6), s = pick([1, -1]), S = s > 0 ? '+' : '−', T0 = s > 0 ? '−' : '+'; return Q(`Rút gọn: (x ${S} ${a})(x² ${T0} ${a}x + ${a * a})`, `x³ ${S} ${a ** 3}`, [`x³ ${T0} ${a ** 3}`, `x³ ${S} ${a * a}`, p3(a, s)], 'Dùng hằng đẳng thức tổng (hiệu) hai lập phương.'); },
    () => { const a = ri(2, 5); return Q(`Viết ${a ** 3}x³ + 1 dưới dạng tích:`, `(${a}x + 1)(${a * a}x² − ${a}x + 1)`, [`(${a}x + 1)(${a * a}x² + ${a}x + 1)`, `(${a}x − 1)(${a * a}x² + ${a}x + 1)`, `(${a}x + 1)³`], `${a ** 3}x³ = (${a}x)³.`); },
    () => { const a = ri(1, 4), x = ri(2, 6); return I(`Tính giá trị của (x − ${a})(x² + ${a}x + ${a * a}) tại x = ${x}.`, x ** 3 - a ** 3, `= x³ − ${a ** 3} = ${x ** 3} − ${a ** 3} = ${x ** 3 - a ** 3}.`, { w: [x ** 3 + a ** 3] }); },
    () => { const s = ri(3, 8), p = ri(1, 5); return I(`Cho a + b = ${s}, ab = ${p}. Tính a³ + b³.`, s ** 3 - 3 * p * s, `a³ + b³ = (a + b)³ − 3ab(a + b) = ${s ** 3} − ${3 * p * s} = ${s ** 3 - 3 * p * s}.`, { w: [s ** 3, s ** 3 + 3 * p * s] }); },
    () => { const a = ri(2, 6); return Q(`Trong (x + ${a})(x² − ${a}x + ${a * a}), biểu thức x² − ${a}x + ${a * a} gọi là gì?`, 'Bình phương thiếu của hiệu', ['Bình phương của hiệu', 'Bình phương thiếu của tổng', 'Hiệu hai bình phương'], 'Vì hệ số của AB là 1 chứ không phải 2.'); }]], { only: 1, tips: [['A³ + B³ = (A + B)(A² − AB + B²).', 'A³ − B³ = (A − B)(A² + AB + B²).'], 'Nhầm dấu của AB trong ngoặc thứ hai.'] });
  E(8, /^Phân tích đa thức thành nhân tử/, 'td_8_nt', [[
    () => { const a = ri(2, 6), b = ri(2, 9); return Q(`Phân tích thành nhân tử: ${a}x² + ${a * b}x`, `${a}x(x + ${b})`, [`${a}(x² + ${b})`, `x(${a}x + ${b})`, `${a}x(x + ${a * b})`], `Nhân tử chung là ${a}x.`); },
    () => { const a = ri(2, 9); return Q(`Phân tích thành nhân tử: x² − ${a}x + xy − ${a}y`, `(x − ${a})(x + y)`, [`(x + ${a})(x − y)`, `(x − ${a})(x − y)`, `x(x − ${a} + y)`], `x(x − ${a}) + y(x − ${a}).`); },
    () => { const a = ri(2, 9); return Q(`Tìm x, biết: x² − ${a}x = 0`, `x = 0 hoặc x = ${a}`, [`x = ${a}`, 'x = 0', `x = 0 hoặc x = −${a}`], `x(x − ${a}) = 0.`); },
    () => { const a = ri(2, 9), b = ri(11, 40); return I(`Tính nhanh: ${b}² − ${b - 10}²`, (2 * b - 10) * 10, `(${b} − ${b - 10})(${b} + ${b - 10}) = 10 · ${2 * b - 10} = ${(2 * b - 10) * 10}.`); }]]);
  E(8, /^Tứ giác$/, 'td_8_tg', [[
    () => { const x = pick([60, 70, 80, 100, 110]); return I(`Tứ giác ABCD có Â = B̂ = 90°, Ĉ = ${x}°. Tính D̂.`, 180 - x, `360° − 90° − 90° − ${x}° = ${180 - x}°.`, { u: '°', w: [x] }); },
    () => { const [a, b, c, d] = pick([[1, 2, 3, 4], [2, 3, 3, 4], [1, 2, 2, 4], [3, 4, 5, 6]]), k = 360 / (a + b + c + d); return I(`Bốn góc của một tứ giác tỉ lệ với ${a}; ${b}; ${c}; ${d}. Tính góc lớn nhất.`, d * k, `Mỗi phần: 360° : ${a + b + c + d} = ${k}°; góc lớn nhất ${d} · ${k}° = ${d * k}°.`, { u: '°', w: [a * k] }); },
  ], B(`
Tổng bốn góc của một tứ giác lồi bằng bao nhiêu?|360°|180°|540°|270° # Chia tứ giác thành hai tam giác: 2 · 180° = 360°.
Một tứ giác có thể có nhiều nhất mấy góc tù?|3|4|2|1 # Bốn góc tù thì tổng lớn hơn 360°.
Một tứ giác có thể có bốn góc nhọn không?|Không|Có # Bốn góc nhọn có tổng nhỏ hơn 360°.
Tứ giác có mấy đường chéo?|2|1|4|3 # Nối hai cặp đỉnh đối nhau.
Trong tứ giác ABCD, đỉnh đối của A là đỉnh nào?|C|B|D|Không có # B và D là hai đỉnh kề với A.`)]);
  E(8, /^Hình thang cân/, 'td_8_thc', [[
    () => { const a = ri(4, 14), b = a + ri(1, 5) * 2; return I(`Hình thang cân ABCD (AB // CD) có AB = ${a} cm, CD = ${b} cm. Kẻ đường cao AH (H ∈ CD). Tính DH.`, (b - a) / 2, `DH = (CD − AB) : 2 = (${b} − ${a}) : 2 = ${(b - a) / 2} (cm).`, { u: 'cm', w: [b - a] }); },
    () => { const d = ri(5, 20); return I(`Hình thang cân ABCD (AB // CD) có AC = ${d} cm. Tính BD.`, d, 'Hai đường chéo của hình thang cân bằng nhau.', { u: 'cm', w: [2 * d] }); },
    () => { const [p, h, c] = pick(PY.slice(0, 5)), a = ri(3, 9); return W(`Mặt cắt một con đê là hình thang cân, đáy nhỏ ${a} m, đáy lớn ${a + 2 * p} m, chiều cao ${h} m. Tính độ dài cạnh bên.`, c, 'm', [['Hình chiếu của cạnh bên trên đáy lớn là:', `(${a + 2 * p} − ${a}) : 2 = ${p} (m)`], ['Độ dài cạnh bên là:', `√(${p}² + ${h}²) = ${c} (m)`]]); },
  ], B(`
Hình thang cân là hình thang có:|Hai góc kề một đáy bằng nhau|Hai cạnh đáy bằng nhau|Một góc vuông|Hai cạnh bên song song # Định nghĩa hình thang cân.
Hình thang có hai đường chéo bằng nhau là hình gì?|Hình thang cân|Hình bình hành|Hình thoi|Hình thang vuông # Dấu hiệu nhận biết hình thang cân.
Hai cạnh bên của hình thang cân thì:|Bằng nhau|Song song|Vuông góc|Khác nhau # Tính chất hình thang cân.
Hình thang có hai cạnh bên bằng nhau có luôn là hình thang cân không?|Không, có thể là hình bình hành|Có, luôn luôn # Hình bình hành cũng có hai cạnh bên bằng nhau.`)]);
  E(8, /^Hình bình hành/, 'td_8_bh', [B(`
Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường là hình gì?|Hình bình hành|Hình thang cân|Hình thoi|Hình chữ nhật # Dấu hiệu nhận biết hình bình hành.
Tứ giác có một cặp cạnh đối vừa song song vừa bằng nhau là:|Hình bình hành|Hình thang cân|Hình vuông|Hình thoi # Dấu hiệu nhận biết hình bình hành.
Trong hình bình hành, khẳng định nào <b>sai</b>?|Hai đường chéo bằng nhau|Các cạnh đối bằng nhau|Các góc đối bằng nhau|Hai đường chéo cắt nhau tại trung điểm mỗi đường # Hai đường chéo bằng nhau chỉ khi là hình chữ nhật.`), [
    () => { const a = ri(4, 15), b = ri(4, 15); return I(`Hình bình hành ABCD có AB = ${a} cm, BC = ${b} cm. Tính chu vi.`, 2 * (a + b), `2 · (${a} + ${b}) = ${2 * (a + b)} (cm).`, { u: 'cm', w: [a + b] }); },
    () => { const x = ri(20, 60); return I(`Hình bình hành ABCD có Â − B̂ = ${2 * x}°. Tính Â.`, 90 + x, `Â + B̂ = 180° nên Â = (180° + ${2 * x}°) : 2 = ${90 + x}°.`, { u: '°', w: [90 - x] }); }]]);
  E(8, /^Định lí Thalès trong tam giác/, 'td_8_tl', [[
    () => { const k = ri(2, 6), l = ri(2, 6), t = ri(2, 4); return I(`Tam giác ABC, MN // BC (M ∈ AB, N ∈ AC). AM = ${k} cm, MB = ${l} cm, AN = ${k * t} cm. Tính NC.`, l * t, `AM/MB = AN/NC ⇒ NC = ${l} · ${k * t} : ${k} = ${l * t} (cm).`, { u: 'cm', w: [k * t + l] }); },
    () => { const a = ri(2, 6), b = ri(2, 6), t = ri(2, 4), ok = Math.random() < .5; return Q(`Tam giác ABC có M ∈ AB, N ∈ AC, AM = ${a}, MB = ${b}, AN = ${a * t}, NC = ${b * t + (ok ? 0 : 1)}. MN có song song với BC không?`, ok ? 'Có' : 'Không', ['Có', 'Không'], `So sánh AM/MB = ${Fr(a, b)} và AN/NC = ${Fr(a * t, b * t + (ok ? 0 : 1))}.`); },
    () => { const a = ri(2, 9), b = ri(2, 9); return a === b ? null : Q(`Đoạn thẳng AB = ${a} dm, CD = ${b * 10} cm. Tỉ số AB : CD là:`, Fr(a, b), [Fr(a, b * 10), Fr(b, a), Fr(a * 10, b)], 'Đổi về cùng đơn vị đo rồi lập tỉ số.'); },
    () => { const k = ri(3, 8), l = ri(2, 6), t = ri(2, 5); return W(`Để đo khoảng cách BC qua hồ, người ta chọn A sao cho đo được AB = ${(k + l) * 10} m, trên AB lấy M với AM = ${k * 10} m, kẻ MN // BC, đo được MN = ${k * t} m. Tính BC.`, (k + l) * t, 'm', [['MN // BC nên MN/BC = AM/AB, suy ra BC là:', `${k * t} · ${(k + l) * 10} : ${k * 10} = ${(k + l) * t} (m)`]]); }]]);
  E(8, /^Đường trung bình/, 'td_8_tb', [[
    () => { const a = ri(3, 20); return I(`M, N lần lượt là trung điểm của AB, AC; MN = ${a} cm. Tính BC.`, 2 * a, `BC = 2 · MN = ${2 * a} (cm).`, { u: 'cm', w: [a / 2] }); },
    () => { const [a, b, c] = [ri(4, 9) * 2, ri(4, 9) * 2, ri(4, 7) * 2]; return I(`Tam giác ABC có chu vi ${a + b + c} cm. Tam giác có ba đỉnh là trung điểm ba cạnh có chu vi bằng bao nhiêu?`, (a + b + c) / 2, `Mỗi cạnh bằng nửa cạnh tương ứng: ${a + b + c} : 2 = ${(a + b + c) / 2} (cm).`, { u: 'cm', w: [(a + b + c) / 4] }); },
    () => { const a = ri(15, 60); return W(`Để đo khoảng cách BC giữa hai điểm bị ngăn bởi cái ao, người ta chọn điểm A, lấy M, N là trung điểm của AB, AC và đo được MN = ${a} m. Tính BC.`, 2 * a, 'm', [['MN là đường trung bình của tam giác ABC nên BC dài là:', `2 · ${a} = ${2 * a} (m)`]], '', { w: [a / 2] }); },
    () => Q('Đường trung bình của tam giác là gì?', 'Đoạn nối trung điểm hai cạnh', ['Đoạn nối đỉnh với trung điểm cạnh đối diện', 'Đoạn vuông góc với một cạnh tại trung điểm', 'Đoạn chia đôi một góc'], 'Mỗi tam giác có ba đường trung bình.'),
    () => { const x = ri(30, 80); return I(`MN là đường trung bình của tam giác ABC (M ∈ AB, N ∈ AC), B̂ = ${x}°. Tính góc AMN.`, x, 'MN // BC nên hai góc đồng vị bằng nhau.', { u: '°', w: [180 - x] }); }]]);
  E(8, /đường phân giác của tam giác/, 'td_8_pg', [[
    () => { const [p, q] = cop(2, 7), k = ri(2, 4), t = ri(2, 4); return I(`AD là đường phân giác của tam giác ABC (D ∈ BC). AB = ${p * k} cm, AC = ${q * k} cm, DB = ${p * t} cm. Tính DC.`, q * t, `DB/DC = AB/AC = ${Fr(p, q)} ⇒ DC = ${q * t} (cm).`, { u: 'cm', w: [p * t] }); },
    () => { const [p, q] = cop(2, 7), k = ri(2, 4), t = ri(2, 4); return I(`AD là đường phân giác của tam giác ABC (D ∈ BC). DB = ${p * t} cm, DC = ${q * t} cm, AB = ${p * k} cm. Tính AC.`, q * k, `AB/AC = DB/DC = ${Fr(p, q)} ⇒ AC = ${q * k} (cm).`, { u: 'cm', w: [p * k] }); },
    () => Q('AD là đường phân giác của tam giác ABC (D ∈ BC). Tỉ lệ thức nào đúng?', 'DB/DC = AB/AC', ['DB/DC = AC/AB', 'DB/BC = AB/AC', 'DB/DC = AD/BC'], 'Đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề.'),
    () => { const [p, q] = cop(2, 7), s = ri(3, 9); return I(`AD là đường phân giác của tam giác ABC, AB/AC = ${Fr(p, q)}. Diện tích tam giác ABD là ${p * s} cm². Tính diện tích tam giác ACD.`, q * s, `Hai tam giác chung đường cao từ A nên tỉ số diện tích bằng DB/DC = ${Fr(p, q)}: ${q * s} cm².`, { u: 'cm²', w: [p * s] }); }]]);
  E(8, /^Biểu diễn dữ liệu bằng bảng|^Phân tích số liệu thống kê/, 'td_8_bd', [B(`
Muốn biểu diễn sự thay đổi của một đại lượng theo thời gian, nên dùng biểu đồ nào?|Biểu đồ đoạn thẳng|Biểu đồ hình quạt tròn|Biểu đồ tranh # Biểu đồ đoạn thẳng cho thấy xu hướng tăng giảm.
Muốn biểu diễn tỉ lệ các phần so với toàn thể, nên dùng biểu đồ nào?|Biểu đồ hình quạt tròn|Biểu đồ đoạn thẳng|Biểu đồ cột kép # Cả hình tròn ứng với 100%.
Muốn so sánh số học sinh nam và nữ của từng lớp, nên dùng biểu đồ nào?|Biểu đồ cột kép|Biểu đồ hình quạt tròn|Biểu đồ đoạn thẳng đơn # Mỗi lớp có hai cột đặt cạnh nhau.
Biểu đồ cột có gốc trục đứng không bắt đầu từ 0 dễ gây hiểu nhầm điều gì?|Chênh lệch giữa các cột trông lớn hơn thực tế|Số cột nhiều hơn|Tên các đối tượng bị sai # Cần đọc kĩ số ghi trên trục.
Phần trăm trên biểu đồ hình quạt tròn cộng lại bằng bao nhiêu?|100%|360%|50% # Toàn bộ hình tròn là 100%.`), [
    () => { const a = ri(20, 60), b = a + ri(3, 20), p = r2((b - a) / a * 100); return I(`Doanh thu tháng 1 là ${a} triệu đồng, tháng 2 là ${b} triệu đồng. Doanh thu tăng bao nhiêu triệu đồng?`, b - a, `${b} − ${a} = ${b - a} (triệu đồng).`, { u: 'triệu đồng' }); },
    () => { const a = pick([20, 40, 50, 80]), p = pick([10, 20, 25, 50]), b = a * (100 + p) / 100; return I(`Số lượt khách tuần trước là ${a}, tuần này là ${f(b)}. Số lượt khách tăng bao nhiêu phần trăm?`, p, `(${f(b)} − ${a}) : ${a} = ${p}%.`, { u: '%', w: [b - a] }); },
    () => { const p = pick([15, 20, 25, 30, 45]), n = pick([40, 80, 120, 200]); return I(`Biểu đồ hình quạt cho biết ${p}% học sinh thích bơi. Trong ${n} học sinh, có bao nhiêu bạn thích bơi?`, n * p / 100, `${n} · ${p}% = ${n * p / 100}.`, { w: [p] }); }]]);
  E(8, /^Công thức lãi kép/, 'td_8_lk', [[
    () => { const P = ri(1, 9) * 100, r = pick([5, 6, 7, 8]); return W(`Gửi ${P} triệu đồng, lãi suất ${r}%/năm. Sau 1 năm nhận được cả gốc và lãi bao nhiêu triệu đồng?`, P * (100 + r) / 100, 'triệu đồng', [['Số tiền nhận được là:', `${P} · (1 + ${r}%) = ${f(P * (100 + r) / 100)} (triệu đồng)`]], '', { w: [P * r / 100] }); },
    () => Q('Công thức tính số tiền nhận được sau n năm theo thể thức lãi kép (vốn P, lãi suất r mỗi năm) là:', 'P(1 + r)ⁿ', ['P(1 + nr)', 'P + rⁿ', 'P · r · n'], 'Lãi của năm trước được cộng vào vốn của năm sau.'),
    () => { const P = ri(1, 5) * 100, r = 10; return I(`Gửi ${P} triệu đồng, lãi kép 10%/năm. Sau 2 năm, số tiền <b>lãi</b> là bao nhiêu triệu đồng?`, r2(P * .21), `${P} · 1,1² − ${P} = ${f(r2(P * 1.21))} − ${P} = ${f(r2(P * .21))}.`, { u: 'triệu đồng', w: [P * .2] }); },
    () => { const P = ri(1, 5) * 100, r = 10; return Q(`Gửi ${P} triệu đồng trong 2 năm, lãi suất 10%/năm. Lãi kép nhiều hơn lãi đơn bao nhiêu triệu đồng?`, f(P * .01), [f(P * .1), f(P * .2), '0'], `Lãi kép ${f(r2(P * .21))}, lãi đơn ${f(P * .2)}.`); }]]);
  const pt = (a, b) => `<span class="fr"><b>${a}</b><b>${b}</b></span>`;
  const khong = [
    () => { const a = ri(1, 9); return Q(`Điều kiện xác định của phân thức ${pt('2x', `x − ${a}`)} là:`, `x ≠ ${a}`, [`x ≠ −${a}`, 'x ≠ 0', `x = ${a}`], `Mẫu khác 0: x − ${a} ≠ 0.`); },
    () => { const a = ri(1, 9); return Q(`Điều kiện xác định của phân thức ${pt('5', `x² − ${a * a}`)} là:`, `x ≠ ${a} và x ≠ −${a}`, [`x ≠ ${a}`, `x ≠ ${a * a}`, 'x ≠ 0'], `x² − ${a * a} = (x − ${a})(x + ${a}).`); }];
  E(8, /^Phân thức đại số$/, 'td_8_pt1', [khong.concat([
    () => { const a = ri(2, 5), b = ri(2, 5); return Q(`Hai phân thức nào bằng nhau?`, `${pt('x', 'y')} và ${pt(`${a}x`, `${a}y`)}`, [`${pt('x', 'y')} và ${pt(`x + ${a}`, `y + ${a}`)}`, `${pt('x', 'y')} và ${pt('y', 'x')}`, `${pt('x', 'y')} và ${pt(`${a}x`, 'y')}`], `Kiểm tra tích chéo: x · ${a}y = y · ${a}x.`); },
    () => { const a = ri(1, 6), x = a + ri(1, 5), k = ri(1, 4), n = (x - a) * k - x; return n < 1 ? null : I(`Tính giá trị của phân thức ${pt(`x + ${n}`, `x − ${a}`)} tại x = ${x}.`, k, `(${x} + ${n}) : (${x} − ${a}) = ${x + n} : ${x - a} = ${k}.`); },
    () => { const a = ri(2, 9); return Q(`Tử thức và mẫu thức của ${pt(`x + ${a}`, 'x²')} là:`, `Tử x + ${a}, mẫu x²`, [`Tử x², mẫu x + ${a}`, `Tử x, mẫu ${a}`, `Tử ${a}, mẫu x²`], 'Tử thức viết trên, mẫu thức viết dưới.'); }])], { only: 1 });
  E(8, /^Tính chất cơ bản của phân thức/, 'td_8_pt2', [[
    () => { const a = ri(1, 9), k = ri(2, 6); return Q(`Rút gọn: ${pt(`${k}(x + ${a})`, `x² − ${a * a}`)}`, pt(k, `x − ${a}`), [pt(k, `x + ${a}`), pt(k, `x² − ${a}`), `${k}(x − ${a})`], `x² − ${a * a} = (x − ${a})(x + ${a}).`); },
    () => { const c = ri(2, 6), a = ri(2, 5), b = ri(2, 5); return a === b ? null : Q(`Rút gọn: ${pt(`${a * c}x²y`, `${b * c}xy²`)}`, gc(a, b) > 1 ? pt(alg(`${a / gc(a, b)}x`), alg(`${b / gc(a, b)}y`)) : pt(`${a}x`, `${b}y`), [pt(`${a}xy`, `${b}`), pt(`${a}`, `${b}`), pt(`${b}y`, `${a}x`)], `Chia cả tử và mẫu cho ${c * gc(a, b)}xy.`); },
    () => { const a = ri(1, 9), b = ri(1, 9); return a === b ? null : Q(`Mẫu thức chung của ${pt('1', `x − ${a}`)} và ${pt('1', `x + ${b}`)} là:`, `(x − ${a})(x + ${b})`, [`x − ${a}`, `2x + ${b - a}`.replace('+ -', '− '), `x² − ${a * b}`], 'Hai mẫu không có nhân tử chung nên lấy tích.'); },
    () => { const a = ri(2, 9); return Q(`Phân thức ${pt(`${a} − x`, `x − ${a}`)} (x ≠ ${a}) bằng:`, '−1', ['1', '0', `${a}`], `${a} − x = −(x − ${a}).`); },
    () => { const a = ri(2, 6), b = ri(1, 9); return Q(`Điền đa thức thích hợp: ${pt('x', `x + ${b}`)} = ${pt('?', `${a}(x + ${b})`)}`, `${a}x`, [`x + ${a}`, `${a}`, `${a}x + ${b}`], `Nhân cả tử và mẫu với ${a}.`); }]], { only: 1 });
  E(8, /^Phép cộng và phép trừ phân thức/, 'td_8_pt3', [[
    () => { const a = ri(1, 9), b = ri(1, 9), c = ri(1, 7), s = pick([1, -1]); return a === b && s < 0 ? null : Q(`Tính: ${pt(a, `x + ${c}`)} ${s > 0 ? '+' : '−'} ${pt(b, `x + ${c}`)}`, a + s * b < 0 ? `−${pt(-(a + s * b), `x + ${c}`)}` : pt(a + s * b, `x + ${c}`), [pt(Math.abs(a - s * b) || a + 12, `x + ${c}`), pt(Math.abs(a + s * b), `2x + ${2 * c}`)], 'Cùng mẫu: cộng (trừ) tử, giữ nguyên mẫu.'); },
    () => { const a = ri(1, 6); return Q(`Tính: ${pt('1', 'x')} − ${pt('1', `x + ${a}`)}`, pt(a, `x(x + ${a})`), [pt('0', `x(x + ${a})`), pt(`2x + ${a}`, `x(x + ${a})`), pt(`−${a}`, `x(x + ${a})`)], `(x + ${a} − x) : [x(x + ${a})].`); },
    () => { const a = ri(1, 6); return Q(`Tính: ${pt('x²', `x − ${a}`)} − ${pt(a * a, `x − ${a}`)}`, `x + ${a}`, [`x − ${a}`, `x² − ${a}`, '1'], `(x² − ${a * a}) : (x − ${a}) = x + ${a}.`); },
    () => { const a = ri(1, 6), b = ri(1, 6); return Q(`Tính: ${pt(a, 'x')} + ${pt(b, 'y')}`, pt(alg(`${a}y + ${b}x`), 'xy'), [pt(a + b, 'x + y'), pt(a + b, 'xy'), pt(alg(`${a}x + ${b}y`), 'xy')].filter((_, i) => i < 2 || a !== b), 'Quy đồng mẫu thức chung xy.'); },
    () => { const v = ri(10, 40); return Q(`Một ca nô có vận tốc riêng x km/h, dòng nước chảy 3 km/h. Thời gian đi xuôi dòng ${v} km rồi ngược dòng ${v} km là:`, `${pt(v, 'x + 3')} + ${pt(v, 'x − 3')}`, [`${pt(2 * v, 'x')}`, `${pt(v, 'x + 3')} − ${pt(v, 'x − 3')}`, `${pt(2 * v, '2x + 3')}`], 'Xuôi dòng: x + 3; ngược dòng: x − 3.'); }]], { only: 1 });
  E(8, /^Phép nhân và phép chia phân thức/, 'td_8_pt4', [[
    () => { const a = ri(2, 6), b = ri(2, 6); return Q(`Tính: ${pt(`${a}x`, 'y')} · ${pt('y²', `${a * b}x²`)}`, pt('y', `${b}x`), [pt('y', `${b}x²`), pt('x', `${b}y`), pt(`y²`, `${b}x`)], 'Nhân tử với tử, mẫu với mẫu rồi rút gọn.'); },
    () => { const a = ri(1, 7), k = ri(2, 6); return Q(`Tính: ${pt(`x² − ${a * a}`, `${k}x`)} · ${pt('x', `x − ${a}`)}`, pt(`x + ${a}`, k), [pt(`x − ${a}`, k), `${k}(x + ${a})`, pt(`x + ${a}`, `${k}x`)], `x² − ${a * a} = (x − ${a})(x + ${a}).`); },
    () => { const a = ri(1, 7); return Q(`Phân thức nghịch đảo của ${pt(`x + ${a}`, 'x²')} là:`, pt('x²', `x + ${a}`), [`−${pt(`x + ${a}`, 'x²')}`, pt(`x − ${a}`, 'x²'), pt('x²', `x − ${a}`)], 'Đổi chỗ tử và mẫu.'); },
    () => { const a = ri(1, 7), k = ri(2, 6); return Q(`Tính: ${pt(`x + ${a}`, 'x')} : ${pt(`x + ${a}`, k)}`, pt(k, 'x'), [pt('x', k), `${k}x`, pt(`(x + ${a})²`, `${k}x`)], `Nhân với phân thức nghịch đảo ${pt(k, `x + ${a}`)}.`); },
    () => { const a = ri(2, 6), b = ri(2, 6); return a === b ? null : Q(`Hình chữ nhật có diện tích ${pt(a, 'x')} (cm²), chiều rộng ${pt(b, 'x²')} (cm). Chiều dài là:`, `${b === 1 ? '' : gc(a, b) === b ? alg(`${a / b}x`) : pt(alg(`${a / gc(a, b)}x`), b / gc(a, b))} cm`, [`${pt(a * b, 'x³')} cm`, `${pt(b, `${a}x`)} cm`], `${pt(a, 'x')} : ${pt(b, 'x²')} = ${pt(a, 'x')} · ${pt('x²', b)}.`); }]], { only: 1 });
  E(8, /^Phương trình bậc nhất một ẩn/, 'td_8_ptbn', [B(`
Phương trình nào là phương trình bậc nhất một ẩn?|3x − 5 = 0|x² − 1 = 0|0x + 4 = 0|x + y = 2 # Dạng ax + b = 0 với a ≠ 0.
Phương trình 0x = 5 có mấy nghiệm?|Vô nghiệm|Vô số nghiệm|1 nghiệm|2 nghiệm # Không có x nào để 0 = 5.
Phương trình 0x = 0 có mấy nghiệm?|Vô số nghiệm|Vô nghiệm|1 nghiệm|2 nghiệm # Mọi x đều thoả mãn.
Khi chuyển một hạng tử từ vế này sang vế kia, ta phải:|Đổi dấu hạng tử đó|Giữ nguyên dấu|Nhân hạng tử với 2|Bỏ hạng tử # Quy tắc chuyển vế.`), [
    () => { const x = ri(-6, 9), a = ri(2, 6); return Q(`x = ${m(x)} là nghiệm của phương trình nào?`, alg(`${a}x ${sg(-a * x)} = 0`), [alg(`${a}x ${sg(a * x || 3)} = 0`), alg(`${a}x ${sg(-a * x + a)} = 0`), alg(`x ${sg(x + 1)} = 0`)].filter((_, i) => i || x), `Thay x = ${m(x)} vào vế trái được 0.`); }]]);
  E(8, /^Giải bài toán bằng cách lập phương trình/, 'td_8_lpt', [[
    () => { const v1 = pick([40, 45, 50, 60]), v2 = pick([30, 36]), [a, b, S] = pick([[40, 60, 120], [30, 40, 120], [40, 50, 200], [45, 60, 180], [30, 60, 60]]), h = S / a - S / b; return W(`Một người đi từ A đến B với vận tốc ${a} km/h, lúc về đi với vận tốc ${b} km/h nên thời gian về ít hơn thời gian đi ${f(h)} giờ. Tính quãng đường AB.`, S, 'km', [['Gọi quãng đường AB là x (km). Ta có phương trình:', `x/${a} − x/${b} = ${f(h)}`], ['Giải phương trình được:', `x = ${S}`]]); },
    () => { const g = ri(5, 25), h = ri(5, 25), c = 2 * g + 4 * h; return W(`Vừa gà vừa chó có ${g + h} con, ${c} chân. Hỏi có bao nhiêu con gà?`, g, 'con', [['Gọi số gà là x thì số chó là:', `${g + h} − x`], ['Ta có phương trình:', `2x + 4(${g + h} − x) = ${c}`], ['Giải phương trình được:', `x = ${g}`]], '', { w: [h] }); },
    () => { const x = ri(20, 60), k = ri(5, 15) * 2; return W(`Thư viện có hai kệ sách, kệ một có gấp đôi kệ hai. Nếu chuyển ${k} quyển từ kệ một sang kệ hai thì hai kệ bằng nhau. Lúc đầu kệ hai có bao nhiêu quyển?`, 2 * k, 'quyển', [['Gọi số sách kệ hai là x thì kệ một là 2x. Ta có:', `2x − ${k} = x + ${k}`], ['Giải phương trình được:', `x = ${2 * k}`]], '', { w: [4 * k] }); },
    () => { const n = ri(10, 60), t = n + n + 1 + n + 2; return I(`Tổng của ba số tự nhiên liên tiếp là ${t}. Tìm số nhỏ nhất.`, n, `x + (x + 1) + (x + 2) = ${t} ⇒ 3x = ${t - 3} ⇒ x = ${n}.`, { w: [n + 1, n + 2] }); }]]);
  const LX = (n, ev) => ev;
  const xs8 = [
    () => { const n = ri(12, 30), k = pick([2, 3, 5]), c = Math.floor(n / k); return Q(`Các thẻ đánh số từ 1 đến ${n}. Rút ngẫu nhiên 1 thẻ. Xác suất rút được thẻ ghi số chia hết cho ${k} là:`, Fr(c, n), uni([Fr(c + 1, n), Fr(k, n), Fr(c, n - 1), Fr(1, k)]).filter(x => x !== Fr(c, n)).slice(0, 3), `Có ${c} số chia hết cho ${k} trong ${n} số.`); },
    () => { const [a, b, c] = [ri(2, 8), ri(2, 8), ri(2, 8)], s = a + b + c; return Q(`Túi có ${a} viên bi đỏ, ${b} viên bi xanh, ${c} viên bi vàng. Lấy ngẫu nhiên 1 viên. Xác suất lấy được bi <b>không phải màu đỏ</b> là:`, Fr(b + c, s), uni([Fr(a, s), Fr(b, s), Fr(c, s), Fr(b + c, s + 1)]).filter(x => x !== Fr(b + c, s)).slice(0, 3), `Có ${b} + ${c} = ${b + c} viên không đỏ trong ${s} viên.`); },
    () => { const g = ri(12, 22), b = ri(12, 22); return g === b ? null : Q(`Một lớp có ${g} nữ, ${b} nam. Chọn ngẫu nhiên 1 bạn đi trực. Xác suất chọn được bạn nữ là:`, Fr(g, g + b), uni([Fr(b, g + b), Fr(g, b), Fr(1, g)]), `${g} kết quả thuận lợi trong ${g + b} kết quả có thể.`); }];
  E(8, /^Kết quả có thể và kết quả thuận lợi/, 'td_8_kq', [[
    () => { const x = pick([['số chấm là số nguyên tố', 3, '2, 3, 5'], ['số chấm chia hết cho 3', 2, '3, 6'], ['số chấm lớn hơn 1', 5, '2, 3, 4, 5, 6'], ['số chấm là số lẻ', 3, '1, 3, 5']]); return I(`Gieo một con xúc xắc. Có bao nhiêu kết quả thuận lợi cho biến cố “${x[0]}”?`, x[1], `Các kết quả thuận lợi: ${x[2]}.`, { inp: 0, min: 1 }); },
    () => { const n = ri(10, 30), k = pick([3, 4, 5]); return I(`Rút 1 thẻ trong các thẻ đánh số từ 1 đến ${n}. Số kết quả thuận lợi cho biến cố “rút được số chia hết cho ${k}” là:`, Math.floor(n / k), `Đó là ${Array.from({ length: Math.floor(n / k) }, (_, i) => (i + 1) * k).join(', ')}.`, { min: 1 }); },
    () => { const a = ri(3, 9), b = ri(3, 9); return I(`Hộp có ${a} bút xanh, ${b} bút đỏ. Lấy ngẫu nhiên 1 bút. Có bao nhiêu kết quả thuận lợi cho biến cố “lấy được bút xanh”?`, a, `Mỗi bút xanh là một kết quả thuận lợi.`, { min: 1, w: [b, a + b] }); },
    () => { const n = pick([['MATHS', 5], ['SCHOOL', 6], ['BANANA', 6]]); return I(`Chọn ngẫu nhiên một chữ cái trong từ “${n[0]}”. Có bao nhiêu kết quả có thể (tính cả các chữ giống nhau ở vị trí khác nhau)?`, n[1], `Có ${n[1]} vị trí.`, { inp: 0, min: 1 }); }]]);
  E(8, /^Cách tính xác suất/, 'td_8_xs', [xs8]);
  E(8, /^Mối liên hệ giữa xác suất thực nghiệm/, 'td_8_tn', [[
    () => { const n = pick([100, 200, 500]), k = ri(10, n / 2); return Q(`Kiểm tra ${n} bóng đèn thấy ${k} bóng hỏng. Xác suất của biến cố “bóng đèn bị hỏng” được ước lượng bằng:`, f(k / n), uni([f(r2((n - k) / n)), f(+(k / n / 10).toFixed(4)), f(+((k + 5) / n).toFixed(3))]).filter(x => x !== f(k / n)), `${k} : ${n} = ${f(k / n)}.`); },
    () => { const p = pick([.02, .05, .1, .2]), n = pick([500, 1000, 2000]); return W(`Xác suất một sản phẩm bị lỗi được ước lượng là ${f(p)}. Trong ${f(n)} sản phẩm, dự đoán có khoảng bao nhiêu sản phẩm bị lỗi?`, Math.round(p * n), 'sản phẩm', [['Số sản phẩm lỗi khoảng:', `${f(n)} · ${f(p)} = ${f(Math.round(p * n))} (sản phẩm)`]]); },
    () => { const p = pick([.4, .6, .75, .8]), n = pick([20, 40, 60]); return I(`Một cầu thủ ném phạt có xác suất thành công ước lượng ${f(p)}. Ném ${n} lần, dự đoán thành công khoảng bao nhiêu lần?`, Math.round(p * n), `${n} · ${f(p)} = ${Math.round(p * n)}.`); },
  ], B(`
Khi số lần thực hiện phép thử càng lớn, xác suất thực nghiệm thường thế nào so với xác suất?|Càng gần xác suất|Càng xa xác suất|Luôn bằng 0|Luôn bằng 1 # Vì vậy có thể dùng xác suất thực nghiệm để ước lượng xác suất.
Tung đồng xu cân đối 1.000 lần, số lần mặt sấp dự đoán khoảng bao nhiêu?|500|1.000|100|250 # 1.000 · 0,5 = 500.
Tung đồng xu cân đối 10 lần được 7 lần sấp. Xác suất thực nghiệm của biến cố “mặt sấp” là:|0,7|0,5|0,3|7 # Số lần xảy ra chia cho số lần thực hiện.`)]);
  E(8, /^Hai tam giác đồng dạng|^Ba trường hợp đồng dạng/, 'td_8_dd', [B(`
Hai tam giác có hai cặp góc bằng nhau thì đồng dạng theo trường hợp nào?|Góc – góc|Cạnh – cạnh – cạnh|Cạnh – góc – cạnh|Chưa đủ điều kiện # Cặp góc còn lại cũng bằng nhau.
ΔABC ∽ ΔMNP. Cặp góc nào bằng nhau?|Â = M̂|Â = N̂|B̂ = P̂|Ĉ = M̂ # Các đỉnh viết theo thứ tự tương ứng.
ΔABC ∽ ΔMNP. Tỉ lệ thức nào đúng?|AB/MN = BC/NP|AB/NP = BC/MN|AB/MN = NP/BC|AB/MP = AC/MN # Các cạnh tương ứng tỉ lệ.
Hai tam giác bằng nhau thì có đồng dạng không?|Có, với tỉ số 1|Không|Chỉ khi là tam giác đều|Chỉ khi là tam giác vuông # Tỉ số đồng dạng bằng 1.
Hai tam giác đều bất kì có đồng dạng không?|Có|Không # Các góc đều bằng 60°.`), [
    () => { const [a, b, c] = pick([[2, 3, 4], [3, 4, 6], [4, 5, 6], [3, 5, 7]]), k = ri(2, 4), ok = Math.random() < .5; return Q(`Tam giác có ba cạnh ${a}; ${b}; ${c} và tam giác có ba cạnh ${a * k}; ${b * k}; ${c * k + (ok ? 0 : 1)} có đồng dạng không?`, ok ? 'Có' : 'Không', ['Có', 'Không'], ok ? `Các tỉ số cạnh đều bằng ${F(1, k)}.` : 'Ba tỉ số cạnh không bằng nhau.'); },
    () => { const a = ri(30, 70), b = ri(40, 80); return I(`ΔABC ∽ ΔDEF, Â = ${a}°, B̂ = ${b}°. Tính F̂.`, 180 - a - b, `F̂ = Ĉ = 180° − ${a}° − ${b}° = ${180 - a - b}°.`, { u: '°' }); }]]);
  E(8, /^Định lí Pythagore/, 'td_8_py', [[
    () => { const [a, b, c] = pick(PY); return W(`Một chiếc thang dài ${c} dm dựa vào tường, chân thang cách tường ${a} dm. Thang chạm tường ở độ cao bao nhiêu?`, b, 'dm', [['Độ cao cần tìm là:', `√(${c}² − ${a}²) = √${b * b} = ${b} (dm)`]], '', { w: [c - a] }); },
    () => { const [a, b, c] = pick(PY); return Q('Bộ ba số nào là độ dài ba cạnh của một tam giác vuông?', `${a}; ${b}; ${c}`, [`${a}; ${b}; ${c + 1}`, `${a + 1}; ${b}; ${c}`, `${a}; ${b + 1}; ${c + 2}`].filter(s => { const [x, y, z] = s.split('; ').map(Number); return x * x + y * y !== z * z; }), `${a}² + ${b}² = ${c * c} = ${c}².`); },
    () => { const [a, b, c] = pick(PY); return W(`Từ A đi về hướng đông ${a} km rồi rẽ hướng bắc ${b} km đến B. Khoảng cách từ A đến B theo đường chim bay là bao nhiêu?`, c, 'km', [['Khoảng cách AB là:', `√(${a}² + ${b}²) = ${c} (km)`]], '', { w: [a + b] }); },
    () => { const [a, b, c] = pick(PY); return I(`Màn hình hình chữ nhật dài ${b} inch, rộng ${a} inch. Tính độ dài đường chéo.`, c, `√(${a}² + ${b}²) = ${c}.`, { u: 'inch', w: [a + b] }); }]]);
  E(8, /^Các trường hợp đồng dạng của hai tam giác vuông/, 'td_8_vuong', [B(`
Hai tam giác vuông có một cặp góc nhọn bằng nhau thì:|Đồng dạng|Bằng nhau|Chưa đủ điều kiện đồng dạng|Có cạnh huyền bằng nhau # Đã có sẵn cặp góc vuông bằng nhau.
Hai tam giác vuông có hai cạnh góc vuông tương ứng tỉ lệ thì:|Đồng dạng|Bằng nhau|Chưa kết luận được|Cùng cân # Trường hợp hai cạnh góc vuông.
Hai tam giác vuông có cạnh huyền và một cạnh góc vuông tương ứng tỉ lệ thì:|Đồng dạng|Bằng nhau|Chưa kết luận được|Có chu vi bằng nhau # Trường hợp cạnh huyền – cạnh góc vuông.
Tam giác ABC vuông tại A, đường cao AH. Tam giác nào đồng dạng với tam giác ABC?|ΔHBA|ΔHAB|ΔBHA|ΔABH # ΔHBA vuông tại H, chung góc B.
Tam giác ABC vuông tại A, đường cao AH. Hệ thức nào đúng?|AB² = BH · BC|AB² = CH · BC|AH² = AB · AC|AB² = AH · BC # Suy ra từ ΔABC ∽ ΔHBA.
Tam giác ABC vuông tại A, đường cao AH. Hệ thức nào đúng với AH?|AH² = HB · HC|AH² = AB · AC|AH = HB + HC|AH² = BC · HB # Suy ra từ ΔHBA ∽ ΔHAC.`), [
    () => { const [a, b, c] = pick(PY.slice(0, 5)), k = ri(2, 4); return I(`Tam giác ABC vuông tại A và tam giác DEF vuông tại D có B̂ = Ê. AB = ${a} cm, AC = ${b} cm, DE = ${a * k} cm. Tính DF.`, b * k, `ΔABC ∽ ΔDEF (g.g) với AB/DE = ${F(1, k)} ⇒ DF = ${b} · ${k} = ${b * k} (cm).`, { u: 'cm', w: [a * k, c * k] }); },
    () => { const h = ri(2, 6), k = pick([2, 3]), x = h, y = h * k; return I(`Tam giác ABC vuông tại A, đường cao AH, HB = ${x} cm, HC = ${x * k * k} cm. Tính AH.`, x * k, `AH² = ${x} · ${x * k * k} = ${(x * k) ** 2} ⇒ AH = ${x * k} (cm).`, { u: 'cm', w: [x * (1 + k * k)] }); },
    () => { const [a, b, c] = pick([[15, 20, 25], [30, 40, 50], [6, 8, 10]]), v = a * b / c; return I(`Tam giác ABC vuông tại A, AB = ${a} cm, AC = ${b} cm, BC = ${c} cm. Tính đường cao AH.`, v, `AH · BC = AB · AC ⇒ AH = ${a} · ${b} : ${c} = ${f(v)} (cm).`, { u: 'cm' }); },
    () => { const h = ri(12, 18) / 10, b = pick([1.2, 1.5, 2]), k = ri(4, 9); return W(`Cùng lúc, một người cao ${f(h)} m có bóng dài ${f(b)} m, một cột cờ có bóng dài ${f(+(b * k).toFixed(1))} m. Cột cờ cao bao nhiêu mét?`, +(h * k).toFixed(1), 'm', [['Hai tam giác vuông đồng dạng nên chiều cao cột cờ là:', `${f(h)} · ${f(+(b * k).toFixed(1))} : ${f(b)} = ${f(+(h * k).toFixed(1))} (m)`]]); }]], { only: 1 });
  E(8, /^Hình đồng dạng/, 'td_8_hdd', [B(`
Hai hình nào luôn đồng dạng?|Hai hình vuông|Hai hình chữ nhật|Hai hình thoi|Hai tam giác cân # Hai hình vuông bất kì có hình dạng giống nhau.
Hai hình tròn bất kì có đồng dạng không?|Có|Không # Chỉ khác nhau về kích thước.
Phóng to một bức ảnh thì ảnh mới và ảnh cũ là hai hình:|Đồng dạng|Bằng nhau|Không liên quan # Hình dạng giữ nguyên, kích thước thay đổi.
Phóng to một hình với tỉ số 2 thì góc của hình thay đổi thế nào?|Không đổi|Gấp đôi|Gấp 4|Giảm một nửa # Chỉ độ dài thay đổi.
Hai hình đồng dạng phối cảnh có đặc điểm gì?|Các đường thẳng nối các điểm tương ứng cùng đi qua một điểm|Luôn bằng nhau|Luôn có chung một cạnh|Đối xứng nhau qua một đường thẳng # Điểm đó là tâm phối cảnh.`), [
    () => { const a = ri(4, 15), b = ri(3, 10), k = ri(2, 5); return a === b ? null : I(`Một bức ảnh ${a} cm × ${b} cm được phóng to với tỉ số ${k}. Chiều có độ dài ${a} cm trở thành bao nhiêu?`, a * k, `${a} · ${k} = ${a * k} (cm).`, { u: 'cm', w: [a * k * k] }); },
    () => { const s = ri(3, 15), k = ri(2, 4); return I(`Phóng to một hình có diện tích ${s} cm² với tỉ số ${k}. Diện tích hình mới là:`, s * k * k, `Diện tích gấp ${k}² = ${k * k} lần: ${s * k * k} cm².`, { u: 'cm²', w: [s * k] }); }]]);
  const chop = (tg) => { const n = tg ? 3 : 4, ten = tg ? 'tam giác' : 'tứ giác'; return [[
    () => { const a = ri(3, 12), d = tg ? ri(2, 8) * 2 : ri(4, 14), s = n * a * d / 2; return I(`Hình chóp ${ten} đều có cạnh đáy ${a} cm, trung đoạn ${d} cm. Tính diện tích xung quanh.`, s, `Nửa chu vi đáy · trung đoạn = ${n} · ${a} : 2 · ${d} = ${f(s)} (cm²).`, { u: 'cm²', w: [n * a * d] }); },
    () => { const S = tg ? ri(5, 30) : ri(3, 9) ** 2, h = ri(2, 6) * 3; return I(`Hình chóp ${ten} đều có diện tích đáy ${S} cm², chiều cao ${h} cm. Tính thể tích.`, S * h / 3, `V = ${F(1, 3)} · ${S} · ${h} = ${S * h / 3} (cm³).`, { u: 'cm³', w: [S * h, S * h / 2] }); },
    () => { const x = pick([['mặt', n + 1], ['cạnh', 2 * n], ['đỉnh', n + 1], ['mặt bên', n]]); return I(`Hình chóp ${ten} đều có bao nhiêu ${x[0]}?`, x[1], `Có ${n} mặt bên và 1 mặt đáy; ${2 * n} cạnh; ${n + 1} đỉnh.`, { inp: 0, min: 1 }); },
    () => { const V = ri(10, 60), h = ri(3, 12); return I(`Hình chóp ${ten} đều có thể tích ${V * h} cm³, chiều cao ${3 * h} cm. Tính diện tích đáy.`, V, `S = 3V : h = 3 · ${V * h} : ${3 * h} = ${V} (cm²).`, { u: 'cm²', w: [r2(V / 3)] }); },
    () => { const a = ri(tg ? 2 : 3, 9), d = ri(2, 5) * 2; return W(tg ? `Chiếc hộp quà hình chóp tam giác đều có cạnh đáy ${a} dm, trung đoạn ${d} dm. Tính diện tích giấy màu dán kín các mặt bên.` : `Mái che hình chóp tứ giác đều có cạnh đáy ${a} m, trung đoạn ${d} m. Tính diện tích tôn lợp các mặt bên.`, n * a * d / 2, tg ? 'dm²' : 'm²', [['Diện tích xung quanh là:', `${n} · ${a} · ${d} : 2 = ${f(n * a * d / 2)} (${tg ? 'dm²' : 'm²'})`]]); }],
    B(tg ? `
Đáy của hình chóp tam giác đều là hình gì?|Tam giác đều|Tam giác vuông|Hình vuông|Tam giác cân bất kì # Các mặt bên là các tam giác cân bằng nhau.
Các mặt bên của hình chóp tam giác đều là:|Các tam giác cân bằng nhau, chung đỉnh|Các hình vuông|Các tam giác vuông|Các hình chữ nhật # Đỉnh chung là đỉnh của hình chóp.
Trung đoạn của hình chóp đều là gì?|Đường cao của mặt bên kẻ từ đỉnh hình chóp|Đường cao của hình chóp|Cạnh bên|Đường cao của đáy # Dùng để tính diện tích xung quanh.` : `
Đáy của hình chóp tứ giác đều là hình gì?|Hình vuông|Hình chữ nhật|Hình thoi|Tam giác đều # Các mặt bên là các tam giác cân bằng nhau.
Kim tự tháp Kheops có dạng hình gì?|Hình chóp tứ giác đều|Hình chóp tam giác đều|Hình lăng trụ|Hình hộp chữ nhật # Đáy là hình vuông.
Thể tích hình chóp so với hình lăng trụ có cùng đáy và cùng chiều cao thì:|Bằng một phần ba|Bằng một nửa|Bằng nhau|Gấp ba # V chóp = 1/3 · S · h.`)]; };
  const TC8 = [['Diện tích xung quanh = nửa chu vi đáy × trung đoạn.', 'Thể tích = 1/3 × diện tích đáy × chiều cao.'], 'Quên nhân 1/3 khi tính thể tích.'];
  E(8, /^Hình chóp tam giác đều/, 'td_8_ch3', chop(1), { only: 1, tips: TC8 }); E(8, /^Hình chóp tứ giác đều/, 'td_8_ch4', chop(0), { only: 1, tips: TC8 });
  E(8, /^Một vài ứng dụng của hàm số bậc nhất trong tài chính/, 'td_8_tc', [[
    () => { const c = ri(5, 20) * 10, g = ri(3, 12), x = ri(5, 30); return W(`Cước thuê xe gồm ${c} nghìn đồng cố định và ${g} nghìn đồng cho mỗi ki-lô-mét. Tính tiền thuê khi đi ${x} km.`, c + g * x, 'nghìn đồng', [['Tiền thuê xe y = ' + g + 'x + ' + c + ', với x = ' + x + ':', `${g} · ${x} + ${c} = ${c + g * x} (nghìn đồng)`]]); },
    () => { const c = ri(5, 20) * 10, g = ri(3, 12); return Q(`Cước thuê xe gồm ${c} nghìn đồng cố định và ${g} nghìn đồng mỗi ki-lô-mét. Công thức tính tiền y (nghìn đồng) theo số km x là:`, `y = ${g}x + ${c}`, [`y = ${c}x + ${g}`, `y = ${c + g}x`, `y = ${g}x − ${c}`], 'Phần thay đổi nhân với x, phần cố định cộng thêm.'); },
    () => { const v = ri(5, 20) * 10, a = ri(4, 9), b = a + ri(2, 6), n = v / (b - a); return Number.isInteger(n) ? W(`Vốn ban đầu ${v} nghìn đồng, mỗi chiếc vòng làm ra tốn ${a} nghìn đồng và bán được ${b} nghìn đồng. Bán bao nhiêu chiếc thì hoà vốn?`, n, 'chiếc', [['Mỗi chiếc lãi là:', `${b} − ${a} = ${b - a} (nghìn đồng)`], ['Số chiếc cần bán để hoà vốn là:', `${v} : ${b - a} = ${n} (chiếc)`]]) : null; }]]);
  E(8, /^Ứng dụng định lí Thalès/, 'td_8_do', [[
    () => { const h = pick([1.5, 2, 1.2]), b = pick([1, 2, 3]), k = ri(4, 12); return W(`Một cọc cao ${f(h)} m có bóng dài ${b} m. Cùng lúc, một cái cây có bóng dài ${b * k} m. Cây cao bao nhiêu mét?`, +(h * k).toFixed(1), 'm', [['Hai tam giác vuông đồng dạng nên cây cao là:', `${f(h)} · ${b * k} : ${b} = ${f(+(h * k).toFixed(1))} (m)`]]); },
    () => { const h = pick([1.5, 1.6]), d = pick([1, 2]), k = ri(5, 12); return W(`Đặt gương phẳng trên mặt đất, người đứng cách gương ${d} m, mắt cao ${f(h)} m thì nhìn thấy ngọn tháp. Gương cách chân tháp ${d * k} m. Tháp cao bao nhiêu mét?`, +(h * k).toFixed(1), 'm', [['Hai tam giác vuông có góc tới bằng góc phản xạ nên đồng dạng, tháp cao là:', `${f(h)} · ${d * k} : ${d} = ${f(+(h * k).toFixed(1))} (m)`]]); },
    () => { const [a, b, c] = pick(PY.slice(1)); return W(`Dây cáp dài ${c} m nối từ đỉnh cột xuống mặt đất, cách chân cột ${a} m. Cột cao bao nhiêu mét?`, b, 'm', [['Chiều cao của cột là:', `√(${c}² − ${a}²) = ${b} (m)`]], '', { w: [c - a] }); },
    () => { const k = ri(3, 9), l = ri(2, 6), t = ri(2, 6); return W(`Muốn đo chiều rộng khúc sông AB, người ta dựng BC ⊥ AB, DE ⊥ AB kéo dài về phía B, với C nằm trên AE. Đo được BC = ${k * t} m, DE = ${(k + l) * t} m, BD = ${l * 10} m. Tính AB.`, k * 10, 'm', [['Đặt AB = x. Theo định lí Thalès:', `x/(x + ${l * 10}) = ${k * t}/${(k + l) * t}`], ['Giải ra được:', `x = ${k * 10} (m)`]]); },
    () => Q('Muốn đo chiều cao của cây bằng bóng nắng, cần đo những gì?', 'Chiều cao cọc, bóng cọc và bóng cây cùng lúc', ['Chỉ bóng của cây', 'Chiều cao cọc và bóng cây lúc khác nhau', 'Chu vi thân cây'], 'Các tia nắng song song nên hai tam giác vuông đồng dạng.')]], { only: 1 });

  /* ================= LỚP 9 ================= */
  E(9, /^Khái niệm phương trình và hệ hai phương trình/, 'td_9_khpt', [[
    () => { const x = ri(-4, 6), y = ri(-4, 6), a = ri(1, 5), b = ri(1, 5), c = a * x + b * y, s = (p, q) => `(${m(p)}; ${m(q)})`, bad = [[x + 1, y], [x, y + 1], [x + 1, y + 1]]; return Q(`Cặp số nào là nghiệm của phương trình ${a}x + ${b}y = ${m(c)}?`, s(x, y), bad.map(p => s(...p)), `Thay x = ${m(x)}, y = ${m(y)}: ${a} · ${neg(x)} + ${b} · ${neg(y)} = ${m(c)}.`); },
    () => Q('Phương trình nào là phương trình bậc nhất hai ẩn?', pick(['2x − 3y = 5', 'x + 0y = 4', '4x + y = 0']), ['x² + y = 1', '0x + 0y = 3', 'xy = 6'], 'Dạng ax + by = c, a và b không đồng thời bằng 0.'),
    () => { const a = ri(2, 5), b = ri(2, 5), x = ri(1, 6), y = ri(1, 6); return I(`Phương trình ${a}x + ${b}y = ${a * x + b * y} có nghiệm với x = ${x}. Tìm y.`, y, `${b}y = ${a * x + b * y} − ${a * x} = ${b * y} ⇒ y = ${y}.`); },
    () => Q('Phương trình bậc nhất hai ẩn có bao nhiêu nghiệm?', 'Vô số nghiệm', ['1 nghiệm', '2 nghiệm', 'Vô nghiệm'], 'Mỗi giá trị của một ẩn cho một nghiệm.')]]);
  E(9, /^Giải bài toán bằng cách lập hệ/, 'td_9_lhe', [[
    () => { const v = ri(4, 12) * 1000, b = ri(3, 9) * 1000, x = ri(2, 6), y = ri(2, 6), s = x * v + y * b, s2 = (x + 1) * v + (y - 1) * b; return v === b ? null : W(`${x} quyển vở và ${y} cái bút giá ${f(s)} đồng; ${x + 1} quyển vở và ${y - 1} cái bút giá ${f(s2)} đồng. Một quyển vở giá bao nhiêu?`, v, 'đồng', [['Gọi giá vở là x, giá bút là y (đồng). Ta có hệ:', `${x}x + ${y}y = ${f(s)}; ${x + 1}x + ${y - 1}y = ${f(s2)}`], ['Giải hệ được:', `x = ${f(v)}; y = ${f(b)}`]], '', { w: [b] }); },
    () => { const a = ri(2, 9), b = ri(1, a - 1), n = a * 10 + b; return I(`Một số có hai chữ số, tổng hai chữ số là ${a + b}, chữ số hàng chục hơn chữ số hàng đơn vị ${a - b}. Tìm số đó.`, n, `x + y = ${a + b}; x − y = ${a - b} ⇒ x = ${a}, y = ${b}. Số cần tìm: ${n}.`, { w: [b * 10 + a] }); },
    () => { const v = ri(12, 30), n = ri(2, 5), t = ri(2, 4), S1 = (v + n) * t, S2 = (v - n) * t; return W(`Một ca nô xuôi dòng ${S1} km hết ${t} giờ, ngược dòng ${S2} km hết ${t} giờ. Tính vận tốc riêng của ca nô.`, v, 'km/h', [['Gọi vận tốc ca nô là x, dòng nước là y. Ta có hệ:', `x + y = ${v + n}; x − y = ${v - n}`], ['Giải hệ được:', `x = ${v}; y = ${n}`]], '', { w: [v + n] }); },
    () => { const [x, y] = [ri(12, 40), ri(12, 40)], p = 5, q = 8; return W(`Hai loại vé ${p}0 nghìn đồng và ${q}0 nghìn đồng, bán được ${x + y} vé, thu ${f((x * p + y * q) * 10)} nghìn đồng. Bán được bao nhiêu vé ${p}0 nghìn đồng?`, x, 'vé', [['Gọi số vé hai loại là x, y. Ta có hệ:', `x + y = ${x + y}; ${p}0x + ${q}0y = ${f((x * p + y * q) * 10)}`], ['Giải hệ được:', `x = ${x}; y = ${y}`]], '', { w: [y] }); }]]);
  E(9, /^Phương trình quy về phương trình bậc nhất/, 'td_9_quy', [[
    () => { const a = ri(1, 9), b = ri(1, 9); return a === b ? null : Q(`Giải phương trình: (x − ${a})(x + ${b}) = 0`, `x = ${a} hoặc x = −${b}`, [`x = −${a} hoặc x = ${b}`, `x = ${a}`, `x = ${a} hoặc x = ${b}`], 'Tích bằng 0 khi có một thừa số bằng 0.'); },
    () => { const a = ri(1, 9), b = ri(1, 9); return a === b ? null : Q(`Điều kiện xác định của phương trình ${pt('3', `x − ${a}`)} = ${pt('x', `x + ${b}`)} là:`, `x ≠ ${a} và x ≠ −${b}`, [`x ≠ ${a}`, `x ≠ −${a} và x ≠ ${b}`, 'x ≠ 0'], 'Các mẫu phải khác 0.'); },
    () => { const x = ri(2, 9), a = ri(1, x - 1), k = ri(2, 6); return I(`Giải phương trình: ${pt(k * (x - a), `x − ${a}`)} = ${k}. Tìm x.`, x, `${k}(x − ${a}) = ${k * (x - a)} ⇒ x = ${x} (thoả mãn điều kiện).`); },
    () => { const a = ri(2, 6), b = ri(1, 9) * 2; return Q(`Giải phương trình: ${a}x² − ${a * b}x = 0`, `x = 0 hoặc x = ${b}`, [`x = ${b}`, `x = 0 hoặc x = −${b}`, `x = ${a}`], `${a}x(x − ${b}) = 0.`); }]]);
  E(9, /^Bất đẳng thức và tính chất/, 'td_9_bdt', [[
    () => { const c = ri(2, 12); return Q(`Cho a > b. So sánh a + ${c} và b + ${c}:`, `a + ${c} > b + ${c}`, [`a + ${c} < b + ${c}`, `a + ${c} = b + ${c}`, 'Không so sánh được'], 'Cộng cùng một số vào hai vế: bất đẳng thức giữ chiều.'); },
    () => { const c = ri(2, 12); return Q(`Cho a > b. So sánh −${c}a và −${c}b:`, `−${c}a < −${c}b`, [`−${c}a > −${c}b`, `−${c}a = −${c}b`, 'Không so sánh được'], 'Nhân hai vế với số âm: bất đẳng thức đổi chiều.'); },
    () => { const c = ri(2, 9), d = ri(1, 9); return Q(`Cho a < b. Khẳng định nào đúng?`, `${c}a + ${d} < ${c}b + ${d}`, [`${c}a + ${d} > ${c}b + ${d}`, `−${c}a < −${c}b`, `a − ${d} > b − ${d}`], `Nhân với ${c} > 0 rồi cộng ${d}: giữ chiều.`); },
    () => { const c = ri(2, 9); return Q(`Biết −${c}m ≥ −${c}n. So sánh m và n:`, 'm ≤ n', ['m ≥ n', 'm > n', 'm = n'], `Chia hai vế cho −${c} < 0: đổi chiều.`); },
    () => { const a = ri(15, 60); return Q(`Biển báo tốc độ tối đa ${a} km/h. Gọi v (km/h) là tốc độ được phép của xe. Bất đẳng thức nào đúng?`, `v ≤ ${a}`, [`v ≥ ${a}`, `v > ${a}`, `v = ${a}`], '“Tối đa” nghĩa là không vượt quá.'); },
    () => { const a = ri(12, 18); return Q(`Phim dành cho người từ ${a} tuổi trở lên. Gọi t là tuổi của người được xem. Ta có:`, `t ≥ ${a}`, [`t ≤ ${a}`, `t < ${a}`, `t > ${a}`], '“Từ … trở lên” gồm cả bằng.'); },
  ], B(`
Nếu a > b và b > c thì:|a > c|a < c|a = c|Không so sánh được # Tính chất bắc cầu.
Bình phương của một số thực bất kì luôn thế nào?|Lớn hơn hoặc bằng 0|Lớn hơn 0|Nhỏ hơn 0|Bằng 0 # x² ≥ 0 với mọi x.
Trong bất đẳng thức a + 2 > b, vế trái là gì?|a + 2|b|a|2 # Vế trái đứng trước dấu so sánh.
“x không nhỏ hơn 5” viết là:|x ≥ 5|x > 5|x ≤ 5|x < 5 # Không nhỏ hơn nghĩa là lớn hơn hoặc bằng.
“y là số không âm” viết là:|y ≥ 0|y > 0|y ≤ 0|y < 0 # Không âm gồm số 0 và các số dương.`)], { only: 1, tips: [['Cộng cùng một số: giữ chiều. Nhân với số dương: giữ chiều. Nhân với số âm: đổi chiều.', 'a > b và b > c thì a > c.'], 'Nhân với số âm nhưng quên đổi chiều.'] });
  E(9, /^Bất phương trình bậc nhất/, 'td_9_bpt', [[
    () => { const a = ri(2, 6), v = ri(-6, 9); return Q(`Giải bất phương trình: −${a}x > ${m(-a * v)}`, `x < ${m(v)}`, [`x > ${m(v)}`, `x < ${m(-v || 5)}`, `x > ${m(-v || 5)}`], `Chia hai vế cho −${a} < 0 thì đổi chiều.`); },
    () => { const a = ri(2, 6), v = ri(2, 9), b = ri(1, 9); return Q(`Số nào là nghiệm của bất phương trình ${a}x − ${b} < ${m(a * v - b)}?`, v - 1, [v, v + 1, v + 3], `Nghiệm là x < ${v}.`); },
    () => { const g = ri(8, 20), T0 = ri(6, 15) * 20, n = Math.floor(T0 / g); return W(`Có ${T0} nghìn đồng, mỗi quyển sách giá ${g} nghìn đồng. Mua được nhiều nhất bao nhiêu quyển?`, n, 'quyển', [['Gọi số sách là x. Ta có bất phương trình:', `${g}x ≤ ${T0}`], ['Suy ra x ≤ ' + f(r2(T0 / g)) + ', số nguyên lớn nhất là:', `x = ${n}`]], '', { w: [n + 1] }); },
    () => { const v = ri(3, 12); return I(`Có bao nhiêu số tự nhiên x thoả mãn 2x < ${2 * v}?`, v, `x < ${v}: gồm 0, 1, …, ${v - 1} – có ${v} số.`, { w: [v - 1, v + 1] }); }]]);
  const rt = n => `√${n}`;
  E(9, /^Căn bậc hai và căn thức/, 'td_9_can', [[
    () => { const a = ri(2, 15); return Q(`Các căn bậc hai của ${a * a} là:`, `${a} và −${a}`, [`${a}`, `−${a}`, `${a * a} và −${a * a}`], 'Mỗi số dương có hai căn bậc hai là hai số đối nhau.'); },
    () => { const a = ri(1, 12); return Q(`Căn thức √(x − ${a}) xác định khi:`, `x ≥ ${a}`, [`x > ${a}`, `x ≤ ${a}`, `x ≥ −${a}`], 'Biểu thức dưới căn phải không âm.'); },
    () => { const a = ri(1, 6), b = ri(2, 5); return Q(`Căn thức √(${a * b} − ${b}x) xác định khi:`, `x ≤ ${a}`, [`x ≥ ${a}`, `x < ${a}`, `x ≤ −${a}`], `${a * b} − ${b}x ≥ 0 ⇔ x ≤ ${a}.`); },
    () => { const a = ri(3, 12); return I(`Tính: √(−${a})²`.replace('√(', '√[(').replace(')²', ')²]'), a, `√A² = |A| = ${a}.`, { w: [-a, a * a] }); },
    () => { const n = pick([5, 7, 10, 13]), k = Math.ceil(Math.sqrt(n)); return Q(`Rút gọn: √[(${rt(n)} − ${k})²]`, `${k} − ${rt(n)}`, [`${rt(n)} − ${k}`, `${k} + ${rt(n)}`, `${n} − ${k}`], `${rt(n)} < ${k} nên |${rt(n)} − ${k}| = ${k} − ${rt(n)}.`); },
    () => { const a = ri(3, 9) * 5; return W(`Một mảnh đất hình vuông có diện tích ${f(a * a)} m². Tính chu vi mảnh đất.`, 4 * a, 'm', [['Cạnh mảnh đất là:', `√${a * a} = ${a} (m)`], ['Chu vi mảnh đất là:', `4 · ${a} = ${4 * a} (m)`]], '', { w: [a] }); }]]);
  E(9, /^Khai căn bậc hai với phép nhân/, 'td_9_kc', [[
    () => { const [a, b] = pick([[2, 8], [3, 12], [2, 18], [5, 20], [3, 27], [2, 32], [2, 50], [5, 45]]); return I(`Tính: ${rt(a)} · ${rt(b)}`, Math.sqrt(a * b), `√(${a} · ${b}) = √${a * b} = ${Math.sqrt(a * b)}.`, { w: [a * b] }); },
    () => { const [a, b] = pick([[8, 2], [27, 3], [50, 2], [45, 5], [48, 3], [98, 2]]); return I(`Tính: ${rt(a)} : ${rt(b)}`, Math.sqrt(a / b), `√(${a} : ${b}) = √${a / b} = ${Math.sqrt(a / b)}.`, { w: [a / b] }); },
    () => { const [a, b] = [ri(2, 9), ri(2, 9)]; return I(`Tính: √(${a * a} · ${b * b})`, a * b, `${a} · ${b} = ${a * b}.`, { w: [a + b] }); },
    () => { const [a, b, c] = pick(PY); return Q(`Khẳng định nào đúng?`, `√(${a * a} · ${b * b}) = ${a} · ${b}`, [`√(${a * a} + ${b * b}) = ${a} + ${b}`, `√(${c * c} − ${a * a}) = ${c} − ${a}`, `√(${a * a} · ${b * b}) = ${a} + ${b}`], 'Khai căn được với phép nhân, phép chia; không tách được với phép cộng, phép trừ.'); },
    () => { const [a, b] = [ri(1, 9), ri(2, 9)]; return a === b ? null : Q(`Tính: √${pt(a * a, b * b)}`, Fr(a, b), [Fr(b, a), Fr(a * a, b), Fr(a + b, b)], 'Căn của thương bằng thương hai căn.'); }]]);
  E(9, /^Biến đổi đơn giản/, 'td_9_bd', [[
    () => { const a = ri(2, 7), b = pick([2, 3, 5, 6, 7]); return Q(`Đưa thừa số ra ngoài dấu căn: ${rt(a * a * b)}`, `${a}${rt(b)}`, [`${b}${rt(a)}`, `${a * a}${rt(b)}`, `${a}${rt(b * a)}`].filter(x => x !== `${a}${rt(b)}`), `√(${a * a} · ${b}) = ${a}${rt(b)}.`); },
    () => { const a = ri(2, 7), b = pick([2, 3, 5, 6, 7]); return Q(`Đưa thừa số vào trong dấu căn: ${a}${rt(b)}`, rt(a * a * b), [rt(a * b), rt(a * b * b), rt(a + b)].filter(x => x !== rt(a * a * b)), `${a}${rt(b)} = √(${a}² · ${b}).`); },
    () => { const b = pick([2, 3, 5, 6, 7]), k = ri(2, 6); return Q(`Trục căn thức ở mẫu: ${pt(b * k, rt(b))}`, `${k}${rt(b)}`, [`${b * k}${rt(b)}`, rt(b * k), `${k}`], `Nhân cả tử và mẫu với ${rt(b)}.`); },
    () => { const b = pick([2, 3, 5]), [p, q, r] = [ri(2, 4), ri(2, 4), 1]; return p === q ? null : Q(`Rút gọn: ${rt(p * p * b)} + ${rt(q * q * b)}`, `${p + q}${rt(b)}`, [rt((p * p + q * q) * b), `${p * q}${rt(b)}`, `${p + q}${rt(2 * b)}`].filter(x => x !== `${p + q}${rt(b)}`), `${p}${rt(b)} + ${q}${rt(b)} = ${p + q}${rt(b)}.`); },
    () => { const a = pick([2, 3, 5]), n = a + 1; return Q(`Trục căn thức ở mẫu: ${pt(1, `${rt(n)} − ${rt(a)}`)}`, `${rt(n)} + ${rt(a)}`, [`${rt(n)} − ${rt(a)}`, '1', rt(n + a)], `Nhân với biểu thức liên hợp, mẫu bằng ${n} − ${a} = 1.`); }]]);
  E(9, /^Căn bậc ba/, 'td_9_cb', [[
    () => { const a = ri(2, 10); return I(`Tính: ∛(−${f(a ** 3)})`, -a, `(−${a})³ = −${f(a ** 3)}.`, { w: [a] }); },
    () => { const a = ri(2, 12); return W(`Một khối lập phương có thể tích ${f(a ** 3)} cm³. Tính độ dài cạnh.`, a, 'cm', [['Độ dài cạnh là:', `∛${f(a ** 3)} = ${a} (cm)`]], '', { w: [r2(a ** 3 / 3)] }); },
    () => { const [a, b] = [ri(2, 6), ri(2, 6)]; return I(`Tính: ∛${a ** 3} + ∛${b ** 3}`, a + b, `${a} + ${b} = ${a + b}.`); },
    () => Q('Khẳng định nào đúng?', 'Mỗi số thực có đúng một căn bậc ba', ['Số âm không có căn bậc ba', 'Mỗi số dương có hai căn bậc ba', 'Căn bậc ba của 0 không tồn tại'], 'Khác với căn bậc hai, số âm cũng có căn bậc ba.'),
    () => { const [a, b] = pick([[2, 4], [3, 9], [4, 16], [2, 32], [25, 5]]); return I(`Tính: ∛${a} · ∛${b}`, Math.round(Math.cbrt(a * b)), `∛${a * b} = ${Math.round(Math.cbrt(a * b))}.`); }]]);
  E(9, /^Tỉ số lượng giác/, 'td_9_lg', [[
    () => { const a = ri(15, 75), x = pick([['sin', 'cos'], ['cos', 'sin'], ['tan', 'cot'], ['cot', 'tan']]); return a === 45 ? null : Q(`${x[0]} ${a}° bằng:`, `${x[1]} ${90 - a}°`, [`${x[0]} ${90 - a}°`, `${x[1]} ${a}°`, `${x[1]} ${180 - a}°`], 'Hai góc phụ nhau: sin góc này bằng cos góc kia, tan góc này bằng cot góc kia.'); },
    () => { const L = [['sin 30°', '½'], ['cos 60°', '½'], ['tan 45°', '1'], ['sin 45°', '√2/2'], ['cos 30°', '√3/2'], ['tan 60°', '√3']], x = pick(L); return Q(`${x[0]} bằng:`, x[1], uni(L.map(y => y[1])), 'Bảng tỉ số lượng giác các góc 30°, 45°, 60°.'); },
    () => Q('Trong tam giác vuông, sin của một góc nhọn bằng:', 'cạnh đối / cạnh huyền', ['cạnh kề / cạnh huyền', 'cạnh đối / cạnh kề', 'cạnh kề / cạnh đối'], 'sin: đối trên huyền; cos: kề trên huyền; tan: đối trên kề.')]]);
  E(9, /^Một số hệ thức giữa cạnh/, 'td_9_ht', [[
    () => { const c = ri(3, 20) * 2; return W(`Một chiếc thang dài ${c} dm tạo với mặt đất góc 30°. Thang chạm tường ở độ cao bao nhiêu?`, c / 2, 'dm', [['Độ cao là:', `${c} · sin 30° = ${c / 2} (dm)`]], '', { w: [c] }); },
    () => { const b = ri(5, 40); return W(`Lúc tia nắng tạo với mặt đất góc 45°, bóng của một cột cờ dài ${b} m... `.replace('... ', '. ') + 'Cột cờ cao bao nhiêu mét?', b, 'm', [['Chiều cao cột cờ là:', `${b} · tan 45° = ${b} (m)`]]); },
    () => { const c = ri(3, 20) * 2; return I(`Tam giác ABC vuông tại A, BC = ${c} cm, B̂ = 60°. Tính AB.`, c / 2, `AB = BC · cos 60° = ${c / 2} (cm).`, { u: 'cm', w: [c * 2] }); },
    () => Q('Tam giác ABC vuông tại A. Hệ thức nào đúng?', pick(['AC = BC · sin B', 'AB = BC · cos B', 'AC = AB · tan B']), ['AC = BC · cos B', 'AB = BC · sin B', 'AB = AC · tan B'], 'Cạnh góc vuông = cạnh huyền · sin góc đối = cạnh huyền · cos góc kề = cạnh góc vuông kia · tan góc đối.')]]);
  E(9, /^Mở đầu về đường tròn/, 'td_9_md', [B(`
Đường kính của đường tròn bán kính R bằng bao nhiêu?|2R|R|R²|πR # Đường kính gấp đôi bán kính.
Tâm đối xứng của đường tròn là điểm nào?|Tâm của đường tròn|Một điểm trên đường tròn|Trung điểm của bán kính|Không có # Đường tròn chỉ có một tâm đối xứng.
Đường tròn tâm O bán kính R gồm các điểm thế nào?|Cách O một khoảng bằng R|Cách O nhỏ hơn R|Cách O lớn hơn R|Nằm trong hình tròn # Các điểm bên trong thuộc hình tròn, không thuộc đường tròn.
Trục đối xứng của đường tròn là đường nào?|Mọi đường thẳng đi qua tâm|Chỉ một đường kính|Mọi tiếp tuyến|Không có # Đường tròn có vô số trục đối xứng.`), [
    () => { const [a, b, c] = pick(PY); return I(`Hình chữ nhật có hai cạnh ${a} cm và ${b} cm. Bốn đỉnh cùng nằm trên một đường tròn. Tính bán kính.`, c / 2, `Đường kính là đường chéo √(${a}² + ${b}²) = ${c}; bán kính ${f(c / 2)} cm.`, { u: 'cm', w: [c] }); },
    () => { const [a, b, c] = pick(PY); return Q(`Trong mặt phẳng toạ độ, đường tròn (O; ${c}) đi qua điểm nào?`, `(${a}; ${b})`, [`(${a}; ${a})`, `(${b}; ${b})`, `(${c}; ${a})`], `√(${a}² + ${b}²) = ${c}.`); }]]);
  E(9, /^Cung và dây/, 'td_9_cd', [B(`
Dây lớn nhất của đường tròn là gì?|Đường kính|Bán kính|Dây đi gần tâm|Tiếp tuyến # Mọi dây đều không dài hơn đường kính.
Số đo của cả đường tròn bằng bao nhiêu?|360°|180°|90°|270° # Nửa đường tròn có số đo 180°.
Số đo của cung nhỏ bằng số đo của góc nào?|Góc ở tâm chắn cung đó|Góc nội tiếp chắn cung đó|Góc bẹt|Góc vuông # Định nghĩa số đo cung.`), [
    () => { const a = ri(40, 170); return I(`Góc ở tâm AOB = ${a}°. Tính số đo cung lớn AB.`, 360 - a, `360° − ${a}° = ${360 - a}°.`, { u: '°', w: [a, 180 - a] }); },
    () => { const r = ri(3, 15); return I(`Đường tròn bán kính ${r} cm. Dây dài nhất có độ dài bao nhiêu?`, 2 * r, 'Dây dài nhất là đường kính.', { u: 'cm', w: [r] }); },
    () => { const r = ri(3, 15); return I(`Đường tròn (O; ${r} cm), góc ở tâm AOB = 60°. Tính độ dài dây AB.`, r, 'Tam giác OAB cân có góc 60° nên đều: AB = R.', { u: 'cm', w: [2 * r] }); }]]);
  E(9, /^Độ dài của cung tròn/, 'td_9_ct', [[
    () => { const R = ri(4, 10), r = R - ri(1, 3), v = r2(3.14 * (R * R - r * r)); return I(`Hình vành khuyên giới hạn bởi hai đường tròn cùng tâm bán kính ${R} cm và ${r} cm. Tính diện tích (π ≈ 3,14).`, v, `3,14 · (${R}² − ${r}²) = ${f(v)} (cm²).`, { u: 'cm²', inp: .2 }); },
    () => { const R = ri(20, 40), v = r2(2 * 3.14 * R / 100 * 100); return W(`Bánh xe đạp có bán kính ${R} cm. Bánh xe lăn một vòng thì xe đi được bao nhiêu xăng-ti-mét? (π ≈ 3,14)`, v, 'cm', [['Chu vi bánh xe là:', `2 · 3,14 · ${R} = ${f(v)} (cm)`]]); },
    () => { const R = ri(2, 12), n = pick([90, 180, 60, 120]); return Q(`Diện tích hình quạt tròn bán kính ${R} cm, cung ${n}° bằng mấy phần diện tích hình tròn?`, Fr(n, 360), uni([Fr(n, 180), Fr(360 - n, 360), Fr(1, 8), Fr(1, 5)]).filter(x => x !== Fr(n, 360)).slice(0, 3), `${n} : 360.`); },
    () => { const R = ri(2, 9) * 2; return Q(`Độ dài nửa đường tròn bán kính ${R} cm là:`, `${R}π cm`, [`${2 * R}π cm`, `${R * R}π cm`, `${R / 2}π cm`], 'Nửa chu vi: πR.'); }]]);
  E(9, /^Vị trí tương đối của đường thẳng/, 'td_9_vt1', [[
    () => { const R = ri(3, 12), k = pick([-1, 0, 1]), d = R + k * ri(1, 2), t = k < 0 ? 'Cắt nhau (2 điểm chung)' : k ? 'Không giao nhau' : 'Tiếp xúc (1 điểm chung)'; return Q(`Đường tròn (O; ${R} cm), khoảng cách từ O đến đường thẳng a là ${d} cm. Vị trí tương đối của a và (O):`, t, ['Cắt nhau (2 điểm chung)', 'Tiếp xúc (1 điểm chung)', 'Không giao nhau'], `d ${k < 0 ? '<' : k ? '>' : '='} R.`); },
    () => { const [a, b, c] = pick(PY); return I(`Từ điểm A cách tâm O ${c} cm, kẻ tiếp tuyến AB với đường tròn (O; ${a} cm), B là tiếp điểm. Tính AB.`, b, `OB ⊥ AB: AB = √(${c}² − ${a}²) = ${b} (cm).`, { u: 'cm', w: [c - a] }); },
    () => { const R = ri(3, 12); return I(`Đường thẳng a là tiếp tuyến của đường tròn (O; ${R} cm). Khoảng cách từ O đến a là:`, R, 'Tiếp tuyến cách tâm một khoảng bằng bán kính.', { u: 'cm', w: [2 * R] }); },
    () => { const a = ri(4, 15); return I(`Hai tiếp tuyến tại B và C của đường tròn (O) cắt nhau tại A, AB = ${a} cm. Tính AC.`, a, 'Hai tiếp tuyến cắt nhau tại A thì AB = AC.', { u: 'cm', w: [2 * a] }); },
    () => { const x = ri(20, 65) * 2; return I(`Hai tiếp tuyến tại B và C của đường tròn (O) cắt nhau tại A, góc BAC = ${x}°. Tính góc BOC.`, 180 - x, `Tứ giác ABOC có hai góc vuông: 180° − ${x}° = ${180 - x}°.`, { u: '°', w: [x, x / 2] }); },
  ], B(`
Tiếp tuyến của đường tròn vuông góc với đường nào?|Bán kính đi qua tiếp điểm|Dây bất kì|Mọi đường kính|Tiếp tuyến khác # Tính chất tiếp tuyến.
Đường thẳng cắt đường tròn tại hai điểm gọi là gì?|Cát tuyến|Tiếp tuyến|Đường kính|Bán kính # Hai điểm chung.
Đường thẳng và đường tròn có nhiều nhất mấy điểm chung?|2|1|3|Vô số # Có 0, 1 hoặc 2 điểm chung.
Đường thẳng đi qua một điểm của đường tròn và vuông góc với bán kính tại điểm đó là:|Tiếp tuyến|Cát tuyến|Đường kính|Dây cung # Dấu hiệu nhận biết tiếp tuyến.
Hai tiếp tuyến cắt nhau tại A, tâm O. Tia AO là gì?|Tia phân giác của góc tạo bởi hai tiếp tuyến|Đường vuông góc với một tiếp tuyến|Tiếp tuyến thứ ba|Cát tuyến song song # Tính chất hai tiếp tuyến cắt nhau.`)], { only: 1 });
  E(9, /^Vị trí tương đối của hai đường tròn/, 'td_9_vt2', [[
    () => { const r = ri(2, 6), R = r + ri(2, 5), L = [[R + r, 'Tiếp xúc ngoài'], [R - r, 'Tiếp xúc trong'], [R + r + ri(1, 4), 'Ở ngoài nhau'], [ri(R - r + 1, R + r - 1), 'Cắt nhau'], [ri(1, R - r - 1), 'Đựng nhau']], x = pick(L); return Q(`(O; ${R} cm) và (O'; ${r} cm), OO' = ${x[0]} cm. Vị trí tương đối của hai đường tròn:`, x[1], sample(L.filter(y => y[1] !== x[1]), 3).map(y => y[1]), `R + r = ${R + r}; R − r = ${R - r}.`); },
    () => { const r = ri(2, 8), R = r + ri(1, 6); return I(`Hai đường tròn bán kính ${R} cm và ${r} cm tiếp xúc ngoài. Tính khoảng cách hai tâm.`, R + r, `OO' = ${R} + ${r} = ${R + r} (cm).`, { u: 'cm', w: [R - r] }); },
    () => { const r = ri(2, 8), R = r + ri(1, 6); return I(`Hai đường tròn bán kính ${R} cm và ${r} cm tiếp xúc trong. Tính khoảng cách hai tâm.`, R - r, `OO' = ${R} − ${r} = ${R - r} (cm).`, { u: 'cm', w: [R + r] }); },
    () => { const r = ri(2, 6), R = r + ri(1, 5); return Q(`Hai đường tròn bán kính ${R} cm và ${r} cm cắt nhau. Khoảng cách hai tâm có thể là:`, `${R + r - 1} cm`, [`${R + r} cm`, `${R + r + 2} cm`, `${R - r} cm`], `R − r < OO' < R + r, tức là từ trên ${R - r} đến dưới ${R + r}.`); },
  ], B(`
Hai đường tròn cắt nhau có mấy điểm chung?|2|1|0|Vô số # Hai giao điểm.
Hai đường tròn tiếp xúc nhau có mấy điểm chung?|1|2|0|Vô số # Điểm chung là tiếp điểm.
Hai đường tròn ở ngoài nhau khi nào?|OO' > R + r|OO' = R + r|OO' < R − r|OO' = R − r # Khoảng cách hai tâm lớn hơn tổng hai bán kính.
Hai đường tròn cắt nhau tại A và B thì đường nối tâm có quan hệ gì với AB?|Là đường trung trực của AB|Song song với AB|Đi qua A|Trùng với AB # Hai giao điểm đối xứng nhau qua đường nối tâm.
Hai đường tròn đồng tâm có khoảng cách hai tâm bằng bao nhiêu?|0|R + r|R − r|1 # Hai tâm trùng nhau.
Bánh răng lớn và bánh răng nhỏ khớp nhau ở mép ngoài là hình ảnh hai đường tròn:|Tiếp xúc ngoài|Tiếp xúc trong|Đựng nhau|Ở ngoài nhau # Có một điểm chung và mỗi đường nằm ngoài đường kia.`)], { only: 1 });
  E(9, /^Hàm số y = ax/, 'td_9_pa', [B(`
Đồ thị hàm số y = 2x² nằm ở phía nào của trục hoành?|Phía trên|Phía dưới|Cả hai phía|Trùng trục hoành # a = 2 > 0.
Đồ thị hàm số y = −3x² nằm ở phía nào của trục hoành?|Phía dưới|Phía trên|Cả hai phía|Trùng trục hoành # a = −3 < 0.
Đồ thị hàm số y = ax² (a ≠ 0) nhận đường nào làm trục đối xứng?|Trục tung Oy|Trục hoành Ox|Đường y = x|Không có # Hai giá trị x đối nhau cho cùng một giá trị y.
Đồ thị hàm số y = ax² (a ≠ 0) luôn đi qua điểm nào?|(0; 0)|(1; 0)|(0; 1)|(1; 1) # Thay x = 0 được y = 0.`), [
    () => { const a = pick([-3, -2, 2, 3, 4]), x = ri(1, 4); return I(`Đồ thị hàm số y = ax² đi qua điểm (${x}; ${m(a * x * x)}). Tìm a.`, a, `a = ${m(a * x * x)} : ${x * x} = ${m(a)}.`, { w: [-a] }); },
    () => { const a = pick([2, 3, 4, 5]), x = ri(1, 5); return Q(`Với hàm số y = ${a}x², giá trị nào của x cho y = ${a * x * x}?`, `x = ${x} hoặc x = −${x}`, [`x = ${x}`, `x = −${x}`, `x = ${x * x}`], `x² = ${x * x}.`); },
    () => { const t = ri(1, 6); return W(`Một vật rơi tự do, quãng đường rơi (m) sau t giây là s = 5t². Sau ${t} giây vật rơi được bao nhiêu mét?`, 5 * t * t, 'm', [['Quãng đường vật rơi là:', `5 · ${t}² = ${5 * t * t} (m)`]], '', { w: [5 * t] }); }]]);
  E(9, /^Giải bài toán bằng cách lập phương trình/, 'td_9_lpt', [[
    () => { const n = ri(5, 20); return I(`Tích của hai số tự nhiên liên tiếp là ${n * (n + 1)}. Tìm số nhỏ hơn.`, n, `x(x + 1) = ${n * (n + 1)} ⇒ x² + x − ${n * (n + 1)} = 0 ⇒ x = ${n} (loại nghiệm âm).`, { w: [n + 1] }); },
    () => { const w = ri(5, 20), d = ri(2, 12); return W(`Mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng ${d} m, diện tích ${w * (w + d)} m². Tính chiều rộng.`, w, 'm', [['Gọi chiều rộng là x (m). Ta có phương trình:', `x(x + ${d}) = ${w * (w + d)}`], ['Giải phương trình, lấy nghiệm dương:', `x = ${w}`]], '', { w: [w + d] }); },
    () => { const [v, u, S] = pick([[40, 10, 200], [30, 10, 120], [50, 10, 300], [20, 5, 100]]), h = S / v - S / (v + u); return W(`Hai xe cùng đi quãng đường ${S} km. Xe thứ hai nhanh hơn xe thứ nhất ${u} km/h nên đến sớm hơn ${f(h)} giờ. Tính vận tốc xe thứ nhất.`, v, 'km/h', [['Gọi vận tốc xe thứ nhất là x (km/h). Ta có phương trình:', `${S}/x − ${S}/(x + ${u}) = ${f(h)}`], ['Giải phương trình, lấy nghiệm dương:', `x = ${v}`]], '', { w: [v + u] }); },
    () => { const [a, b, c] = pick(PY); return W(`Tam giác vuông có cạnh huyền ${c} cm, hai cạnh góc vuông hơn kém nhau ${b - a} cm. Tính cạnh góc vuông ngắn hơn.`, a, 'cm', [['Gọi cạnh ngắn là x (cm). Ta có phương trình:', `x² + (x + ${b - a})² = ${c * c}`], ['Giải phương trình, lấy nghiệm dương:', `x = ${a}`]], '', { w: [b] }); }]]);
  /* tần số, tần số tương đối, ghép nhóm */
  const bangTS = (h, r1, r2x, a, b) => `<table class="tbl"><tr><th>${h}</th>${r1.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>${b || a}</th>${r2x.map(x => `<td>${x}</td>`).join('')}</tr></table>`;
  const mau = () => { const N = pick([20, 40, 50]); let v; do { v = [ri(2, N / 2), ri(2, N / 2), ri(2, N / 2)]; v.push(N - v[0] - v[1] - v[2]); } while (v[3] < 2); return [N, v]; };
  E(9, /^Bảng tần số và biểu đồ tần số/, 'td_9_ts', [[
    () => { const [N, v] = mau(), X = [6, 7, 8, 9], i = ri(0, 3); return I(`Điểm kiểm tra của ${N} học sinh: có ${v.map((n, k) => `${n} điểm ${X[k]}`).join(', ')}. Tần số của điểm ${X[i]} là:`, v[i], `Điểm ${X[i]} xuất hiện ${v[i]} lần.`, { art: bangTS('Điểm', X, v, 'Tần số'), w: [X[i], N] }); },
    () => { const [N, v] = mau(), X = [6, 7, 8, 9], i = ri(0, 3), t = v.slice(); t[i] = '?'; return I(`Bảng tần số điểm của ${N} học sinh bị mờ một ô. Số cần điền là:`, v[i], `${N} − (${v.filter((_, k) => k !== i).join(' + ')}) = ${v[i]}.`, { art: bangTS('Điểm', X, t, 'Tần số') }); },
    () => { const v = [ri(2, 9), ri(2, 9), ri(2, 9)], X = [7, 8, 9], N = v[0] + v[1] + v[2], tb = (v[0] * 7 + v[1] * 8 + v[2] * 9) / N; return I('Tính điểm trung bình theo bảng tần số (làm tròn đến hàng phần mười):', +tb.toFixed(1), `(7 · ${v[0]} + 8 · ${v[1]} + 9 · ${v[2]}) : ${N} ≈ ${f(+tb.toFixed(1))}.`, { art: bangTS('Điểm', X, v, 'Tần số'), inp: .2 }); },
    () => Q('Tần số của một giá trị là gì?', 'Số lần giá trị đó xuất hiện', ['Giá trị lớn nhất', 'Tỉ số phần trăm của giá trị đó', 'Tổng các giá trị'], 'Đếm số lần xuất hiện trong mẫu dữ liệu.')]]);
  const tstd = [
    () => { const [N, v] = mau(), X = ['Đi bộ', 'Xe đạp', 'Xe buýt', 'Xe máy'], i = ri(0, 3), p = r2(v[i] / N * 100); return I(`Khảo sát ${N} học sinh về phương tiện đi học. Tần số tương đối của “${X[i]}” là bao nhiêu phần trăm?`, p, `${v[i]} : ${N} · 100% = ${f(p)}%.`, { u: '%', art: bangTS('Phương tiện', X, v, 'Tần số'), w: [v[i]] }); },
    () => { const [N, v] = mau(), P = v.map(x => r2(x / N * 100)), X = ['A', 'B', 'C', 'D'], i = ri(0, 3), t = P.map((x, k) => k === i ? '?' : f(x) + '%'); return I('Bảng tần số tương đối bị mờ một ô. Số cần điền là bao nhiêu phần trăm?', P[i], `Tổng các tần số tương đối bằng 100%: 100 − ${P.filter((_, k) => k !== i).map(f).join(' − ')} = ${f(P[i])}.`, { u: '%', art: bangTS('Giá trị', X, t, 'Tần số tương đối') }); },
    () => { const p = pick([10, 20, 25, 30, 40]), n = pick([40, 60, 80, 200]); return I(`Mẫu có ${n} số liệu, giá trị x có tần số tương đối ${p}%. Tần số của x là:`, n * p / 100, `${n} · ${p}% = ${n * p / 100}.`, { w: [p] }); },
    () => { const p = pick([10, 20, 25, 30, 40]); return I(`Biểu đồ hình quạt tròn biểu diễn tần số tương đối ${p}% bằng hình quạt có góc ở tâm bao nhiêu độ?`, r2(p * 3.6), `360° · ${p}% = ${f(r2(p * 3.6))}°.`, { u: '°', w: [p] }); }];
  const tl = B(`
Tổng các tần số tương đối trong một bảng bằng bao nhiêu?|100%|50%|1.000%|Số các giá trị # Làm tròn có thể gây sai lệch rất nhỏ.
Tần số tương đối của một giá trị được tính thế nào?|Tần số chia cho cỡ mẫu, nhân 100%|Cỡ mẫu chia cho tần số|Tần số nhân cỡ mẫu|Giá trị chia cho cỡ mẫu # f = m/N · 100%.
Biểu đồ nào thường dùng để biểu diễn tần số tương đối?|Biểu đồ hình quạt tròn hoặc biểu đồ cột|Biểu đồ tranh|Sơ đồ cây # Biểu đồ hình quạt cho thấy tỉ lệ so với toàn thể.`);
  E(9, /^Bảng tần số tương đối và biểu đồ/, 'td_9_td', [tstd, tl], { only: 1, tips: [['Tần số tương đối = tần số : cỡ mẫu × 100%.', 'Tổng các tần số tương đối bằng 100%.'], 'Ghi tần số thay cho tần số tương đối.'] });
  const nhom = () => { const [N, v] = mau(), a = pick([140, 150]), h = 5, X = [0, 1, 2, 3].map(i => `[${a + i * h}; ${a + (i + 1) * h})`); return [N, v, a, h, X]; };
  const gn = [
    () => { const [N, v, a, h, X] = nhom(), i = ri(0, 3), t = a + i * h + ri(0, h - 1); return Q(`Chiều cao ${t} cm thuộc nhóm nào?`, X[i], X, `${a + i * h} ≤ ${t} < ${a + (i + 1) * h}.`, bangTS('Chiều cao (cm)', X, v, 'Tần số')); },
    () => { const [N, v, a, h, X] = nhom(), i = ri(0, 3), p = r2(v[i] / N * 100); return I(`Có ${N} học sinh. Tần số tương đối ghép nhóm của nhóm ${X[i]} là bao nhiêu phần trăm?`, p, `${v[i]} : ${N} · 100% = ${f(p)}%.`, { u: '%', art: bangTS('Chiều cao (cm)', X, v, 'Tần số'), w: [v[i]] }); },
    () => { const [N, v, a, h, X] = nhom(); return I(`Có bao nhiêu học sinh cao từ ${a + 2 * h} cm trở lên?`, v[2] + v[3], `${v[2]} + ${v[3]} = ${v[2] + v[3]}.`, { art: bangTS('Chiều cao (cm)', X, v, 'Tần số'), w: [v[2], v[3]] }); },
    () => { const [N, v, a, h, X] = nhom(), i = ri(0, 3); return I(`Giá trị đại diện của nhóm ${X[i]} là:`, a + i * h + h / 2, `(${a + i * h} + ${a + (i + 1) * h}) : 2 = ${f(a + i * h + h / 2)}.`, { w: [a + i * h, a + (i + 1) * h] }); },
    () => { const [N, v, a, h, X] = nhom(), i = ri(0, 2); return Q(`Số liệu ${a + (i + 1) * h} thuộc nhóm nào?`, X[i + 1], X, `Nhóm ${X[i]} không chứa ${a + (i + 1) * h}, vì đầu mút phải không lấy.`); }];
  E(9, /ghép nhóm/, 'td_9_gn', [gn], { only: 1, tips: [['Nhóm [a; b) gồm các số liệu từ a đến nhỏ hơn b.', 'Tần số tương đối của nhóm = tần số nhóm : cỡ mẫu × 100%.'], 'Xếp số liệu bằng b vào nhóm [a; b).'] });
  E(9, /^Xác định tần số, tần số tương đối/, 'td_9_hd', [tstd, gn]);
  E(9, /^Xác suất của biến cố liên quan/, 'td_9_xs', [xs8, [
    () => { const s = ri(3, 11), n = 6 - Math.abs(s - 7); return Q(`Gieo hai con xúc xắc. Xác suất để tổng số chấm bằng ${s} là:`, Fr(n, 36), uni([Fr(n + 1, 36), Fr(1, 11), Fr(n, 12), Fr(1, s)]).filter(x => x !== Fr(n, 36)).slice(0, 3), `Có ${n} kết quả thuận lợi trong 36 kết quả.`); },
    () => { const x = pick([['cả hai đồng xu đều sấp', 1], ['có đúng một đồng xu sấp', 2], ['có ít nhất một đồng xu sấp', 3]]); return Q(`Tung hai đồng xu cân đối. Xác suất để ${x[0]} là:`, Fr(x[1], 4), [1, 2, 3].filter(k => k !== x[1]).map(k => Fr(k, 4)).concat('1'), 'Không gian mẫu: SS, SN, NS, NN.'); }]]);
  E(9, /^Góc nội tiếp/, 'td_9_nt', [B(`
Hai góc nội tiếp cùng chắn một cung thì:|Bằng nhau|Bù nhau|Phụ nhau|Gấp đôi nhau # Cùng bằng nửa số đo cung bị chắn.
Góc nội tiếp là góc có đỉnh nằm ở đâu?|Trên đường tròn|Tại tâm|Bên trong đường tròn|Bên ngoài đường tròn # Hai cạnh chứa hai dây của đường tròn.`), [
    () => { const x = ri(20, 80); return I(`Góc nội tiếp ACB = ${x}°. Tính góc ở tâm AOB cùng chắn cung nhỏ AB.`, 2 * x, `Góc ở tâm gấp đôi góc nội tiếp: ${2 * x}°.`, { u: '°', w: [x] }); },
    () => { const x = ri(20, 70); return I(`AB là đường kính của (O), C thuộc (O), góc ABC = ${x}°. Tính góc BAC.`, 90 - x, `Góc ACB = 90° nên góc BAC = 90° − ${x}° = ${90 - x}°.`, { u: '°', w: [180 - x] }); }]]);
  E(9, /^Đường tròn ngoại tiếp và đường tròn nội tiếp/, 'td_9_ngt', [B(`
Tâm đường tròn ngoại tiếp tam giác là giao điểm của ba đường nào?|Ba đường trung trực|Ba đường phân giác|Ba đường cao|Ba đường trung tuyến # Điểm cách đều ba đỉnh.
Tâm đường tròn nội tiếp tam giác là giao điểm của ba đường nào?|Ba đường phân giác|Ba đường trung trực|Ba đường cao|Ba đường trung tuyến # Điểm cách đều ba cạnh.
Tâm đường tròn ngoại tiếp tam giác vuông nằm ở đâu?|Trung điểm cạnh huyền|Đỉnh góc vuông|Bên ngoài tam giác|Trọng tâm # Góc vuông chắn nửa đường tròn.
Mỗi tam giác có mấy đường tròn ngoại tiếp?|1|2|3|Vô số # Có đúng một đường tròn đi qua ba đỉnh.`), [
    () => { const [a, b, c] = pick(PY), r = (a + b - c) / 2; return I(`Tam giác vuông có ba cạnh ${a}; ${b}; ${c} (cm). Tính bán kính đường tròn nội tiếp.`, r, `r = (${a} + ${b} − ${c}) : 2 = ${r} (cm).`, { u: 'cm', w: [c / 2] }); },
    () => { const k = ri(2, 9); return I(`Tam giác đều có bán kính đường tròn ngoại tiếp ${2 * k} cm. Tính bán kính đường tròn nội tiếp.`, k, 'Trong tam giác đều, r = R : 2.', { u: 'cm', w: [4 * k] }); }]]);
  E(9, /^Tứ giác nội tiếp/, 'td_9_tgnt', [B(`
Tứ giác nào luôn nội tiếp được đường tròn?|Hình chữ nhật|Hình bình hành|Hình thoi|Hình thang vuông # Tổng hai góc đối bằng 180°.
Tổng hai góc đối của tứ giác nội tiếp bằng bao nhiêu?|180°|90°|360°|270° # Tính chất tứ giác nội tiếp.
Tâm đường tròn ngoại tiếp hình vuông là điểm nào?|Giao điểm hai đường chéo|Một đỉnh|Trung điểm một cạnh|Không tồn tại # Cách đều bốn đỉnh.`), [
    () => { const a = ri(60, 120), b = ri(60, 120); return a + b === 180 || a === b ? null : Q(`Tứ giác ABCD nội tiếp có Â = ${a}°, B̂ = ${b}°. Khẳng định nào đúng?`, `Ĉ = ${180 - a}°, D̂ = ${180 - b}°`, [`Ĉ = ${180 - b}°, D̂ = ${180 - a}°`, `Ĉ = ${a}°, D̂ = ${b}°`, `Ĉ = ${b}°, D̂ = ${a}°`], 'Hai góc đối bù nhau.'); },
    () => { const a = ri(3, 12); return Q(`Hình vuông cạnh ${a} cm nội tiếp đường tròn có bán kính bằng:`, `${pt(`${a}√2`, 2)} cm`, [`${a} cm`, `${a}√2 cm`, `${pt(a, 2)} cm`], 'Bán kính bằng nửa đường chéo.'); }]]);
  E(9, /^Đa giác đều/, 'td_9_dg', [[
    () => { const n = pick([5, 6, 8, 9, 10, 12]); return I(`Mỗi góc của đa giác đều ${n} cạnh bằng bao nhiêu độ?`, (n - 2) * 180 / n, `(${n} − 2) · 180° : ${n} = ${(n - 2) * 180 / n}°.`, { u: '°', w: [360 / n] }); },
    () => { const n = pick([3, 4, 5, 6, 8, 9, 10, 12]); return I(`Phép quay tâm O biến đa giác đều ${n} cạnh (tâm O) thành chính nó có góc quay nhỏ nhất (khác 0°) là bao nhiêu độ?`, 360 / n, `360° : ${n} = ${360 / n}°.`, { u: '°', w: [180 / n] }); },
    () => { const R = ri(3, 15); return I(`Lục giác đều nội tiếp đường tròn bán kính ${R} cm. Tính cạnh lục giác.`, R, 'Cạnh lục giác đều bằng bán kính đường tròn ngoại tiếp.', { u: 'cm', w: [2 * R] }); },
  ], B(`
Đa giác đều là đa giác có:|Các cạnh bằng nhau và các góc bằng nhau|Các cạnh bằng nhau|Các góc bằng nhau|Bốn cạnh # Hình thoi có các cạnh bằng nhau nhưng chưa chắc là đa giác đều.
Tứ giác đều là hình gì?|Hình vuông|Hình thoi|Hình chữ nhật|Hình bình hành # Bốn cạnh bằng nhau và bốn góc bằng nhau.
Tổ ong có các ô hình gì?|Lục giác đều|Ngũ giác đều|Hình vuông|Tam giác đều # Các lục giác đều ghép kín mặt phẳng.`)]);
  const PI = 3.14;
  E(9, /^Hình trụ và hình nón/, 'td_9_tn', [[
    () => { const r = ri(2, 9), h = ri(3, 12), v = r2(2 * PI * r * h); return I(`Hình trụ có bán kính đáy ${r} cm, chiều cao ${h} cm. Tính diện tích xung quanh (π ≈ 3,14).`, v, `2πrh = 2 · 3,14 · ${r} · ${h} = ${f(v)} (cm²).`, { u: 'cm²', inp: .2 }); },
    () => { const r = ri(1, 6), h = ri(2, 10), v = r2(PI * r * r * h); return I(`Hình trụ có bán kính đáy ${r} cm, chiều cao ${h} cm. Tính thể tích (π ≈ 3,14).`, v, `πr²h = 3,14 · ${r * r} · ${h} = ${f(v)} (cm³).`, { u: 'cm³', inp: .2 }); },
    () => { const [a, b, c] = pick(PY), v = r2(PI * a * c); return I(`Hình nón có bán kính đáy ${a} cm, đường sinh ${c} cm. Tính diện tích xung quanh (π ≈ 3,14).`, v, `πrl = 3,14 · ${a} · ${c} = ${f(v)} (cm²).`, { u: 'cm²', inp: .2 }); },
    () => { const [a, b, c] = pick(PY); return I(`Hình nón có bán kính đáy ${a} cm, chiều cao ${b} cm. Tính độ dài đường sinh.`, c, `l = √(${a}² + ${b}²) = ${c} (cm).`, { u: 'cm', w: [a + b] }); },
    () => { const r = ri(1, 6), h = ri(1, 5) * 3; return Q(`Hình nón có bán kính đáy ${r} cm, chiều cao ${h} cm. Thể tích là:`, alg(`${r * r * h / 3}π cm³`), [`${r * r * h}π cm³`, `${r * h}π cm³`, `${2 * r * r * h / 3}π cm³`].filter(x => x !== `${r * r * h / 3}π cm³`), `${F(1, 3)}πr²h.`); },
    () => { const r = pick([.5, 1, 2]), h = ri(1, 5), v = +(PI * r * r * h).toFixed(3); return W(`Bồn nước hình trụ có bán kính đáy ${f(r)} m, cao ${h} m. Bồn chứa được bao nhiêu mét khối nước? (π ≈ 3,14)`, v, 'm³', [['Thể tích bồn nước là:', `3,14 · ${f(r)}² · ${h} = ${f(v)} (m³)`]]); },
  ], B(`
Quay hình chữ nhật một vòng quanh một cạnh của nó được hình gì?|Hình trụ|Hình nón|Hình cầu|Hình hộp # Cạnh cố định là trục của hình trụ.
Quay tam giác vuông một vòng quanh một cạnh góc vuông được hình gì?|Hình nón|Hình trụ|Hình cầu|Hình chóp # Cạnh huyền quét nên mặt xung quanh.
Thể tích hình nón so với hình trụ cùng đáy, cùng chiều cao thì:|Bằng một phần ba|Bằng một nửa|Bằng nhau|Gấp ba # V nón = 1/3 πr²h.
Hình trụ có mấy mặt đáy?|2|1|3|0 # Hai đáy là hai hình tròn bằng nhau.`)], { only: 1 });
  E(9, /^Hình cầu/, 'td_9_hc', [[
    () => { const R = ri(1, 10), v = r2(4 * PI * R * R); return I(`Tính diện tích mặt cầu bán kính ${R} cm (π ≈ 3,14).`, v, `4πR² = 4 · 3,14 · ${R * R} = ${f(v)} (cm²).`, { u: 'cm²', inp: .2 }); },
    () => { const R = ri(1, 4) * 3, v = 4 * R ** 3 / 3; return Q(`Thể tích hình cầu bán kính ${R} cm là:`, `${v}π cm³`, [`${4 * R * R}π cm³`, `${R ** 3}π cm³`, `${4 * R ** 3}π cm³`].filter(x => x !== `${v}π cm³`), `${F(4, 3)}πR³ = ${F(4, 3)} · π · ${R ** 3} = ${v}π.`); },
    () => { const R = ri(2, 10); return I(`Mặt cầu có diện tích ${4 * R * R}π cm². Tính bán kính.`, R, `4πR² = ${4 * R * R}π ⇒ R² = ${R * R} ⇒ R = ${R} (cm).`, { u: 'cm', w: [2 * R, R * R] }); },
    () => { const d = pick([20, 22, 24]), v = r2(PI * d * d); return W(`Quả bóng hình cầu có đường kính ${d} cm. Tính diện tích da để bọc kín quả bóng, không tính chỗ nối (π ≈ 3,14).`, v, 'cm²', [['Diện tích mặt cầu là:', `4 · 3,14 · ${d / 2}² = ${f(v)} (cm²)`]]); },
    () => { const k = ri(2, 4), x = pick([['Diện tích mặt cầu', k * k], ['Thể tích hình cầu', k ** 3]]); return I(`Bán kính hình cầu gấp lên ${k} lần. ${x[0]} gấp lên bao nhiêu lần?`, x[1], x[0][0] === 'D' ? `${k}² = ${k * k}.` : `${k}³ = ${k ** 3}.`, { w: [k, k * k, k ** 3, 4 * k].filter(y => y !== x[1]) }); },
  ], B(`
Quay nửa hình tròn một vòng quanh đường kính được hình gì?|Hình cầu|Hình trụ|Hình nón|Hình tròn # Đường kính nằm trên trục quay.
Cắt hình cầu bằng một mặt phẳng, mặt cắt là hình gì?|Hình tròn|Hình vuông|Hình elip dẹt|Hình tam giác # Mặt cắt qua tâm là hình tròn lớn.
Mặt phẳng đi qua tâm cắt hình cầu bán kính R theo hình tròn có bán kính bao nhiêu?|R|R/2|2R|R² # Đó là hình tròn lớn nhất.
Công thức tính diện tích mặt cầu bán kính R là:|4πR²|πR²|2πR²|4/3 πR³ # Gấp 4 lần diện tích hình tròn lớn.`)], { only: 1 });
})();

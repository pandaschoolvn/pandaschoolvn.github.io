/* PandaSchool – Toán lớp 6–9 (26/12): thêm kiểu câu cho các bài chỉ có dưới 8 kiểu. Tự soạn. Dùng TC.E (toanthem2.js), tên dạng tg_<lớp>_*. */
'use strict';
(() => {
  const { B, E } = TC, { f, W: W0 } = TT, F = fr, nm = () => pick(NAMES), two = () => sample(NAMES, 2), sup = n => `<sup>${n}</sup>`;
  const W = (q, a, u, s, n, o) => W0(q, a, u, s, n, o || {});
  const m = v => v < 0 ? `−${f(-v)}` : f(v), neg = v => v < 0 ? `(−${f(-v)})` : f(v), sg = v => v >= 0 ? `+ ${f(v)}` : `− ${f(-v)}`;
  const I = (q, a, ex, o = {}) => NUM(q, a, ex, o.art || '', Object.assign(a < 0 || /−\d|số nguyên/.test(q) && !o.u ? { min: -999 } : {}, o));
  const Fr = (n, d) => { if (d < 0) [n, d] = [-n, -d]; if (n < 0) return '−' + Fr(-n, d); const [a, b] = reduce(n, d); return b === 1 ? f(a) : F(a, b); };
  /** trắc nghiệm phân số: bỏ đáp án sai trùng giá trị */
  const QF = (q, [n, d], bad, ex, u = '') => Q(q, Fr(n, d) + u, [...bad, [n + 1, d], [n, d + 1], [n + 2, d + 1], /Tính|Tìm x|Giá trị/.test(q) ? [-n, d] : [n + 3, d + 2]].filter(([a, b]) => b && a * d !== b * n).map(([a, b]) => Fr(a, b) + u), ex);
  const QN = (q, c, bad, ex, u = '', art = '', t = Math.abs(c) >= 1e4 ? 10 ** (String(Math.round(Math.abs(c))).length - 2) : c > 0 && c < 1 ? .1 : 1) => Q(q, m(c) + u, [...bad, c + t, c - t, c + 2 * t, c + (t === 1 ? 10 : 3 * t)].filter(x => +x.toFixed(4) !== c && (c <= 0 || x >= 0)).map(x => m(+x.toFixed(4)) + u), ex, art);
  const pf = (M = 9) => { let a, b; do { b = ri(2, M); a = ri(1, b + 3); } while (gcd(a, b) > 1 || a === b); return [a, b]; }, pfp = (M = 9) => { let a, b; do { b = ri(3, M); a = ri(1, b - 1); } while (gcd(a, b) > 1); return [a, b]; };
  const nz = (a, b) => { let x; do x = ri(a, b); while (!x); return x; }, sL = L => L.map(m).join('; '), PY = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]];
  /** đơn thức / hạng tử: hệ số a, phần chữ x */
  const tm = (a, x) => a === 0 ? '0' : a === 1 ? x : a === -1 ? '−' + x : m(a) + x, ad = (a, x) => a === 0 ? '' : ` ${a < 0 ? '−' : '+'} ${Math.abs(a) === 1 && x ? '' : f(Math.abs(a))}${x}`;
  const li = (a, b) => tm(a, 'x') + ad(b, ''), qd = (a, b, c) => tm(a, 'x²') + ad(b, 'x') + ad(c, '');
  const rt = n => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return [k, n]; }, rs = (k, n) => n === 1 ? f(k) : (k === 1 ? '' : f(k)) + '√' + n;
  /** biểu đồ cột kép, biểu đồ đoạn thẳng */
  const dual = (L, A, Z, a, z) => { const mx = Math.max(...A, ...Z) * 1.15, w = 270 / L.length; let s = `<line x1="24" y1="12" x2="24" y2="150" stroke="#555"/><line x1="24" y1="150" x2="300" y2="150" stroke="#555"/>`; L.forEach((l, i) => [[A, '#42a5f5', 0], [Z, '#ffa726', 1]].forEach(([V, c, k]) => { const h = V[i] / mx * 130, x = 32 + i * w + k * (w - 14) / 2; s += `<rect x="${x}" y="${150 - h}" width="${(w - 14) / 2 - 2}" height="${h}" fill="${c}"/>` + T(x + (w - 14) / 4, 146 - h, V[i], 11) + (k ? T(32 + i * w + (w - 14) / 2, 166, l, 12) : ''); })); return svgWrap(300, 192, s + `<rect x="60" y="176" width="10" height="10" fill="#42a5f5"/>` + T(92, 186, a, 12) + `<rect x="180" y="176" width="10" height="10" fill="#ffa726"/>` + T(212, 186, z, 12)); };
  const line = (L, V, u) => { const mx = Math.max(...V) * 1.2, w = 260 / (L.length - 1), P = V.map((v, i) => [32 + i * w, 150 - v / mx * 130]); return svgWrap(320, 178, `<line x1="24" y1="10" x2="24" y2="150" stroke="#555"/><line x1="24" y1="150" x2="312" y2="150" stroke="#555"/><polyline points="${P.map(p => p.join(',')).join(' ')}" fill="none" stroke="#1e88e5" stroke-width="2.5"/>` + P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#1e88e5"/>` + T(p[0] + 4, p[1] - 9, V[i] + u, 11) + T(p[0], 168, L[i], 11)).join('')); };

  /* ================= LỚP 6 ================= */
  E(6, /^Tập hợp các số nguyên$/, 'tg_6_z', [[
    () => { const a = nz(-60, 60); return QN(`Số đối của ${m(a)} là:`, -a, [a, 0], `Hai số đối nhau cách đều điểm 0 trên trục số.`); },
    () => { const a = ri(2, 9), b = ri(1, 8); return I(`Có bao nhiêu số nguyên x thỏa mãn −${a} < x < ${b}?`, a + b - 1, `Các số từ −${a - 1} đến ${b - 1}, kể cả số 0: có ${a + b - 1} số.`, { min: 1 }); },
    () => { const L = sample([-15, -9, -4, -1, 0, 3, 7, 12], 4), s = [...L].sort((x, y) => x - y); return Q('Dãy nào xếp theo thứ tự tăng dần?', sL(s), [sL([...s].reverse()), sL([...L].sort((x, y) => Math.abs(x) - Math.abs(y) || y - x)), sL([s[1], s[0], s[2], s[3]])], 'Số nguyên âm nào ở xa 0 hơn thì bé hơn; số âm < 0 < số dương.'); },
    () => { const h = ri(3, 90) * 10; return Q(`Tàu ngầm ở độ sâu ${h} m dưới mực nước biển. Độ cao của tàu được viết là:`, `−${h} m`, [`${h} m`, `0 m`, `−${h / 10} m`], 'Dưới mực nước biển ghi bằng số âm.'); },
    () => { const n = ri(20, 95) * 10; return Q(`“${nm()} nợ ${n} nghìn đồng” có thể nói cách khác là:`, `có −${n} nghìn đồng`, [`có ${n} nghìn đồng`, `nợ −${n} nghìn đồng`, 'không có đồng nào'], 'Số tiền nợ được biểu thị bằng số âm.'); },
    () => { const v = sample([-12, -7, -3, 0, 4, 9], 3), c = ['Mát-xcơ-va', 'Bắc Kinh', 'Pa-ri'], i = v.indexOf(Math.min(...v)); return Q('Thành phố nào lạnh nhất lúc đó?', c[i], c, `Nhiệt độ thấp nhất là ${m(v[i])} °C.`, tableHTML(['Thành phố', 'Nhiệt độ'], c.map((x, k) => [x, m(v[k]) + ' °C']))); },
  ], B(`Tập hợp số nguyên ℤ gồm những số nào?|số nguyên âm, số 0, số nguyên dương|số nguyên âm và số nguyên dương|số 0 và số nguyên dương|chỉ các số nguyên âm # Đừng quên số 0.
    Khẳng định nào sai?|−3 ∈ ℕ|−3 ∈ ℤ|0 ∈ ℤ|5 ∈ ℤ # Số âm không phải số tự nhiên.`)]);
  const LK = ['Bóng đá', 'Cầu lông', 'Bơi', 'Cờ vua'], dd = () => [LK.map(() => ri(5, 20)), LK.map(() => ri(5, 20))];
  E(6, /^Biểu đồ cột kép$/, 'tg_6_kep', [[
    () => { const [A, Z] = dd(), i = ri(0, 3); return QN(`Môn ${LK[i].toLowerCase()} có bao nhiêu bạn (cả nam và nữ) chọn?`, A[i] + Z[i], [A[i], Z[i]], `${A[i]} + ${Z[i]} = ${A[i] + Z[i]}.`, ' bạn', dual(LK, A, Z, 'Nam', 'Nữ')); },
    () => { const [A, Z] = dd(), i = ri(0, 3); if (A[i] === Z[i]) return null; return QN(`Ở môn ${LK[i].toLowerCase()}, số nam và số nữ hơn kém nhau bao nhiêu bạn?`, Math.abs(A[i] - Z[i]), [A[i] + Z[i]], `|${A[i]} − ${Z[i]}|: lấy số lớn trừ số bé được ${Math.abs(A[i] - Z[i])}.`, ' bạn', dual(LK, A, Z, 'Nam', 'Nữ')); },
    () => { const A = sample([5, 7, 9, 11, 13, 15, 17], 4), Z = LK.map(() => ri(5, 18)), i = A.indexOf(Math.max(...A)); return Q('Môn nào được các bạn nam chọn nhiều nhất?', LK[i], LK, `Cột xanh cao nhất là ${LK[i]}: ${A[i]} bạn.`, dual(LK, A, Z, 'Nam', 'Nữ')); },
    () => { const [A, Z] = dd(), n = A.filter((x, i) => Z[i] > x).length; return Q('Có mấy môn mà số bạn nữ chọn nhiều hơn số bạn nam?', n, [0, 1, 2, 3, 4], 'So sánh hai cột của từng môn, đếm môn có cột cam cao hơn.', dual(LK, A, Z, 'Nam', 'Nữ')); },
    () => { const [A, Z] = dd(), s = A.reduce((x, y) => x + y); return QN('Có tất cả bao nhiêu bạn nam tham gia khảo sát (mỗi bạn chọn một môn)?', s, [Z.reduce((x, y) => x + y), s + 5], `${A.join(' + ')} = ${s}.`, ' bạn', dual(LK, A, Z, 'Nam', 'Nữ')); },
  ], B(`Khi nào nên dùng biểu đồ cột kép?|khi so sánh hai bộ dữ liệu cùng loại|khi chỉ có một số liệu duy nhất|khi muốn vẽ bản đồ của một vùng|khi chưa thu thập được số liệu # Hai cột đặt cạnh nhau cho dễ so sánh.`)]);
  E(6, /^Hoạt động thể thao nào được yêu thích nhất trong hè\?$/, 'tg_6_hh', [[
    () => { const v = sample([4, 5, 7, 8, 9, 11, 12], 4), i = v.indexOf(Math.max(...v)); return Q('Theo bảng, hoạt động nào được yêu thích nhất?', LK[i], LK, `${v[i]} bạn chọn là nhiều nhất.`, tableHTML(['Hoạt động', 'Số bạn'], LK.map((l, k) => [l, v[k]]))); },
    () => { const v = sample([4, 5, 7, 8, 9, 11, 12], 4), s = v.reduce((a, b) => a + b); return QN('Có bao nhiêu bạn tham gia khảo sát (mỗi bạn chọn một hoạt động)?', s, [s - v[0], s + 3], `${v.join(' + ')} = ${s}.`, ' bạn', tableHTML(['Hoạt động', 'Số bạn'], LK.map((l, k) => [l, v[k]]))); },
    () => { const n = pick([20, 40, 50]), p = pick([10, 20, 30, 40, 50]); return QN(`Khảo sát ${n} bạn, có ${p}% bạn thích bơi nhất. Có bao nhiêu bạn thích bơi nhất?`, n * p / 100, [p], `${n} × ${p} : 100 = ${n * p / 100}.`, ' bạn'); },
  ], B(`Muốn biết các bạn trong lớp thích môn thể thao nào nhất, cách thu thập dữ liệu hợp lí là:|lập phiếu hỏi cho các bạn trong lớp|chỉ hỏi một bạn thân của mình|tự đoán theo ý thích của mình|hỏi các bạn ở trường khác # Phải hỏi đúng những người cần khảo sát.
    Câu hỏi nào phù hợp cho phiếu khảo sát?|Bạn thích môn thể thao nào nhất trong hè?|Bạn không thích chơi với ai nhất?|Hôm nay là thứ mấy trong tuần?|Nhà bạn có mấy phòng, mấy tầng? # Câu hỏi cần rõ ràng, đúng mục đích.
    Các bước làm khảo sát theo thứ tự đúng là:|lập phiếu hỏi, thu thập, lập bảng, vẽ biểu đồ, kết luận|kết luận, vẽ biểu đồ, thu thập, lập phiếu hỏi|vẽ biểu đồ, lập phiếu hỏi, kết luận, thu thập|lập bảng, kết luận, thu thập, lập phiếu hỏi # Có dữ liệu rồi mới lập bảng, vẽ biểu đồ.
    Dữ liệu “tên môn thể thao yêu thích” là:|dữ liệu không phải là số|số liệu|số nguyên|số đo độ dài # Dữ liệu là chữ, không phải số.`)]);
  E(6, /^Vẽ hình đơn giản với phần mềm GeoGebra$/, 'tg_6_geo', [B(`Trong GeoGebra, muốn vẽ một điểm, em chọn công cụ nào?|Điểm mới|Đường tròn|Góc|Xóa # Chọn công cụ Điểm mới rồi nháy vào vùng làm việc.
    Muốn vẽ hình vuông nhanh nhất, em dùng công cụ:|Đa giác đều, nhập số đỉnh 4|Đoạn thẳng nối bốn điểm bất kì|Đường tròn|Trung điểm # Hình vuông là đa giác đều có 4 đỉnh.
    Muốn tìm trung điểm của đoạn thẳng AB, em chọn công cụ:|Trung điểm hoặc tâm|Đường thẳng song song|Đa giác|Góc # Chọn công cụ rồi nháy vào A và B.
    Công cụ nào vẽ đường thẳng qua một điểm và không cắt đường thẳng đã cho?|Đường song song|Đường vuông góc|Đường trung trực|Tia # Hai đường thẳng song song không cắt nhau.
    Công cụ nào dùng để đo độ dài đoạn thẳng?|Khoảng cách hay độ dài|Góc|Điểm mới|Văn bản # Nháy vào hai đầu đoạn thẳng để hiện độ dài.
    Vẽ nhầm một hình, em làm gì để quay lại bước trước?|nhấn Hoàn tác (Ctrl + Z)|tắt máy|vẽ đè lên|đổi màu # Ctrl + Z hủy thao tác vừa làm.
    Công cụ “Di chuyển” (hình mũi tên) dùng để:|chọn và kéo các đối tượng|xóa hình|vẽ đường tròn|đo góc # Kéo một điểm để xem hình thay đổi.`), [
    () => { const n = pick([[3, 'tam giác đều'], [4, 'hình vuông'], [6, 'lục giác đều']]); return Q(`Dùng công cụ Đa giác đều, nhập số đỉnh là ${n[0]}, ta được hình nào?`, n[1], ['tam giác đều', 'hình vuông', 'lục giác đều', 'hình tròn'], `Đa giác đều ${n[0]} đỉnh là ${n[1]}.`); },
    () => { const r = ri(2, 9); return Q(`Muốn vẽ đường tròn tâm O bán kính ${r}, sau khi chọn công cụ “Đường tròn khi biết tâm và bán kính” và nháy vào O, em nhập số nào?`, r, [2 * r, r + 1, 2 * r + 1], `Ô nhập là bán kính nên nhập ${r}.`); },
  ]]);
  E(6, /^Kế hoạch chi tiêu cá nhân và gia đình$/, 'tg_6_chi', [[
    () => { const t = ri(10, 30) * 1e6, p = pick([10, 20, 30, 40, 50]); return QN(`Gia đình thu nhập ${f(t)} đồng một tháng, dành ${p}% cho ăn uống. Số tiền ăn uống là:`, t * p / 100, [t * p / 1000, t * (100 - p) / 100 === t * p / 100 ? t : t * (100 - p) / 100, t * p / 100 + 1e6], `${f(t)} × ${p} : 100 = ${f(t * p / 100)}.`, ' đồng'); },
    () => { const t = ri(10, 30), c = ri(5, t - 2); return I(`Tháng này nhà ${nm()} thu ${t} triệu đồng, chi ${c} triệu đồng. Nhà bạn để dành được bao nhiêu triệu đồng?`, t - c, `${t} − ${c} = ${t - c} (triệu đồng).`, { u: 'triệu đồng' }); },
    () => { const a = ri(2, 9) * 10, w = ri(4, 10); return I(`Mỗi tuần ${nm()} để dành ${a} nghìn đồng. Sau ${w} tuần, bạn để dành được bao nhiêu nghìn đồng?`, a * w, `${a} × ${w} = ${a * w}.`, { u: 'nghìn đồng' }); },
    () => { const g = ri(3, 9) * 100, a = pick([20, 25, 50]), k = Math.ceil(g / a); return I(`Đôi giày giá ${g} nghìn đồng. Mỗi tuần tiết kiệm ${a} nghìn đồng thì cần ít nhất bao nhiêu tuần để đủ tiền mua?`, k, `${g} : ${a} = ${k}.`, { u: 'tuần' }); },
    () => { const v = [ri(3, 6), ri(2, 4), ri(1, 3), ri(1, 2)], s = v.reduce((a, b) => a + b), n = ['Ăn uống', 'Học tập', 'Điện nước', 'Giải trí']; return QN('Tổng số tiền chi trong tháng theo bảng là bao nhiêu triệu đồng?', s, [s - v[3], s + 3], `${v.join(' + ')} = ${s}.`, ' triệu đồng', tableHTML(['Khoản chi', 'Triệu đồng'], n.map((x, i) => [x, v[i]]))); },
  ], B(`Khoản chi nào là thiết yếu, cần ưu tiên trước?|tiền ăn, tiền học, tiền điện nước|đồ chơi mới|vé xem phim|trà sữa # Chi cho nhu cầu cần thiết trước, sở thích sau.
    Kế hoạch chi tiêu hợp lí là kế hoạch có:|tổng chi không vượt quá tổng thu|tổng chi lớn hơn tổng thu|không có khoản tiết kiệm nào|chỉ có khoản giải trí # Chi quá thu sẽ phải vay nợ.`)]);
  E(6, /^Thứ tự trong tập hợp các số tự nhiên$/, 'tg_6_tt', [[
    () => { const n = ri(20, 900); return Q(`Ba số tự nhiên liên tiếp tăng dần, số ở giữa là ${n}. Ba số đó là:`, `${n - 1}; ${n}; ${n + 1}`, [`${n}; ${n + 1}; ${n + 2}`, `${n - 2}; ${n}; ${n + 2}`, `${n + 1}; ${n}; ${n - 1}`], 'Hai số liên tiếp hơn kém nhau 1.'); },
    () => { const a = ri(5, 40), k = ri(3, 8); return Q(`Tập hợp các số tự nhiên x thỏa mãn ${a} ≤ x < ${a + 3} là:`, `{${a}; ${a + 1}; ${a + 2}}`, [`{${a + 1}; ${a + 2}}`, `{${a}; ${a + 1}; ${a + 2}; ${a + 3}}`, `{${a + 1}; ${a + 2}; ${a + 3}}`], 'Dấu ≤ lấy cả số đó, dấu < thì không lấy.'); },
    () => { const [a, b, c] = sample(['a', 'b', 'c', 'm', 'n', 'p'], 3); return Q(`Nếu ${a} < ${b} và ${b} < ${c} thì:`, `${a} < ${c}`, [`${a} > ${c}`, `${a} = ${c}`, `${c} < ${b}`], 'Đó là tính chất bắc cầu.'); },
    () => { const a = ri(3, 30), n = ri(6, 20); return I(`Có bao nhiêu số tự nhiên x thỏa mãn ${a} < x ≤ ${a + n}?`, n, `Từ ${a + 1} đến ${a + n} có ${n} số.`); },
    () => { const n = ri(12, 98); return Q(`Trên tia số nằm ngang, điểm ${n} nằm ở đâu so với điểm ${n + 3}?`, 'bên trái', ['bên phải', 'trùng nhau', 'không xác định được'], `${n} < ${n + 3} nên điểm ${n} nằm bên trái.`); },
  ]]);
  E(6, /^Xác suất thực nghiệm$/, 'tg_6_xs', [[
    () => { const n = pick([20, 25, 40, 50]), k = ri(4, n - 4); return QF(`Tung đồng xu ${n} lần, có ${k} lần mặt ngửa. Xác suất thực nghiệm của sự kiện “mặt ngửa” là:`, [k, n], [[n - k, n], [n, k]], `Số lần xảy ra chia cho tổng số lần thử: ${F(k, n)}${gcd(k, n) > 1 ? ' = ' + Fr(k, n) : ''}.`); },
    () => { const n = pick([20, 40, 50]), k = ri(4, n - 4); return QF(`Tung đồng xu ${n} lần, có ${k} lần mặt ngửa. Xác suất thực nghiệm của sự kiện “mặt sấp” là:`, [n - k, n], [[k, n], [n, n - k]], `Số lần mặt sấp: ${n} − ${k} = ${n - k}.`); },
    () => { const v = [ri(5, 12), ri(5, 12), ri(5, 12)], s = v[0] + v[1] + v[2], i = ri(0, 2), c = ['đỏ', 'xanh', 'vàng']; return Q(`Lấy bi rồi trả lại nhiều lần, kết quả ghi ở bảng. Xác suất thực nghiệm lấy được bi ${c[i]} là:`, F(v[i], s), [F(v[i], s - v[i]), F(s - v[i], s) === F(v[i], s) ? F(1, s) : F(s - v[i], s), F(v[i] + 1, s)], `Tổng số lần: ${v.join(' + ')} = ${s}.`, tableHTML(['Màu', 'Số lần'], c.map((x, k) => [x, v[k]]))); },
    () => { const p = pick([20, 25, 40, 60, 75]), n = pick([20, 40, 100]); return I(`Xác suất thực nghiệm ném trúng rổ của ${nm()} là ${p}%. Bạn đã ném ${n} lần. Bạn ném trúng bao nhiêu lần?`, n * p / 100, `${n} × ${p} : 100 = ${n * p / 100}.`, { u: 'lần' }); },
  ], B(`Xác suất thực nghiệm của một sự kiện có thể bằng số nào?|0,35|1,5|−0,2|2 # Xác suất thực nghiệm từ 0 đến 1.`)]);
  E(6, /^Hai bài toán về phân số$/, 'tg_6_hb', [[
    () => { const [a, b] = pfp(), k = ri(3, 12); return QN(`${F(a, b)} của một số là ${a * k}. Số đó là:`, b * k, [a * a * k, a * k + b], `${a * k} : ${F(a, b)} = ${a * k} × ${F(b, a)} = ${b * k}.`); },
    () => { const [a, b] = pfp(), k = ri(4, 15); return W(`Lớp 6A có ${b * k} học sinh, ${F(a, b)} số học sinh tham gia câu lạc bộ. Có bao nhiêu bạn không tham gia?`, (b - a) * k, 'bạn', [['Số bạn tham gia là:', `${b * k} · ${F(a, b)} = ${a * k} (bạn)`], ['Số bạn không tham gia là:', `${b * k} − ${a * k} = ${(b - a) * k} (bạn)`]]); },
    () => { const [a, b] = pfp(), k = ri(5, 20); return W(`${nm()} đã đọc ${a * k} trang, bằng ${F(a, b)} quyển sách. Quyển sách có bao nhiêu trang?`, b * k, 'trang', [['Số trang của quyển sách là:', `${a * k} : ${F(a, b)} = ${b * k} (trang)`]], 'Biết giá trị phân số của số đó thì lấy giá trị chia cho phân số.'); },
    () => { const [a, b] = pfp(), k = ri(2, 9) * 10; return W(`Cửa hàng đã bán ${F(a, b)} số gạo, còn lại ${(b - a) * k} kg. Lúc đầu cửa hàng có bao nhiêu ki-lô-gam gạo?`, b * k, 'kg', [['Số gạo còn lại chiếm:', `1 − ${F(a, b)} = ${F(b - a, b)} (số gạo)`], ['Lúc đầu cửa hàng có:', `${(b - a) * k} : ${F(b - a, b)} = ${b * k} (kg)`]]); },
    () => { const [a, b] = pfp(), k = ri(3, 12); return Q(`Biết ${F(a, b)} của x là ${a * k}. Phép tính đúng để tìm x là:`, `${a * k} : ${F(a, b)}`, [`${a * k} · ${F(a, b)}`, `${a * k} − ${F(a, b)}`, `${a * k} + ${F(a, b)}`], 'Biết giá trị của phân số thì chia cho phân số.'); },
  ]]);
  const dec = (a, b, k) => +(ri(a * 10 ** k, b * 10 ** k) / 10 ** k).toFixed(k);
  E(6, /^Làm tròn và ước lượng$/, 'tg_6_lt', [[
    () => { const x = dec(2, 90, 2), y = dec(2, 90, 2); if (/[05]$/.test((x % 1).toFixed(1)) || Math.abs(x % 1 - .5) < .01 || Math.abs(y % 1 - .5) < .01) return null; const r = Math.round(x) + Math.round(y); return QN(`Ước lượng tổng ${f(x)} + ${f(y)} bằng cách làm tròn từng số đến hàng đơn vị:`, r, [r + 10, r - 10], `${Math.round(x)} + ${Math.round(y)} = ${r}.`); },
    () => { const a = ri(3, 9), b = ri(3, 9), x = a - .1 * ri(1, 3), y = b + .1 * ri(1, 3); return QN(`Tích ${f(+x.toFixed(1))} · ${f(+y.toFixed(1))} khoảng bao nhiêu (làm tròn thừa số đến hàng đơn vị)?`, a * b, [a * b * 10, a + b, a * b + 15], `${a} · ${b} = ${a * b}.`); },
    () => { const n = ri(12345, 98765); return QN(`Làm tròn ${f(n)} đến hàng nghìn được:`, Math.round(n / 1000) * 1000, [Math.round(n / 100) * 100, Math.round(n / 1e4) * 1e4, (Math.round(n / 1000) + 1) * 1000], 'Xét chữ số hàng trăm.'); },
    () => { const g = ri(2, 8) * 10 - .1 * ri(1, 4), n = ri(3, 6), r = Math.round(g); return Q(`Mỗi hộp bánh giá ${f(+g.toFixed(1))} nghìn đồng. Mua ${n} hộp, cần mang khoảng bao nhiêu tiền?`, `khoảng ${r * n} nghìn đồng`, [`khoảng ${r * n * 10} nghìn đồng`, `khoảng ${r * n - 40} nghìn đồng`, `khoảng ${r + n} nghìn đồng`], `${r} · ${n} = ${r * n}.`); },
    () => { const a = ri(1, 80), d = ri(0, 4); return Q(`Số nào làm tròn đến hàng đơn vị được ${a}?`, f(+(a + d / 10).toFixed(1)), [f(+(a + .6).toFixed(1)), f(+(a - .7).toFixed(1)), f(+(a + .9).toFixed(1))], 'Chữ số hàng phần mười bé hơn 5 thì giữ nguyên hàng đơn vị.'); },
  ]]);
  E(6, /^Sử dụng máy tính cầm tay$/, 'tg_6_mt', [B(`Trên máy tính cầm tay, phím nào dùng để nhập lũy thừa?|phím xⁿ (hoặc ^)|phím √|phím AC|phím % # Ví dụ 2 ^ 5 = cho kết quả 32.
    Phím AC trên máy tính cầm tay dùng để:|xóa toàn bộ phép tính đang nhập|tắt máy|tính tổng|đổi dấu # DEL chỉ xóa một kí tự.
    Phím DEL dùng để:|xóa một kí tự vừa nhập|xóa mọi thứ và tắt máy|tính phép chia|nhập phân số # Nhập nhầm một số thì nhấn DEL.
    Muốn nhập số −7, em nhấn phím nào trước số 7?|phím (−)|phím +|phím ×|phím = # Phím (−) là dấu âm.
    Để phân tích số 60 ra thừa số nguyên tố trên máy, em nhập 60, nhấn = rồi chọn chức năng:|FACT|SHIFT rồi AC|Ans|MODE # Màn hình hiện 2² × 3 × 5.
    Phím Ans cho ta:|kết quả của phép tính vừa thực hiện|số 0|số lớn nhất|dấu ngoặc # Ans là viết tắt của answer (kết quả).`), [
    () => { const a = ri(12, 40), b = ri(2, 9), c = ri(3, 9); return I(`Dùng máy tính: ${a} + ${b} × ${c} = ?`, a + b * c, `Máy tự nhân trước, cộng sau: ${a} + ${b * c} = ${a + b * c}.`); },
    () => { const a = ri(12, 40), b = ri(2, 9), c = ri(3, 9); return Q(`Muốn máy tính (${a} + ${b}) × ${c}, bấm thiếu dấu ngoặc thì máy cho kết quả nào?`, f(a + b * c), [f((a + b) * c), f(a * c + b), f(a + b + c)], `Không có ngoặc, máy tính ${a} + ${b} × ${c} = ${a + b * c}.`); },
  ]]);
  E(6, /^Phép cộng và phép trừ số tự nhiên$/, 'tg_6_ct', [[
    () => { const a = ri(11, 89), b = ri(120, 380); return I(`Tính hợp lí: ${a} + ${b} + ${100 - a}`, 100 + b, `(${a} + ${100 - a}) + ${b} = 100 + ${b} = ${100 + b}.`); },
    () => { const a = ri(120, 480), x = ri(20, 300); return I(`Tìm số tự nhiên x, biết x − ${a} = ${x}.`, a + x, `x = ${x} + ${a} = ${a + x}.`); },
    () => { const a = ri(210, 580), x = ri(20, 200); return I(`Tìm số tự nhiên x, biết ${a} − x = ${a - x}.`, x, `x = ${a} − ${a - x} = ${x}.`); },
    () => { const a = ri(35, 90) * 100, b = ri(12, 30) * 100; return W(`Mai có ${f(a * 10)} đồng, mua vở hết ${f(b * 10)} đồng, rồi được mẹ cho thêm ${f(20000)} đồng. Mai có bao nhiêu tiền?`, a * 10 - b * 10 + 20000, 'đồng', [['Số tiền còn lại sau khi mua vở là:', `${f(a * 10)} − ${f(b * 10)} = ${f(a * 10 - b * 10)} (đồng)`], ['Số tiền Mai có là:', `${f(a * 10 - b * 10)} + 20.000 = ${f(a * 10 - b * 10 + 20000)} (đồng)`]]); },
    () => { const a = ri(12, 90), b = ri(12, 90); return Q(`${a} + ${b} = ${b} + ${a} minh họa tính chất nào?`, 'giao hoán', ['kết hợp', 'phân phối', 'cộng với số 0'], 'Đổi chỗ các số hạng thì tổng không đổi.'); },
  ]]);
  E(6, /^Phép chia hết\. Ước và bội của một số nguyên$/, 'tg_6_ub', [[
    () => { const a = pick([4, 6, 7, 9, 10, 15]), U = Array.from({ length: a }, (_, i) => i + 1).filter(x => a % x === 0); return Q(`Tập hợp các ước nguyên của ${a} là:`, `{${U.map(x => '±' + x).join('; ')}}`, [`{${U.join('; ')}}`, `{${U.slice(1).map(x => '±' + x).join('; ')}}`, `{${U.map(x => '−' + x).join('; ')}}`], 'Ước nguyên gồm cả số dương và số âm.'); },
    () => { const a = pick([6, 8, 10, 12, 15]), n = Array.from({ length: a }, (_, i) => i + 1).filter(x => a % x === 0).length; return I(`Số nguyên ${-a < 0 ? '−' + a : a} có bao nhiêu ước nguyên?`, 2 * n, `Có ${n} ước dương và ${n} ước âm: ${2 * n} ước.`, { min: 1 }); },
    () => { const b = ri(3, 9), k = ri(2, 9); return I(`Tính: (−${b * k}) : ${b}`, -k, `Số âm chia số dương được số âm: −${k}.`); },
    () => { const b = ri(3, 9), k = ri(2, 9); return I(`Tìm số nguyên x, biết −${b} · x = ${b * k}.`, -k, `x = ${b * k} : (−${b}) = −${k}.`); },
    () => { const a = ri(3, 9), k = ri(2, 3); return I(`Có bao nhiêu bội của ${a} lớn hơn −${a * k + 1} và nhỏ hơn ${a * k + 1}?`, 2 * k + 1, `Các bội là 0; ±${a}; …; ±${a * k}. Có ${2 * k + 1} số.`, { min: 1 }); },
  ]]);
  E(6, /^Quy tắc dấu ngoặc$/, 'tg_6_ng', [[
    () => { const [a, b, c] = [ri(10, 60), ri(5, 40), ri(5, 40)]; return Q(`Bỏ dấu ngoặc: ${a} − (${b} − ${c}) = ?`, `${a} − ${b} + ${c}`, [`${a} − ${b} − ${c}`, `${a} + ${b} − ${c}`, `${a} + ${b} + ${c}`], 'Trước ngoặc có dấu “−” thì đổi dấu mọi số hạng trong ngoặc.'); },
    () => { const [a, b, c] = [ri(10, 60), ri(5, 40), ri(5, 40)]; return Q(`Bỏ dấu ngoặc: ${a} + (−${b} + ${c}) = ?`, `${a} − ${b} + ${c}`, [`${a} + ${b} − ${c}`, `${a} − ${b} − ${c}`, `${a} + ${b} + ${c}`], 'Trước ngoặc có dấu “+” thì giữ nguyên dấu.'); },
    () => { const a = ri(120, 480), b = ri(11, 90); return I(`Tính hợp lí: (${a} − ${b}) − ${a}`, -b, `${a} − ${b} − ${a} = (${a} − ${a}) − ${b} = −${b}.`); },
    () => { const x = ri(-15, 15), a = ri(5, 30), b = ri(5, 30); return I(`Tìm x, biết: ${a} − (x − ${b}) = ${m(a - x + b)}`, x, `x − ${b} = ${a} − ${neg(a - x + b)} = ${m(x - b)}. Vậy x = ${m(x)}.`); },
  ]]);
  E(6, /^Mở rộng khái niệm phân số\. Phân số bằng nhau$/, 'tg_6_mr', [[
    () => { const [a, b] = pfp(), k = ri(2, 6), s = pick([-1, 1]); return I(`Tìm số nguyên x, biết <span class="fr"><b>x</b><b>${b * k}</b></span> = <span class="fr"><b>${m(s * a)}</b><b>${b}</b></span>.`, s * a * k, `x · ${b} = ${neg(s * a)} · ${b * k}. Vậy x = ${m(s * a * k)}.`); },
    () => { const [a, b] = pfp(); return Q(`Viết phân số <span class="fr"><b>${a}</b><b>−${b}</b></span> thành phân số bằng nó có mẫu dương:`, `<span class="fr"><b>−${a}</b><b>${b}</b></span>`, [F(a, b), `<span class="fr"><b>−${b}</b><b>${a}</b></span>`, `<span class="fr"><b>−${a}</b><b>−${b}</b></span>`], 'Nhân cả tử và mẫu với −1.'); },
    () => { const a = ri(2, 9), b = ri(2, 9); return Q('Cách viết nào là phân số?', `<span class="fr"><b>−${a}</b><b>${b}</b></span>`, [`<span class="fr"><b>${a}</b><b>0</b></span>`, `<span class="fr"><b>${a},5</b><b>${b}</b></span>`, `<span class="fr"><b>${a}</b><b>${b},2</b></span>`], 'Tử và mẫu là số nguyên, mẫu khác 0.'); },
    () => { const [a, b] = pfp(), k = ri(2, 5); return Q(`${F(a, b)} = ${F(a * k, b * k)} vì:`, `${a} · ${b * k} = ${b} · ${a * k}`, [`${a} · ${a * k} = ${b} · ${b * k}`, `${a} + ${b * k} = ${b} + ${a * k}`, `${a} · ${b} = ${a * k} · ${b * k}`], 'Hai phân số bằng nhau khi hai tích chéo bằng nhau.'); },
  ]]);
  E(6, /^Phép cộng và phép trừ phân số$/, 'tg_6_cpt', [[
    () => { const d = ri(5, 12), a = ri(1, d - 1), b = ri(1, d - 1); return QF(`Tính: <span class="fr"><b>−${a}</b><b>${d}</b></span> + ${F(b, d)}`, [b - a, d], [[-a - b, d], [a - b || 1, d]], `−${a} + ${b} = ${m(b - a)}, giữ nguyên mẫu ${d}.`); },
    () => { const [a, b] = pfp(), [c, d] = pfp(); if (b === d) return null; return QF(`Tìm x, biết x + ${F(a, b)} = ${F(c, d)}.`, [c * b - a * d, b * d], [[c * b + a * d, b * d]], `x = ${F(c, d)} − ${F(a, b)} = ${F(c * b, b * d)} − ${F(a * d, b * d)}.`); },
    () => { const [a, b] = pfp(); return Q(`Số đối của ${F(a, b)} là:`, `−${F(a, b)}`, [F(b, a), F(a, b), `−${F(b, a)}`], 'Tổng của hai số đối nhau bằng 0.'); },
    () => { const [a, b] = pfp(7), [c, d] = pfp(7); if (b === d || a * d + b * c >= b * d) return null; return QF(`Vòi thứ nhất trong 1 giờ chảy được ${F(a, b)} bể, vòi thứ hai chảy được ${F(c, d)} bể. Hai vòi cùng chảy 1 giờ được bao nhiêu phần bể?`, [a * d + b * c, b * d], [[a + c, b + d]], `${F(a, b)} + ${F(c, d)} = ${F(a * d + b * c, b * d)}.`, ' bể'); },
  ]]);
  E(6, /^Phép nhân và phép chia phân số$/, 'tg_6_nc', [[
    () => { const [a, b] = pf(), s = pick([-1, 1]); return Q(`Phân số nghịch đảo của ${s < 0 ? '−' : ''}${F(a, b)} là:`, (s < 0 ? '−' : '') + Fr(b, a), [(s > 0 ? '−' : '') + Fr(b, a), (s > 0 ? '−' : '') + F(a, b), (s < 0 ? '−' : '') + F(a, b)], 'Hai số nghịch đảo có tích bằng 1.'); },
    () => { const [a, b] = pfp(), [c, d] = pfp(); return QF(`Tính: <span class="fr"><b>−${a}</b><b>${b}</b></span> · ${F(c, d)}`, [-a * c, b * d], [[a * c, b * d], [-a * d, b * c]], `Nhân tử với tử, mẫu với mẫu, kết quả mang dấu âm.`); },
    () => { const [a, b] = pfp(), [c, d] = pfp(); return QF(`Tìm x, biết x · ${F(a, b)} = ${F(c, d)}.`, [c * b, d * a], [[c * a, d * b]], `x = ${F(c, d)} : ${F(a, b)} = ${F(c, d)} · ${F(b, a)}.`); },
    () => { const [a, b] = pfp(), n = 11, c = ri(1, 5), d = ri(1, 5); return QF(`Tính hợp lí: ${F(a, b)} · ${F(c + 1, n)} + ${F(a, b)} · ${F(n - c - 1, n)}`, [a, b], [[a * 2, b], [a, b * n]], `${F(a, b)} · (${F(c + 1, n)} + ${F(n - c - 1, n)}) = ${F(a, b)} · 1.`); },
    () => { const [a, b] = pick([[1, 2], [3, 4], [2, 3], [5, 6]]), v = ri(3, 8) * 12; return I(`Ô tô đi với vận tốc ${v} km/h trong ${F(a, b)} giờ. Quãng đường đi được là:`, v * a / b, `${v} · ${F(a, b)} = ${v * a / b}.`, { u: 'km' }); },
  ]]);
  E(6, /^Đoạn thẳng\. Độ dài đoạn thẳng$/, 'tg_6_dt', [[
    () => { const a = ri(2, 9), b = ri(2, 9); return I(`Điểm M nằm giữa A và B, AM = ${a} cm, MB = ${b} cm. Tính AB.`, a + b, `AB = AM + MB = ${a} + ${b} = ${a + b}.`, { u: 'cm' }); },
    () => { const a = ri(2, 9), b = ri(2, 9); return I(`Điểm M nằm giữa A và B, AB = ${a + b} cm, AM = ${a} cm. Tính MB.`, b, `MB = AB − AM = ${a + b} − ${a} = ${b}.`, { u: 'cm' }); },
    () => { const n = ri(3, 6); return I(`Trên một đường thẳng lấy ${n} điểm phân biệt. Có tất cả bao nhiêu đoạn thẳng có đầu mút là các điểm đó?`, n * (n - 1) / 2, `${n} · ${n - 1} : 2 = ${n * (n - 1) / 2}.`, { u: 'đoạn thẳng' }); },
    () => { const [a, b, c] = sample([3, 4, 5, 6, 7, 8], 3), M = Math.max(a, b, c); return Q(`AB = ${a} cm, CD = ${b} cm, EF = ${c} cm. Đoạn thẳng nào dài nhất?`, a === M ? 'AB' : b === M ? 'CD' : 'EF', ['AB', 'CD', 'EF', 'Ba đoạn bằng nhau'], `Dài nhất là ${M} cm.`); },
  ], B(`Đoạn thẳng AB là hình gồm:|hai điểm A, B và các điểm nằm giữa A và B|chỉ hai điểm A và B|điểm A và phần đường thẳng về phía B|cả đường thẳng AB # Đoạn thẳng có hai đầu mút.`)]);
  E(6, /^Thứ tự thực hiện các phép tính$/, 'tg_6_th', [[
    () => { const a = ri(2, 6), b = ri(2, 9), c = ri(5, 40); return I(`Tính: ${c} + ${a}${sup(2)} · ${b}`, c + a * a * b, `${a * a} · ${b} = ${a * a * b}; ${c} + ${a * a * b} = ${c + a * a * b}.`); },
    () => { const a = ri(2, 9), b = ri(3, 12), c = ri(2, b - 1), d = ri(20, 60); return I(`Tính: ${d} + [${a} · (${b} − ${c})]`, d + a * (b - c), `${b} − ${c} = ${b - c}; ${a} · ${b - c} = ${a * (b - c)}; ${d} + ${a * (b - c)} = ${d + a * (b - c)}.`); },
    () => { const b = ri(2, 9), k = ri(3, 9), c = ri(2, 9); return I(`Tính: ${b * k} : ${b} · ${c}`, k * c, `Nhân, chia thì làm từ trái sang phải: ${k} · ${c} = ${k * c}.`); },
  ], B(`Biểu thức có dấu ngoặc thì tính theo thứ tự:|( ) rồi [ ] rồi { }|{ } rồi [ ] rồi ( )|[ ] rồi ( ) rồi { }|từ trái sang phải # Từ trong ra ngoài.
    Biểu thức không có ngoặc, có đủ các phép tính thì tính theo thứ tự:|lũy thừa → nhân, chia → cộng, trừ|cộng, trừ → nhân, chia → lũy thừa|nhân, chia → lũy thừa → cộng, trừ|từ trái sang phải # Lũy thừa luôn tính trước.`)]);
  const gg = () => { const g = pick([4, 5, 6, 8, 9, 12]), [a, b] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [5, 6]]); return [g, g * a, g * b, a, b]; };
  E(6, /^Ước chung\. Ước chung lớn nhất$/, 'tg_6_uc', [[
    () => { const [g, x, y, a, b] = gg(); return W(`Cô giáo chia đều ${x} quyển vở và ${y} cái bút thành các phần thưởng như nhau. Chia được nhiều nhất bao nhiêu phần thưởng?`, g, 'phần thưởng', [['Số phần thưởng nhiều nhất là ƯCLN của hai số:', `ƯCLN(${x}, ${y}) = ${g}`]]); },
    () => { const [a, b] = pick([[8, 9], [4, 15], [9, 14], [7, 12], [10, 21]]); return Q(`Hai số ${a} và ${b} có ƯCLN bằng 1. Ta nói hai số đó:`, 'nguyên tố cùng nhau', ['đều là số nguyên tố', 'chia hết cho nhau', 'là hai số bằng nhau'], 'Hai số nguyên tố cùng nhau không nhất thiết là số nguyên tố.'); },
    () => { const [g, x, y] = gg(), U = Array.from({ length: g }, (_, i) => i + 1).filter(i => g % i === 0); return Q(`Biết ƯCLN(${x}, ${y}) = ${g}. Tập hợp ƯC(${x}, ${y}) là:`, `{${U.join('; ')}}`, [`{${g}}`, `{${U.slice(1).join('; ')}}`, `{0; ${U.join('; ')}}`], `Ước chung là các ước của ƯCLN, tức các ước của ${g}.`); },
    () => { const [g, x, y, a, b] = gg(); return I(`Để rút gọn phân số ${F(x, y)} về tối giản trong một lần, chia cả tử và mẫu cho số nào?`, g, `ƯCLN(${x}, ${y}) = ${g}.`); },
  ]]);
  E(6, /^So sánh phân số\. Hỗn số dương$/, 'tg_6_hs', [[
    () => { const n = ri(1, 6), [a, b] = pfp(); return Q(`Viết hỗn số ${n}${F(a, b)} thành phân số:`, F(n * b + a, b), [F(n * a + b, b), F(n + a, b), F(n * b, b) === F(n * b + a, b) ? F(1, b) : F(n * a, b)], `${n} · ${b} + ${a} = ${n * b + a}.`); },
    () => { const n = ri(1, 6), [a, b] = pfp(); return Q(`Viết phân số ${F(n * b + a, b)} thành hỗn số:`, `${n}${F(a, b)}`, [`${n + 1}${F(a, b)}`, `${a}${F(n, b)}`, `${n}${F(b, a)}`], `${n * b + a} chia ${b} được ${n}, dư ${a}.`); },
    () => { const d = ri(7, 13), [a, b] = sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 2); return Q(`So sánh −${F(a, d)} và −${F(b, d)}:`, a > b ? `−${F(a, d)} nhỏ hơn` : `−${F(a, d)} lớn hơn`, [a > b ? `−${F(a, d)} lớn hơn` : `−${F(a, d)} nhỏ hơn`, 'Hai phân số bằng nhau'], `−${a} ${a > b ? '<' : '>'} −${b} nên so sánh hai tử số nguyên âm.`); },
  ]]);
  E(6, /^Bội chung\. Bội chung nhỏ nhất$/, 'tg_6_bc', [[
    () => { const [a, b] = pick([[6, 8], [4, 10], [9, 12], [10, 15], [6, 9], [8, 12]]), l = lcm(a, b); return I(`Hai xe buýt cùng rời bến lúc 6 giờ. Xe thứ nhất cứ ${a} phút có một chuyến, xe thứ hai cứ ${b} phút có một chuyến. Sau ít nhất bao nhiêu phút hai xe lại cùng rời bến?`, l, `BCNN(${a}, ${b}) = ${l}.`, { u: 'phút' }); },
    () => { const [a, b] = pick([[6, 8], [4, 10], [9, 12], [10, 15], [6, 9]]), l = lcm(a, b); return I(`Số học sinh khối 6 khi xếp hàng ${a} hay hàng ${b} đều vừa đủ. Biết số học sinh từ ${l * 4 - 5} đến ${l * 4 + 5}. Khối 6 có bao nhiêu học sinh?`, l * 4, `Số học sinh là bội chung của ${a} và ${b}: bội của ${l}. Trong khoảng đó chỉ có ${l * 4}.`, { u: 'học sinh' }); },
    () => { const a = ri(3, 9), k = ri(2, 6); return I(`Tìm BCNN(${a}, ${a * k}).`, a * k, `${a * k} chia hết cho ${a} nên BCNN là ${a * k}.`); },
    () => { const [a, b] = pick([[4, 9], [5, 7], [8, 9], [3, 10], [7, 9]]); return I(`Hai số ${a} và ${b} nguyên tố cùng nhau. BCNN(${a}, ${b}) bằng:`, a * b, `Hai số nguyên tố cùng nhau thì BCNN là tích: ${a} · ${b} = ${a * b}.`); },
  ]]);

  /* ================= LỚP 7 ================= */
  E(7, /^Biểu đồ đoạn thẳng$/, 'tg_7_bd', [[
    ...(() => { const D = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7'], mk = () => sample([12, 15, 18, 20, 23, 25, 28, 30, 34], 6); return [
      () => { const v = mk(), i = v.indexOf(Math.max(...v)); return Q('Cửa hàng bán được nhiều áo nhất vào ngày nào?', D[i], D, `Điểm cao nhất ứng với ${v[i]} áo.`, line(D, v, '')); },
      () => { const v = mk(), i = v.indexOf(Math.min(...v)); return Q('Ngày nào cửa hàng bán được ít áo nhất?', D[i], D, `Điểm thấp nhất ứng với ${v[i]} áo.`, line(D, v, '')); },
      () => { const v = mk(), i = ri(0, 4), d = v[i + 1] - v[i]; return QN(`Từ ${D[i]} đến ${D[i + 1]}, số áo bán được ${d > 0 ? 'tăng' : 'giảm'} bao nhiêu chiếc?`, Math.abs(d), [v[i], v[i + 1]], `Lấy số lớn trừ số bé: ${Math.max(v[i], v[i + 1])} − ${Math.min(v[i], v[i + 1])} = ${Math.abs(d)}.`, ' chiếc', line(D, v, '')); },
      () => { const v = mk(), s = v.reduce((a, b) => a + b); return QN('Cả 6 ngày cửa hàng bán được bao nhiêu chiếc áo?', s, [s - v[5], s + 8], `${v.join(' + ')} = ${s}.`, ' chiếc', line(D, v, '')); },
      () => { const v = mk(), n = v.slice(1).filter((x, i) => x > v[i]).length; return Q('Có bao nhiêu lần số áo bán được tăng so với ngày ngay trước đó?', n, [0, 1, 2, 3, 4, 5], 'Đếm các đoạn đi lên từ trái sang phải.', line(D, v, '')); },
    ]; })(),
  ], B(`Biểu đồ đoạn thẳng thích hợp nhất để biểu diễn:|sự thay đổi của một đại lượng theo thời gian|tỉ lệ các phần so với toàn thể|tên các bạn trong lớp|hình dạng của một vật # Nhìn đoạn lên hay xuống để biết tăng hay giảm.
    Trên biểu đồ đoạn thẳng, đoạn thẳng đi xuống từ trái sang phải cho biết:|số liệu giảm|số liệu tăng|số liệu không đổi|không có số liệu # Đi lên là tăng, đi xuống là giảm.
    Trục nằm ngang của biểu đồ đoạn thẳng thường biểu diễn:|thời gian|giá trị của đại lượng|tên người vẽ|đơn vị đo # Trục đứng biểu diễn đại lượng đang theo dõi.`)]);
  E(7, /^Tính chất của dãy tỉ số bằng nhau$/, 'tg_7_dt', [[
    () => { const [a, b] = sample([2, 3, 4, 5, 7], 2), k = ri(2, 9), [x, y] = [Math.max(a, b), Math.min(a, b)]; return I(`Tìm x, biết <span class="fr"><b>x</b><b>${x}</b></span> = <span class="fr"><b>y</b><b>${y}</b></span> và x − y = ${(x - y) * k}.`, x * k, `Mỗi tỉ số bằng ${F((x - y) * k, x - y)} = ${k}. x = ${x} · ${k} = ${x * k}.`); },
    () => { const L = sample([2, 3, 4, 5, 6], 3).sort((a, b) => a - b), k = ri(4, 12), s = L[0] + L[1] + L[2]; return W(`Ba lớp 7A, 7B, 7C trồng được ${s * k} cây, số cây tỉ lệ với ${L.join('; ')}. Lớp 7C trồng được bao nhiêu cây?`, L[2] * k, 'cây', [['Giá trị của mỗi tỉ số là:', `${s * k} : (${L.join(' + ')}) = ${k}`], ['Lớp 7C trồng được:', `${L[2]} · ${k} = ${L[2] * k} (cây)`]]); },
    () => { const L = sample([2, 3, 4, 5, 7], 3), k = ri(2, 6), s = L[0] + L[1] + L[2]; return I(`Ba số x, y, z tỉ lệ với ${L.join('; ')} và x + y + z = ${s * k}. Tìm y.`, L[1] * k, `Mỗi tỉ số bằng ${s * k} : ${s} = ${k}. y = ${L[1]} · ${k} = ${L[1] * k}.`); },
    () => { const [a, b] = sample([2, 3, 4, 5], 2), k = ri(2, 9); return I(`Hình chữ nhật có chu vi ${2 * (a + b) * k} cm, hai cạnh tỉ lệ với ${a} và ${b}. Cạnh ứng với số ${Math.max(a, b)} dài bao nhiêu?`, Math.max(a, b) * k, `Nửa chu vi ${(a + b) * k}. ${(a + b) * k} : ${a + b} = ${k}. Cạnh đó dài ${Math.max(a, b)} · ${k} = ${Math.max(a, b) * k}.`, { u: 'cm' }); },
  ]]);
  E(7, /^Thứ tự thực hiện các phép tính\. Quy tắc chuyển vế$/, 'tg_7_cv', [[
    () => { const a = ri(2, 20), b = ri(2, 30); return Q(`Từ x + ${a} = ${b}, chuyển vế ta được:`, `x = ${b} − ${a}`, [`x = ${b} + ${a}`, `x = ${a} − ${b}`, `x = −${b} − ${a}`], 'Chuyển vế thì phải đổi dấu.'); },
    () => { const x = ri(-9, 9), a = ri(2, 12), k = ri(2, 6); return I(`Tìm x, biết: ${a} − ${k}x = ${m(a - k * x)}`, x, `${k}x = ${a} − ${neg(a - k * x)} = ${m(k * x)}. Vậy x = ${m(x)}.`, { min: -99 }); },
    () => { const [a, b] = pfp(), [c, d] = pfp(); if (b === d) return null; return QF(`Tìm x, biết x − ${F(a, b)} = ${F(c, d)}.`, [a * d + b * c, b * d], [[b * c - a * d, b * d], [a + c, b + d]], `x = ${F(c, d)} + ${F(a, b)} = ${F(a * d + b * c, b * d)}.`); },
    () => { const a = ri(2, 5), b = ri(2, 9), c = ri(2, 6); return I(`Tính: ${a}${sup(3)} − ${b} · ${c}`, a ** 3 - b * c, `${a ** 3} − ${b * c} = ${m(a ** 3 - b * c)}.`, { min: -99 }); },
    () => { const x = ri(-8, 8), a = ri(5, 9), b = ri(2, 4), c = ri(1, 9); return I(`Tìm x, biết: ${a}x − ${c} = ${b}x ${sg((a - b) * x - c)}`, x, `${a}x − ${b}x = ${m((a - b) * x - c)} + ${c}. ${a - b}x = ${m((a - b) * x)} nên x = ${m(x)}.`, { min: -99 }); },
  ]]);
  E(7, /^Quan hệ giữa ba cạnh của một tam giác$/, 'tg_7_bc', [[
    () => { const a = ri(3, 8), b = ri(3, 8), c = ri(Math.abs(a - b) + 1, a + b - 1); return Q('Bộ ba độ dài nào là ba cạnh của một tam giác?', `${a} cm, ${b} cm, ${c} cm`, [`${a} cm, ${b} cm, ${a + b} cm`, `${a} cm, ${b} cm, ${a + b + 2} cm`, `${a} cm, ${b + 1} cm, ${a + b + 3} cm`], 'Cạnh lớn nhất phải nhỏ hơn tổng hai cạnh kia.'); },
    () => { const b = ri(5, 12), a = ri(1, Math.floor(b / 2) - 1 || 1); return I(`Tam giác cân có hai cạnh dài ${a} cm và ${b} cm. Chu vi tam giác là:`, a + 2 * b, `Cạnh bên phải là ${b} cm vì ${a} + ${a} < ${b}. Chu vi: ${a} + ${b} + ${b} = ${a + 2 * b}.`, { u: 'cm' }); },
    () => { const a = ri(4, 12), b = ri(4, 12); if (a === b) return null; return Q(`Tam giác ABC có AB = ${a} cm, AC = ${b} cm. Khẳng định nào đúng?`, `${Math.abs(a - b)} cm < BC < ${a + b} cm`, [`BC > ${a + b} cm`, `BC < ${Math.abs(a - b)} cm`, `BC = ${a + b} cm`], 'Mỗi cạnh lớn hơn hiệu và nhỏ hơn tổng hai cạnh kia.'); },
    () => { const a = ri(3, 9), b = a + ri(1, 5); return I(`Tam giác có hai cạnh ${a} cm và ${b} cm, cạnh thứ ba là số nguyên. Có bao nhiêu giá trị có thể của cạnh thứ ba?`, 2 * a - 1, `Cạnh thứ ba lớn hơn ${b - a} và nhỏ hơn ${a + b}: có ${2 * a - 1} số nguyên.`, { u: 'giá trị' }); },
    () => { const a = ri(20, 60), b = ri(20, 60); return Q(`Nhà A cách trường ${a} m, nhà B cách trường ${b} m; A, B và trường không thẳng hàng. Khoảng cách AB chắc chắn nhỏ hơn:`, `${a + b} m`, [`${Math.max(a, b)} m`, `${Math.abs(a - b) + 1} m`, `${Math.min(a, b)} m`], 'AB nhỏ hơn tổng hai cạnh kia.'); },
  ]]);
  E(7, /^Tỉ lệ thức$/, 'tg_7_tl', [[
    () => { const [a, b, k] = [ri(2, 9), ri(2, 9), ri(2, 5)]; if (a === b) return null; return Q(`Từ đẳng thức ${a} · ${b * k} = ${b} · ${a * k}, lập được tỉ lệ thức nào?`, `${F(a, b)} = ${F(a * k, b * k)}`, [`${F(a, b)} = ${F(b * k, a * k)}`, `${F(a, b * k)} = ${F(b, a * k)}`, `${F(b, a)} = ${F(a * k, b * k)}`], 'Tích hai số hạng chéo nhau phải bằng nhau.'); },
    () => { const [a, b, k] = [ri(2, 9), ri(2, 9), ri(2, 5)]; if (a === b) return null; return Q('Cặp tỉ số nào lập thành tỉ lệ thức?', `${a} : ${b} và ${a * k} : ${b * k}`, [`${a} : ${b} và ${b * k} : ${a * k}`, `${a} : ${b} và ${a + k} : ${b + k}`, `${a} : ${b} và ${a * k} : ${b * k + 1}`], `${a} · ${b * k} = ${b} · ${a * k}.`); },
    () => { const k = pick([100, 1000, 500]), c = ri(2, 15); return I(`Bản đồ tỉ lệ 1 : ${f(k * 100)}. Trên bản đồ hai điểm cách nhau ${c} cm. Thực tế cách nhau bao nhiêu mét?`, c * k, `${c} · ${f(k * 100)} = ${f(c * k * 100)} (cm) và đổi ra mét được ${f(c * k)}.`, { u: 'm' }); },
    () => { const a = ri(2, 6), g = ri(100, 200), k = ri(2, 5); return I(`Pha ${a} thìa đường với ${g} ml nước. Với ${g * k} ml nước thì cần bao nhiêu thìa đường để ngọt như nhau?`, a * k, `Lập tỉ lệ thức: số thìa gấp ${k} lần, ${a} · ${k} = ${a * k}.`, { u: 'thìa' }); },
  ]]);
  E(7, /^Đại lượng tỉ lệ nghịch$/, 'tg_7_ng', [[
    () => { const n = ri(2, 6), d = ri(3, 9), k = ri(2, 3); return W(`${n} người làm xong công việc trong ${d * k} ngày. ${n * k} người (năng suất như nhau) làm xong trong bao nhiêu ngày?`, d, 'ngày', [['Số người và số ngày tỉ lệ nghịch nên số ngày là:', `${n} · ${d * k} : ${n * k} = ${d} (ngày)`]]); },
    () => { const a = pick([12, 18, 24, 30, 36]), x = pick([2, 3, 6]); return I(`y tỉ lệ nghịch với x theo hệ số tỉ lệ ${a}. Khi x = ${x} thì y bằng:`, a / x, `y = ${a} : ${x} = ${a / x}.`); },
    () => { const x = ri(2, 9), y = ri(2, 9); return I(`y tỉ lệ nghịch với x. Khi x = ${x} thì y = ${y}. Hệ số tỉ lệ là:`, x * y, `a = x · y = ${x} · ${y} = ${x * y}.`); },
    () => { const v = pick([30, 40, 60]), t = ri(3, 6); return I(`Xe đi từ A đến B với vận tốc ${v} km/h hết ${t * 2} giờ. Nếu đi với vận tốc ${v * 2} km/h thì hết bao nhiêu giờ?`, t, `Vận tốc gấp 2 thì thời gian giảm 2 lần: ${t * 2} : 2 = ${t}.`, { u: 'giờ' }); },
  ], B(`Hai đại lượng nào tỉ lệ nghịch với nhau?|vận tốc và thời gian đi hết một quãng đường|số vở mua và số tiền phải trả|cạnh và chu vi hình vuông|thời gian và quãng đường khi vận tốc không đổi # Đi nhanh hơn thì ít thời gian hơn.`)]);
  E(7, /^Phép chia đa thức một biến$/, 'tg_7_ct', [[
    () => { const a = ri(2, 6), b = ri(2, 6), p = ri(3, 6), q = ri(1, p - 1), s = pick([-1, 1]); return Q(`Tính: ${m(s * a * b)}x${sup(p)} : ${a}x${q > 1 ? sup(q) : ''}`, `${m(s * b)}x${p - q > 1 ? sup(p - q) : ''}`, [`${m(s * b)}x${sup(p + q)}`, `${m(-s * b)}x${p - q > 1 ? sup(p - q) : ''}`, `${m(s * (a * b - a) || 1)}x${p - q > 1 ? sup(p - q) : ''}`], 'Chia hệ số cho hệ số, trừ số mũ.'); },
    () => { const [a, b, k] = [nz(-6, 6), nz(-6, 6), ri(2, 5)]; return Q(`Tính: (${qd(k * a, k * b, 0)}) : ${k}x`, li(a, b), [li(a, -b), li(k * a, b), li(-a, b)], `Chia từng hạng tử cho ${k}x.`); },
    () => { const [a, b] = [nz(-6, 6), nz(-6, 6)]; if (a + b === 0) return null; return Q(`Tính: (${qd(1, a + b, a * b)}) : (${li(1, a)})`, li(1, b), [li(1, a === b ? -b : a), li(1, -b === a ? b + 7 : -b), li(1, a + b === b || a + b === a ? 9 : a + b)], `(${li(1, a)})(${li(1, b)}) = ${qd(1, a + b, a * b)}.`); },
    () => { const [a, b] = [nz(-6, 6), nz(-9, 9)], c = nz(-5, 5); if (a + c === 0) return null; return I(`Tìm số dư của phép chia đa thức ${qd(1, a + c, a * c + b)} cho ${li(1, a)}.`, b, `${qd(1, a + c, a * c + b)} = (${li(1, a)})(${li(1, c)}) ${sg(b)}.`, { min: -99 }); },
  ], B(`Đa thức A chia hết cho đa thức B khi phép chia có dư bằng:|0|1|B|A # Dư 0 là chia hết.
    Khi chia đa thức bậc 3 cho đa thức bậc 1, thương có bậc:|2|3|1|4 # Bậc của thương bằng 3 − 1 = 2.`)]);
  E(7, /^Tổng các góc trong một tam giác$/, 'tg_7_tg', [[
    () => { const a = ri(20, 70); return I(`Tam giác ABC vuông tại A, B̂ = ${a}°. Tính Ĉ.`, 90 - a, `Hai góc nhọn phụ nhau: 90° − ${a}° = ${90 - a}°.`, { u: '°' }); },
    () => { const a = ri(30, 70), b = ri(30, 70); return I(`Tam giác ABC có Â = ${a}°, B̂ = ${b}°. Góc ngoài tại đỉnh C bằng:`, a + b, `Góc ngoài bằng tổng hai góc trong không kề: ${a}° + ${b}° = ${a + b}°.`, { u: '°' }); },
    () => { const [a, b, c] = pick([[1, 2, 3], [2, 3, 4], [1, 1, 2], [3, 4, 5], [2, 3, 5]]), k = 180 / (a + b + c); return I(`Ba góc của tam giác tỉ lệ với ${a}; ${b}; ${c}. Góc lớn nhất bằng:`, c * k, `180 : (${a} + ${b} + ${c}) = ${k}. ${c} · ${k} = ${c * k}.`, { u: '°' }); },
    () => { const a = ri(20, 80), b = ri(20, 80), c = 180 - a - b, M = Math.max(a, b, c); return Q(`Tam giác có hai góc ${a}° và ${b}°. Đó là tam giác gì?`, M > 90 ? 'tam giác tù' : M === 90 ? 'tam giác vuông' : 'tam giác nhọn', ['tam giác tù', 'tam giác vuông', 'tam giác nhọn'], `Góc còn lại là 180° − ${a}° − ${b}° = ${c}°.`); },
  ], B(`Một tam giác có nhiều nhất bao nhiêu góc tù?|1|2|3|0 # Hai góc tù đã có tổng lớn hơn 180°.`)]);
  E(7, /^Đại lượng tỉ lệ thuận$/, 'tg_7_th', [[
    () => { const k = ri(2, 9), x = ri(2, 9); return I(`y tỉ lệ thuận với x. Khi x = ${x} thì y = ${k * x}. Hệ số tỉ lệ của y đối với x là:`, k, `k = y : x = ${k * x} : ${x} = ${k}.`); },
    () => { const a = ri(3, 8), p = ri(5, 15), b = ri(9, 14); return W(`${a} quyển vở giá ${a * p} nghìn đồng. ${b} quyển vở như thế giá bao nhiêu nghìn đồng?`, b * p, 'nghìn đồng', [['Số vở và số tiền tỉ lệ thuận nên giá tiền là:', `${b} · ${a * p} : ${a} = ${b * p} (nghìn đồng)`]]); },
    () => { const k = ri(2, 6), v = [1, 2, 4].map(x => x * k); return Q('Bảng nào cho y tỉ lệ thuận với x (x = 1; 2; 4)?', `y = ${v.join('; ')}`, [`y = ${v[0]}; ${v[1]}; ${v[2] + 1}`, `y = ${v[2]}; ${v[1]}; ${v[0]}`, `y = ${k}; ${k + 1}; ${k + 3}`], `Tỉ số y : x luôn bằng ${k}.`); },
    () => { const k = ri(2, 9); return Q(`y tỉ lệ thuận với x theo hệ số tỉ lệ ${k}. Vậy x tỉ lệ thuận với y theo hệ số:`, F(1, k), [k, '−' + k, F(1, k + 1)], `y = ${k}x nên x = ${F(1, k)}y.`); },
  ]]);
  E(7, /^Số vô tỉ\. Căn bậc hai số học$/, 'tg_7_vt', [[
    () => { const a = ri(2, 15), n = pick([2, 3, 5, 6, 7, 10, 11]); return Q('Số nào là số vô tỉ?', '√' + n, ['√' + a * a, F(2, 7), '0,(3)'], `√${n} viết được thành số thập phân vô hạn không tuần hoàn.`); },
    () => { const a = ri(4, 20); return I(`Hình vuông có diện tích ${a * a} m². Cạnh hình vuông dài:`, a, `√${a * a} = ${a}.`, { u: 'm' }); },
    () => { const a = ri(2, 9), n = a * a + ri(1, 2 * a); return Q(`√${n} nằm giữa hai số tự nhiên liên tiếp nào?`, `${a} và ${a + 1}`, [`${a - 1} và ${a}`, `${a + 1} và ${a + 2}`, `${n - 1} và ${n + 1}`], `${a * a} < ${n} < ${(a + 1) * (a + 1)}.`); },
    () => { const a = ri(2, 9), b = ri(2, 9); return I(`Tính: √${a * a} + √${b * b}`, a + b, `${a} + ${b} = ${a + b}.`); },
  ]]);
  const T3 = ['cạnh – cạnh – cạnh', 'cạnh – góc – cạnh', 'góc – cạnh – góc'];
  E(7, /^Trường hợp bằng nhau thứ hai và thứ ba của tam giác$/, 'tg_7_bn2', [[
    () => { const a = ri(3, 9), g = ri(35, 80); return Q(`ΔABC và ΔMNP có AB = MN = ${a} cm, Â = M̂ = ${g}°, AC = MP. Hai tam giác bằng nhau theo trường hợp:`, T3[1], [T3[0], T3[2], 'không bằng nhau'], 'Góc nằm xen giữa hai cạnh bằng nhau.'); },
    () => { const a = ri(3, 9), g = ri(35, 80); return Q(`ΔABC và ΔMNP có Â = M̂ = ${g}°, AB = MN = ${a} cm, B̂ = N̂. Hai tam giác bằng nhau theo trường hợp:`, T3[2], [T3[0], T3[1], 'không bằng nhau'], 'Cạnh nằm giữa hai góc bằng nhau.'); },
    () => { const [x, y] = pick([['AC = DF', 'BC = EF'], ['AC = DF', 'Ĉ = F̂']]); return Q('ΔABC và ΔDEF có AB = DE, Â = D̂. Cần thêm điều kiện nào để hai tam giác bằng nhau theo cạnh – góc – cạnh?', x, [y, 'B̂ = Ê', 'Ĉ = Ê'], 'Góc A xen giữa AB và AC nên cần AC = DF.'); },
    () => Q('ΔABC và ΔDEF có Â = D̂, AB = DE. Cần thêm điều kiện nào để hai tam giác bằng nhau theo góc – cạnh – góc?', 'B̂ = Ê', ['AC = DF', 'BC = EF', 'Ĉ = D̂'], 'Cạnh AB có hai góc kề là A và B.'),
  ]]);
  E(7, /^Hai tam giác bằng nhau\. Trường hợp bằng nhau thứ nhất của tam giác$/, 'tg_7_bn1', [[
    () => { const [a, b, c] = [ri(4, 9), ri(4, 9), ri(5, 9)]; if (Math.max(a, b, c) * 2 >= a + b + c) return null; return I(`Cho ΔABC = ΔDEF, AB = ${a} cm, EF = ${b} cm, AC = ${c} cm. Chu vi ΔDEF là:`, a + b + c, `BC = EF = ${b} cm. Chu vi: ${a} + ${b} + ${c} = ${a + b + c}.`, { u: 'cm' }); },
    () => { const [x, y] = pick([['AB', 'MN'], ['BC', 'NP'], ['AC', 'MP']]); return Q(`Cho ΔABC = ΔMNP. Cạnh tương ứng với cạnh ${x} là:`, y, ['MN', 'NP', 'MP'], 'Viết các đỉnh theo đúng thứ tự: A ↔ M, B ↔ N, C ↔ P.'); },
    () => { const [a, b, c] = [ri(3, 6), ri(5, 8), ri(6, 9)]; return Q(`ΔABC và ΔDEF có AB = DE = ${a} cm, BC = EF = ${b} cm, AC = DF = ${c} cm. Hai tam giác bằng nhau theo trường hợp:`, T3[0], [T3[1], T3[2], 'chưa đủ điều kiện'], 'Ba cặp cạnh bằng nhau.'); },
    () => Q('Biết AB = PQ, BC = QR, AC = PR. Cách viết nào đúng?', 'ΔABC = ΔPQR', ['ΔABC = ΔQPR', 'ΔABC = ΔRPQ', 'ΔABC = ΔPRQ'], 'A ↔ P, B ↔ Q, C ↔ R.'),
  ]]);

  /* ================= LỚP 8 ================= */
  const fx = (n, d) => `<span class="fr"><b>${n}</b><b>${d}</b></span>`;
  E(8, /^Mô tả thí nghiệm ngẫu nhiên với phần mềm Excel$/, 'tg_8_ex', [B(`Hàm nào của Excel cho một số nguyên ngẫu nhiên từ 1 đến 6 để mô phỏng gieo xúc xắc?|=RANDBETWEEN(1,6)|=SUM(1,6)|=AVERAGE(1,6)|=MAX(1,6) # RANDBETWEEN(a, b) cho số nguyên ngẫu nhiên từ a đến b.
    Mô phỏng tung đồng xu (0: sấp, 1: ngửa), ta dùng công thức:|=RANDBETWEEN(0,1)|=RANDBETWEEN(1,6)|=COUNT(0,1)|=SUM(0,1) # Chỉ có hai kết quả 0 và 1.
    Muốn đếm số lần xuất hiện số 6 trong vùng A1:A100, dùng công thức:|=COUNTIF(A1:A100,6)|=SUM(A1:A100)|=RANDBETWEEN(1,6)|=AVERAGE(A1:A100) # COUNTIF đếm ô thỏa mãn điều kiện.
    Muốn mô phỏng 100 lần gieo xúc xắc, sau khi nhập công thức ở ô A1, ta làm gì?|kéo sao chép công thức xuống đến ô A100|nhập tay 100 số|in trang tính|xóa ô A1 # Sao chép công thức cho nhanh.
    Nhấn phím F9 trong Excel thì các ô có hàm RANDBETWEEN sẽ:|nhận giá trị ngẫu nhiên mới|bị xóa|không bao giờ thay đổi|chuyển thành chữ # F9 tính lại trang tính.
    Khi số lần mô phỏng càng lớn, xác suất thực nghiệm sẽ:|càng gần xác suất lí thuyết|càng xa xác suất lí thuyết|luôn bằng 0|luôn bằng 1 # Vì vậy nên mô phỏng thật nhiều lần.`), [
    () => { const n = pick([100, 200, 500]), k = ri(10, n / 4); return QF(`Mô phỏng ${n} lần gieo xúc xắc, COUNTIF đếm được ${k} lần ra mặt 6 chấm. Xác suất thực nghiệm là:`, [k, n], [[n - k, n], [1, 6]], `${k} : ${n}.`); },
    () => { const n = pick([60, 120, 300, 600]); return I(`Mô phỏng gieo xúc xắc ${n} lần. Số lần ra mặt 1 chấm dự đoán khoảng:`, n / 6, `${n} · ${F(1, 6)} = ${n / 6}.`, { u: 'lần' }); },
  ]]);
  E(8, /^Phân tích đặc điểm khí hậu Việt Nam$/, 'tg_8_kh', [[
    ...(() => { const D = ['T1', 'T3', 'T5', 'T7', 'T9', 'T11'], tp = () => { const b = ri(14, 18); return [b, b + ri(3, 5), b + ri(9, 11), b + ri(12, 14), b + ri(7, 9), b + ri(2, 6)]; }; return [
      () => { const v = tp(), i = v.indexOf(Math.max(...v)); return Q('Theo biểu đồ, tháng nào nóng nhất?', D[i], D, `Nhiệt độ cao nhất là ${v[i]} °C.`, line(D, v, '°')); },
      () => { const v = tp(), d = Math.max(...v) - Math.min(...v); return QN('Biên độ nhiệt (chênh lệch giữa tháng nóng nhất và lạnh nhất) là:', d, [Math.max(...v), Math.min(...v)], `${Math.max(...v)} − ${Math.min(...v)} = ${d}.`, ' °C', line(D, v, '°')); },
      () => { const b = ri(15, 20), v = [b, b + 4, b + 9, b + 12, b + 8, b + 3], s = v.reduce((x, y) => x + y) / 6; return QN('Nhiệt độ trung bình của 6 tháng trong biểu đồ là:', s, [s + 3, s - 3], `(${v.join(' + ')}) : 6 = ${f(s)}.`, ' °C', line(D, v, '°')); },
      () => { const v = sample([20, 45, 90, 150, 240, 310], 6), n = v.filter(x => x > 100).length; return QN('Tháng có lượng mưa trên 100 mm gọi là tháng mưa. Trong bảng có bao nhiêu tháng mưa?', n, [n + 1, n - 1], `Các tháng mưa có lượng mưa: ${v.filter(x => x > 100).join('; ')} mm.`, ' tháng', tableHTML(['Tháng', 'Lượng mưa (mm)'], D.map((x, i) => [x, v[i]]))); },
    ]; })(),
  ], B(`Muốn biểu diễn sự thay đổi nhiệt độ qua 12 tháng, nên dùng:|biểu đồ đoạn thẳng|biểu đồ hình quạt tròn|biểu đồ tranh|bảng chữ cái # Dữ liệu thay đổi theo thời gian.
    Muốn so sánh lượng mưa của các tháng, biểu đồ phù hợp là:|biểu đồ cột|biểu đồ hình quạt tròn|sơ đồ cây|sơ đồ Venn # Cột cao thấp cho dễ so sánh.
    Nguồn dữ liệu khí hậu nào đáng tin cậy?|số liệu của cơ quan khí tượng thủy văn|lời đồn trên mạng|tự đoán|ý kiến của một bạn # Dữ liệu cần có nguồn chính thống.`)]);
  const ab = () => { const a = nz(-7, 7); let b; do b = nz(-7, 7); while (b === a); return [a, b]; };
  E(8, /^Phân thức đại số$/, 'tg_8_pt', [[
    () => { const a = nz(-9, 9); return Q(`Điều kiện xác định của phân thức ${fx('x + 1', li(1, a))} là:`, `x ≠ ${m(-a)}`, [`x ≠ ${m(a)}`, 'x ≠ −1', 'x ≠ 0'].filter(x => x !== `x ≠ ${m(-a)}`), `Mẫu khác 0: ${li(1, a)} ≠ 0.`); },
    () => { const [a, b] = ab(), x = ri(1, 6); if (x + b === 0) return null; return QF(`Giá trị của phân thức ${fx(li(2, a), li(1, b))} tại x = ${x} là:`, [2 * x + a, x + b], [[2 * x - a, x + b], [x + b || 1, 2 * x + a || 1]], `Thay x = ${x}: tử bằng ${m(2 * x + a)}, mẫu bằng ${m(x + b)}.`); },
    () => { const [a] = ab(); return I(`Tìm x để phân thức ${fx(li(1, a), 'x² + 1')} bằng 0.`, -a, `Tử bằng 0: ${li(1, a)} = 0 nên x = ${m(-a)}.`, { min: -99 }); },
    () => { const [a, b] = ab(); return Q(`Tử thức của phân thức ${fx(li(3, a), qd(1, b, 0))} là:`, li(3, a), [qd(1, b, 0), '3x', 'x²'], 'Tử thức là đa thức viết trên gạch ngang.'); },
  ], B(`Biểu thức nào không phải là phân thức?|<span class="fr"><b>x + 1</b><b>0</b></span>|<span class="fr"><b>x</b><b>x + 1</b></span>|x² + 3x|<span class="fr"><b>5</b><b>x</b></span> # Mẫu thức phải khác đa thức 0; mỗi đa thức cũng là phân thức có mẫu 1.
    Hai phân thức A/B và C/D bằng nhau khi:|A · D = B · C|A · C = B · D|A + D = B + C|A = C # Giống với phân số.`)]);
  E(8, /^Tính chất cơ bản của phân thức đại số$/, 'tg_8_tc', [[
    () => { const [a, b] = ab(), k = ri(2, 6); return Q(`Rút gọn phân thức ${fx(`${k}(${li(1, a)})`, `${k}(${li(1, b)})`)}:`, fx(li(1, a), li(1, b)), [fx(li(1, b), li(1, a)), fx(m(a), m(b)), F(1, k)], `Chia cả tử và mẫu cho ${k}.`); },
    () => { const a = ri(2, 9); return Q(`Rút gọn phân thức ${fx(`x² − ${a * a}`, `x + ${a}`)}:`, `x − ${a}`, [`x + ${a}`, `x² − ${a}`, `x − ${a * a}`], `x² − ${a * a} = (x − ${a})(x + ${a}).`); },
    () => { const p = ri(3, 6), q = ri(1, p - 1), a = ri(2, 5), b = ri(2, 5), k = ri(2, 4); if (gcd(a, b) > 1) return null; const v = p - q > 1 ? sup(p - q) : ''; return Q(`Rút gọn: ${fx(`${a * k}x${sup(p)}`, `${b * k}x${q > 1 ? sup(q) : ''}`)}`, fx(`${a}x${v}`, b), [fx(`${b}x${v}`, a), fx(a, `${b}x${v}`), fx(`${a}x${sup(p + q)}`, b)], `Chia tử và mẫu cho ${k}x${q > 1 ? sup(q) : ''}.`); },
    () => { const a = ri(2, 9); return Q(`Phân thức nào bằng ${fx(`x − ${a}`, `${a} − x`)}? (x ≠ ${a})`, '−1', ['1', '0', `−${a}`], `x − ${a} = −(${a} − x).`); },
  ], B(`Mẫu thức chung của <span class="fr"><b>1</b><b>2x</b></span> và <span class="fr"><b>1</b><b>3x²</b></span> là:|6x²|6x³|5x²|3x² # BCNN(2, 3) = 6, lấy x với số mũ cao nhất là 2.
    Nhân cả tử và mẫu của một phân thức với cùng một đa thức khác đa thức 0 thì được:|phân thức bằng phân thức đã cho|phân thức lớn hơn|phân thức đối|phân thức nghịch đảo # Đây là tính chất cơ bản của phân thức.
    Muốn rút gọn phân thức, ta thường:|phân tích tử và mẫu thành nhân tử rồi chia cho nhân tử chung|bỏ các hạng tử giống nhau ở tử và mẫu|cộng tử với mẫu rồi chia đôi|nhân tử với mẫu rồi khai triển ra # Chỉ được chia cho nhân tử chung, không gạch bỏ hạng tử.
    Bước đầu tiên khi quy đồng mẫu nhiều phân thức là:|phân tích các mẫu thành nhân tử rồi tìm mẫu thức chung|cộng các tử thức|nhân các tử thức với nhau|bỏ bớt mẫu thức # Tiếp theo tìm nhân tử phụ của từng phân thức.`)]);
  E(8, /^Phép cộng và phép trừ phân thức đại số$/, 'tg_8_cp', [[
    () => { const [a, b] = ab(), c = ri(2, 9); return Q(`Tính: ${fx(li(1, a), 'x + ' + c)} + ${fx(li(2, b), 'x + ' + c)}`, fx(li(3, a + b), 'x + ' + c), [fx(li(3, a + b), '2x + ' + 2 * c), fx(li(3, a - b), 'x + ' + c), fx(li(2, a + b), 'x + ' + c)], 'Cùng mẫu: cộng tử, giữ nguyên mẫu.'); },
    () => { const [a, b] = ab(), c = ri(2, 9); return Q(`Tính: ${fx(li(3, a), 'x + ' + c)} − ${fx(li(1, b), 'x + ' + c)}`, fx(li(2, a - b), 'x + ' + c), [fx(li(2, a + b), 'x + ' + c), fx(li(4, a - b), 'x + ' + c), fx(li(2, a - b), '0')], `(${li(3, a)}) − (${li(1, b)}) = ${li(2, a - b)}.`); },
    () => { const [a, b] = sample([2, 3, 4, 5, 6], 2), l = lcm(a, b); return Q(`Tính: ${fx(1, a + 'x')} + ${fx(1, b + 'x')}`, (([n, d]) => fx(n, d + 'x'))(reduce(l / a + l / b, l)), [fx(2, a + b + 'x'), fx(1, l + 'x'), fx(l / a + l / b, l + 'x²')], `Mẫu chung ${l}x: ${fx(l / a, l + 'x')} + ${fx(l / b, l + 'x')}.`); },
    () => { const a = ri(1, 9); return Q(`Tính: ${fx(1, 'x')} − ${fx(1, 'x + ' + a)}`, fx(a, `x(x + ${a})`), [fx('−' + a, `x(x + ${a})`), fx(0, `x(x + ${a})`), fx(1, `x(x + ${a})`)].filter(x => x !== fx(a, `x(x + ${a})`)), `Quy đồng: tử là x + ${a} − x = ${a}.`); },
    () => { const a = ri(2, 9); return Q(`Tính: ${fx('x²', 'x + ' + a)} − ${fx(a * a, 'x + ' + a)}`, `x − ${a}`, [`x + ${a}`, `x² − ${a}`, 'x'], `x² − ${a * a} = (x − ${a})(x + ${a}).`); },
    () => { const v = ri(2, 5); return Q(`Đi xuôi dòng ${v * 10} km với vận tốc x + ${v} (km/h), ngược dòng ${v * 10} km với vận tốc x − ${v} (km/h). Tổng thời gian đi và về (giờ) là:`, `${fx(v * 10, 'x + ' + v)} + ${fx(v * 10, 'x − ' + v)}`, [`${fx(v * 20, '2x')}`, `${fx(v * 10, 'x + ' + v)} − ${fx(v * 10, 'x − ' + v)}`, `${v * 10}(x + ${v}) + ${v * 10}(x − ${v})`], 'Thời gian = quãng đường : vận tốc.'); },
  ], B(`Muốn cộng hai phân thức khác mẫu, trước hết ta:|quy đồng mẫu thức|cộng tử với tử, mẫu với mẫu|nhân hai tử với nhau|bỏ mẫu thức # Cùng mẫu rồi mới cộng các tử thức.
    Phân thức đối của A/B là:|−A/B|B/A|AB|−B/A # Tổng của hai phân thức đối nhau bằng 0.
    Muốn trừ hai phân thức A/B − C/D, ta:|cộng A/B với phân thức đối của C/D|nhân A/B với D/C|trừ tử cho tử, trừ mẫu cho mẫu|cộng A/B với D/C # A/B − C/D = A/B + (−C/D).
    Tổng của một phân thức và phân thức đối của nó bằng:|0|1|2 lần phân thức đó|phân thức nghịch đảo # Giống hai số đối nhau.`)]);
  E(8, /^Phép nhân và phép chia phân thức đại số$/, 'tg_8_np', [[
    () => { const [a, b] = ab(); return Q(`Tính: ${fx(li(1, a), li(1, b))} · ${fx(li(1, b), 'x')}`, fx(li(1, a), 'x'), [fx('x', li(1, a)), fx(li(1, b), 'x'), li(1, a)], `Rút gọn thừa số chung ${li(1, b)}.`); },
    () => { const [a, b] = ab(); return Q(`Phân thức nghịch đảo của ${fx(li(1, a), li(2, b))} là:`, fx(li(2, b), li(1, a)), ['−' + fx(li(1, a), li(2, b)), fx(li(1, a), li(2, b)), fx(li(1, b), li(2, a))], 'Đổi chỗ tử và mẫu.'); },
    () => { const a = ri(2, 9); return Q(`Tính: ${fx(`x² − ${a * a}`, 'x')} : ${fx(`x + ${a}`, 'x')}`, `x − ${a}`, [`x + ${a}`, fx(`x − ${a}`, 'x²'), `(x − ${a})(x + ${a})`], `Nhân với phân thức nghịch đảo rồi rút gọn x + ${a}.`); },
    () => { const [a, b] = sample([2, 3, 5, 7], 2); return Q(`Tính: ${fx(a + 'x', b)} : ${fx(a, b + 'x')}`, 'x²', ['1', fx(a * a, b * b), 'x'], `${fx(a + 'x', b)} · ${fx(b + 'x', a)} = x².`); },
  ], B(`Muốn chia phân thức A/B cho phân thức C/D (khác 0), ta:|nhân A/B với D/C|nhân A/B với C/D|chia tử cho tử, cộng mẫu với mẫu|quy đồng rồi trừ # Nhân với phân thức nghịch đảo.
    Muốn nhân hai phân thức, ta:|nhân tử với tử, nhân mẫu với mẫu|nhân tử với mẫu, nhân mẫu với tử|quy đồng rồi nhân tử, giữ nguyên mẫu|cộng tử với tử, nhân mẫu với mẫu # Nhân xong thì rút gọn.
    Tích của một phân thức khác 0 và phân thức nghịch đảo của nó bằng:|1|0|−1|chính phân thức đó # Giống hai số nghịch đảo.
    Phép nhân phân thức có những tính chất nào?|giao hoán, kết hợp, phân phối đối với phép cộng|chỉ giao hoán|chỉ kết hợp|không có tính chất nào # Giống phép nhân phân số.`)]);
  E(8, /^Cách tính xác suất của biến cố bằng tỉ số$/, 'tg_8_xs', [[
    () => { const n = pick([10, 12, 15, 20, 30]), k = pick([2, 3, 4, 5]), c = Math.floor(n / k); return QF(`Hộp có ${n} thẻ đánh số từ 1 đến ${n}. Rút một thẻ. Xác suất rút được số chia hết cho ${k} là:`, [c, n], [[1, k + 1], [n - c, n]], `Có ${c} số chia hết cho ${k} trong ${n} số.`); },
    () => { const c = pick([['số chẵn', 3], ['số nguyên tố', 3], ['số lớn hơn 4', 2], ['số nhỏ hơn 6', 5], ['số chia hết cho 3', 2]]); return QF(`Gieo một xúc xắc cân đối. Xác suất của biến cố “số chấm là ${c[0]}” là:`, [c[1], 6], [[1, 6], [6 - c[1], 6]], `Có ${c[1]} kết quả thuận lợi trong 6 kết quả.`); },
    () => { const a = ri(3, 12), b = ri(3, 12); return QF(`Lớp có ${a + 10} bạn nam và ${b + 10} bạn nữ. Chọn ngẫu nhiên một bạn. Xác suất chọn được bạn nữ là:`, [b + 10, a + b + 20], [[a + 10, a + b + 20], [b + 10, a + 10]], `Tổng số bạn: ${a + b + 20}.`); },
  ], B(`Các kết quả có thể của phép thử được gọi là đồng khả năng khi:|mỗi kết quả có khả năng xảy ra như nhau|có một kết quả luôn xảy ra|không có kết quả nào xảy ra|chỉ có một kết quả # Ví dụ: gieo xúc xắc cân đối.
    Biến cố chắc chắn có xác suất bằng:|1|0|0,5|100 # Biến cố không thể có xác suất bằng 0.`)]);
  E(8, /^Thực hành tính toán trên phân thức đại số và vẽ đồ thị hàm số/, 'tg_8_gg', [B(`Trong GeoGebra, muốn rút gọn biểu thức trong cửa sổ CAS, dùng lệnh:|Simplify (RútGọn)|Circle (ĐườngTròn)|Midpoint (TrungĐiểm)|Polygon (ĐaGiác) # Nhập Simplify rồi biểu thức trong ngoặc.
    Để vẽ đồ thị hàm số y = 2x − 3 trong GeoGebra, em:|nhập y = 2x − 3 vào ô nhập lệnh rồi nhấn Enter|vẽ đường tròn bán kính 3|chọn công cụ Góc|chọn công cụ Xóa # Phần mềm tự vẽ đường thẳng.
    Muốn phân tích đa thức thành nhân tử trong CAS, dùng lệnh:|Factor|Expand|Circle|Length # Expand dùng để khai triển.
    Lệnh Expand trong CAS dùng để:|khai triển biểu thức|phân tích thành nhân tử|vẽ đồ thị|đo góc # Ví dụ (x + 1)² khai triển thành x² + 2x + 1.
    Đồ thị hàm số y = ax + b (a khác 0) hiện trên màn hình là:|một đường thẳng|một đường tròn|một đường gấp khúc|một điểm # Hàm số bậc nhất có đồ thị là đường thẳng.`), [
    () => { const a = nz(-4, 4), b = nz(-6, 6); return Q(`GeoGebra vẽ đồ thị y = ${li(a, b)}. Đồ thị cắt trục tung tại điểm:`, `(0; ${m(b)})`, [`(${m(b)}; 0)`, `(0; ${m(a)})`, `(0; ${m(-b)})`], `Khi x = 0 thì y = ${m(b)}.`); },
    () => { const a = ri(2, 9); return Q(`Nhập Simplify((x^2 − ${a * a})/(x − ${a})), phần mềm cho kết quả:`, `x + ${a}`, [`x − ${a}`, `x² + ${a}`, `x + ${a * a}`], `x² − ${a * a} = (x − ${a})(x + ${a}).`); },
  ]]);
  const lk = (p, r, n) => +(p * (1 + r / 100) ** n).toFixed(4);
  E(8, /^Công thức lãi kép$/, 'tg_8_lk', [[
    () => { const p = ri(1, 9) * 100, r = pick([5, 6, 8, 10]); return I(`Gửi ${p} triệu đồng, lãi suất ${r}%/năm. Tiền lãi sau 1 năm là bao nhiêu triệu đồng?`, p * r / 100, `${p} · ${r} : 100 = ${p * r / 100}.`, { u: 'triệu đồng' }); },
    () => { const p = ri(1, 9) * 100, r = pick([5, 10, 20]), v = lk(p, r, 2); return QN(`Gửi ${p} triệu đồng, lãi kép ${r}%/năm. Sau 2 năm có tất cả bao nhiêu triệu đồng?`, v, [p + 2 * p * r / 100, p + p * r / 100], `${p} · ${f(1 + r / 100)}${sup(2)} = ${f(v)}.`, ' triệu đồng'); },
    () => { const p = ri(1, 9) * 100, r = pick([5, 10, 20]), d = +(lk(p, r, 2) - p - 2 * p * r / 100).toFixed(4); return QN(`Gửi ${p} triệu đồng trong 2 năm, lãi suất ${r}%/năm. Lãi kép nhiều hơn lãi đơn bao nhiêu triệu đồng?`, d, [d * 2, 0, p * r / 100], `Phần hơn là lãi của tiền lãi năm đầu: ${f(p * r / 100)} · ${f(r / 100)} = ${f(d)}.`, ' triệu đồng'); },
    () => { const p = ri(2, 9) * 10, r = pick([5, 6, 7]), n = ri(3, 6); return Q(`Gửi ${p} triệu đồng, lãi kép ${r}%/năm trong ${n} năm. Biểu thức tính số tiền nhận được (triệu đồng) là:`, `${p} · (1 + ${r}%)${sup(n)}`, [`${p} · (1 + ${n} · ${r}%)`, `${p} · ${r}% · ${n}`, `${p} + (1 + ${r}%)${sup(n)}`], 'Công thức lãi kép: A = P(1 + r)ⁿ.'); },
  ], B(`Lãi kép là cách tính lãi mà:|tiền lãi kì trước được cộng vào vốn để tính lãi kì sau|tiền lãi các kì chỉ tính trên vốn ban đầu|ngân hàng không trả tiền lãi cho người gửi|tiền lãi kì sau luôn bằng một nửa kì trước # Lãi mẹ đẻ lãi con.`)]);
  E(8, /^Ứng dụng định lí Thalès, định lí Pythagore và tam giác đồng dạng/, 'tg_8_ud', [[
    () => { const h = pick([1.5, 1.6, 2]), s = pick([2, 2.5, 4]), k = ri(4, 9); return W(`Cọc cao ${f(h)} m có bóng dài ${f(s)} m. Cùng lúc đó cây có bóng dài ${f(s * k)} m. Cây cao bao nhiêu mét?`, +(h * k).toFixed(2), 'm', [['Hai tam giác đồng dạng nên chiều cao của cây là:', `${f(s * k)} : ${f(s)} × ${f(h)} = ${f(+(h * k).toFixed(2))} (m)`]]); },
    () => { const [a, b, c] = pick(PY); return W(`Thang dài ${c} dm dựa vào tường, chân thang cách tường ${a} dm. Đầu thang cách mặt đất bao nhiêu đề-xi-mét?`, b, 'dm', [['Theo định lí Pythagore, bình phương chiều cao là:', `${c * c} − ${a * a} = ${b * b}`], ['Đầu thang cách mặt đất:', `√${b * b} = ${b} (dm)`]]); },
    () => { const k = ri(3, 8), a = ri(2, 6), b = ri(3, 9); return I(`Đo khoảng cách AB qua hồ: dựng ΔCDE đồng dạng với ΔCAB, có CD = ${a} m, CA = ${a * k} m, DE = ${b} m. Tính AB.`, b * k, `Tỉ số đồng dạng ${a * k} : ${a} = ${k}. AB = ${b} · ${k} = ${b * k}.`, { u: 'm' }); },
    () => { const [a, b, c] = pick(PY); return I(`Từ nhà đi về phía đông ${a}00 m rồi đi về phía bắc ${b}00 m thì đến trường. Đường thẳng từ nhà đến trường dài bao nhiêu mét?`, c * 100, `Theo Pythagore: cạnh huyền của tam giác vuông có hai cạnh ${a}00 và ${b}00 là ${c}00.`, { u: 'm' }); },
  ]]);
  E(8, /^Định lí Thalès trong tam giác$/, 'tg_8_ta', [[
    () => { const k = ri(2, 4), a = ri(2, 5), b = ri(2, 5); return I(`ΔABC có MN // BC (M ∈ AB, N ∈ AC), AM = ${a} cm, MB = ${b} cm, AN = ${a * k} cm. Tính NC.`, b * k, `${fx('AM', 'MB')} = ${fx('AN', 'NC')} nên NC = ${b} · ${a * k} : ${a} = ${b * k}.`, { u: 'cm' }); },
    () => { const k = ri(2, 4), a = ri(2, 5), b = ri(2, 5), ok = Math.random() < .5; return Q(`ΔABC có M ∈ AB, N ∈ AC, AM = ${a}, MB = ${b}, AN = ${a * k}, NC = ${b * k + (ok ? 0 : 1)}. MN có song song với BC không?`, ok ? 'Có' : 'Không', ['Có', 'Không', 'Không kết luận được'], ok ? `${F(a, b)} = ${F(a * k, b * k)} nên MN // BC (định lí Thalès đảo).` : `${F(a, b)} khác ${F(a * k, b * k + 1)} nên MN không song song với BC.`); },
    () => Q('ΔABC có MN // BC (M ∈ AB, N ∈ AC). Tỉ lệ thức nào đúng?', `${fx('AM', 'AB')} = ${fx('AN', 'AC')}`, [`${fx('AM', 'AB')} = ${fx('AC', 'AN')}`, `${fx('AM', 'MB')} = ${fx('NC', 'AN')}`, `${fx('AM', 'AN')} = ${fx('AC', 'AB')}`], 'MN // BC định ra trên hai cạnh những đoạn thẳng tương ứng tỉ lệ.'),
    () => { const a = ri(2, 9), b = ri(2, 9); if (a === b) return null; return Q(`AB = ${a} cm, CD = ${b} dm. Tỉ số AB : CD là:`, Fr(a, b * 10), [Fr(a, b), Fr(b, a), Fr(a * 10, b)], `Đổi cùng đơn vị: ${b} dm = ${b * 10} cm.`); },
  ]]);
  E(8, /^Tính chất đường phân giác của tam giác$/, 'tg_8_pg', [[
    () => { const [a, b] = sample([2, 3, 4, 5], 2), k = ri(2, 4), t = ri(1, 3); return I(`ΔABC có AD là phân giác, AB = ${a * k} cm, AC = ${b * k} cm, BC = ${(a + b) * t} cm. Tính DC.`, b * t, `DB : DC = ${a} : ${b}. DC = ${(a + b) * t} : ${a + b} · ${b} = ${b * t}.`, { u: 'cm' }); },
    () => Q('ΔABC có AD là phân giác của góc A (D ∈ BC). Hệ thức nào đúng?', `${fx('DB', 'DC')} = ${fx('AB', 'AC')}`, [`${fx('DB', 'DC')} = ${fx('AC', 'AB')}`, `${fx('DB', 'BC')} = ${fx('AB', 'AC')}`, 'DB = DC'], 'Phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề.'),
    () => { const [a, b] = sample([2, 3, 4, 5, 6], 2), k = ri(2, 4); return QF(`ΔABC có AB = ${a * k} cm, AC = ${b * k} cm, AD là phân giác. Tỉ số DB : DC bằng:`, [a, b], [[b, a], [a, a + b]], `DB : DC = AB : AC = ${F(a, b)}.`); },
    () => { const a = ri(4, 12), b = ri(2, 6); return I(`ΔABC cân tại A có AB = ${a} cm, AD là phân giác góc A, DB = ${b} cm. Tính BC.`, 2 * b, `AB = AC nên DB = DC. BC = 2 · ${b} = ${2 * b}.`, { u: 'cm' }); },
  ]]);
  E(8, /^Phép chia đa thức cho đơn thức$/, 'tg_8_cd', [[
    () => { const [a, b, k] = [nz(-6, 6), nz(-6, 6), ri(2, 5)]; return Q(`Tính: (${tm(k * a, 'x³')}${ad(k * b, 'x²')}) : ${k}x²`, li(a, b), [li(a, -b), li(b, a) === li(a, b) ? li(a, b + 1) : li(b, a), li(k * a, b)], 'Chia từng hạng tử của đa thức cho đơn thức.'); },
    () => { const [a, b, k] = [ri(2, 6), ri(2, 6), ri(2, 5)]; return Q(`Tính: (${k * a}x²y + ${k * b}xy²) : ${k}xy`, `${a}x + ${b}y`, [`${a}y + ${b}x` === `${a}x + ${b}y` ? `${a}x − ${b}y` : `${a}y + ${b}x`, `${a}x² + ${b}y²`, `${k * a}x + ${k * b}y`], `${k * a}x²y : ${k}xy = ${a}x; ${k * b}xy² : ${k}xy = ${b}y.`); },
    () => { const a = ri(2, 9), b = ri(2, 9); return Q(`Hình chữ nhật có diện tích ${a * b}x² + ${b}x và chiều rộng ${b}x (x > 0). Chiều dài là:`, `${a}x + 1`, [`${a}x`, `${a}x + ${b}`, `${a}x²`], `(${a * b}x² + ${b}x) : ${b}x = ${a}x + 1.`); },
    () => { const n = ri(2, 5); return Q(`Đơn thức nào chia hết cho 3x${sup(n)}y?`, `6x${sup(n + 1)}y²`, [`6x${n > 2 ? sup(n - 1) : ''}y²`, `6x${sup(n + 1)}`, '9y³'], 'Mỗi biến của đơn thức chia phải có trong đơn thức bị chia với số mũ không nhỏ hơn.'); },
  ]]);
  E(8, /^Định lí Pythagore và ứng dụng$/, 'tg_8_pg2', [[
    () => { const [a, b, c] = pick(PY); return I(`Hình chữ nhật có hai cạnh ${a} cm và ${b} cm. Đường chéo dài:`, c, `√(${a * a} + ${b * b}) = √${c * c} = ${c}.`, { u: 'cm' }); },
    () => { const [a, b, c] = pick(PY); return Q('Bộ ba số đo nào là ba cạnh của tam giác vuông?', `${a}; ${b}; ${c}`, [`${a}; ${b}; ${c + 1}`, `${a + 1}; ${b}; ${c}`, `${a}; ${b + 1}; ${c}`], `${a * a} + ${b * b} = ${c * c}.`); },
    () => { const [a, b, c] = pick(PY); return I(`Hình thoi có hai đường chéo ${2 * a} cm và ${2 * b} cm. Cạnh hình thoi dài:`, c, `Nửa hai đường chéo là ${a} và ${b}. √(${a * a} + ${b * b}) = ${c}.`, { u: 'cm' }); },
    () => { const [a, b, c] = pick(PY); return I(`Tam giác cân có cạnh bên ${c} cm, cạnh đáy ${2 * a} cm. Đường cao ứng với cạnh đáy dài:`, b, `Nửa cạnh đáy là ${a}. √(${c * c} − ${a * a}) = √${b * b} = ${b}.`, { u: 'cm' }); },
    () => { const [a, b, c] = pick(PY); return I(`Tam giác vuông có cạnh huyền ${c} cm, một cạnh góc vuông ${a} cm. Diện tích tam giác là:`, a * b / 2, `Cạnh góc vuông còn lại là ${b}. ${a} · ${b} : 2 = ${a * b / 2}.`, { u: 'cm²' }); },
  ]]);
  E(8, /^Đường trung bình của tam giác$/, 'tg_8_dtb', [[
    () => { const a = ri(3, 12); return I(`ΔABC có M, N là trung điểm của AB, AC; MN = ${a} cm. Tính BC.`, 2 * a, `BC = 2 · MN = 2 · ${a} = ${2 * a}.`, { u: 'cm' }); },
    () => { const [a, b, c] = [ri(4, 9) * 2, ri(4, 9) * 2, ri(4, 7) * 2]; return I(`ΔABC có chu vi ${a + b + c} cm. M, N, P là trung điểm ba cạnh. Chu vi ΔMNP là:`, (a + b + c) / 2, `Mỗi cạnh của ΔMNP bằng nửa một cạnh của ΔABC: ${a + b + c} : 2 = ${(a + b + c) / 2}.`, { u: 'cm' }); },
  ], B(`Đường trung bình của tam giác là đoạn thẳng nối:|trung điểm hai cạnh của tam giác|đỉnh với trung điểm cạnh đối diện|hai đỉnh của tam giác|đỉnh với chân đường cao # Nối đỉnh với trung điểm cạnh đối diện là đường trung tuyến.
    Một tam giác có bao nhiêu đường trung bình?|3|1|2|6 # Ứng với 3 cặp cạnh.
    Đường trung bình của tam giác thì:|song song với cạnh thứ ba và bằng nửa cạnh ấy|vuông góc với cạnh thứ ba|bằng cạnh thứ ba|gấp đôi cạnh thứ ba # Đây là tính chất cần nhớ.`)]);
  E(8, /^Phép nhân đa thức$/, 'tg_8_nd', [[
    () => { const [a, b, k] = [nz(-6, 6), nz(-6, 6), ri(2, 5)]; return Q(`Tính: ${k}x(${li(a, b)})`, qd(k * a, k * b, 0), [qd(k * a, b, 0), qd(k * a, -k * b, 0), li(k * a, k * b)], `Nhân ${k}x với từng hạng tử.`); },
    () => { const a = ri(2, 7), b = ri(2, 7); if (a === b) return null; return Q(`Hình chữ nhật có chiều dài x + ${Math.max(a, b)}, chiều rộng x + ${Math.min(a, b)}. Diện tích là:`, qd(1, a + b, a * b), [qd(1, 0, a * b), qd(1, a * b, a + b), qd(2, a + b, a * b)], `(x + ${a})(x + ${b}) = ${qd(1, a + b, a * b)}.`); },
    () => { const a = nz(-6, 6), b = nz(-6, 6); return I(`Hệ số của x trong khai triển (${li(1, a)})(${li(1, b)}) là:`, a + b, `${m(a)} ${sg(b)} = ${m(a + b)}.`, { min: -99 }); },
    () => { const a = ri(2, 6), b = ri(2, 6); return Q(`Tính: ${a}xy · ${b}x²y`, `${a * b}x³y²`, [`${a + b}x³y²`, `${a * b}x²y`, `${a * b}x²y²`], 'Nhân hệ số với hệ số, cộng số mũ của cùng một biến.'); },
  ]]);
  E(8, /^Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng$/, 'tg_8_ln', [[
    () => { const n = pick([200, 300, 500, 1000]), p = pick([2, 3, 4, 5]); return I(`Kiểm tra 100 sản phẩm thấy ${p} sản phẩm lỗi. Trong ${n} sản phẩm cùng loại, dự đoán có khoảng bao nhiêu sản phẩm lỗi?`, n * p / 100, `Xác suất lỗi khoảng ${F(p, 100)}. ${n} · ${p} : 100 = ${n * p / 100}.`, { u: 'sản phẩm' }); },
    () => { const n = pick([100, 200, 400]), k = Math.round(n / 2) + pick([-1, 1]) * ri(1, 5); return Q(`Tung đồng xu ${n} lần được ${k} lần mặt ngửa. Kết luận hợp lí là:`, `xác suất ra mặt ngửa khoảng 0,5`, ['lần sau chắc chắn ra mặt ngửa', 'xác suất ra mặt ngửa bằng 1', 'đồng xu không có mặt sấp'], `${k} : ${n} gần bằng 0,5.`); },
    () => { const k = ri(5, 20), n = pick([50, 80, 100]), p = +(k / n).toFixed(4); return QN(`Trong ${n} ngày có ${k} ngày mưa. Ước lượng xác suất một ngày có mưa:`, p, [+(1 - p).toFixed(4), +(p * 10).toFixed(4), +(p / 2).toFixed(4)], `${k} : ${n} = ${f(p)}.`); },
  ]]);
  E(8, /^Giải bài toán bằng cách lập phương trình$/, 'tg_8_lp', [[
    () => { const x = ri(8, 40), d = ri(2, 15); return I(`Tổng hai số là ${2 * x + d}, số lớn hơn số bé ${d}. Số bé là:`, x, `Gọi số bé là x. Ta có x + x + ${d} = ${2 * x + d}, nên 2x = ${2 * x} và x = ${x}.`); },
    () => { const k = pick([3, 4]), D = pick(k === 3 ? [24, 26, 28, 30, 32] : [24, 27, 30, 33]), t = ri(2, 4), x = D / (k - 1) - t; return I(`Năm nay mẹ ${x + D} tuổi, con ${x} tuổi. Sau bao nhiêu năm nữa tuổi mẹ gấp ${k} lần tuổi con?`, t, `Gọi số năm là x: ${x + D} + x = ${k}(${x} + x). Giải được x = ${t}.`, { u: 'năm' }); },
    () => { const [v1, v2, t1] = pick([[40, 60, 3], [30, 40, 4], [40, 50, 5], [45, 60, 4]]), s = v1 * t1, t2 = s / v2; return I(`Một người đi từ A đến B với vận tốc ${v1} km/h, về với vận tốc ${v2} km/h, cả đi và về hết ${f(t1 + t2)} giờ. Quãng đường AB dài:`, s, `Gọi quãng đường là x: ${fx('x', v1)} + ${fx('x', v2)} = ${f(t1 + t2)}. Giải được x = ${s}.`, { u: 'km' }); },
    () => { const a = ri(3, 12), b = ri(3, 12); return I(`Có ${a + b} tờ tiền gồm loại 10 nghìn và 20 nghìn đồng, tổng cộng ${a * 10 + b * 20} nghìn đồng. Số tờ 20 nghìn đồng là:`, b, `Gọi số tờ 20 nghìn là x: 20x + 10(${a + b} − x) = ${a * 10 + b * 20}. Giải được x = ${b}.`, { u: 'tờ' }); },
  ]]);

  /* ================= LỚP 9 ================= */
  E(9, /^Gene trội trong các thế hệ lai$/, 'tg_9_gen', [B(`Cây hoa đỏ có kiểu gene AA lai với cây hoa trắng aa (A trội). Thế hệ F1 có kiểu gene:|Aa|AA|aa|cả AA và aa # Mỗi cây con nhận A từ bố (mẹ) và a từ cây kia.
    A là gene trội (hoa đỏ), a là gene lặn (hoa trắng). Cây Aa có hoa màu:|đỏ|trắng|hồng|không có hoa # Có gene trội A thì biểu hiện tính trạng trội.
    Lai Aa với Aa, các kiểu gene có thể có ở cây con là:|AA, Aa, aa|chỉ Aa|chỉ AA|chỉ aa # Có 4 tổ hợp: AA, Aa, aA, aa.
    Lai Aa với Aa, xác suất cây con có kiểu gene aa là:|1/4|1/2|3/4|1 # Trong 4 tổ hợp đồng khả năng chỉ có 1 tổ hợp aa.
    Lai Aa với Aa, xác suất cây con có tính trạng trội là:|3/4|1/4|1/2|1 # AA, Aa, aA đều mang gene trội A.
    Lai Aa với aa, xác suất cây con có kiểu gene Aa là:|1/2|1/4|3/4|1 # Các tổ hợp: Aa, Aa, aa, aa.
    Lai AA với Aa, xác suất cây con có tính trạng trội là:|1|3/4|1/2|0 # Cây con nào cũng nhận A từ cây AA.`), [
    () => { const n = ri(5, 40) * 4; return I(`Lai Aa với Aa thu được ${n} cây con. Dự đoán có khoảng bao nhiêu cây mang tính trạng lặn (aa)?`, n / 4, `${n} · ${F(1, 4)} = ${n / 4}.`, { u: 'cây' }); },
    () => { const n = ri(5, 40) * 4; return I(`Đậu hạt vàng (trội) kiểu gene Aa lai với nhau được ${n} cây con. Dự đoán số cây hạt vàng khoảng:`, n * 3 / 4, `${n} · ${F(3, 4)} = ${n * 3 / 4}.`, { u: 'cây' }); },
  ]]);
  const sq = () => pick([2, 3, 5, 6, 7]);
  E(9, /^Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai$/, 'tg_9_rg', [[
    () => { const k = ri(2, 7), n = sq(); return Q(`Đưa thừa số vào trong dấu căn: ${k}√${n} = ?`, '√' + k * k * n, ['√' + k * n, '√' + (k * k + n), '√' + k * n * n], `${k}√${n} = √(${k * k} · ${n}).`); },
    () => { const n = sq(), a = ri(2, 6), b = ri(2, 6), c = ri(1, a + b - 1); return Q(`Rút gọn: ${a}√${n} + ${b}√${n} − ${c === 1 ? '' : c}√${n}`, rs(a + b - c, n), [rs(a + b + c, n), '√' + (a + b - c) * n, rs(a + b - c + 1, n)], `(${a} + ${b} − ${c})√${n}.`); },
    () => { const n = pick([2, 3, 5, 7]), k = ri(1, 5); return Q(`Trục căn thức ở mẫu: ${fx(k * n, '√' + n)}`, rs(k, n), [rs(k * n, n), fx('√' + n, k), rs(k + n, n)], `Nhân cả tử và mẫu với √${n}.`); },
    () => { const [a, b] = pick([[2, 1], [3, 2], [5, 3], [5, 2], [7, 5], [6, 5], [3, 1]]), x = b === 1 ? '1' : '√' + b; return Q(`Trục căn thức ở mẫu: ${fx(a - b, `√${a} + ${x}`)}`, `√${a} − ${x}`, [`√${a} + ${x}`, `${a} − ${b}`, `√${a - b}`], `Nhân cả tử và mẫu với √${a} − ${x}.`); },
    () => { const n = sq(), a = ri(2, 5), b = a + ri(1, 3); return Q(`Rút gọn: √${b * b * n} − √${a * a * n}`, rs(b - a, n), [`√${(b * b - a * a) * n}`, rs(b + a, n), rs(b - a + 1, n)], `${b}√${n} − ${a}√${n}.`); },
    () => { const [a, b] = pick([[2, 7], [3, 5], [3, 4], [5, 7], [2, 3], [4, 5]]), x = a * a * 3, y = b * b * 2; return Q(`So sánh ${a}√3 và ${b}√2:`, x > y ? `${a}√3 lớn hơn` : `${b}√2 lớn hơn`, [`${a}√3 lớn hơn`, `${b}√2 lớn hơn`, 'Hai số bằng nhau'], `${a}√3 = √${x}; ${b}√2 = √${y}.`); },
  ]]);
  E(9, /^Khai căn bậc hai với phép nhân và phép chia$/, 'tg_9_kn', [[
    () => { const a = ri(2, 9), b = ri(2, 9); return I(`Tính: √(${a * a} · ${b * b})`, a * b, `${a} · ${b} = ${a * b}.`); },
    () => { const [a, b] = pick([[2, 8], [3, 12], [2, 18], [5, 20], [3, 27], [2, 32], [2, 50]]); return I(`Tính: √${a} · √${b}`, Math.sqrt(a * b), `√(${a} · ${b}) = √${a * b} = ${Math.sqrt(a * b)}.`); },
    () => { const a = ri(1, 9), b = ri(a + 1, 12); if (gcd(a, b) > 1) return null; return Q(`Tính: √${F(a * a, b * b)}`, F(a, b), [F(b, a), F(a * a, b), F(a, b * b)], `√${a * a} = ${a}; √${b * b} = ${b}.`); },
    () => { const a = ri(2, 9); return Q(`Rút gọn √(${a * a}x²) với x < 0:`, `−${a}x`, [`${a}x`, `${a * a}x`, `−${a * a}x`], `√(${a * a}x²) = ${a}|x|, mà x < 0 nên |x| = −x.`); },
    () => { const n = pick([2, 3, 5, 7]), a = ri(2, 6), b = ri(1, 4); return I(`Tính: (√${a * a * n} + √${b * b * n}) : √${n}`, a + b, `√${a * a} + √${b * b} = ${a} + ${b} = ${a + b}.`); },
  ], B(`Khẳng định nào đúng với a ≥ 0, b ≥ 0?|√(ab) = √a · √b|√(a + b) = √a + √b|√(a − b) = √a − √b|√(ab) = a√b # Không có quy tắc khai căn một tổng, một hiệu.`)]);
  E(9, /^Bảng tần số và biểu đồ tần số$/, 'tg_9_bt', [[
    ...(() => { const D = [5, 6, 7, 8, 9, 10], mk = () => sample([2, 3, 4, 5, 6, 7, 8, 9], 6), tb = v => tableHTML(['Điểm', ...D], [['Tần số', ...v]]); return [
      () => { const v = mk(), s = v.reduce((a, b) => a + b); return QN('Lớp có bao nhiêu học sinh làm bài kiểm tra?', s, [s - v[0], 45], `Tổng các tần số: ${v.join(' + ')} = ${s}.`, ' học sinh', tb(v)); },
      () => { const v = mk(), i = v.indexOf(Math.max(...v)); return Q('Điểm nào có tần số lớn nhất?', D[i], D, `Tần số lớn nhất là ${v[i]}.`, tb(v)); },
      () => { const v = mk(), s = v[3] + v[4] + v[5]; return QN('Có bao nhiêu học sinh đạt từ 8 điểm trở lên?', s, [v[4] + v[5], s + v[2]], `${v[3]} + ${v[4]} + ${v[5]} = ${s}.`, ' học sinh', tb(v)); },
      () => { const v = mk(), i = ri(0, 5); return QN(`Tần số của điểm ${D[i]} là:`, v[i], [D[i], v[(i + 1) % 6]], `Đọc ở cột điểm ${D[i]}.`, '', tb(v)); },
      () => { const v = mk(), i = v.indexOf(Math.min(...v)); return Q('Biểu đồ biểu diễn tần số các điểm. Điểm nào ít bạn đạt nhất?', D[i], D, `Cột thấp nhất ứng với ${v[i]} bạn.`, barChart(D.slice(0, 6), v)); },
    ]; })(),
  ]]);
  E(9, /^Bảng tần số, tần số tương đối ghép nhóm và biểu đồ$/, 'tg_9_gh', [[
    ...(() => { const N = [[150, 155], [155, 160], [160, 165], [165, 170]], nh = x => `[${x[0]}; ${x[1]})`, mk = () => { const v = pick([[4, 8, 6, 2], [5, 6, 7, 2], [3, 7, 8, 2], [6, 9, 3, 2]]); return shuf(v); }, tb = v => tableHTML(['Chiều cao (cm)', ...N.map(nh)], [['Số bạn', ...v]]); return [
      () => { const v = mk(), i = ri(0, 3); return QN(`Tần số tương đối của nhóm ${nh(N[i])} là:`, v[i] * 5, [v[i], v[i] * 10], `Cả ${v.reduce((a, b) => a + b)} bạn. ${v[i]} : 20 = ${f(v[i] * 5)}%.`, '%', tb(v)); },
      () => { const v = mk(), i = v.indexOf(Math.max(...v)); return Q('Nhóm nào có nhiều bạn nhất?', nh(N[i]), N.map(nh), `Tần số lớn nhất là ${v[i]}.`, tb(v)); },
      () => { const v = mk(); return QN('Có bao nhiêu bạn cao từ 160 cm trở lên?', v[2] + v[3], [v[3], v[1] + v[2]], `${v[2]} + ${v[3]} = ${v[2] + v[3]}.`, ' bạn', tb(v)); },
      () => { const n = pick([40, 50, 80, 200]), p = pick([10, 15, 20, 25, 35]); if (n * p % 100) return null; return I(`Có ${n} học sinh được đo chiều cao, nhóm [155; 160) có tần số tương đối ${p}%. Nhóm đó có bao nhiêu học sinh?`, n * p / 100, `${n} · ${p} : 100 = ${n * p / 100}.`, { u: 'học sinh' }); },
      () => { const i = ri(1, 3); return Q(`Bạn cao đúng ${N[i][0]} cm thuộc nhóm nào?`, nh(N[i]), N.map(nh), 'Nhóm [a; b) lấy cả giá trị a, không lấy giá trị b.'); },
    ]; })(),
  ], B(`Tổng các tần số tương đối của tất cả các nhóm bằng:|100%|50%|số nhóm|10% # Cộng tất cả các phần được toàn bộ.`)]);
  E(9, /^Giải bài toán bằng cách lập hệ phương trình$/, 'tg_9_lh', [[
    () => { const x = ri(10, 40), y = ri(2, x - 2); return I(`Hai số có tổng ${x + y} và hiệu ${x - y}. Số lớn là:`, x, `x + y = ${x + y}; x − y = ${x - y}. Cộng hai phương trình được 2x = ${2 * x}, x = ${x}.`); },
    () => { const a = ri(5, 25), b = ri(5, 25); return I(`Vừa gà vừa chó có ${a + b} con, ${2 * a + 4 * b} chân. Có bao nhiêu con chó?`, b, `Gọi x là số gà, y là số chó: x + y = ${a + b} và 2x + 4y = ${2 * a + 4 * b}. Giải được y = ${b}.`, { u: 'con' }); },
    () => { const p = ri(3, 9), q = ri(10, 20); return Q(`Mua 3 bút và 2 vở hết ${3 * p + 2 * q} nghìn đồng; mua 2 bút và 5 vở hết ${2 * p + 5 * q} nghìn đồng. Gọi giá bút, vở là x, y (nghìn đồng). Hệ phương trình đúng là:`, `3x + 2y = ${3 * p + 2 * q} và 2x + 5y = ${2 * p + 5 * q}`, [`2x + 3y = ${3 * p + 2 * q} và 5x + 2y = ${2 * p + 5 * q}`, `3x + 2y = ${2 * p + 5 * q} và 2x + 5y = ${3 * p + 2 * q}`, `x + y = ${3 * p + 2 * q} và x − y = ${2 * p + 5 * q}`], 'Mỗi lần mua cho một phương trình.'); },
    () => { const v = ri(12, 25), w = ri(2, 5), t = ri(2, 4); return I(`Ca nô xuôi dòng ${(v + w) * t} km hết ${t} giờ, ngược dòng ${(v - w) * t} km cũng hết ${t} giờ. Vận tốc dòng nước là:`, w, `x + y = ${v + w}; x − y = ${v - w}. y = (${v + w} − ${v - w}) : 2 = ${w}.`, { u: 'km/h' }); },
    () => { const a = ri(2, 9), b = ri(1, a - 1); return I(`Số có hai chữ số, tổng hai chữ số là ${a + b}, chữ số hàng chục hơn chữ số hàng đơn vị ${a - b}. Số đó là:`, a * 10 + b, `x + y = ${a + b}; x − y = ${a - b}. x = ${a}, y = ${b}.`); },
  ]]);
  E(9, /^Giải bài toán bằng cách lập phương trình$/, 'tg_9_lp', [[
    () => { const x = ri(3, 15); return I(`Tích hai số tự nhiên liên tiếp là ${x * (x + 1)}. Số bé là:`, x, `x(x + 1) = ${x * (x + 1)}, tức x² + x − ${x * (x + 1)} = 0. Nghiệm dương x = ${x}.`); },
    () => { const [a, b, c] = pick(PY), k = 1; return I(`Tam giác vuông có cạnh huyền ${c} cm, hai cạnh góc vuông hơn kém nhau ${b - a} cm. Cạnh góc vuông nhỏ dài:`, a, `x² + (x + ${b - a})² = ${c * c}. Nghiệm dương x = ${a}.`, { u: 'cm' }); },
    () => { const v = pick([40, 50, 60]), s = v * (v + 10) / 10 * 1, t = s / v - s / (v + 10); return I(`Quãng đường AB dài ${f(s)} km. Ô tô đi nhanh hơn xe máy 10 km/h nên đến sớm hơn ${f(t)} giờ. Vận tốc xe máy là:`, v, `${fx(f(s), 'x')} − ${fx(f(s), 'x + 10')} = ${f(t)}. Nghiệm dương x = ${v}.`, { u: 'km/h' }); },
    () => { const x = ri(4, 12), n = ri(2, 6); return Q(`Khu vườn hình chữ nhật có chiều dài hơn chiều rộng ${n} m, diện tích ${x * (x + n)} m². Gọi chiều rộng là x (m). Phương trình là:`, `x² + ${n}x − ${x * (x + n)} = 0`, [`x² − ${n}x − ${x * (x + n)} = 0`, `x² + ${n}x + ${x * (x + n)} = 0`, `2x + ${n} = ${x * (x + n)}`], `x(x + ${n}) = ${x * (x + n)}.`); },
    () => { const p = pick([100, 200, 400]), r = pick([5, 10, 20]), v = +(p * (1 + r / 100) ** 2).toFixed(2); return I(`Dân số xã A sau 2 năm tăng từ ${p} nghìn người lên ${f(v)} nghìn người. Mỗi năm tăng cùng một tỉ lệ. Tỉ lệ tăng mỗi năm là:`, r, `${p}(1 + x)² = ${f(v)} nên 1 + x = ${f(1 + r / 100)}.`, { u: '%' }); },
  ]]);
  E(9, /^Căn bậc ba và căn thức bậc ba$/, 'tg_9_c3', [[
    () => { const a = ri(2, 10); return I(`Hình lập phương có thể tích ${f(a ** 3)} cm³. Cạnh dài:`, a, `∛${f(a ** 3)} = ${a}.`, { u: 'cm' }); },
    () => { const a = ri(2, 6), b = nz(-5, 5); return I(`Tính: ∛${a ** 3} + ∛${b < 0 ? `(−${-(b ** 3)})` : b ** 3}`, a + b, `${a} ${sg(b)} = ${m(a + b)}.`, { min: -99 }); },
    () => { const a = nz(-6, 6); return I(`Tìm x, biết x³ = ${m(a ** 3)}.`, a, `x = ∛(${m(a ** 3)}) = ${m(a)}.`, { min: -99 }); },
    () => { const x = ri(2, 5), a = x ** 3 - nz(-9, 9); return I(`Tính giá trị của ∛(x ${sg(x ** 3 - a)}) tại x = ${a}.`, x, `∛${x ** 3} = ${x}.`, { min: 0 }); },
  ], B(`Mỗi số thực có bao nhiêu căn bậc ba?|1|2|3|0 # Khác với căn bậc hai: số dương có hai căn bậc hai.
    Khẳng định nào đúng?|∛(−8) = −2|∛(−8) không tồn tại|∛(−8) = 2|√(−4) = −2 # Căn bậc ba của số âm là số âm.`)]);
  const PI = 3.14, r2 = x => +x.toFixed(2);
  E(9, /^Độ dài của cung tròn\. Diện tích hình quạt tròn và hình vành khuyên$/, 'tg_9_cq', [[
    () => { const r = ri(2, 12), n = pick([30, 45, 60, 90, 120]), [a, b] = reduce(n * r, 180); return Q(`Độ dài cung ${n}° của đường tròn bán kính ${r} cm là:`, (b === 1 ? `${a === 1 ? '' : a}π` : fx(`${a === 1 ? '' : a}π`, b)) + ' cm', [(([x, y]) => (y === 1 ? `${x === 1 ? '' : x}π` : fx(`${x === 1 ? '' : x}π`, y)))(reduce(n * r, 360)) + ' cm', `${2 * r}π cm`, `${n * r}π cm`], `l = ${fx('n', 180)}πR = ${fx(n, 180)} · π · ${r}.`); },
    () => { const r = ri(2, 6), R = r + ri(1, 5); return Q(`Hình vành khuyên có hai bán kính ${R} cm và ${r} cm. Diện tích là:`, `${R * R - r * r}π cm²`, [`${(R - r) ** 2 === R * R - r * r ? 99 : (R - r) ** 2}π cm²`, `${R * R + r * r}π cm²`, `${2 * (R - r)}π cm²`], `S = π(R² − r²) = π(${R * R} − ${r * r}).`); },
    () => { const r = pick([4, 6, 8, 10]), n = pick([90, 180]), s = r * r * n / 360; return Q(`Hình quạt tròn bán kính ${r} cm, góc ${n}° có diện tích:`, `${f(s)}π cm²`, [s * 2, r * r, r * n / 180, s + r, s + 2 * r].filter(x => x !== s).map(x => `${f(x)}π cm²`), `S = ${fx(n, 360)} · π · ${r * r}.`); },
    () => { const r = ri(3, 12), l = ri(2, 9) * 2; return QN(`Hình quạt tròn bán kính ${r} cm, độ dài cung ${l} cm. Diện tích hình quạt là:`, l * r / 2, [l * r, l + r], `S = ${fx('l · R', 2)} = ${l} · ${r} : 2 = ${l * r / 2}.`, ' cm²'); },
    () => { const p = pick([10, 20, 25, 30, 50]); return QN(`Trong biểu đồ hình quạt tròn, phần chiếm ${p}% ứng với góc ở tâm bao nhiêu độ?`, p * 3.6, [p, p * 1.8], `360° · ${p} : 100 = ${f(p * 3.6)}°.`, '°'); },
  ]]);
  E(9, /^Căn bậc hai và căn thức bậc hai$/, 'tg_9_c2', [[
    () => { const a = ri(2, 15); return Q(`Các căn bậc hai của ${a * a} là:`, `${a} và −${a}`, [`chỉ ${a}`, `chỉ −${a}`, `${a * a} và −${a * a}`], 'Số dương có hai căn bậc hai đối nhau.'); },
    () => { const a = nz(-9, 9); return Q(`Điều kiện xác định của √(${li(1, a)}) là:`, `x ≥ ${m(-a)}`, [`x ≤ ${m(-a)}`, `x ≥ ${m(a)}`, `x > ${m(-a)}`], `Biểu thức dưới căn không âm: ${li(1, a)} ≥ 0.`); },
    () => { const a = ri(2, 9); return Q(`Rút gọn: √((√${sq()} − ${a + 3})²)`.replace(/√(\d) − (\d+)/, (x, p, q) => `√3 − ${q}`), `${a + 3} − √3`, [`√3 − ${a + 3}`, `${a + 3} + √3`, `(√3 − ${a + 3})²`], `√3 < ${a + 3} nên |√3 − ${a + 3}| = ${a + 3} − √3.`); },
    () => { const x = ri(2, 9); return I(`Tìm x, biết √x = ${x}.`, x * x, `x = ${x}² = ${x * x}.`); },
  ]]);
  E(9, /^Đa giác đều$/, 'tg_9_dd', [[
    () => { const n = pick([3, 4, 5, 6, 8, 9, 10, 12]); return I(`Mỗi góc của đa giác đều ${n} cạnh có số đo:`, (n - 2) * 180 / n, `(${n} − 2) · 180 : ${n} = ${(n - 2) * 180 / n}.`, { u: '°' }); },
    () => { const n = pick([3, 4, 5, 6, 8, 9, 10, 12]); return I(`Phép quay thuận chiều tâm O biến đa giác đều ${n} cạnh tâm O thành chính nó có góc quay nhỏ nhất (lớn hơn 0°) là:`, 360 / n, `360 : ${n} = ${360 / n}.`, { u: '°' }); },
    () => { const r = ri(2, 12); return I(`Lục giác đều nội tiếp đường tròn bán kính ${r} cm. Cạnh lục giác đều dài:`, r, 'Cạnh của lục giác đều bằng bán kính đường tròn ngoại tiếp.', { u: 'cm' }); },
    () => { const n = pick([4, 5, 6, 8]), a = ri(3, 12); return I(`Đa giác đều ${n} cạnh có chu vi ${n * a} cm. Mỗi cạnh dài:`, a, `${n * a} : ${n} = ${a}.`, { u: 'cm' }); },
  ]]);
  E(9, /^Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng$/, 'tg_9_hc', [[
    () => { const c = ri(3, 12) * 2; return I(`Tam giác vuông có cạnh huyền ${c} cm, một góc nhọn 30°. Cạnh đối diện góc 30° dài:`, c / 2, `${c} · sin 30° = ${c} · 0,5 = ${c / 2}.`, { u: 'cm' }); },
    () => { const a = ri(3, 30); return I(`Bóng của cột cờ trên mặt đất dài ${a} m khi tia nắng tạo với mặt đất góc 45°. Cột cờ cao:`, a, `${a} · tan 45° = ${a} · 1 = ${a}.`, { u: 'm' }); },
    () => { const [x, y] = pick([['BC · sin B', 'AC'], ['BC · cos B', 'AB'], ['AB · tan B', 'AC'], ['AC · tan C', 'AB']]); return Q(`ΔABC vuông tại A. Cạnh ${y} bằng:`, x, y === 'AC' ? ['BC · cos B', 'AB · cot B', 'BC · tan B'] : ['BC · sin B', 'AC · cot C', 'BC · tan B'], 'Cạnh góc vuông = huyền · sin góc đối = huyền · cos góc kề.'); },
    () => { const c = ri(2, 9) * 2; return Q(`Thang dài ${c} m tạo với mặt đất góc 60°. Thang chạm tường ở độ cao:`, rs(c / 2, 3) + ' m', [`${c / 2} m`, rs(c, 3) + ' m', rs(c / 2, 2) + ' m'], `${c} · sin 60° = ${c} · ${fx('√3', 2)} = ${rs(c / 2, 3)}.`); },
  ]]);
})();

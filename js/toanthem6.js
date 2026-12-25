/* PandaSchool – Toán lớp 1, 2, 4 (26/12): thêm kiểu câu cho các bài chỉ có dưới 8 kiểu. Tự soạn. Dùng TC.E (toanthem2.js), tên dạng tf_*. */
'use strict';
(() => {
  const { B, E, up } = TC, { f, W, check, cmp } = TT, F = fr, nm = () => pick(NAMES), two = () => sample(NAMES, 2);
  const I = (q, a, ex, o = {}) => NUM(q, a, ex, o.art || '', o), Fr = (n, d) => { const [a, b] = reduce(n, d); return F(a, b); };
  const row = (n, e) => `<div style="font-size:28px;line-height:1.35">${n ? e.repeat(n) : '⬜'}</div>`, EM = ['🍎', '🐥', '🌼', '⭐', '🐟', '🎈', '🍓'];
  const near = (c, L) => shuf([...new Set(L)].filter(x => x !== c)).slice(0, 3), sL = L => L.join('; ');
  /** Q với phân số: bỏ đáp án sai có giá trị bằng đáp án đúng */
  const QF = (q, [n, d], bad, ex, u = '') => Q(q, Fr(n, d) + u, [...bad, [n + 1, d], [n, d + 1], [n + 2, d + 1], [n + d, d]].filter(([a, b]) => a > 0 && b > 0 && a * d !== b * n).map(([a, b]) => Fr(a, b) + u), ex + (gcd(n, d) > 1 && !/Đáp số/.test(ex) ? ` Rút gọn: ${F(n, d)} = ${Fr(n, d)}.` : ''));

  /* ================= LỚP 1 ================= */
  const CO = [['đỏ', '#ef5350'], ['xanh', '#42a5f5'], ['vàng', '#ffca28']];
  const bars = L => `<div style="text-align:left;display:inline-block">${L.map((n, i) => `<div style="height:16px;width:${n * 24}px;background:${CO[i][1]};border-radius:4px;margin:7px 0"></div>`).join('')}</div>`;
  const b3 = () => sample([3, 4, 5, 6, 7, 8, 9], 3);
  E(1, /^Dài hơn, ngắn hơn$/, 'tf_1_dai', [[
    () => { const L = b3(), m = L.indexOf(Math.max(...L)); return Q('Băng giấy nào dài nhất?', 'màu ' + CO[m][0], CO.map(c => 'màu ' + c[0]), 'Băng dài nhất vươn ra xa nhất.', bars(L)); },
    () => { const L = b3(), m = L.indexOf(Math.min(...L)); return Q('Băng giấy nào ngắn nhất?', 'màu ' + CO[m][0], CO.map(c => 'màu ' + c[0]), 'Ba băng đặt thẳng một đầu, băng nào kết thúc sớm nhất là ngắn nhất.', bars(L)); },
    () => { const L = b3(), [i, j] = sample([0, 1, 2], 2); return Q(`Băng ${CO[i][0]} … băng ${CO[j][0]}. Chọn từ đúng.`, L[i] > L[j] ? 'dài hơn' : 'ngắn hơn', ['dài hơn', 'ngắn hơn', 'dài bằng'], 'Nhìn đầu bên phải của hai băng để so sánh.', bars(L)); },
    () => { const [a, b] = sample([3, 4, 5, 6, 7, 8, 9], 2), o = sample(['Bút chì', 'Cục tẩy', 'Cái thước', 'Bút màu'], 2); return Q(`${o[0]} dài ${a} ô vuông, ${o[1].toLowerCase()} dài ${b} ô vuông. Vật nào dài hơn?`, a > b ? o[0] : o[1], [...o, 'Dài bằng nhau'], `${Math.max(a, b)} ô nhiều hơn ${Math.min(a, b)} ô.`); },
    () => { const [a, b, c] = sample(['bút', 'thước', 'que tính', 'sợi dây'], 3); return Q(`Cái ${a} dài hơn cái ${b}. Cái ${b} dài hơn cái ${c}. Cái nào ngắn nhất?`.replace(/[Cc]ái (que tính|sợi dây)/g, (x, y) => x[0] === 'C' ? up(y) : y), up(c), [up(a), up(b)], `${up(c)} ngắn hơn ${b}, ${b} lại ngắn hơn ${a}.`); },
    () => { const L = b3(), o = [0, 1, 2].sort((x, y) => L[x] - L[y]), n = k => k.map(x => CO[x][0]).join(', '); return Q('Thứ tự các băng giấy từ ngắn đến dài là:', n(o), [n([o[2], o[1], o[0]]), n([o[1], o[0], o[2]]), n([o[0], o[2], o[1]])], `Băng ${CO[o[0]][0]} ngắn nhất, băng ${CO[o[2]][0]} dài nhất.`, bars(L)); },
    () => { const L = b3(), i = ri(0, 2), n = L.filter(x => x < L[i]).length; return Q(`Có mấy băng giấy ngắn hơn băng ${CO[i][0]}?`, n, [0, 1, 2, 3], `Có ${n} băng ngắn hơn.`, bars(L)); },
  ], B(`Muốn so sánh hai cái bút xem bút nào dài hơn, em làm thế nào?|đặt hai bút sát nhau, một đầu bằng nhau|cân hai cái bút|đếm số bút|tô màu hai bút # Đặt một đầu bằng nhau rồi nhìn đầu còn lại.
    Con vật nào có cổ dài hơn?|hươu cao cổ|con lợn|con mèo|con vịt # Hươu cao cổ có cổ rất dài.`)]);

  const numK = (lo, hi) => { const N = () => ri(lo, hi), all = Array.from({ length: hi + 1 }, (_, i) => i); return [
    () => { const n = Math.max(1, N()), e = pick(EM); return Q(`Nhóm nào có đúng ${n} hình?`, e.repeat(n), near(n, [n - 1, n + 1, n + 2, n - 2]).filter(x => x > 0).map(x => e.repeat(x)), `Đếm từng hình: có ${n} hình.`); },
    () => { const a = ri(0, hi - 3); return I(`Đếm tiếp: ${a}, ${a + 1}, ${a + 2}, … Số tiếp theo là số nào?`, a + 3, `Đếm thêm 1: sau ${a + 2} là ${a + 3}.`, { min: 0 }); },
    () => { const a = ri(Math.max(3, lo), hi); return I(`Đếm lùi: ${a}, ${a - 1}, ${a - 2}, … Số tiếp theo là số nào?`, a - 3, `Bớt đi 1: sau ${a - 2} là ${a - 3}.`, { min: 0 }); },
    () => { const L = sample(all, 4), big = Math.random() < .5, m = big ? Math.max(...L) : Math.min(...L); return Q(`Trong các số ${L.join(', ')}, số nào ${big ? 'lớn' : 'bé'} nhất?`, m, L, `Đếm theo thứ tự, số đếm ${big ? 'sau cùng' : 'trước nhất'} là số ${big ? 'lớn' : 'bé'} nhất.`); },
    () => { const a = ri(0, hi - 2); return I(`Số nào ở giữa số ${a} và số ${a + 2}?`, a + 1, `Đếm: ${a}, ${a + 1}, ${a + 2}.`, { min: 0 }); },
    () => { const w = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'], n = N(); return Q(`Số “${w[n]}” viết là:`, n, near(n, [n - 1, n + 1, n + 2, n - 2].filter(x => x >= 0 && x <= 10)), `“${w[n]}” viết là ${n}.`); },
  ]; };
  E(1, /^Các số 0, 1, 2, 3, 4, 5$/, 'tf_1_s5', [numK(0, 5), B(`Đĩa không còn quả nào. Ta ghi số mấy?|0|1|2|5 # Không có gì thì ghi số 0.
    Một bàn tay có mấy ngón?|5|4|3|2 # Đếm: 1, 2, 3, 4, 5.
    Con mèo có mấy chân?|4|2|3|5 # Con mèo có 4 chân.`)]);
  E(1, /^Các số 6, 7, 8, 9, 10$/, 'tf_1_s10', [numK(6, 10), B(`Hai bàn tay có tất cả mấy ngón?|10|5|8|9 # 5 ngón và 5 ngón là 10 ngón.
    Một tuần lễ có mấy ngày?|7|6|5|8 # Thứ Hai đến Chủ nhật: 7 ngày.
    Con bạch tuộc có mấy cái tay?|8|6|4|10 # Bạch tuộc có 8 tay.`)]);
  const sp = () => { const n = ri(4, 10), a = ri(1, n - 1); return [n, a, n - a]; };
  E(1, /^Mấy và mấy$/, 'tf_1_may', [[
    () => { const [n, a, b] = sp(), e = pick(EM); return Q(`Có ${n} hình, chia thành hai phần như hình vẽ. ${n} gồm mấy và mấy?`, `${a} và ${b}`, [`${a + 1} và ${b}`, `${a} và ${b + 1}`, `${a + 1} và ${b + 1}`], `Đếm từng phần: ${a} và ${b}.`, row(a, e) + '<hr style="width:60%;opacity:.4">' + row(b, e)); },
    () => { const [n, a, b] = sp(); return I(`Có ${n} con chim. ${a} con đang bay, còn lại đậu trên cành. Có mấy con đậu trên cành?`, b, `${n} gồm ${a} và ${b}.`, { u: 'con' }); },
    () => { const [n, a, b] = sp(); return I(`${nm()} giấu ${n} viên bi trong hai tay. Tay trái có ${a} viên. Tay phải có mấy viên?`, b, `${n} gồm ${a} và ${b}.`, { u: 'viên' }); },
    () => { const [n, a, b] = sp(); return Q(`Cách tách nào <b>sai</b> với số ${n}?`, `${a} và ${b + 1}`, [`${a} và ${b}`, ...[1, 2, 3].filter(x => x !== a && x < n).map(x => `${x} và ${n - x}`)], `${a} và ${b + 1} gộp lại được ${n + 1}, không phải ${n}.`); },
    () => { const [n, a, b] = sp(); return I(`Gộp ${a} bông hoa và ${b} bông hoa thì được mấy bông hoa?`, n, `${a} và ${b} được ${n}.`, { u: 'bông' }); },
    () => { const n = pick([4, 6, 8, 10]); return I(`${n} cái kẹo chia đều cho hai bạn. Mỗi bạn được mấy cái?`, n / 2, `${n} gồm ${n / 2} và ${n / 2}.`, { u: 'cái' }); },
  ]]);
  const dv = n => { const D = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'], a = Math.floor(n / 10), b = n % 10; return (a === 1 ? 'mười' : D[a] + ' mươi') + (b ? ' ' + (b === 1 && a > 1 ? 'mốt' : b === 5 ? 'lăm' : b === 4 && a > 1 ? 'tư' : D[b]) : ''); };
  E(1, /^Bảng các số từ 1 đến 100$/, 'tf_1_b100', [[
    () => { const n = ri(11, 89); return I(`Trong bảng các số từ 1 đến 100, số ngay bên dưới số ${n} là số nào?`, n + 10, 'Mỗi hàng có 10 số, xuống một hàng là thêm 10.'); },
    () => { const n = ri(12, 99); return I(`Trong bảng các số từ 1 đến 100, số ngay bên trên số ${n} là số nào?`, n - 10, 'Lên một hàng là bớt 10.'); },
    () => { const a = ri(1, 9); return I(`Trong bảng các số từ 1 đến 100, một hàng bắt đầu bằng số ${a * 10 + 1}. Hàng đó kết thúc bằng số nào?`, a * 10 + 10, `Mỗi hàng có 10 số: từ ${a * 10 + 1} đến ${a * 10 + 10}.`); },
    () => { const a = ri(1, 9); return Q(`Số nào có hai chữ số giống nhau?`, a * 11, near(a * 11, [a * 10, a * 11 + 1 > 99 ? 98 : a * 11 + 1, a * 11 - 1, a * 10 + (a + 2) % 10]), `Số ${a * 11} có hai chữ số ${a}.`); },
    () => { const a = ri(2, 8) * 10; return I(`Số tròn chục nào đứng ngay sau số ${a}?`, a + 10, `Đếm theo chục: ${a}, ${a + 10}.`); },
  ], B(`Từ 1 đến 100 có bao nhiêu số tròn chục?|10|9|11|100 # 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.
    Số lớn nhất có hai chữ số là số nào?|99|90|100|89 # Sau 99 là 100, có ba chữ số.
    Số bé nhất có hai chữ số là số nào?|10|11|9|1 # Trước 10 là 9, chỉ có một chữ số.`)]);
  const n2 = () => { let n; do n = ri(21, 98); while (n % 10 === 0 || n % 11 === 0); return [n, Math.floor(n / 10), n % 10]; };
  E(1, /^Số có hai chữ số$/, 'tf_1_h2', [[
    () => { const [n, a, b] = n2(); return Q(`Số ${n} gồm:`, `${a} chục và ${b} đơn vị`, [`${b} chục và ${a} đơn vị`, `${a} chục và ${b + 1} đơn vị`, `${a + 1} chục và ${b} đơn vị`], 'Chữ số bên trái chỉ số chục, bên phải chỉ số đơn vị.'); },
    () => { const [n, a, b] = n2(); return I(`Có ${a} bó que tính, mỗi bó 1 chục que, và ${b} que rời. Có tất cả bao nhiêu que tính?`, n, `${a} chục và ${b} đơn vị là ${n}.`, { u: 'que' }); },
    () => { const [n, a, b] = n2(); return Q(`Số ${n} đọc là:`, dv(n), [dv(b * 10 + a), dv(a * 10 + (b % 9) + 1), dv((a % 9 + 1) * 10 + b)], `${a} chục, ${b} đơn vị: ${dv(n)}.`); },
    () => { const [n, a, b] = n2(); return Q(`“${up(dv(n))}” viết là:`, n, [b * 10 + a, a * 10, a * 10 + (b % 9) + 1], `${a} chục viết ${a}, ${b} đơn vị viết ${b}.`); },
    () => { const [n, a, b] = n2(), c = Math.random() < .5; return Q(`Chữ số hàng ${c ? 'chục' : 'đơn vị'} của số ${n} là:`, c ? a : b, [c ? b : a, 0, 1, 9, 5], `Số ${n} có ${a} chục, ${b} đơn vị.`); },
  ]]);

  /* ================= LỚP 2 ================= */
  const cap3 = n => { const a = Math.floor(n / 100), b = Math.floor(n / 10) % 10, c = n % 10; return [a, b, c]; };
  const sum3 = n => { const [a, b, c] = cap3(n); return [a * 100, b * 10, c].filter(x => x).join(' + '); };
  const n3 = () => { let n; do n = ri(112, 987); while (new Set(String(n)).size < 3 || /0/.test(n)); return n; };
  E(2, /^Ôn tập các số trong phạm vi 1000$/, 'tf_2_o1000', [[
    () => { const n = n3(), [a, b, c] = cap3(n); return Q(`Viết số ${n} thành tổng các trăm, chục, đơn vị:`, sum3(n), [`${a} + ${b} + ${c}`, `${a * 100} + ${b} + ${c}`, `${a * 100} + ${b * 10} + ${c * 10}`], `${n} gồm ${a} trăm, ${b} chục, ${c} đơn vị.`); },
    () => { const n = n3(), [a, b, c] = cap3(n); return I(`Số gồm ${a} trăm, ${b} chục và ${c} đơn vị là số nào?`, n, `Viết lần lượt ${a}, ${b}, ${c}.`); },
    () => { const L = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), big = Math.random() < .5, s = [...L].sort((x, y) => big ? y - x : x - y).join(''); return I(`Từ ba thẻ số ${L.join(', ')}, ghép được số có ba chữ số ${big ? 'lớn' : 'bé'} nhất là số nào?`, +s, `Xếp các chữ số từ ${big ? 'lớn đến bé' : 'bé đến lớn'}: ${s}.`); },
    () => { const L = sample([0, 1, 2, 3, 4, 5, 6, 7, 8], 4).map(x => n3() + x), s = [...L].sort((x, y) => x - y); if (new Set(L).size < 4) return null; return Q('Dãy số nào xếp theo thứ tự từ bé đến lớn?', sL(s), [sL([...s].reverse()), sL([s[1], s[0], s[2], s[3]]), sL([s[0], s[2], s[1], s[3]])], 'So sánh chữ số hàng trăm trước, rồi hàng chục, hàng đơn vị.'); },
    () => { const a = ri(2, 8) * 100 + ri(1, 8) * 10; return I(`Đếm thêm 10: ${a}, ${a + 10 }, ${a + 20}, … Số tiếp theo là:`, a + 30, `${a + 20} + 10 = ${a + 30}.`); },
    () => { const [x, y] = [n3(), n3()]; if (x === y) return null; const [a, b] = two(), t = Math.max(x, y); return Q(`${a} đếm được ${x} hạt đậu, ${b} đếm được ${y} hạt đậu. Ai đếm được nhiều hơn?`, x > y ? a : b, [a, b, 'Hai bạn bằng nhau'], `${t} > ${Math.min(x, y)}.`); },
  ]]);
  E(2, /^Tia số\. Số liền trước, số liền sau$/, 'tf_2_tia', [[
    () => { const n = ri(11, 98), s = Math.random() < .5; return Q(`Số ${n} là số liền ${s ? 'sau' : 'trước'} của số nào?`, s ? n - 1 : n + 1, [s ? n + 1 : n - 1, n, n + 10], s ? `${n - 1} thêm 1 được ${n}.` : `${n + 1} bớt 1 được ${n}.`); },
    () => { const n = ri(11, 97); return I(`Số liền sau của ${n} và số liền trước của ${n} hơn kém nhau bao nhiêu?`, 2, `${n + 1} − ${n - 1} = 2.`); },
    () => { const a = ri(1, 9) * 10; return Q(`Trên tia số, những số nào nằm giữa ${a - 1} và ${a + 2}?`, `${a} và ${a + 1}`, [`${a - 1} và ${a}`, `${a + 1} và ${a + 2}`, `chỉ có ${a}`], `Đếm: ${a - 1}, ${a}, ${a + 1}, ${a + 2}.`); },
    () => { const h = ri(11, 98), [a, b] = two(); return I(`Số nhà của ${a} là ${h}. Số nhà của ${b} là số liền sau. Số nhà của ${b} là bao nhiêu?`, h + 1, `Số liền sau của ${h} là ${h + 1}.`); },
  ], B(`Trên tia số, số đứng bên phải thì thế nào so với số đứng bên trái?|lớn hơn|bé hơn|bằng nhau|không so sánh được # Trên tia số, càng sang phải số càng lớn.
    Số nào không có số liền trước (trong các số đã học)?|0|1|10|100 # 0 là số bé nhất đã học.
    Số liền sau của số lớn nhất có hai chữ số là:|100|99|98|10 # Số lớn nhất có hai chữ số là 99, thêm 1 được 100.`)]);
  E(2, /^Ôn tập các số đến 100$/, 'tf_2_o100', [[
    () => { const [n, a, b] = n2(); return Q(`Số ${n} viết thành tổng của số chục và số đơn vị là:`, `${a * 10} + ${b}`, [`${a} + ${b}`, `${b * 10} + ${a}`, `${a * 10} + ${b * 10}`], `${n} gồm ${a} chục và ${b} đơn vị.`); },
    () => { const L = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), s = [...L].sort((x, y) => y - x); return I(`Từ ba thẻ số ${L.join(', ')}, lấy hai thẻ ghép thành số lớn nhất có hai chữ số. Số đó là:`, s[0] * 10 + s[1], `Lấy hai chữ số lớn nhất, chữ số lớn hơn đặt ở hàng chục.`); },
    () => { const [n] = n2(); return I(`${nm()} có ${n} nhãn vở. Bạn có thêm 1 nhãn vở nữa thì được bao nhiêu nhãn vở?`, n + 1, `Số liền sau của ${n} là ${n + 1}.`, { u: 'nhãn vở' }); },
    () => { const a = ri(3, 9), n = a * 10 + ri(1, 9); return I(`Có ${n} quả cam, xếp đầy vào mỗi hộp 10 quả. Xếp được nhiều nhất mấy hộp đầy?`, a, `${n} gồm ${a} chục và ${n % 10} đơn vị nên được ${a} hộp đầy.`, { u: 'hộp' }); },
    () => { const a = ri(2, 8) * 10; return Q(`Số nào lớn hơn ${a} và bé hơn ${a + 10}?`, a + ri(1, 9), [a - ri(1, 9), a + 10, a + ri(11, 19)], `Các số từ ${a + 1} đến ${a + 9}.`); },
  ]]);
  E(2, /^So sánh các số,? tròn trăm, tròn chục$/, 'tf_2_sst', [[
    () => { const L = sample([200, 350, 410, 480, 520, 600, 690, 730, 800, 960], 4), big = Math.random() < .5, m = big ? Math.max(...L) : Math.min(...L); return Q(`Số ${big ? 'lớn' : 'bé'} nhất trong các số ${L.join('; ')} là:`, m, L, 'So sánh số trăm trước, số trăm bằng nhau thì so sánh số chục.'); },
    () => { const L = sample([120, 210, 240, 420, 470, 560, 650, 700, 890], 4), s = [...L].sort((a, b) => b - a); return Q('Dãy nào xếp theo thứ tự từ lớn đến bé?', sL(s), [sL([...s].reverse()), sL([s[1], s[0], s[2], s[3]]), sL([s[0], s[1], s[3], s[2]])], 'Bắt đầu từ số lớn nhất.'); },
    () => { const a = ri(2, 8) * 100, b = ri(1, 8) * 10; return Q(`Số tròn chục nào nằm giữa ${a + b} và ${a + b + 20}?`, a + b + 10, [a + b - 10, a + b + 30, a + b + 5], `Đếm theo chục: ${a + b}, ${a + b + 10}, ${a + b + 20}.`); },
    () => { const [x, y] = sample([250, 300, 340, 420, 430, 500, 580], 2); return Q(`Cửa hàng A bán ${x} kg gạo, cửa hàng B bán ${y} kg gạo. Cửa hàng nào bán được ít hơn?`, x < y ? 'Cửa hàng A' : 'Cửa hàng B', ['Cửa hàng A', 'Cửa hàng B', 'Bán bằng nhau'], `${Math.min(x, y)} < ${Math.max(x, y)}.`); },
    () => { const a = ri(2, 9); return Q(`${a * 10} chục bằng số nào?`, a * 100, [a * 10, a * 100 + 10, a], '10 chục bằng 1 trăm.'); },
    () => { const h = ri(2, 8), c = ri(3, 8); return Q(`Chọn chữ số thích hợp: <b>${h}□0 > ${h}${c}0</b>`, c + 1, [c, c - 1, c - 2], `Hai số cùng có ${h} trăm nên số chục phải lớn hơn ${c}.`); },
  ]]);
  const TH = ['chắc chắn', 'có thể', 'không thể'];
  E(2, /^Chắc chắn, có thể, không thể$/, 'tf_2_cc', [[
    () => { const a = ri(3, 9); return Q(`Trong hộp chỉ có ${a} viên bi đỏ. ${nm()} nhắm mắt lấy 1 viên. Bạn … lấy được bi đỏ.`, TH[0], TH, 'Hộp chỉ có bi đỏ nên viên nào lấy ra cũng màu đỏ.'); },
    () => { const a = ri(2, 6), b = ri(2, 6); return Q(`Trong hộp có ${a} viên bi đỏ và ${b} viên bi xanh. Lấy 1 viên không nhìn. Em … lấy được bi xanh.`, TH[1], TH, 'Có cả bi đỏ và bi xanh nên có thể lấy được bi xanh, cũng có thể không.'); },
    () => { const a = ri(3, 9); return Q(`Hộp chỉ có ${a} cái kẹo dâu. Lấy 1 cái, em … lấy được kẹo cam.`, TH[2], TH, 'Hộp không có kẹo cam.'); },
    () => { const a = ri(7, 9); return Q(`Gieo một xúc xắc, em … gieo được mặt ${a} chấm.`, TH[2], TH, 'Xúc xắc chỉ có các mặt từ 1 đến 6 chấm.'); },
    () => { const a = ri(1, 6); return Q(`Gieo một xúc xắc, em … gieo được mặt ${a} chấm.`, TH[1], TH, `Xúc xắc có mặt ${a} chấm, nhưng chưa chắc gieo trúng.`); },
    () => { const a = ri(2, 5); return Q(`Hộp có ${a} bi vàng và 1 bi tím. Lấy ra 2 viên cùng lúc. Em … lấy được ít nhất 1 bi vàng.`, TH[0], TH, 'Chỉ có 1 bi tím nên trong 2 viên phải có bi vàng.'); },
  ], B(`Hôm nay là thứ Hai. Ngày mai … là thứ Ba.|chắc chắn|có thể|không thể # Sau thứ Hai luôn là thứ Ba.
    Con cá … biết đọc sách.|không thể|có thể|chắc chắn # Cá không biết đọc.
    Ngày mai trời … có mưa.|có thể|chắc chắn|không thể # Chưa biết trước được chắc chắn.`)]);

  /* ================= LỚP 4: SỐ ================= */
  const big = (lo, hi) => ri(lo, hi), PL = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu', 'chục triệu', 'trăm triệu'];
  const uniq = n => { let s; do s = String(ri(1, 9)) + shuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n - 1).join(''); while (new Set(s).size < n); return +s; };
  const cities = ['Xã A', 'Xã B', 'Xã C', 'Xã D'];
  E(4, /^So sánh các số có nhiều chữ số$/, 'tf_4_ss', [[
    () => { const n = uniq(6), L = [n, n + 1000 * ri(1, 5), n + ri(1, 9), Math.floor(n / 10)]; const g = Math.random() < .5, m = g ? Math.max(...L) : Math.min(...L); return Q(`Số ${g ? 'lớn' : 'bé'} nhất trong các số ${shuf(L).map(f).join('; ')} là:`, f(m), L.map(f), 'Số nào có nhiều chữ số hơn thì lớn hơn; cùng số chữ số thì so sánh từ trái sang phải.'); },
    () => { const b = ri(2, 8) * 100000, L = sample([12, 105, 2300, 41000, 9870, 56000], 4).map(x => b + x), s = [...L].sort((x, y) => x - y), j = a => a.map(f).join('; '); return Q('Dãy nào xếp theo thứ tự từ bé đến lớn?', j(s), [j([...s].reverse()), j([s[1], s[0], s[2], s[3]]), j([s[0], s[2], s[1], s[3]])], `Các số cùng có 6 chữ số, chữ số hàng trăm nghìn giống nhau nên so sánh từ hàng chục nghìn.`); },
    () => { const h = ri(2, 8), c = ri(2, 8), t = ri(100, 999), d = ri(3, 8); return Q(`Tìm chữ số lớn nhất điền vào □: <b>${h}□${c}.${t} < ${h}${d}${c}.${t}</b>`, d - 1, [d, d + 1, d - 2], `Các hàng khác giống nhau nên □ bé hơn ${d}. Chữ số lớn nhất là ${d - 1}.`); },
    () => { const v = sample([98500, 102340, 120750, 119800, 99999, 201000], 4), i = v.indexOf(Math.max(...v)); return Q(`Số dân của bốn xã (người) ghi ở bảng. Xã nào đông dân nhất?`, cities[i], cities, v.map(f).join('; ') + `. Lớn nhất là ${f(v[i])}.`, tableHTML(['Xã', 'Số dân'], v.map((x, k) => [cities[k], f(x)]))); },
    () => { const n = ri(3, 8), d = Math.random() < .5; return Q(`Số ${d ? 'lớn' : 'bé'} nhất có ${n} chữ số là:`, d ? f(10 ** n - 1) : f(10 ** (n - 1)), [f(10 ** n), f(10 ** (n - 1) - 1), f(10 ** (n - 1) + 1), f(9 * 10 ** (n - 1))], d ? `${n} chữ số 9.` : `Chữ số 1 và ${n - 1} chữ số 0.`); },
    () => { const p = ri(110, 890) * 1000, q = p + pick([-1, 1]) * ri(1, 9) * 100, [a, b] = two(); return Q(`Bố ${a} mua xe giá ${f(p * 100)} đồng, bố ${b} mua xe giá ${f(q * 100)} đồng. Xe của nhà ai đắt hơn?`, p > q ? `Nhà ${a}` : `Nhà ${b}`, [`Nhà ${a}`, `Nhà ${b}`, 'Bằng nhau'], `${f(Math.max(p, q) * 100)} > ${f(Math.min(p, q) * 100)}.`); },
  ]]);
  E(4, /^Các số trong phạm vi lớp triệu$/, 'tf_4_tr', [[
    () => { const a = ri(2, 98); return Q(`${a} triệu viết là:`, f(a * 1e6), [f(a * 1e5), f(a * 1e7), f(a * 1e3)], `1 triệu = ${f(1e6)}, có 6 chữ số 0.`); },
    () => { const n = uniq(8), i = ri(0, 7), d = +String(n)[7 - i]; if (!d) return null; return Q(`Trong số ${f(n)}, chữ số ${d} thuộc hàng nào?`, 'hàng ' + PL[i], PL.filter((_, k) => Math.abs(k - i) <= 2 || k === 8).map(x => 'hàng ' + x), 'Đếm từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn, trăm nghìn, triệu, chục triệu.'); },
    () => { const n = uniq(8), i = ri(4, 7), d = +String(n)[7 - i]; if (!d) return null; const v = d * 10 ** i; return Q(`Giá trị của chữ số ${d} trong số ${f(n)} là:`, f(v), [f(v / 10), f(v * 10), String(d)], `Chữ số ${d} ở hàng ${PL[i]}.`); },
    () => { const a = ri(11, 98), b = ri(101, 987), c = ri(101, 987), n = a * 1e6 + b * 1e3 + c; return Q(`Số gồm ${a} triệu, ${b} nghìn và ${c} đơn vị viết là:`, f(n), [f(a * 1e6 + c * 1e3 + b + (b === c ? 1 : 0)), `${a}.${c}`, f(a * 1e5 + b * 100)], `Viết lớp triệu ${a}, lớp nghìn ${b}, lớp đơn vị ${c}.`); },
    () => { const a = ri(3, 40); return I(`Số ${f(a * 1e6)} có bao nhiêu chữ số 0?`, a % 10 ? 6 : 7, `Viết ra rồi đếm: ${f(a * 1e6)}.`); },
    () => { const a = ri(2, 9); return Q(`${a} triệu gồm bao nhiêu trăm nghìn?`, a * 10, [a, a * 100, a * 1000], '1 triệu = 10 trăm nghìn.'); },
    () => { const a = ri(12, 45), k = ri(1, 9) * 1e5; return I(`Một công ty trả lương ${f(a * 1e6)} đồng và thưởng thêm ${f(k)} đồng. Nhận được tất cả bao nhiêu đồng?`, a * 1e6 + k, `${f(a * 1e6)} + ${f(k)} = ${f(a * 1e6 + k)}.`, { u: 'đồng' }); },
  ]]);
  E(4, /^Hàng và lớp$/, 'tf_4_lop', [[
    () => { const n = uniq(6), i = ri(0, 5), d = +String(n)[5 - i]; return Q(`Chữ số ${d} trong số ${f(n)} thuộc lớp nào?`, i > 2 ? 'lớp nghìn' : 'lớp đơn vị', ['lớp nghìn', 'lớp đơn vị', 'lớp triệu'], `Chữ số ${d} ở hàng ${PL[i]}, thuộc lớp ${i > 2 ? 'nghìn' : 'đơn vị'}.`); },
    () => { const n = uniq(6); if (+String(n)[3] === 0) return null; return Q(`Lớp nghìn của số ${f(n)} gồm các chữ số:`, [...String(n)].slice(0, 3).join(', '), [[...String(n)].slice(3).join(', '), [...String(n)].slice(1, 4).join(', '), [...String(n)].slice(2, 5).join(', ')], 'Lớp nghìn gồm hàng trăm nghìn, chục nghìn, nghìn.'); },
    () => { const n = uniq(6), i = ri(1, 5), d = +String(n)[5 - i]; if (!d) return null; const v = d * 10 ** i; return Q(`Chữ số ${d} trong số ${f(n)} có giá trị là:`, f(v), [f(v * 10), String(d), f(v * 10 + d)], `Chữ số ${d} ở hàng ${PL[i]}.`); },
    () => { const [a, b, c] = sample([2, 3, 4, 5, 6, 7, 8, 9], 3), n = a * 1e5 + b * 1e3 + c * 10; return Q(`${f(a * 1e5)} + ${f(b * 1e3)} + ${c * 10} = ?`, f(n), [f(a * 1e5 + b * 1e4 + c * 10), f(a * 1e5 + b * 1e3 + c * 100), f(a * 1e4 + b * 1e3 + c * 10)], `${a} trăm nghìn, ${b} nghìn, ${c} chục.`); },
    () => { const [a, b] = sample([2, 3, 4, 6, 7, 8], 2), n = a * 111000 + b * 111; return I(`Lớp nghìn của một số là ${a * 111}, lớp đơn vị là ${b * 111}. Số đó là:`, n, `Viết lớp nghìn trước rồi đến lớp đơn vị: ${f(n)}.`); },
  ], B(`Lớp đơn vị gồm những hàng nào?|hàng trăm, hàng chục, hàng đơn vị|hàng nghìn, hàng trăm, hàng chục|hàng nghìn, chục nghìn, trăm nghìn|chỉ hàng đơn vị # Mỗi lớp có 3 hàng.
    Lớp nghìn gồm những hàng nào?|trăm nghìn, chục nghìn, nghìn|trăm, chục, đơn vị|nghìn, trăm, chục|chỉ hàng nghìn # Mỗi lớp có 3 hàng.
    Khi viết số có nhiều chữ số, ta tách thế nào cho dễ đọc?|tách từng 3 chữ số từ phải sang trái|tách từng 2 chữ số từ phải sang trái|tách từng 3 chữ số từ trái sang phải|viết liền, không tách # Tách từ phải sang trái.`)]);
  E(4, /^Số có sáu chữ số\. Số 1 000 000$/, 'tf_4_s6', [[
    () => { const n = ri(2, 9) * 1e5; return Q(`Số liền trước của ${f(n)} là:`, f(n - 1), [f(n - 10), f(n + 1), f(n - 1000)], `${f(n)} − 1 = ${f(n - 1)}.`); },
    () => { const n = uniq(6), s = String(n), W6 = PL.slice(0, 6).reverse(), t = [...s].map((d, i) => `${d} ${W6[i]}`).join(', '); return I(`Số gồm ${t} là số nào?`, n, `Viết lần lượt từ hàng cao đến hàng thấp: ${f(n)}.`); },
    () => { const a = ri(2, 8) * 1e5, s = pick([1e4, 1e5 / 2, 1e3]); return I(`Số tiếp theo của dãy ${f(a)}; ${f(a + s)}; ${f(a + 2 * s)}; … là:`, a + 3 * s, `Mỗi số hơn số trước ${f(s)}.`); },
    () => { const k = pick([1e5, 2e5, 5e5, 25e4]); return Q(`1 000 000 gồm mấy lần ${f(k)}?`, 1e6 / k, [1e6 / k + 1, 1e6 / k * 10, 1e6 / k - 1], `${f(k)} × ${1e6 / k} = ${f(1e6)}.`); },
    () => { const p = pick([2e5, 5e5]), n = ri(2, 4); return I(`Mẹ đưa cô bán hàng ${n} tờ ${f(p)} đồng. Mẹ đưa tất cả bao nhiêu đồng?`, p * n, `${f(p)} × ${n} = ${f(p * n)}.`, { u: 'đồng' }); },
  ], B(`Số bé nhất có sáu chữ số là:|100.000|10.000|111.111|999.999 # Chữ số 1 và năm chữ số 0.
    Số liền sau của số lớn nhất có sáu chữ số là:|1.000.000|999.998|100.000|10.000.000 # 999.999 + 1 = 1.000.000.
    1 000 000 đọc là:|một triệu|một trăm nghìn|mười nghìn|mười triệu # 1 triệu = 10 trăm nghìn.
    Số 1 000 000 có bao nhiêu chữ số?|7|6|5|8 # Chữ số 1 và sáu chữ số 0.`)]);
  E(4, /^Ôn tập các số đến lớp triệu$/, 'tf_4_ot', [[
    () => { const n = uniq(7); return Q(`Số ${f(n)} làm tròn đến hàng trăm nghìn được:`, f(Math.round(n / 1e5) * 1e5), [f(Math.floor(n / 1e5) * 1e5 + (Math.round(n / 1e5) * 1e5 === Math.floor(n / 1e5) * 1e5 ? 1e5 : 0)), f(Math.round(n / 1e4) * 1e4), f(Math.round(n / 1e6) * 1e6)], 'Xét chữ số hàng chục nghìn: từ 5 trở lên thì làm tròn lên.'); },
    () => { const L = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 6), s = +[...L].sort((a, b) => a - b).join(''); return I(`Số bé nhất gồm đủ sáu chữ số ${L.join(', ')} là:`, s, 'Xếp các chữ số từ bé đến lớn.'); },
    () => { const n = uniq(7), i = ri(3, 6), d = +String(n)[6 - i]; if (!d) return null; return Q(`Chữ số ${d} của số ${f(n)} có giá trị là:`, f(d * 10 ** i), [f(d * 10 ** (i - 1)), f(d * 10 ** (i + 1)), f(d * 10 ** (i - 2))], `Chữ số ${d} ở hàng ${PL[i]}.`); },
    () => { const a = ri(2, 9), b = ri(1, 9); return Q(`Số nào lớn hơn ${a} triệu và bé hơn ${a + 1} triệu?`, f(a * 1e6 + b * 1e5), [f(a * 1e5 + b * 1e4), f((a + 1) * 1e6 + b * 1e5), f((a - 1) * 1e6 + b * 1e5)], `Số đó có lớp triệu là ${a}.`); },
    () => { const e = ri(11, 480) * 2; return I(`Tổng của hai số chẵn liên tiếp là ${f(2 * e + 2)}. Số bé là:`, e, `Hai số chẵn liên tiếp hơn kém nhau 2. Số bé là (${f(2 * e + 2)} − 2) : 2 = ${f(e)}.`); },
    () => { const v = sample([1250000, 987000, 2300000, 1520000, 870500], 4), s = [...v].sort((a, b) => b - a); return I('Giá tiền của món đồ đắt thứ hai trong bảng là bao nhiêu đồng?', s[1], `Từ đắt đến rẻ: ${s.map(f).join('; ')}.`, { u: 'đồng', art: tableHTML(['Món đồ', 'Giá (đồng)'], v.map((x, i) => [['Quạt', 'Xe đạp', 'Bàn học', 'Tủ sách'][i], f(x)])) }); },
  ]]);
  E(4, /^Làm quen với dãy số tự nhiên$/, 'tf_4_day', [[
    () => { const n = ri(20, 990); return Q(`Ba số tự nhiên liên tiếp là:`, `${n}; ${n + 1}; ${n + 2}`, [`${n}; ${n + 2}; ${n + 4}`, `${n}; ${n + 1}; ${n + 3}`, `${n}; ${n + 10}; ${n + 20}`], 'Hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị.'); },
    () => { const a = ri(3, 40), n = ri(20, 60); return I(`Từ ${a} đến ${a + n} có bao nhiêu số tự nhiên?`, n + 1, `(${a + n} − ${a}) : 1 + 1 = ${n + 1}.`, { u: 'số' }); },
    () => { const n = ri(12, 98) * 10; return I(`Tổng của số liền trước và số liền sau của ${n} là:`, 2 * n, `${n - 1} + ${n + 1} = ${2 * n}.`); },
    () => { const m = ri(30, 300); return I(`Trung bình cộng của ba số tự nhiên liên tiếp là ${m}. Số lớn nhất là:`, m + 1, `Số ở giữa là ${m}, số lớn nhất là ${m} + 1 = ${m + 1}.`); },
  ], B(`Số tự nhiên bé nhất là:|0|1|10|không có # Dãy số tự nhiên bắt đầu từ 0.
    Số tự nhiên lớn nhất là:|không có số tự nhiên lớn nhất|999.999|1.000.000|1 tỉ # Thêm 1 vào số nào cũng được số lớn hơn.
    Dãy nào là dãy số tự nhiên?|0; 1; 2; 3; 4; 5; …|1; 2; 3; 4; 5; …|0; 2; 4; 6; 8; …|0; 1; 2; 3; 4; 5 # Phải bắt đầu từ 0, liên tiếp và kéo dài mãi.`)]);
  E(4, /^Làm tròn số đến hàng trăm nghìn$/, 'tf_4_tron', [[
    () => { const n = uniq(6); return Q(`Số ${f(n)} gần với số tròn trăm nghìn nào nhất?`, f(Math.round(n / 1e5) * 1e5), near(0, [-1, 1, 2]).map(k => f(Math.round(n / 1e5) * 1e5 + k * 1e5)), `Chữ số hàng chục nghìn là ${String(n)[1]}, ${+String(n)[1] >= 5 ? 'làm tròn lên' : 'làm tròn xuống'}.`); },
    () => { const a = ri(2, 8), ok = a * 1e5 + pick([-1, 1]) * ri(1, 4) * 1e4 + ri(1, 9) * 100; return Q(`Số nào làm tròn đến hàng trăm nghìn được ${f(a * 1e5)}?`, f(ok), [f(a * 1e5 + 6e4 + ri(1, 9) * 100), f(a * 1e5 - 7e4), f(a * 1e5 + 9e4)], `Các số từ ${f(a * 1e5 - 5e4)} đến dưới ${f(a * 1e5 + 5e4)} làm tròn được ${f(a * 1e5)}.`); },
    () => { const a = ri(2, 8); return I(`Số bé nhất làm tròn đến hàng trăm nghìn được ${f(a * 1e5)} là:`, a * 1e5 - 5e4, `Chữ số hàng chục nghìn từ 5 trở lên thì làm tròn lên: ${f(a * 1e5 - 5e4)}.`); },
    () => { const n = uniq(6); return I(`Sân vận động đón ${f(n)} lượt khách một năm. Báo viết số lượt khách làm tròn đến hàng trăm nghìn. Báo viết số nào?`, Math.round(n / 1e5) * 1e5, `${f(n)} có chữ số hàng chục nghìn là ${String(n)[1]}.`, { u: 'lượt' }); },
    () => { const n = uniq(6), r = Math.round(n / 1e5) * 1e5, bad = r === Math.floor(n / 1e5) * 1e5 ? r + 1e5 : r - 1e5; return check(`${f(n)} làm tròn đến hàng trăm nghìn`.replace(/$/, ''), r, [bad], `Xét chữ số hàng chục nghìn là ${String(n)[1]}.`); },
  ]]);
  E(4, /^Ôn tập các số đến 100 000$/, 'tf_4_o5', [[
    () => { const n = uniq(5), s = [...String(n)].map((d, i) => +d * 10 ** (4 - i)).filter(x => x); return Q(`Viết số ${f(n)} thành tổng:`, s.map(f).join(' + '), [[...String(n)].join(' + '), s.map(x => f(x * 10)).join(' + '), s.slice(0, -1).map(f).join(' + ')], 'Viết giá trị của từng chữ số theo hàng.'); },
    () => { const a = ri(12, 90) * 1000; return I(`Số tròn nghìn liền sau của ${f(a)} là:`, a + 1000, `${f(a)} + 1.000 = ${f(a + 1000)}.`); },
    () => { const v = sample([12500, 9870, 15400, 21000, 18750], 3); return Q('Đoạn đường nào dài nhất?', ['Đoạn 1', 'Đoạn 2', 'Đoạn 3'][v.indexOf(Math.max(...v))], ['Đoạn 1', 'Đoạn 2', 'Đoạn 3'], `Dài nhất là ${f(Math.max(...v))} m.`, tableHTML(['Đoạn', 'Độ dài (m)'], v.map((x, i) => ['Đoạn ' + (i + 1), f(x)]))); },
    () => { const L = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5), s = +[...L].sort((a, b) => b - a).join(''); return I(`Số lớn nhất gồm năm chữ số ${L.join(', ')} là:`, s, 'Xếp các chữ số từ lớn đến bé.'); },
  ]]);

  /* ================= LỚP 4: PHÉP TÍNH, THỐNG KÊ, THỜI GIAN ================= */
  E(4, /^Thực hành và trải nghiệm ước lượng trong tính toán$/, 'tf_4_ul', [[
    () => { const a = ri(21, 89) * 1000 + pick([-1, 1]) * ri(10, 90), b = ri(11, 60) * 1000 + pick([-1, 1]) * ri(10, 90), r = Math.round(a / 1000 + b / 1000) * 1000; return Q(`Ước lượng tổng ${f(a)} + ${f(b)} (làm tròn từng số đến hàng nghìn):`, f(r), [f(r + 10000), f(r - 10000), f(r * 10)], `${f(Math.round(a / 1000) * 1000)} + ${f(Math.round(b / 1000) * 1000)} = ${f(r)}.`); },
    () => { const a = ri(5, 9), b = ri(2, 4), x = a * 1e4 + pick([-1, 1]) * ri(100, 900), y = b * 1e4 + pick([-1, 1]) * ri(100, 900), r = (a - b) * 1e4; return Q(`Ước lượng hiệu ${f(x)} − ${f(y)} (làm tròn đến hàng chục nghìn):`, f(r), [f(r + 1e4), f(r + 2e4), f(r / 10)], `${f(a * 1e4)} − ${f(b * 1e4)} = ${f(r)}.`); },
    () => { const p = ri(3, 9), n = ri(3, 6), g = p * 10000 - ri(1, 9) * 100; return Q(`Mỗi quyển sách giá ${f(g)} đồng. Mua ${n} quyển hết khoảng bao nhiêu tiền?`, `khoảng ${f(p * n * 1e4)} đồng`, [`khoảng ${f(p * n * 1e3)} đồng`, `khoảng ${f((p + 2) * n * 1e4)} đồng`, `khoảng ${f(p * n * 1e5)} đồng`], `Làm tròn ${f(g)} thành ${f(p * 1e4)}. ${f(p * 1e4)} × ${n} = ${f(p * n * 1e4)}.`); },
    () => { const a = ri(3, 6) * 10000 - ri(1, 5) * 100, b = ri(2, 4) * 10000 - ri(1, 5) * 100, s = Math.ceil((a + b) / 1e4) * 1e4; return Q(`Mẹ mua thịt hết ${f(a)} đồng, rau quả hết ${f(b)} đồng. Mẹ cần mang ít nhất tờ tiền nào thì đủ?`, s <= 50000 ? '50.000 đồng' : '100.000 đồng', ['20.000 đồng', s <= 50000 ? '100.000 đồng' : '50.000 đồng', '10.000 đồng'], `${f(a)} + ${f(b)} ≈ ${f(s)} đồng.`); },
    () => { const a = ri(4, 9), b = ri(3, 8), x = a * 100 + pick([-1, 1]) * ri(1, 4); return Q(`Kết quả của ${x} × ${b} gần với số nào nhất?`, f(a * b * 100), [f(a * b * 10), f(a * b * 1000), f((a + 2) * b * 100)], `${x} ≈ ${a * 100}. ${a * 100} × ${b} = ${f(a * b * 100)}.`); },
    () => { const q = ri(3, 9) * 10, b = ri(3, 8), x = q * b * 10 + pick([-1, 1]) * ri(1, 3); return Q(`Không tính, hãy ước lượng thương ${f(x)} : ${b}.`, `khoảng ${f(q * 10)}`, [`khoảng ${q}`, `khoảng ${f(q * 100)}`, `khoảng ${f(q * 10 + 200)}`], `${f(x)} ≈ ${f(q * b * 10)}. ${f(q * b * 10)} : ${b} = ${f(q * 10)}.`); },
    () => { const a = ri(31, 79) * 1000 + ri(1, 9), b = ri(11, 19) * 1000 + ri(1, 9), r = a + b; return Q(`Không đặt tính, em hãy cho biết kết quả nào chắc chắn sai: ${f(a)} + ${f(b)} = ?`, f(Math.round(r / 10)), [f(r), f(r + 1), f(r + 2)], `Tổng phải lớn hơn ${f(a)}, nên ${f(Math.round(r / 10))} chắc chắn sai.`); },
  ]]);
  E(4, /^Tính chất phân phối của phép nhân đối với phép cộng$/, 'tf_4_pp', [[
    () => { const a = ri(12, 48), b = ri(2, 8), c = 10 - b; return I(`Tính thuận tiện: ${a} × ${b} + ${a} × ${c}`, a * 10, `${a} × (${b} + ${c}) = ${a} × 10 = ${a * 10}.`); },
    () => { const a = ri(12, 48), b = ri(23, 78), c = 100 - b; return I(`Tính bằng cách thuận tiện nhất: ${a} × ${b} + ${a} × ${c}`, a * 100, `${a} × (${b} + ${c}) = ${a} × 100 = ${f(a * 100)}.`); },
    () => { const a = ri(12, 45); return I(`Tính nhanh: ${a} × 99 + ${a}`, a * 100, `${a} × (99 + 1) = ${a} × 100 = ${f(a * 100)}.`); },
    () => { const a = ri(12, 45); return Q(`${a} × 11 bằng biểu thức nào?`, `${a} × 10 + ${a}`, [`${a} × 10 + 1`, `${a} × 10 + 10`, `${a} + 10 + 1`], `11 = 10 + 1 nên ${a} × 11 = ${a} × 10 + ${a} × 1.`); },
    () => { const a = ri(3, 9), b = ri(12, 25), c = ri(12, 25); return W(`Mỗi hàng trồng ${a} cây. Khu vườn thứ nhất có ${b} hàng, khu vườn thứ hai có ${c} hàng. Hai khu vườn có tất cả bao nhiêu cây?`, a * (b + c), 'cây', [['Số hàng cây của hai khu vườn là:', `${b} + ${c} = ${b + c} (hàng)`], ['Số cây của hai khu vườn là:', `${a} × ${b + c} = ${a * (b + c)} (cây)`]]); },
    () => { const a = ri(13, 39), b = ri(12, 18), c = b - 10; return I(`Tính nhanh: ${a} × ${b} − ${a} × ${c}`, a * 10, `${a} × (${b} − ${c}) = ${a} × 10 = ${a * 10}.`); },
  ]]);
  E(4, /^Số lần xuất hiện của một sự kiện$/, 'tf_4_sk', [[
    () => { const L = Array.from({ length: 12 }, () => ri(1, 6)), k = pick(L); return I(`Gieo xúc xắc 12 lần được số chấm: ${L.join(', ')}. Mặt ${k} chấm xuất hiện mấy lần?`, L.filter(x => x === k).length, `Đếm số lần có ${k} trong dãy.`, { u: 'lần' }); },
    () => { const L = Array.from({ length: 10 }, () => pick(['S', 'N'])), k = L.filter(x => x === 'S').length; return I(`Tung đồng xu 10 lần (S: sấp, N: ngửa): ${L.join(' ')}. Mặt sấp xuất hiện mấy lần?`, k, `Đếm chữ S: ${k} lần.`, { u: 'lần', min: 0 }); },
    () => { const n = ri(15, 30), a = ri(5, n - 5); return I(`Tung đồng xu ${n} lần, mặt ngửa xuất hiện ${a} lần. Mặt sấp xuất hiện mấy lần?`, n - a, `${n} − ${a} = ${n - a}.`, { u: 'lần' }); },
    () => { const v = sample([3, 4, 5, 6, 7, 8, 9], 3), c = ['đỏ', 'xanh', 'vàng'], m = v.indexOf(Math.max(...v)); return Q('Lấy bi rồi trả lại nhiều lần, kết quả ghi ở bảng. Màu nào xuất hiện nhiều lần nhất?', 'màu ' + c[m], c.map(x => 'màu ' + x), `${Math.max(...v)} lần là nhiều nhất.`, tableHTML(['Màu', 'Số lần'], c.map((x, i) => [x, v[i]]))); },
    () => { const v = sample([3, 4, 5, 6, 7, 8, 9], 3), c = ['đỏ', 'xanh', 'vàng'], s = v[0] + v[1] + v[2]; return I('Bảng ghi kết quả lấy bi. Bạn đã lấy bi tất cả bao nhiêu lần?', s, `${v.join(' + ')} = ${s}.`, { u: 'lần', art: tableHTML(['Màu', 'Số lần'], c.map((x, i) => [x, v[i]])) }); },
    () => { const L = Array.from({ length: 12 }, () => ri(1, 6)), k = L.filter(x => x % 2 === 0).length; return I(`Gieo xúc xắc được: ${L.join(', ')}. Số lần xuất hiện mặt có số chấm chẵn là:`, k, `Đếm các số 2, 4, 6: ${k} lần.`, { u: 'lần', min: 0 }); },
  ]]);
  E(4, /^Bài toán liên quan đến rút về đơn vị$/, 'tf_4_rut', [[
    () => { const a = ri(4, 9), d = ri(6, 15), b = ri(2, 3); return W(`${a} bao gạo như nhau nặng ${a * d} kg. ${a + b} bao như thế nặng bao nhiêu ki-lô-gam?`, (a + b) * d, 'kg', [['Một bao gạo nặng là:', `${a * d} : ${a} = ${d} (kg)`], [`${a + b} bao gạo nặng là:`, `${d} × ${a + b} = ${(a + b) * d} (kg)`]]); },
    () => { const a = ri(3, 8), d = ri(5, 12), k = ri(4, 9); return W(`${a * d} l mật ong rót đều vào ${a} can. Có ${k * d} l mật ong thì rót được mấy can như thế?`, k, 'can', [['Mỗi can có số lít mật ong là:', `${a * d} : ${a} = ${d} (l)`], ['Số can rót được là:', `${k * d} : ${d} = ${k} (can)`]]); },
    () => { const a = ri(3, 6), p = ri(4, 12) * 1000, k = ri(7, 9); return W(`Mua ${a} quyển vở hết ${f(a * p)} đồng. Mua ${k} quyển vở như thế hết bao nhiêu tiền?`, k * p, 'đồng', [['Giá tiền một quyển vở là:', `${f(a * p)} : ${a} = ${f(p)} (đồng)`], [`Mua ${k} quyển vở hết số tiền là:`, `${f(p)} × ${k} = ${f(k * p)} (đồng)`]]); },
    () => { const a = ri(3, 6), d = ri(40, 60), k = ri(7, 9); return W(`Ô tô đi ${a} giờ được ${a * d} km. Mỗi giờ đi như nhau, ${k} giờ ô tô đi được bao nhiêu ki-lô-mét?`, k * d, 'km', [['Mỗi giờ ô tô đi được là:', `${a * d} : ${a} = ${d} (km)`], [`${k} giờ ô tô đi được là:`, `${d} × ${k} = ${k * d} (km)`]]); },
  ], B(`Giải bài toán rút về đơn vị, bước đầu tiên ta làm gì?|tìm giá trị của một phần|cộng tất cả các số|tìm số phần trước|nhân hai số lớn nhất # Rút về đơn vị là tìm giá trị một phần.`)]);
  E(4, /^Giây, thế kỉ$/, 'tf_4_tk', [[
    () => { const y = pick([[938, 'Ngô Quyền chiến thắng trên sông Bạch Đằng', 'X'], [1010, 'Lý Thái Tổ dời đô về Thăng Long', 'XI'], [1288, 'nhà Trần chiến thắng quân Nguyên trên sông Bạch Đằng', 'XIII'], [1428, 'Lê Lợi lên ngôi vua', 'XV'], [1789, 'Quang Trung đại phá quân Thanh', 'XVIII'], [1945, 'Bác Hồ đọc Tuyên ngôn Độc lập', 'XX']]); return Q(`Năm ${y[0]}, ${y[1]}. Năm đó thuộc thế kỉ nào?`, 'thế kỉ ' + y[2], ['IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVIII', 'XIX', 'XX'].filter(x => x !== y[2]).sort(() => Math.random() - .5).slice(0, 3).map(x => 'thế kỉ ' + x), `Từ năm ${Math.floor((y[0] - 1) / 100) * 100 + 1} đến năm ${Math.floor((y[0] - 1) / 100) * 100 + 100} là thế kỉ ${y[2]}.`); },
    () => { const v = sample([13, 14, 15, 16, 17, 18, 19], 3), n = sample(NAMES, 3), i = v.indexOf(Math.min(...v)); return Q(`Chạy 60 m: ${n.map((x, k) => `${x} ${v[k]} giây`).join(', ')}. Ai chạy nhanh nhất?`, n[i], n, `Ít thời gian nhất là nhanh nhất: ${v[i]} giây.`); },
    () => { const a = ri(1, 4), b = ri(5, 55); return I(`${a} phút ${b} giây = … giây`, a * 60 + b, `${a} × 60 + ${b} = ${a * 60 + b}.`, { u: 'giây' }); },
    () => { const p = ri(2, 5); return I(`Vòi nước rỉ mỗi giây 1 giọt. Trong ${p} phút vòi rỉ bao nhiêu giọt?`, p * 60, `${p} phút = ${p * 60} giây. Mỗi giây 1 giọt nên có ${p * 60} giọt.`, { u: 'giọt' }); },
    () => { const k = pick([2, 4, 5, 10]); return Q(`${F(1, k)} thế kỉ = … năm`, 100 / k, [k, 100 / k + 5, 100 * k], `100 : ${k} = ${100 / k}.`); },
  ]]);
  E(4, /^Nhân, chia với 10, 100, 1 000/, 'tf_4_n10', [[
    () => { const a = ri(12, 98), k = pick([10, 100, 1000]); return Q(`${a} × □ = ${f(a * k)}. Số cần điền là:`, f(k), ['10', '100', '1.000', '10.000'], `${f(a * k)} có thêm ${String(k).length - 1} chữ số 0 so với ${a}.`); },
    () => { const a = ri(12, 98), k = pick([10, 100, 1000]); return I(`Số nào chia cho ${f(k)} thì được ${a}?`, a * k, `${a} × ${f(k)} = ${f(a * k)}.`); },
    () => { const a = ri(3, 60), t = pick([['kg', 'tạ', 100], ['kg', 'yến', 10], ['kg', 'tấn', 1000]]); return I(`${f(a * t[2])} kg = … ${t[1]}`, a, `1 ${t[1]} = ${f(t[2])} kg. ${f(a * t[2])} : ${f(t[2])} = ${a}.`, { u: t[1] }); },
    () => { const a = ri(12, 60), k = pick([10, 100]); return W(`Mỗi hộp có ${k} cái bút. ${a} hộp có bao nhiêu cái bút?`, a * k, 'cái', [['Số cái bút có tất cả là:', `${k} × ${a} = ${f(a * k)} (cái)`]]); },
    () => { const a = ri(12, 90); return I(`Tính: ${a} × 1.000 : 10`, a * 100, `${f(a * 1000)} : 10 = ${f(a * 100)}.`); },
    () => { const b = ri(11, 49); return I(`Tính nhanh: 2 × ${b} × 5`, b * 10, `2 × 5 = 10. ${b} × 10 = ${b * 10}.`); },
  ]]);

  /* ================= LỚP 4: PHÂN SỐ ================= */
  const pf = (m = 9) => { let a, b; do { b = ri(3, m); a = ri(1, b - 1); } while (gcd(a, b) > 1); return [a, b]; };
  E(4, /^Phân số và phép chia số tự nhiên$/, 'tf_4_psc', [[
    () => { const [a, b] = pf(); return Q(`Chia đều ${a} cái bánh cho ${b} bạn. Mỗi bạn được bao nhiêu phần cái bánh?`, F(a, b), [F(b, a), F(1, a + b), F(a, a + b)], `${a} : ${b} = ${F(a, b)}.`); },
    () => { const [a, b] = pf(); return Q(`Phân số ${F(a, b)} là thương của phép chia nào?`, `${a} : ${b}`, [`${b} : ${a}`, `${a} : ${a + b}`, `${b} : ${a + b}`], 'Tử số là số bị chia, mẫu số là số chia.'); },
    () => { const n = ri(2, 15); return Q(`Viết số ${n} dưới dạng phân số có mẫu số là 1:`, `<span class="fr"><b>${n}</b><b>1</b></span>`, [F(1, n), F(n, n), F(n + 1, n)], 'Mọi số tự nhiên đều viết được thành phân số có mẫu số 1.'); },
    () => { const n = ri(3, 9), k = pick([-1, 0, 1]), t = k < 0 ? 'bé hơn 1' : k ? 'lớn hơn 1' : 'bằng 1'; return Q(`Phân số nào ${t}?`, F(n + k * 2 > 0 ? n + k * 2 : 1, n), [-2, 0, 2].filter(x => x !== k * 2).map(x => F(n + x > 0 ? n + x : 1, n)), 'Tử bé hơn mẫu: phân số bé hơn 1; tử bằng mẫu: bằng 1; tử lớn hơn mẫu: lớn hơn 1.'); },
    () => { const b = ri(3, 8), k = ri(2, 6); return I(`${F(b * k, b)} bằng số tự nhiên nào?`, k, `${b * k} : ${b} = ${k}.`); },
    () => { const [a, b] = pf(); return Q(`Sợi dây dài ${a} m cắt thành ${b} đoạn bằng nhau. Mỗi đoạn dài bao nhiêu mét?`, F(a, b) + ' m', [F(b, a) + ' m', F(1, b + a) + ' m', F(a, b + 1) + ' m'], `${a} : ${b} = ${F(a, b)} (m).`); },
  ]]);
  E(4, /^Tính chất cơ bản của phân số$/, 'tf_4_tc', [[
    () => { const [a, b] = pf(), k = ri(2, 6); return I(`Tìm số thích hợp: ${F(a, b)} = <span class="fr"><b>?</b><b>${b * k}</b></span>`, a * k, `Mẫu số nhân với ${k} nên tử số cũng nhân với ${k}: ${a} × ${k} = ${a * k}.`); },
    () => { const [a, b] = pf(), k = ri(2, 6); return I(`Tìm số thích hợp: ${F(a * k, b * k)} = <span class="fr"><b>${a}</b><b>?</b></span>`, b, `Tử số chia cho ${k} nên mẫu số cũng chia cho ${k}: ${b * k} : ${k} = ${b}.`); },
    () => { const [a, b] = pf(), k = ri(2, 5); return Q(`Phân số nào <b>không</b> bằng ${F(a, b)}?`, F(a + k, b + k), [F(a * k, b * k), F(a * (k + 1), b * (k + 1)), F(a * (k + 3), b * (k + 3))], 'Cộng cùng một số vào tử và mẫu thì phân số thay đổi.'); },
    () => { const [a, b] = pf(), k = ri(2, 5), [x, y] = two(); return Q(`${x} ăn ${F(a, b)} cái bánh, ${y} ăn ${F(a * k, b * k)} cái bánh như thế. Ai ăn nhiều hơn?`, 'Hai bạn ăn bằng nhau', [`${x} ăn nhiều hơn`, `${y} ăn nhiều hơn`], `${F(a * k, b * k)} = ${F(a, b)}.`); },
    () => { const [a, b] = pf(6), k = ri(2, 6); return I(`${F(a, b)} = ${F(a * k, b * k)}. Tử số và mẫu số đã cùng nhân với số nào?`, k, `${a} × ${k} = ${a * k}; ${b} × ${k} = ${b * k}.`); },
  ], B(`Nhân cả tử số và mẫu số của phân số với cùng một số tự nhiên khác 0 thì được:|phân số bằng phân số đã cho|phân số lớn hơn phân số đã cho|phân số bé hơn phân số đã cho|một số tự nhiên # Đó là tính chất cơ bản của phân số.
    Muốn từ một phân số có mẫu số 24 được phân số bằng nó có mẫu số 8, ta làm thế nào?|chia cả tử số và mẫu số cho 3|chỉ chia mẫu số cho 3|trừ cả tử số và mẫu số đi 16|nhân cả tử số và mẫu số với 3 # 24 : 3 = 8 nên tử số cũng phải chia cho 3.`)]);
  E(4, /^Rút gọn phân số$/, 'tf_4_rg', [[
    () => { const [a, b] = pf(), L = [[a, b], [2, 4], [3, 9], [6, 8], [10, 15], [4, 12], [9, 12]]; return Q('Phân số nào là phân số tối giản?', F(a, b), sample(L.slice(1), 3).map(([x, y]) => F(x, y)), `${a} và ${b} không cùng chia hết cho số nào lớn hơn 1.`); },
    () => { const [a, b] = pf(), k = ri(2, 9); return I(`Rút gọn ${F(a * k, b * k)} thành phân số tối giản, ta chia cả tử và mẫu cho số nào?`, k, `${a * k} : ${k} = ${a}; ${b * k} : ${k} = ${b}.`); },
    () => { const [a, b] = pf(8), k = ri(3, 6), n = b * k; return Q(`Lớp có ${n} bạn, trong đó ${a * k} bạn biết bơi. Phân số tối giản chỉ số bạn biết bơi là:`, F(a, b), [F(b, a), F(b - a, b) === F(a, b) ? F(a, b + 1) : F(b - a, b), F(a * k, n - 1)], `${F(a * k, n)} = ${F(a, b)}.`); },
    () => { const [a, b] = pf(), k = ri(2, 4), m = ri(5, 7); return Q(`Hai phân số ${F(a * k, b * k)} và ${F(a * m, b * m)} có bằng nhau không?`, `Có, đều bằng ${F(a, b)}`, ['Không, phân số thứ hai lớn hơn', 'Không, phân số thứ nhất lớn hơn', 'Không so sánh được'], `Rút gọn: ${F(a * k, b * k)} = ${F(a, b)}; ${F(a * m, b * m)} = ${F(a, b)}.`); },
    () => { const m = pick([5, 10, 12, 15, 20, 30, 40, 45]), [a, b] = reduce(m, 60); return Q(`${m} phút bằng bao nhiêu phần của giờ? (phân số tối giản)`, F(a, b) + ' giờ', [F(a, b + 1) + ' giờ', F(b - a || 1, b) + ' giờ', F(m, 100) + ' giờ', F(a + 1, b + 3) + ' giờ'].filter(x => x !== F(a, b) + ' giờ'), `${F(m, 60)} = ${F(a, b)}.`); },
  ]]);
  const mult = () => { const [a, b] = pf(6), k = ri(2, 4); let c; do c = ri(1, b * k - 1); while (c * b === a * b * k || gcd(c, b * k) > 1); return [a, b, c, b * k, k]; };
  E(4, /^Quy đồng mẫu số các phân số$/, 'tf_4_qd', [[
    () => { const [a, b, c, d, k] = mult(); return Q(`Quy đồng mẫu số ${F(a, b)} và ${F(c, d)}, ta được:`, `${F(a * k, d)} và ${F(c, d)}`, [`${F(a, d)} và ${F(c, d)}`, `${F(a + k, d)} và ${F(c, d)}`, `${F(a * k, b)} và ${F(c, d)}`], `${d} : ${b} = ${k}. ${F(a, b)} = ${F(a * k, d)}, giữ nguyên ${F(c, d)}.`); },
    () => { const [a, b, c, d, k] = mult(); return I(`Quy đồng ${F(a, b)} và ${F(c, d)} với mẫu số chung ${d}. Tử số mới của ${F(a, b)} là:`, a * k, `${d} : ${b} = ${k}. ${a} × ${k} = ${a * k}.`); },
    () => { const [, b, , d] = mult(); return Q(`Hai phân số có mẫu số ${b} và ${d}. Nên chọn mẫu số chung là:`, d, [b, d + b, b * d === d ? d * 2 : b * d], `${d} chia hết cho ${b} nên chọn ${d}.`); },
    () => { const [a, b, , d, k] = mult(); return I(`Viết ${F(a, b)} thành phân số có mẫu số ${d}. Ta nhân cả tử và mẫu với số nào?`, k, `${b} × ${k} = ${d}.`); },
  ], B(`Quy đồng mẫu số hai phân số để làm gì?|để hai phân số có cùng mẫu số|để hai phân số bằng nhau|để phân số lớn hơn|để bỏ mẫu số # Có cùng mẫu số thì dễ so sánh, cộng, trừ.
    Sau khi quy đồng, giá trị của phân số thế nào?|không thay đổi|lớn hơn|bé hơn|bằng 1 # Tử và mẫu cùng nhân một số nên giá trị giữ nguyên.`)]);
  E(4, /^So sánh phân số$/, 'tf_4_ssp', [[
    () => { const d = ri(7, 12), L = sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 4), g = Math.random() < .5; return Q(`Phân số nào ${g ? 'lớn' : 'bé'} nhất?`, F(g ? Math.max(...L) : Math.min(...L), d), L.map(x => F(x, d)), 'Cùng mẫu số: phân số nào có tử số lớn hơn thì lớn hơn.'); },
    () => { const n = ri(1, 5), L = sample([6, 7, 8, 9, 10, 11], 3).sort((a, b) => b - a); return Q('Dãy nào xếp các phân số từ bé đến lớn?', L.map(x => F(n, x)).join('; '), [[...L].reverse().map(x => F(n, x)).join('; '), [L[1], L[0], L[2]].map(x => F(n, x)).join('; ')], 'Cùng tử số: mẫu số lớn hơn thì phân số bé hơn.'); },
    () => { const [a, b, c, d, k] = mult(), [x, y] = two(), g = a * k > c; return Q(`${x} đọc ${F(a, b)} quyển sách, ${y} đọc ${F(c, d)} quyển sách đó. Ai đọc được nhiều hơn?`, g ? x : y, [x, y, 'Bằng nhau'], `${F(a, b)} = ${F(a * k, d)}. So sánh ${a * k} và ${c}: ${a * k} ${g ? '>' : '<'} ${c}.`); },
    () => { const b = ri(4, 9), x = ri(1, 4); return Q(`So sánh ${F(b + x, b)} và ${F(b - 1, b + x)}:`, `${F(b + x, b)} lớn hơn`, [`${F(b - 1, b + x)} lớn hơn`, 'Hai phân số bằng nhau'], `${F(b + x, b)} > 1 còn ${F(b - 1, b + x)} < 1.`); },
    () => { const d = ri(7, 11), a = ri(2, d - 3); return Q(`Tìm số tự nhiên thích hợp: ${F(a, d)} < <span class="fr"><b>?</b><b>${d}</b></span> < ${F(a + 2, d)}`, a + 1, [a, a + 2, a + 3], `Tử số lớn hơn ${a} và bé hơn ${a + 2} là ${a + 1}.`); },
  ]]);
  E(4, /^Phép cộng phân số$/, 'tf_4_cong', [[
    () => { const d = ri(5, 11), a = ri(1, d - 2), b = ri(1, d - a); return QF(`Buổi sáng đội công nhân sửa ${F(a, d)} đoạn đường, buổi chiều sửa ${F(b, d)} đoạn đường. Cả ngày sửa được bao nhiêu phần đoạn đường?`, [a + b, d], [[a + b, 2 * d]], BG([['Cả ngày sửa được là:', `${F(a, d)} + ${F(b, d)} = ${F(a + b, d)} (đoạn đường)`]], `${Fr(a + b, d)} đoạn đường`)); },
    () => { const [a, b, c, d, k] = mult(); return QF(`Tính: ${F(a, b)} + ${F(c, d)}`, [a * k + c, d], [[a + c, b + d], [a + c, d]], `${F(a * k, d)} + ${F(c, d)} = ${F(a * k + c, d)}.`); },
    () => { const [a, b] = pf(), n = ri(1, 4); return QF(`Tính: ${n} + ${F(a, b)}`, [n * b + a, b], [[n + a, b], [n + a, n + b]], `${n} = ${F(n * b, b)}. ${F(n * b, b)} + ${F(a, b)} = ${F(n * b + a, b)}.`); },
    () => { const d = pick([5, 7, 9]), a = ri(1, d - 1), c = ri(1, 6); return QF(`Tính bằng cách thuận tiện: ${F(a, d)} + ${F(c, 11)} + ${F(d - a, d)}`, [11 + c, 11], [[c, 11], [d + c, d + 11]], `${F(a, d)} + ${F(d - a, d)} = 1. 1 + ${F(c, 11)} = ${F(11 + c, 11)}.`); },
  ]]);
  E(4, /^Phép trừ phân số$/, 'tf_4_tru', [[
    () => { const d = ri(5, 12), a = ri(3, d - 1), b = ri(1, a - 1); return QF(`Can có ${F(a, d)} l dầu, đã dùng ${F(b, d)} l. Còn lại bao nhiêu lít dầu?`, [a - b, d], [[a + b, d]], BG([['Số lít dầu còn lại là:', `${F(a, d)} − ${F(b, d)} = ${F(a - b, d)} (l)`]], `${Fr(a - b, d)} l`), ' l'); },
    () => { const [a, b] = pf(); return QF(`${nm()} đã đọc ${F(a, b)} quyển truyện. Còn lại bao nhiêu phần quyển truyện chưa đọc?`, [b - a, b], [[a, b]], `Coi cả quyển truyện là 1. 1 − ${F(a, b)} = ${F(b - a, b)}.`); },
    () => { let [a, b, c, d, k] = mult(); if (a * k < c) return null; return QF(`Tính: ${F(a, b)} − ${F(c, d)}`, [a * k - c, d], [[a * k + c, d], [Math.abs(a - c) || 1, d]], `${F(a * k, d)} − ${F(c, d)} = ${F(a * k - c, d)}.`); },
    () => { const [a, b] = pf(), n = ri(2, 4); return QF(`Tính: ${n} − ${F(a, b)}`, [n * b - a, b], [[Math.abs(n - a) || 1, b], [n * b + a, b]], `${n} = ${F(n * b, b)}. ${F(n * b, b)} − ${F(a, b)} = ${F(n * b - a, b)}.`); },
    () => { const d = ri(7, 13), a = ri(4, d - 1), b = ri(1, a - 1); return QF(`Tìm phân số thích hợp: <b>… + ${F(b, d)} = ${F(a, d)}</b>`, [a - b, d], [[a + b, d]], `${F(a, d)} − ${F(b, d)} = ${F(a - b, d)}.`); },
  ]]);
  E(4, /^Phép nhân phân số$/, 'tf_4_nhan', [[
    () => { const [a, b] = pf(), [c, d] = pf(); return QF(`Hình chữ nhật có chiều dài ${F(Math.max(a / b, c / d) === a / b ? a : c, a / b >= c / d ? b : d)} m, chiều rộng ${F(a / b >= c / d ? c : a, a / b >= c / d ? d : b)} m. Diện tích là:`, [a * c, b * d], [[a + c, b + d], [a * d, b * c]], `Diện tích = dài × rộng: ${F(a, b)} × ${F(c, d)} = ${F(a * c, b * d)} (m²).`, ' m²'); },
    () => { const [a, b] = pf(), n = ri(2, 6); return QF(`Mỗi chai có ${F(a, b)} l nước. ${n} chai có bao nhiêu lít nước?`, [a * n, b], [[a, b * n], [a + n, b]], `${F(a, b)} × ${n} = ${F(a * n, b)} (l).`, ' l'); },
    () => { const [a, b] = pf(); return QF(`Hình vuông có cạnh ${F(a, b)} m. Chu vi hình vuông là:`, [4 * a, b], [[a * a, b * b], [a, 4 * b]], `${F(a, b)} × 4 = ${F(4 * a, b)} (m).`, ' m'); },
    () => { const [a, b] = pf(), [c, d] = pf(); return Q(`Muốn tính ${F(a, b)} × ${F(c, d)}, ta làm thế nào?`, 'nhân tử với tử, mẫu với mẫu', ['nhân tử với mẫu, mẫu với tử', 'cộng tử với tử, mẫu với mẫu', 'quy đồng rồi chỉ nhân tử'], `${F(a, b)} × ${F(c, d)} = ${F(a * c, b * d)}.`); },
    () => { const [a, b] = pf(), n = ri(2, 9); return QF(`Tính bằng cách thuận tiện: ${F(a, b)} × ${n} × ${F(1, n)}`, [a, b], [[a * n, b], [a, b * n]], `${n} × ${F(1, n)} = 1 nên kết quả là ${F(a, b)}.`); },
    () => { const [a, b] = pf(), [c, d] = pf(); return QF(`Tìm số bị chia: <b>… : ${F(c, d)} = ${F(a, b)}</b>`, [a * c, b * d], [[a * d, b * c]], `Số bị chia = thương × số chia: ${F(a, b)} × ${F(c, d)} = ${F(a * c, b * d)}.`); },
  ]]);
  E(4, /^Phép chia phân số$/, 'tf_4_chia', [[
    () => { const [a, b] = pf(); return Q(`Phân số đảo ngược của ${F(a, b)} là:`, a === 1 ? `<span class="fr"><b>${b}</b><b>1</b></span>` : F(b, a), [F(a, b), F(b - a, b) === F(a, b) ? F(a, b + 2) : F(b - a, b), F(a + b, b)], 'Đổi chỗ tử số và mẫu số.'); },
    () => { const [a, b] = pf(), n = ri(2, 5); return QF(`Chia đều ${F(a, b)} kg kẹo vào ${n} túi. Mỗi túi có bao nhiêu ki-lô-gam kẹo?`, [a, b * n], [[a * n, b]], `${F(a, b)} : ${n} = ${F(a, b)} × ${F(1, n)} = ${F(a, b * n)} (kg).`, ' kg'); },
    () => { const [c, d] = pf(), [a, b] = pf(); return QF(`Hình chữ nhật có diện tích ${F(a * c, b * d)} m², chiều dài ${F(a, b)} m. Chiều rộng là:`, [c, d], [[d, c], [a * a * c, b * b * d]], `${F(a * c, b * d)} : ${F(a, b)} = ${Fr(c, d)} (m).`, ' m'); },
    () => { const [a, b] = pf(), [c, d] = pf(); return QF(`Tìm thừa số chưa biết: <b>… × ${F(c, d)} = ${F(a, b)}</b>`, [a * d, b * c], [[a * c, b * d], [b * c, a * d]], `${F(a, b)} : ${F(c, d)} = ${F(a, b)} × ${F(d, c)} = ${F(a * d, b * c)}.`); },
    () => { const b = pick([2, 3, 4, 5]), n = ri(2, 8); return I(`Có ${n} l sữa, rót vào các cốc, mỗi cốc ${F(1, b)} l. Rót được bao nhiêu cốc?`, n * b, `${n} : ${F(1, b)} = ${n} × ${b} = ${n * b} (cốc).`, { u: 'cốc' }); },
  ]]);
  E(4, /^Tìm phân số của một số$/, 'tf_4_pscs', [[
    () => { const [a, b] = pf(8), k = ri(3, 12); return W(`Lớp học có ${b * k} học sinh, ${F(a, b)} số học sinh là nữ. Hỏi lớp có bao nhiêu học sinh nam?`, (b - a) * k, 'học sinh', [['Số học sinh nữ là:', `${b * k} × ${F(a, b)} = ${a * k} (học sinh)`], ['Số học sinh nam là:', `${b * k} − ${a * k} = ${(b - a) * k} (học sinh)`]]); },
    () => { const [a, b] = pf(8), k = ri(3, 12); return W(`Hình chữ nhật có chiều dài ${b * k} m, chiều rộng bằng ${F(a, b)} chiều dài. Chu vi hình chữ nhật là bao nhiêu mét?`, 2 * (a + b) * k, 'm', [['Chiều rộng là:', `${b * k} × ${F(a, b)} = ${a * k} (m)`], ['Chu vi hình chữ nhật là:', `(${b * k} + ${a * k}) × 2 = ${2 * (a + b) * k} (m)`]]); },
    () => { const [a, b] = pf(8), k = ri(3, 12) * 1000; return W(`${nm()} có ${f(b * k)} đồng, mua bút hết ${F(a, b)} số tiền đó. Bạn còn lại bao nhiêu tiền?`, (b - a) * k, 'đồng', [['Số tiền mua bút là:', `${f(b * k)} × ${F(a, b)} = ${f(a * k)} (đồng)`], ['Số tiền còn lại là:', `${f(b * k)} − ${f(a * k)} = ${f((b - a) * k)} (đồng)`]]); },
    () => { const [a, b] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [2, 5], [5, 6]]), m = 60 * a / b; return I(`${F(a, b)} giờ = … phút`, m, `60 × ${F(a, b)} = ${m}.`, { u: 'phút' }); },
    () => { const [a, b] = pf(8), k = ri(3, 12); return Q(`Muốn tìm ${F(a, b)} của ${b * k}, phép tính đúng là:`, `${b * k} × ${F(a, b)}`, [`${b * k} : ${F(a, b)}`, `${b * k} + ${F(a, b)}`, `${b * k} − ${F(a, b)}`], `${b * k} × ${F(a, b)} = ${a * k}.`); },
  ]]);
})();

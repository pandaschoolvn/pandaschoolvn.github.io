/* PandaSchool – Toán lớp 3, 5: các dạng bám đúng nội dung từng bài (đợt 22/12, nhóm 2).
   Tên dạng bắt đầu bằng m3_ (lớp 3), m5_ (lớp 5). Nạp sau math2.js, trước content.js.
   Luật có thêm `topic`: cùng một tên bài nhưng ở chủ đề khác nhau thì lấy dạng khác nhau. */
'use strict';
(() => {
  const nm = () => pick(NAMES), G1 = '#2e7d32', f = fmt;
  const ln = (x1, y1, x2, y2, c = G1, w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#e53935"/>`;
  /** câu lời văn: bước giải theo mẫu vở */
  const W = (q, ans, u, steps, note = '', o = {}) => NUM(q, ans, BG(steps, `${f(ans)} ${o.ds || u}`, note), o.art || '', Object.assign({ u, min: 1 }, o));
  const r6 = x => +x.toFixed(6);
  const K = L => pick(L)();

  /* ===== đọc số ===== */
  const D = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  function read3(n, full) {
    const a = Math.floor(n / 100), b = Math.floor(n / 10) % 10, c = n % 10, s = [];
    if (a || full) s.push(D[a] + ' trăm');
    if (b === 0) { if (c) s.push((a || full ? 'linh ' : '') + D[c]); }
    else if (b === 1) s.push('mười' + (c ? ' ' + (c === 5 ? 'lăm' : D[c]) : ''));
    else s.push(D[b] + ' mươi' + (c ? ' ' + (c === 1 ? 'mốt' : c === 5 ? 'lăm' : c === 4 ? 'tư' : D[c]) : ''));
    return s.join(' ');
  }
  function readN(n) {
    if (n === 0) return 'không';
    const a = Math.floor(n / 1000), b = n % 1000, s = [];
    if (a) s.push(read3(a) + ' nghìn'); if (b) s.push(read3(b, !!a));
    return s.join(' ');
  }
  const cap1 = s => s[0].toUpperCase() + s.slice(1);

  /* ================= LỚP 3 ================= */
  /** số có 3, 4, 5 chữ số: đọc, viết, số liền trước / liền sau */
  SK.m3_so = ({ digits = 4 }) => {
    const lo = 10 ** (digits - 1), n = ri(lo + 1, 10 * lo - 2), t = ri(0, 3);
    const near = [...new Set([+String(n).split('').reverse().join(''), n + 10 ** (digits - 2), n - 10, n + 9, n + 100, n - 100])].filter(x => x !== n && x >= lo && x < 10 * lo).slice(0, 3);
    if (t === 0) return Q(`Số <b>${f(n)}</b> đọc là:`, cap1(readN(n)), near.map(x => cap1(readN(x))), `${f(n)} đọc là: ${readN(n)}.`);
    if (t === 1) return Q(`Số “<b>${readN(n)}</b>” viết là:`, f(n), near.map(f), `Viết lần lượt từ hàng cao nhất đến hàng đơn vị: ${f(n)}.`);
    if (t === 2) return NUM(`Số liền trước của <b>${f(n)}</b> là số nào?`, n - 1, `Số liền trước kém số đã cho 1 đơn vị: ${f(n)} − 1 = ${f(n - 1)}.`, '', { w: [n + 1, n - 10], inp: .4 });
    return NUM(`Số liền sau của <b>${f(n)}</b> là số nào?`, n + 1, `Số liền sau hơn số đã cho 1 đơn vị: ${f(n)} + 1 = ${f(n + 1)}.`, '', { w: [n - 1, n + 10], inp: .4 });
  };
  /** so sánh, tìm số lớn nhất / bé nhất, xếp thứ tự: 4 số gần nhau, cùng số chữ số */
  SK.m3_ss = ({ digits = 4 }) => {
    const lo = 10 ** (digits - 1), base = ri(1, 9) * lo, t = ri(0, 3), S = new Set();
    while (S.size < 4) S.add(base + ri(0, 9) * lo / 10 + ri(0, 9) * (lo / 100) + ri(0, lo / 100 - 1));
    const a = [...S], up = [...a].sort((x, y) => x - y), j = L => L.map(f).join('; ');
    if (t === 0) { const [x, y] = a; return Q(`Điền dấu thích hợp: <b>${f(x)} … ${f(y)}</b>`, x > y ? '>' : '<', ['>', '<', '='], 'Hai số có cùng số chữ số: so sánh từng cặp chữ số ở cùng một hàng, từ trái sang phải.'); }
    if (t === 1) return Q(`Trong các số ${j(a)}, số nào lớn nhất?`, f(up[3]), up.slice(0, 3).map(f), `Xếp từ bé đến lớn: ${j(up)}.`);
    if (t === 2) return Q(`Trong các số ${j(a)}, số nào bé nhất?`, f(up[0]), up.slice(1).map(f), `Xếp từ bé đến lớn: ${j(up)}.`);
    const dn = Math.random() < .5, ok = dn ? [...up].reverse() : up, sw = (i, k) => { const b = [...ok]; [b[i], b[k]] = [b[k], b[i]]; return j(b); };
    return Q(`Dãy số nào được xếp theo thứ tự từ ${dn ? 'lớn đến bé' : 'bé đến lớn'}?`, j(ok), [sw(0, 1), sw(1, 2), sw(2, 3)], `Thứ tự đúng: ${j(ok)}.`);
  };
  /** góc: đỉnh, cạnh, đếm góc vuông */
  SK.m3_goc = () => {
    const t = ri(0, 3);
    if (t <= 1) {
      const [O, A, B] = sample(['O', 'M', 'I', 'K', 'E', 'A', 'B', 'C'], 3), d = pick([40, 60, 90, 120]) * Math.PI / 180, x = 70 + 90 * Math.cos(d), y = 110 - 90 * Math.sin(d);
      const art = svgWrap(200, 135, ln(70, 110, 175, 110) + ln(70, 110, x, y) + T(62, 128, O) + T(180, 128, A) + T(x - 12, y + 8, B));
      if (t === 0) return Q('Đỉnh của góc trong hình là điểm nào?', 'Đỉnh ' + O, ['Đỉnh ' + A, 'Đỉnh ' + B], `Hai cạnh của góc cùng xuất phát từ điểm ${O}, nên ${O} là đỉnh của góc.`, art);
      return Q('Hai cạnh của góc trong hình là:', `${O}${A} và ${O}${B}`, [`${O}${A} và ${A}${B}`, `${O}${B} và ${A}${B}`], `Góc có đỉnh ${O}, hai cạnh là ${O}${A} và ${O}${B}.`, art);
    }
    if (t === 2) {
      const [pts, n, ten] = pick([['20,20 150,20 150,100 20,100', 4, 'hình chữ nhật'], ['20,20 20,105 140,105', 1, 'hình tam giác'], ['20,20 90,20 150,105 20,105', 2, 'hình tứ giác'], ['30,15 120,15 120,105 30,105', 4, 'hình vuông'], ['80,12 145,105 15,105', 0, 'hình tam giác']]);
      return Q('Hình dưới đây có mấy góc vuông?', `${n} góc vuông`, [0, 1, 2, 3, 4].filter(x => x !== n).map(x => `${x} góc vuông`), n ? `Dùng ê-ke kiểm tra: ${ten} này có ${n} góc vuông.` : 'Dùng ê-ke kiểm tra: không có góc nào là góc vuông.', svgWrap(170, 120, `<polygon points="${pts}" fill="#c8e6c9" stroke="${G1}" stroke-width="3"/>`));
    }
    const h = pick([3, 9, 1, 2, 4, 5]), v = h === 3 || h === 9; return Q(`Lúc ${h} giờ đúng, hai kim đồng hồ tạo thành góc gì?`, v ? 'Góc vuông' : 'Góc không vuông', ['Góc vuông', 'Góc không vuông'], 'Lúc 3 giờ và 9 giờ đúng, hai kim đồng hồ tạo thành góc vuông.', clockSVG(h, 0));
  };
  /** hình tam giác, tứ giác, chữ nhật, vuông: đỉnh, cạnh, góc, đặc điểm */
  SK.m3_hinh = () => {
    const t = ri(0, 3), P = [...'ABCDEGHIKLMNPQ'], i = ri(0, P.length - 4), [A, B, C, E] = P.slice(i, i + 4), l = ri(6, 20), w = ri(2, l - 2);
    const rect = svgWrap(200, 130, `<rect x="30" y="25" width="140" height="80" fill="#e8f5e9" stroke="${G1}" stroke-width="3"/>` + T(22, 22, A) + T(178, 22, B) + T(178, 122, C) + T(22, 122, E));
    if (t === 0) { const ab = Math.random() < .5; return NUM(`Hình chữ nhật ${A}${B}${C}${E} có ${A}${B} = ${l} cm, ${B}${C} = ${w} cm. Cạnh ${ab ? E + C : A + E} dài bao nhiêu xăng-ti-mét?`, ab ? l : w, `Hình chữ nhật có hai cạnh đối diện dài bằng nhau: ${ab ? E + C + ' = ' + A + B : A + E + ' = ' + B + C} = ${ab ? l : w} cm.`, rect, { u: 'cm', w: [ab ? w : l, l + w] }); }
    if (t === 1) return Q('Câu nào đúng?', ...pick([['Hình vuông có 4 góc vuông và 4 cạnh dài bằng nhau.', ['Hình vuông có 4 góc vuông và 3 cạnh.', 'Hình vuông chỉ có 2 góc vuông.', 'Hình vuông có 4 cạnh dài khác nhau.']], ['Hình chữ nhật có 4 góc vuông, 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau.', ['Hình chữ nhật có 4 cạnh dài khác nhau.', 'Hình chữ nhật chỉ có 1 góc vuông.', 'Hình chữ nhật có 3 đỉnh.']], ['Hình tam giác có 3 đỉnh, 3 cạnh và 3 góc.', ['Hình tam giác có 4 đỉnh và 3 cạnh.', 'Hình tam giác có 3 đỉnh và 4 cạnh.', 'Hình tam giác có 2 góc.']], ['Hình tứ giác có 4 đỉnh, 4 cạnh và 4 góc.', ['Hình tứ giác có 3 đỉnh và 4 cạnh.', 'Hình tứ giác có 4 đỉnh và 3 cạnh.', 'Hình tứ giác luôn có 4 cạnh bằng nhau.']]]), 'Nhớ số đỉnh, số cạnh, số góc và đặc điểm của mỗi hình.');
    const tg = Math.random() < .5, V = tg ? [A, B, C] : [A, B, C, E];
    if (t === 2) { const k = pick(['đỉnh', 'cạnh', 'góc']); return NUM(`Hình ${tg ? 'tam' : 'tứ'} giác ${V.join('')} có mấy ${k}?`, V.length, 'Hình tam giác có 3 đỉnh, 3 cạnh, 3 góc; hình tứ giác có 4 đỉnh, 4 cạnh, 4 góc.', '', { inp: 0, min: 2 }); }
    const ed = V.map((x, k) => x + V[(k + 1) % V.length]); return Q(`Hình ${tg ? 'tam' : 'tứ'} giác ${V.join('')} có các cạnh là:`, ed.join(', '), [ed.slice(0, -1).join(', '), V.join(', '), ed.slice(1).join(', ')], `Nối các đỉnh theo thứ tự, ta được các cạnh: ${ed.join(', ')}.`);
  };
  /** thực hành vẽ góc vuông, đường tròn */
  SK.m3_ve = () => {
    const r = ri(2, 9), a = ri(3, 9); return K([
      () => Q('Dùng dụng cụ nào để vẽ đường tròn?', 'Com-pa', ['Ê-ke', 'Cân đồng hồ', 'Nhiệt kế'], 'Com-pa dùng để vẽ đường tròn; ê-ke dùng để vẽ và kiểm tra góc vuông.'),
      () => Q('Dùng dụng cụ nào để vẽ góc vuông?', 'Ê-ke', ['Com-pa', 'Nhiệt kế', 'Cân đồng hồ'], 'Ê-ke có một góc vuông nên dùng để vẽ và kiểm tra góc vuông.'),
      () => NUM(`Muốn vẽ đường tròn có đường kính ${2 * r} cm, cần mở com-pa rộng bao nhiêu xăng-ti-mét?`, r, `Độ mở của com-pa bằng bán kính: ${2 * r} : 2 = ${r} (cm).`, '', { u: 'cm', w: [2 * r, 4 * r] }),
      () => NUM(`Mở com-pa rộng ${r} cm rồi vẽ một đường tròn. Đường kính của đường tròn đó dài bao nhiêu xăng-ti-mét?`, 2 * r, `Độ mở com-pa là bán kính ${r} cm. Đường kính: ${r} × 2 = ${2 * r} (cm).`, '', { u: 'cm', w: [r] }),
      () => Q('Khi vẽ đường tròn tâm O, đầu nhọn của com-pa đặt ở đâu?', 'Đặt đúng tâm O', ['Đặt trên đường tròn', 'Đặt ở mép tờ giấy', 'Đặt ở đâu cũng được'], 'Đầu nhọn đặt đúng tâm O, đầu có bút chì quay một vòng để vẽ đường tròn.'),
      () => Q(`Muốn vẽ hình vuông có cạnh ${a} cm, phải vẽ thế nào?`, `Bốn cạnh đều dài ${a} cm và bốn góc vuông`, [`Hai cạnh dài ${a} cm, hai cạnh dài ${a + 2} cm`, `Bốn cạnh dài ${a} cm, không cần góc vuông`, `Chỉ cần một cạnh dài ${a} cm`], 'Hình vuông có 4 cạnh dài bằng nhau và 4 góc vuông.'),
    ]);
  };
  /** khối lập phương, khối hộp chữ nhật: đỉnh, mặt, cạnh */
  SK.m3_khoi = () => {
    const kh = pick(['khối lập phương', 'khối hộp chữ nhật']); return K([
      () => { const [k, n] = pick([['đỉnh', 8], ['mặt', 6], ['cạnh', 12]]); return Q(`${cap1(kh)} có bao nhiêu ${k}?`, `${n} ${k}`, [6, 8, 12, 4, 10].filter(x => x !== n).slice(0, 3).map(x => `${x} ${k}`), 'Khối lập phương, khối hộp chữ nhật đều có 8 đỉnh, 6 mặt, 12 cạnh.', solidSVG(kh)); },
      () => Q('Các mặt của khối lập phương là hình gì?', 'Hình vuông', ['Hình tròn', 'Hình tam giác', 'Hình chữ nhật có chiều dài khác chiều rộng'], 'Khối lập phương có 6 mặt đều là hình vuông.', solidSVG('khối lập phương')),
      () => { const [v, k] = pick([['Con xúc xắc', 'Khối lập phương'], ['Viên gạch xây nhà', 'Khối hộp chữ nhật'], ['Hộp đựng giày', 'Khối hộp chữ nhật'], ['Khối ru-bích', 'Khối lập phương'], ['Quyển từ điển dày', 'Khối hộp chữ nhật'], ['Bao diêm', 'Khối hộp chữ nhật']]); return Q(`${v} có dạng khối gì?`, k, ['Khối lập phương', 'Khối hộp chữ nhật', 'Khối cầu', 'Khối trụ'], `${v} có dạng ${k.toLowerCase()}.`); },
      () => { const a = ri(4, 12); return W(`${nm()} dùng các que tính bằng nhau ghép thành khung một khối lập phương, mỗi cạnh là 1 que dài ${a} cm. Hỏi tổng độ dài các que đã dùng là bao nhiêu xăng-ti-mét?`, 12 * a, 'cm', [['Khối lập phương có 12 cạnh. Tổng độ dài các que là:', `${a} × 12 = ${12 * a} (cm)`]], '', { w: [6 * a, 8 * a], art: solidSVG('khối lập phương') }); },
      () => { const n = ri(2, 6), [k, m] = pick([['mặt', 6], ['đỉnh', 8]]); return NUM(`${n} khối lập phương đặt rời nhau có tất cả bao nhiêu ${k}?`, n * m, `Mỗi khối có ${m} ${k}: ${m} × ${n} = ${m * n} (${k}).`, '', { u: k, w: [n * (14 - m), n * 12] }); },
    ]);
  };
  /** điểm ở giữa, trung điểm */
  SK.m3_tdiem = () => {
    const [A, M, B] = pick([['A', 'M', 'B'], ['C', 'I', 'D'], ['E', 'K', 'G'], ['P', 'H', 'Q']]); return K([
      () => { const a = ri(3, 9), b = a + ri(1, 5), xm = 20 + 240 * a / (a + b), art = svgWrap(280, 50, ln(20, 22, 260, 22) + dot(20, 22) + dot(260, 22) + dot(xm, 22) + T(20, 45, A) + T(260, 45, B) + T(xm, 45, M)); return Math.random() < .5 ? NUM(`Điểm ${M} nằm giữa hai điểm ${A} và ${B}. Biết ${A}${M} = ${a} cm, ${M}${B} = ${b} cm. Đoạn thẳng ${A}${B} dài bao nhiêu xăng-ti-mét?`, a + b, `${A}${B} = ${A}${M} + ${M}${B} = ${a} + ${b} = ${a + b} (cm).`, art, { u: 'cm', w: [b - a] }) : Q(`Điểm ${M} nằm giữa ${A} và ${B}, ${A}${M} = ${a} cm, ${M}${B} = ${b} cm. ${M} có phải là trung điểm của đoạn thẳng ${A}${B} không?`, `Không, vì ${A}${M} và ${M}${B} không bằng nhau`, [`Có, vì ${M} nằm giữa ${A} và ${B}`, `Có, vì ${A}${M} = ${M}${B}`], 'Trung điểm phải ở giữa hai điểm và cách đều hai điểm đó.', art); },
      () => { const a = ri(3, 15); return NUM(`${M} là trung điểm của đoạn thẳng ${A}${B}. Biết ${A}${M} = ${a} cm. Đoạn thẳng ${A}${B} dài bao nhiêu xăng-ti-mét?`, 2 * a, `${M} là trung điểm nên ${A}${M} = ${M}${B} = ${a} cm. ${A}${B} = ${a} × 2 = ${2 * a} (cm).`, '', { u: 'cm', w: [a, 4 * a] }); },
      () => { const s = pick([1, 2, 5, 10, 100]), a = ri(1, 6) * s, k = ri(1, 3), L = Array.from({ length: 2 * k + 1 }, (_, i) => a + i * s), gap = 240 / (2 * k), art = svgWrap(290, 70, ln(20, 32, 268, 32) + L.map((v, i) => ln(24 + i * gap, 25, 24 + i * gap, 39, '#555', 2) + (i % (2 * k) ? '' : T(24 + i * gap, 58, f(v), 13) + T(24 + i * gap, 18, i ? B : A))).join('')); return NUM(`Trên tia số, điểm ${A} ứng với số ${f(a)}, điểm ${B} ứng với số ${f(L[2 * k])}, các vạch cách đều nhau. Trung điểm của đoạn thẳng ${A}${B} ứng với số nào?`, L[k], `Từ ${f(a)} đến ${f(L[2 * k])} có ${2 * k} khoảng bằng nhau, trung điểm cách mỗi đầu ${k} khoảng, ứng với số ${f(L[k])}.`, art, { w: [L[k] + s, L[k] - s].filter(x => x > 0), inp: .3 }); },
      () => Q(`Khi nào ${M} là trung điểm của đoạn thẳng ${A}${B}?`, `Khi ${M} ở giữa ${A}, ${B} và ${A}${M} = ${M}${B}`, [`Chỉ cần ${M} ở giữa ${A} và ${B}`, `Khi ${M} trùng với điểm ${A}`, `Khi ${A}${M} dài hơn ${M}${B}`], 'Trung điểm có hai điều kiện: nằm giữa hai điểm và cách đều hai điểm đó.'),
    ]);
  };
  /** nhiệt độ: chọn nhiệt độ hợp lí, so sánh */
  SK.m3_nhiet = () => K([
    () => { const [q, c, w] = pick([['Nhiệt độ cơ thể người khỏe mạnh khoảng:', '37 °C', ['20 °C', '50 °C', '100 °C']], ['Nước đang sôi có nhiệt độ khoảng:', '100 °C', ['0 °C', '37 °C', '50 °C']], ['Nước đá đang tan có nhiệt độ khoảng:', '0 °C', ['37 °C', '50 °C', '100 °C']], ['Một ngày hè nắng nóng ở nước ta có thể có nhiệt độ:', '38 °C', ['5 °C', '70 °C', '100 °C']], ['Một ngày đông rét ở Sa Pa có thể có nhiệt độ:', '6 °C', ['30 °C', '45 °C', '80 °C']]]); return Q(q, c, w, `Nhiệt độ hợp lí là ${c}.`); },
    () => Q('Dùng dụng cụ nào để đo nhiệt độ?', 'Nhiệt kế', ['Cân đồng hồ', 'Thước kẻ', 'Đồng hồ'], 'Nhiệt kế dùng để đo nhiệt độ.'),
    () => { const L = ['Hà Nội', 'Huế', 'Đà Nẵng', 'Cần Thơ'], v = sample([18, 20, 22, 24, 26, 28, 30, 32], 4), hot = Math.random() < .5, k = v.indexOf(hot ? Math.max(...v) : Math.min(...v)); return Q(`Nhiệt độ buổi sáng ở bốn nơi được ghi trong bảng. Nơi nào có nhiệt độ ${hot ? 'cao' : 'thấp'} nhất?`, L[k], L, `${v[k]} °C là nhiệt độ ${hot ? 'cao' : 'thấp'} nhất.`, tableHTML(L, [v.map(x => x + ' °C')])); },
    () => { const a = ri(26, 36), d = ri(3, 9); return W(`Buổi trưa nhiệt độ là ${a} °C, đến tối giảm ${d} °C. Hỏi buổi tối nhiệt độ là bao nhiêu độ C?`, a - d, '°C', [['Buổi tối nhiệt độ là:', `${a} − ${d} = ${a - d} (°C)`]], '', { w: [a + d] }); },
  ]);
  /** đo lường đã học ở lớp 2 (chủ đề 1): đường gấp khúc, kg, l, chọn đơn vị */
  SK.m3_on1 = () => K([
    () => { const a = ri(12, 60), b = ri(12, 60), c = ri(12, 60); return W(`Đường gấp khúc ABCD có AB = ${a} cm, BC = ${b} cm, CD = ${c} cm. Tính độ dài đường gấp khúc ABCD.`, a + b + c, 'cm', [['Độ dài đường gấp khúc ABCD là:', `${a} + ${b} + ${c} = ${a + b + c} (cm)`]], 'Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng.', { w: [a + b, b + c], art: svgWrap(240, 110, `<polyline points="20,90 85,25 150,85 220,30" fill="none" stroke="${G1}" stroke-width="4"/>` + T(14, 106, 'A') + T(85, 18, 'B') + T(150, 104, 'C') + T(228, 26, 'D')) }); },
    () => { const a = ri(125, 480), b = ri(105, 390); return W(`Buổi sáng cửa hàng bán được ${a} kg gạo, buổi chiều bán được ${b} kg gạo. Hỏi cả hai buổi bán được bao nhiêu ki-lô-gam gạo?`, a + b, 'kg', [['Cả hai buổi cửa hàng bán được số ki-lô-gam gạo là:', `${a} + ${b} = ${a + b} (kg)`]], '', { ds: 'kg gạo' }); },
    () => { const a = ri(45, 95), b = ri(12, 40); return W(`Thùng to đựng ${a} l nước, thùng nhỏ đựng ít hơn thùng to ${b} l nước. Hỏi thùng nhỏ đựng bao nhiêu lít nước?`, a - b, 'l', [['Thùng nhỏ đựng số lít nước là:', `${a} − ${b} = ${a - b} (l)`]], '', { ds: 'l nước', w: [a + b] }); },
    () => { const [A, k] = pick([['Bút chì của em dài khoảng 15', 'cm'], ['Cửa lớp học cao khoảng 2', 'm'], ['Quãng đường từ Hà Nội đến Hải Phòng dài khoảng 120', 'km'], ['Quả dưa hấu cân nặng khoảng 3', 'kg'], ['Xô nước đựng khoảng 10', 'l']]), U = { cm: ['m', 'km', 'kg'], m: ['cm', 'km', 'l'], km: ['cm', 'dm', 'kg'], kg: ['l', 'cm', 'm'], l: ['kg', 'cm', 'km'] }[k]; return Q(`Chọn đơn vị thích hợp: ${A} …`, k, U.filter(x => !(k === 'l' && x === 'kg')).concat('dm'), `Đơn vị thích hợp: ${A} ${k}.`); },
  ]);
  /** mm, g, ml: chọn đơn vị, tính, chia đều */
  SK.m3_donvi = ({ k = pick(['mm', 'g', 'ml']) }) => {
    const E = { mm: [['Hạt gạo dài khoảng 6', 'mm', ['cm', 'dm', 'm']], ['Quyển vở dày khoảng 5', 'mm', ['cm', 'dm', 'm']], ['Con kiến dài khoảng 4', 'mm', ['dm', 'm', 'km']], ['Bàn học của em cao khoảng 65', 'cm', ['mm', 'm', 'km']], ['Phòng học dài khoảng 8', 'm', ['mm', 'cm', 'km']]], g: [['Quả trứng gà cân nặng khoảng 50', 'g', ['kg', 'l', 'cm']], ['Gói mì cân nặng khoảng 75', 'g', ['kg', 'l', 'm']], ['Bạn học sinh lớp 3 cân nặng khoảng 27', 'kg', ['g', 'l', 'ml']], ['Quả cam cân nặng khoảng 200', 'g', ['kg', 'l', 'cm']], ['Bao gạo cân nặng khoảng 10', 'kg', ['g', 'ml', 'mm']]], ml: [['Hộp sữa nhỏ có khoảng 180', 'ml', ['l', 'kg', 'cm']], ['Thìa canh đựng khoảng 15', 'ml', ['l', 'kg', 'm']], ['Can nước to đựng khoảng 10', 'l', ['ml', 'g', 'cm']], ['Lọ thuốc nhỏ mắt có khoảng 10', 'ml', ['l', 'kg', 'm']], ['Bình nước đi học đựng khoảng 500', 'ml', ['l', 'kg', 'mm']]] }[k];
    if (Math.random() < .4) { const [a, u, w] = pick(E); return Q(`Chọn đơn vị thích hợp: ${a} …`, u, w, `${a} ${u} là hợp lí.`); }
    const [dv, s, U] = { mm: ['mm', 1, 'm'], g: ['g', 50, 'kg'], ml: ['ml', 50, 'l'] }[k], t = ri(0, 2);
    if (t === 0) { const a = s === 1 ? ri(12, 88) * 10 : s * ri(4, 16), r = 1000 - a; return NUM(`${a} ${dv} + … ${dv} = 1 ${U}. Số cần điền là:`, r, `1 ${U} = 1.000 ${dv}. Số cần điền: 1.000 − ${a} = ${r}.`, '', { w: [r + 100, r - 100].filter(x => x > 0) }); }
    if (t === 1) { const a = s === 1 ? ri(24, 90) : s * ri(2, 4), n = ri(2, 5); return NUM(`${a} ${dv} × ${n} = ?`, a * n, `Tính như với số tự nhiên rồi viết đơn vị: ${a} × ${n} = ${f(a * n)} (${dv}).`, '', { u: dv }); }
    const x = s === 1 ? ri(12, 90) : s * ri(2, 5), n = ri(2, 4); return W(k === 'mm' ? `Một đoạn dây dài ${f(x * n)} mm được cắt thành ${n} đoạn bằng nhau. Hỏi mỗi đoạn dài bao nhiêu mi-li-mét?` : k === 'g' ? `Có ${x * n} g đường chia đều vào ${n} túi. Hỏi mỗi túi có bao nhiêu gam đường?` : `Có ${f(x * n)} ml nước cam rót đều vào ${n} cốc. Hỏi mỗi cốc có bao nhiêu mi-li-lít nước cam?`, x, dv, [[k === 'mm' ? 'Mỗi đoạn dây dài là:' : k === 'g' ? 'Mỗi túi có số gam đường là:' : 'Mỗi cốc có số mi-li-lít nước cam là:', `${x * n} : ${n} = ${x} (${dv})`]]);
  };
  /** chu vi (đủ hình tam giác, tứ giác, chữ nhật, vuông) */
  SK.m3_cv = () => K([
    () => SK.perimeter({ shapes: ['cn', 'vuong', 'tg'] }),
    () => { const s = Array.from({ length: 4 }, () => ri(8, 22)), S = s.reduce((x, y) => x + y); return W(`Hình tứ giác có độ dài các cạnh là ${s.map(x => x + ' cm').join(', ')}. Tính chu vi hình tứ giác đó.`, S, 'cm', [['Chu vi hình tứ giác là:', `${s.join(' + ')} = ${S} (cm)`]], 'Chu vi hình tứ giác bằng tổng độ dài bốn cạnh.', { w: [S - s[3]] }); },
    () => { const a = ri(4, 30); return W(`Một hình vuông có chu vi ${4 * a} cm. Hỏi cạnh hình vuông dài bao nhiêu xăng-ti-mét?`, a, 'cm', [['Cạnh hình vuông dài là:', `${4 * a} : 4 = ${a} (cm)`]], 'Chu vi hình vuông = cạnh × 4, nên cạnh = chu vi : 4.', { w: [2 * a, 16 * a] }); },
    () => { const w = ri(8, 25), l = w + ri(3, 15), P = 2 * (l + w); return W(`Bác Tư rào quanh một mảnh vườn hình chữ nhật có chiều dài ${l} m, chiều rộng ${w} m, chừa cửa vào rộng 2 m. Hỏi hàng rào dài bao nhiêu mét?`, P - 2, 'm', [['Chu vi mảnh vườn là:', `(${l} + ${w}) × 2 = ${P} (m)`], ['Hàng rào dài là:', `${P} − 2 = ${P - 2} (m)`]], '', { w: [P, P + 2] }); },
  ]);
  /** diện tích hình chữ nhật, hình vuông có lời văn, số nhỏ, đơn vị cm² */
  SK.m3_dt = () => K([
    () => SK.area({ g3: true }), () => SK.area({ g3: true }),
    () => { const w = ri(3, 9), k = ri(2, 3); return W(`Một tấm thẻ hình chữ nhật có chiều rộng ${w} cm, chiều dài gấp ${k} lần chiều rộng. Tính diện tích tấm thẻ.`, w * w * k, 'cm²', [['Chiều dài tấm thẻ là:', `${w} × ${k} = ${w * k} (cm)`], ['Diện tích tấm thẻ là:', `${w * k} × ${w} = ${w * w * k} (cm²)`]], '', { w: [2 * (w * k + w), w * k] }); },
    () => { const a = ri(3, 9), n = ri(2, 6); return W(`Ghép ${n} hình vuông cạnh ${a} cm thành một hình chữ nhật (không chồng lên nhau). Diện tích hình chữ nhật đó là bao nhiêu xăng-ti-mét vuông?`, a * a * n, 'cm²', [['Diện tích một hình vuông là:', `${a} × ${a} = ${a * a} (cm²)`], ['Diện tích hình chữ nhật là:', `${a * a} × ${n} = ${a * a * n} (cm²)`]], '', { w: [a * n, 4 * a * n] }); },
    () => { const a = ri(3, 9); return W(`Một hình vuông có chu vi ${4 * a} cm. Tính diện tích hình vuông đó.`, a * a, 'cm²', [['Cạnh hình vuông dài là:', `${4 * a} : 4 = ${a} (cm)`], ['Diện tích hình vuông là:', `${a} × ${a} = ${a * a} (cm²)`]], '', { w: [4 * a, 16 * a] }); },
  ]);
  /** tháng – năm, lịch, tính giờ */
  const TH = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
  SK.m3_lich = () => K([
    () => { const i = ri(0, 6), d = ri(1, 10), m = ri(1, 12), k = pick([7, 14, 8, 6, 9]); return Q(`Ngày ${d} tháng ${m} là ${TH[i]}. Ngày ${d + k} tháng ${m} là thứ mấy?`, cap1(TH[(i + k) % 7]), TH.map(cap1), `Cứ sau 7 ngày thì thứ lặp lại. Từ ngày ${d} đến ngày ${d + k} là ${k} ngày${k > 7 && k % 7 ? ` (${Math.floor(k / 7)} tuần và ${k % 7} ngày)` : ''}, nên là ${TH[(i + k) % 7]}.`); },
    () => { const n = ri(2, 8); return NUM(`${n} năm có bao nhiêu tháng?`, 12 * n, `Một năm có 12 tháng: 12 × ${n} = ${12 * n} (tháng).`, '', { u: 'tháng', w: [10 * n, 7 * n] }); },
    () => { const m = pick([4, 6, 9, 11, 1, 3, 5, 7, 8, 10, 12]), n = [4, 6, 9, 11].includes(m) ? 30 : 31; return Q(`Ngày cuối cùng của tháng ${m} là ngày bao nhiêu?`, `Ngày ${n}`, ['Ngày 28', 'Ngày 29', 'Ngày 30', 'Ngày 31'], `Tháng ${m} có ${n} ngày.`); },
    () => { const m = ri(2, 11); return Q(`Tháng liền sau của tháng ${m} là tháng nào?`, `Tháng ${m + 1}`, [m, m + 2, m - 1].filter(x => x > 0 && x < 13).map(x => 'Tháng ' + x), `Sau tháng ${m} là tháng ${m + 1}.`); },
    () => { const a = 5 * ri(1, 5), h = ri(6, 10), t = 5 * ri(2, 5), s = a + t; return Q(`${nm()} bắt đầu học bài lúc ${h} giờ ${a} phút và học trong ${t} phút. Hỏi bạn học xong lúc mấy giờ?`, `${h} giờ ${s} phút`, [`${h + 1} giờ ${s} phút`, `${h} giờ ${s + 5} phút`, `${h} giờ ${s - 5} phút`], `${a} phút + ${t} phút = ${s} phút. Bạn học xong lúc ${h} giờ ${s} phút.`); },
  ]);
  /** bảng số liệu, kiểm đếm */
  SK.m3_bang = () => K([
    () => SK.chart({ kind: 'table' }),
    () => { const L = sample(['Táo', 'Cam', 'Chuối', 'Nho', 'Xoài'], 4), v = sample([3, 4, 5, 6, 7, 8, 9, 10, 12], 4), [i, j] = sample([0, 1, 2, 3], 2), a = v[i] > v[j] ? i : j, b = a === i ? j : i; return NUM(`Bảng cho biết số bạn thích mỗi loại quả. Số bạn thích ${L[a].toLowerCase()} nhiều hơn số bạn thích ${L[b].toLowerCase()} bao nhiêu bạn?`, v[a] - v[b], `${v[a]} − ${v[b]} = ${v[a] - v[b]} (bạn).`, tableHTML(['Loại quả', 'Số bạn'], L.map((x, k) => [x, v[k]])), { u: 'bạn', min: 1, w: [v[a] + v[b]] }); },
    () => { const L = sample(['Đá bóng', 'Đọc sách', 'Vẽ tranh', 'Nhảy dây', 'Bơi'], 4), v = sample([3, 4, 5, 6, 7, 8, 9, 10], 4), mn = v.indexOf(Math.min(...v)); return Q('Bảng cho biết số bạn thích mỗi hoạt động. Hoạt động nào có ít bạn thích nhất?', L[mn], L, `${L[mn]} có ${v[mn]} bạn, ít nhất trong bảng.`, tableHTML(L, [v])); },
    () => { const E = sample(['🍎', '🍌', '🍇', '🍊'], 3), n = E.map(() => ri(3, 7)), all = shuf(E.flatMap((e, i) => Array(n[i]).fill(e))), i = ri(0, 2); return NUM(`Đếm trong hình: có bao nhiêu ${E[i]}?`, n[i], `Đánh dấu từng hình đã đếm để không đếm sót: có ${n[i]} ${E[i]}.`, `<div class="emo-row">${all.map(x => `<span>${x}</span>`).join('')}</div>`, { inp: .3, min: 1 }); },
  ]);
  /** ôn tập hình học và đo lường: học kì 1 (chủ đề 7), cuối năm (chủ đề 16) */
  SK.m3_on7 = () => K([SK.m3_goc, SK.m3_tdiem, SK.m3_khoi, SK.m3_hinh, SK.circle, () => SK.m3_donvi({}), () => SK.m3_donvi({})]);
  SK.m3_on16 = () => K([SK.m3_cv, SK.m3_dt, SK.m3_cv, SK.m3_dt, SK.m3_goc, SK.m3_tdiem, SK.m3_khoi, () => SK.m3_donvi({})]);

  /* ================= LỚP 5 ================= */
  const HP = ['phần mười', 'phần trăm', 'phần nghìn'], HN = ['đơn vị', 'chục', 'trăm'];
  const readD = s => { const [a, b] = s.split(','); return readN(+a) + ' phẩy ' + (b[0] === '0' ? [...b].map(x => D[+x]).join(' ') : read3(+b)); };
  /** hàng, giá trị chữ số, đọc – viết số thập phân */
  SK.m5_stp = () => {
    const ds = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5), ni = ri(1, 2), nd = ri(2, 3), I = ds.slice(0, ni), P = ds.slice(2, 2 + nd), x = I.join('') + ',' + P.join('');
    const H = I.map((d, i) => [d, 'Hàng ' + HN[ni - 1 - i], ni - 1 - i]).concat(P.map((d, i) => [d, 'Hàng ' + HP[i], -1 - i])), t = ri(0, 3);
    if (t === 0) { const [d, h] = pick(H.slice(ni - 1)); return Q(`Trong số thập phân <b>${x}</b>, chữ số ${d} thuộc hàng nào?`, h, shuf(['Hàng đơn vị', 'Hàng phần mười', 'Hàng phần trăm', 'Hàng phần nghìn', 'Hàng chục'].filter(y => y !== h)), `Sau dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn. Chữ số ${d} ở ${h.toLowerCase()}.`); }
    if (t === 1) { const [d, h, e] = pick(H.slice(ni)), v = r6(d * 10 ** e); return Q(`Chữ số ${d} trong số <b>${x}</b> có giá trị là:`, f(v), [f(r6(v * 10)), f(r6(v / 10)), f(r6(v * 100))], `Chữ số ${d} ở ${h.toLowerCase()} nên có giá trị ${d}/${10 ** -e} = ${f(v)}.`); }
    if (t === 2) return Q(`Số thập phân <b>${x}</b> đọc là:`, cap1(readD(x)), [P.join('') + ',' + I.join(''), I.join('') + ',' + [...P].reverse().join(''), I.join('') + ',0' + P.slice(0, 2).join('')].map(s => cap1(readD(s))), `Đọc phần nguyên, đọc “phẩy”, rồi đọc phần thập phân: ${readD(x)}.`);
    const parts = P.map((d, i) => `${d} ${HP[i]}`).join(', '); return Q(`Số thập phân gồm ${ni > 1 ? `${I[0]} chục, ` : ''}${I[ni - 1]} đơn vị, ${parts} viết là:`, x, [I.join('') + ',' + [...P].reverse().join(''), I.join('') + ',0' + P.join(''), I.join('') + P[0] + ',' + P.slice(1).join('')], `Viết phần nguyên, dấu phẩy, rồi đến các chữ số hàng phần mười, phần trăm…: ${x}.`);
  };
  /** phân số thập phân */
  SK.m5_pstp = () => K([
    () => { const c = pick([10, 100, 1000]), n = pick([3, 7, 9, 11, 13, 17, 19, 21, 23]); return Q('Phân số nào là phân số thập phân?', fr(n, c), [fr(n, pick([12, 15, 30])), fr(c, 7), fr(ri(1, 9), pick([25, 40, 60]))], 'Phân số thập phân có mẫu số là 10; 100; 1.000; …'); },
    () => { const [b, k] = pick([[2, 5], [5, 2], [4, 25], [25, 4], [20, 5], [50, 2], [125, 8]]), a = ri(1, b - 1), m = b * k; return Q(`Phân số thập phân bằng ${fr(a, b)} là:`, fr(a * k, m), [fr(a, m), fr(a + k, m), fr(a * k + 1, m)], `Nhân cả tử số và mẫu số với ${k}: ${a}/${b} = ${a * k}/${m}.`); },
    () => { const p = pick([10, 100, 1000]), n = ri(1, p - 1), w = ri(1, 9); return Q(`Viết hỗn số ${w}${fr(n, p)} thành phân số thập phân:`, fr(w * p + n, p), [fr(w + n, p), fr(w * n, p), fr(w * p + n, p * 10)], `${w} = ${w * p}/${p}, nên tử số là ${w * p} + ${n} = ${w * p + n}.`); },
    () => { const p = pick([10, 100]), a = ri(1, p - 2), b = ri(a + 1, p - 1), sw = Math.random() < .5, L = fr(a, p), M = fr(b * 10, p * 10); return Q(`Điền dấu: ${sw ? M : L} … ${sw ? L : M}`, sw ? '>' : '<', ['>', '<', '='], `${b * 10}/${p * 10} = ${b}/${p}, mà ${a} < ${b}.`); },
  ]);
  /** so sánh số thập phân */
  SK.m5_ss = () => {
    const a = ri(1, 40), j = L => L.map(f).join('; '), t = ri(0, 4);
    if (t === 0) { const x = `${a},${ri(1, 9)}`, y = x + '0'.repeat(ri(1, 2)), fl = Math.random() < .5; return Q(`Điền dấu: <b>${fl ? y : x} … ${fl ? x : y}</b>`, '=', ['>', '<'], 'Viết thêm hoặc bỏ chữ số 0 ở tận cùng bên phải phần thập phân thì giá trị không đổi.'); }
    if (t === 1) { let x, y; do { x = r6(a + ri(1, 9) / 10); y = r6(a + ri(1, 99) / 100); } while (x === y); return Q(`Điền dấu: <b>${f(x)} … ${f(y)}</b>`, x > y ? '>' : '<', ['>', '<', '='], `Phần nguyên bằng nhau (${a}), so sánh hàng phần mười, rồi hàng phần trăm.`); }
    const S = new Set(); while (S.size < 4) S.add(pick([r6(a + ri(1, 9) / 10), r6(a + ri(1, 99) / 100), r6(a + ri(1, 999) / 1000)]));
    const up = [...S].sort((x, y) => x - y);
    if (t === 2) { const big = Math.random() < .5; return Q(`Số ${big ? 'lớn' : 'bé'} nhất trong các số ${j(shuf([...up]))} là:`, f(big ? up[3] : up[0]), up.map(f), `Xếp từ bé đến lớn: ${j(up)}.`); }
    if (t === 3) { const dn = Math.random() < .5, ok = dn ? [...up].reverse() : up, sw = (i, k) => { const b = [...ok]; [b[i], b[k]] = [b[k], b[i]]; return j(b); }; return Q(`Dãy số nào xếp theo thứ tự từ ${dn ? 'lớn đến bé' : 'bé đến lớn'}?`, j(ok), [sw(0, 1), sw(1, 2), sw(2, 3)], `So sánh phần nguyên, rồi lần lượt hàng phần mười, phần trăm, phần nghìn: ${j(ok)}.`); }
    const x = r6(a - ri(1, 9) / 10), y = r6(a + ri(1, 9) / 10); return NUM(`Tìm số tự nhiên x, biết ${f(x)} < x < ${f(y)}.`, a, `Số tự nhiên lớn hơn ${f(x)} và bé hơn ${f(y)} là ${a}.`, '', { w: [a - 1, a + 1], inp: .4 });
  };
  /** nhân, chia với 10, 100, 1000 hoặc 0,1; 0,01; 0,001 */
  SK.m5_p10 = () => {
    const k = ri(1, 3), nho = Math.random() < .5, p = nho ? r6(10 ** -k) : 10 ** k, m = Math.random() < .5, right = m !== nho, a = ri(101, 9999) / 100, c5 = x => +x.toFixed(5), r = c5(right ? a * 10 ** k : a / 10 ** k);
    return NUM(`${f(a)} ${m ? '×' : ':'} ${f(p)} = ?`, r, `${m ? 'Nhân' : 'Chia'} với ${f(p)}: chuyển dấu phẩy sang bên ${right ? 'phải' : 'trái'} ${k} chữ số${nho ? ` (giống ${m ? 'chia' : 'nhân'} với ${f(10 ** k)})` : ''}.`, '', { w: [c5(right ? a / 10 ** k : a * 10 ** k), c5(r * 10), c5(k > 1 ? r / 10 : r * 100)], inp: .4 });
  };
  /** máy tính cầm tay */
  SK.m5_mt = () => K([
    () => { const [q, c, w, e] = pick([['Muốn tắt máy tính cầm tay, em bấm phím nào?', 'OFF', ['ON/C', '=', '+'], 'OFF là tắt máy, ON là bật máy.'], ['Muốn bật máy tính cầm tay, em bấm phím nào?', 'ON/C', ['OFF', '=', '%'], 'ON là bật máy, OFF là tắt máy.'], ['Phím nào dùng để hiện kết quả của phép tính?', '=', ['+', 'OFF', '.'], 'Bấm phím = để máy hiện kết quả.'], ['Khi nhập số thập phân, dấu phẩy được bấm bằng phím nào?', '.', ['=', '%', '×'], 'Trên máy tính cầm tay, phím . thay cho dấu phẩy: số 3,5 bấm là 3 . 5']]); return Q(q, `Phím ${c}`, w.map(x => 'Phím ' + x), e); },
    () => { const a = ri(11, 99) / 10, b = ri(11, 99) / 10, [s, r] = pick([['+', a + b], ['×', a * b]]), key = x => String(x).split('').join(' '); return NUM(`Em bấm lần lượt các phím: <b>${key(a)} ${s} ${key(b)} =</b><br>Máy tính sẽ hiện kết quả của phép tính nào? Hãy ghi kết quả đó.`, +r.toFixed(2), `Phím . là dấu phẩy: ${f(a)} ${s} ${f(b)} = ${f(+r.toFixed(2))}.`, '', { inp: .4 }); },
    () => { const n = ri(4, 60) * 10, p = pick([5, 10, 15, 20, 25, 30, 40, 60, 75]); return Q(`Để tính ${p}% của ${n} trên máy tính cầm tay, em bấm lần lượt:`, `${n} × ${p} %`, [`${n} + ${p} %`, `${n} − ${p} %`, `${n} ÷ ${p} =`], `${p}% của ${n} là ${n} × ${p}%. Kết quả: ${f(n * p / 100)}.`); },
    () => { const b = pick([20, 25, 40, 50, 80]), a = ri(1, b - 1); return Q(`Để tìm tỉ số phần trăm của ${a} và ${b} trên máy tính cầm tay, em bấm lần lượt:`, `${a} ÷ ${b} %`, [`${b} ÷ ${a} %`, `${a} × ${b} %`, `${a} + ${b} %`], `Tỉ số phần trăm của ${a} và ${b} là ${a} : ${b} = ${f(r6(a / b * 100))}%.`); },
    () => { const a = ri(2, 9) * 100 + ri(-20, 20), b = ri(2, 9) * 10 + ri(-2, 2), A = Math.round(a / 100) * 100, B = Math.round(b / 10) * 10; return Q(`${nm()} dùng máy tính để tính ${a} × ${b}. Máy hiện ${f(a * b * 10)}. Em hãy ước lượng để kiểm tra kết quả đó.`, 'Kết quả sai, vì quá lớn so với ước lượng', ['Kết quả đúng, vì máy tính không bao giờ sai', 'Kết quả sai, vì quá bé so với ước lượng'], `Ước lượng: ${A} × ${B} = ${f(A * B)}. Có thể bạn đã bấm nhầm phím; kết quả đúng là ${f(a * b)}.`); },
  ]);
  /* hình khai triển */
  const net = (L, z = 24) => svgWrap(16 + z * (1 + Math.max(...L.map(p => p[0]))), 16 + z * (1 + Math.max(...L.map(p => p[1]))), L.map(([x, y, c]) => `<rect x="${8 + x * z}" y="${8 + y * z}" width="${z}" height="${z}" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/>` + (c ? T(8 + x * z + z / 2, 8 + y * z + z / 2 + 5, c, 14) : '')).join(''));
  const row = (i, j) => [[0, 1], [1, 1], [2, 1], [3, 1], [i, 0], [j, 2]];
  const BADNET = [[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 0]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]]];
  const HOP = () => svgWrap(200, 150, [[8, 50, 30, 50], [38, 50, 60, 50], [98, 50, 30, 50], [128, 50, 60, 50], [38, 20, 60, 30], [38, 100, 60, 30]].map(r => `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/>`).join(''));
  const TRU = () => svgWrap(150, 150, `<rect x="15" y="48" width="119" height="52" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/><circle cx="75" cy="29" r="19" fill="#fff3e0" stroke="#1565c0" stroke-width="2"/><circle cx="75" cy="119" r="19" fill="#fff3e0" stroke="#1565c0" stroke-width="2"/>`);
  SK.m5_kt = () => K([
    () => Q('Hình nào gấp được thành một hình lập phương?', net(row(ri(0, 3), ri(0, 3)), 18), sample(BADNET, 3).map(x => net(x, 18)), 'Bốn ô thành một dải tạo bốn mặt xung quanh, hai ô ở hai phía của dải tạo hai mặt đáy. Các hình còn lại khi gấp có hai mặt chồng lên nhau.'),
    () => { const L = shuf([...'ABCDEG']), op = { [L[0]]: L[2], [L[2]]: L[0], [L[1]]: L[3], [L[3]]: L[1], [L[4]]: L[5], [L[5]]: L[4] }, x = pick(L); return Q(`Gấp hình khai triển này thành hình lập phương. Mặt nào đối diện với mặt <b>${x}</b>?`, op[x], L.filter(c => c !== x && c !== op[x]), `Trong dải 4 ô, hai ô cách nhau một ô là hai mặt đối diện; hai ô ở hai phía của dải đối diện nhau. Vậy ${x} đối diện ${op[x]}.`, net(row(ri(0, 3), ri(0, 3)).map((p, k) => [...p, L[k]]), 32)); },
    () => { const [h, c, w, e] = pick([['hình lập phương', '6 hình vuông bằng nhau', ['4 hình vuông bằng nhau', '6 hình tam giác', '2 hình tròn và 1 hình chữ nhật'], 'Hình lập phương có 6 mặt là các hình vuông bằng nhau.'], ['hình trụ', '1 hình chữ nhật và 2 hình tròn bằng nhau', ['6 hình vuông bằng nhau', '1 hình chữ nhật và 1 hình tròn', '2 hình chữ nhật và 2 hình tròn'], 'Hai đáy là hai hình tròn bằng nhau, mặt xung quanh trải ra thành hình chữ nhật.'], ['hình hộp chữ nhật', '6 hình chữ nhật, từng cặp mặt đối diện bằng nhau', ['4 hình chữ nhật bằng nhau', '6 hình tam giác', '1 hình chữ nhật và 2 hình tròn'], 'Hình hộp chữ nhật có 6 mặt là hình chữ nhật, hai mặt đối diện bằng nhau.']]); return Q(`Hình khai triển của ${h} gồm:`, c, w, e); },
    () => Q('Hình dưới đây là hình khai triển của hình nào?', ...pick([['Hình trụ', ['Hình lập phương', 'Hình hộp chữ nhật', 'Hình cầu'], 'Hai hình tròn là hai đáy, hình chữ nhật là mặt xung quanh của hình trụ.', TRU()], ['Hình lập phương', ['Hình trụ', 'Hình cầu', 'Hình nón'], 'Hình gồm 6 hình vuông bằng nhau, gấp lại được hình lập phương.', net(row(ri(0, 3), ri(0, 3)))], ['Hình hộp chữ nhật', ['Hình trụ', 'Hình lập phương', 'Hình cầu'], 'Hình gồm 6 hình chữ nhật, từng cặp bằng nhau, gấp lại được hình hộp chữ nhật.', HOP()]])),
    () => { const a = ri(2, 9); return W(`Hình khai triển của một hình lập phương gồm 6 hình vuông cạnh ${a} cm. Tính diện tích của hình khai triển đó.`, 6 * a * a, 'cm²', [['Diện tích một hình vuông là:', `${a} × ${a} = ${a * a} (cm²)`], ['Diện tích hình khai triển là:', `${a * a} × 6 = ${6 * a * a} (cm²)`]], '', { w: [4 * a * a, 24 * a], art: net(row(1, 1)) }); },
    () => { const r = ri(2, 6); return W(`Một hình trụ có đáy là hình tròn bán kính ${r} cm. Khi trải mặt xung quanh ra ta được một hình chữ nhật có một cạnh bằng chu vi đáy. Cạnh đó dài bao nhiêu xăng-ti-mét? (π = 3,14)`, r6(6.28 * r), 'cm', [['Cạnh đó bằng chu vi hình tròn đáy:', `${r} × 2 × 3,14 = ${f(r6(6.28 * r))} (cm)`]], '', { w: [r6(3.14 * r), r6(3.14 * r * r)].filter(x => x !== r6(6.28 * r)), art: TRU() }); },
  ]);
  /** tỉ số của số lần lặp một sự kiện: đồng xu, xúc xắc, bóng, vòng quay */
  SK.m5_lap = () => {
    const n = pick([10, 20, 25, 30, 40, 50]), k = ri(2, n - 2), [q, e] = pick([['Tung một đồng xu', 'xuất hiện mặt sấp'], ['Gieo một con xúc xắc', 'xuất hiện mặt 6 chấm'], ['Lấy ngẫu nhiên một quả bóng trong hộp rồi bỏ lại, làm như vậy', 'lấy được quả bóng đỏ'], ['Quay vòng quay may mắn', 'kim dừng ở ô màu xanh'], ['Ném bóng vào rổ', 'bóng vào rổ']]), [a, b] = reduce(k, n);
    if (Math.random() < .3) return NUM(`${q} ${n} lần, có ${k} lần ${e}. Hỏi có bao nhiêu lần sự kiện đó không xảy ra?`, n - k, `${n} − ${k} = ${n - k} (lần).`, '', { u: 'lần', w: [k] });
    return Q(`${q} ${n} lần, có ${k} lần ${e}. Tỉ số của số lần sự kiện đó xảy ra và tổng số lần thực hiện là:`, fr(a, b), [fr(...reduce(n - k, n)), fr(...reduce(k, n - k)), fr(b, a), fr(1, n)], `Tỉ số: ${k} : ${n} = ${k}/${n}${a !== k ? ` = ${a}/${b}` : ''}.`);
  };
  /** ki-lô-mét vuông, héc-ta có tình huống */
  SK.m5_dv = () => K([
    () => { const [a, u] = pick([['Diện tích phòng học khoảng 48', 'm²'], ['Diện tích một tỉnh khoảng 5.000', 'km²'], ['Diện tích một khu rừng khoảng 150', 'ha'], ['Diện tích bìa quyển vở khoảng 4', 'dm²'], ['Diện tích một mặt cục tẩy khoảng 6', 'cm²']]), U = { 'm²': ['km²', 'ha', 'cm²'], 'km²': ['m²', 'dm²', 'cm²'], ha: ['m²', 'dm²', 'cm²'], 'dm²': ['km²', 'ha', 'm²'], 'cm²': ['m²', 'dm²', 'ha'] }[u]; return Q(`Chọn đơn vị thích hợp: ${a} …`, u, U, `${a} ${u} là hợp lí.`); },
    () => { const w = pick([200, 250, 400, 500]), l = w + 100 * ri(1, 6), h = l * w / 10000; return W(`Một khu đất hình chữ nhật có chiều dài ${l} m, chiều rộng ${w} m. Diện tích khu đất đó là bao nhiêu héc-ta?`, h, 'ha', [['Diện tích khu đất là:', `${l} × ${w} = ${l * w} (m²)`], ['Đổi:', `${l * w} m² = ${f(h)} ha`]], '1 ha = 10.000 m².', { w: [h * 10, r6(h / 10)] }); },
    () => { const a = ri(2, 9), b = ri(5, 95); return NUM(`${a} km² ${b} ha = ? ha`, a * 100 + b, `1 km² = 100 ha nên ${a} km² = ${a * 100} ha; ${a * 100} + ${b} = ${a * 100 + b} (ha).`, '', { u: 'ha', w: [a * 10 + b, a * 1000 + b] }); },
  ]);

  /* ================= THẺ TRỌNG TÂM ================= */
  Object.assign(SKILL_TIPS, {
    m3_so: [['Đọc và viết số từ hàng cao nhất đến hàng đơn vị; hàng không có đơn vị nào thì viết chữ số 0.', 'Số liền sau hơn 1 đơn vị, số liền trước kém 1 đơn vị.'], 'Quên viết chữ số 0 khi đọc có “linh” hoặc “không trăm”.'],
    m3_ss: [['Số có nhiều chữ số hơn thì lớn hơn.', 'Cùng số chữ số: so sánh từng cặp chữ số cùng hàng từ trái sang phải.'], 'Chỉ nhìn chữ số cuối để so sánh.'],
    m3_goc: [['Góc có một đỉnh và hai cạnh.', 'Dùng ê-ke để kiểm tra góc vuông.'], 'Thấy góc nằm nghiêng thì nghĩ là góc không vuông.'],
    m3_hinh: [['Hình tam giác có 3 đỉnh, 3 cạnh; hình tứ giác có 4 đỉnh, 4 cạnh.', 'Hình chữ nhật: 4 góc vuông, 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau. Hình vuông: 4 góc vuông, 4 cạnh bằng nhau.'], 'Đếm nhầm số cạnh khi hình nằm nghiêng.'],
    m3_ve: [['Com-pa vẽ đường tròn, ê-ke vẽ góc vuông.', 'Độ mở com-pa bằng bán kính đường tròn.'], 'Mở com-pa bằng đường kính thay vì bán kính.'],
    m3_khoi: [['Khối lập phương, khối hộp chữ nhật có 8 đỉnh, 6 mặt, 12 cạnh.', 'Mặt của khối lập phương là hình vuông.'], 'Chỉ đếm các mặt nhìn thấy trong hình.'],
    m3_tdiem: [['Trung điểm nằm giữa hai điểm và cách đều hai điểm đó.', 'Độ dài từ trung điểm đến mỗi đầu bằng một nửa đoạn thẳng.'], 'Thấy điểm nằm giữa đã vội nói là trung điểm.'],
    m3_on1: [['Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng.', '1 m = 10 dm = 100 cm; 1 dm = 10 cm.'], 'Cộng các số đo khác đơn vị mà không đổi.'],
    m3_on7: [['Góc vuông kiểm tra bằng ê-ke; trung điểm cách đều hai đầu.', '1 m = 1.000 mm; 1 kg = 1.000 g; 1 l = 1.000 ml.'], 'Nhầm đơn vị mi-li-lít với lít.'],
    m3_on16: [['Chu vi hình chữ nhật = (dài + rộng) × 2; chu vi hình vuông = cạnh × 4.', 'Diện tích hình chữ nhật = dài × rộng; diện tích hình vuông = cạnh × cạnh.'], 'Nhầm cách tính chu vi với diện tích.'],
    m3_cv: [['Chu vi hình tam giác, hình tứ giác = tổng độ dài các cạnh.', 'Chu vi hình chữ nhật = (dài + rộng) × 2; chu vi hình vuông = cạnh × 4.'], 'Quên nhân 2 khi tính chu vi hình chữ nhật.'],
    m3_dt: [['Diện tích hình chữ nhật = dài × rộng; diện tích hình vuông = cạnh × cạnh.', 'Đơn vị diện tích là cm².'], 'Tính nhầm sang chu vi.'],
    m3_lich: [['Một năm có 12 tháng. Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 hoặc 29 ngày.', 'Cứ sau 7 ngày thì thứ trong tuần lặp lại.'], 'Nghĩ tháng nào cũng có 30 ngày.'],
    m3_bang: [['Đọc tên hàng, tên cột trước khi đọc số trong bảng.', 'Khi kiểm đếm, đánh dấu từng vật đã đếm.'], 'Đọc nhầm sang cột bên cạnh.'],
    m5_stp: [['Sau dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn.', 'Đọc phần nguyên, đọc “phẩy”, rồi đọc phần thập phân.'], 'Nhầm hàng phần trăm với hàng trăm.'],
    m5_pstp: [['Phân số thập phân có mẫu số 10; 100; 1.000; …', 'Nhân (hoặc chia) cả tử số và mẫu số với cùng một số để có mẫu 10, 100, 1.000.'], 'Chỉ đổi mẫu số mà quên đổi tử số.'],
    m5_ss: [['So sánh phần nguyên trước, rồi hàng phần mười, phần trăm, phần nghìn.', 'Thêm chữ số 0 vào tận cùng phần thập phân thì số không đổi.'], 'Nghĩ số có nhiều chữ số hơn thì lớn hơn (3,25 và 3,4).'],
    m5_p10: [['Nhân với 10, 100, 1.000: chuyển dấu phẩy sang phải; chia thì sang trái.', 'Nhân với 0,1; 0,01; 0,001: chuyển dấu phẩy sang trái; chia thì sang phải.'], 'Nghĩ nhân lúc nào cũng làm số lớn lên.'],
    m5_mt: [['Phím . thay cho dấu phẩy; phím = cho kết quả; phím % để tính phần trăm.', 'Ước lượng trước để biết kết quả trên máy có hợp lí không.'], 'Bấm nhầm phím mà không kiểm tra lại.'],
    m5_kt: [['Hình lập phương trải ra 6 hình vuông bằng nhau; hình trụ trải ra 1 hình chữ nhật và 2 hình tròn.', 'Trong dải 4 ô, hai ô cách nhau một ô là hai mặt đối diện.'], 'Thấy đủ 6 hình vuông là nghĩ gấp được hình lập phương.'],
    m5_lap: [['Tỉ số = số lần sự kiện xảy ra : tổng số lần thực hiện.', 'Rút gọn tỉ số về phân số tối giản.'], 'Lấy số lần xảy ra chia cho số lần không xảy ra.'],
  });

  /* ================= LUẬT: tên bài → dạng ================= */
  const R = (g, re, ...skills) => ({ g1: g, g2: g, re, skills });
  const RT = (g, re, topic, ...skills) => ({ g1: g, g2: g, re, topic, skills });
  const ON = /Ôn tập hình học và đo lường/;
  MATH_RULES.unshift(
    RT(3, ON, /^Chủ đề 1:/, ['m3_on1'], ['convert', { kind: 'len', units: ['m', 'dm', 'cm'] }]),
    RT(3, ON, /^Chủ đề 7:/, ['m3_on7']),
    RT(3, ON, /^Chủ đề 16:/, ['m3_on16']),
    R(3, /trung điểm/, ['m3_tdiem'], ['midpoint']),
    R(3, /Góc, góc vuông/, ['m3_goc'], ['m3_goc'], ['angle', { deg: false }]),
    R(3, /vẽ góc vuông/, ['m3_ve'], ['m3_ve'], ['circle']),
    R(3, /Hình tam giác\. Hình tứ giác/, ['m3_hinh']),
    R(3, /Khối lập phương/, ['m3_khoi']),
    R(3, /^Mi-li-mét$/, ['convert', { kind: 'len', units: ['cm', 'mm'] }], ['convert', { kind: 'len', units: ['m', 'mm'] }], ['m3_donvi', { k: 'mm' }], ['m3_donvi', { k: 'mm' }]),
    R(3, /^Gam$/, ['convert', { kind: 'mass', units: ['kg', 'g'] }], ['measureWord', { kind: 'g' }], ['m3_donvi', { k: 'g' }], ['m3_donvi', { k: 'g' }]),
    R(3, /^Mi-li-lít$/, ['convert', { kind: 'vol' }], ['measureWord', { kind: 'ml' }], ['m3_donvi', { k: 'ml' }], ['m3_donvi', { k: 'ml' }]),
    R(3, /Nhiệt độ/, ['temp'], ['m3_nhiet']),
    R(3, /trải nghiệm với các đơn vị mi-li-mét/, ['convert', { kind: 'len', units: ['m', 'mm'] }], ['m3_donvi', {}], ['m3_donvi', {}], ['m3_nhiet'], ['temp']),
    R(3, /Ôn tập các số đến 1000/, ['place3', { digits: 3 }], ['m3_so', { digits: 3 }], ['m3_ss', { digits: 3 }]),
    R(3, /bốn chữ số\. Số 10000/, ['place3', { digits: 4 }], ['m3_so', { digits: 4 }]),
    R(3, /^So sánh các số trong phạm vi 10000$/, ['m3_ss', { digits: 4 }]),
    R(3, /năm chữ số\. Số 100000/, ['place3', { digits: 5 }], ['m3_so', { digits: 5 }]),
    R(3, /^So sánh các số trong phạm vi 100000$/, ['m3_ss', { digits: 5 }]),
    R(3, /Ôn tập các số trong phạm vi 10000, 100000/, ['place3', { digits: 5 }], ['m3_so', { digits: 5 }], ['m3_ss', { digits: 5 }], ['m3_ss', { digits: 4 }], ['round', { to: [1000, 10000], max: 99999 }]),
    R(3, /Chu vi hình tam giác/, ['perimeter', {}], ['m3_cv'], ['m3_cv']),
    R(3, /Diện tích hình chữ nhật/, ['area', { g3: true }], ['m3_dt'], ['m3_dt']),
    R(3, /^Xem đồng hồ/, ['clock', { step: 1 }], ['m3_lich'], ['dayHour']),
    R(3, /xem đồng hồ, xem lịch/, ['clock', { step: 1 }], ['m3_lich']),
    R(3, /^Ôn tập bảng số liệu/, ['m3_bang'], ['chance']),
    R(3, /[Bb]ảng số liệu/, ['m3_bang']),

    R(5, /Khái niệm số thập phân/, ['m5_stp'], ['m5_stp'], ['decRead'], ['decFrac']),
    R(5, /^Phân số thập phân/, ['m5_pstp']),
    R(5, /So sánh các số thập phân/, ['m5_ss']),
    R(5, /Ôn tập số thập phân/, ['m5_ss'], ['m5_stp'], ['decRound'], ['decUnit']),
    R(5, /với 10, 100/, ['m5_p10']),
    R(5, /[Mm]áy tính cầm tay/, ['m5_mt']),
    R(5, /Hình khai triển/, ['m5_kt']),
    R(5, /Ki-lô-mét vuông\. Héc-ta/, ['convert', { kind: 'area', units: ['km²', 'ha', 'm²'] }], ['m5_dv']),
    R(5, /Các đơn vị đo diện tích/, ['convert', { kind: 'area', units: ['km²', 'ha', 'm²', 'dm²', 'cm²'] }], ['m5_dv']),
    R(5, /lặp một sự kiện/, ['m5_lap']),
    R(5, /thống kê và xác suất/, ['m5_lap'], ['chart', { kind: 'pie' }], ['chart', { kind: 'bar' }]),
    R(5, /Ôn tập số tự nhiên, phân số, số thập phân/, ['m5_ss'], ['m5_stp'], ['fracCompare'], ['bigCompare', { digits: 6 }]),
  );
})();

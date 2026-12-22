/* PandaSchool – bổ sung Toán: các dạng bài còn thiếu & gán bài chính xác hơn theo mục lục KNTT.
   Nạp sau math.js: các kỹ năng trùng tên ở đây sẽ thay bản cũ; quy tắc ở đây được ưu tiên trước. */
'use strict';
const sgn = v => v >= 0 ? `+ ${v}` : `− ${-v}`;
const par = v => v < 0 ? `(${fmt(v)})` : fmt(v);
/** đa thức từ hệ số (bậc cao → thấp) thành chuỗi */
function polyStr(cs, v = 'x') {
  const n = cs.length - 1; let s = '';
  cs.forEach((c, i) => {
    if (!c) return; const p = n - i, a = Math.abs(c);
    const term = (a === 1 && p ? '' : fmt(a)) + (p ? v + (p > 1 ? `<sup>${p}</sup>` : '') : '');
    s += s ? (c < 0 ? ' − ' : ' + ') + term : (c < 0 ? '−' : '') + term;
  });
  return s || '0';
}
const ANIMALS = ['🐱', '🐶', '🐰', '🐻', '🐼', '🦊', '🐸', '🐵', '🐔', '🐷'];

/* ---------- lớp 1–2 ---------- */
SK.position = () => {
  const t = ri(0, 2), A = sample(ANIMALS, 3);
  if (t === 0) { const k = ri(0, 2), nm = ['bên trái', 'ở giữa', 'bên phải'][k]; return Q(`Con vật nào đứng <b>${nm}</b>?`, A[k], A, `Nhìn hàng từ trái sang phải: ${A.join(' ')}. Con ${nm} là ${A[k]}.`, `<div class="emo-row" style="font-size:44px">${A.join(' ')}</div>`); }
  if (t === 1) { const ask = ri(0, 1); return Q(`Con vật nào ở <b>bên ${ask ? 'phải' : 'trái'}</b> của ${A[1]}?`, A[ask ? 2 : 0], A, `${A[0]} ở bên trái, ${A[2]} ở bên phải ${A[1]}.`, `<div class="emo-row" style="font-size:44px">${A.join(' ')}</div>`); }
  const up = ri(0, 1); return Q(`Con vật nào ở <b>${up ? 'trên' : 'dưới'}</b> cái bàn?`, up ? A[0] : A[1], [A[0], A[1], A[2]], `${A[0]} ở trên bàn, ${A[1]} ở dưới bàn.`, `<div style="text-align:center;font-size:40px;line-height:1.05">${A[0]}<br>▬▬▬▬<br>${A[1]}</div>`);
};
SK.longer = () => {
  const C = sample([['đỏ', '#ef5350'], ['xanh', '#42a5f5'], ['vàng', '#ffca28'], ['tím', '#ab47bc']], 3), L = sample([4, 5, 6, 7, 8, 9, 10], 3), t = ri(0, 2);
  const art = svgWrap(260, 110, C.map((c, i) => `<rect x="10" y="${10 + i * 34}" width="${L[i] * 22}" height="20" rx="8" fill="${c[1]}"/>`).join(''));
  if (t === 0) { const i = L.indexOf(Math.max(...L)); return Q('Băng giấy màu nào <b>dài nhất</b>?', 'Màu ' + C[i][0], C.map(c => 'Màu ' + c[0]), 'So các băng giấy khi đặt thẳng đầu bên trái: băng nhô ra xa nhất là dài nhất.', art); }
  if (t === 1) { const i = L.indexOf(Math.min(...L)); return Q('Băng giấy màu nào <b>ngắn nhất</b>?', 'Màu ' + C[i][0], C.map(c => 'Màu ' + c[0]), 'Băng giấy ngắn nhất là băng ngắn hơn cả hai băng còn lại.', art); }
  const a = ri(5, 15), b = ri(5, 15); if (a === b) return SK.longer(); const n1 = pick(NAMES), n2 = pick(NAMES.filter(x => x !== n1));
  return Q(`Bút chì của ${n1} dài ${a} cm, bút chì của ${n2} dài ${b} cm. Bút chì của ai dài hơn?`, a > b ? n1 : n2, [n1, n2, 'Dài bằng nhau'], `${Math.max(a, b)} cm > ${Math.min(a, b)} cm.`);
};
SK.measureWord = ({ kind = 'kg' }) => {
  const U = { kg: ['bao gạo', 'kg', 'nặng', 'ki-lô-gam'], l: ['can nước', 'l', 'chứa', 'lít'], cm: ['sợi dây', 'cm', 'dài', 'xăng-ti-mét'], g: ['gói kẹo', 'g', 'nặng', 'gam'], ml: ['chai sữa', 'ml', 'chứa', 'mi-li-lít'] }[kind] || ['bao gạo', 'kg', 'nặng', 'ki-lô-gam'];
  const st = { g: 50, ml: 50, l: 1, kg: 1, cm: 1 }[kind] || 1, a = st * (st > 1 ? ri(3, 12) : ri(5, 60)), b = st * ri(1, a / st - 1), t = ri(0, 2);
  if (t === 0) return NUM(`${U[0][0].toUpperCase() + U[0].slice(1)} thứ nhất ${U[2]} ${a} ${U[1]}, ${U[0]} thứ hai ${U[2]} ${b} ${U[1]}. Cả hai ${U[2]} bao nhiêu ${U[3]}?`, a + b, BG([[`Cả hai ${U[0]} ${U[2]} số ${U[3]} là:`, `${a} + ${b} = ${a + b} (${U[1]})`]], `${a + b} ${U[1]}`), '', { u: U[1] });
  if (t === 1) return NUM(`Có ${a} ${U[1]}, đã dùng hết ${b} ${U[1]}. Hỏi còn lại bao nhiêu ${U[3]}?`, a - b, BG([[`Số ${U[3]} còn lại là:`, `${a} − ${b} = ${a - b} (${U[1]})`]], `${a - b} ${U[1]}`), '', { u: U[1] });
  return NUM(`${a} ${U[1]} + ${b} ${U[1]} = ?`, a + b, `Cộng các số đo rồi viết đơn vị: ${a + b} ${U[1]}`, '', { u: U[1] });
};
SK.wordAdd = ({ max = 100, mode = 'any' }) => {
  const n1 = pick(NAMES), n2 = pick(NAMES.filter(x => x !== n1)), o = pick(ITEMS), hi = Math.max(10, max / 2 | 0);
  const t = mode === 'join' ? ri(0, 1) : mode === 'cmp' ? ri(2, 3) : ri(0, 3);
  const a = ri(Math.min(5, hi - 1), hi), b = ri(2, Math.min(a - 1, hi));
  if (t === 0) return NUM(`${n1} có ${a} ${o}, mẹ cho thêm ${b} ${o}. Hỏi ${n1} có tất cả bao nhiêu ${o}?`, a + b, BG([[`${n1} có tất cả số ${o} là:`, `${a} + ${b} = ${a + b} (${o})`]], `${a + b} ${o}`, 'Thêm vào thì làm phép cộng.'));
  if (t === 1) return NUM(`${n1} có ${a} ${o}, ${n1} cho bạn ${b} ${o}. Hỏi ${n1} còn lại bao nhiêu ${o}?`, a - b, BG([[`${n1} còn lại số ${o} là:`, `${a} − ${b} = ${a - b} (${o})`]], `${a - b} ${o}`, 'Bớt đi thì làm phép trừ.'));
  if (t === 2) return NUM(`${n1} có ${a} ${o}. ${n2} có nhiều hơn ${n1} ${b} ${o}. Hỏi ${n2} có bao nhiêu ${o}?`, a + b, BG([[`${n2} có số ${o} là:`, `${a} + ${b} = ${a + b} (${o})`]], `${a + b} ${o}`, '“Nhiều hơn” thì làm phép cộng.'));
  return NUM(`${n1} có ${a} ${o}. ${n2} có ít hơn ${n1} ${b} ${o}. Hỏi ${n2} có bao nhiêu ${o}?`, a - b, BG([[`${n2} có số ${o} là:`, `${a} − ${b} = ${a - b} (${o})`]], `${a - b} ${o}`, '“Ít hơn” thì làm phép trừ.'));
};
SK.mulTerms = ({ op }) => {
  const mul = op === 'mul' || (op !== 'div' && Math.random() < .5);
  if (mul) { const a = ri(2, 9), b = ri(2, 9), k = ri(0, 2), nm = ['thừa số', 'thừa số', 'tích']; if (a === b) return SK.mulTerms({ op }); return Q(`Trong phép nhân <b>${a} × ${b} = ${a * b}</b>, số <b>${[a, b, a * b][k]}</b> gọi là gì?`, nm[k], ['thừa số', 'tích', 'thương', 'số chia'], 'Thừa số × Thừa số = Tích'); }
  const b = ri(2, 9), c = ri(2, 9), k = ri(0, 2), nm = ['số bị chia', 'số chia', 'thương']; if (b === c) return SK.mulTerms({ op }); return Q(`Trong phép chia <b>${b * c} : ${b} = ${c}</b>, số <b>${[b * c, b, c][k]}</b> gọi là gì?`, nm[k], ['số bị chia', 'số chia', 'thương', 'tích'], 'Số bị chia : Số chia = Thương');
};

/* ---------- lớp 3–5 ---------- */
SK.timesUp = ({ op = 'any' }) => {
  const a = ri(2, 12), k = ri(2, 9), n1 = pick(NAMES);
  const t = op === 'up' ? ri(0, 1) : op === 'down' ? ri(2, 3) : op === 'cmp' ? 4 : ri(0, 4);
  if (t === 0) return NUM(`Gấp <b>${a}</b> lên <b>${k}</b> lần được bao nhiêu?`, a * k, `Gấp lên ${k} lần thì nhân với ${k}: ${a} × ${k} = ${a * k}`, '', { min: 1, w: [a + k] });
  if (t === 1) return NUM(`${n1} có ${a} viên bi, anh của ${n1} có số bi gấp ${k} lần. Hỏi anh có bao nhiêu viên bi?`, a * k, BG([['Anh có số viên bi là:', `${a} × ${k} = ${a * k} (viên bi)`]], `${a * k} viên bi`, `Gấp một số lên ${k} lần thì nhân số đó với ${k}.`), '', { min: 1, w: [a + k] });
  if (t === 2) return NUM(`Giảm <b>${a * k}</b> đi <b>${k}</b> lần được bao nhiêu?`, a, `Giảm đi ${k} lần thì chia cho ${k}: ${a * k} : ${k} = ${a}`, '', { min: 1, w: [a * k - k] });
  if (t === 3) return NUM(`Một cửa hàng có ${a * k} kg đường, sau một tuần số đường giảm đi ${k} lần. Hỏi cửa hàng còn bao nhiêu ki-lô-gam đường?`, a, BG([['Cửa hàng còn lại số ki-lô-gam đường là:', `${a * k} : ${k} = ${a} (kg)`]], `${a} kg đường`, `Giảm một số đi ${k} lần thì chia số đó cho ${k}.`), '', { min: 1, w: [a * k - k] });
  return NUM(`Có ${a * k} quả cam và ${a} quả táo. Số cam gấp mấy lần số táo?`, k, BG([['Số cam gấp số táo số lần là:', `${a * k} : ${a} = ${k} (lần)`]], `${k} lần`, 'Muốn biết số lớn gấp mấy lần số bé, lấy số lớn chia cho số bé.'), '', { min: 1 });
};
SK.perpPar = () => {
  const t = ri(0, 3), art = svgWrap(220, 130, `<rect x="40" y="25" width="140" height="80" fill="#e8f5e9" stroke="#2e7d32" stroke-width="4"/>${T(30, 22, 'A')}${T(192, 22, 'B')}${T(192, 122, 'C')}${T(30, 122, 'D')}`);
  if (t === 0) { const [s, ok] = pick([['AB', ['AD', 'BC']], ['BC', ['AB', 'DC']], ['DC', ['AD', 'BC']], ['AD', ['AB', 'DC']]]); const all = ['AB', 'BC', 'DC', 'AD'].filter(x => x !== s); const c = pick(ok); return Q(`Trong hình chữ nhật ABCD, cạnh <b>${s}</b> vuông góc với cạnh nào?`, c, all, `Hai cạnh cạnh nhau của hình chữ nhật vuông góc với nhau; ${s} vuông góc với ${ok.join(' và ')}.`, art); }
  if (t === 1) { const [s, ok] = pick([['AB', 'DC'], ['DC', 'AB'], ['AD', 'BC'], ['BC', 'AD']]); const all = ['AB', 'BC', 'DC', 'AD'].filter(x => x !== s); return Q(`Trong hình chữ nhật ABCD, cạnh <b>${s}</b> song song với cạnh nào?`, ok, all, `Các cạnh đối diện của hình chữ nhật song song với nhau: ${s} // ${ok}.`, art); }
  if (t === 2) return Q('Hai đường thẳng vuông góc với nhau tạo thành mấy góc vuông?', '4 góc vuông', ['1 góc vuông', '2 góc vuông', '3 góc vuông'], 'Hai đường thẳng vuông góc cắt nhau tạo thành 4 góc vuông chung đỉnh.');
  return Q('Hai đường thẳng song song thì:', 'không bao giờ cắt nhau', ['cắt nhau tại 1 điểm', 'tạo thành 4 góc vuông', 'cắt nhau tại 2 điểm'], 'Hai đường thẳng song song kéo dài mãi cũng không cắt nhau.');
};
SK.estimate = () => {
  const t = ri(0, 2), r100 = n => Math.round(n / 100) * 100, r1000 = n => Math.round(n / 1000) * 1000;
  if (t === 0) { const a = ri(120, 880), b = ri(120, 880); return Q(`Ước lượng: <b>${a} + ${b}</b> khoảng bao nhiêu?`, fmt(r100(a) + r100(b)), [r100(a) + r100(b) + 100, r100(a) + r100(b) - 100, r100(a) + r100(b) + 200].map(fmt), `Làm tròn đến hàng trăm: ${a} ≈ ${r100(a)}, ${b} ≈ ${r100(b)}. ${r100(a)} + ${r100(b)} = ${r100(a) + r100(b)}`); }
  if (t === 1) { const a = ri(2100, 9800), b = ri(1100, a - 900); return Q(`Ước lượng: <b>${fmt(a)} − ${fmt(b)}</b> khoảng bao nhiêu?`, fmt(r1000(a) - r1000(b)), [r1000(a) - r1000(b) + 1000, Math.abs(r1000(a) - r1000(b) - 1000) || 2000, r1000(a) + r1000(b)].map(fmt), `Làm tròn đến hàng nghìn: ${fmt(a)} ≈ ${fmt(r1000(a))}, ${fmt(b)} ≈ ${fmt(r1000(b))}.`); }
  const a = ri(21, 89), b = ri(3, 9), ra = Math.round(a / 10) * 10; return Q(`Ước lượng: <b>${a} × ${b}</b> khoảng bao nhiêu?`, fmt(ra * b), [ra * b + 10 * b, Math.abs(ra * b - 10 * b), ra + b].map(fmt), `${a} ≈ ${ra}; ${ra} × ${b} = ${ra * b}`);
};
SK.cubeCount = () => {
  const a = ri(2, 6), b = ri(2, 5), c = ri(1, 4);
  return NUM(`Một hình hộp chữ nhật được xếp bởi các hình lập phương nhỏ cạnh 1 cm: mỗi lớp có ${a} hàng, mỗi hàng ${b} hình, xếp ${c} lớp. Thể tích hình hộp là bao nhiêu xăng-ti-mét khối?`, a * b * c, `Mỗi lớp: ${a} × ${b} = ${a * b} hình. ${c} lớp: ${a * b} × ${c} = ${a * b * c} hình. Mỗi hình 1 cm³ nên thể tích là ${a * b * c} cm³.`, solidSVG('khối hộp chữ nhật'), { u: 'cm³', w: [a + b + c] });
};
SK.percentOf = ({ mode = 'any' }) => {
  const t = mode === 'ratio' ? 0 : mode === 'val' ? ri(1, 2) : ri(0, 2);
  if (t === 0) { const b = pick([20, 25, 40, 50, 80]), a = ri(1, b); const p = +(a / b * 100).toFixed(2); return NUM(`Tìm tỉ số phần trăm của ${a} và ${b}.`, p, `${a} : ${b} = ${fmt(a / b)} = ${fmt(p)}%`, '', { u: '%' }); }
  if (t === 1) { const p = pick([10, 20, 25, 30, 40, 50, 75]), n = ri(2, 30) * 4 * (p % 25 ? 5 : 1); return NUM(`Tìm ${p}% của ${n}.`, n * p / 100, `${n} × ${p} : 100 = ${fmt(n * p / 100)}`, '', { inp: .4 }); }
  const tot = ri(2, 9) * 10, p = pick([10, 20, 30, 40, 50, 60]); return NUM(`Lớp có ${tot} học sinh, trong đó ${p}% là học sinh giỏi. Hỏi lớp có bao nhiêu học sinh giỏi?`, tot * p / 100, BG([['Lớp có số học sinh giỏi là:', `${tot} × ${p} : 100 = ${tot * p / 100} (học sinh)`]], `${tot * p / 100} học sinh giỏi`, 'Tìm p% của một số: lấy số đó nhân với p rồi chia cho 100.'), '', { u: 'học sinh' });
};
function pieSVG(labels, pcts) {
  const cols = ['#66bb6a', '#ffca28', '#42a5f5', '#ef5350', '#ab47bc']; let a0 = -Math.PI / 2, s = '';
  pcts.forEach((p, i) => { const a1 = a0 + p / 100 * 2 * Math.PI, big = p > 50 ? 1 : 0; s += `<path d="M90 90 L${90 + 80 * Math.cos(a0)} ${90 + 80 * Math.sin(a0)} A80 80 0 ${big} 1 ${90 + 80 * Math.cos(a1)} ${90 + 80 * Math.sin(a1)} Z" fill="${cols[i]}" stroke="#fff" stroke-width="2"/>`; const am = (a0 + a1) / 2; s += T(90 + 52 * Math.cos(am), 95 + 52 * Math.sin(am), p + '%', 13, 'middle', '#fff'); a0 = a1; });
  s += labels.map((l, i) => `<rect x="190" y="${30 + i * 26}" width="16" height="16" fill="${cols[i]}"/>` + T(212, 43 + i * 26, l, 13, 'start')).join('');
  return svgWrap(320, 180, s);
}
function lineSVG(labels, vals) {
  const W = 300, H = 170, mx = Math.max(...vals) * 1.2, dx = (W - 60) / (labels.length - 1);
  const pts = vals.map((v, i) => [40 + i * dx, H - 30 - v / mx * (H - 50)]);
  return svgWrap(W, H, `<line x1="30" y1="10" x2="30" y2="${H - 30}" stroke="#555"/><line x1="30" y1="${H - 30}" x2="${W}" y2="${H - 30}" stroke="#555"/><polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#e53935" stroke-width="3"/>` + pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#e53935"/>` + T(p[0], p[1] - 8, vals[i], 12) + T(p[0], H - 12, labels[i], 12)).join(''));
}
const _chart = SK.chart;
SK.chart = ({ kind = 'bar' }) => {
  if (kind === 'pie') {
    const labels = sample(['Bóng đá', 'Cầu lông', 'Bơi', 'Cờ vua', 'Đá cầu'], 4), pcts = pick([[40, 25, 20, 15], [35, 30, 25, 10], [50, 20, 20, 10], [30, 30, 25, 15], [45, 25, 15, 15]]), tot = pick([40, 60, 80, 120, 200]), t = ri(0, 2);
    const art = pieSVG(labels, pcts);
    if (t === 0) { const mx = Math.max(...pcts), i = pcts.indexOf(mx); return Q('Theo biểu đồ, môn thể thao nào được yêu thích nhất?', labels[i], labels, `${labels[i]} chiếm ${mx}% – lớn nhất.`, art); }
    if (t === 1) { const i = ri(0, 3); return NUM(`Lớp khảo sát ${tot} bạn. Theo biểu đồ, có bao nhiêu bạn thích ${labels[i]}?`, tot * pcts[i] / 100, BG([[`Số bạn thích ${labels[i]} là:`, `${tot} × ${pcts[i]} : 100 = ${tot * pcts[i] / 100} (bạn)`]], `${tot * pcts[i] / 100} bạn`, `${labels[i]} chiếm ${pcts[i]}% số bạn được khảo sát.`), art, { u: 'bạn' }); }
    const i = ri(0, 3); return NUM(`Theo biểu đồ, ${labels[i]} chiếm bao nhiêu phần trăm?`, pcts[i], `Đọc trên phần hình quạt của ${labels[i]}.`, art, { u: '%', inp: 0 });
  }
  if (kind === 'line') {
    const labels = ['T2', 'T3', 'T4', 'T5', 'T6'], vals = labels.map(() => ri(18, 35)), t = ri(0, 2), art = lineSVG(labels, vals);
    if (t === 0) { const mx = Math.max(...vals), i = vals.indexOf(mx); return Q('Biểu đồ cho biết nhiệt độ (°C) các ngày trong tuần. Ngày nào nóng nhất?', labels[i], labels, `${labels[i]}: ${mx} °C – cao nhất.`, art); }
    if (t === 1) { const i = ri(0, 3); return NUM(`Nhiệt độ ngày ${labels[i + 1]} so với ngày ${labels[i]} thay đổi bao nhiêu độ C (tăng ghi số dương, giảm ghi số âm)?`, vals[i + 1] - vals[i], `${vals[i + 1]} − ${vals[i]} = ${vals[i + 1] - vals[i]}`, art, { min: -99, inp: .2 }); }
    const i = ri(0, 4); return NUM(`Nhiệt độ ngày ${labels[i]} là bao nhiêu độ C?`, vals[i], 'Đọc giá trị tại điểm của ngày đó.', art, { u: '°C', inp: 0 });
  }
  if (kind === 'double') {
    const labels = ['6A', '6B', '6C'], boys = labels.map(() => ri(12, 22)), girls = labels.map(() => ri(12, 22)), i = ri(0, 2);
    const art = tableHTML(['Lớp', 'Nam', 'Nữ'], labels.map((l, k) => [l, boys[k], girls[k]]));
    if (Math.random() < .5) return NUM(`Theo bảng (biểu đồ cột kép), lớp ${labels[i]} có tất cả bao nhiêu học sinh?`, boys[i] + girls[i], `${boys[i]} + ${girls[i]} = ${boys[i] + girls[i]}`, art);
    return NUM(`Cả ba lớp có tất cả bao nhiêu học sinh nữ?`, girls.reduce((a, b) => a + b), girls.join(' + ') + ' = ' + girls.reduce((a, b) => a + b), art);
  }
  return _chart({ kind });
};
SK.dataType = () => {
  const NUMS = ['Chiều cao (cm) của các bạn trong lớp', 'Số anh chị em của mỗi bạn', 'Điểm kiểm tra môn Toán', 'Cân nặng (kg) của các bạn', 'Số quyển sách mỗi bạn đã đọc'];
  const TXT = ['Màu sắc yêu thích của các bạn', 'Môn thể thao yêu thích', 'Nơi sinh của các bạn', 'Loại quả yêu thích', 'Phương tiện đến trường'];
  if (Math.random() < .5) return Q('Dữ liệu nào dưới đây là <b>số liệu</b>?', pick(NUMS), sample(TXT, 3), 'Số liệu là dữ liệu được biểu diễn bằng các con số.');
  return Q('Dữ liệu nào dưới đây <b>không phải là số liệu</b>?', pick(TXT), sample(NUMS, 3), 'Dữ liệu không phải số liệu là dữ liệu dạng chữ (tên, màu sắc, loại…).');
};

/* ---------- lớp 6 ---------- */
SK.symmetry = ({ center = false }) => {
  const t = ri(0, 2);
  if (!center && t === 0) return Q('Chữ cái in hoa nào có <b>trục đối xứng</b>?', pick(['A', 'H', 'M', 'O', 'T', 'U', 'V', 'X', 'Y', 'E', 'B']), sample(['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z', 'Q'], 3), 'Gấp đôi chữ theo một đường thẳng, hai nửa trùng khít thì đường đó là trục đối xứng.');
  if (center && t === 0) return Q('Chữ cái in hoa nào có <b>tâm đối xứng</b>?', pick(['H', 'I', 'N', 'O', 'S', 'X', 'Z']), sample(['A', 'E', 'F', 'K', 'L', 'T', 'U', 'V', 'Y'], 3), 'Quay hình nửa vòng (180°) quanh tâm mà hình trùng với chính nó thì hình có tâm đối xứng.');
  const SH = [['hình vuông', 4, 1], ['hình chữ nhật', 2, 1], ['hình tam giác đều', 3, 0], ['hình lục giác đều', 6, 1], ['hình thoi', 2, 1], ['hình thang cân', 1, 0], ['hình bình hành', 0, 1]];
  if (!center) { const [n, k] = pick(SH.filter(s => s[1] > 0)); return Q(`<b>${n[0].toUpperCase() + n.slice(1)}</b> có bao nhiêu trục đối xứng?`, String(k), ['0', '1', '2', '3', '4', '6'], `${n} có ${k} trục đối xứng.`); }
  const yes = SH.filter(s => s[2]), no = SH.filter(s => !s[2]);
  return Q('Hình nào dưới đây <b>có tâm đối xứng</b>?', pick(yes)[0], [...no.map(s => s[0]), 'hình tròn khuyết'].slice(0, 3), 'Hình vuông, chữ nhật, thoi, bình hành, lục giác đều có tâm đối xứng là giao điểm hai đường chéo; tam giác đều và thang cân không có.');
};
SK.pointLine = () => {
  const t = ri(0, 3);
  if (t === 0) return Q('Qua hai điểm phân biệt, ta vẽ được bao nhiêu đường thẳng?', 'Một và chỉ một', ['Hai', 'Vô số', 'Không vẽ được'], 'Có một và chỉ một đường thẳng đi qua hai điểm phân biệt.');
  if (t === 1) { const n = ri(4, 8); return NUM(`Cho ${n} điểm, trong đó không có ba điểm nào thẳng hàng. Vẽ đường thẳng đi qua từng cặp điểm. Có tất cả bao nhiêu đường thẳng?`, n * (n - 1) / 2, `Mỗi điểm nối với ${n - 1} điểm còn lại: ${n} × ${n - 1} = ${n * (n - 1)}; mỗi đường được đếm 2 lần nên có ${n * (n - 1)} : 2 = ${n * (n - 1) / 2} đường.`, '', { w: [n * (n - 1)] }); }
  if (t === 2) { const a = ri(2, 9), b = ri(2, 9); return NUM(`Điểm M nằm giữa hai điểm A và B. Biết AM = ${a} cm, MB = ${b} cm. Tính AB.`, a + b, `M nằm giữa A và B nên AB = AM + MB = ${a} + ${b} = ${a + b} cm`, svgWrap(260, 50, `<line x1="20" y1="25" x2="240" y2="25" stroke="#2e7d32" stroke-width="4"/>${T(20, 45, 'A')}${T(20 + 220 * a / (a + b), 45, 'M')}${T(240, 45, 'B')}`), { u: 'cm', w: [Math.abs(a - b)] }); }
  const n = ri(2, 5); return NUM(`Trên một đường thẳng lấy ${n} điểm phân biệt. Có bao nhiêu tia có gốc là một trong các điểm đó (nằm trên đường thẳng)?`, 2 * n, `Mỗi điểm là gốc của 2 tia đối nhau: ${n} × 2 = ${2 * n} tia.`, '', { w: [n] });
};
SK.intDiv = () => {
  const n = pick([4, 6, 8, 9, 10, 12, 15, 16, 18, 20]), d = []; for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i);
  if (Math.random() < .5) return NUM(`Số <b>${n}</b> có bao nhiêu ước nguyên?`, d.length * 2, `Ước tự nhiên của ${n}: ${d.join('; ')} (${d.length} ước). Mỗi ước có thêm số đối nên có ${d.length * 2} ước nguyên.`, '', { w: [d.length] });
  const k = ri(2, 9), m = ri(-12, 12) || 5; return Q(`Số nào là bội của <b>${k}</b>?`, fmt(k * m), [k * m + 1, k * m - 1, k * m + (k > 2 ? 2 : 3)].map(fmt), `${fmt(k * m)} = ${k} · ${par(m)} nên là bội của ${k}.`);
};

/* ---------- lớp 7 ---------- */
SK.rationalSet = () => {
  const t = ri(0, 2), a = ri(1, 9), b = ri(2, 9);
  if (t === 0) return Q(`Số đối của <b>−${fr(a, b)}</b> là:`, fr(a, b), [`−${fr(a, b)}`, fr(b, a), `−${fr(b, a)}`], 'Số đối của −x là x.');
  if (t === 1) { const c = ri(1, 9), d = ri(2, 9); if (a * d === c * b) return SK.rationalSet(); const s = -a * d > -c * b ? '>' : '<'; return Q(`So sánh: −${fr(a, b)} … −${fr(c, d)}`, s, ['>', '<', '='], `Với hai số âm, số nào có giá trị tuyệt đối lớn hơn thì nhỏ hơn. ${fr(a, b)} ${a * d > c * b ? '>' : '<'} ${fr(c, d)} nên −${fr(a, b)} ${s} −${fr(c, d)}.`); }
  if (a === b) return SK.rationalSet(); const k = ri(2, 4); return Q(`Phân số nào biểu diễn cùng số hữu tỉ với ${fr(a, b)}?`, fr(a * k, b * k), [fr(a + k, b + k), fr(a * k, b), fr(b, a)].filter(x => x !== fr(a * k, b * k)), `Nhân cả tử và mẫu với ${k}: ${fr(a, b)} = ${fr(a * k, b * k)}`);
};
SK.powerQ = () => {
  const p = ri(1, 4) * (Math.random() < .5 ? -1 : 1), q = ri(2, 5), n = ri(2, 3); if (gcd(p, q) !== 1) return SK.powerQ();
  const num = p ** n, den = q ** n, s = v => v < 0 ? `−${fr(-v, den)}` : fr(v, den);
  return Q(`Tính: <b>(${p < 0 ? '−' : ''}${fr(Math.abs(p), q)})<sup>${n}</sup></b>`, s(num), [s(-num), fr(Math.abs(p) * n, q * n), s(num).replace(String(den), String(q))].filter(x => x !== s(num)), `(a/b)<sup>n</sup> = a<sup>n</sup>/b<sup>n</sup>; số âm mũ chẵn thì dương, mũ lẻ thì âm.`);
};
SK.repeatDec = () => {
  const t = ri(0, 1);
  if (t === 0) { const L = [[1, 3, '0,(3)'], [2, 3, '0,(6)'], [1, 9, '0,(1)'], [5, 9, '0,(5)'], [1, 11, '0,(09)'], [5, 11, '0,(45)'], [1, 6, '0,1(6)'], [5, 6, '0,8(3)'], [7, 12, '0,58(3)'], [4, 3, '1,(3)']]; const [a, b, v] = pick(L); return Q(`Viết phân số ${fr(a, b)} dưới dạng số thập phân:`, v, sample(L.map(x => x[2]).filter(x => x !== v), 3), `Chia ${a} cho ${b} được số thập phân vô hạn tuần hoàn ${v}; phần trong ngoặc là chu kì.`); }
  const fin = pick([[3, 4], [7, 8], [3, 20], [9, 25], [1, 16], [7, 5]]), inf = sample([[1, 3], [5, 6], [2, 7], [4, 9], [1, 12], [7, 15]], 3);
  return Q('Phân số nào viết được dưới dạng <b>số thập phân hữu hạn</b>?', fr(...fin), inf.map(x => fr(...x)), 'Phân số tối giản có mẫu dương chỉ có ước nguyên tố 2 và 5 thì viết được dưới dạng số thập phân hữu hạn.');
};
SK.angleSpecial = () => {
  const t = ri(0, 3), x = ri(25, 155);
  if (t === 0) return NUM(`Hai góc đối đỉnh, một góc bằng ${x}°. Góc kia bằng bao nhiêu độ?`, x, 'Hai góc đối đỉnh thì bằng nhau.', '', { u: '°', w: [180 - x] });
  if (t === 1) return NUM(`Hai góc kề bù, một góc bằng ${x}°. Góc kia bằng bao nhiêu độ?`, 180 - x, `Hai góc kề bù có tổng 180°: 180° − ${x}° = ${180 - x}°`, '', { u: '°', w: [x] });
  if (t === 2) { const y = ri(15, 75); return NUM(`Hai góc phụ nhau, một góc bằng ${y}°. Góc kia bằng bao nhiêu độ?`, 90 - y, `Hai góc phụ nhau có tổng 90°: 90° − ${y}° = ${90 - y}°`, '', { u: '°', w: [180 - y] }); }
  const z = ri(10, 80) * 2; return NUM(`Tia Oz là tia phân giác của góc xOy = ${z}°. Tính góc xOz.`, z / 2, `Tia phân giác chia góc thành hai góc bằng nhau: ${z}° : 2 = ${z / 2}°`, '', { u: '°', w: [z] });
};
SK.parallelAngles = () => {
  const x = ri(35, 145), t = ri(0, 2);
  const art = svgWrap(240, 130, `<line x1="10" y1="35" x2="230" y2="35" stroke="#2e7d32" stroke-width="3"/><line x1="10" y1="95" x2="230" y2="95" stroke="#2e7d32" stroke-width="3"/><line x1="70" y1="5" x2="170" y2="125" stroke="#e53935" stroke-width="3"/>${T(225, 28, 'a', 14)}${T(225, 88, 'b', 14)}${T(170, 120, 'c', 14, 'start')}`);
  if (t === 0) return NUM(`Đường thẳng c cắt hai đường thẳng song song a và b. Một góc so le trong bằng ${x}°. Góc so le trong còn lại bằng bao nhiêu?`, x, 'Hai đường thẳng song song thì các góc so le trong bằng nhau.', art, { u: '°', w: [180 - x] });
  if (t === 1) return NUM(`Đường thẳng c cắt hai đường thẳng song song a và b. Một góc bằng ${x}°. Góc đồng vị với nó bằng bao nhiêu?`, x, 'Hai đường thẳng song song thì các góc đồng vị bằng nhau.', art, { u: '°', w: [180 - x] });
  return NUM(`Đường thẳng c cắt hai đường thẳng song song a và b. Một góc trong cùng phía bằng ${x}°. Góc trong cùng phía còn lại bằng bao nhiêu?`, 180 - x, `Hai góc trong cùng phía bù nhau: 180° − ${x}° = ${180 - x}°`, art, { u: '°', w: [x] });
};
SK.theorem = () => {
  const L = [['Nếu hai góc đối đỉnh thì hai góc đó bằng nhau.', 'hai góc đối đỉnh', 'hai góc đó bằng nhau'], ['Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau.', 'một đường thẳng cắt hai đường thẳng song song', 'hai góc so le trong bằng nhau'], ['Nếu hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì chúng song song với nhau.', 'hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba', 'chúng song song với nhau']];
  const [s, gt, kl] = pick(L), ask = ri(0, 1);
  return Q(`Định lí: “${s}”<br>Phần <b>${ask ? 'kết luận' : 'giả thiết'}</b> là:`, ask ? kl : gt, [ask ? gt : kl, 'cả câu', 'không có'], 'Trong định lí “Nếu … thì …”: phần sau “Nếu” là giả thiết, phần sau “thì” là kết luận.');
};
SK.congruent = () => {
  const t = ri(0, 2);
  if (t === 0) { const a = ri(3, 9), b = ri(3, 9), c = ri(Math.abs(a - b) + 1, a + b - 1), k = ri(0, 2); const nm = [['EF', 'BC', a], ['DF', 'AC', b], ['DE', 'AB', c]][k]; return NUM(`Cho ΔABC = ΔDEF, biết BC = ${a} cm, AC = ${b} cm, AB = ${c} cm. Tính ${nm[0]}.`, nm[2], `Hai tam giác bằng nhau thì các cạnh tương ứng bằng nhau: ${nm[0]} = ${nm[1]} = ${nm[2]} cm`, '', { u: 'cm' }); }
  if (t === 1) { const L = [['AB = DE, BC = EF, AC = DF', 'cạnh – cạnh – cạnh (c.c.c)'], ['AB = DE, B̂ = Ê, BC = EF', 'cạnh – góc – cạnh (c.g.c)'], ['B̂ = Ê, BC = EF, Ĉ = F̂', 'góc – cạnh – góc (g.c.g)']]; const [g, k] = pick(L); return Q(`ΔABC và ΔDEF có ${g}. Hai tam giác bằng nhau theo trường hợp nào?`, k, L.map(x => x[1]).concat(['góc – góc – góc']), 'c.c.c: ba cặp cạnh; c.g.c: hai cạnh và góc xen giữa; g.c.g: một cạnh và hai góc kề.'); }
  const x = ri(30, 80), y = ri(30, 150 - x); return NUM(`Cho ΔABC = ΔMNP, biết Â = ${x}°, B̂ = ${y}°. Tính P̂.`, 180 - x - y, `P̂ = Ĉ = 180° − ${x}° − ${y}° = ${180 - x - y}°`, '', { u: '°' });
};
SK.triRel = () => {
  const t = ri(0, 2);
  if (t === 0) { let a, b, c; do { a = ri(3, 12); b = ri(3, 12); c = ri(3, 12); } while (a === b || b === c || a === c || a + b <= c || a + c <= b || b + c <= a); const mx = Math.max(a, b, c), ang = mx === a ? 'Â' : mx === b ? 'B̂' : 'Ĉ'; return Q(`Tam giác ABC có BC = ${a} cm, AC = ${b} cm, AB = ${c} cm. Góc lớn nhất là:`, ang, ['Â', 'B̂', 'Ĉ'], `Trong tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn. Cạnh lớn nhất là ${mx} cm nên góc lớn nhất là ${ang}.`); }
  if (t === 1) { let x, y; do { x = ri(30, 100); y = ri(30, 140 - x); } while (x === y || x === 180 - x - y || y === 180 - x - y); const z = 180 - x - y, mn = Math.min(x, y, z), side = mn === x ? 'BC' : mn === y ? 'AC' : 'AB'; return Q(`Tam giác ABC có Â = ${x}°, B̂ = ${y}°. Cạnh nhỏ nhất là:`, side, ['BC', 'AC', 'AB'], `Ĉ = ${z}°. Cạnh đối diện với góc nhỏ nhất (${mn}°) là cạnh nhỏ nhất: ${side}.`); }
  return Q('Từ điểm A nằm ngoài đường thẳng d, kẻ đường vuông góc AH và các đường xiên AB, AC. Đoạn nào ngắn nhất?', 'AH', ['AB', 'AC', 'Bằng nhau'], 'Đường vuông góc ngắn hơn mọi đường xiên.');
};
SK.triIneq = () => {
  if (Math.random() < .5) { const ok = pick([[3, 4, 5], [4, 5, 6], [5, 7, 9], [2, 3, 4], [6, 6, 10]]), bad = sample([[1, 2, 3], [2, 3, 6], [3, 4, 8], [1, 5, 7], [2, 2, 5]], 3); return Q('Bộ ba độ dài nào là ba cạnh của một tam giác?', ok.join(' cm; ') + ' cm', bad.map(b => b.join(' cm; ') + ' cm'), 'Ba độ dài là ba cạnh tam giác khi độ dài lớn nhất nhỏ hơn tổng hai độ dài còn lại.'); }
  const a = ri(2, 7), b = ri(a + 1, 12); return NUM(`Tam giác có hai cạnh ${a} cm và ${b} cm, cạnh thứ ba là số nguyên (cm). Cạnh thứ ba có thể nhận bao nhiêu giá trị?`, 2 * a - 1, `${b} − ${a} < x < ${b} + ${a} ⇒ ${b - a} < x < ${a + b}: x ∈ {${Array.from({ length: 2 * a - 1 }, (_, i) => b - a + 1 + i).join('; ')}} – có ${2 * a - 1} giá trị.`, '', { w: [2 * a + 1, 2 * a] });
};
SK.concur = () => {
  const t = ri(0, 2);
  if (t === 0) { const m = ri(2, 10) * 3; return NUM(`G là trọng tâm tam giác ABC, AM là đường trung tuyến, AM = ${m} cm. Tính AG.`, m * 2 / 3, `Trọng tâm cách đỉnh 2/3 độ dài trung tuyến: AG = 2/3 × ${m} = ${m * 2 / 3} cm`, '', { u: 'cm', w: [m / 3, m / 2] }); }
  if (t === 1) { const L = [['ba đường trung tuyến', 'trọng tâm'], ['ba đường phân giác', 'điểm cách đều ba cạnh của tam giác'], ['ba đường trung trực', 'điểm cách đều ba đỉnh của tam giác'], ['ba đường cao', 'trực tâm']]; const [a, b] = pick(L); return Q(`Giao điểm của <b>${a}</b> trong một tam giác là:`, b, L.map(x => x[1]), 'Trung tuyến → trọng tâm; phân giác → cách đều 3 cạnh; trung trực → cách đều 3 đỉnh; đường cao → trực tâm.'); }
  const g = ri(1, 8); return NUM(`G là trọng tâm tam giác ABC, AM là trung tuyến, GM = ${g} cm. Tính AM.`, 3 * g, `GM = 1/3 AM ⇒ AM = 3 × ${g} = ${3 * g} cm`, '', { u: 'cm', w: [2 * g] });
};
SK.prism = () => {
  const t = ri(0, 2), h = ri(3, 12);
  if (t === 0) { const a = ri(3, 8), b = ri(3, 8), c = ri(Math.abs(a - b) + 1, a + b - 1); return NUM(`Hình lăng trụ đứng tam giác có đáy là tam giác với các cạnh ${a} cm, ${b} cm, ${c} cm; chiều cao ${h} cm. Tính diện tích xung quanh.`, (a + b + c) * h, `Sxq = chu vi đáy × chiều cao = (${a} + ${b} + ${c}) × ${h} = ${(a + b + c) * h} cm²`, '', { u: 'cm²' }); }
  if (t === 1) { const a = ri(3, 8) * 2, ha = ri(2, 8); return NUM(`Hình lăng trụ đứng có đáy là tam giác có cạnh đáy ${a} cm, chiều cao tương ứng ${ha} cm; chiều cao lăng trụ ${h} cm. Tính thể tích.`, a * ha / 2 * h, `S đáy = ${a} × ${ha} : 2 = ${a * ha / 2} cm². V = S đáy × h = ${a * ha / 2} × ${h} = ${a * ha / 2 * h} cm³`, '', { u: 'cm³', w: [a * ha * h] }); }
  return Q('Hình lăng trụ đứng tam giác có bao nhiêu mặt?', '5 mặt', ['3 mặt', '4 mặt', '6 mặt'], 'Lăng trụ đứng tam giác có 2 mặt đáy và 3 mặt bên: 5 mặt (9 cạnh, 6 đỉnh).');
};
SK.polyOps = ({ op }) => {
  const o = op || pick(['+', '-', '×', ':']);
  if (o === '+' || o === '-') {
    const A = [ri(1, 5), ri(-9, 9), ri(-9, 9)], B = [ri(-4, 4) || 1, ri(-9, 9), ri(-9, 9)], R = A.map((v, i) => o === '+' ? v + B[i] : v - B[i]);
    return Q(`Cho P(x) = ${polyStr(A)}, Q(x) = ${polyStr(B)}. Tính P(x) ${o === '+' ? '+' : '−'} Q(x).`, polyStr(R), [polyStr(A.map((v, i) => o === '+' ? v - B[i] : v + B[i])), polyStr([R[0], R[1], -R[2] || 1]), polyStr([R[0] + 1, R[1], R[2]])], `Cộng/trừ các hạng tử cùng bậc: ${polyStr(R)}`);
  }
  if (o === '×') { const a = ri(-7, 7) || 1, b = ri(-7, 7) || 2; return Q(`Khai triển: (x ${sgn(a)})(x ${sgn(b)}) = ?`, polyStr([1, a + b, a * b]), [polyStr([1, a * b, a + b]), polyStr([1, a + b, -a * b || 1]), polyStr([1, 0, a * b])], `Nhân từng hạng tử: x² ${sgn(b)}x ${sgn(a)}x ${sgn(a * b)} = ${polyStr([1, a + b, a * b])}`); }
  const k = ri(2, 6), m = ri(2, 5), n = ri(1, m - 1) || 1, c = ri(2, 4); return Q(`Tính: ${k * c}x<sup>${m}</sup> : ${c}x${n > 1 ? `<sup>${n}</sup>` : ""}`, `${k}x${m - n > 1 ? `<sup>${m - n}</sup>` : ''}`, [`${k}x<sup>${m + n}</sup>`, `${k * c * c}x${m - n > 1 ? `<sup>${m - n}</sup>` : ''}`, `${k}x<sup>${Math.max(2, m * n)}</sup>`], 'Chia hệ số cho hệ số, chia lũy thừa của x: trừ số mũ.');
};

/* ---------- lớp 8 ---------- */
SK.cubeId = () => {
  const a = ri(1, 5), t = ri(0, 3);
  if (t === 0) return Q(`Khai triển: (x + ${a})³ = ?`, polyStr([1, 3 * a, 3 * a * a, a ** 3]), [polyStr([1, 0, 0, a ** 3]), polyStr([1, a, a * a, a ** 3]), polyStr([1, -3 * a, 3 * a * a, -(a ** 3)])], '(A + B)³ = A³ + 3A²B + 3AB² + B³');
  if (t === 1) return Q(`Khai triển: (x − ${a})³ = ?`, polyStr([1, -3 * a, 3 * a * a, -(a ** 3)]), [polyStr([1, 0, 0, -(a ** 3)]), polyStr([1, 3 * a, 3 * a * a, a ** 3]), polyStr([1, -3 * a, -3 * a * a, -(a ** 3)])], '(A − B)³ = A³ − 3A²B + 3AB² − B³');
  if (t === 2) return Q(`Viết x³ + ${a ** 3} thành tích:`, `(x + ${a})(${polyStr([1, -a, a * a])})`, [`(x + ${a})(${polyStr([1, a, a * a])})`, `(x − ${a})(${polyStr([1, a, a * a])})`, `(x + ${a})³`], 'A³ + B³ = (A + B)(A² − AB + B²)');
  return Q(`Viết x³ − ${a ** 3} thành tích:`, `(x − ${a})(${polyStr([1, a, a * a])})`, [`(x − ${a})(${polyStr([1, -a, a * a])})`, `(x + ${a})(${polyStr([1, -a, a * a])})`, `(x − ${a})³`], 'A³ − B³ = (A − B)(A² + AB + B²)');
};
SK.quadProps = ({ kind }) => {
  const k = kind || pick(['thang', 'bh', 'cn', 'thoi', 'name']);
  if (k === 'thang') { const x = ri(50, 85); return NUM(`Hình thang cân ABCD (AB // CD) có Ĉ = ${x}°. Tính Â.`, 180 - x, `Hình thang cân có D̂ = Ĉ = ${x}°; Â + D̂ = 180° (hai góc trong cùng phía) ⇒ Â = ${180 - x}°`, shapeSVG('hình thang'), { u: '°', w: [x] }); }
  if (k === 'bh') { if (Math.random() < .5) { const x = ri(40, 140); return NUM(`Hình bình hành ABCD có Â = ${x}°. Tính B̂.`, 180 - x, `Hai góc kề một cạnh của hình bình hành bù nhau: 180° − ${x}° = ${180 - x}°`, shapeSVG('hình bình hành'), { u: '°', w: [x] }); } const d = ri(3, 12) * 2; return NUM(`Hình bình hành ABCD có hai đường chéo cắt nhau tại O, AC = ${d} cm. Tính OA.`, d / 2, 'Hai đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường.', shapeSVG('hình bình hành'), { u: 'cm', w: [d] }); }
  if (k === 'cn') { const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]); return NUM(`Hình chữ nhật ABCD có AB = ${a} cm, BC = ${b} cm. Tính độ dài đường chéo BD.`, c, `Hai đường chéo hình chữ nhật bằng nhau; BD² = ${a}² + ${b}² = ${c * c} ⇒ BD = ${c} cm`, rectSVG(a + ' cm', b + ' cm'), { u: 'cm', w: [a + b] }); }
  if (k === 'thoi') { const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]); return NUM(`Hình thoi có hai đường chéo dài ${2 * a} cm và ${2 * b} cm. Tính độ dài cạnh hình thoi.`, c, `Hai đường chéo vuông góc tại trung điểm: cạnh² = ${a}² + ${b}² = ${c * c} ⇒ cạnh = ${c} cm`, shapeSVG('hình thoi'), { u: 'cm', w: [a + b] }); }
  const L = [['Tứ giác có hai cặp cạnh đối song song', 'hình bình hành'], ['Hình bình hành có một góc vuông', 'hình chữ nhật'], ['Hình bình hành có hai cạnh kề bằng nhau', 'hình thoi'], ['Hình chữ nhật có hai cạnh kề bằng nhau', 'hình vuông'], ['Hình thang có hai góc kề một đáy bằng nhau', 'hình thang cân']];
  const [d, n] = pick(L); return Q(`${d} là:`, n, L.map(x => x[1]), 'Dấu hiệu nhận biết các tứ giác đặc biệt.');
};
SK.bisectorThm = () => {
  const p = ri(2, 5), q = ri(2, 6); if (p === q) return SK.bisectorThm(); const k = ri(1, 3), m = ri(1, 3);
  return NUM(`Tam giác ABC có AD là tia phân giác của góc A (D ∈ BC). Biết AB = ${p * k} cm, AC = ${q * k} cm, BC = ${(p + q) * m} cm. Tính DB.`, p * m, `DB/DC = AB/AC = ${p}/${q}. DB = BC × ${p}/(${p} + ${q}) = ${(p + q) * m} × ${p}/${p + q} = ${p * m} cm`, '', { u: 'cm', w: [q * m] });
};
SK.ratExpr = () => {
  const t = ri(0, 3), a = ri(1, 9);
  if (t === 0) return Q(`Phân thức (x + ${a + 1})/(x − ${a}) xác định khi:`, `x ≠ ${a}`, [`x ≠ −${a + 1}`, `x ≠ 0`, `x ≠ −${a}`], 'Phân thức xác định khi mẫu thức khác 0: x − ' + a + ' ≠ 0.');
  if (t === 1) return Q(`Rút gọn phân thức (x² − ${a * a})/(x − ${a}) (x ≠ ${a}):`, `x + ${a}`, [`x − ${a}`, `x + ${a * a}`, `x`], `x² − ${a * a} = (x − ${a})(x + ${a}); chia cả tử và mẫu cho x − ${a}.`);
  if (t === 2) { const b = ri(1, 9); return Q(`Tính: ${a}/(x + 1) + ${b}/(x + 1)`, `${a + b}/(x + 1)`, [`${a + b}/(2x + 2)`, `${a * b}/(x + 1)`, `${a + b}/(x + 2)`], 'Cộng hai phân thức cùng mẫu: cộng các tử, giữ nguyên mẫu.'); }
  const x = ri(2, 6); return NUM(`Tính giá trị phân thức (x² + ${a})/(x − 1) tại x = ${x}.`, +((x * x + a) / (x - 1)).toFixed(2), `Thay x = ${x}: (${x * x} + ${a})/(${x} − 1) = ${x * x + a}/${x - 1}${Number.isInteger((x * x + a) / (x - 1)) ? ' = ' + (x * x + a) / (x - 1) : ' ≈ ' + fmt(+((x * x + a) / (x - 1)).toFixed(2))}`, '', { inp: .3 });
};
SK.wordLinear = () => {
  const t = ri(0, 2);
  if (t === 0) { const c = ri(5, 15), k = ri(3, 5), s = c * (k + 1); return NUM(`Tuổi bố gấp ${k} lần tuổi con. Tổng số tuổi của hai bố con là ${s}. Tính tuổi con.`, c, `Gọi tuổi con là x thì tuổi bố là ${k}x. Ta có x + ${k}x = ${s} ⇒ ${k + 1}x = ${s} ⇒ x = ${c}.`, '', { u: 'tuổi', w: [c * k] }); }
  if (t === 1) { const x = ri(3, 20), a = ri(2, 9), m = ri(2, 4); return NUM(`Tìm một số, biết rằng lấy số đó cộng ${a} rồi nhân với ${m} thì được ${(x + a) * m}.`, x, `(x + ${a}) × ${m} = ${(x + a) * m} ⇒ x + ${a} = ${x + a} ⇒ x = ${x}`, ''); }
  const w = ri(3, 20), d = ri(2, 10), P = 2 * (2 * w + d); return NUM(`Một hình chữ nhật có chu vi ${P} m, chiều dài hơn chiều rộng ${d} m. Tính chiều rộng.`, w, `Gọi chiều rộng là x thì chiều dài là x + ${d}. Ta có 2(x + x + ${d}) = ${P} ⇒ 2x + ${d} = ${P / 2} ⇒ x = ${w}.`, "", { u: "m", w: [w + d] });
};
SK.similar = () => {
  const t = ri(0, 2), k = pick([2, 3, 0.5, 1.5]), a = ri(2, 8) * 2;
  if (t === 0) { const b = ri(2, 8) * 2; return NUM(`ΔABC ∽ ΔDEF với AB = ${a} cm, DE = ${fmt(a * k)} cm, BC = ${b} cm. Tính EF.`, b * k, `Tỉ số đồng dạng k = DE/AB = ${fmt(k)}. EF = BC × k = ${b} × ${fmt(k)} = ${fmt(b * k)} cm`, '', { u: 'cm', w: [b / k] }); }
  if (t === 1) { const p = ri(10, 30); return NUM(`ΔABC ∽ ΔA'B'C' theo tỉ số k = ${fmt(k)}. Chu vi ΔABC là ${p} cm. Tính chu vi ΔA'B'C'.`, +(p / k).toFixed(2), `Tỉ số chu vi bằng tỉ số đồng dạng: chu vi A'B'C' = ${p} : ${fmt(k)} = ${fmt(+(p / k).toFixed(2))} cm`, '', { u: 'cm', w: [p * k] }); }
  const kk = ri(2, 4); return NUM(`Hai tam giác đồng dạng theo tỉ số ${kk}. Diện tích tam giác nhỏ là 5 cm². Diện tích tam giác lớn là bao nhiêu?`, 5 * kk * kk, `Tỉ số diện tích bằng bình phương tỉ số đồng dạng: 5 × ${kk}² = ${5 * kk * kk} cm²`, '', { u: 'cm²', w: [5 * kk] });
};
SK.pyramid = () => {
  const t = ri(0, 2), a = ri(2, 10), d = ri(3, 12);
  if (t === 0) return NUM(`Hình chóp tứ giác đều có cạnh đáy ${a} cm, trung đoạn ${d} cm. Tính diện tích xung quanh.`, 2 * a * d, `Sxq = nửa chu vi đáy × trung đoạn = (4 × ${a} : 2) × ${d} = ${2 * a * d} cm²`, '', { u: 'cm²', w: [4 * a * d] });
  if (t === 1) { const h = ri(2, 6) * 3; return NUM(`Hình chóp tứ giác đều có cạnh đáy ${a} cm, chiều cao ${h} cm. Tính thể tích.`, a * a * h / 3, `V = ⅓ × S đáy × h = ⅓ × ${a * a} × ${h} = ${a * a * h / 3} cm³`, '', { u: 'cm³', w: [a * a * h] }); }
  return Math.random() < .5 ? Q('Hình chóp tam giác đều có bao nhiêu mặt?', '4 mặt', ['3 mặt', '5 mặt', '6 mặt'], '1 mặt đáy tam giác đều + 3 mặt bên.') : Q('Hình chóp tứ giác đều có bao nhiêu mặt?', '5 mặt', ['4 mặt', '6 mặt', '8 mặt'], '1 mặt đáy hình vuông + 4 mặt bên.');
};

/* ---------- lớp 9 ---------- */
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]];
SK.circleIntro = () => {
  const R = ri(3, 10), t = ri(0, 1);
  if (t === 0) { const d = ri(1, 15); if (d === R) return SK.circleIntro(); return Q(`Đường tròn (O; ${R} cm) và điểm M có OM = ${d} cm. Điểm M nằm ở đâu?`, d < R ? 'bên trong đường tròn' : 'bên ngoài đường tròn', ['bên trong đường tròn', 'trên đường tròn', 'bên ngoài đường tròn'], `So sánh OM với bán kính R: OM ${d < R ? '<' : '>'} R.`); }
  return Q('Đường tròn có bao nhiêu trục đối xứng?', 'Vô số', ['1', '2', '4'], 'Mọi đường thẳng đi qua tâm đều là trục đối xứng của đường tròn; tâm là tâm đối xứng.');
};
SK.circleChord = () => {
  const [p, q, r] = pick(TRIPLES), t = ri(0, 1);
  if (t === 0) return NUM(`Đường tròn (O; ${r} cm) có dây AB = ${2 * q} cm. Tính khoảng cách từ O đến AB.`, p, `Kẻ OH ⊥ AB thì H là trung điểm AB, AH = ${q}. OH² = ${r}² − ${q}² = ${p * p} ⇒ OH = ${p} cm`, '', { u: 'cm', w: [q, r - q] });
  return NUM(`Đường tròn (O; ${r} cm), dây AB cách tâm O một khoảng ${p} cm. Tính độ dài dây AB.`, 2 * q, `AH² = ${r}² − ${p}² = ${q * q} ⇒ AH = ${q}; AB = 2AH = ${2 * q} cm`, '', { u: 'cm', w: [q] });
};
SK.circlePos = () => {
  if (Math.random() < .5) { const R = ri(3, 10), d = ri(1, 14); const k = d < R ? 'cắt nhau (2 điểm chung)' : d === R ? 'tiếp xúc (1 điểm chung)' : 'không giao nhau'; return Q(`Đường tròn (O; ${R} cm) và đường thẳng a, khoảng cách từ O đến a là ${d} cm. Vị trí tương đối:`, k, ['cắt nhau (2 điểm chung)', 'tiếp xúc (1 điểm chung)', 'không giao nhau'], 'd < R: cắt nhau; d = R: tiếp xúc; d > R: không giao nhau.'); }
  const R = ri(4, 9), r = ri(1, R - 1), cases = [[R + r, 'tiếp xúc ngoài'], [R - r, 'tiếp xúc trong'], [R + r + ri(1, 4), 'ở ngoài nhau'], [ri(R - r + 1, R + r - 1), 'cắt nhau']], [d, k] = pick(cases);
  return Q(`Hai đường tròn (O; ${R} cm) và (O'; ${r} cm) có OO' = ${d} cm. Vị trí tương đối:`, k, ['cắt nhau', 'tiếp xúc ngoài', 'tiếp xúc trong', 'ở ngoài nhau'], `R + r = ${R + r}, R − r = ${R - r}. So sánh với OO' = ${d}.`);
};
SK.inscribed = () => {
  const t = ri(0, 3), x = ri(20, 80) * 2;
  if (t === 0) return NUM(`Góc nội tiếp chắn cung có số đo ${x}°. Số đo góc nội tiếp là bao nhiêu?`, x / 2, 'Góc nội tiếp bằng nửa số đo cung bị chắn.', '', { u: '°', w: [x] });
  if (t === 1) return NUM(`Góc ở tâm AOB = ${x}°. Góc nội tiếp ACB chắn cung AB (cung nhỏ) bằng bao nhiêu?`, x / 2, 'Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung.', '', { u: '°', w: [x] });
  if (t === 2) { const a = ri(50, 130); return NUM(`Tứ giác ABCD nội tiếp đường tròn có Â = ${a}°. Tính Ĉ.`, 180 - a, 'Tứ giác nội tiếp có tổng hai góc đối bằng 180°.', '', { u: '°', w: [a] }); }
  return Q('Góc nội tiếp chắn nửa đường tròn có số đo:', '90°', ['180°', '45°', '60°'], 'Góc nội tiếp chắn nửa đường tròn là góc vuông.');
};
SK.circumcircle = () => {
  if (Math.random() < .5) { const [a, b, c] = pick(TRIPLES); return NUM(`Tam giác ABC vuông tại A có AB = ${a} cm, AC = ${b} cm. Bán kính đường tròn ngoại tiếp tam giác là:`, c / 2, `BC = √(${a}² + ${b}²) = ${c}. Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền ⇒ R = ${c}/2 = ${fmt(c / 2)} cm`, '', { u: 'cm', w: [c] }); }
  const k = ri(2, 9); return NUM(`Tam giác đều cạnh ${k}√3 cm. Bán kính đường tròn ngoại tiếp là bao nhiêu cm?`, k, `R = a√3/3 = ${k}√3 · √3/3 = ${k} cm`, '', { u: 'cm', w: [k * 2, k / 2] });
};
SK.regularPoly = () => {
  const n = pick([5, 6, 8, 9, 10, 12]), t = ri(0, 1);
  if (t === 0) return NUM(`Mỗi góc của đa giác đều ${n} cạnh bằng bao nhiêu độ?`, (n - 2) * 180 / n, `Tổng các góc: (${n} − 2) × 180° = ${(n - 2) * 180}°. Mỗi góc: ${(n - 2) * 180}° : ${n} = ${(n - 2) * 180 / n}°`, '', { u: '°' });
  return NUM(`Đa giác đều ${n} cạnh có tổng số đo các góc là bao nhiêu độ?`, (n - 2) * 180, `(n − 2) × 180° = ${n - 2} × 180° = ${(n - 2) * 180}°`, '', { u: '°' });
};
SK.sampleSpace = () => {
  const L = [['Tung hai đồng xu', 4], ['Gieo một con xúc xắc', 6], ['Gieo hai con xúc xắc', 36], ['Tung một đồng xu và gieo một con xúc xắc', 12], ['Tung ba đồng xu', 8]];
  const [s, n] = pick(L); return NUM(`${s}. Không gian mẫu có bao nhiêu phần tử?`, n, `Liệt kê/nhân số kết quả của từng phép thử: ${n} kết quả.`, '', { inp: .3 });
};
SK.prob2 = () => {
  const t = ri(0, 2);
  if (t === 0) { const s = ri(2, 12), c = 6 - Math.abs(7 - s), [n, d] = reduce(c, 36); return Q(`Gieo hai con xúc xắc cân đối. Xác suất để tổng số chấm bằng ${s} là:`, fr(n, d), [fr(1, 6), fr(c, 6), fr(1, 12), fr(c + 1, 36)].filter(x => x !== fr(n, d)), `Có 36 kết quả đồng khả năng; có ${c} kết quả có tổng ${s}. P = ${c}/36${gcd(c, 36) > 1 ? ' = ' + n + '/' + d : ''}`); }
  if (t === 1) return Q('Tung hai đồng xu cân đối. Xác suất để cả hai đồng xu đều sấp là:', fr(1, 4), [fr(1, 2), fr(3, 4), fr(1, 3)], 'Không gian mẫu {SS, SN, NS, NN} có 4 kết quả; chỉ 1 kết quả SS. P = 1/4');
  const N = pick([10, 12, 15, 20]), k = pick([2, 3, 5]), c = Math.floor(N / k), [n, d] = reduce(c, N);
  return Q(`Rút ngẫu nhiên 1 thẻ trong ${N} thẻ đánh số từ 1 đến ${N}. Xác suất rút được thẻ ghi số chia hết cho ${k} là:`, fr(n, d), [fr(1, k + 1), fr(c + 1, N), fr(1, N)].filter(x => x !== fr(n, d)), `Có ${c} số chia hết cho ${k} trong ${N} số. P = ${c}/${N}${gcd(c, N) > 1 ? ' = ' + n + '/' + d : ''}`);
};
SK.wordQuad = () => {
  const w = ri(3, 15), d = ri(2, 8), S = w * (w + d);
  return NUM(`Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng ${d} m và diện tích ${S} m². Tính chiều rộng mảnh vườn.`, w, `Gọi chiều rộng là x (x > 0): x(x + ${d}) = ${S} ⇔ x² + ${d}x − ${S} = 0 ⇒ x = ${w} (loại nghiệm âm ${-(w + d)}).`, '', { u: 'm', w: [w + d] });
};
SK.wordSystem = () => {
  const x = ri(2, 9), y = ri(2, 9), a = ri(3, 9) * 1000, b = ri(5, 15) * 1000, n1 = pick(NAMES);
  return NUM(`${n1} mua ${x + y} đồ dùng gồm bút và vở hết ${fmt(a * x + b * y)} đồng. Mỗi bút giá ${fmt(a)} đồng, mỗi vở giá ${fmt(b)} đồng. Hỏi ${n1} mua bao nhiêu quyển vở?`, y, `Gọi số bút x, số vở y: x + y = ${x + y}; ${fmt(a)}x + ${fmt(b)}y = ${fmt(a * x + b * y)}. Giải hệ: x = ${x}, y = ${y}.`, '', { u: 'quyển', w: [x] });
};
SK.sqrtMul = () => {
  const L = [[2, 8, 4], [3, 12, 6], [2, 18, 6], [5, 20, 10], [3, 27, 9], [2, 32, 8], [6, 24, 12]], [a, b, c] = pick(L);
  if (Math.random() < .5) return NUM(`Tính: √${a} · √${b}`, c, `√${a} · √${b} = √${a * b} = ${c}`, '', { w: [a * b] });
  return NUM(`Tính: √${a * b * a} : √${a}`, c, `√${a * b * a} : √${a} = √${a * b} = ${c}`.replace(`√${a * b} = ${c}`, `√${b * a} = ${c}`), '', { w: [a * b] });
};
SK.econ = () => {
  if (Math.random() < .5) { const inc = ri(8, 20) * 1e6, p = pick([10, 15, 20, 25]); return NUM(`Gia đình có thu nhập ${fmt(inc)} đồng/tháng và dành ${p}% để tiết kiệm. Mỗi tháng tiết kiệm được bao nhiêu đồng?`, inc * p / 100, `${fmt(inc)} × ${p}% = ${fmt(inc * p / 100)} đồng`, '', { u: 'đồng', inp: .2 }); }
  return SK.percentOf({ mode: 'val' });
};

/* ---------- quy tắc gán bài (ưu tiên trước quy tắc cũ) ---------- */
MATH_RULES.unshift(
  // lớp 1
  R(1, 1, /Vị trí, định hướng/, ['position']),
  R(1, 1, /Dài hơn, ngắn hơn/, ['longer']),
  R(1, 1, /Đơn vị đo độ dài|ước lượng và đo độ dài/, ['longer'], ['measureWord', { kind: 'cm' }]),
  R(1, 1, /Ôn tập hình học và đo lường/, ['shapeName', {}], ['longer'], ['clock', { step: 60 }], ['position']),
  R(1, 1, /Các ngày trong tuần/, ['dayHour']),
  // lớp 2
  R(2, 2, /thêm, bớt/, ['wordAdd', { mode: 'join', max: 40 }]),
  R(2, 2, /nhiều hơn, ít hơn một số đơn vị/, ['wordAdd', { mode: 'cmp', max: 40 }]),
  R(2, 2, /Thừa số, tích/, ['mulTerms', { op: 'mul' }]),
  R(2, 2, /Số bị chia, số chia, thương/, ['mulTerms', { op: 'div' }]),
  R(2, 2, /Phép cộng \(không nhớ\) trong phạm vi 1000/, ['add', { a: [100, 800], b: [10, 199], max: 999, carry: false }]),
  R(2, 2, /Phép trừ \(không nhớ\) trong phạm vi 1000/, ['sub', { a: [200, 999], b: [10, 199], borrow: false }]),
  R(2, 2, /So sánh các số, tròn trăm, tròn chục|So sánh các số có ba chữ số/, ['compare', { max: 999, min: 100 }]),
  R(2, 2, /Ki-lô-gam$/, ['measureWord', { kind: 'kg' }]),
  R(2, 2, /^Lít$/, ['measureWord', { kind: 'l' }]),
  R(2, 2, /Thực hành và trải nhiệm với các đơn vị Ki-lô-gam/, ['measureWord', { kind: 'kg' }], ['measureWord', { kind: 'l' }]),
  // lớp 3
  R(3, 3, /Gấp một số lên/, ['timesUp', { op: 'up' }]),
  R(3, 3, /Giảm một số đi/, ['timesUp', { op: 'down' }]),
  R(3, 3, /lớn gấp mấy lần/, ['timesUp', { op: 'cmp' }]),
  R(3, 3, /Mi-li-mét/, ['convert', { kind: 'len', units: ['cm', 'mm'] }], ['convert', { kind: 'len', units: ['m', 'mm'] }]),
  R(3, 3, /^Gam$/, ['convert', { kind: 'mass', units: ['kg', 'g'] }], ['measureWord', { kind: 'g' }]),
  R(3, 3, /^Mi-li-lít$/, ['convert', { kind: 'vol' }], ['measureWord', { kind: 'ml' }]),
  R(3, 3, /trải nghiệm với các đơn vị mi-li-mét/, ['convert', { kind: 'len', units: ['m', 'cm', 'mm'] }], ['convert', { kind: 'mass', units: ['kg', 'g'] }], ['convert', { kind: 'vol' }], ['temp']),
  // lớp 4
  R(4, 4, /vuông góc|song song/, ['perpPar']),
  R(4, 4, /ước lượng trong tính toán/, ['estimate']),
  R(4, 4, /trải nghiệm sử dụng một số đơn vị đo/, ['convert', { kind: 'mass', units: ['tấn', 'tạ', 'yến', 'kg'] }], ['convert', { kind: 'area', units: ['m²', 'dm²', 'cm²'] }], ['century']),
  R(4, 4, /giao hoán và kết hợp của phép cộng/, ['props']),
  // lớp 5
  R(5, 5, /Ki-lô-mét vuông\. Héc-ta/, ['convert', { kind: 'area', units: ['km²', 'ha', 'm²'] }]),
  R(5, 5, /trải nghiệm với một số đơn vị đo đại lượng/, ['convert', { kind: 'area', units: ['km²', 'ha', 'm²', 'dm²'] }], ['decUnit']),
  R(5, 5, /đo, vẽ, lắp ghép, tạo hình/, ['area', { shapes: ['tg', 'thang', 'tron'] }], ['circleLen']),
  R(5, 5, /Tìm tỉ số phần trăm của hai số/, ['percentOf', { mode: 'ratio' }]),
  R(5, 5, /Tìm giá trị phần trăm/, ['percentOf', { mode: 'val' }]),
  R(5, 5, /máy tính cầm tay/, ['percentOf'], ['decOp', { op: '*' }], ['decOp', { op: ':' }]),
  R(5, 5, /Thể tích của một hình/, ['cubeCount']),
  R(5, 5, /Biểu đồ hình quạt/, ['chart', { kind: 'pie' }]),
  R(5, 5, /Thu thập, phân loại, sắp xếp/, ['chart', { kind: 'table' }], ['dataType']),
  R(5, 5, /Ôn tập một số yếu tố thống kê/, ['freq'], ['chart', { kind: 'pie' }], ['chart', { kind: 'bar' }]),
  // lớp 6
  R(6, 6, /Hình có trục đối xứng/, ['symmetry', { center: false }]),
  R(6, 6, /Hình có tâm đối xứng/, ['symmetry', { center: true }]),
  R(6, 6, /Điểm và đường thẳng|Điểm nằm giữa hai điểm/, ['pointLine']),
  R(6, 6, /Dữ liệu và thu thập/, ['dataType']),
  R(6, 6, /Biểu đồ cột kép/, ['chart', { kind: 'double' }]),
  R(6, 6, /Ước và bội của một số nguyên/, ['intDiv'], ['intOp', { ops: [':'] }]),
  R(6, 6, /Tấm thiệp và phòng học/, ['area', { shapes: ['cn', 'vuong', 'thoi', 'bh'] }], ['perimeter', {}]),
  R(6, 6, /GeoGebra/, ['shapeName', {}], ['angle', { deg: true }], ['midpoint']),
  R(6, 6, /Sử dụng máy tính cầm tay/, ['power'], ['order6'], ['gcdLcm']),
  R(6, 6, /Kế hoạch chi tiêu/, ['econ'], ['percentOf']),
  R(6, 6, /thể thao nào được yêu thích/, ['chart', { kind: 'bar' }], ['chart', { kind: 'table' }]),
  // lớp 7
  R(7, 7, /Tập hợp các số hữu tỉ/, ['rationalSet']),
  R(7, 7, /Luỹ thừa với số mũ tự nhiên của một số hữu tỉ/, ['powerQ']),
  R(7, 7, /thập phân vô hạn tuần hoàn/, ['repeatDec']),
  R(7, 7, /Góc ở vị trí đặc biệt/, ['angleSpecial']),
  R(7, 7, /Hai đường thẳng song song và dấu hiệu|Tiên đề Euclid/, ['parallelAngles']),
  R(7, 7, /Định lí và chứng minh/, ['theorem']),
  R(7, 7, /tam giác bằng nhau|Trường hợp bằng nhau|trường hợp bằng nhau/, ['congruent']),
  R(7, 7, /Quan hệ giữa góc và cạnh|đường vuông góc và đường xiên/, ['triRel']),
  R(7, 7, /Quan hệ giữa ba cạnh/, ['triIneq']),
  R(7, 7, /Sự đồng quy/, ['concur']),
  R(7, 7, /Thu thập và phân loại dữ liệu/, ['dataType']),
  R(7, 7, /Biểu đồ hình quạt/, ['chart', { kind: 'pie' }]),
  R(7, 7, /Biểu đồ đoạn thẳng/, ['chart', { kind: 'line' }]),
  R(7, 7, /Dân số và cơ cấu/, ['chart', { kind: 'pie' }], ['percentOf']),
  R(7, 7, /Phép cộng và phép trừ đa thức/, ['polyOps', { op: '+' }], ['polyOps', { op: '-' }]),
  R(7, 7, /Phép nhân đa thức/, ['polyOps', { op: '×' }]),
  R(7, 7, /Phép chia đa thức/, ['polyOps', { op: ':' }]),
  R(7, 7, /lăng trụ đứng/, ['prism']),
  R(7, 7, /Đại lượng tỉ lệ trong đời sống/, ['propDirect'], ['propDirect', { inverse: true }]),
  R(7, 7, /Hộp quà và chân để lịch/, ['box', {}], ['prism']),
  // lớp 8
  R(8, 8, /Phép cộng và phép trừ đa thức/, ['polyOps', { op: '+' }], ['polyOps', { op: '-' }]),
  R(8, 8, /Phép nhân đa thức/, ['polyOps', { op: '×' }]),
  R(8, 8, /Phép chia đa thức cho đơn thức/, ['polyOps', { op: ':' }]),
  R(8, 8, /Lập phương của một tổng|Tổng và hiệu hai lập phương/, ['cubeId']),
  R(8, 8, /Hình thang cân/, ['quadProps', { kind: 'thang' }]),
  R(8, 8, /Hình bình hành/, ['quadProps', { kind: 'bh' }], ['quadProps', { kind: 'name' }]),
  R(8, 8, /Hình chữ nhật/, ['quadProps', { kind: 'cn' }], ['quadProps', { kind: 'name' }]),
  R(8, 8, /Hình thoi và hình vuông/, ['quadProps', { kind: 'thoi' }], ['quadProps', { kind: 'name' }]),
  R(8, 8, /đường phân giác của tam giác/, ['bisectorThm']),
  R(8, 8, /Thu thập và phân loại dữ liệu/, ['dataType']),
  R(8, 8, /phân thức đại số|Phân thức đại số/, ['ratExpr']),
  R(8, 8, /Giải bài toán bằng cách lập phương trình/, ['wordLinear']),
  R(8, 8, /đồng dạng|Hình đồng dạng/, ['similar']),
  R(8, 8, /Hình chóp/, ['pyramid']),
  R(8, 8, /Excel/, ['prob'], ['freq']),
  R(8, 8, /GeoGebra/, ['polyValue'], ['linFunc']),
  R(8, 8, /khí hậu/, ['chart', { kind: 'line' }]),
  // lớp 9
  R(9, 9, /Giải bài toán bằng cách lập hệ phương trình/, ['wordSystem']),
  R(9, 9, /Giải bài toán bằng cách lập phương trình/, ['wordQuad']),
  R(9, 9, /Khai căn bậc hai với phép nhân/, ['sqrtMul']),
  R(9, 9, /Mở đầu về đường tròn/, ['circleIntro']),
  R(9, 9, /Cung và dây/, ['circleChord']),
  R(9, 9, /Vị trí tương đối/, ['circlePos']),
  R(9, 9, /Góc nội tiếp|Tứ giác nội tiếp/, ['inscribed']),
  R(9, 9, /ngoại tiếp và đường tròn nội tiếp/, ['circumcircle']),
  R(9, 9, /Đa giác đều/, ['regularPoly']),
  R(9, 9, /không gian mẫu/, ['sampleSpace'], ['prob2']),
  R(9, 9, /Xác suất của biến cố liên quan/, ['prob2']),
  R(9, 9, /Hình trụ và hình nón/, ['solidRound']),
  R(9, 9, /GeoGebra/, ['system'], ['parabola']),
  R(9, 9, /Gene trội/, ['prob2'], ['prob']),
);

/* ---------- "Trọng tâm" & "Con hay nhầm" cho thẻ mở đầu bài học ---------- */
const SKILL_TIPS = {
  count: [['Đếm lần lượt từng hình, chỉ tay vào mỗi hình một lần.', 'Số cuối cùng đếm được là số lượng.'], 'Đếm sót hoặc đếm một hình hai lần.'],
  compare: [['Số nào ít chữ số hơn thì bé hơn.', 'Cùng số chữ số: so từng hàng từ trái sang phải.'], 'Nhầm chiều dấu: mũi nhọn của dấu < hay > luôn chỉ vào số bé.'],
  add: [['Đặt tính thẳng cột: đơn vị thẳng đơn vị, chục thẳng chục.', 'Cộng từ phải sang trái; được 10 trở lên thì nhớ 1 sang hàng bên trái.'], 'Quên cộng thêm số nhớ ở hàng kế tiếp.'],
  sub: [['Đặt tính thẳng cột, trừ từ hàng đơn vị.', 'Hàng nào không đủ trừ thì mượn 1 ở hàng bên trái (thêm 10), rồi trả vào số trừ hàng bên trái.'], 'Lấy số bé trừ số lớn ở cùng một hàng thay vì mượn.'],
  wordAdd: [['Đọc kĩ đề: “thêm, gộp, nhiều hơn” thường là phép cộng.', '“Bớt, cho đi, ít hơn” thường là phép trừ.'], 'Thấy chữ “nhiều hơn” là cộng ngay mà không đọc xem đề hỏi ai.'],
  mulTable: [['Thuộc bảng nhân theo nhóm: 2, 5, 10 dễ trước; rồi 3, 4; sau đó 6, 7, 8, 9.', 'Đổi chỗ các thừa số thì tích không đổi.'], 'Nhầm 6 × 7, 7 × 8, 8 × 9 với các tích lân cận.'],
  divTable: [['Phép chia là phép ngược của phép nhân.', 'Muốn tính 56 : 7 hãy nghĩ: 7 nhân mấy được 56?'], 'Chia nhầm theo bảng nhân khác.'],
  findAddSub: [['Tìm số hạng: lấy tổng trừ số hạng kia.', 'Tìm số bị trừ: lấy hiệu cộng số trừ. Tìm số trừ: lấy số bị trừ trừ hiệu.'], 'Nhầm giữa tìm số bị trừ và tìm số trừ.'],
  findMulDiv: [['Tìm thừa số: lấy tích chia cho thừa số kia.', 'Tìm số bị chia: lấy thương nhân số chia.'], 'Lấy tích nhân thêm thay vì chia.'],
  mulBy1: [['Nhân lần lượt từ hàng đơn vị sang trái.', 'Nhớ sang hàng bên trái rồi cộng vào kết quả hàng đó.'], 'Quên cộng số nhớ sau khi nhân hàng tiếp theo.'],
  divBy1: [['Chia lần lượt từ hàng cao nhất: chia – nhân – trừ – hạ.', 'Số dư luôn bé hơn số chia.'], 'Quên viết chữ số 0 ở thương khi hạ xuống mà không chia được.'],
  divRem: [['Số dư luôn bé hơn số chia.', 'Kiểm tra: thương × số chia + số dư = số bị chia.'], 'Để số dư lớn hơn hoặc bằng số chia.'],
  timesUp: [['Gấp lên mấy lần thì nhân; giảm đi mấy lần thì chia.', 'Số lớn gấp mấy lần số bé: lấy số lớn chia số bé.'], 'Nhầm “gấp lên 3 lần” với “thêm 3 đơn vị”.'],
  expr: [['Có ngoặc: tính trong ngoặc trước.', 'Không có ngoặc: nhân, chia trước; cộng, trừ sau; cùng cấp thì từ trái sang phải.'], 'Tính lần lượt từ trái sang phải dù có phép nhân ở sau.'],
  twoStep: [['Bước 1: tìm cái chưa biết mà đề cần dùng.', 'Bước 2: dùng kết quả bước 1 để trả lời câu hỏi.'], 'Chỉ làm một bước rồi viết luôn đáp số.'],
  perimeter: [['Chu vi = tổng độ dài các cạnh.', 'Hình chữ nhật: (dài + rộng) × 2; hình vuông: cạnh × 4.'], 'Nhầm chu vi với diện tích.'],
  area: [['Hình chữ nhật: dài × rộng; hình vuông: cạnh × cạnh.', 'Đơn vị diện tích có số 2 nhỏ: cm², m²…'], 'Quên đổi về cùng đơn vị trước khi tính.'],
  convert: [['Đơn vị liền kề: độ dài, khối lượng hơn kém 10 lần; diện tích 100 lần; thể tích 1000 lần.', 'Đổi từ lớn sang bé thì nhân, từ bé sang lớn thì chia.'], 'Nhầm hệ số giữa các đơn vị diện tích (100) với độ dài (10).'],
  clock: [['Kim ngắn chỉ giờ, kim dài chỉ phút.', 'Mỗi số trên mặt đồng hồ ứng với 5 phút của kim dài.'], 'Đọc kim dài thành giờ.'],
  money: [['Cộng giá các món để ra tổng tiền.', 'Tiền thối lại = tiền đưa − tổng tiền.'], 'Quên cộng hết các món trước khi tính tiền thối.'],
  round: [['Nhìn chữ số ngay bên phải hàng cần làm tròn.', 'Bé hơn 5 thì giữ nguyên; từ 5 trở lên thì cộng thêm 1.'], 'Nhìn nhầm chữ số ở hàng khác.'],
  place3: [['Mỗi chữ số có giá trị theo hàng: đơn vị, chục, trăm, nghìn…', 'Đọc, viết số theo từng lớp ba chữ số.'], 'Bỏ quên chữ số 0 ở giữa khi viết số.'],
  fracOf: [['Muốn tìm một phần mấy của một số, lấy số đó chia cho số phần.'], 'Lấy số đó nhân thay vì chia.'],
  fracReduce: [['Chia cả tử và mẫu cho cùng một số lớn hơn 1.', 'Rút gọn đến khi không còn chia được nữa (phân số tối giản).'], 'Chỉ chia tử mà quên chia mẫu.'],
  fracCompare: [['Cùng mẫu: tử lớn hơn thì phân số lớn hơn.', 'Khác mẫu: quy đồng rồi so sánh.'], 'So sánh mẫu số lớn hơn là phân số lớn hơn.'],
  fracAdd: [['Cùng mẫu: cộng tử, giữ nguyên mẫu.', 'Khác mẫu: quy đồng mẫu trước rồi cộng.'], 'Cộng cả tử với tử, mẫu với mẫu.'],
  fracSub: [['Cùng mẫu: trừ tử, giữ nguyên mẫu.', 'Khác mẫu: quy đồng trước.'], 'Trừ cả mẫu với mẫu.'],
  fracMul: [['Nhân tử với tử, mẫu với mẫu.', 'Rút gọn trước khi nhân cho nhanh.'], 'Quy đồng mẫu khi nhân (không cần).'],
  fracDivOp: [['Chia cho một phân số = nhân với phân số đảo ngược.'], 'Đảo ngược nhầm phân số thứ nhất.'],
  decOp: [['Cộng, trừ: đặt tính sao cho các dấu phẩy thẳng cột.', 'Nhân: nhân như số tự nhiên, rồi đếm chữ số phần thập phân của cả hai thừa số để đặt dấu phẩy.', 'Chia cho số thập phân: dời dấu phẩy ở số chia và số bị chia sang phải cùng một số chữ số.'], 'Đặt dấu phẩy ở tích sai chỗ, hoặc quên viết dấu phẩy ở thương.'],
  decCompare: [['So phần nguyên trước; bằng nhau thì so lần lượt phần mười, phần trăm…', 'Thêm chữ số 0 vào cuối phần thập phân thì giá trị không đổi.'], 'Nghĩ rằng 2,15 > 2,9 vì 15 > 9.'],
  decRound: [['Nhìn chữ số ngay sau hàng cần làm tròn: từ 5 trở lên thì tăng 1.'], 'Làm tròn nhầm hàng phần mười với phần trăm.'],
  percentOf: [['Tỉ số phần trăm của a và b: a : b × 100%.', 'Tìm p% của n: n × p : 100.'], 'Quên nhân 100 hoặc quên viết kí hiệu %.'],
  ratio: [['Tỉ số của a và b viết là a : b hay a/b.', 'Thứ tự quan trọng: “tỉ số của nam và nữ” thì số nam đứng trước.'], 'Viết ngược thứ tự tỉ số.'],
  sumDiff: [['Số lớn = (tổng + hiệu) : 2.', 'Số bé = (tổng − hiệu) : 2.'], 'Quên chia cho 2.'],
  sumRatio: [['Vẽ sơ đồ đoạn thẳng, tìm tổng (hoặc hiệu) số phần bằng nhau.', 'Giá trị một phần = tổng (hiệu) : số phần.'], 'Cộng số phần khi đề cho hiệu.'],
  motion: [['Vận tốc = quãng đường : thời gian.', 'Quãng đường = vận tốc × thời gian; thời gian = quãng đường : vận tốc.'], 'Không đổi phút ra giờ trước khi tính.'],
  box: [['Thể tích hình hộp chữ nhật = dài × rộng × cao.', 'Diện tích xung quanh = chu vi đáy × chiều cao.'], 'Nhầm diện tích xung quanh với toàn phần (thiếu hai đáy).'],
  timeCalc: [['Đặt tính thẳng cột giờ với giờ, phút với phút.', 'Phút từ 60 trở lên thì đổi ra giờ.'], 'Đổi 1 giờ = 100 phút.'],
  angle: [['Góc nhọn bé hơn góc vuông (90°); góc tù lớn hơn góc vuông và bé hơn góc bẹt (180°).'], 'Nhầm góc tù với góc bẹt.'],
  chart: [['Đọc tên biểu đồ, tên các cột/hàng trước.', 'Tìm đúng cột (hàng) đề hỏi rồi đọc số.'], 'Đọc nhầm cột bên cạnh.'],
  average: [['Trung bình cộng = tổng các số : số các số hạng.'], 'Chia sai số lượng số hạng.'],
  unitRate: [['Bước 1: tìm giá trị một phần (rút về đơn vị).', 'Bước 2: nhân với số phần cần tìm.'], 'Nhân hoặc chia ngay mà không tìm giá trị một phần.'],
  intOp: [['Cộng hai số cùng dấu: cộng giá trị tuyệt đối, giữ dấu chung.', 'Nhân, chia: cùng dấu được dương, khác dấu được âm.'], 'Nhầm dấu khi nhân hai số âm.'],
  solveLinear: [['Chuyển vế phải đổi dấu số hạng.', 'Chia hai vế cho hệ số của x.'], 'Chuyển vế mà quên đổi dấu.'],
  power: [['a<sup>n</sup> là tích của n thừa số a.', 'Nhân cùng cơ số: cộng số mũ; chia cùng cơ số: trừ số mũ.'], 'Tính a<sup>n</sup> thành a × n.'],
  pythag: [['Tam giác vuông: bình phương cạnh huyền = tổng bình phương hai cạnh góc vuông.'], 'Cộng thẳng hai cạnh mà không bình phương.'],
};
function mathTipsFor(grade, title) {
  const r = MATH_RULES.find(r => grade >= r.g1 && grade <= r.g2 && r.re.test(title));
  if (!r) return null;
  for (const [name] of r.skills) if (SKILL_TIPS[name]) return SKILL_TIPS[name];
  return null;
}
/** đặt tính cột cho ví dụ mẫu dạng "a + b = ?", "a − b = ?", "a × b = ?" (số tự nhiên) */
function columnHTML(q, ans) {
  const m = String(q).replace(/<[^>]+>/g, '').match(/^([\d.]+) ([+−×]) ([\d.]+) = \?$/);
  if (!m || /,/.test(ans)) return '';
  const a = m[1].replace(/\./g, ''), b = m[3].replace(/\./g, ''), r = String(ans).replace(/\./g, ''), w = Math.max(a.length, b.length + 1, r.length) + 1;
  const pad = s => s.padStart(w, ' ').replace(/ /g, '&nbsp;');
  return `<div class="col-calc"><div>${pad(a)}</div><div><span class="op">${m[2]}</span>${pad(b).slice(6)}</div><div class="line"></div><div class="res">${pad(r)}</div></div>`;
}
Object.assign(SKILL_TIPS, {
  squares: [['Diện tích là phần bề mặt hình chiếm chỗ: đếm số ô vuông bằng nhau.', 'Ô vuông cạnh 1 cm có diện tích 1 cm² (xăng-ti-mét vuông).'], 'Viết đơn vị diện tích là cm thay vì cm².'],
  shapeName: [['Hình vuông: 4 cạnh bằng nhau, 4 góc vuông. Hình chữ nhật: 4 góc vuông, 2 cặp cạnh đối bằng nhau.', 'Hình tam giác có 3 cạnh; hình tròn không có cạnh.'], 'Gọi hình chữ nhật là hình vuông.'],
  polyOps: [['Cộng, trừ đa thức: nhóm các hạng tử đồng dạng rồi cộng hệ số.', 'Nhân: nhân từng hạng tử với nhau, cộng số mũ của cùng biến.'], 'Quên đổi dấu các hạng tử khi bỏ ngoặc có dấu trừ đằng trước.'],
  prob: [['Xác suất = số kết quả thuận lợi : tổng số kết quả có thể.', 'Xác suất luôn nằm trong khoảng từ 0 đến 1.'], 'Đếm thiếu kết quả có thể xảy ra.'],
  ratExpr: [['Phân thức xác định khi mẫu khác 0.', 'Rút gọn: phân tích tử và mẫu thành nhân tử rồi chia cho nhân tử chung.'], 'Rút gọn từng hạng tử thay vì nhân tử.'],
  similar: [['Hai tam giác đồng dạng: các góc tương ứng bằng nhau, các cạnh tương ứng tỉ lệ.', 'Tỉ số chu vi bằng tỉ số đồng dạng; tỉ số diện tích bằng bình phương tỉ số đồng dạng.'], 'Ghép sai cặp cạnh tương ứng.'],
  polyline: [['Độ dài đường gấp khúc = tổng độ dài các đoạn thẳng.'], 'Bỏ sót một đoạn.'],
  perpPar: [['Hai đường thẳng vuông góc tạo thành 4 góc vuông.', 'Hai đường thẳng song song không bao giờ cắt nhau.'], 'Nhầm hai đường cắt nhau bất kì là vuông góc.'],
  sqrt: [['√a là số không âm mà bình phương bằng a.', '√(a²) = |a|.'], 'Viết √9 = ±3 (căn bậc hai số học luôn không âm).'],
  polyValue: [['Thay giá trị của biến vào biểu thức rồi tính.', 'Chú ý thứ tự: lũy thừa → nhân, chia → cộng, trừ.'], 'Quên ngoặc khi thay số âm: (−2)² = 4.'],
  quadProps: [['Hình bình hành: các cạnh đối song song và bằng nhau, hai đường chéo cắt nhau tại trung điểm mỗi đường.', 'Hình chữ nhật có hai đường chéo bằng nhau; hình thoi có hai đường chéo vuông góc.'], 'Nhầm tính chất đường chéo giữa hình chữ nhật và hình thoi.'],
  linFunc: [['Hàm số bậc nhất y = ax + b (a ≠ 0).', 'a > 0: hàm số đồng biến; a < 0: nghịch biến. b là tung độ gốc.'], 'Nhầm hệ số a với b.'],
  system: [['Phương pháp thế: rút một ẩn từ một phương trình rồi thế vào phương trình kia.', 'Phương pháp cộng: làm hệ số của một ẩn đối nhau rồi cộng hai phương trình.'], 'Tìm được một ẩn rồi quên tìm ẩn còn lại.'],
  freqTable: [['Tần số là số lần giá trị xuất hiện.', 'Tần số tương đối = tần số : tổng số × 100%.'], 'Tổng các tần số không bằng tổng số dữ liệu.'],
  freq: [['Đếm số lần mỗi giá trị xuất hiện, ghi vào bảng.'], 'Đếm trùng hoặc sót.'],
  solidName: [['Khối lập phương: 6 mặt là hình vuông. Khối hộp chữ nhật: 6 mặt là hình chữ nhật.', 'Khối trụ, khối cầu có mặt cong.'], 'Nhầm khối lập phương với khối hộp chữ nhật.'],
  solidRound: [['Hình trụ: V = πr²h; S<sub>xq</sub> = 2πrh.', 'Hình nón: V = ⅓πr²h; hình cầu: V = 4/3·πr³, S = 4πr².'], 'Dùng đường kính thay cho bán kính.'],
  longer: [['So sánh độ dài: đặt thẳng một đầu rồi nhìn đầu kia.', 'Cao hơn, dài hơn, ngắn hơn, thấp hơn.'], 'Không đặt thẳng điểm đầu khi so sánh.'],
  measureWord: [['Đọc kĩ đơn vị đo (cm, kg, l…) và viết đơn vị vào đáp số.', 'Chỉ cộng, trừ các số đo cùng đơn vị.'], 'Quên viết đơn vị ở đáp số.'],
  midpoint: [['Trung điểm M của đoạn AB: M nằm giữa A, B và MA = MB = AB : 2.'], 'Chỉ kiểm tra M nằm giữa mà quên MA = MB.'],
  props: [['Phép cộng, phép nhân có tính chất giao hoán và kết hợp.', 'a × (b + c) = a × b + a × c.'], 'Áp dụng tính chất phân phối cho phép chia sai cách.'],
  mulBig: [['Nhân với số có hai chữ số: tính các tích riêng, tích riêng thứ hai viết lùi sang trái một cột.'], 'Quên viết lùi tích riêng thứ hai.'],
  divBig: [['Chia cho số có hai chữ số: ước lượng thương bằng cách làm tròn số chia.', 'Mỗi lần: chia – nhân – trừ – hạ.'], 'Ước lượng thương quá lớn, phải thử lại.'],
  dataType: [['Dữ liệu định lượng là số; dữ liệu định tính là chữ (màu sắc, loại…).'], 'Coi số thứ tự (mã số) là dữ liệu đo được.'],
  congruent: [['Hai tam giác bằng nhau theo c.c.c, c.g.c hoặc g.c.g.', 'Góc trong c.g.c phải là góc xen giữa hai cạnh.'], 'Dùng góc không xen giữa hai cạnh.'],
  propDirect: [['Tỉ lệ thuận: y = kx, x tăng bao nhiêu lần thì y tăng bấy nhiêu lần.', 'Tỉ lệ nghịch: xy = a, x tăng thì y giảm bấy nhiêu lần.'], 'Nhầm tỉ lệ thuận với tỉ lệ nghịch.'],
  place2: [['Số có hai chữ số gồm chục và đơn vị: 47 = 4 chục và 7 đơn vị.'], 'Viết ngược chữ số chục và đơn vị.'],
  mulTerms: [['Tích = thừa số × thừa số; thương = số bị chia : số chia.'], 'Gọi nhầm tên thành phần.'],
  chance: [['Chắc chắn: luôn xảy ra; không thể: không bao giờ xảy ra; có thể: lúc có lúc không.'], 'Nhầm “có thể” với “chắc chắn”.'],
  bigCompare: [['So số chữ số trước; bằng nhau thì so từng hàng từ trái sang phải.'], 'Đếm sai số chữ số của số lớn.'],
  fracOfNum: [['Tìm phân số của một số: lấy số đó nhân với phân số.', 'Ví dụ ¾ của 20 = 20 : 4 × 3 = 15.'], 'Chỉ chia cho mẫu mà quên nhân với tử.'],
  divisible: [['Chia hết cho 2: chữ số tận cùng chẵn; cho 5: tận cùng 0 hoặc 5.', 'Chia hết cho 3 (9): tổng các chữ số chia hết cho 3 (9).'], 'Dùng dấu hiệu chữ số tận cùng cho 3 và 9.'],
  gcdLcm: [['ƯCLN: tích các thừa số nguyên tố chung với số mũ nhỏ nhất.', 'BCNN: tích các thừa số nguyên tố chung và riêng với số mũ lớn nhất.'], 'Nhầm số mũ nhỏ nhất và lớn nhất.'],
  symmetry: [['Hình có trục đối xứng: gấp theo trục thì hai nửa trùng nhau.', 'Hình có tâm đối xứng: quay 180° quanh tâm thì trùng với chính nó.'], 'Nhầm trục đối xứng với tâm đối xứng.'],
  pointLine: [['Qua hai điểm phân biệt có một và chỉ một đường thẳng.', 'Ba điểm thẳng hàng khi cùng nằm trên một đường thẳng.'], 'Đếm thiếu số đường thẳng tạo bởi các điểm.'],
  parallelAngles: [['Hai đường thẳng song song bị cắt bởi một đường thẳng: các góc so le trong bằng nhau, đồng vị bằng nhau.'], 'Nhầm góc trong cùng phía (bù nhau) với góc so le trong.'],
  triRel: [['Trong tam giác, góc đối diện cạnh lớn hơn là góc lớn hơn.', 'Đường vuông góc ngắn hơn mọi đường xiên.'], 'Ghép nhầm cạnh với góc đối diện.'],
  concur: [['Ba đường trung tuyến cắt nhau tại trọng tâm (cách đỉnh ⅔ trung tuyến).', 'Ba đường trung trực cắt nhau tại tâm đường tròn ngoại tiếp.'], 'Nhầm tỉ lệ ⅔ thành ½.'],
  polyDeg: [['Bậc của đa thức là bậc cao nhất của hạng tử (sau khi thu gọn).'], 'Không thu gọn trước khi tìm bậc.'],
  cubeId: [['(a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; a² − b² = (a − b)(a + b).', '(a + b)³ = a³ + 3a²b + 3ab² + b³.'], 'Viết (a + b)² = a² + b².'],
  pyramid: [['Thể tích hình chóp = ⅓ × diện tích đáy × chiều cao.'], 'Quên nhân ⅓.'],
  ineq: [['Nhân hoặc chia hai vế cho số âm thì đổi chiều bất đẳng thức.'], 'Chia cho số âm mà không đổi chiều.'],
  trig: [['sin = đối/huyền; cos = kề/huyền; tan = đối/kề.'], 'Nhầm cạnh đối và cạnh kề.'],
  circlePos: [['So sánh khoảng cách d với bán kính R: d < R thì cắt, d = R thì tiếp xúc, d > R thì không giao.'], 'So sánh d với đường kính thay cho bán kính.'],
  quad: [['Phương trình ax² + bx + c = 0: Δ = b² − 4ac.', 'Δ > 0: 2 nghiệm; Δ = 0: nghiệm kép; Δ < 0: vô nghiệm.'], 'Quên dấu của b khi tính Δ.'],
  prob2: [['Liệt kê không gian mẫu (dùng bảng hoặc sơ đồ cây), đếm kết quả thuận lợi.'], 'Bỏ sót các kết quả có thứ tự khác nhau.'],
  inscribed: [['Góc nội tiếp bằng nửa số đo cung bị chắn.', 'Góc nội tiếp chắn nửa đường tròn là góc vuông.'], 'Lấy bằng số đo cung (không chia đôi).'],
  moreLess: [['Nhiều hơn: cộng; ít hơn: trừ.'], 'Đọc ngược “nhiều hơn” và “ít hơn”.'],
  split: [['Tách một số thành hai phần: 7 = 3 + 4 = 2 + 5 …'], 'Hai phần cộng lại không bằng số ban đầu.'],
  position: [['Trên – dưới, trái – phải, trước – sau, ở giữa.'], 'Nhầm bên trái với bên phải của mình.'],
  dayHour: [['Một ngày có 24 giờ; buổi sáng, trưa, chiều, tối.'], 'Nhầm 13 giờ với 3 giờ sáng.'],
  terms: [['Số hạng + số hạng = tổng; số bị trừ − số trừ = hiệu.'], 'Gọi nhầm tên các thành phần.'],
  diffMore: [['Muốn biết A nhiều hơn B bao nhiêu: lấy A − B.'], 'Cộng thay vì trừ.'],
  mulMeaning: [['Phép nhân là phép cộng các số hạng bằng nhau: 3 + 3 + 3 + 3 = 3 × 4.'], 'Viết nhầm thứ tự thừa số và số lần.'],
  circle: [['Tâm, bán kính, đường kính: đường kính = 2 × bán kính.'], 'Nhầm bán kính với đường kính.'],
  sides: [['Đếm số cạnh và số đỉnh của hình: tam giác 3, tứ giác 4.'], 'Đếm một cạnh hai lần.'],
  temp: [['Đọc nhiệt độ trên nhiệt kế theo vạch chia; đơn vị °C.'], 'Đọc nhầm vạch chia.'],
  roman: [['I = 1, V = 5, X = 10. Chữ nhỏ đứng trước chữ lớn thì trừ (IV = 4), đứng sau thì cộng (VI = 6).'], 'Đọc IX thành 11.'],
  evenOdd: [['Số chẵn tận cùng 0, 2, 4, 6, 8; số lẻ tận cùng 1, 3, 5, 7, 9.'], 'Nhìn chữ số đầu thay vì chữ số tận cùng.'],
  letterExpr: [['Thay chữ bằng số rồi tính giá trị biểu thức.'], 'Quên tính theo thứ tự phép tính.'],
  seq: [['Tìm quy luật: hiệu (hoặc thương) giữa hai số liền nhau.'], 'Chỉ nhìn hai số đầu mà không kiểm tra cả dãy.'],
  mul10: [['Nhân với 10, 100, 1000: thêm 1, 2, 3 chữ số 0 vào bên phải.', 'Chia cho 10, 100, 1000: bớt 1, 2, 3 chữ số 0 ở tận cùng.'], 'Thêm thiếu hoặc thừa chữ số 0.'],
  estimate: [['Làm tròn các số rồi tính để ước lượng kết quả.'], 'Làm tròn sai hàng.'],
  fracRead: [['Mẫu số: số phần bằng nhau; tử số: số phần được tô màu.'], 'Viết ngược tử và mẫu.'],
  fracDiv: [['Phép chia số tự nhiên có thể viết thành phân số: a : b = a/b.'], 'Đảo ngược tử và mẫu.'],
  fracEq: [['Nhân hoặc chia cả tử và mẫu với cùng một số (khác 0) được phân số bằng nó.'], 'Chỉ nhân tử hoặc chỉ nhân mẫu.'],
  fracCommon: [['Quy đồng: tìm mẫu số chung, nhân cả tử và mẫu với thừa số phụ.'], 'Quên nhân tử số với thừa số phụ.'],
  fracOps: [['Cộng, trừ: quy đồng; nhân: tử × tử, mẫu × mẫu; chia: nhân với phân số đảo ngược.'], 'Cộng thẳng tử với tử, mẫu với mẫu.'],
  decFrac: [['Phân số thập phân có mẫu 10, 100, 1000…', 'Viết thành số thập phân: số chữ số sau dấu phẩy bằng số chữ số 0 ở mẫu.'], 'Viết 7/100 = 0,7.'],
  mixed: [['Hỗn số = phần nguyên + phân số. Đổi ra phân số: (nguyên × mẫu + tử)/mẫu.'], 'Quên cộng tử số.'],
  decRead: [['Phần nguyên bên trái dấu phẩy, phần thập phân bên phải.', 'Chữ số thứ nhất sau dấu phẩy là hàng phần mười.'], 'Nhầm hàng phần mười với hàng phần trăm.'],
  decUnit: [['Viết số đo dưới dạng số thập phân: 3 m 25 cm = 3,25 m.'], 'Viết 3 m 5 cm = 3,5 m (đúng là 3,05 m).'],
  mapScale: [['Độ dài thật = độ dài trên bản đồ × mẫu số tỉ lệ.', 'Nhớ đổi đơn vị (cm → m → km).'], 'Quên đổi đơn vị.'],
  cubeCount: [['Đếm theo từng tầng hoặc dùng: dài × rộng × cao (số hình lập phương nhỏ).'], 'Bỏ sót các khối bị che khuất.'],
  setCount: [['Tập hợp viết bằng dấu ngoặc nhọn { }, mỗi phần tử chỉ viết một lần.'], 'Viết một phần tử hai lần.'],
  prime: [['Số nguyên tố chỉ có hai ước là 1 và chính nó.', '0 và 1 không phải số nguyên tố; 2 là số nguyên tố chẵn duy nhất.'], 'Coi 1 là số nguyên tố.'],
  intCompare: [['Trên trục số, số bên phải lớn hơn.', 'Số âm nào có giá trị tuyệt đối lớn hơn thì nhỏ hơn.'], 'Nghĩ rằng −8 > −3.'],
  bracket: [['Bỏ ngoặc có dấu “−” đằng trước thì đổi dấu mọi số hạng trong ngoặc.'], 'Chỉ đổi dấu số hạng đầu tiên.'],
  rationalSet: [['Số hữu tỉ viết được dưới dạng a/b (a, b nguyên, b ≠ 0).'], 'Coi số thập phân vô hạn không tuần hoàn là số hữu tỉ.'],
  powerQ: [['Lũy thừa của số hữu tỉ: (a/b)<sup>n</sup> = a<sup>n</sup>/b<sup>n</sup>.', 'Nhân cùng cơ số cộng số mũ; lũy thừa của lũy thừa nhân số mũ.'], 'Nhầm cộng và nhân số mũ.'],
  repeatDec: [['Phân số tối giản có mẫu chỉ chứa thừa số 2, 5 thì viết được thành số thập phân hữu hạn; còn lại là vô hạn tuần hoàn.'], 'Không rút gọn phân số trước khi xét mẫu.'],
  angleSpecial: [['Hai góc kề bù có tổng 180°; hai góc đối đỉnh bằng nhau.'], 'Nhầm kề bù với đối đỉnh.'],
  theorem: [['Định lí gồm giả thiết (điều cho biết) và kết luận (điều suy ra).'], 'Viết nhầm giả thiết thành kết luận.'],
  angleTri: [['Tổng ba góc của một tam giác bằng 180°.', 'Góc ngoài bằng tổng hai góc trong không kề với nó.'], 'Cộng cả góc ngoài vào tổng 180°.'],
  isoAngle: [['Tam giác cân: hai góc ở đáy bằng nhau.', 'Tam giác đều: mỗi góc 60°.'], 'Coi góc ở đỉnh bằng góc ở đáy.'],
  proportion: [['Tỉ lệ thức a/b = c/d ⇔ a·d = b·c.'], 'Nhân chéo sai cặp.'],
  ratioSeq: [['Dãy tỉ số bằng nhau: a/b = c/d = (a + c)/(b + d).'], 'Cộng tử mà không cộng mẫu.'],
  triIneq: [['Mỗi cạnh của tam giác nhỏ hơn tổng và lớn hơn hiệu hai cạnh còn lại.'], 'Chỉ kiểm tra một cặp cạnh.'],
  prism: [['Lăng trụ đứng: V = diện tích đáy × chiều cao; S<sub>xq</sub> = chu vi đáy × chiều cao.'], 'Nhân thêm ⅓ như hình chóp.'],
  identity: [['Bảy hằng đẳng thức đáng nhớ: bình phương của tổng, hiệu; hiệu hai bình phương; lập phương của tổng, hiệu; tổng, hiệu hai lập phương.'], 'Thiếu hạng tử 2ab.'],
  factor: [['Phân tích thành nhân tử: đặt nhân tử chung, dùng hằng đẳng thức, nhóm hạng tử.'], 'Đặt nhân tử chung còn sót.'],
  angleQuad: [['Tổng bốn góc của một tứ giác bằng 360°.'], 'Dùng 180° như tam giác.'],
  thales: [['Đường thẳng song song với một cạnh tam giác chia hai cạnh còn lại thành các đoạn tỉ lệ.'], 'Lập tỉ số sai cặp đoạn.'],
  midline: [['Đường trung bình của tam giác song song với cạnh thứ ba và bằng nửa cạnh ấy.'], 'Lấy bằng cả cạnh thứ ba.'],
  bisectorThm: [['Đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề.'], 'Ghép sai cạnh kề với đoạn.'],
  interest: [['Lãi = vốn × lãi suất × số kì. Tiền nhận = vốn + lãi.'], 'Quên cộng tiền vốn.'],
  wordLinear: [['Chọn ẩn, đặt điều kiện; lập phương trình; giải; đối chiếu điều kiện rồi trả lời.'], 'Quên kiểm tra điều kiện của ẩn.'],
  wordSystem: [['Chọn hai ẩn, lập hai phương trình từ hai dữ kiện, giải hệ.'], 'Dùng một dữ kiện cho cả hai phương trình.'],
  wordQuad: [['Lập phương trình bậc hai, giải, loại nghiệm không thỏa mãn điều kiện.'], 'Giữ cả nghiệm âm cho đại lượng độ dài.'],
  sqrtMul: [['√a · √b = √(ab); √a : √b = √(a/b) (a ≥ 0, b > 0).'], 'Viết √a + √b = √(a + b).'],
  sqrtOps: [['Đưa thừa số ra ngoài dấu căn: √(a²b) = |a|√b.', 'Trục căn thức ở mẫu bằng cách nhân với biểu thức liên hợp.'], 'Cộng các căn không đồng dạng.'],
  circleIntro: [['Đường tròn tâm O bán kính R gồm các điểm cách O một khoảng R.'], 'Nhầm hình tròn với đường tròn.'],
  circleChord: [['Đường kính là dây lớn nhất.', 'Đường kính vuông góc với dây thì đi qua trung điểm dây.'], 'Cho rằng dây nào cũng đi qua tâm.'],
  arc: [['Độ dài cung n°: l = πRn/180.', 'Diện tích hình quạt: S = πR²n/360.'], 'Dùng 360 cho độ dài cung.'],
  parabola: [['Đồ thị y = ax² là parabol đỉnh O; a > 0 bề lõm hướng lên, a < 0 hướng xuống.'], 'Nhầm dấu của a với hướng parabol.'],
  sampleSpace: [['Không gian mẫu là tập hợp tất cả kết quả có thể xảy ra của phép thử.'], 'Bỏ sót kết quả.'],
  circumcircle: [['Tâm đường tròn ngoại tiếp tam giác là giao điểm ba đường trung trực.', 'Tam giác vuông: tâm là trung điểm cạnh huyền.'], 'Nhầm với giao điểm ba đường phân giác.'],
  regularPoly: [['Đa giác đều n cạnh: mỗi góc = (n − 2) × 180° : n.'], 'Quên trừ 2.'],
  econ: [['Giá sau giảm p% = giá gốc × (100 − p)%.', 'Lãi = giá bán − giá vốn.'], 'Trừ thẳng p thay vì p%.'],
  intDiv: [['Chia hai số nguyên: chia giá trị tuyệt đối, cùng dấu được dương, khác dấu được âm.'], 'Sai dấu của thương.'],
  century: [['Thế kỉ I: năm 1–100; thế kỉ XXI: năm 2001–2100.', '1 thế kỉ = 100 năm.'], 'Nhầm năm 2000 thuộc thế kỉ XXI.'],
  circleLen: [['Chu vi hình tròn C = d × 3,14 = r × 2 × 3,14.', 'Diện tích S = r × r × 3,14.'], 'Dùng đường kính trong công thức diện tích.'],
  order6: [['Thứ tự thực hiện: ngoặc → lũy thừa → nhân, chia → cộng, trừ.'], 'Tính cộng trước nhân.'],
  weekday: [['Một tuần có 7 ngày; cùng thứ cách nhau 7, 14, 21… ngày.'], 'Đếm cả ngày bắt đầu.'],
  neighbor: [['Số liền trước = số đó − 1; số liền sau = số đó + 1.'], 'Nhầm liền trước với liền sau.'],
});

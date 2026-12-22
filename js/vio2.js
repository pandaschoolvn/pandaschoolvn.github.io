/* PandaSchool – dạng toán kiểu Violympic LỚP 7–9, do PandaSchool tự soạn (số liệu sinh ngẫu nhiên).
   Bổ sung vào VIO.LIST và ADV_MATH; lv: 1 cấp trường, 2 cấp huyện, 3 cấp tỉnh. Nạp sau vio.js. */
'use strict';
(() => {
  const V = (id, name, icon, g1, g2, lv, re, tips, gen) => ({ id, name, icon, g1, g2, lv, re, mang: 'vio', tips, gen });
  const NI = (q, c, ex, o = {}) => NUM(q, c, ex, '', Object.assign({ inp: .65, min: c < 0 ? -1e9 : 0 }, o));
  const nz = (a, b) => { let x; do x = ri(a, b); while (!x); return x; };
  const sg = x => x < 0 ? `− ${fmt(-x)}` : `+ ${fmt(x)}`, neg = x => x < 0 ? `(−${fmt(-x)})` : fmt(x), sh = x => x < 0 ? `−${fmt(-x)}` : fmt(x);
  const co = (a, v) => a === 1 ? v : a === -1 ? '−' + v : sh(a) + v;            // hệ số đứng đầu
  const cs = (a, v) => (a < 0 ? '− ' : '+ ') + (Math.abs(a) === 1 ? '' : fmt(Math.abs(a))) + v; // hệ số đứng sau
  const PY = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];

  const LIST = [
    V('w_huuti', 'Tìm x với số hữu tỉ, giá trị tuyệt đối', '🎯', 7, 8, 1, /hữu tỉ|số thực|giá trị tuyệt đối|chuyển vế/i, [['|A| = k (k > 0) thì A = k hoặc A = −k.', 'Tổng hai nghiệm của |x − a| = k luôn bằng 2a.'], 'Chỉ lấy một trường hợp của giá trị tuyệt đối.'], () => {
      const a = nz(-12, 12), k = ri(2, 15), t = ri(0, 2);
      if (t === 0) return NI(`Tính tổng tất cả các giá trị của x thỏa mãn |x ${sg(-a)}| = ${k}.`, 2 * a, `x ${sg(-a)} = ±${k} → x = ${sh(a + k)} hoặc x = ${sh(a - k)}. Tổng = ${sh(2 * a)}.`, { w: [a + k, a] });
      if (t === 1) return NI(`Có bao nhiêu số nguyên x thỏa mãn |x ${sg(-a)}| < ${k}?`, 2 * k - 1, `−${k} < x ${sg(-a)} < ${k} → x nhận các số nguyên từ ${sh(a - k + 1)} đến ${sh(a + k - 1)}: ${2 * k - 1} số.`, { w: [2 * k, 2 * k + 1, k] });
      const c = ri(3, 40); return NI(`Tìm giá trị nhỏ nhất của biểu thức A = |x ${sg(-a)}| + ${c}.`, c, `|x ${sg(-a)}| ≥ 0 nên A ≥ ${c}, dấu “=” khi x = ${sh(a)}.`, { w: [c + Math.abs(a), a] }); }),
    V('w_luythua', 'Lũy thừa: so sánh, tìm số mũ, chữ số tận cùng', '🔋', 7, 9, 2, /lu[ỹy] thừa|lũy thừa/i, [['Đưa về cùng cơ số hoặc cùng số mũ.', 'Chữ số tận cùng của lũy thừa lặp lại theo chu kì.'], 'Nhân số mũ khi nhân hai lũy thừa cùng cơ số (phải cộng).'], () => {
      const t = ri(0, 2);
      if (t === 0) { const b = pick([2, 3]), m = ri(2, 4), n = ri(2, 9); return NI(`Tìm số tự nhiên n biết ${b ** m}<sup>n</sup> = ${b}<sup>${m * n}</sup>.`, n, `${b ** m} = ${b}<sup>${m}</sup> nên ${b}<sup>${m}n</sup> = ${b}<sup>${m * n}</sup> → n = ${n}.`, { w: [m * n] }); }
      if (t === 1) { const b = pick([2, 3, 7, 8]), n = ri(20, 2030), cyc = [1, 2, 3, 4].map(k => b ** k % 10), r = cyc[(n - 1) % 4]; return NI(`Tìm chữ số tận cùng của ${b}<sup>${n}</sup>.`, r, `Chữ số tận cùng lặp theo chu kì 4: ${cyc.join(', ')}. ${fmt(n)} chia 4 dư ${n % 4}${n % 4 ? '' : ' (lấy số cuối chu kì)'} → ${r}.`); }
      const n = ri(3, 8), k = pick([2, 3, 5]); return NI(`Rút gọn A = 1 + ${k} + ${k}<sup>2</sup> + … + ${k}<sup>${n}</sup> rồi tính giá trị của ${k === 2 ? '' : k - 1 + 'A'}${k === 2 ? 'A' : ''} + 1. Kết quả là ${k} mũ mấy?`, n + 1, `${k}A − A = ${k}<sup>${n + 1}</sup> − 1 nên ${k === 2 ? 'A' : k - 1 + 'A'} + 1 = ${k}<sup>${n + 1}</sup>.`, { w: [n] }); }),
    V('w_daytiso', 'Dãy tỉ số bằng nhau, chia theo tỉ lệ', '⚖️', 7, 8, 1, /tỉ lệ|tỉ số bằng nhau|tỉ lệ thức/i, [['x/a = y/b = z/c = (x + y + z)/(a + b + c).', 'Tỉ lệ nghịch với a, b thì tỉ lệ thuận với 1/a, 1/b.'], 'Dùng tổng khi đề cho hiệu.'], () => {
      const [a, b, c] = sample([2, 3, 4, 5, 6, 7], 3), k = ri(3, 15), t = ri(0, 2);
      if (t === 0) return NI(`Ba số x, y, z tỉ lệ với ${a}; ${b}; ${c} và x + y + z = ${(a + b + c) * k}. Tìm x.`, a * k, `x/${a} = y/${b} = z/${c} = ${(a + b + c) * k}/${a + b + c} = ${k} → x = ${a * k}.`, { w: [b * k, c * k] });
      if (t === 1) { const d = Math.abs(a - b); return NI(`Biết x/${Math.max(a, b)} = y/${Math.min(a, b)} và x − y = ${d * k}. Tính x + y.`, (a + b) * k, `Mỗi tỉ số bằng ${d * k}/${d} = ${k}. x + y = ${a + b} × ${k} = ${(a + b) * k}.`, { w: [d * k * 2] }); }
      const m = ri(2, 5) * 2, d = ri(2, 6) * 3, e = pick([2, 3]); return NI(`${m} người làm xong một công việc trong ${d} ngày. Hỏi ${m * e} người (năng suất như nhau) làm xong công việc đó trong bao nhiêu ngày?`, d / e % 1 ? m * d / (m * e) : d / e, `Số người và số ngày tỉ lệ nghịch: ${m} × ${d} : ${m * e} = ${fmt(d / e)} ngày.`, { u: 'ngày', w: [d * e] }); }),
    V('w_dathuc', 'Giá trị, hệ số, nghiệm của đa thức', '🧮', 7, 8, 2, /đa thức|biểu thức đại số|đơn thức/i, [['Tổng các hệ số của P(x) bằng P(1).', 'x = a là nghiệm khi P(a) = 0.'], 'Quên hệ số tự do khi tính tổng hệ số.'], () => {
      const t = ri(0, 2), a = nz(-6, 6), b = nz(-9, 9), c = nz(-9, 9);
      if (t === 0) { const n = ri(3, 6), k = ri(2, 4); return NI(`Tính tổng các hệ số của đa thức P(x) = (${k}x − 1)<sup>${n}</sup> sau khi khai triển.`, (k - 1) ** n, `Tổng các hệ số bằng P(1) = (${k} − 1)<sup>${n}</sup> = ${(k - 1) ** n}.`, { w: [k ** n] }); }
      if (t === 1) { const x = nz(-3, 3), v = a * x * x + b * x + c; return NI(`Cho P(x) = ${co(a, 'x²')} ${cs(b, 'x')} ${sg(c)}. Tính P(${sh(x)}).`, v, `P(${sh(x)}) = ${sh(a)} · ${x * x} ${sg(b * x)} ${sg(c)} = ${sh(v)}.`, { w: [a * x * x - b * x + c] }); }
      const r = nz(-5, 5), m = -(r * r + b * r); return NI(`Tìm m để đa thức x² ${cs(b, 'x')} + m có nghiệm x = ${sh(r)}.`, m, `Thay x = ${sh(r)}: ${r * r} ${sg(b * r)} + m = 0 → m = ${sh(m)}.`, { w: [-m] }); }),
    V('w_gocsongsong', 'Góc: tam giác, tia phân giác, song song', '📐', 7, 8, 1, /góc|tam giác bằng nhau|tam giác cân|song song/i, [['Tổng ba góc tam giác là 180°.', 'Hai tia phân giác trong của góc B, C cắt nhau tại I: góc BIC = 90° + A/2.'], 'Nhầm góc ngoài với góc trong.'], () => {
      const t = ri(0, 2), A = 2 * ri(15, 60);
      if (t === 0) return NI(`Tam giác ABC có góc A = ${A}°. Hai tia phân giác của góc B và góc C cắt nhau tại I. Tính số đo góc BIC.`, 90 + A / 2, `Góc BIC = 180° − (B + C)/2 = 180° − (180° − ${A}°)/2 = ${90 + A / 2}°.`, { u: '°', w: [180 - A, 90 - A / 2] });
      if (t === 1) { const b = ri(20, Math.min(70, 170 - A)); return NI(`Tam giác ABC có góc A = ${A}°, góc B = ${b}°. Tính số đo góc ngoài tại đỉnh C.`, A + b, `Góc ngoài tại C bằng tổng hai góc trong không kề: ${A}° + ${b}° = ${A + b}°.`, { u: '°', w: [180 - A - b] }); }
      const [x, y, z] = pick([[1, 2, 3], [2, 3, 4], [3, 4, 5], [1, 3, 5], [2, 3, 5]]), s = x + y + z; return NI(`Ba góc A, B, C của một tam giác tỉ lệ với ${x}; ${y}; ${z}. Tính số đo góc lớn nhất.`, 180 / s * z, `Mỗi phần: 180° : ${s} = ${180 / s}°. Góc lớn nhất: ${180 / s * z}°.`, { u: '°' }); }),
    V('w_bacanh', 'Bất đẳng thức tam giác, đếm tam giác', '🔺', 7, 8, 2, /ba cạnh|quan hệ giữa|trung tuyến/i, [['Mỗi cạnh lớn hơn hiệu và nhỏ hơn tổng hai cạnh kia.', 'Trọng tâm cách đỉnh 2/3 độ dài đường trung tuyến.'], 'Lấy cả hai đầu mút.'], () => {
      const a = ri(3, 12), b = a + ri(1, 8);
      if (Math.random() < .6) return NI(`Một tam giác có hai cạnh dài ${a} cm và ${b} cm, cạnh thứ ba là số nguyên (cm). Hỏi cạnh thứ ba có bao nhiêu giá trị?`, 2 * a - 1, `${b - a} < x < ${a + b} → x từ ${b - a + 1} đến ${a + b - 1}: ${2 * a - 1} giá trị.`, { w: [2 * a, 2 * a + 1] });
      const m = 3 * ri(2, 12); return NI(`Tam giác ABC có đường trung tuyến AM = ${m} cm, trọng tâm G. Tính độ dài AG.`, m / 3 * 2, `AG = 2/3 AM = ${m / 3 * 2} cm.`, { u: 'cm', w: [m / 3, m / 2] }); }),
    V('w_hdt', 'Hằng đẳng thức: tính giá trị', '✨', 8, 9, 1, /hằng đẳng thức|bình phương|lập phương|nhân tử|đa thức/i, [['a² + b² = (a + b)² − 2ab.', 'a³ + b³ = (a + b)³ − 3ab(a + b).'], 'Viết (a + b)² = a² + b².'], () => {
      const a = ri(1, 9), b = nz(-6, 9), s = a + b, p = a * b, t = ri(0, 3);
      if (t === 0) return NI(`Cho a + b = ${sh(s)} và ab = ${sh(p)}. Tính a² + b².`, s * s - 2 * p, `a² + b² = (a + b)² − 2ab = ${s * s} − 2 · ${neg(p)} = ${s * s - 2 * p}.`, { w: [s * s, s * s + 2 * p] });
      if (t === 1) return NI(`Cho a + b = ${sh(s)} và ab = ${sh(p)}. Tính a³ + b³.`, s ** 3 - 3 * p * s, `a³ + b³ = (a + b)³ − 3ab(a + b) = ${sh(s ** 3)} − 3 · ${neg(p)} · ${neg(s)} = ${sh(s ** 3 - 3 * p * s)}.`, { w: [s ** 3] });
      if (t === 2) { const x = ri(3, 9); return NI(`Cho x + 1/x = ${x}. Tính x² + 1/x².`, x * x - 2, `(x + 1/x)² = x² + 2 + 1/x² → x² + 1/x² = ${x * x} − 2 = ${x * x - 2}.`, { w: [x * x, x * x + 2] }); }
      const m = nz(-9, 9), c = ri(1, 30); return NI(`Tìm giá trị nhỏ nhất của biểu thức A = x² ${cs(2 * m, 'x')} ${sg(m * m + c)}.`, c, `A = (x ${sg(m)})² + ${c} ≥ ${c}.`, { w: [m * m + c] }); }),
    V('w_chiahet', 'Số nguyên: tìm x để biểu thức nguyên, chính phương', '🔢', 7, 9, 3, /hữu tỉ|phân thức|chia hết|nhân tử/i, [['a/(x + b) là số nguyên khi x + b là ước của a.', 'Nhớ lấy cả ước âm.'], 'Quên các ước âm.'], () => {
      const d = pick([2, 3, 5, 7, 4, 6, 9, 10, 12]), nU = [...Array(d)].filter((_, i) => d % (i + 1) === 0).length;
      if (Math.random() < .5) { const b = nz(-5, 5); return NI(`Có bao nhiêu số nguyên x để phân số ${d}/(x ${sg(b)}) có giá trị là số nguyên?`, 2 * nU, `x ${sg(b)} là ước của ${d}. Số ${d} có ${nU} ước dương và ${nU} ước âm → ${2 * nU} giá trị.`, { w: [nU] }); }
      const p = pick([7, 11, 13, 15, 17, 19, 21, 23, 5]), fs = []; for (let i = 1; i * i < p; i++) if (p % i === 0) fs.push([i, p / i]); const mx = Math.max(...fs.map(([u, v]) => (v - u) / 2));
      return NI(`Tìm số tự nhiên n lớn nhất để n² + ${p} là số chính phương.`, mx, `n² + ${p} = m² → (m − n)(m + n) = ${p}. Lớn nhất khi m − n = 1, m + n = ${p} → n = ${mx}.`, { w: [p, mx + 1] }); }),
    V('w_pt', 'Phương trình, bài toán lập phương trình', '📝', 8, 9, 2, /phương trình|bài toán bằng cách/i, [['Đặt ẩn, viết các đại lượng còn lại theo ẩn.', 'Đối chiếu nghiệm với điều kiện của bài toán.'], 'Quên đổi đơn vị thời gian.'], () => {
      const t = ri(0, 2);
      if (t === 0) { for (;;) { const v1 = 5 * ri(6, 12), v2 = v1 + 5 * ri(1, 5), S = ri(2, 24) * 30, d = (S / v1 - S / v2) * 60; if (d % 5 || d < 10 || d > 120) continue; return NI(`Một người đi từ A đến B với vận tốc ${v1} km/h, lúc về đi với vận tốc ${v2} km/h nên thời gian về ít hơn thời gian đi ${d} phút. Tính quãng đường AB.`, S, `Gọi AB dài x km: x/${v1} − x/${v2} = ${d}/60 → x = ${S}.`, { u: 'km' }); } }
      if (t === 1) { const a = nz(-5, 5), b = nz(-5, 5); if (a === b) return null; return NI(`Tính tổng các nghiệm của phương trình (x ${sg(-a)})(x ${sg(-b)}) = 0.`, a + b, `x = ${sh(a)} hoặc x = ${sh(b)}. Tổng: ${sh(a + b)}.`, { w: [-(a + b), a * b] }); }
      const a = ri(2, 6), b = a + ri(1, 6), T0 = a * b / (a + b); if (a * b % (a + b) && (a * b * 2) % (a + b) && (a * b * 5) % (a + b)) return null; return NI(`Hai vòi cùng chảy vào một bể cạn. Chảy một mình, vòi thứ nhất đầy bể sau ${a} giờ, vòi thứ hai đầy bể sau ${b} giờ. Hỏi cả hai vòi cùng chảy thì sau bao nhiêu giờ đầy bể?`, +T0.toFixed(4), `Mỗi giờ: 1/${a} + 1/${b} = ${a + b}/${a * b} bể. Thời gian: ${a * b} : ${a + b} = ${fmt(+T0.toFixed(4))} giờ.`, { u: 'giờ', w: [(a + b) / 2] }); }),
    V('w_tugiac', 'Tứ giác, diện tích, Pythagore', '🔷', 8, 9, 2, /tứ giác|hình thang|hình thoi|hình bình hành|hình chữ nhật|pytha|trung bình của tam giác/i, [['Tổng bốn góc của tứ giác là 360°.', 'Hình thoi: cạnh² = (d₁/2)² + (d₂/2)².'], 'Quên chia đôi đường chéo.'], () => {
      const [a, b, c] = pick(PY), k = ri(1, 3), t = ri(0, 3);
      if (t === 0) return NI(`Hình thoi có hai đường chéo dài ${2 * a * k} cm và ${2 * b * k} cm. Tính độ dài cạnh hình thoi.`, c * k, `Cạnh² = ${a * k}² + ${b * k}² = ${(c * k) ** 2} → cạnh = ${c * k} cm.`, { u: 'cm', w: [(a + b) * k] });
      if (t === 1) return NI(`Tam giác vuông có hai cạnh góc vuông ${a * k} cm và ${b * k} cm. Tính độ dài đường trung tuyến ứng với cạnh huyền.`, c * k / 2, `Cạnh huyền ${c * k} cm; trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: ${fmt(c * k / 2)} cm.`, { u: 'cm', w: [c * k] });
      if (t === 2) { const m = ri(3, 12), h = ri(3, 12), n = m + 2 * ri(1, 5); return NI(`Hình thang có đường trung bình dài ${(m + n) / 2} cm và chiều cao ${h} cm. Tính diện tích hình thang.`, (m + n) / 2 * h, `Diện tích = đường trung bình × chiều cao = ${(m + n) / 2} × ${h} = ${(m + n) / 2 * h} cm².`, { u: 'cm²', w: [(m + n) / 4 * h] }); }
      const x = pick([[1, 2, 3, 4], [2, 3, 3, 4], [1, 2, 2, 4], [3, 4, 5, 6]]), s = x.reduce((p, q) => p + q); return NI(`Tứ giác ABCD có các góc A, B, C, D tỉ lệ với ${x.join('; ')}. Tính số đo góc D.`, 360 / s * x[3], `Mỗi phần: 360° : ${s} = ${360 / s}°. Góc D = ${360 / s * x[3]}°.`, { u: '°' }); }),
    V('w_dongdang', 'Thalès, tam giác đồng dạng, tỉ số diện tích', '📏', 8, 9, 2, /thal|đồng dạng|phân giác/i, [['Tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng.', 'Đường phân giác chia cạnh đối diện theo tỉ lệ hai cạnh kề.'], 'Lấy tỉ số diện tích bằng tỉ số đồng dạng.'], () => {
      const t = ri(0, 2), a = ri(2, 5), b = a + ri(1, 3), k = ri(2, 8);
      if (t === 0) return NI(`Tam giác ABC đồng dạng với tam giác MNP theo tỉ số ${a}/${b}. Diện tích tam giác ABC là ${a * a * k} cm². Tính diện tích tam giác MNP.`, b * b * k, `Tỉ số diện tích: (${a}/${b})² = ${a * a}/${b * b} → S(MNP) = ${a * a * k} · ${b * b}/${a * a} = ${b * b * k} cm².`, { u: 'cm²', w: Number.isInteger(a * a * k * b / a) ? [a * k * b] : [] });
      if (t === 1) return NI(`Tam giác ABC có AB = ${a * 2} cm, AC = ${b * 2} cm, BC = ${a + b} cm, AD là đường phân giác trong. Tính độ dài BD.`, a, `BD/DC = AB/AC = ${a}/${b}, BD + DC = ${a + b} → BD = ${a} cm.`, { u: 'cm', w: [b] });
      const h = ri(1, 2), s = pick([2, 4, 5]), S = s * ri(4, 12); return NI(`Cùng một lúc, một cọc cao ${h} m có bóng dài ${s} m, một cột cờ có bóng dài ${S} m. Tính chiều cao cột cờ.`, S / s * h, `Hai tam giác đồng dạng: chiều cao = ${h} · ${S} : ${s} = ${S / s * h} m.`, { u: 'm', w: [S / h] }); }),
    V('w_can', 'Căn bậc hai: rút gọn, tính giá trị', '√', 9, 9, 1, /căn/i, [['√(a ± 2√b) với a = m + n, b = mn thì bằng √m ± √n.', '√(A²) = |A|.'], 'Viết √(a + b) = √a + √b.'], () => {
      const t = ri(0, 2), n = ri(2, 9);
      if (t === 0) { const N = ri(3, 12) ** 2; return NI(`Tính giá trị của biểu thức: 1/(√1 + √2) + 1/(√2 + √3) + … + 1/(√${N - 1} + √${N}).`, Math.sqrt(N) - 1, `Trục căn thức: mỗi số hạng 1/(√k + √(k+1)) = √(k+1) − √k. Tổng = √${N} − 1 = ${Math.sqrt(N) - 1}.`, { w: [Math.sqrt(N), Math.sqrt(N) + 1] }); }
      if (t === 1) { const m = pick([2, 3, 5, 6, 7]); if (n * n <= m) return null; return NI(`Rút gọn A = √(${n * n + m} + ${2 * n}√${m}) + √(${n * n + m} − ${2 * n}√${m}).`, 2 * n, `Hai căn lần lượt bằng ${n} + √${m} và ${n} − √${m}. A = ${2 * n}.`, { w: [2 * m, n] }); }
      const a = ri(2, 12), k = ri(1, 20); return NI(`Tìm x biết √(x + ${k}) = ${a}.`, a * a - k, `x + ${k} = ${a * a} → x = ${sh(a * a - k)}.`, { w: [a - k, a * a + k] }); }),
    V('w_viet', 'Định lí Viète, tham số m', '🎲', 9, 9, 3, /vi[èe]te|bậc hai|hàm số y/i, [['x₁ + x₂ = −b/a, x₁x₂ = c/a.', 'x₁² + x₂² = S² − 2P.'], 'Quên dấu trừ ở tổng hai nghiệm.'], () => {
      const a = nz(-8, 8), b = nz(-8, 8), s = a + b, p = a * b, t = ri(0, 2); if (!s) return null; const E = `x² ${cs(-s, 'x')} ${sg(p)} = 0`;
      if (t === 0) return NI(`Gọi x₁, x₂ là hai nghiệm của phương trình ${E}. Tính x₁² + x₂².`, s * s - 2 * p, `S = ${sh(s)}, P = ${sh(p)}. x₁² + x₂² = S² − 2P = ${s * s - 2 * p}.`, { w: [s * s + 2 * p, s * s] });
      if (t === 1) return NI(`Gọi x₁, x₂ là hai nghiệm của phương trình ${E}. Tính (x₁ + 1)(x₂ + 1).`, p + s + 1, `(x₁ + 1)(x₂ + 1) = P + S + 1 = ${sh(p + s + 1)}.`, { w: [p + 1, p - s + 1] });
      const m = 2 * ri(1, 9); return NI(`Tìm giá trị dương của m để phương trình x² − mx + ${m * m / 4} = 0 có nghiệm kép.`, m, `Δ = m² − ${m * m} = 0 → m = ${m} (lấy giá trị dương).`, { w: [m / 2, m * m] }); }),
    V('w_hepttn', 'Hệ phương trình, tìm hai số', '🧩', 9, 9, 2, /hệ (hai )?phương trình|hai ẩn/i, [['Cộng hoặc trừ hai phương trình để khử một ẩn.', 'Số có hai chữ số ab bằng 10a + b.'], 'Viết số ab thành a + b.'], () => {
      const x = nz(-6, 9), y = nz(-6, 9), t = ri(0, 1);
      if (t === 0) { const a = ri(2, 5), b = ri(2, 5); return NI(`Biết (x; y) là nghiệm của hệ: ${a}x + y = ${sh(a * x + y)} và x − ${b}y = ${sh(x - b * y)}. Tính x + y.`, x + y, `Giải hệ được x = ${sh(x)}, y = ${sh(y)}. x + y = ${sh(x + y)}.`, { w: [x, y, x - y] }); }
      const a = ri(2, 9), b = ri(1, a - 1); return NI(`Một số tự nhiên có hai chữ số, tổng hai chữ số bằng ${a + b}. Đổi chỗ hai chữ số được số mới nhỏ hơn số ban đầu ${9 * (a - b)} đơn vị. Tìm số ban đầu.`, 10 * a + b, `a + b = ${a + b}; 9(a − b) = ${9 * (a - b)} → a = ${a}, b = ${b}. Số cần tìm: ${10 * a + b}.`, { w: [10 * b + a] }); }),
    V('w_duongtron', 'Đường tròn: dây, tiếp tuyến, góc nội tiếp', '⭕', 9, 9, 3, /đường tròn|cung|nội tiếp|ngoại tiếp|lượng giác|hệ thức/i, [['Đường kính vuông góc với dây thì đi qua trung điểm của dây.', 'Góc nội tiếp bằng nửa số đo cung bị chắn.'], 'Dùng cả dây thay vì nửa dây khi tính Pythagore.'], () => {
      const [a, b, c] = pick(PY), t = ri(0, 3);
      if (t === 0) return NI(`Đường tròn (O) bán kính ${c} cm có dây AB dài ${2 * b} cm. Tính khoảng cách từ O đến dây AB.`, a, `Nửa dây: ${b} cm. Khoảng cách = √(${c}² − ${b}²) = ${a} cm.`, { u: 'cm', w: [c - b] });
      if (t === 1) return NI(`Từ điểm M cách tâm O một khoảng ${c} cm, kẻ tiếp tuyến MA với đường tròn (O; ${a} cm), A là tiếp điểm. Tính MA.`, b, `OA ⊥ MA: MA = √(${c}² − ${a}²) = ${b} cm.`, { u: 'cm', w: [c - a] });
      if (t === 2) { const x = 2 * ri(15, 80); return NI(`Trong đường tròn (O), góc ở tâm AOB = ${x}°. Điểm M thuộc cung lớn AB. Tính góc AMB.`, x / 2, `Góc nội tiếp bằng nửa góc ở tâm cùng chắn cung nhỏ AB: ${x / 2}°.`, { u: '°', w: [x, 180 - x / 2] }); }
      return NI(`Tam giác vuông có hai cạnh góc vuông ${a} cm và ${b} cm. Tính bán kính đường tròn nội tiếp tam giác.`, (a + b - c) / 2, `Cạnh huyền ${c} cm. r = (${a} + ${b} − ${c}) : 2 = ${(a + b - c) / 2} cm.`, { u: 'cm', w: [c / 2] }); }),
    V('w_xacsuat', 'Xác suất, đếm khả năng', '🎯', 7, 9, 2, /xác suất|biến cố|phép thử/i, [['Xác suất = số kết quả thuận lợi : số kết quả có thể.', 'Gieo hai xúc xắc có 36 kết quả đồng khả năng.'], 'Đếm (2; 5) và (5; 2) là một kết quả.'], g => {
      const s = ri(3, 11), n = 6 - Math.abs(s - 7);
      if (g >= 8 && Math.random() < .5) return NI(`Gieo đồng thời hai con xúc xắc cân đối khác màu. Có bao nhiêu kết quả để tổng số chấm bằng ${s}?`, n, `Liệt kê: ${Array.from({ length: 6 }, (_, i) => i + 1).filter(i => s - i >= 1 && s - i <= 6).map(i => `(${i}; ${s - i})`).join(', ')} → ${n} kết quả.`, { min: 1 });
      const a = ri(2, 9), b = ri(2, 9), [x, y] = reduce(a, a + b); return Q(`Hộp có ${a} viên bi đỏ và ${b} viên bi xanh cùng kích thước. Lấy ngẫu nhiên một viên. Xác suất lấy được bi đỏ là bao nhiêu?`, fr(x, y), [fr(...reduce(b, a + b)), fr(...reduce(a, b)), fr(1, a + b), fr(1, a)], `${a}/${a + b} = ${frS(x, y)}.`); }),
    V('w_daysotong', 'Tính tổng theo quy luật', '➕', 7, 9, 3, /hữu tỉ|lu[ỹy] thừa|căn|phân thức/i, [['1/(n(n + 1)) = 1/n − 1/(n + 1).', '1 + 2 + … + n = n(n + 1)/2.'], 'Bỏ sót số hạng cuối khi triệt tiêu.'], () => {
      const n = ri(9, 60), t = ri(0, 1);
      if (t === 0) return Q(`Tính tổng S = 1/(1·2) + 1/(2·3) + 1/(3·4) + … + 1/(${n}·${n + 1}).`, fr(n, n + 1), [fr(1, n + 1), fr(n - 1, n), fr(n + 1, n + 2)], `S = 1 − 1/${n + 1} = ${n}/${n + 1}.`);
      const S = n * (n + 1) / 2; return NI(`Tìm số tự nhiên n biết 1 + 2 + 3 + … + n = ${fmt(S)}.`, n, `n(n + 1) = ${fmt(2 * S)} = ${n} · ${n + 1} → n = ${n}.`, { w: [n + 1] }); }),
  ];
  LIST.forEach(t => { const raw = t.gen; t.gen = g => { for (let i = 0; i < 60; i++) { const q = raw(g); if (q) return q; } return raw(g); }; VIO.LIST.push(t); ADV_MATH.push(t); });
})();

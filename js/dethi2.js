/* PandaSchool – ĐỀ THI LỚP 1–5 THEO ĐÚNG CẤU TRÚC ĐỀ KIỂM TRA THẬT (KNTT, Thông tư 27).
   Học theo cấu trúc các đề giữa kì / cuối kì đăng công khai (Hoatieu, Loigiaihay, VietJack):
   - Toán: Phần I trắc nghiệm (khoanh, Đúng/Sai) · Phần II tự luận (đặt tính rồi tính, tính giá trị biểu thức, bài toán có lời văn, câu vận dụng mức 3).
   - Tiếng Việt: A. Kiểm tra đọc (đọc thành tiếng + đọc hiểu, luyện từ và câu) · B. Kiểm tra viết (chính tả, tập làm văn). Điểm = (Đọc + Viết) : 2.
   - Tiếng Anh: Listening · Reading · Writing · Speaking.
   Câu hỏi do PandaSchool tự sinh, không chép đề của trang nào. Phần làm trên giấy do bố mẹ chấm (q.paper). */
'use strict';
(() => {
  const T4 = ['gk1', 'ck1', 'gk2', 'ck2'];
  const plain = s => String(s).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').trim();
  const ABC = 'abcdefgh';

  /* ================= TOÁN ================= */
  const dig = n => ri(10 ** (n - 1), 10 ** n - 1);
  const num = (n, k = 0) => ({ v: n, s: fmt(n / 10 ** k) }); // số thập phân lưu bằng số nguyên
  // một phép tính để đặt tính: {s: '345 + 128', r: 473 (đã chia 10^k), k}
  function op(kind, A, B, k = 0) {
    const sc = 10 ** k;
    const r = kind === '+' ? A + B : kind === '−' ? A - B : kind === '×' ? A * B : A / B;
    const shownB = kind === '×' || kind === ':' ? fmt(B) : fmt(B / sc), rr = kind === '×' ? r / sc : kind === ':' ? r / sc : r / sc;
    return { s: `${fmt(A / sc)} ${kind} ${shownB}`, r: +rr.toFixed(6) };
  }
  const noCarryAdd = n => { // hai số n chữ số cộng không nhớ
    let a = '', b = ''; for (let i = 0; i < n; i++) { const x = ri(i ? 0 : 1, 8), y = ri(i ? 0 : 1, 9 - x); a += x; b += y; } return op('+', +a, +b); };
  const noBorrowSub = n => { let a = '', b = ''; for (let i = 0; i < n; i++) { const x = ri(i ? 0 : 2, 9), y = ri(i ? 0 : 1, i ? x : x - 1); a += x; b += y; } return op('−', +a, +b); };
  const carryAdd = (lo, hi) => { let a, b; do { a = ri(lo, hi); b = ri(lo, hi); } while ((a % 10) + (b % 10) < 10 || a + b > hi * 1.9); return op('+', a, b); };
  const borrowSub = (lo, hi) => { let a, b; do { a = ri(lo, hi); b = ri(Math.max(1, lo / 2 | 0), a - 1); } while ((a % 10) >= (b % 10)); return op('−', a, b); };
  const mul1 = (lo, hi) => op('×', ri(lo, hi), ri(2, 9));
  const div1 = (lo, hi) => { const b = ri(2, 9); let q; do { q = ri(Math.ceil(lo / b), Math.floor(hi / b)); } while (q < 2); return op(':', q * b, b); };
  const mul2 = () => op('×', ri(102, 999), ri(12, 89));
  const div2 = () => { const b = ri(12, 75), q = ri(21, 199); return op(':', q * b, b); };
  const decAdd = () => { const k = pick([1, 2]), a = ri(10 ** k + 1, 900 * 10 ** k), b = ri(10 ** k + 1, 500 * 10 ** k); return op(pick(['+', '−']) === '+' ? '+' : '−', Math.max(a, b), Math.min(a, b), k); };
  const decMul = () => { const a = ri(101, 9999); return op('×', a, ri(2, 9), 1 + (a % 2)); };
  const decMulDec = () => { const a = ri(12, 999), b = ri(12, 99); return { s: `${fmt(a / 10)} × ${fmt(b / 10)}`, r: +(a * b / 100).toFixed(6) }; };
  const decDiv = () => { const b = ri(2, 9), q = ri(101, 2999); return { s: `${fmt(q * b / 100)} : ${b}`, r: +(q / 100).toFixed(6) }; };
  const CALC = {
    1: [() => pick([op('+', ri(1, 5), ri(0, 4)), (() => { const a = ri(3, 10); return op('−', a, ri(0, a)); })()]), () => pick([(() => { const a = ri(1, 9); return op('+', a, ri(0, 10 - a)); })(), (() => { const a = ri(4, 10); return op('−', a, ri(1, a)); })()]),
      () => pick([noCarryAdd(2), noBorrowSub(2), op('+', ri(2, 9) * 10, ri(1, 9))]), () => pick([noCarryAdd(2), noBorrowSub(2)])],
    2: [() => pick([carryAdd(11, 59), borrowSub(31, 99)]), () => pick([carryAdd(11, 69), borrowSub(21, 99)]), () => pick([noCarryAdd(3), noBorrowSub(3), op('×', pick([2, 5]), ri(2, 10))]), () => pick([carryAdd(101, 499), borrowSub(201, 999), noCarryAdd(3)])],
    3: [() => pick([carryAdd(101, 499), borrowSub(201, 999)]), () => pick([mul1(12, 199), div1(100, 999), mul1(102, 329)]), () => pick([carryAdd(1001, 4999), borrowSub(2001, 9999), mul1(1001, 2499)]), () => pick([carryAdd(10001, 49999), borrowSub(20001, 99999), mul1(1001, 19999), div1(1000, 99999)])],
    4: [() => pick([carryAdd(100001, 499999), borrowSub(200001, 999999)]), () => pick([mul1(10001, 199999), div1(10000, 999999), carryAdd(100001, 499999)]), () => pick([mul2(), div2(), mul1(1001, 99999)]), () => pick([mul2(), div2(), borrowSub(200001, 999999)])],
    5: [() => decAdd(), () => pick([decAdd(), decMul(), decMulDec(), decDiv()]), () => pick([decMulDec(), decDiv(), decAdd()]), () => pick([decMulDec(), decDiv(), decAdd(), decMul()])],
  };
  const calcFor = (g, term) => CALC[g][T4.indexOf(term)]();
  // tính giá trị biểu thức
  function expr(g, term) {
    const t = T4.indexOf(term), big = g >= 4 ? 10 : 1;
    if (g === 5) { const a = ri(11, 99), b = ri(11, 99), c = ri(2, 9);
      return pick([{ s: `(${fmt(a / 10)} + ${fmt(b / 10)}) × ${c}`, r: (a + b) * c / 10 }, { s: `${fmt(a / 10)} × ${c} − ${fmt(Math.min(b, a * c - 1) / 10)}`, r: (a * c - Math.min(b, a * c - 1)) / 10 }, { s: `${fmt(a * c / 10)} : ${c} + ${fmt(b / 10)}`, r: (a + b) / 10 }]); }
    const a = ri(20, 99) * big, b = ri(10, 60), c = ri(2, 9);
    const L = [{ s: `${fmt(a)} + ${b} × ${c}`, r: a + b * c }, { s: `${fmt(a)} − ${b} × ${c}`, r: a - b * c }, { s: `(${fmt(a)} + ${b}) × ${c}`, r: (a + b) * c }, { s: `${fmt(b * c * big)} : ${c} + ${fmt(a)}`, r: b * big + a }];
    if (g === 3 && t < 1) L.splice(2, 2);
    if (g === 4) { const x = ri(12, 99); L.push({ s: `${x} × 25 × 4`, r: x * 100 }, { s: `${fmt(a)} × ${c} + ${fmt(a)} × ${10 - c}`, r: a * 10 }); }
    const e = pick(L.filter(x => x.r > 0)); return { s: e.s, r: +e.r.toFixed(6) };
  }
  const multiQ = (q, parts) => ({ type: 'multi', q, parts: parts.map(p => ({ q: p.s, ans: String(p.r) })) });
  function dsCalc(g, term) {
    const items = [], seen = new Set();
    while (items.length < 4) { const c = calcFor(g, term); if (seen.has(c.s)) continue; seen.add(c.s);
      const ok = items.length === 0 ? true : items.length === 1 ? false : Math.random() < .5;
      let shown = c.r; if (!ok) { const d = g === 5 ? pick([0.1, 1, 0.01]) : pick(c.r >= 100 ? [1, 10, 100] : [1, 10]); shown = +(c.r + (c.r > d && Math.random() < .5 ? -d : d)).toFixed(6); }
      items.push({ s: `${c.s} = ${fmt(shown)}`, ok }); }
    return { type: 'ds', q: 'Đúng ghi Đ, sai ghi S:', items: shuf(items) };
  }
  /* bài toán có lời văn tự soạn theo lớp và kì (đáp số ghi vào ô) */
  const NAMES = ['Lan', 'Minh', 'Hoa', 'Nam', 'Mai', 'An', 'Bình', 'Linh'];
  const WP = q => Object.assign({ type: 'input' }, q);
  function wordProb(g, term) {
    const t = T4.indexOf(term), n = pick(NAMES);
    if (g === 1) { if (t < 2) { const a = ri(2, 7), b = ri(1, 10 - a); return pick([WP({ q: `${n} có ${a} quả cam, mẹ cho thêm ${b} quả. Hỏi ${n} có tất cả bao nhiêu quả cam?`, ans: String(a + b), unit: 'quả', ex: `${a} + ${b} = ${a + b}` }), WP({ q: `Trên cành có ${a + b} con chim, ${b} con bay đi. Hỏi trên cành còn lại mấy con chim?`, ans: String(a), unit: 'con', ex: `${a + b} − ${b} = ${a}` })]); }
      const a = ri(2, 7) * 10 + ri(0, 4), b = ri(1, 2) * 10 + ri(0, 5); return pick([WP({ q: `Lớp 1A có ${a} quyển truyện, lớp 1B có ${b} quyển truyện. Hỏi cả hai lớp có bao nhiêu quyển truyện?`, ans: String(a + b), unit: 'quyển', ex: `${a} + ${b} = ${a + b}` }), WP({ q: `Đàn gà có ${a} con, đã vào chuồng ${b} con. Hỏi còn bao nhiêu con gà chưa vào chuồng?`, ans: String(a - b), unit: 'con', ex: `${a} − ${b} = ${a - b}` })]); }
    if (g === 2) { if (t < 2) { const a = ri(26, 68), b = ri(15, 29); return pick([WP({ q: `Thùng thứ nhất có ${a} lít nước, thùng thứ hai nhiều hơn thùng thứ nhất ${b} lít. Hỏi thùng thứ hai có bao nhiêu lít nước?`, ans: String(a + b), unit: 'l', ex: `${a} + ${b} = ${a + b} (l)` }), WP({ q: `Cửa hàng có ${a + b} chiếc xe đạp, đã bán ${b} chiếc. Hỏi cửa hàng còn lại bao nhiêu chiếc xe đạp?`, ans: String(a), unit: 'chiếc', ex: `${a + b} − ${b} = ${a}` }), WP({ q: `Sợi dây dài ${a + b} cm, ${n} cắt đi ${b} cm. Hỏi sợi dây còn lại dài bao nhiêu xăng-ti-mét?`, ans: String(a), unit: 'cm', ex: `${a + b} − ${b} = ${a}` })]); }
      const k = pick([2, 5]), m = ri(3, 10), a = ri(215, 560), b = ri(108, 329); return pick([WP({ q: `Mỗi hộp có ${k} cái bánh. Hỏi ${m} hộp như thế có bao nhiêu cái bánh?`, ans: String(k * m), unit: 'cái', ex: `${k} × ${m} = ${k * m}` }), WP({ q: `Có ${k * m} bông hoa cắm đều vào ${k} lọ. Hỏi mỗi lọ có mấy bông hoa?`, ans: String(m), unit: 'bông', ex: `${k * m} : ${k} = ${m}` }), WP({ q: `Trường em có ${a} học sinh nam và ${b} học sinh nữ. Hỏi trường em có tất cả bao nhiêu học sinh?`, ans: String(a + b), unit: 'học sinh', ex: `${a} + ${b} = ${a + b}` })]); }
    if (g === 3) { if (t < 2) { const s = ri(25, 60), c = ri(3, 6), k = ri(2, 4); return pick([WP({ q: `Một cửa hàng có ${s * 4 + ri(20, 90)} kg gạo. Buổi sáng bán ${s} kg, buổi chiều bán gấp ${k} lần buổi sáng. Hỏi cả ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, ans: String(s + s * k), unit: 'kg', ex: `Buổi chiều: ${s} × ${k} = ${s * k} (kg). Cả ngày: ${s} + ${s * k} = ${s + s * k} (kg).` }), WP({ q: `${n} có ${s * c} viên bi, ${n} cho bạn ${c === 3 ? '1/3' : '1/' + c} số bi. Hỏi ${n} còn lại bao nhiêu viên bi?`, ans: String(s * c - s), unit: 'viên', ex: `Cho bạn: ${s * c} : ${c} = ${s} (viên). Còn lại: ${s * c} − ${s} = ${s * c - s} (viên).` })]); }
      const per = ri(105, 980), c = ri(3, 6), d = ri(2, 9); return pick([WP({ q: `Có ${fmt(per * c)} quyển vở xếp đều vào ${c} thùng. Hỏi ${d} thùng như thế có bao nhiêu quyển vở?`, ans: String(per * d), unit: 'quyển', ex: `Mỗi thùng: ${fmt(per * c)} : ${c} = ${per}. ${d} thùng: ${per} × ${d} = ${fmt(per * d)}.` }), WP({ q: `Một mảnh vườn hình chữ nhật có chiều dài ${c * 4} m, chiều rộng ${c * 2 + 1} m. Tính chu vi mảnh vườn.`, ans: String((c * 4 + c * 2 + 1) * 2), unit: 'm', ex: `(${c * 4} + ${c * 2 + 1}) × 2 = ${(c * 4 + c * 2 + 1) * 2} (m)` })]); }
    if (g === 4) { if (t < 2) { const big = ri(120, 480), d = ri(20, 90); return pick([WP({ q: `Hai thùng có tất cả ${big * 2 - d} lít dầu. Thùng thứ nhất nhiều hơn thùng thứ hai ${d} lít. Hỏi thùng thứ nhất có bao nhiêu lít dầu?`, ans: String(big), unit: 'l', ex: `Số lớn = (tổng + hiệu) : 2 = (${big * 2 - d} + ${d}) : 2 = ${big}` }), WP({ q: `Ba ngày cửa hàng bán được lần lượt ${big} kg, ${big + d} kg và ${big + 2 * d} kg gạo. Hỏi trung bình mỗi ngày bán được bao nhiêu ki-lô-gam?`, ans: String(big + d), unit: 'kg', ex: `(${big} + ${big + d} + ${big + 2 * d}) : 3 = ${big + d}` })]); }
      const a = ri(2, 5), b = a + ri(1, 4), part = ri(12, 45); return pick([WP({ q: `Một lớp có ${part * (a + b)} quyển sách, số sách truyện bằng ${a}/${a + b} tổng số sách. Hỏi lớp có bao nhiêu quyển sách truyện?`, ans: String(part * a), unit: 'quyển', ex: `${part * (a + b)} : ${a + b} × ${a} = ${part * a}` }), WP({ q: `Tổng của hai số là ${part * (a + b)}. Số bé bằng ${a}/${b} số lớn. Tìm số bé.`, ans: String(part * a), unit: '', ex: `Tổng số phần: ${a} + ${b} = ${a + b}. Số bé: ${part * (a + b)} : ${a + b} × ${a} = ${part * a}` }), WP({ q: `Một mảnh đất hình chữ nhật có chiều dài ${part * b} m, chiều rộng bằng ${a}/${b} chiều dài. Tính diện tích mảnh đất.`, ans: String(part * b * part * a), unit: 'm²', ex: `Chiều rộng: ${part * b} × ${a}/${b} = ${part * a} (m). Diện tích: ${part * b} × ${part * a} = ${part * b * part * a} (m²)` })]); }
    if (t < 2) { const kg = ri(15, 95) / 10, price = ri(3, 9) * 10000; return pick([WP({ q: `Mua ${fmt(kg)} kg táo, mỗi ki-lô-gam giá ${fmt(price)} đồng. Hỏi phải trả bao nhiêu tiền?`, ans: String(Math.round(kg * price)), unit: 'đồng', ex: `${fmt(kg)} × ${fmt(price)} = ${fmt(Math.round(kg * price))} (đồng)` }), WP({ q: `Một hình tam giác có độ dài đáy ${fmt(kg * 2)} cm, chiều cao ${fmt(kg)} cm. Tính diện tích hình tam giác.`, ans: String(+(kg * kg).toFixed(4)), unit: 'cm²', ex: `${fmt(kg * 2)} × ${fmt(kg)} : 2 = ${fmt(+(kg * kg).toFixed(4))} (cm²)` })]); }
    const v = ri(30, 60), h = pick([1.5, 2, 2.5, 3]), tot = pick([20, 25, 40, 50]), gd = ri(2, 8) * tot / 10;
    return pick([WP({ q: `Một ô tô đi với vận tốc ${v} km/giờ. Hỏi trong ${fmt(h)} giờ ô tô đi được bao nhiêu ki-lô-mét?`, ans: String(v * h), unit: 'km', ex: `${v} × ${fmt(h)} = ${fmt(v * h)} (km)` }),
      WP({ q: `Một lớp có ${tot} học sinh, trong đó có ${gd} học sinh thích bơi. Hỏi số học sinh thích bơi chiếm bao nhiêu phần trăm số học sinh cả lớp?`, ans: String(gd * 100 / tot), unit: '%', ex: `${gd} : ${tot} × 100 = ${gd * 100 / tot}%` }),
      WP({ q: `Một bể nước hình hộp chữ nhật dài ${h * 2} m, rộng ${h} m, cao 1 m. Hỏi bể chứa được bao nhiêu mét khối nước?`, ans: String(h * 2 * h), unit: 'm³', ex: `${fmt(h * 2)} × ${fmt(h)} × 1 = ${fmt(h * 2 * h)} (m³)` })]); }

  function toan(g, term, ctx) {
    const { gen, seen, take, toMC, toInput } = ctx, out = [], t = T4.indexOf(term), D = window.DETOAN;
    const S1 = 'PHẦN I. TRẮC NGHIỆM', S2 = 'PHẦN II. TỰ LUẬN';
    take(gen, 6, seen, q => D.ok(g, t, q) ? toMC(q) : null).forEach(q => out.push(Object.assign(q, { sec: S1, ins: 'Khoanh vào chữ đặt trước câu trả lời đúng.', pt: .5 })));
    out.push(Object.assign(D.ds(g, t), { sec: S1, ins: 'Đúng ghi Đ, sai ghi S.', pt: 1 }));
    const ps = [], sn = new Set(); while (ps.length < 4) { const c = D.calc(g, t); if (!sn.has(c.s)) { sn.add(c.s); ps.push(c); } }
    out.push(Object.assign(multiQ(g === 1 ? 'Tính:' : 'Đặt tính rồi tính (đặt tính ra giấy nháp, ghi kết quả vào ô):', ps), { sec: S2, ins: g === 1 ? 'Tính.' : 'Đặt tính rồi tính.', pt: 2 }));
    if (g >= 3) { const e = D.exprs(g, t); out.push(Object.assign(multiQ(e.q, e.parts), { sec: S2, ins: e.ins, pt: 1 })); }
    else take(gen, 2, seen, q => D.ok(g, t, q) ? toInput(q) : null).forEach(q => out.push(Object.assign(q, { sec: S2, ins: 'Số?', pt: .5 })));
    out.push(Object.assign(D.word(g, t), { sec: S2, ins: 'Giải bài toán (viết bài giải ra giấy, ghi đáp số vào ô).', pt: 2 }));
    out.push(Object.assign(D.hard(g, t), { sec: S2, ins: 'Vận dụng (mức 3).', pt: 1 }));
    return { qs: out, minutes: g === 1 ? 35 : 40 };
  }

  /* ================= TIẾNG VIỆT ================= */
  /* câu viết dùng được cho mọi bài đọc, kể cả bài tả cảnh không có nhân vật */
  const WQ = {
    1: ['Em thích bạn nào (con vật nào) trong bài? Vì sao?'],
    2: ['Em thích chi tiết nào trong bài? Vì sao?', 'Bài đọc cho em biết điều gì?', 'Viết một câu nói về nội dung bài đọc.', 'Em hãy đặt một tên cho bài đọc.'],
    3: ['Em thích chi tiết nào nhất trong bài? Vì sao?', 'Bài đọc muốn nói với em điều gì?', 'Em hãy đặt một tên khác cho bài đọc.', 'Viết 1–2 câu nêu cảm nghĩ của em sau khi đọc bài.', 'Viết 1–2 câu nói về điều em nhớ nhất trong bài.'],
    4: ['Em học được điều gì từ bài đọc? Viết 1–2 câu.', 'Em hãy đặt một tên khác cho bài đọc và giải thích vì sao.', 'Chi tiết nào trong bài làm em thích nhất? Vì sao?', 'Viết 1–2 câu nêu cảm nghĩ của em sau khi đọc bài.'],
    5: ['Nêu ý nghĩa (nội dung chính) của bài đọc.', 'Em hãy đặt một tên khác cho bài đọc và giải thích vì sao.', 'Hình ảnh hoặc chi tiết nào trong bài làm em ấn tượng nhất? Vì sao?', 'Qua bài đọc, em rút ra bài học gì cho bản thân?', 'Viết 2–3 câu nêu cảm xúc của em sau khi đọc bài.'],
  };
  const TLV2 = {
    1: [['Tập chép đoạn văn bên dưới.'], ['Tập chép đoạn văn bên dưới.']],
    2: [['Viết 3–4 câu kể về một việc người thân đã làm cho em.', 'Viết 4–5 câu kể về thầy cô giáo của em.', 'Viết 3–4 câu giới thiệu một đồ chơi em yêu thích.', 'Viết 3–4 câu kể về một giờ ra chơi.'],
      ['Viết 4–5 câu tả một đồ vật em yêu thích.', 'Viết 4–5 câu kể về một việc em đã làm để bảo vệ cây xanh.', 'Viết 4–5 câu giới thiệu một con vật nuôi trong nhà.', 'Viết 4–5 câu kể về một lần đi chơi cùng gia đình.']],
    3: [['Viết đoạn văn (5–6 câu) nêu tình cảm, cảm xúc của em về một người thân.', 'Viết đoạn văn (5–6 câu) tả một đồ vật em yêu thích.', 'Viết đoạn văn kể về một hoạt động em đã tham gia ở trường.', 'Viết đoạn văn (5–6 câu) về một người em yêu quý: ngoại hình, tính tình, một kỉ niệm.'],
      ['Viết đoạn văn nêu lí do em thích một câu chuyện đã đọc.', 'Viết đoạn văn tả một cảnh đẹp ở quê hương em.', 'Viết đoạn văn kể về một lễ hội em được tham gia hoặc được biết.', 'Viết đoạn văn nêu ý kiến của em về việc giữ gìn vệ sinh trường lớp.']],
    4: TLVx(4), 5: TLVx(5),
  };
  function TLVx(g) { return g === 4
    ? [['Viết bài văn kể lại một câu chuyện em đã đọc hoặc đã nghe.', 'Viết bài văn miêu tả một con vật em yêu thích.', 'Viết đoạn văn nêu ý kiến của em về một câu chuyện đã đọc.', 'Viết đoạn văn tưởng tượng dựa vào một câu chuyện em đã đọc.'], ['Viết bài văn miêu tả một cây hoa hoặc cây ăn quả em yêu thích.', 'Viết bài văn miêu tả một con vật nuôi trong nhà.', 'Viết đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong truyện.', 'Viết bài văn miêu tả cây bóng mát ở trường em.']]
    : [['Viết bài văn tả phong cảnh một nơi em yêu thích.', 'Viết đoạn văn thể hiện tình cảm, cảm xúc về một câu chuyện em đã đọc, đã nghe.', 'Viết bài văn tả ngôi trường của em.', 'Viết bài văn tả một người thân trong gia đình em.'], ['Viết bài văn tả một người em yêu quý.', 'Viết đoạn văn nêu ý kiến tán thành hoặc phản đối một hiện tượng trong đời sống.', 'Viết bài văn tả một cảnh đẹp của quê hương, đất nước.', 'Viết đoạn văn giới thiệu một nhân vật trong cuốn sách em đã đọc.']]; }
  /* đề tập làm văn lớp 3, 5 theo đúng bài Viết của sách KNTT trong từng kì */
  const TLVT = {
    3: { gk1: ['Viết đoạn văn kể lại một hoạt động em đã cùng làm với người thân trong gia đình.', 'Viết đoạn văn về cách làm một món ăn.', 'Viết đoạn văn nêu cảm nghĩ về một người bạn.', 'Viết đoạn văn nêu tình cảm, cảm xúc với người mà em yêu quý.', 'Viết đoạn văn giới thiệu về bản thân.', 'Viết đơn xin phép nghỉ học (hoặc viết thông báo về một buổi sinh hoạt của lớp).'],
      ck1: ['Viết đoạn văn tả một đồ vật trong nhà hoặc ở lớp.', 'Viết đoạn văn tả ngôi nhà của em.', 'Viết đoạn văn thể hiện tình cảm của em với người thân.', 'Viết đoạn văn tả đồ vật em yêu thích.', 'Viết 3–4 câu nêu lí do em thích hoặc không thích một câu chuyện đã nghe, đã đọc.', 'Viết thư cho một người bạn.'],
      gk2: ['Viết đoạn văn kể lại diễn biến một hoạt động ngoài trời.', 'Viết đoạn văn về hoạt động trồng cây.', 'Viết đoạn văn nêu tình cảm, cảm xúc của em về một cảnh vật.', 'Viết đoạn văn nêu lí do em thích hoặc không thích một nhân vật trong câu chuyện đã nghe, đã đọc.', 'Viết đoạn văn giới thiệu ước mơ của em.'],
      ck2: ['Viết đoạn văn nêu tình cảm, cảm xúc của em với quê hương.', 'Viết đoạn văn nêu cảm xúc của em về một cảnh đẹp của quê hương, đất nước.', 'Viết đoạn văn về nhân vật yêu thích trong câu chuyện em đã nghe, đã đọc.', 'Viết một bản tin ngắn về một hoạt động của lớp em.', 'Viết đoạn văn kể lại một việc làm góp phần bảo vệ môi trường.', 'Viết đoạn văn tả bức tranh về Trái Đất.'] },
    5: { gk1: ['Viết bài văn kể chuyện sáng tạo: kể lại một câu chuyện đã đọc, thêm chi tiết hoặc thay đổi phần kết.', 'Viết báo cáo công việc (ví dụ: báo cáo kết quả hoạt động của tổ, của lớp).', 'Viết bài văn tả phong cảnh một nơi em yêu thích.'],
      ck1: ['Viết bài văn tả phong cảnh một nơi em yêu thích.', 'Viết đoạn văn giới thiệu nhân vật trong một cuốn sách em đã đọc.', 'Viết đoạn văn thể hiện tình cảm, cảm xúc về một câu chuyện em đã đọc, đã nghe.', 'Viết đoạn văn thể hiện tình cảm, cảm xúc về một bài thơ.', 'Viết đoạn văn giới thiệu nhân vật trong một bộ phim hoạt hình.'],
      gk2: ['Viết bài văn tả một người em yêu quý.', 'Viết đoạn văn thể hiện tình cảm, cảm xúc về một sự việc.', 'Viết chương trình hoạt động (ví dụ: chương trình hoạt động của lớp, của chi đội).'],
      ck2: ['Viết đoạn văn nêu ý kiến tán thành một sự việc, hiện tượng trong đời sống.', 'Viết đoạn văn nêu ý kiến phản đối một sự việc, hiện tượng trong đời sống.', 'Viết bài văn tả phong cảnh một nơi em yêu thích.', 'Viết bài văn tả một người em yêu quý.'] } };
  const CT_LEN = { 1: 30, 2: 50, 3: 65, 4: 85, 5: 100 };
  function cutWords(t, n) { const ss = plain(t).match(/[^.!?…]+[.!?…]+["”]?/g) || [plain(t)]; let out = [], w = 0; for (const s of ss) { out.push(s.trim()); w += s.trim().split(/\s+/).length; if (w >= n) break; } return out; }
  const sayBtns = sents => `<div class="dict">${sents.map((s, i) => `<button class="say sm" data-say="${esc(s)}" data-lang="vi-VN">🔊 Câu ${i + 1}</button>`).join('')}</div>`;

  function tvPassages(g, term) {
    const D = window.TV_DEBUG, W = { gk1: [1, 8], ck1: [1, 17], gk2: [19, 26], ck2: [19, 34] }[term];
    const keys = [...new Set(D.THEME[g].filter((t, i, T) => t[0] <= W[1] && (T[i + 1]?.[0] ?? 99) > W[0]).map(t => t[1]))];
    let ps = keys.flatMap(k => D.RD[g][k] || []);
    if (ps.length < 3) ps = ps.concat(Object.values(D.RD[g]).flat());
    return [...new Set(ps)];
  }
  /* các đoạn thuộc đúng hai chủ điểm của kì, xếp xen kẽ chủ điểm */
  function tvOwn(g, term) {
    const D = window.TV_DEBUG, i = T4.indexOf(term) * 2, L = D.THEME[g].slice(i, i + 2).map(t => D.RD[g][t[1]] || []), out = [];
    for (let k = 0; k < Math.max(...L.map(x => x.length)); k++) L.forEach(x => x[k] && out.push(x[k]));
    return out;
  }
  function tv(g, term, ctx) {
    const { gen, seen, take } = ctx, hk = term.endsWith('1') ? 0 : 1, out = [], paper = [];
    const SA = 'A. KIỂM TRA ĐỌC – Đọc hiểu', SL = 'A. KIỂM TRA ĐỌC – Luyện từ và câu';
    let P, P2, P3;
    if (g === 1) {
      const RD = (window.TV1 && TV1.RD || []).flatMap(x => x[1]);
      [P, P2, P3] = sample(RD, 3);
      const early = term === 'gk1';
      if (early) { const V = window.TV1 ? Object.values(TV1.VAN).flat() : []; const ws = sample(V, 12).map(x => x.w);
        paper.push({ name: 'Đọc thành tiếng', max: 6, html: `Con đọc to các tiếng, từ sau (bố mẹ nghe, chấm):<div class="passage big-read">${ws.join(' · ')}</div>` });
        take(gen, 4, seen).forEach(q => out.push(Object.assign(q, { sec: 'A. KIỂM TRA ĐỌC – Đọc hiểu', ins: 'Khoanh vào chữ đặt trước câu trả lời đúng.', pt: 1 })));
      } else {
        paper.push({ name: 'Đọc thành tiếng', max: 6, html: `Con đọc to đoạn văn (bố mẹ chấm: đọc đúng, rõ, ngắt nghỉ):<div class="passage big-read">${P2.t}</div>` });
        sample(P.qs, Math.min(2, P.qs.length)).forEach(([q, c, ...w]) => out.push(Object.assign(Q(q, c, w, window.DOC ? DOC.exOf(P, [q, c]) : 'Đọc lại bài để tìm ý trả lời.'), { pass: P.t, sec: SA, ins: 'Đọc thầm bài văn rồi khoanh vào câu trả lời đúng.', pt: 1 })));
        out.forEach(q => seen.add(q.q));
        take(gen, 4 - out.length, seen, q => q.pass ? null : q).forEach(q => out.push(Object.assign(q, { sec: 'A. KIỂM TRA ĐỌC – Bài tập', ins: 'Khoanh vào chữ đặt trước câu trả lời đúng.', pt: 1 })));
      }
      const chep = early ? sample(Object.values(TV1.VAN).flat(), 6).map(x => x.w).join(', ') + '.' : cutWords(P3.t, CT_LEN[1]).join(' ');
      paper.push({ name: 'Tập chép', max: 6, html: `Con nhìn và chép lại vào vở (chữ cỡ vừa, đúng chính tả):<div class="passage">${chep}</div>` });
      take(gen, 4, seen, q => q.pass ? null : q).forEach(q => out.push(Object.assign(q, { sec: 'B. KIỂM TRA VIẾT – Bài tập chính tả', ins: 'Chọn đáp án đúng.', pt: 1 })));
      return { qs: out, paper, minutes: 30, half: true };
    }
    // bài đọc hiểu chọn theo số đề nên các đề trong một kì không trùng bài (lớp 3, 5: 10 đoạn mỗi kì)
    const ps = tvPassages(g, term), own = tvOwn(g, term); P = own[((ctx.k || 1) - 1) % own.length]; [P2, P3] = sample(ps.filter(x => x !== P), 2); P2 = P2 || P; P3 = P3 || P;
    // I. Đọc thành tiếng
    paper.push({ name: 'Đọc thành tiếng (kèm 1 câu hỏi)', max: 2, html: `Con đọc to đoạn văn (khoảng ${g <= 3 ? 60 : 90} tiếng/phút), rồi trả lời một câu hỏi bố mẹ hỏi về đoạn văn:<div class="passage">${P2.t}</div>${P2.qs[0] ? `<div class="muted">Câu hỏi gợi ý: ${P2.qs[0][0]} – <i>${P2.qs[0][1]}</i></div>` : ''}` });
    // II. Đọc hiểu: 4 câu khoanh (0,5 đ)
    const pq = sample(P.qs, Math.min(4, P.qs.length));
    pq.forEach(it => { const [q, c, w] = it, x = Object.assign(Q(q, c, w, window.DOC ? DOC.exOf(P, it) : 'Đọc lại bài để tìm ý trả lời.'), { pass: P.t, sec: SA, ins: 'Đọc thầm bài văn rồi khoanh vào chữ đặt trước câu trả lời đúng.', pt: 2 / pq.length }); seen.add(x.q); out.push(x); });
    // câu trả lời viết (bố mẹ chấm)
    sample(WQ[g], 2).forEach((w, i) => paper.push({ name: `Đọc hiểu – câu viết ${i + 1}`, max: 1, html: `${w}<div class="muted">Con viết câu trả lời ra giấy. Đọc bài: <i>${plain(P.t).slice(0, 60)}…</i></div>` }));
    // Luyện từ và câu: 4 câu × 1 đ
    take(gen, 4, seen, q => q.pass ? null : q).forEach(q => out.push(Object.assign(q, { sec: SL, ins: 'Làm bài tập luyện từ và câu.', pt: 1 })));
    // B. Viết
    if (g <= 3) { const ss = cutWords(P3.t, CT_LEN[g]); paper.push({ name: 'Chính tả – nghe viết', max: 4, html: `Bố mẹ đọc (hoặc bấm nút cho máy đọc) từng câu cho con viết vào giấy:<div class="passage">${ss.join(' ')}</div>${sayBtns(ss)}` }); }
    paper.push({ name: g <= 3 ? 'Viết đoạn văn' : 'Tập làm văn', max: g <= 3 ? 6 : 10, html: pick((TLVT[g] && TLVT[g][term]) || TLV2[g][hk]) });
    return { qs: out, paper, minutes: 35, half: true };
  }

  /* ================= TIẾNG ANH ================= */
  function enThemes(g, term) {
    const [a, b] = DETHI.cuts(g, 'en')[term], th = new Set();
    topicsOf(g, 'en').slice(a, b).forEach(T => [T.t, ...T.l].forEach(t => { const h = EN_KEYS.find(([re]) => re.test(t)); if (h) h[1].forEach(x => THEMES[x] && th.add(x)); }));
    if (g <= 3) ['country', 'places'].forEach(x => th.delete(x)); // Quốc tịch, địa chỉ chưa học ở lớp 3
    if (g >= 4 && th.size > 2) ['greet', 'numbers', 'colour', 'body', 'things', 'instr'].forEach(x => th.delete(x));
    if (!th.size) (g <= 2 ? ['colour', 'fruit', 'pets', 'numbers'] : ['things', 'family', 'colour']).forEach(x => th.add(x));
    return [...th];
  }
  function en(g, term, ctx) {
    const { gen, seen, take } = ctx, th = enThemes(g, term), out = [], paper = [];
    const NOUN = ['things', 'fruit', 'pets', 'toys', 'zoo', 'farm', 'food', 'body', 'family', 'jobs', 'clothes', 'transport', 'house', 'room', 'school', 'camp', 'city', 'trip', 'interest', 'holiday', 'sports'];
    const okEmo = w => w[2] && !/[\u{1F1E6}-\u{1F1FF}]|\u20E3|[⬆⬇⬅➡🔙🔜]/u.test(w[2]);
    // lớp 1–2: từ đúng theo các Unit của kì (en12.js)
    let words = (g <= 2 && window.EN12 ? EN12.bankOf(g, term === 'gk1' ? [1, 2, 3, 4] : term === 'ck1' ? [1, 2, 3, 4, 5, 6, 7, 8] : term === 'gk2' ? [9, 10, 11, 12] : [9, 10, 11, 12, 13, 14, 15, 16]) : th.flatMap(x => THEMES[x])).filter(okEmo); if (words.length < 8) words = words.concat(wordsForGrade(g).filter(okEmo));
    let nouns = g <= 2 && window.EN12 ? words.filter(w => !/^(sun|moon|sea|jam|milk|water|juice|red|mother|father|pasta|popcorn|yogurt|hair|football|volleyball)$/.test(w[0])) : th.filter(x => NOUN.includes(x)).flatMap(x => THEMES[x]).filter(okEmo); if (nouns.length < 6) nouns = nouns.concat((g <= 2 ? ['fruit', 'pets', 'toys', 'body'] : g === 3 ? ['things', 'family', 'pets', 'toys'] : ['jobs', 'transport', 'clothes', 'food']).flatMap(x => THEMES[x]).filter(okEmo));
    nouns = [...new Map(nouns.map(w => [w[0], w])).values()];
    const MW = ['school bag', 'pencil case', 'living room', 'teddy bear', 'police officer', 'art room', 'computer room', 'music room', 'post office', 'bus stop', 'traffic light', 'table tennis'];
    const NOPIC = ['head', 'face', 'hair', 'yard', 'gate', 'house', 'desk', 'eraser', 'countryside', 'chicken', 'rice', 'bread', 'milk', 'water', 'juice', 'meat', 'fish', 'name', 'friend', 'family', 'address', 'underground', 'camp'];
    // danh từ đếm được, số ít, có hình đúng nghĩa: dùng được với “This is a/an …”
    const picN = w => { const e = w[0]; return !NOPIC.includes(e) && !/ing$/.test(e) && (/^[A-Za-z-]+$/.test(e) ? !/[^su]s$/.test(e) : MW.includes(e)); };
    const nounsP = nouns.filter(picN).length >= 6 ? nouns.filter(picN) : nouns.concat((g <= 2 ? ['fruit', 'pets', 'toys', 'body'] : g === 3 ? ['things', 'family', 'pets', 'toys', 'zoo'] : ['jobs', 'transport', 'house', 'food']).flatMap(k => THEMES[k]).filter(okEmo)).filter(picN);
    const art = e => /^(hour|honest)/i.test(e) || (/^[aeiou]/i.test(e) && !/^(uni|use|eu|one)/i.test(e)) ? 'an' : 'a';
    words = [...new Map(words.map(w => [w[0], w])).values()];
    const E5 = g === 5 && window.EN5; // lớp 5: câu theo đúng Unit của kì (en5.js)
    const sents = E5 ? EN5.sents(term) : th.flatMap(x => SENT[x] || []).filter(x => !/=/.test(x[0])); const wide = () => E5 ? EN5.sents(term.endsWith('1') ? 'ck1' : 'ck2') : enThemes(g, term.endsWith('1') ? 'ck1' : 'ck2').flatMap(x => SENT[x] || []).filter(x => !/=/.test(x[0]));
    const allS = sents.length >= 8 ? sents : [...new Set(sents.concat(wide()))];
    const uniq = (mk, n) => { const r = []; let k = 0; while (r.length < n && k++ < n * 30) { const q = mk(); const key = q && q.q + (q.say || '') + (q.full || ''); if (q && !seen.has(key)) { seen.add(key); r.push(q); } } return r; };
    const usedS = new Set(), nextS = (pool = allS, ok = () => true) => { let x; for (let i = 0; i < 40; i++) { x = pick(pool); if (!usedS.has(x[0]) && ok(x)) break; } usedS.add(x[0]); return x; }; // tránh lặp câu giữa các phần
    const otherW = (w, f = x => x[0], L = words) => sample([...new Map(L.filter(x => x[0] !== w[0] && f(x) !== f(w)).map(x => [f(x), x])).values()], 3).map(f);
    const P = g <= 2 ? .5 : .25;
    const add = (list, sec, ins, pt) => list.forEach(q => out.push(Object.assign(q, { sec, ins, pt })));
    const nL = g <= 2 ? 4 : 4;
    // LISTENING
    add(uniq(() => { const w = pick(nounsP); return Object.assign(Q('🎧 Listen and tick the correct picture.', `<span class="big-emo">${w[2]}</span>`, otherW(w, x => x[2], nounsP).map(e => `<span class="big-emo">${e}</span>`), `${w[0]} ${w[2]}`), { say: w[0], lang: 'en-US' }); }, nL), 'LISTENING', 'Listen and tick ✓. (Bấm 🔊 Nghe)', P);
    add(uniq(() => { const w = pick(words); return Object.assign(Q('🎧 Listen and circle the word you hear.', w[0], otherW(w), `${w[0]} = ${w[1]}`), { say: w[0], lang: 'en-US' }); }, nL), 'LISTENING', 'Listen and circle.', P);
    if (g >= 3) {
      add(uniq(() => { const [q, c, w] = nextS(allS, x => !/___/.test(x[0])); if (/___/.test(q)) return null; return Object.assign(Q('🎧 Listen to the question and choose the correct answer.', c, w, `${q} – ${c}`), { say: q.replace(/\(.*?\)/g, ''), lang: 'en-US' }); }, 4), 'LISTENING', 'Listen and choose the answer.', P);
      if (g === 3) add(uniq(() => { const [q, c, w] = nextS(allS, x => !/___/.test(x[0]) && x[1].split(' ').length > 1); if (/___/.test(q) || c.split(' ').length < 2) return null; return Object.assign(Q('🎧 Listen and choose the sentence you hear.', c, w, c), { say: c, lang: 'en-US' }); }, 4), 'LISTENING', 'Listen and choose.', P);
    }
    // READING
    if (E5) add(uniq(() => { // lớp 5: tìm từ khác nhóm
      const G5 = [['teacher', 'writer', 'gardener', 'reporter', 'pilot', 'firefighter'], ['plane', 'coach', 'train', 'boat', 'motorbike', 'taxi'], ['toothache', 'headache', 'stomach ache', 'sore throat', 'fever'], ['spring', 'summer', 'autumn', 'winter'], ['Japanese', 'Vietnamese', 'Australian', 'American', 'Malaysian'], ['library', 'gym', 'computer room', 'music room', 'art room'], ['friendly', 'helpful', 'clever', 'kind', 'active']], ten = ['nghề nghiệp', 'phương tiện', 'bệnh, chỗ đau', 'mùa trong năm', 'quốc tịch', 'phòng ở trường', 'tính cách'];
      const [i, j] = sample([0, 1, 2, 3, 4, 5, 6], 2), odd = pick(G5[j]), three = sample(G5[i], 3); return Q(`Odd one out: <b>${shuf([odd, ...three]).join(' – ')}</b>`, odd, three, `Ba từ ${three.join(', ')} chỉ ${ten[i]}; ${odd} chỉ ${ten[j]}.`); }, 4), 'READING', 'Odd one out. Chọn từ khác nhóm với các từ còn lại.', P);
    else add(uniq(() => { const w = pick(nounsP), ok = Math.random() < .5, o = ok ? w : pick(nounsP.filter(x => x[0] !== w[0] && x[2] !== w[2])); return Q(`<span class="big-emo">${w[2]}</span><br>Look and read: “This is ${art(o[0])} ${o[0]}.”`, ok ? '✓ (đúng)' : '✗ (sai)', [ok ? '✗ (sai)' : '✓ (đúng)'], `${w[2]} = ${w[0]}`); }, 4), 'READING', 'Look, read and tick ✓ or cross ✗.', P);
    add(uniq(() => { const [q, c, w] = nextS(allS, x => !E5 || !/___/.test(x[0])); return /___/.test(q) ? Q(`Read and complete: ${q}`, c, w, `${q.replace('___', c)}`) : Q(`Read and choose the correct answer:<br><b>${q}</b>`, c, w, `${q} – ${c}`); }, 4), 'READING', 'Read and choose the correct answer.', P);
    if (g >= 4) { let rd = take(gen, 4, seen, q => q.pass ? q : null); if (rd.length < 2) rd = take(gen, 4, seen); add(rd, 'READING', 'Read the passage and choose the correct answer.', P); }
    // WRITING
    if (E5) { const gap = shuf(EN5.sents(term.endsWith('1') ? 'ck1' : 'ck2').filter(x => /___/.test(x[0]))).sort((a, b) => sents.includes(b) - sents.includes(a)); let gi = 0; add(uniq(() => { const x = gap[gi++]; if (!x || usedS.has(x[0])) return null; usedS.add(x[0]); return Q(`Read and complete the sentence: ${x[0]}`, x[1], x[2], x[0].replace('___', `<b>${x[1]}</b>`)); }, 4), 'WRITING', 'Read and complete.', .25); }
    else add(uniq(() => { const w = pick(nounsP.filter(x => /^[a-z]{3,9}$/i.test(x[0]))); if (!w) return null; const s = w[0].toLowerCase(), i = ri(0, s.length - 1), L = 'aeioubcdfghklmnprstw'.split('').filter(l => l !== s[i]); return Q(`<span class="big-emo">${w[2]}</span><br>Look and write the missing letter: <b>${s.slice(0, i)}_${s.slice(i + 1)}</b>`, s[i], sample(L, 3), s); }, 4), 'WRITING', 'Look and write.', .25);
    if (g >= 3) {
      const toSen = ([q, c]) => /___/.test(q) ? q.replace(/\(.*?\)/, '').replace('___', c).replace(/\s+/g, ' ').trim() : c;
      const okS = x => { const n = toSen(x).split(/\s+/).length; return n >= 3 && n <= 9 && !(E5 && /[.,] |^To /.test(toSen(x))); };
      let pool = allS.filter(okS); if (pool.length < 6) pool = [...new Set(pool.concat(wide().filter(okS)))];
      add(uniq(() => { const sen = toSen(nextS(pool)), ws = sen.replace(/([.?!])$/, ' $1').split(/\s+/).filter(Boolean); return { type: 'order', q: 'Order the words to make a sentence.', tiles: shuf(ws), ans: ws.join(' '), full: sen }; }, 4), 'WRITING', 'Order the words.', .25);
    }
    // SPEAKING (bố mẹ chấm)
    const sp = sample(allS.filter(x => !/___/.test(x[0])), 3);
    paper.push({ name: 'Speaking (nói)', max: g <= 2 ? 1 : 2, html: `Bố mẹ hỏi, con trả lời bằng tiếng Anh:<ol>${sp.map(x => `<li><b>${x[0]}</b> <span class="muted">(gợi ý: ${x[1]})</span> <button class="say sm" data-say="${esc(x[0])}" data-lang="en-US">🔊</button></li>`).join('')}</ol>` });
    return { qs: out, paper, minutes: g <= 2 ? 30 : 35 };
  }

  window.DETHI2 = { toan, tv, en, calcFor, expr };
})();

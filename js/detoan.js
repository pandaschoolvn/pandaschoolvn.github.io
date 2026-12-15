/* PandaSchool – KHO CÂU TOÁN CHO ĐỀ GK/CK LỚP 1–5, chia theo từng kì, bám mục lục sách KNTT.
   t = 0 giữa kì 1 · 1 cuối kì 1 · 2 giữa kì 2 · 3 cuối kì 2. Mỗi kho chỉ dùng kiến thức đã học tới kì đó.
   Câu hỏi tự soạn. dethi2.js gọi DETOAN.calc / ds / expr / word / hard / ok. */
'use strict';
(() => {
  const NM = () => pick(['Lan', 'Minh', 'Hoa', 'Nam', 'Mai', 'An', 'Bình', 'Linh']);
  const r6 = x => +x.toFixed(6);
  /* ---------- phép tính: {s: '345 + 128', r: 473} ---------- */
  const op = (k, A, B, d = 0) => { const z = 10 ** d, a = A / z, b = k === '×' || k === ':' ? B : B / z;
    return { s: `${fmt(a)} ${k} ${fmt(b)}`, r: r6(k === '+' ? a + b : k === '−' ? a - b : k === '×' ? a * b : a / b) }; };
  const till = (mk, ok) => { let x, n = 0; do x = mk(); while (!ok(x) && n++ < 400); return x; };
  const add = (lo, hi, max) => till(() => op('+', ri(lo, hi), ri(lo, hi)), x => x.r <= max);
  const sub = (lo, hi, min = 1) => till(() => { const a = ri(lo, hi), b = ri(Math.floor(lo / 4), a); return op('−', a, b); }, x => x.r >= min);
  const mul = (lo, hi, max) => till(() => op('×', ri(lo, hi), ri(2, 9)), x => x.r <= max && !/0 ×/.test(x.s));
  const div = (lo, hi) => till(() => { const b = ri(2, 9), q = ri(Math.ceil(lo / b), Math.floor(hi / b)); return op(':', q * b, b); }, x => x.r >= 11);
  const addNC = () => { const a = ri(1, 8), b = ri(0, 9), c = ri(1, 9 - a), d = ri(0, 9 - b); return op('+', a * 10 + b, c * 10 + d); }; // không nhớ
  const subNC = () => { const a = ri(2, 9), b = ri(0, 9); return op('−', a * 10 + b, ri(1, a - 1) * 10 + ri(0, b)); };
  const addC = () => till(() => op('+', ri(12, 78), ri(5, 69)), x => { const [a, b] = x.s.split(' + '); return x.r <= 100 && a % 10 + b % 10 >= 10; });
  const subC = () => till(() => op('−', ri(21, 99), ri(5, 89)), x => { const [a, b] = x.s.split(' − '); return x.r > 0 && a % 10 < b % 10; });
  const tab = L => { const a = pick(L), b = ri(2, 10); return Math.random() < .5 ? op('×', a, b) : op(':', a * b, a); };
  const mul2 = () => op('×', ri(102, 999), ri(12, 89));
  const div2 = () => { const b = ri(12, 75); return op(':', ri(21, 199) * b, b); };
  const nz = (lo, hi) => till(() => ri(lo, hi), x => x % 10); // không tận cùng bằng 0, để số thập phân hiện đủ chữ số
  const dec = () => { const k = pick([1, 2]), a = nz(11 * 10 ** k, 900 * 10 ** k), b = nz(10 ** k + 1, 500 * 10 ** k); return Math.random() < .5 ? op('+', a, b, k) : op('−', Math.max(a, b) + 1, Math.min(a, b), k); };
  const decMul = () => Math.random() < .5 ? op('×', nz(101, 9999), ri(2, 9), pick([1, 2])) : (() => { const a = nz(12, 999), b = nz(12, 99); return { s: `${fmt(a / 10)} × ${fmt(b / 10)}`, r: r6(a * b / 100) }; })();
  const decDiv = () => { if (Math.random() < .6) { const b = ri(2, 9), q = till(() => nz(101, 2999), x => x * b % 10); return { s: `${fmt(q * b / 100)} : ${b}`, r: r6(q / 100) }; }
    const b = nz(12, 96), q = till(() => nz(12, 199), x => x * b % 10); return { s: `${fmt(q * b / 100)} : ${fmt(b / 10)}`, r: r6(q / 10) }; };
  const s10 = () => { if (Math.random() < .5) { const a = ri(1, 9); return op('+', a, ri(0, 10 - a)); } const a = ri(3, 10); return op('−', a, ri(1, a)); };
  const C = {
    1: [s10, s10, () => pick([addNC, subNC])(), () => pick([addNC, subNC])()],
    2: [() => pick([addNC, subNC])(), () => pick([addC, subC])(), () => pick([addC, subC])(), () => pick([() => add(105, 780, 999), () => sub(210, 999, 12)])()],
    3: [() => pick([() => add(105, 780, 999), () => sub(210, 999, 12)])(), () => pick([() => mul(12, 330, 999), () => div(60, 999)])(),
      () => pick([() => add(1005, 7800, 9999), () => sub(2010, 9999, 105), () => mul(1005, 4900, 9999), () => div(1000, 9999)])(),
      () => pick([() => add(10005, 78000, 99999), () => sub(20010, 99999, 1005), () => mul(10005, 49000, 99999), () => div(10000, 99999)])()],
    4: [() => pick([() => add(10005, 78000, 99999), () => sub(20010, 99999, 1005), () => mul(10005, 49000, 99999), () => div(10000, 99999)])(),
      () => pick([() => add(100005, 780000, 999999), () => sub(200010, 999999, 10005), () => mul(10005, 49000, 99999), () => div(10000, 99999)])(),
      () => pick([mul2, div2])(), () => pick([mul2, div2, () => add(100005, 780000, 999999), () => sub(200010, 999999, 10005)])()],
    5: [() => pick([() => add(10005, 780000, 999999), () => sub(20010, 999999, 10005), mul2, div2])(), () => pick([dec, decMul, decDiv])(), () => pick([dec, decMul, decDiv])(), () => pick([dec, decMul, decDiv])()],
  };
  const calc = (g, t) => C[g][t]();

  /* ---------- Đúng / Sai ---------- */
  const mental = { '2|2': () => tab([2, 5]), '3|0': () => tab([3, 4, 6, 7, 8, 9]), '2|0': () => { const a = ri(5, 9), b = ri(11 - a, 9); return Math.random() < .5 ? op('+', a, b) : op('−', a + b, a); } };
  // câu kiến thức số thập phân, đơn vị diện tích (lớp 5 giữa kì 1, chưa học tính với số thập phân): trả về [câu đúng, câu sai]
  const ds5 = [
    () => { const a = ri(2, 60), x = ri(1, 8), y = ri(11, 99); const p = a + x / 10, q = +(a + y / 100).toFixed(2); if (p === q) return ds5[0](); const [l, s] = p > q ? [p, q] : [q, p]; return [`${fmt(l)} > ${fmt(s)}`, `${fmt(s)} > ${fmt(l)}`]; },
    () => { const m = ri(2, 30), c = ri(1, 9); return [`${m} m ${c} cm = ${fmt(+(m + c / 100).toFixed(2))} m`, `${m} m ${c} cm = ${fmt(+(m + c / 10).toFixed(1))} m`]; },
    () => { const h = ri(2, 19); return [`${h} ha = ${fmt(h * 10000)} m²`, `${h} ha = ${fmt(h * 1000)} m²`]; },
    () => { const h = ri(2, 19); return [`${h} km² = ${fmt(h * 100)} ha`, `${h} km² = ${fmt(h * 1000)} ha`]; },
    () => { const a = ri(3, 90), x = ri(1, 8), y = pick([1, 2, 3, 4, 6, 7, 8, 9]), up = y >= 5 ? x + 1 : x, v = k => fmt(+(a + k / 10).toFixed(1)); return [`Làm tròn ${fmt(+(a + x / 10 + y / 100).toFixed(2))} đến hàng phần mười được ${v(up)}`, `Làm tròn ${fmt(+(a + x / 10 + y / 100).toFixed(2))} đến hàng phần mười được ${v(y >= 5 ? x : x + 1)}`]; },
    () => { const t = ri(2, 9), k = ri(1, 9) * 10 + 5; return [`${t} tấn ${k} kg = ${fmt(+(t + k / 1000).toFixed(3))} tấn`, `${t} tấn ${k} kg = ${fmt(+(t + k / 100).toFixed(2))} tấn`]; },
  ];
  function ds(g, t) {
    const items = [], flag = shuf([true, false, Math.random() < .5, Math.random() < .5]);
    if (g === 5 && t === 0) { sample(ds5, 4).forEach((f, i) => items.push({ s: f()[flag[i] ? 0 : 1], ok: flag[i] })); return { type: 'ds', q: 'Đúng ghi Đ, sai ghi S:', items }; }
    const seen = new Set(), mk = mental[g + '|' + t];
    while (items.length < 4) { const c = mk ? mk() : calc(g, t); if (seen.has(c.s)) continue; seen.add(c.s); const ok = flag[items.length];
      let v = c.r; if (!ok) { const d = Number.isInteger(c.r) ? pick(c.r >= 100 ? [10, 100] : c.r > 20 ? [1, 10] : [1, 2]) : pick([.1, 1]); v = r6(c.r > d && Math.random() < .5 ? c.r - d : c.r + d); }
      items.push({ s: `${c.s} = ${fmt(v)}`, ok }); }
    return { type: 'ds', q: 'Đúng ghi Đ, sai ghi S:', items };
  }

  /* ---------- tính giá trị biểu thức (lớp 3 giữa kì 1 chưa học: thay bằng tìm thành phần chưa biết) ---------- */
  function exprs(g, t) {
    if (g === 3 && t === 0) {
      const a = ri(105, 480), b = ri(105, 480), x = ri(3, 9), y = ri(3, 9);
      return { q: 'Tìm x (thành phần chưa biết):', ins: 'Tìm số.', parts: [pick([{ s: `x + ${a} = ${a + b}, vậy x`, r: b }, { s: `x − ${a} = ${b}, vậy x`, r: a + b }, { s: `${a + b} − x = ${a}, vậy x`, r: b }]), pick([{ s: `x × ${x} = ${x * y}, vậy x`, r: y }, { s: `x : ${x} = ${y}, vậy x`, r: x * y }, { s: `${x * y} : x = ${x}, vậy x`, r: y }])] };
    }
    const E = (s, r) => ({ s, r: r6(r) });
    const nat = (max, A) => { const c = ri(2, 9), b = ri(12, 60), a = ri(A[0], A[1]), q = ri(Math.ceil(A[0] / c), Math.floor(A[1] / c)); // a: số lớn, q × c: số chia hết cho c
      return [E(`${fmt(a)} + ${b} × ${c}`, a + b * c), E(`${fmt(a)} − ${b} × ${c}`, a - b * c), E(`(${fmt(a)} + ${b}) × ${c}`, (a + b) * c), E(`${fmt(q * c)} : ${c} + ${b}`, q + b), E(`${fmt(a)} × ${c} − ${b}`, a * c - b), E(`(${fmt(q * c - b)} + ${b}) : ${c}`, q)].filter(x => x.r > 0 && x.r <= max && !/\(-|−-/.test(x.s)); };
    let mk;
    if (g === 3) mk = () => pick(t === 1 ? nat(999, [61, 320]) : t === 2 ? nat(9999, [1005, 4900]) : nat(99999, [10005, 49000]));
    else if (g === 4 && t < 2) mk = () => { if (Math.random() < .45) { const m = ri(105, 990), n = ri(12, 99), c = ri(2, 9); return pick([E(`m + n × ${c} với m = ${m}, n = ${n}`, m + n * c), E(`(m − n) × ${c} với m = ${m}, n = ${n}`, (m - n) * c)]); }
      if (t === 1 && Math.random() < .6) { const a = ri(12, 88) * 10 + ri(1, 9), x = ri(105, 890); return E(`${a} + ${x} + ${1000 - a}`, 1000 + x); } return pick(nat(99999, [1005, 19000])); };
    else if (g === 4) mk = () => { const a = ri(112, 480), b = ri(12, 60), x = ri(12, 99); return pick([E(`${x} × 25 × 4`, x * 100), E(`${a} × ${b} + ${a} × ${100 - b}`, a * 100), E(`(${a} + ${b}) × ${x}`, (a + b) * x), E(`${a} × ${b} − ${a}`, a * b - a), E(`${fmt(a * b)} : ${b} + ${x}`, a + x)]); };
    else if (t === 0) mk = () => { const a = ri(112, 980), b = ri(12, 60), x = ri(12, 99); return pick([E(`(${a} + ${b}) × ${x}`, (a + b) * x), E(`${fmt(a * b)} : ${b} + ${x}`, a + x), E(`${a} × ${b} − ${fmt(x * 10)}`, a * b - x * 10), E(`${fmt(a * 10)} − ${fmt(b * x)} : ${b}`, a * 10 - x)]); };
    else mk = () => { const a = nz(21, 99), b = nz(11, 96), c = ri(2, 9), A = fmt(a / 10), B = fmt(b / 10); return pick([E(`(${A} + ${B}) × ${c}`, (a + b) * c / 10), E(`${A} × ${c} + ${B}`, (a * c + b) / 10), E(`${fmt(a * c / 10)} : ${c} + ${B}`, (a + b) / 10), E(`${fmt((a * c + b) / 10)} − ${A} × ${c}`, b / 10)]); };
    const p = [], s = new Set(); while (p.length < 2) { const e = mk(); if (!e) continue; const shape = e.s.replace(/[\d.,]+/g, '#'); if (s.has(shape)) continue; s.add(shape); p.push(e); }
    return { q: 'Tính giá trị của biểu thức:', ins: 'Tính giá trị của biểu thức.', parts: p };
  }

  /* ---------- bài toán có lời văn ---------- */
  const W = (q, ans, unit, ex) => ({ type: 'input', q, ans: String(r6(ans)), unit, ex });
  const num = fmt;
  const WORD = {
    1: [
      [() => { const a = ri(2, 7), b = ri(1, 10 - a), n = NM(); return W(`${n} có ${a} quả cam, mẹ cho thêm ${b} quả. Hỏi ${n} có tất cả bao nhiêu quả cam?`, a + b, 'quả', `${a} + ${b} = ${a + b}`); },
        () => { const a = ri(2, 6), b = ri(1, 4); return W(`Trên cành có ${a + b} con chim, ${b} con bay đi. Hỏi trên cành còn lại mấy con chim?`, a, 'con', `${a + b} − ${b} = ${a}`); }], null,
      [() => { const x = addNC(), [a, b] = x.s.split(' + '); return W(`Lớp 1A có ${a} quyển truyện, lớp 1B có ${b} quyển truyện. Hỏi cả hai lớp có bao nhiêu quyển truyện?`, x.r, 'quyển', `${x.s} = ${x.r}`); },
        () => { const x = subNC(), [a, b] = x.s.split(' − '); return W(`Đàn gà có ${a} con, ${b} con đã vào chuồng. Hỏi còn bao nhiêu con gà chưa vào chuồng?`, x.r, 'con', `${x.s} = ${x.r}`); }], null],
    2: [
      [() => { const x = addNC(), [a, b] = x.s.split(' + '); return W(`Bao gạo to nặng ${a} kg, bao gạo bé nặng ${b} kg. Hỏi cả hai bao nặng bao nhiêu ki-lô-gam?`, x.r, 'kg', `${x.s} = ${x.r} (kg)`); },
        () => { const a = ri(6, 9), b = ri(11 - a, 9), n = NM(); return W(`${n} có ${a} nhãn vở, Tú có nhiều hơn ${n} ${b} nhãn vở. Hỏi Tú có bao nhiêu nhãn vở?`, a + b, 'nhãn vở', `${a} + ${b} = ${a + b}`); },
        () => { const a = ri(11, 16), b = ri(a - 9, 9); return W(`Tổ Một trồng được ${a} cây, tổ Hai trồng được ít hơn tổ Một ${b} cây. Hỏi tổ Hai trồng được bao nhiêu cây?`, a - b, 'cây', `${a} − ${b} = ${a - b}`); }],
      [() => { const x = addC(), [a, b] = x.s.split(' + '); return W(`Thùng thứ nhất có ${a} l nước, thùng thứ hai nhiều hơn thùng thứ nhất ${b} l. Hỏi thùng thứ hai có bao nhiêu lít nước?`, x.r, 'l', `${x.s} = ${x.r} (l)`); },
        () => { const x = subC(), [a, b] = x.s.split(' − '); return W(`Cửa hàng có ${a} chiếc xe đạp, đã bán ${b} chiếc. Hỏi cửa hàng còn lại bao nhiêu chiếc xe đạp?`, x.r, 'chiếc', `${x.s} = ${x.r}`); }],
      [() => { const k = pick([2, 5]), m = ri(3, 10); return W(`Mỗi hộp có ${k} cái bánh. Hỏi ${m} hộp như thế có bao nhiêu cái bánh?`, k * m, 'cái', `${k} × ${m} = ${k * m}`); },
        () => { const k = pick([2, 5]), m = ri(3, 10); return W(`Có ${k * m} bông hoa cắm đều vào ${k} lọ. Hỏi mỗi lọ có mấy bông hoa?`, m, 'bông', `${k * m} : ${k} = ${m}`); }],
      [() => { const x = add(205, 560, 999), [a, b] = x.s.split(' + '); return W(`Trường em có ${a} học sinh nam và ${b} học sinh nữ. Hỏi trường em có tất cả bao nhiêu học sinh?`, x.r, 'học sinh', `${x.s} = ${x.r}`); },
        () => { const x = sub(310, 980, 105), [a, b] = x.s.split(' − '); return W(`Quãng đường từ nhà bác Ba về quê dài ${a} km, bác đã đi được ${b} km. Hỏi bác còn phải đi bao nhiêu ki-lô-mét?`, x.r, 'km', `${x.s} = ${x.r} (km)`); },
        () => { const k = pick([2, 5]), m = ri(4, 10); return W(`Có ${k * m} bạn xếp thành các hàng, mỗi hàng ${k} bạn. Hỏi xếp được mấy hàng?`, m, 'hàng', `${k * m} : ${k} = ${m}`); }]],
    3: [
      [() => { const k = ri(6, 9), m = ri(4, 9); return W(`Mỗi bàn ăn xếp ${k} cái ghế. Hỏi ${m} bàn ăn như thế xếp bao nhiêu cái ghế?`, k * m, 'cái', `${k} × ${m} = ${k * m}`); },
        () => { const k = ri(4, 9), m = ri(4, 9); return W(`Cô giáo chia đều ${k * m} quyển vở cho ${k} bạn. Hỏi mỗi bạn được mấy quyển vở?`, m, 'quyển', `${k * m} : ${k} = ${m}`); },
        () => { const a = ri(215, 480), b = ri(105, 290); return W(`Khối lớp Ba có ${a} học sinh, khối lớp Bốn có nhiều hơn khối lớp Ba ${b} học sinh. Hỏi khối lớp Bốn có bao nhiêu học sinh?`, a + b, 'học sinh', `${a} + ${b} = ${a + b}`); },
        () => { const a = ri(420, 960), b = ri(115, 290); return W(`Một cửa hàng có ${a} kg gạo, đã bán ${b} kg gạo. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?`, a - b, 'kg', `${a} − ${b} = ${a - b} (kg)`); },
        () => { const c = ri(3, 9), m = ri(3, 9), n = NM(); return W(`${n} có ${c * m} nhãn vở, ${n} cho em 1/${c} số nhãn vở đó. Hỏi ${n} cho em bao nhiêu nhãn vở?`, m, 'nhãn vở', `${c * m} : ${c} = ${m}`); }],
      [() => { const s = ri(25, 60), k = ri(2, 4); return W(`Buổi sáng cửa hàng bán được ${s} kg gạo, buổi chiều bán được gấp ${k} lần buổi sáng. Hỏi cả hai buổi cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, s + s * k, 'kg', `Buổi chiều: ${s} × ${k} = ${s * k} (kg). Cả hai buổi: ${s} + ${s * k} = ${s + s * k} (kg).`); },
        () => { const s = ri(15, 60), c = ri(3, 6), n = NM(); return W(`${n} có ${s * c} viên bi, ${n} cho bạn 1/${c} số bi. Hỏi ${n} còn lại bao nhiêu viên bi?`, s * c - s, 'viên', `Cho bạn: ${s * c} : ${c} = ${s} (viên). Còn lại: ${s * c} − ${s} = ${s * c - s} (viên).`); },
        () => { const g = ri(105, 180), k = ri(3, 5), m = ri(105, 300); return W(`Một gói kẹo cân nặng ${g} g, một gói bánh cân nặng ${m} g. Hỏi ${k} gói kẹo và 1 gói bánh cân nặng tất cả bao nhiêu gam?`, g * k + m, 'g', `${k} gói kẹo: ${g} × ${k} = ${g * k} (g). Tất cả: ${g * k} + ${m} = ${g * k + m} (g).`); },
        () => { const a = ri(12, 24) * 6, b = ri(2, 3); return W(`Bao thứ nhất đựng ${a} kg thóc, bao thứ hai đựng số thóc giảm đi ${b} lần so với bao thứ nhất. Hỏi cả hai bao đựng bao nhiêu ki-lô-gam thóc?`, a + a / b, 'kg', `Bao thứ hai: ${a} : ${b} = ${a / b} (kg). Cả hai bao: ${a} + ${a / b} = ${a + a / b} (kg).`); }],
      [() => { const a = ri(1105, 2400), k = ri(2, 3); return W(`Kho thứ nhất có ${num(a)} kg thóc, kho thứ hai có số thóc gấp ${k} lần kho thứ nhất. Hỏi cả hai kho có bao nhiêu ki-lô-gam thóc?`, a + a * k, 'kg', `Kho thứ hai: ${num(a)} × ${k} = ${num(a * k)} (kg). Cả hai kho: ${num(a + a * k)} kg.`); },
        () => { const w = ri(5, 18), l = w + ri(4, 12); return W(`Một mảnh vườn hình chữ nhật có chiều dài ${l} m, chiều rộng ${w} m. Tính chu vi mảnh vườn.`, (l + w) * 2, 'm', `(${l} + ${w}) × 2 = ${(l + w) * 2} (m)`); },
        () => { const w = ri(4, 9), k = ri(2, 4); return W(`Một tấm bìa hình chữ nhật có chiều rộng ${w} cm, chiều dài gấp ${k} lần chiều rộng. Tính diện tích tấm bìa.`, w * w * k, 'cm²', `Chiều dài: ${w} × ${k} = ${w * k} (cm). Diện tích: ${w * k} × ${w} = ${w * w * k} (cm²).`); },
        () => { const c = ri(3, 8), m = ri(305, 1100), b = ri(105, 290); return W(`Có ${num(c * m)} quyển sách xếp đều vào ${c} thùng. Người ta lấy ra ${b} quyển ở một thùng. Hỏi thùng đó còn lại bao nhiêu quyển sách?`, m - b, 'quyển', `Mỗi thùng: ${num(c * m)} : ${c} = ${num(m)} (quyển). Còn lại: ${num(m)} − ${b} = ${num(m - b)} (quyển).`); }],
      [() => { const p = ri(5, 14) * 1000, k = ri(2, 4), n = NM(); return W(`${n} mua ${k} quyển vở, mỗi quyển giá ${num(p)} đồng. ${n} đưa cô bán hàng ${num(100000)} đồng. Hỏi cô bán hàng phải trả lại ${n} bao nhiêu tiền?`, 100000 - p * k, 'đồng', `Tiền vở: ${num(p)} × ${k} = ${num(p * k)} (đồng). Trả lại: ${num(100000)} − ${num(p * k)} = ${num(100000 - p * k)} (đồng).`); },
        () => { const a = ri(12005, 24000), k = ri(2, 3); return W(`Tháng trước nhà máy làm được ${num(a)} sản phẩm, tháng này làm được gấp ${k} lần tháng trước. Hỏi cả hai tháng nhà máy làm được bao nhiêu sản phẩm?`, a + a * k, 'sản phẩm', `Tháng này: ${num(a)} × ${k} = ${num(a * k)}. Cả hai tháng: ${num(a + a * k)}.`); },
        () => { const t = ri(45000, 90000), a = ri(12005, 20000), b = ri(10005, 19000); return W(`Một kho có ${num(t)} kg cà phê. Lần đầu người ta chuyển đi ${num(a)} kg, lần sau chuyển đi ${num(b)} kg. Hỏi trong kho còn lại bao nhiêu ki-lô-gam cà phê?`, t - a - b, 'kg', `Hai lần chuyển: ${num(a)} + ${num(b)} = ${num(a + b)} (kg). Còn lại: ${num(t - a - b)} kg.`); },
        () => { const w = ri(6, 9), l = w + ri(3, 12); return W(`Một tờ giấy hình chữ nhật có chiều rộng ${w} cm, chiều dài hơn chiều rộng ${l - w} cm. Tính diện tích tờ giấy.`, l * w, 'cm²', `Chiều dài: ${w} + ${l - w} = ${l} (cm). Diện tích: ${l} × ${w} = ${l * w} (cm²).`); }]],
    4: [
      [() => { const a = ri(1200, 2400), d = ri(105, 480); return W(`Ngày thứ nhất cửa hàng bán được ${num(a)} kg gạo, ngày thứ hai bán được nhiều hơn ngày thứ nhất ${d} kg, ngày thứ ba bán được gấp đôi ngày thứ nhất. Hỏi cả ba ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, a * 4 + d, 'kg', `Ngày thứ hai: ${num(a + d)} kg. Ngày thứ ba: ${num(a * 2)} kg. Cả ba ngày: ${num(a * 4 + d)} kg.`); },
        () => { const p = ri(6, 12) * 1000, b = ri(4, 9) * 1000, n = NM(); return W(`${n} mua 3 quyển vở, mỗi quyển giá ${num(p)} đồng và 2 chiếc bút, mỗi chiếc giá ${num(b)} đồng. Hỏi ${n} phải trả tất cả bao nhiêu tiền?`, 3 * p + 2 * b, 'đồng', `Tiền vở: ${num(3 * p)} đồng. Tiền bút: ${num(2 * b)} đồng. Tất cả: ${num(3 * p + 2 * b)} đồng.`); },
        () => { const a = ri(2, 6), b = ri(3, 9); return W(`Một xe chở ${a} tấn gạo và ${b} tạ ngô. Hỏi xe đó chở tất cả bao nhiêu ki-lô-gam gạo và ngô?`, a * 1000 + b * 100, 'kg', `${a} tấn = ${num(a * 1000)} kg; ${b} tạ = ${b * 100} kg. Tất cả: ${num(a * 1000 + b * 100)} kg.`); }],
      [() => { const b = ri(120, 480), d = ri(20, 90); return W(`Hai thùng có tất cả ${b * 2 - d} l dầu. Thùng thứ nhất nhiều hơn thùng thứ hai ${d} l. Hỏi thùng thứ nhất có bao nhiêu lít dầu?`, b, 'l', `Số lớn = (tổng + hiệu) : 2 = (${b * 2 - d} + ${d}) : 2 = ${b}`); },
        () => { const a = ri(240000, 420000), d = ri(12000, 48000); return W(`Năm ngoái một tỉnh trồng được ${num(a)} cây xanh, năm nay trồng được nhiều hơn năm ngoái ${num(d)} cây. Hỏi cả hai năm tỉnh đó trồng được bao nhiêu cây xanh?`, 2 * a + d, 'cây', `Năm nay: ${num(a + d)} cây. Cả hai năm: ${num(2 * a + d)} cây.`); },
        () => { const w = ri(12, 40), d = ri(5, 18); return W(`Nửa chu vi một mảnh đất hình chữ nhật là ${2 * w + d} m, chiều dài hơn chiều rộng ${d} m. Tính chiều rộng mảnh đất.`, w, 'm', `Chiều rộng = (${2 * w + d} − ${d}) : 2 = ${w} (m)`); }],
      [() => { const a = ri(120, 480), d = ri(5, 40); return W(`Ba ngày cửa hàng bán được lần lượt ${a} kg, ${a + d} kg và ${a + 2 * d} kg gạo. Hỏi trung bình mỗi ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, a + d, 'kg', `(${a} + ${a + d} + ${a + 2 * d}) : 3 = ${a + d} (kg)`); },
        () => { const p = ri(12, 45), c = ri(3, 8), d = ri(11, 19); return W(`Có ${p * c} chiếc bánh xếp đều vào ${c} hộp. Hỏi ${d} hộp như thế có bao nhiêu chiếc bánh?`, p * d, 'chiếc', `Mỗi hộp: ${p * c} : ${c} = ${p}. ${d} hộp: ${p} × ${d} = ${p * d}.`); },
        () => { const w = ri(12, 25), l = w + ri(5, 15); return W(`Một sân trường hình chữ nhật có chiều dài ${l} m, chiều rộng ${w} m. Tính diện tích sân trường.`, l * w, 'm²', `${l} × ${w} = ${l * w} (m²)`); }],
      [() => { const a = ri(2, 4), b = a + ri(1, 4), p = ri(12, 45); return W(`Một thư viện có ${p * b} quyển sách, trong đó ${a}/${b} số sách là truyện. Hỏi thư viện có bao nhiêu quyển truyện?`, p * a, 'quyển', `${p * b} × ${a}/${b} = ${p * a}`); },
        () => { const [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5]]), p = ri(4, 12); return W(`Một mảnh đất hình chữ nhật có chiều dài ${p * b} m, chiều rộng bằng ${a}/${b} chiều dài. Tính diện tích mảnh đất.`, p * b * p * a, 'm²', `Chiều rộng: ${p * b} × ${a}/${b} = ${p * a} (m). Diện tích: ${p * b} × ${p * a} = ${p * b * p * a} (m²).`); },
        () => { const a = ri(120, 480), d = ri(5, 40); return W(`Ba xe chở được lần lượt ${a} kg, ${a + d} kg và ${a + 2 * d} kg hàng. Hỏi trung bình mỗi xe chở được bao nhiêu ki-lô-gam hàng?`, a + d, 'kg', `(${a} + ${a + d} + ${a + 2 * d}) : 3 = ${a + d} (kg)`); }]],
    5: [
      [() => { const w = ri(4, 12) * 10, k = ri(2, 3), y = ri(5, 8) * 10; return W(`Một thửa ruộng hình chữ nhật có chiều rộng ${w} m, chiều dài gấp ${k} lần chiều rộng. Trung bình cứ 100 m² thu được ${y} kg thóc. Hỏi cả thửa ruộng thu được bao nhiêu ki-lô-gam thóc?`, w * w * k / 100 * y, 'kg', `Diện tích: ${w * k} × ${w} = ${num(w * w * k)} (m²). Số thóc: ${num(w * w * k)} : 100 × ${y} = ${num(w * w * k / 100 * y)} (kg).`); },
        () => { const a = ri(2, 4), b = a + ri(1, 3), p = ri(12, 36); return W(`Một trang trại có ${p * b} con gà và vịt, trong đó ${a}/${b} số con là gà. Hỏi trang trại có bao nhiêu con vịt?`, p * (b - a), 'con', `Số gà: ${p * b} × ${a}/${b} = ${p * a}. Số vịt: ${p * b} − ${p * a} = ${p * (b - a)}.`); },
        () => { const p = ri(6, 15) * 1000, c = ri(4, 8), d = ri(11, 18); return W(`Mua ${c} quyển vở hết ${num(p * c)} đồng. Hỏi mua ${d} quyển vở như thế hết bao nhiêu tiền?`, p * d, 'đồng', `Mỗi quyển: ${num(p)} đồng. ${d} quyển: ${num(p * d)} đồng.`); },
        () => { const h = ri(12, 45), k = ri(3, 8); return W(`Một khu rừng có diện tích ${h} ha, khu rừng thứ hai có diện tích lớn hơn khu thứ nhất ${k} ha. Hỏi cả hai khu rừng có diện tích bao nhiêu héc-ta?`, 2 * h + k, 'ha', `Khu thứ hai: ${h + k} ha. Cả hai khu: ${2 * h + k} ha.`); }],
      [() => { const kg = nz(15, 95) / 10, p = ri(3, 9) * 10000; return W(`Mẹ mua ${num(kg)} kg táo, mỗi ki-lô-gam giá ${num(p)} đồng. Hỏi mẹ phải trả bao nhiêu tiền?`, Math.round(kg * p), 'đồng', `${num(p)} × ${num(kg)} = ${num(Math.round(kg * p))} (đồng)`); },
        () => { const a = nz(45, 95), h = 2 * ri(12, 30); return W(`Một tấm bìa hình tam giác có độ dài đáy ${num(a / 10)} dm, chiều cao ${num(h / 10)} dm. Tính diện tích tấm bìa.`, a * h / 200, 'dm²', `${num(a / 10)} × ${num(h / 10)} : 2 = ${num(r6(a * h / 200))} (dm²)`); },
        () => { const b = ri(8, 20), a = b + ri(4, 12), h = 2 * ri(5, 12); return W(`Một mảnh đất hình thang có đáy lớn ${a} m, đáy bé ${b} m, chiều cao ${h} m. Tính diện tích mảnh đất.`, (a + b) * h / 2, 'm²', `(${a} + ${b}) × ${h} : 2 = ${(a + b) * h / 2} (m²)`); },
        () => { const d = nz(5, 24) / 10; return W(`Một bồn hoa hình tròn có đường kính ${num(d * 2)} m. Tính chu vi bồn hoa (lấy π = 3,14).`, d * 2 * 3.14, 'm', `3,14 × ${num(d * 2)} = ${num(r6(d * 6.28))} (m)`); },
        () => { const a = nz(125, 280) / 10, d = nz(12, 38) / 10; return W(`Tấm vải thứ nhất dài ${num(a)} m, tấm vải thứ hai ngắn hơn tấm thứ nhất ${num(d)} m. Hỏi cả hai tấm vải dài bao nhiêu mét?`, 2 * a - d, 'm', `Tấm thứ hai: ${num(r6(a - d))} m. Cả hai tấm: ${num(r6(2 * a - d))} m.`); }],
      [() => { const n = pick([20, 25, 40, 50]), k = ri(2, 8) * n / 10; return W(`Một lớp có ${n} học sinh, trong đó có ${k} học sinh thích bơi. Hỏi số học sinh thích bơi chiếm bao nhiêu phần trăm số học sinh cả lớp?`, k * 100 / n, '%', `${k} : ${n} × 100 = ${k * 100 / n}%`); },
        () => { const n = ri(4, 12) * 100, k = ri(3, 17) * 5; return W(`Một trường có ${num(n)} học sinh, trong đó ${k}% là học sinh nữ. Hỏi trường đó có bao nhiêu học sinh nữ?`, n * k / 100, 'học sinh', `${num(n)} × ${k} : 100 = ${num(n * k / 100)}`); },
        () => { const a = ri(2, 4), b = a + pick([1, 3]), p = ri(12, 30); return W(`Một lớp học bơi có ${p * (a + b)} bạn, số bạn nữ bằng ${a}/${b} số bạn nam. Hỏi lớp học bơi đó có bao nhiêu bạn nữ?`, p * a, 'bạn', `Tổng số phần bằng nhau: ${a} + ${b} = ${a + b}. Số bạn nữ: ${p * (a + b)} : ${a + b} × ${a} = ${p * a}.`); },
        () => { const d = pick([2, 3, 4]), w = pick([1.5, 2, 2.5]), h = pick([1, 1.2, 1.5]); return W(`Một bể nước dạng hình hộp chữ nhật có chiều dài ${d} m, chiều rộng ${num(w)} m, chiều cao ${num(h)} m. Hỏi bể chứa được nhiều nhất bao nhiêu mét khối nước?`, d * w * h, 'm³', `${d} × ${num(w)} × ${num(h)} = ${num(r6(d * w * h))} (m³)`); },
        () => { const a = ri(4, 12); return W(`Một cái hộp không có nắp dạng hình lập phương cạnh ${a} dm làm bằng bìa. Tính diện tích bìa để làm hộp (không tính mép dán).`, a * a * 5, 'dm²', `${a} × ${a} × 5 = ${a * a * 5} (dm²)`); }],
      [() => { const v = ri(16, 30) * 2, h = pick([1.5, 2, 2.5, 3.5]); return W(`Một ô tô đi với vận tốc ${v} km/h. Hỏi trong ${num(h)} giờ ô tô đi được bao nhiêu ki-lô-mét?`, v * h, 'km', `${v} × ${num(h)} = ${num(v * h)} (km)`); },
        () => { const v = ri(9, 14) * 4, h = ri(6, 8); return W(`Một ô tô xuất phát từ A lúc ${h} giờ 15 phút và đến B lúc ${h + 2} giờ 45 phút cùng ngày. Quãng đường AB dài ${v * 2.5} km. Tính vận tốc của ô tô.`, v, 'km/h', `Thời gian đi: 2 giờ 30 phút = 2,5 giờ. Vận tốc: ${v * 2.5} : 2,5 = ${v} (km/h)`); },
        () => { const v = ri(10, 15), t = pick([0.4, 0.5, 0.6, 1.2]); return W(`Bạn Nam đi xe đạp từ nhà ra thư viện với vận tốc ${v} km/h hết ${num(t * 60)} phút. Hỏi quãng đường từ nhà Nam đến thư viện dài bao nhiêu ki-lô-mét?`, v * t, 'km', `${num(t * 60)} phút = ${num(t)} giờ. Quãng đường: ${v} × ${num(t)} = ${num(r6(v * t))} (km)`); },
        () => { const a = ri(2, 4), b = a + pick([1, 3]), p = ri(12, 30); return W(`Hiệu của số thóc ở kho A và kho B là ${p * (b - a)} tấn. Số thóc ở kho B bằng ${a}/${b} số thóc ở kho A. Hỏi kho A có bao nhiêu tấn thóc?`, p * b, 'tấn', `Hiệu số phần: ${b} − ${a} = ${b - a}. Kho A: ${p * (b - a)} : ${b - a} × ${b} = ${p * b} (tấn).`); }]],
  };
  const at = (T, g, t) => T[g][t] || T[g][t - 1];
  const word = (g, t) => pick(at(WORD, g, t))();

  /* ---------- vận dụng (mức 3) ---------- */
  const HARD = {
    1: [
      [() => { const a = ri(3, 6), b = ri(1, a - 1), c = ri(1, 10 - a), n = NM(); return W(`${n} có ${a} cái kẹo. ${n} ăn ${b} cái, rồi mẹ cho thêm ${c} cái. Hỏi bây giờ ${n} có mấy cái kẹo?`, a - b + c, 'cái', `${a} − ${b} + ${c} = ${a - b + c}`); },
        () => { const a = ri(1, 5), b = ri(2, 5); return W(`Số nào cộng với ${b} thì bằng ${a + b}?`, a, '', `${a + b} − ${b} = ${a}`); }], null,
      [() => { const a = ri(5, 9), b = ri(1, 4); return W(`Một số có hai chữ số, chữ số hàng chục là ${a}, chữ số hàng đơn vị bé hơn chữ số hàng chục ${b} đơn vị. Số đó là số nào?`, a * 10 + a - b, '', `Hàng đơn vị: ${a} − ${b} = ${a - b}. Số đó là ${a * 10 + a - b}.`); },
        () => { const x = addNC(), [, b] = x.s.split(' + '); return W(`Số nào cộng với ${b} thì bằng ${x.r}?`, x.r - b, '', `${x.r} − ${b} = ${x.r - b}`); }], null],
    2: [
      [() => { const a = ri(3, 8), b = ri(2, a); return W(`Tìm số có hai chữ số, biết chữ số hàng chục là ${b - 1 || 1} và tổng hai chữ số bằng ${a + 1}.`, (b - 1 || 1) * 10 + a + 1 - (b - 1 || 1), '', `Chữ số hàng đơn vị: ${a + 1} − ${b - 1 || 1} = ${a + 1 - (b - 1 || 1)}.`); },
        () => W('Số lớn nhất có hai chữ số khác nhau hơn số bé nhất có hai chữ số bao nhiêu đơn vị?', 88, '', 'Số lớn nhất có hai chữ số khác nhau là 98, số bé nhất có hai chữ số là 10: 98 − 10 = 88.')],
      [() => { const a = ri(22, 45), b = ri(6, 19), n = NM(); return W(`${n} có ${a} viên bi. Nếu ${n} cho Tú ${b} viên thì còn lại bằng số bi của Tú lúc đầu. Hỏi lúc đầu Tú có bao nhiêu viên bi?`, a - b, 'viên', `${a} − ${b} = ${a - b}`); },
        () => { const a = ri(15, 48), b = ri(13, 40); return W(`Tìm một số, biết số đó cộng với ${b} thì được ${a + b}.`, a, '', `${a + b} − ${b} = ${a}`); }],
      [() => { const g = ri(2, 5), x = ri(2, 4), n = g * 2 + x * 2; return W(`Trong sân có ${g} con gà và ${x} con vịt. Hỏi có tất cả bao nhiêu cái chân gà và chân vịt?`, n, 'cái', `Mỗi con có 2 chân: có ${g + x} con nên có 2 × ${g + x} = ${n} cái chân.`); },
        () => { const k = ri(3, 8), b = ri(2, 4); return W(`Tìm một số, biết số đó nhân với 5 rồi cộng ${b} thì được ${k * 5 + b}.`, k, '', `${k * 5 + b} − ${b} = ${k * 5}; ${k * 5} : 5 = ${k}.`); }],
      [() => { const [a, b, c] = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((x, y) => y - x), L = a * 100 + b * 10 + c, S = c * 100 + b * 10 + a; return W(`Từ ba chữ số ${shuf([a, b, c]).join(', ')}, hãy lập số lớn nhất và số bé nhất có ba chữ số khác nhau. Hiệu của hai số đó là bao nhiêu?`, L - S, '', `Số lớn nhất ${L}, số bé nhất ${S}. Hiệu: ${L} − ${S} = ${L - S}.`); },
        () => { const a = ri(205, 480), b = ri(105, 290); return W(`Tìm một số, biết số đó trừ đi ${b} thì được ${a}.`, a + b, '', `${a} + ${b} = ${a + b}`); }]],
    3: [
      [() => { const a = ri(6, 9), x = ri(3, 9), b = ri(12, 60); return W(`Tìm một số, biết rằng nhân số đó với ${a} rồi cộng ${b} thì được ${a * x + b}.`, x, '', `${a * x + b} − ${b} = ${a * x}; ${a * x} : ${a} = ${x}.`); },
        () => { const k = ri(2, 5); return W(`Đoạn thẳng AB dài ${4 * k} cm. M là trung điểm của đoạn thẳng AB, N là trung điểm của đoạn thẳng AM. Hỏi đoạn thẳng AN dài bao nhiêu xăng-ti-mét?`, k, 'cm', `AM = ${4 * k} : 2 = ${2 * k} (cm); AN = ${2 * k} : 2 = ${k} (cm).`); },
        () => pick([W('Tính hiệu của số lớn nhất có ba chữ số khác nhau và số bé nhất có ba chữ số.', 887, '', '987 − 100 = 887'), W('Tính tổng của số bé nhất có ba chữ số khác nhau và số lớn nhất có hai chữ số.', 201, '', '102 + 99 = 201')]),
        () => { const a = ri(3, 8), b = ri(2, 4), n = NM(); return W(`${n} có ${a * 6} quyển truyện, ${n} cho em 1/6 số truyện và cho bạn ${b} quyển. Hỏi ${n} đã cho tất cả bao nhiêu quyển truyện?`, a + b, 'quyển', `Cho em: ${a * 6} : 6 = ${a} (quyển). Tất cả: ${a} + ${b} = ${a + b} (quyển).`); }],
      [() => { const k = ri(4, 8), q = ri(5, 11), r = ri(1, k - 1), n = q * k + r; return W(`Có ${n} bạn đi tham quan bằng thuyền, mỗi thuyền chở được nhiều nhất ${k} bạn. Hỏi cần ít nhất bao nhiêu thuyền để chở hết số bạn đó?`, q + 1, 'thuyền', `${n} : ${k} = ${q} (dư ${r}). Còn ${r} bạn nên cần thêm 1 thuyền: ${q} + 1 = ${q + 1}.`); },
        () => { const b = ri(5, 9), q = ri(12, 25); return W(`Trong một phép chia có dư, số chia là ${b}, thương là ${q}, số dư là số dư lớn nhất có thể. Tìm số bị chia.`, b * q + b - 1, '', `Số dư lớn nhất là ${b - 1}. Số bị chia: ${q} × ${b} + ${b - 1} = ${b * q + b - 1}.`); },
        () => { const a = ri(12, 30), k = pick([3, 5]), n = NM(); return W(`${n} có ${a} viên bi, anh có số bi gấp ${k} lần của ${n}. Hỏi anh phải cho ${n} bao nhiêu viên bi để hai anh em có số bi bằng nhau?`, a * (k - 1) / 2, 'viên', `Anh có ${a * k} viên, nhiều hơn ${a * (k - 1)} viên. Cho đi một nửa phần nhiều hơn: ${a * (k - 1)} : 2 = ${a * (k - 1) / 2} (viên).`); },
        () => { const a = ri(4, 8), x = ri(15, 60), b = ri(12, 90); return W(`Tìm một số, biết rằng gấp số đó lên ${a} lần rồi bớt đi ${b} thì được ${a * x - b > 0 ? a * x - b : a * x}.`, a * x - b > 0 ? x : x + b / a, '', `Làm ngược lại: cộng ${b} rồi chia cho ${a}.`); }].filter((f, i) => i !== 3).concat([() => { const a = ri(4, 8), x = ri(25, 60), b = ri(12, 90); return W(`Tìm một số, biết rằng gấp số đó lên ${a} lần rồi bớt đi ${b} thì được ${a * x - b}.`, x, '', `${a * x - b} + ${b} = ${a * x}; ${a * x} : ${a} = ${x}.`); }]),
      [() => { const w = ri(4, 9), l = w + ri(3, 10); return W(`Một hình chữ nhật có chu vi ${(l + w) * 2} cm, chiều dài ${l} cm. Tính diện tích hình chữ nhật đó.`, l * w, 'cm²', `Nửa chu vi: ${l + w} cm. Chiều rộng: ${l + w} − ${l} = ${w} (cm). Diện tích: ${l} × ${w} = ${l * w} (cm²).`); },
        () => { const a = ri(4, 9); return W(`Một hình vuông có chu vi ${a * 4} cm. Tính diện tích hình vuông đó.`, a * a, 'cm²', `Cạnh: ${a * 4} : 4 = ${a} (cm). Diện tích: ${a} × ${a} = ${a * a} (cm²).`); },
        () => { const h = ri(12, 89) * 100, big = Math.random() < .5; return W(`Một số có bốn chữ số khi làm tròn đến hàng trăm thì được ${num(h)}. Số đó ${big ? 'lớn' : 'bé'} nhất là bao nhiêu?`, big ? h + 49 : h - 50, '', big ? `Từ ${num(h)} đến ${num(h + 49)} làm tròn xuống ${num(h)}.` : `Từ ${num(h - 50)} trở lên làm tròn lên ${num(h)}.`); },
        () => W('Tính hiệu của số lớn nhất có bốn chữ số khác nhau và số bé nhất có bốn chữ số khác nhau.', 8853, '', '9.876 − 1.023 = 8.853')],
      [() => { const h = ri(7, 9), a = pick([35, 40, 45, 50]), d = pick([30, 35, 40, 45]), e = a + d - 60; return W(`Một tiết học bắt đầu lúc ${h} giờ ${a} phút và kết thúc lúc ${h + 1} giờ ${e} phút. Hỏi tiết học đó kéo dài bao nhiêu phút?`, d, 'phút', `Từ ${h} giờ ${a} phút đến ${h + 1} giờ là ${60 - a} phút, thêm ${e} phút nữa: ${60 - a} + ${e} = ${d} (phút).`); },
        () => { const p = ri(4, 9) * 1000, b = ri(3, 8) * 1000; return W(`Mua 2 chiếc bút và 3 quyển vở hết ${num(2 * b + 3 * p)} đồng. Biết mỗi chiếc bút giá ${num(b)} đồng. Hỏi mỗi quyển vở giá bao nhiêu tiền?`, p, 'đồng', `2 chiếc bút: ${num(2 * b)} đồng. 3 quyển vở: ${num(3 * p)} đồng. Mỗi quyển: ${num(3 * p)} : 3 = ${num(p)} (đồng).`); },
        () => { const a = ri(3, 8), x = ri(1205, 9000), b = ri(105, 990); return W(`Tìm một số, biết rằng nhân số đó với ${a} rồi trừ đi ${b} thì được ${num(a * x - b)}.`, x, '', `${num(a * x - b)} + ${b} = ${num(a * x)}; ${num(a * x)} : ${a} = ${num(x)}.`); },
        () => { const a = ri(5, 9), w = ri(4, 9); return W(`Một hình vuông có cạnh ${a} cm. Một hình chữ nhật có chiều rộng ${w} cm và có chiều dài hơn cạnh hình vuông ${12} cm. Hỏi diện tích hình chữ nhật hơn diện tích hình vuông bao nhiêu xăng-ti-mét vuông?`, w * (a + 12) - a * a, 'cm²', `Hình chữ nhật: ${a + 12} × ${w} = ${w * (a + 12)} (cm²). Hình vuông: ${a * a} cm².`); }]],
    4: [
      [() => { const a = 2 * ri(12, 48); return W(`Tổng của hai số chẵn liên tiếp là ${2 * a + 2}. Tìm số lớn hơn.`, a + 2, '', `Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị. Số lớn: (${2 * a + 2} + 2) : 2 = ${a + 2}.`); },
        () => { const h = ri(3, 8) * 100000, big = Math.random() < .5; return W(`Một số có sáu chữ số khi làm tròn đến hàng trăm nghìn thì được ${num(h)}. Số đó ${big ? 'lớn' : 'bé'} nhất là bao nhiêu?`, big ? h + 49999 : h - 50000, '', `Các số từ ${num(h - 50000)} đến ${num(h + 49999)} làm tròn đến hàng trăm nghìn được ${num(h)}.`); },
        () => { const y = ri(18, 20); return W(`Số bé nhất có sáu chữ số khác nhau là số nào?`, 102345, '', 'Viết các chữ số từ bé đến lớn, hàng cao nhất khác 0: 102.345.'); }],
      [() => { const c = ri(6, 11), d = ri(24, 30), k = ri(2, 5); return W(`Hiện nay tổng số tuổi của mẹ và con là ${2 * c + d} tuổi. Mẹ hơn con ${d} tuổi. Hỏi ${k} năm nữa con bao nhiêu tuổi?`, c + k, 'tuổi', `Tuổi con hiện nay: (${2 * c + d} − ${d}) : 2 = ${c}. Sau ${k} năm: ${c} + ${k} = ${c + k}.`); },
        () => { const a = ri(405, 990); return W(`Tổng của hai số là ${num(2 * a + 1 + 99)}. Hiệu của hai số là số bé nhất có ba chữ số. Tìm số lớn.`, (2 * a + 200) / 2, '', `Hiệu là 100. Số lớn: (${num(2 * a + 100)} + 100) : 2 = ${num(a + 100)}.`); }].filter((f, i) => i !== 1).concat([() => { const b = ri(405, 990); return W(`Tổng của hai số là ${num(2 * b + 100)}. Hiệu của hai số là số bé nhất có ba chữ số. Tìm số lớn.`, b + 100, '', `Hiệu là 100. Số lớn: (${num(2 * b + 100)} + 100) : 2 = ${num(b + 100)}.`); }]),
      [() => { const m = ri(25, 60), a = m - ri(3, 12), b = m + ri(1, 9), c = m - ri(1, 8); return W(`Trung bình cộng của bốn số là ${m}. Ba số đầu là ${a}, ${b}, ${c}. Tìm số thứ tư.`, 4 * m - a - b - c, '', `Tổng bốn số: ${m} × 4 = ${4 * m}. Số thứ tư: ${4 * m} − ${a} − ${b} − ${c} = ${4 * m - a - b - c}.`); },
        () => { const w = ri(6, 15), k = ri(2, 3); return W(`Một mảnh vườn hình chữ nhật có chu vi ${2 * w * (k + 1)} m, chiều dài gấp ${k} lần chiều rộng. Tính diện tích mảnh vườn.`, w * w * k, 'm²', `Nửa chu vi: ${w * (k + 1)} m, gồm ${k + 1} phần bằng nhau. Chiều rộng ${w} m, chiều dài ${w * k} m. Diện tích: ${w * w * k} m².`); }],
      [() => { const p = ri(5, 20); return W(`Một cửa hàng có ${p * 6} kg đường. Ngày thứ nhất bán 1/3 số đường, ngày thứ hai bán 1/2 số đường còn lại. Hỏi sau hai ngày cửa hàng còn lại bao nhiêu ki-lô-gam đường?`, p * 2, 'kg', `Ngày thứ nhất bán ${p * 2} kg, còn ${p * 4} kg. Ngày thứ hai bán ${p * 2} kg. Còn lại ${p * 2} kg.`); },
        () => { const m = ri(25, 60), a = m - ri(3, 12), b = m + ri(1, 9); return W(`Trung bình cộng của ba số là ${m}. Hai số đầu là ${a} và ${b}. Tìm số thứ ba.`, 3 * m - a - b, '', `Tổng ba số: ${3 * m}. Số thứ ba: ${3 * m} − ${a} − ${b} = ${3 * m - a - b}.`); }]],
    5: [
      [() => { const a = ri(3, 40), k = ri(2, 4); return W(`Có bao nhiêu số tự nhiên x thỏa mãn ${num(a + ri(1, 9) / 10)} < x < ${num(a + k + ri(1, 9) / 10)}?`, k, 'số', `x là các số tự nhiên từ ${a + 1} đến ${a + k}: có ${k} số.`); },
        () => pick([W('Viết số thập phân bé nhất có ba chữ số khác nhau mà phần thập phân có hai chữ số.', 0.12, '', 'Phần nguyên bé nhất là 0, các chữ số tiếp theo là 1 và 2: 0,12.'), W('Viết số thập phân lớn nhất có ba chữ số khác nhau mà phần thập phân có hai chữ số.', 9.87, '', 'Phần nguyên lớn nhất là 9, các chữ số tiếp theo là 8 và 7: 9,87.')]),
        () => { const w = ri(2, 6) * 100, l = w + ri(1, 4) * 100; return W(`Một khu đất hình chữ nhật có chu vi ${num(2 * (l + w))} m, chiều dài hơn chiều rộng ${l - w} m. Hỏi diện tích khu đất đó là bao nhiêu héc-ta?`, l * w / 10000, 'ha', `Nửa chu vi ${num(l + w)} m. Chiều dài ${l} m, chiều rộng ${w} m. Diện tích ${num(l * w)} m² = ${num(l * w / 10000)} ha.`); },
        () => { const p = ri(4, 15) * 6; return W(`Một bể chứa ${p * 2} l nước. Lần đầu lấy ra 1/3 số nước, lần sau lấy ra 1/4 số nước còn lại. Hỏi trong bể còn bao nhiêu lít nước?`, p, 'l', `Lần đầu còn lại: ${p * 2} × 2/3 = ${p * 4 / 3} (l). Lần sau còn lại: ${p * 4 / 3} × 3/4 = ${p} (l).`); }],
      [() => { const r = ri(2, 10), a = 2 * r; return W(`Một tấm bìa hình vuông cạnh ${a} cm. Bạn Mai cắt ra một hình tròn có đường kính bằng cạnh hình vuông. Tính diện tích phần bìa còn lại (lấy π = 3,14).`, a * a - 3.14 * r * r, 'cm²', `Hình vuông: ${a * a} cm². Hình tròn: 3,14 × ${r} × ${r} = ${num(r6(3.14 * r * r))} (cm²). Còn lại: ${num(r6(a * a - 3.14 * r * r))} cm².`); },
        () => { const x = nz(12, 95) / 10; return W(`Khi chuyển dấu phẩy của một số thập phân sang bên phải một hàng thì được số mới hơn số ban đầu ${num(r6(x * 9))} đơn vị. Tìm số ban đầu.`, x, '', `Số mới gấp 10 lần số ban đầu, hơn 9 lần số ban đầu: ${num(r6(x * 9))} : 9 = ${num(x)}.`); },
        () => { const a = nz(12, 88) / 10, b = nz(12, 70); return W(`Tính bằng cách thuận tiện: ${num(a)} × ${num(b / 10)} + ${num(a)} × ${num((100 - b) / 10)}`, a * 10, '', `${num(a)} × (${num(b / 10)} + ${num((100 - b) / 10)}) = ${num(a)} × 10 = ${num(a * 10)}`); },
        () => { const b = ri(6, 14), h = 2 * ri(4, 9), d = ri(2, 6); return W(`Một hình thang có đáy bé ${b} cm, đáy lớn hơn đáy bé ${d} cm, chiều cao bằng đáy lớn. Tính diện tích hình thang đó.`, (2 * b + d) * (b + d) / 2, 'cm²', `Đáy lớn và chiều cao: ${b + d} cm. Diện tích: (${b} + ${b + d}) × ${b + d} : 2 = ${num((2 * b + d) * (b + d) / 2)} (cm²).`); }],
      [() => { const a = ri(2, 4), n = a ** 3; return W(`Nếu cạnh của một hình lập phương gấp lên ${a} lần thì thể tích của nó gấp lên bao nhiêu lần?`, n, 'lần', `${a} × ${a} × ${a} = ${n} (lần)`); },
        () => { const p = ri(2, 9) * 100000; return W(`Một chiếc áo giá ${num(p)} đồng, được giảm giá 20%. Khách có thẻ được giảm thêm 10% trên giá đã giảm. Hỏi khách có thẻ phải trả bao nhiêu tiền?`, p * .72, 'đồng', `Sau khi giảm 20%: ${num(p * .8)} đồng. Giảm thêm 10%: ${num(p * .8)} × 90 : 100 = ${num(r6(p * .72))} (đồng).`); },
        () => { const d = ri(4, 8), w = ri(3, 5), h = ri(2, 5); return W(`Một bể cá dạng hình hộp chữ nhật có đáy dài ${d} dm, rộng ${w} dm. Khi thả một hòn đá chìm hẳn vào bể, mực nước dâng lên ${num(h / 10)} dm và nước không tràn ra ngoài. Tính thể tích hòn đá.`, d * w * h / 10, 'dm³', `Thể tích hòn đá bằng thể tích phần nước dâng lên: ${d} × ${w} × ${num(h / 10)} = ${num(d * w * h / 10)} (dm³).`); },
        () => { const c = ri(7, 11), k = pick([3, 4]); return W(`Hiện nay tuổi mẹ gấp ${k} lần tuổi con, mẹ hơn con ${c * (k - 1)} tuổi. Hỏi 5 năm nữa con bao nhiêu tuổi?`, c + 5, 'tuổi', `Tuổi con hiện nay: ${c * (k - 1)} : ${k - 1} = ${c}. Sau 5 năm: ${c + 5}.`); }],
      [() => { const a = ri(8, 12) * 5, b = ri(5, 7) * 2, t = pick([2, 3]); return W(`Quãng đường AB dài ${(a + b) * t} km. Cùng một lúc, một ô tô đi từ A đến B với vận tốc ${a} km/h và một xe đạp đi từ B đến A với vận tốc ${b} km/h. Hỏi sau bao nhiêu giờ hai xe gặp nhau?`, t, 'giờ', `Mỗi giờ hai xe đi được: ${a} + ${b} = ${a + b} (km). Thời gian gặp nhau: ${(a + b) * t} : ${a + b} = ${t} (giờ).`); },
        () => { const v = ri(10, 15) * 4, h = ri(6, 8); return W(`Một ô tô đi từ A lúc ${h} giờ, đến B lúc ${h + 3} giờ, giữa đường nghỉ 30 phút. Biết ô tô đi với vận tốc ${v} km/h. Tính quãng đường AB.`, v * 2.5, 'km', `Thời gian ô tô chạy: 3 giờ − 30 phút = 2,5 giờ. Quãng đường: ${v} × 2,5 = ${v * 2.5} (km).`); },
        () => { const a = nz(12, 88) / 10; return W(`Tính bằng cách thuận tiện: ${num(a)} × 3,5 + ${num(a)} × 5,5 + ${num(a)}`, a * 10, '', `${num(a)} × (3,5 + 5,5 + 1) = ${num(a)} × 10 = ${num(a * 10)}`); },
        () => { const d = ri(4, 8), w = ri(3, 5), h = pick([2, 4]); return W(`Một bể nước dạng hình hộp chữ nhật dài ${d} m, rộng ${w} m, cao ${h} m. Hiện nay 75% thể tích bể có nước. Hỏi cần đổ thêm bao nhiêu mét khối nước để đầy bể?`, d * w * h / 4, 'm³', `Thể tích bể: ${d * w * h} m³. Phần chưa có nước: 100% − 75% = 25%, tức là ${d * w * h / 4} m³.`); }]],
  };
  const hard = (g, t) => pick(at(HARD, g, t))();

  /* ---------- lọc câu trắc nghiệm ngoài phạm vi (bài ôn tập cùng tên ở nhiều chủ đề) ---------- */
  const OUT = {
    3: [/\bmm\b|\bg\b|\bml\b|[Cc]hu vi|[Dd]iện tích/, /[Cc]hu vi|[Dd]iện tích/, /[^c]m²/, /[^c]m²/],
    4: [/trung bình cộng|[Tt]rung bình|phân số/, /trung bình cộng|[Tt]rung bình|phân số/, null, null],
    5: [/%|³|[Tt]ỉ số|km\/giờ|[Tt]rung bình cộng của \d+ số/, /%|³|[Tt]ỉ số|km\/giờ/, /km\/giờ|vận tốc/, null],
  };
  const ok = (g, t, q) => { const re = OUT[g] && OUT[g][t]; return !re || !re.test([q.q, q.unit || '', ...(q.ch || [])].join(' ').replace(/<[^>]+>/g, ' ')); };

  window.DETOAN = { calc, ds, exprs, word, hard, ok, WORD, HARD, at };
})();

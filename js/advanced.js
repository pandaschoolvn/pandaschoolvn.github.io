/* PandaSchool – khu NÂNG CAO (luyện thi học sinh giỏi kiểu Violympic / IOE / toán tư duy).
   Tất cả câu hỏi do PandaSchool tự soạn bằng mẫu sinh ngẫu nhiên. Nạp sau english.js. */
'use strict';

const WD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const gcd2 = (a, b) => b ? gcd2(b, a % b) : a, lcm2 = (a, b) => a / gcd2(a, b) * b;
const ptsSVG = n => { const w = 40 + (n - 1) * 50; return `<svg viewBox="0 0 ${w} 50" width="${Math.min(w, 340)}"><line x1="10" y1="25" x2="${w - 10}" y2="25" stroke="#5d4037" stroke-width="2"/>${Array.from({ length: n }, (_, i) => `<circle cx="${20 + i * 50}" cy="25" r="5" fill="#e53935"/><text x="${20 + i * 50}" y="47" font-size="13" text-anchor="middle">${String.fromCharCode(65 + i)}</text>`).join('')}</svg>`; };
const fanSVG = k => { const xs = Array.from({ length: k + 2 }, (_, i) => 20 + i * (260 / (k + 1))); return `<svg viewBox="0 0 300 170" width="280"><g stroke="#3949ab" stroke-width="2.5" fill="none"><line x1="20" y1="150" x2="280" y2="150"/>${xs.map(x => `<line x1="150" y1="15" x2="${x}" y2="150"/>`).join('')}</g></svg>`; };

/* ====================== TOÁN NÂNG CAO ====================== */
const ADV_MATH = [
  { id: 'tinhnhanh', name: 'Tính nhanh, tính khéo', icon: '⚡', g1: 1, g2: 9,
    tips: [['Nhóm các số có tổng tròn chục, tròn trăm.', 'Dùng a × b + a × c = a × (b + c).', '25 × 4 = 100; 125 × 8 = 1000.'], 'Tính lần lượt từ trái sang phải, vừa lâu vừa dễ sai.'],
    gen: g => {
      if (g <= 2) { const a = ri(1, 9), b = ri(1, 9); return NUM(`Tính nhanh: ${a} + ${b} + ${10 - b} + ${10 - a} = ?`, 20, `Nhóm (${a} + ${10 - a}) + (${b} + ${10 - b}) = 10 + 10 = 20.`); }
      if (g <= 5) { const t = ri(0, 2);
        if (t === 0) { const a = ri(12, 99), b = ri(11, 89), base = pick([100, 10]); const b2 = base === 10 ? ri(1, 9) : b, c = base - b2; return NUM(`Tính nhanh: ${a} × ${b2} + ${a} × ${c} = ?`, a * base, `${a} × ${b2} + ${a} × ${c} = ${a} × (${b2} + ${c}) = ${a} × ${base} = ${fmt(a * base)}.`); }
        if (t === 1) { const x = ri(3, 99), [p, q] = pick([[25, 4], [125, 8], [50, 2], [20, 5]]); return NUM(`Tính nhanh: ${p} × ${x} × ${q} = ?`, p * q * x, `Đổi chỗ: (${p} × ${q}) × ${x} = ${p * q} × ${x} = ${fmt(p * q * x)}.`); }
        const a = ri(101, 499), b = ri(101, 499); return NUM(`Tính nhanh: ${a} + ${b} + ${1000 - a} + ${1000 - b} = ?`, 2000, `(${a} + ${1000 - a}) + (${b} + ${1000 - b}) = 1000 + 1000 = 2000.`, '', { w: [1900, 2100, 1000] }); }
      const t = ri(0, 2);
      if (t === 0) { const n = ri(10, 60); return NUM(`Tính: 1 − 2 + 3 − 4 + … + ${2 * n - 1} − ${2 * n} = ?`, -n, `Ghép từng cặp (1 − 2), (3 − 4), …: có ${n} cặp, mỗi cặp bằng −1 nên tổng là ${-n}.`, '', { min: -999, w: [n, -n - 1, -2 * n] }); }
      if (t === 1) { const a = ri(21, 99), b = ri(101, 199); return NUM(`Tính nhanh: ${a} × ${b} − ${a} × ${b - 100} = ?`, a * 100, `${a} × (${b} − ${b - 100}) = ${a} × 100 = ${fmt(a * 100)}.`); }
      const a = ri(11, 99); return NUM(`Tính nhanh: ${a}² − ${a - 1}² = ?`, 2 * a - 1, `Hiệu hai bình phương: (${a} − ${a - 1})(${a} + ${a - 1}) = ${2 * a - 1}.`);
    } },
  { id: 'quyluat', name: 'Dãy số theo quy luật', icon: '🔢', g1: 1, g2: 9,
    tips: [['Tìm hiệu (hoặc thương) giữa hai số liền nhau.', 'Có khi hiệu tăng dần: +1, +2, +3…', 'Số hạng thứ n của dãy cách đều: đầu + (n − 1) × khoảng cách.'], 'Chỉ nhìn hai số đầu mà không thử với cả dãy.'],
    gen: g => {
      const t = g <= 2 ? ri(0, 1) : g <= 3 ? ri(0, 3) : ri(0, 5);
      if (t <= 1) { const s = ri(1, g <= 2 ? 20 : 99), d = ri(2, g <= 2 ? 5 : 15) * (t === 1 && g > 2 ? -1 : 1), a = [0, 1, 2, 3, 4].map(i => s - (d < 0 ? 5 * d : 0) + i * d); return NUM(`Số tiếp theo của dãy: ${a.join(', ')}, … là?`, a[4] + d, `Mỗi số ${d > 0 ? 'hơn' : 'kém'} số trước ${Math.abs(d)} đơn vị: ${a[4]} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${a[4] + d}.`); }
      if (t === 2) { const s = ri(1, 5), r = pick([2, 3]), a = [0, 1, 2, 3].map(i => s * r ** i); return NUM(`Số tiếp theo: ${a.join(', ')}, … là?`, a[3] * r, `Mỗi số gấp ${r} lần số trước: ${a[3]} × ${r} = ${a[3] * r}.`); }
      if (t === 3) { const s = ri(1, 10), a = [s]; for (let i = 1; i < 5; i++) a.push(a[i - 1] + i); return NUM(`Số tiếp theo: ${a.join(', ')}, … là?`, a[4] + 5, `Khoảng cách tăng dần: +1, +2, +3, +4, tiếp theo +5: ${a[4]} + 5 = ${a[4] + 5}.`); }
      if (t === 4) { const s = ri(1, 9), d = ri(2, 9), n = ri(20, 100); return NUM(`Cho dãy ${s}, ${s + d}, ${s + 2 * d}, ${s + 3 * d}, … Số hạng thứ ${n} là?`, s + (n - 1) * d, `Số hạng thứ n = ${s} + (n − 1) × ${d}. Với n = ${n}: ${s} + ${n - 1} × ${d} = ${s + (n - 1) * d}.`); }
      const a = [1, 1]; for (let i = 2; i < 7; i++) a.push(a[i - 1] + a[i - 2]); const k = ri(0, 1), b = a.map(x => x * (k + 1)); return NUM(`Số tiếp theo: ${b.slice(0, 6).join(', ')}, … là?`, b[6], `Mỗi số bằng tổng hai số đứng trước: ${b[4]} + ${b[5]} = ${b[6]}.`);
    } },
  { id: 'tongday', name: 'Tổng dãy số cách đều', icon: '➕', g1: 3, g2: 7,
    tips: [['Số số hạng = (số cuối − số đầu) : khoảng cách + 1.', 'Tổng = (số đầu + số cuối) × số số hạng : 2.'], 'Quên cộng 1 khi đếm số số hạng.'],
    gen: g => { const s = ri(1, 20), d = ri(1, g <= 3 ? 3 : 7), n = ri(8, g <= 3 ? 30 : 100), L = s + (n - 1) * d;
      if (Math.random() < .5) return NUM(`Dãy số ${s}, ${s + d}, ${s + 2 * d}, …, ${L} có bao nhiêu số hạng?`, n, `(${L} − ${s}) : ${d} + 1 = ${n} số hạng.`, '', { w: [n - 1, n + 1] });
      return NUM(`Tính tổng: ${s} + ${s + d} + ${s + 2 * d} + … + ${L} = ?`, (s + L) * n / 2, `Có ${n} số hạng. Tổng = (${s} + ${L}) × ${n} : 2 = ${fmt((s + L) * n / 2)}.`); } },
  { id: 'tuoi', name: 'Bài toán tính tuổi', icon: '🎂', g1: 2, g2: 7,
    tips: [['Hiệu số tuổi của hai người không đổi theo thời gian.', 'Mỗi năm, mỗi người thêm 1 tuổi.', 'Dùng sơ đồ đoạn thẳng cho bài tổng – hiệu, hiệu – tỉ.'], 'Cho rằng hiệu số tuổi thay đổi sau vài năm.'],
    gen: g => { const nm = pick(['An', 'Bình', 'Lan', 'Minh', 'Hoa']), t = g <= 3 ? 0 : g <= 4 ? ri(0, 1) : ri(0, 3);
      if (t === 0) { const c = ri(5, 10), m = c + ri(22, 32), x = ri(2, 9); return NUM(`Năm nay ${nm} ${c} tuổi, mẹ ${m} tuổi. Khi ${nm} ${c + x} tuổi thì mẹ bao nhiêu tuổi?`, m + x, `Mẹ luôn hơn ${nm} ${m - c} tuổi. Khi ${nm} ${c + x} tuổi, mẹ ${c + x} + ${m - c} = ${m + x} tuổi.`, '', { u: 'tuổi' }); }
      if (t === 1) { const c = ri(6, 14), D = ri(22, 32); return NUM(`Tổng số tuổi của mẹ và ${nm} là ${2 * c + D} tuổi. Mẹ hơn ${nm} ${D} tuổi. Hỏi ${nm} bao nhiêu tuổi?`, c, `Tuổi ${nm} = (${2 * c + D} − ${D}) : 2 = ${c}.`, '', { u: 'tuổi' }); }
      if (t === 2) { const k = ri(3, 6), c = ri(5, 10); return NUM(`Năm nay bố gấp ${k} lần tuổi ${nm}, bố hơn ${nm} ${(k - 1) * c} tuổi. Hỏi ${nm} bao nhiêu tuổi?`, c, `Hiệu số phần: ${k} − 1 = ${k - 1}. Tuổi ${nm} = ${(k - 1) * c} : ${k - 1} = ${c}.`, '', { u: 'tuổi' }); }
      const C = ri(4, 10), x = ri(2, 8), F = 3 * C + 2 * x; return NUM(`Bố ${F} tuổi, ${nm} ${C} tuổi. Sau mấy năm nữa tuổi bố gấp 3 lần tuổi ${nm}?`, x, `Hiệu tuổi ${F - C} không đổi, lúc đó ứng với 3 − 1 = 2 phần. Tuổi ${nm} lúc đó: ${F - C} : 2 = ${C + x}. Số năm: ${C + x} − ${C} = ${x}.`, '', { u: 'năm' }); } },
  { id: 'trongcay', name: 'Trồng cây, cưa gỗ, leo cầu thang', icon: '🌳', g1: 3, g2: 5,
    tips: [['Trồng hai đầu: số cây = số khoảng + 1. Không trồng đầu nào: số khoảng − 1.', 'Trồng quanh vòng khép kín: số cây = số khoảng.', 'Cưa thành n đoạn cần n − 1 lần cưa.'], 'Lấy độ dài chia khoảng cách rồi trả lời luôn, quên cộng/trừ 1.'],
    gen: g => { const t = ri(0, 3);
      if (t === 0) { const d = pick([2, 3, 4, 5, 10]), k = ri(8, 40), L = d * k, m = pick([0, 1, 2]); const ans = m === 0 ? k + 1 : m === 1 ? k - 1 : k; const q = m === 2 ? `Người ta trồng cây quanh một hồ hình tròn có chu vi ${L} m, cứ ${d} m một cây. Hỏi trồng bao nhiêu cây?` : `Một con đường dài ${L} m. Người ta trồng cây dọc một bên đường, cứ ${d} m một cây, ${m === 0 ? 'trồng cả hai đầu' : 'hai đầu không trồng'}. Hỏi trồng bao nhiêu cây?`; return NUM(q, ans, `Số khoảng: ${L} : ${d} = ${k}. ${m === 0 ? 'Trồng hai đầu: ' + k + ' + 1 = ' + ans : m === 1 ? 'Không trồng hai đầu: ' + k + ' − 1 = ' + ans : 'Vòng khép kín: số cây = số khoảng = ' + ans} cây.`, '', { u: 'cây', w: [k, k + 1, k - 1] }); }
      if (t === 1) { const n = ri(3, 10), m = ri(2, 6); return NUM(`Bác thợ cưa một khúc gỗ thành ${n} đoạn, mỗi lần cưa mất ${m} phút. Hỏi cưa xong mất bao nhiêu phút?`, (n - 1) * m, `Cưa thành ${n} đoạn cần ${n - 1} lần cưa: ${n - 1} × ${m} = ${(n - 1) * m} phút.`, '', { u: 'phút', w: [n * m] }); }
      if (t === 2) { const m = ri(2, 5), a = ri(3, 4), b = ri(6, 10); return NUM(`Đi từ tầng 1 lên tầng ${a} mất ${m * (a - 1)} giây. Với tốc độ đó, đi từ tầng 1 lên tầng ${b} mất bao nhiêu giây?`, m * (b - 1), `Lên tầng ${a} phải đi ${a - 1} tầng nên mỗi tầng mất ${m} giây. Lên tầng ${b} đi ${b - 1} tầng: ${b - 1} × ${m} = ${m * (b - 1)} giây.`, '', { u: 'giây', w: [m * b * (a - 1) / a | 0, m * b] }); }
      const n = ri(5, 15), d = pick([2, 3, 4, 5]); return NUM(`Có ${n} cột điện xếp thẳng hàng, hai cột liền nhau cách nhau ${d} m. Khoảng cách từ cột đầu đến cột cuối là bao nhiêu mét?`, (n - 1) * d, `${n} cột tạo thành ${n - 1} khoảng: ${n - 1} × ${d} = ${(n - 1) * d} m.`, '', { u: 'm', w: [n * d] }); } },
  { id: 'demhinh', name: 'Đếm hình, đếm đoạn thẳng', icon: '🔺', g1: 1, g2: 6,
    tips: [['Đếm có thứ tự: hình đơn trước, rồi hình ghép từ 2, 3… hình đơn.', 'n điểm trên một đường thẳng tạo ra n × (n − 1) : 2 đoạn thẳng.'], 'Đếm sót các hình ghép.'],
    gen: g => { const t = g <= 2 ? ri(0, 1) : ri(0, 3);
      if (t === 0) { const n = ri(3, g <= 2 ? 4 : 6); return NUM(`Trên hình có bao nhiêu đoạn thẳng?`, n * (n - 1) / 2, `Có ${n} điểm. Từ mỗi điểm nối tới các điểm bên phải: ${Array.from({ length: n - 1 }, (_, i) => n - 1 - i).join(' + ')} = ${n * (n - 1) / 2} đoạn.`, ptsSVG(n), { inp: .2 }); }
      if (t === 1) { const k = ri(1, g <= 2 ? 2 : 4), s = k + 1; return NUM(`Trên hình có bao nhiêu hình tam giác?`, s * (s + 1) / 2, `Đáy được chia thành ${s} đoạn nhỏ, có ${s * (s + 1) / 2} đoạn thẳng trên đáy. Mỗi đoạn ghép với đỉnh tạo một tam giác: ${s * (s + 1) / 2} tam giác.`, fanSVG(k), { inp: .2 }); }
      if (t === 2) { const n = ri(4, 12); return NUM(`Có ${n} bạn, mỗi bạn bắt tay mỗi bạn khác đúng một lần. Hỏi có tất cả bao nhiêu cái bắt tay?`, n * (n - 1) / 2, `Mỗi bạn bắt tay ${n - 1} bạn: ${n} × ${n - 1} = ${n * (n - 1)}, mỗi cái bắt tay được tính 2 lần nên chia 2: ${n * (n - 1) / 2}.`, '', { w: [n * (n - 1)] }); }
      const n = ri(3, 8); return NUM(`Từ một điểm O vẽ ${n} tia phân biệt (không có hai tia nào trùng nhau hay đối nhau). Có bao nhiêu góc (nhỏ hơn góc bẹt) được tạo thành?`, n * (n - 1) / 2, `Mỗi cặp tia tạo một góc: ${n} × ${n - 1} : 2 = ${n * (n - 1) / 2}.`); } },
  { id: 'chuso', name: 'Số và chữ số', icon: '🔟', g1: 2, g2: 6,
    tips: [['Lập số từ các chữ số: chữ số 0 không đứng đầu.', 'Muốn số lớn nhất: đặt chữ số lớn ở hàng cao.', 'Đánh số trang: trang 1–9 dùng 1 chữ số, 10–99 dùng 2 chữ số, 100–999 dùng 3 chữ số.'], 'Để chữ số 0 đứng đầu.'],
    gen: g => { const t = g <= 3 ? ri(0, 2) : ri(0, 3);
      if (t === 0) { const S = ri(2, g <= 3 ? 18 : 27); let r = S, d = []; for (let i = 0; i < 3; i++) { const x = Math.min(9, r - (i === 0 ? 0 : 0)); d.push(x); r -= x; } if (r > 0) return null; const big = +d.join(''); if (big < 100) return null; return NUM(`Số lớn nhất có ba chữ số mà tổng các chữ số bằng ${S} là?`, big, `Đặt chữ số lớn nhất có thể ở hàng trăm, rồi hàng chục, hàng đơn vị: ${big}.`); }
      if (t === 1) { const z = Math.random() < .5, ds = z ? [0, ...sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2)] : sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3); return NUM(`Từ ba chữ số ${ds.join(', ')} lập được bao nhiêu số có ba chữ số khác nhau?`, z ? 4 : 6, z ? 'Hàng trăm có 2 cách chọn (khác 0), hàng chục 2 cách, hàng đơn vị 1 cách: 2 × 2 × 1 = 4 số.' : 'Hàng trăm 3 cách, hàng chục 2 cách, hàng đơn vị 1 cách: 3 × 2 × 1 = 6 số.', '', { w: [3, 9, 27, 5] }); }
      if (t === 2) { const a = ri(1, 9), b = ri(0, 9); const small = Math.random() < .5; return NUM(`Số ${small ? 'bé' : 'lớn'} nhất có hai chữ số khác nhau là?`, small ? 10 : 98, small ? 'Hàng chục nhỏ nhất là 1, hàng đơn vị nhỏ nhất là 0: 10.' : 'Hàng chục lớn nhất là 9, hàng đơn vị lớn nhất khác 9 là 8: 98.', '', { w: small ? [11, 12, 1] : [99, 97, 89] }); }
      const N = ri(25, 350); const dig = N <= 9 ? N : N <= 99 ? 9 + (N - 9) * 2 : 189 + (N - 99) * 3; return NUM(`Để đánh số trang một cuốn sách dày ${N} trang (bắt đầu từ trang 1) cần dùng bao nhiêu chữ số?`, dig, N <= 99 ? `Trang 1–9: 9 chữ số; trang 10–${N}: ${N - 9} × 2 = ${(N - 9) * 2}. Tổng: ${dig}.` : `Trang 1–9: 9; trang 10–99: 90 × 2 = 180; trang 100–${N}: ${N - 99} × 3 = ${(N - 99) * 3}. Tổng: ${dig}.`); } },
  { id: 'logic', name: 'Suy luận: phép tính bằng hình', icon: '🧩', g1: 1, g2: 5,
    tips: [['Tìm giá trị của hình xuất hiện một mình hoặc lặp lại trước.', 'Thay giá trị vừa tìm vào phép tính tiếp theo.'], 'Đoán bừa mà không thay lại để kiểm tra.'],
    gen: g => { const [A, B, C] = sample(['🍎', '🍌', '🍇', '🍓', '🍊', '🍉'], 3), a = ri(2, g <= 2 ? 9 : 20), b = ri(1, g <= 2 ? 9 : 20), c = ri(1, g <= 2 ? 9 : 20);
      if (g <= 2) return NUM(`${A} + ${A} = ${2 * a}<br>${A} + ${B} = ${a + b}<br>${B} = ?`, b, `${A} + ${A} = ${2 * a} nên ${A} = ${a}. ${B} = ${a + b} − ${a} = ${b}.`);
      if (Math.random() < .5) return NUM(`${A} + ${A} + ${A} = ${3 * a}<br>${A} + ${B} = ${a + b}<br>${B} + ${C} = ${b + c}<br>${C} = ?`, c, `${A} = ${3 * a} : 3 = ${a}; ${B} = ${a + b} − ${a} = ${b}; ${C} = ${b + c} − ${b} = ${c}.`);
      return NUM(`${A} × ${A} = ${a * a}<br>${A} + ${B} + ${B} = ${a + 2 * b}<br>${A} + ${B} + ${C} = ?  (biết ${C} = ${c})`, a + b + c, `${A} = ${a} vì ${a} × ${a} = ${a * a}; ${B} = (${a + 2 * b} − ${a}) : 2 = ${b}; tổng = ${a} + ${b} + ${c} = ${a + b + c}.`); } },
  { id: 'gacho', name: 'Giả thiết tạm (gà – chó)', icon: '🐔', g1: 4, g2: 7,
    tips: [['Giả sử tất cả là gà (2 chân), tính số chân bị thiếu.', 'Mỗi con chó hơn con gà 2 chân → số chó = số chân thiếu : 2.'], 'Chia tổng số chân cho 4 hoặc cho 2 luôn.'],
    gen: () => { const d = ri(2, 20), c = ri(2, 25), H = d + c, L = 2 * c + 4 * d, askD = Math.random() < .5; return NUM(`Vừa gà vừa chó có ${H} con, đếm được ${L} chân. Hỏi có bao nhiêu con ${askD ? 'chó' : 'gà'}?`, askD ? d : c, `Giả sử cả ${H} con đều là gà: có ${2 * H} chân, thiếu ${L} − ${2 * H} = ${L - 2 * H} chân. Mỗi con chó thêm 2 chân nên có ${(L - 2 * H)} : 2 = ${d} con chó, ${c} con gà.`, '', { u: 'con', w: [askD ? c : d] }); } },
  { id: 'chuyendong', name: 'Chuyển động nâng cao', icon: '🚗', g1: 5, g2: 8,
    tips: [['Hai xe ngược chiều gặp nhau: thời gian = quãng đường : tổng vận tốc.', 'Xe đuổi kịp: thời gian = khoảng cách : hiệu vận tốc.', 'Xuôi dòng: v thuyền + v nước; ngược dòng: v thuyền − v nước.'], 'Cộng vận tốc khi hai xe đi cùng chiều.'],
    gen: () => { const t = ri(0, 2);
      if (t === 0) { const v1 = ri(3, 12) * 5, v2 = ri(3, 12) * 5, h = pick([1, 1.5, 2, 2.5, 3]), S = (v1 + v2) * h; return NUM(`Hai xe khởi hành cùng lúc từ A và B cách nhau ${fmt(S)} km, đi ngược chiều nhau. Xe từ A đi ${v1} km/giờ, xe từ B đi ${v2} km/giờ. Sau bao nhiêu giờ hai xe gặp nhau?`, h, `Mỗi giờ hai xe gần nhau thêm ${v1} + ${v2} = ${v1 + v2} km. Thời gian: ${fmt(S)} : ${v1 + v2} = ${fmt(h)} giờ.`, '', { u: 'giờ' }); }
      if (t === 1) { const v2 = ri(8, 15) * 2, v1 = v2 + ri(2, 10) * 2, h = ri(1, 4), d = (v1 - v2) * h; return NUM(`Một người đi xe đạp với vận tốc ${v2} km/giờ. Cùng lúc đó, một xe máy ở phía sau cách người đi xe đạp ${d} km đuổi theo với vận tốc ${v1} km/giờ. Sau bao lâu xe máy đuổi kịp?`, h, `Mỗi giờ xe máy gần thêm ${v1} − ${v2} = ${v1 - v2} km. Thời gian: ${d} : ${v1 - v2} = ${h} giờ.`, '', { u: 'giờ' }); }
      const vb = ri(10, 30), vn = ri(2, 5), up = Math.random() < .5; return NUM(`Vận tốc của thuyền khi nước lặng là ${vb} km/giờ, vận tốc dòng nước là ${vn} km/giờ. Vận tốc của thuyền khi ${up ? 'ngược' : 'xuôi'} dòng là?`, up ? vb - vn : vb + vn, `${up ? 'Ngược dòng: ' + vb + ' − ' + vn : 'Xuôi dòng: ' + vb + ' + ' + vn} = ${up ? vb - vn : vb + vn} km/giờ.`, '', { u: 'km/giờ', w: [up ? vb + vn : vb - vn] }); } },
  { id: 'congviec', name: 'Làm chung công việc', icon: '🛠️', g1: 5, g2: 8,
    tips: [['Một người làm xong trong a ngày → mỗi ngày làm được 1/a công việc.', 'Hai người làm chung mỗi ngày được 1/a + 1/b công việc.'], 'Cộng số ngày của hai người.'],
    gen: () => { const [a, b, c] = pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 3, 2], [12, 6, 4], [5, 20, 4], [9, 18, 6], [15, 10, 6]]); return NUM(`Bác An làm một mình xong công việc trong ${a} ngày, bác Bình làm một mình xong trong ${b} ngày. Nếu hai bác cùng làm thì xong trong bao nhiêu ngày?`, c, `Mỗi ngày bác An làm 1/${a}, bác Bình làm 1/${b} công việc. Cùng làm mỗi ngày được 1/${a} + 1/${b} = 1/${c} công việc, nên xong trong ${c} ngày.`, '', { u: 'ngày', w: [a + b, (a + b) / 2] }); } },
  { id: 'chiahet', name: 'Chia hết, số dư, chữ số tận cùng', icon: '➗', g1: 4, g2: 9,
    tips: [['Số chia hết cho nhiều số → chia hết cho BCNN của chúng.', 'Chia cho a, b, c đều dư r → số đó bằng bội chung + r.', 'Chữ số tận cùng của lũy thừa lặp lại theo chu kì (thường chu kì 4).'], 'Nhân tất cả các số chia lại thay vì tìm BCNN.'],
    gen: g => { const t = g <= 5 ? 0 : ri(0, 2);
      if (t === 0) { const set = pick([[2, 5], [3, 5], [2, 3], [2, 3, 5], [3, 4], [4, 9], [2, 9], [5, 9]]), L = set.reduce(lcm2), lo = pick([100, 200, 500, 1000]); const ans = Math.ceil(lo / L) * L; return NUM(`Số nhỏ nhất ${lo === 100 ? 'có ba chữ số' : 'lớn hơn hoặc bằng ' + lo} chia hết cho cả ${set.join(', ')} là?`, ans, `Số đó chia hết cho BCNN(${set.join(', ')}) = ${L}. Bội nhỏ nhất của ${L} không bé hơn ${lo} là ${ans}.`); }
      if (t === 1) { const set = pick([[3, 4, 5], [2, 3, 5], [4, 6], [3, 5, 7], [2, 3, 4], [5, 6]]), L = set.reduce(lcm2), r = ri(1, Math.min(...set) - 1); return NUM(`Số tự nhiên nhỏ nhất (lớn hơn ${r}) chia cho ${set.join(', ')} đều dư ${r} là?`, L + r, `Số đó trừ ${r} chia hết cho ${set.join(', ')}, tức là bội của BCNN = ${L}. Số nhỏ nhất: ${L} + ${r} = ${L + r}.`); }
      const a = ri(2, 9), n = ri(10, 99); const last = String(BigInt(a) ** BigInt(n) % 10n); return NUM(`Chữ số tận cùng của ${a}<sup>${n}</sup> là?`, +last, `Chữ số tận cùng của các lũy thừa của ${a} lặp lại theo chu kì: ${[1, 2, 3, 4].map(k => (a ** k) % 10).join(', ')}. ${n} chia 4 dư ${n % 4}, nên chữ số tận cùng là ${last}.`, '', { inp: .3 }); } },
  { id: 'phanso', name: 'Phân số nâng cao', icon: '🍕', g1: 4, g2: 7,
    tips: [['1/(n × (n + 1)) = 1/n − 1/(n + 1): các số ở giữa triệt tiêu nhau.', '1/2 + 1/4 + … + 1/2ⁿ = 1 − 1/2ⁿ.'], 'Quy đồng tất cả các phân số, rất dài.'],
    gen: g => { const t = ri(0, 2), n = ri(4, 20);
      if (t === 0) return Q(`Tính: 1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(${n}×${n + 1})`, `${n}/${n + 1}`, [`1/${n + 1}`, `${n + 1}/${n}`, `${n - 1}/${n}`, `1/${n}`], `Mỗi số hạng 1/(k(k+1)) = 1/k − 1/(k+1). Cộng lại còn 1 − 1/${n + 1} = ${n}/${n + 1}.`);
      if (t === 1) { const k = ri(5, 8), p = 2 ** k; return Q(`Tính: 1/2 + 1/4 + 1/8 + … + 1/${p}`, `${p - 1}/${p}`, [`1/${p}`, `${p + 1}/${p}`, `${p - 1}/${p / 2}`, '1'], `Tổng thiếu 1/${p} nữa thì bằng 1, nên tổng = 1 − 1/${p} = ${p - 1}/${p}.`); }
      const a = ri(2, 9), b = a + ri(1, 5); return Q(`Phân số nào lớn hơn: ${a}/${a + 1} hay ${b}/${b + 1}?`, `${b}/${b + 1}`, [`${a}/${a + 1}`, 'Hai phân số bằng nhau'], `So sánh phần bù với 1: 1/${a + 1} > 1/${b + 1} nên ${a}/${a + 1} < ${b}/${b + 1}.`); } },
  { id: 'hinhnc', name: 'Hình học nâng cao', icon: '📐', g1: 3, g2: 8,
    tips: [['Chu vi hình vuông = cạnh × 4 → cạnh = chu vi : 4.', 'Hình chữ nhật: nửa chu vi = dài + rộng.', 'Khối lập phương sơn mặt ngoài cắt thành n×n×n khối nhỏ: 3 mặt sơn có 8 khối, 2 mặt sơn có 12 × (n − 2) khối.'], 'Nhầm chu vi với nửa chu vi.'],
    gen: g => { const t = g <= 4 ? ri(0, 1) : ri(0, 3);
      if (t === 0) { const s = ri(3, 25); return NUM(`Một hình vuông có chu vi ${4 * s} cm. Diện tích hình vuông đó là?`, s * s, `Cạnh: ${4 * s} : 4 = ${s} cm. Diện tích: ${s} × ${s} = ${s * s} cm².`, '', { u: 'cm²', w: [4 * s, s * 4 * s] }); }
      if (t === 1) { const w = ri(3, 20), l = w + ri(2, 15); return NUM(`Một hình chữ nhật có chu vi ${2 * (l + w)} m, chiều dài hơn chiều rộng ${l - w} m. Diện tích hình chữ nhật là?`, l * w, `Nửa chu vi: ${l + w} m. Chiều dài: (${l + w} + ${l - w}) : 2 = ${l} m; chiều rộng: ${w} m. Diện tích: ${l} × ${w} = ${l * w} m².`, '', { u: 'm²' }); }
      if (t === 2) { const n = ri(3, 8), k = pick([3, 2, 1, 0]); const ans = [Math.pow(n - 2, 3), 6 * (n - 2) ** 2, 12 * (n - 2), 8][k]; return NUM(`Một khối lập phương được sơn kín các mặt ngoài, rồi cắt thành ${n * n * n} khối lập phương nhỏ bằng nhau (${n} × ${n} × ${n}). Có bao nhiêu khối nhỏ được sơn đúng ${k} mặt?`, ans, ['Khối không sơn nằm bên trong: (n − 2)³', 'Khối sơn 1 mặt ở giữa mỗi mặt: 6 × (n − 2)²', 'Khối sơn 2 mặt nằm trên các cạnh: 12 × (n − 2)', 'Khối sơn 3 mặt ở 8 đỉnh: 8'][k] + ` = ${ans}.`); }
      const s = ri(4, 20), k = ri(1, 5), A = 2 * s * k + k * k; return NUM(`Nếu tăng cạnh một hình vuông thêm ${k} cm thì diện tích tăng thêm ${A} cm². Cạnh hình vuông ban đầu là?`, s, `Phần tăng gồm 2 hình chữ nhật ${k} × cạnh và 1 hình vuông ${k} × ${k}. Ta có 2 × ${k} × cạnh = ${A} − ${k * k} = ${A - k * k}, nên cạnh = ${s} cm.`, '', { u: 'cm' }); } },
  { id: 'dirichlet', name: 'Nguyên lí Dirichlet (chuồng bồ câu)', icon: '🧦', g1: 5, g2: 9,
    tips: [['Xét trường hợp xấu nhất (lấy phải toàn thứ không mong muốn), rồi thêm 1.', 'Nhốt n con thỏ vào k chuồng thì có chuồng chứa ít nhất ⌈n : k⌉ con.'], 'Chỉ tính trường hợp may mắn nhất.'],
    gen: () => { const t = ri(0, 2);
      if (t === 0) { const k = ri(2, 5), cols = ['đỏ', 'xanh', 'vàng', 'trắng', 'đen'].slice(0, k); return NUM(`Trong hộp có rất nhiều tất các màu: ${cols.join(', ')}. Không nhìn, phải lấy ít nhất bao nhiêu chiếc để chắc chắn có 2 chiếc cùng màu?`, k + 1, `Trường hợp xấu nhất: ${k} chiếc đầu mỗi chiếc một màu. Chiếc thứ ${k + 1} chắc chắn trùng màu.`, '', { w: [k, 2 * k] }); }
      if (t === 1) { const r = ri(3, 10), b = ri(3, 10), need = ri(2, 3); return NUM(`Hộp có ${r} bi đỏ và ${b} bi xanh. Không nhìn, phải lấy ít nhất bao nhiêu viên để chắc chắn có ${need} viên bi đỏ?`, b + need, `Xấu nhất: lấy hết ${b} bi xanh trước, sau đó lấy thêm ${need} bi đỏ: ${b} + ${need} = ${b + need}.`, '', { w: [need, r + need, b + 1] }); }
      const n = ri(25, 45); return NUM(`Lớp có ${n} học sinh. Chắc chắn có ít nhất bao nhiêu bạn sinh cùng một tháng?`, Math.ceil(n / 12), `Chia ${n} bạn vào 12 tháng: ${n} = 12 × ${Math.floor(n / 12)} + ${n % 12}, nên có tháng có ít nhất ${Math.ceil(n / 12)} bạn.`, '', { w: [Math.floor(n / 12), 12] }); } },
  { id: 'lich', name: 'Lịch, đồng hồ, thời gian', icon: '📅', g1: 2, g2: 8,
    tips: [['Cùng một thứ lặp lại sau 7 ngày.', 'Kim giờ mỗi giờ quay 30°, kim phút mỗi phút quay 6°.'], 'Đếm cả ngày bắt đầu khi tính số ngày.'],
    gen: g => { const t = g <= 3 ? ri(0, 1) : g <= 6 ? ri(0, 2) : ri(0, 3);
      if (t === 0) { const d = ri(1, 10), w = ri(0, 6), e = d + ri(8, 20); return Q(`Ngày ${d} tháng này là ${WD[w]}. Hỏi ngày ${e} cùng tháng là thứ mấy?`, WD[(w + e - d) % 7], WD.filter(x => x !== WD[(w + e - d) % 7]), `Từ ngày ${d} đến ngày ${e} là ${e - d} ngày = ${Math.floor((e - d) / 7)} tuần và ${(e - d) % 7} ngày. Đếm tiếp ${(e - d) % 7} ngày từ ${WD[w]}: ${WD[(w + e - d) % 7]}.`); }
      if (t === 1) { const h = ri(6, 10), m = pick([15, 30, 45, 20, 40]), dh = ri(1, 3), dm = pick([15, 30, 45, 25, 50]); let tot = (h * 60 + m + dh * 60 + dm); const H = Math.floor(tot / 60), M = tot % 60; const f = (a, b) => `${a} giờ ${b} phút`; return Q(`Bây giờ là ${f(h, m)}. Sau ${dh} giờ ${dm} phút nữa là mấy giờ?`, f(H, M), [f(H + 1, M), f(H, (M + 10) % 60), f(H - 1, M)], `${f(h, m)} + ${dh} giờ ${dm} phút = ${h + dh} giờ ${m + dm} phút${m + dm >= 60 ? ' = ' + f(H, M) : ''}.`); }
      if (t === 2) { const h = ri(1, 11), a = Math.min(30 * h, 360 - 30 * h); return NUM(`Lúc ${h} giờ đúng, góc nhỏ tạo bởi kim giờ và kim phút là bao nhiêu độ?`, a, `Mỗi khoảng giữa hai số trên mặt đồng hồ là 30°. Lúc ${h} giờ, hai kim cách nhau ${Math.min(h, 12 - h)} khoảng: ${a}°.`, '', { u: '°' }); }
      const h = ri(1, 11), m = pick([10, 20, 30, 40, 50, 15, 45]); let a = Math.abs(30 * h - 5.5 * m); if (a > 180) a = 360 - a; return NUM(`Lúc ${h} giờ ${m} phút, góc nhỏ giữa kim giờ và kim phút là bao nhiêu độ?`, a, `Kim giờ ở ${30 * h} + 0,5 × ${m} = ${fmt(30 * h + .5 * m)}°, kim phút ở 6 × ${m} = ${6 * m}°. Góc: ${fmt(a)}°.`, '', { u: '°' }); } },
  { id: 'daiso', name: 'Đại số nâng cao', icon: '✖️', g1: 8, g2: 9,
    tips: [['x² − 2ax + c = (x − a)² + c − a² ≥ c − a².', 'Nếu x + 1/x = a thì x² + 1/x² = a² − 2.', 'Định lí Vi-ét: x₁ + x₂ = −b/a, x₁x₂ = c/a; x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂.'], 'Quên trừ 2x₁x₂ khi tính tổng bình phương.'],
    gen: g => { const t = g <= 8 ? ri(0, 2) : ri(0, 3);
      if (t === 0) { const a = ri(1, 9), c = ri(-20, 40); return NUM(`Giá trị nhỏ nhất của biểu thức x² − ${2 * a}x ${c < 0 ? '− ' + -c : '+ ' + c} là?`, c - a * a, `x² − ${2 * a}x ${c < 0 ? '− ' + -c : '+ ' + c} = (x − ${a})² ${c - a * a < 0 ? '− ' + (a * a - c) : '+ ' + (c - a * a)} ≥ ${c - a * a}, đạt khi x = ${a}.`, '', { min: -999 }); }
      if (t === 1) { const a = ri(3, 9); return NUM(`Cho x + 1/x = ${a}. Tính x² + 1/x².`, a * a - 2, `(x + 1/x)² = x² + 2 + 1/x² nên x² + 1/x² = ${a}² − 2 = ${a * a - 2}.`, '', { w: [a * a, a * a + 2] }); }
      if (t === 2) { const x = ri(1, 9), y = ri(1, 9); return NUM(`Cho a + b = ${x + y} và ab = ${x * y}. Tính a² + b².`, x * x + y * y, `a² + b² = (a + b)² − 2ab = ${(x + y) ** 2} − ${2 * x * y} = ${x * x + y * y}.`, '', { w: [(x + y) ** 2] }); }
      const x1 = ri(-6, 9), x2 = ri(-6, 9), S = x1 + x2, P = x1 * x2; return NUM(`Gọi x₁, x₂ là hai nghiệm của phương trình x² ${S <= 0 ? '+ ' + -S : '− ' + S}x ${P < 0 ? '− ' + -P : '+ ' + P} = 0. Tính x₁² + x₂².`, x1 * x1 + x2 * x2, `Vi-ét: x₁ + x₂ = ${S}, x₁x₂ = ${P}. x₁² + x₂² = ${S}² − 2 × (${P}) = ${x1 * x1 + x2 * x2}.`, '', { w: [S * S] }); } },
];

/* ====================== TIẾNG ANH NÂNG CAO ====================== */
const EN_REARR = {
  low: ['My favourite colour is blue.', 'I go to school by bike.', 'There are four people in my family.', 'She can play the piano very well.', 'What do you do at break time?', 'My brother likes playing football.', 'We have English on Monday and Friday.', 'Where did you go last summer?', 'The cat is under the table.', 'Would you like some orange juice?', 'He gets up at six o’clock every day.', 'I would like to be a doctor in the future.'],
  high: ['I have lived in this city since 2015.', 'If it rains tomorrow, we will stay at home.', 'This is the most interesting film I have ever seen.', 'She asked me where I lived.', 'The bridge was built more than a hundred years ago.', 'Although he was tired, he finished his homework.', 'I used to go swimming with my father.', 'The boy who is talking to Mai is my cousin.', 'We should turn off the lights when we leave the room.', 'My sister is better at maths than I am.', 'I wish I could speak English fluently.', 'He enjoys reading books in his free time.'],
};
// [câu có 4 phần [..], chỉ số phần sai, sửa đúng]
const EN_ERR = [
  ['My sister [like] [reading] books [in] her [free] time.', 0, 'likes'], ['There [is] two [books] [on] the [table].', 0, 'are'], ['He [don’t] [like] [eating] [vegetables].', 0, 'doesn’t'],
  ['I [am] [go] to the [cinema] [tomorrow].', 1, 'going'], ['We [visited] our [grandparents] [next] [weekend].', 2, 'last'], ['She is [more tall] [than] [her] [brother].', 0, 'taller'],
  ['[How] [many] [money] do you [have]?', 1, 'much'], ['They [have] [lived] here [since] [five years].', 2, 'for'], ['My mother [is] [a] [engineer] [at] a big company.', 1, 'an'],
  ['I [enjoy] [to play] badminton [with] my [friends].', 1, 'playing'], ['[If] it [will rain], we [will stay] [at] home.', 1, 'rains'], ['This is [the] [most] [good] film [I have seen].', 2, 'best'],
  ['Lan [was] [watching] TV [when] the phone [ring].', 3, 'rang'], ['The book [what] I [bought] [yesterday] [is] very interesting.', 0, 'which'], ['He [used to] [playing] football [when] he [was] young.', 1, 'play'],
  ['English [is] [speak] [all over] the [world].', 1, 'spoken'], ['[Although] it was cold, [but] we [went] [swimming].', 1, '(bỏ but)'], ['She [is] [interested] [on] [learning] English.', 2, 'in'],
  ['I [wish] I [can] [fly] like [a bird].', 1, 'could'], ['[Did] you [went] to [the] zoo [last] Sunday?', 1, 'go'], ['My father [goes] to work [by] [foot] [every day].', 1, 'on'],
  ['Mai [has] [long] hair and [blue] eyes, [isn’t] she?', 3, 'doesn’t'], ['You [should] [to drink] [more] water [every day].', 1, 'drink'], ['We [are] [looking] forward to [see] [you].', 3, 'seeing'],
];
// [câu, họ từ (từ gốc đứng đầu), chỉ số đáp án]
// lớp 5: chỉ lỗi trong phạm vi Global Success 3–5
const EN_ERR5 = [
  ['My sister [like] [reading] books [in] her [free] time.', 0, 'likes'], ['There [is] two [books] [on] the [table].', 0, 'are'], ['He [don’t] [like] [eating] [vegetables].', 0, 'doesn’t'],
  ['We [visited] our [grandparents] [next] [weekend].', 2, 'last'], ['[Did] you [went] to [the] zoo [last] Sunday?', 1, 'go'], ['You [should] [to drink] [more] water [every day].', 1, 'drink'],
  ['We [was] [at] the [campsite] [yesterday].', 0, 'were'], ['She [would] [like] [be] a [writer].', 2, 'to be'], ['What [does] your [parents] [do] [at] the weekend?', 0, 'do'],
  ['My birthday [is] [on] [June]. I [like] it very much.', 1, 'in'], ['He [can] [plays] the [guitar] [very] well.', 1, 'play'], ['My mother [is] [a] [engineer] [in] Ha Noi.', 1, 'an'],
  ['[How] [many] [money] do you [have]?', 1, 'much'], ['They [will] [had] a [party] [tomorrow].', 1, 'have'], ['We [are] going [to] [visited] Da Nang [this] summer.', 2, 'visit'],
  ['The [children] [is] [playing] in the [garden].', 1, 'are'], ['I [go] to [school] [with] [bus] every day.', 2, 'by'], ['She [has] [a] [toothache]. She [should] goes to the dentist.', 3, 'should go'],
];
// [câu, họ từ (từ gốc đứng đầu), chỉ số đáp án]
const EN_WF = [
  ['My sister is very ___. She often draws beautiful pictures.', ['create', 'creative', 'creation', 'creatively'], 1], ['Thank you for your ___.', ['help', 'helpful', 'helpless', 'helpfully'], 0],
  ['Please drive ___. The road is wet.', ['care', 'careful', 'careless', 'carefully'], 3], ['Ha Long Bay is one of the most ___ places in Viet Nam.', ['beauty', 'beautiful', 'beautify', 'beautifully'], 1],
  ['Air ___ is a serious problem in big cities.', ['pollute', 'pollution', 'polluted', 'polluting'], 1], ['He is a famous ___. He invented a new machine.', ['invent', 'invention', 'inventor', 'inventive'], 2],
  ['Eating too much fast food is ___.', ['health', 'healthy', 'unhealthy', 'healthily'], 2], ['The film was so ___ that I fell asleep.', ['bore', 'bored', 'boring', 'boredom'], 2],
  ['We were ___ to hear the good news.', ['excite', 'excited', 'exciting', 'excitement'], 1], ['She sings very ___.', ['beauty', 'beautiful', 'beautify', 'beautifully'], 3],
  ['Tet is the most important ___ in Viet Nam.', ['celebrate', 'celebration', 'celebrated', 'celebrating'], 1], ['The ___ of the bridge took three years.', ['construct', 'construction', 'constructive', 'constructor'], 1],
  ['There are many ___ of English around the world.', ['vary', 'various', 'variety', 'varieties'], 3], ['My grandfather is a very ___ man. He never gets angry.', ['patience', 'patient', 'impatient', 'patiently'], 1],
  ['Solar energy is a ___ source of energy.', ['renew', 'renewable', 'renewal', 'renewing'], 1], ['You should be ___ of your country’s traditions.', ['pride', 'proud', 'proudly', 'prouder'], 1],
  ['It is ___ to swim in this river. It is very deep.', ['danger', 'dangerous', 'endanger', 'dangerously'], 1], ['Tom is a ___ speaker of English.', ['nation', 'national', 'native', 'nationality'], 2],
  ['What is your ___? – I’m Vietnamese.', ['nation', 'national', 'nationality', 'native'], 2], ['The ___ were very friendly to the tourists.', ['local', 'locals', 'locally', 'location'], 1],
  ['Earthquakes can cause great ___ to buildings.', ['damage', 'damaged', 'damaging', 'damages'], 0], ['Thanks to modern ___, we can talk to people far away.', ['technology', 'technological', 'technologically', 'technologist'], 0],
];
// [câu gốc, câu đúng, 3 câu sai]
const EN_TRANS = [
  ['Nam is taller than Minh.', 'Minh is shorter than Nam.', ['Minh is taller than Nam.', 'Minh is shortest than Nam.', 'Nam is shorter than Minh.']],
  ['No one in my class is taller than Hung.', 'Hung is the tallest student in my class.', ['Hung is taller student in my class.', 'Hung is the most tall student in my class.', 'Hung is not tall in my class.']],
  ['I started learning English five years ago.', 'I have learned English for five years.', ['I have learned English since five years.', 'I learned English for five years ago.', 'I am learning English five years ago.']],
  ['It is a pity I can’t swim.', 'I wish I could swim.', ['I wish I can swim.', 'I wish I swim.', 'I wish I could swam.']],
  ['They built this school in 1990.', 'This school was built in 1990.', ['This school is built in 1990.', 'This school built in 1990.', 'This school was build in 1990.']],
  ['“I am tired,” Lan said.', 'Lan said that she was tired.', ['Lan said that I was tired.', 'Lan said that she is tired.', 'Lan said that she were tired.']],
  ['He didn’t study hard, so he failed the exam.', 'If he had studied hard, he wouldn’t have failed the exam.', ['If he studied hard, he wouldn’t fail the exam.', 'If he studies hard, he won’t fail the exam.', 'If he had studied hard, he would have failed the exam.']],
  ['My father usually walked to work when he was young.', 'My father used to walk to work when he was young.', ['My father used to walking to work when he was young.', 'My father use to walk to work when he was young.', 'My father is used to walk to work when he was young.']],
  ['How about going to the park?', 'Let’s go to the park.', ['Let’s going to the park.', 'Let’s to go to the park.', 'We went to the park.']],
  ['It takes me 20 minutes to walk to school.', 'I spend 20 minutes walking to school.', ['I spend 20 minutes to walk to school.', 'I take 20 minutes walking to school.', 'I spent 20 minutes walk to school.']],
  ['Although it rained heavily, they played football.', 'Despite the heavy rain, they played football.', ['Despite it rained heavily, they played football.', 'Because of the heavy rain, they played football.', 'Despite of the heavy rain, they played football.']],
  ['This is the first time I have visited Hue.', 'I have never visited Hue before.', ['I have ever visited Hue before.', 'I visited Hue many times.', 'I never visit Hue before.']],
];
const EN_PREP = [['She is good ___ maths.', 'at'], ['I am interested ___ history.', 'in'], ['My little brother is afraid ___ dogs.', 'of'], ['Hoi An is famous ___ its old town.', 'for'], ['Your bag is different ___ mine.', 'from'], ['We are looking forward ___ the summer holiday.', 'to'], ['Whether we go out depends ___ the weather.', 'on'], ['He is keen ___ playing chess.', 'on'], ['Parents are proud ___ their children.', 'of'], ['Who is responsible ___ cleaning the classroom?', 'for'], ['Her dress is similar ___ yours.', 'to'], ['We arrived ___ Ha Noi at 9 p.m.', 'in'], ['Don’t laugh ___ other people’s mistakes.', 'at'], ['Students should pay attention ___ the teacher.', 'to'], ['I’m tired ___ doing the same thing every day.', 'of']];
const EN_PREP5 = [['She is good ___ maths.', 'at'], ['My birthday is ___ May.', 'in'], ['We have English ___ Monday.', 'on'], ['I get up ___ six o’clock.', 'at'], ['He is ___ Japan.', 'from'], ['They live ___ the countryside.', 'in'], ['I would like to talk ___ my new friend.', 'to'], ['This present is ___ you, Mai.', 'for'], ['The art room is ___ the third floor.', 'on'], ['I often play chess ___ my brother.', 'with'], ['She lives ___ 12 Tran Phu Street.', 'at'], ['It is very cold ___ winter.', 'in'], ['He often listens ___ music in the evening.', 'to'], ['Children’s Day is ___ the first of June.', 'on']];
const EN_RESP = [['Thank you very much!', 'You’re welcome.', ['Yes, please.', 'Not at all, thank you.', 'I’m fine.']], ['Would you mind opening the window?', 'Of course not.', ['Yes, I would open it.', 'No, I mind.', 'I don’t open.']], ['How about going camping this weekend?', 'That’s a great idea!', ['Yes, I went camping.', 'I’m going camping now.', 'No, I don’t.']], ['I’m sorry I’m late.', 'That’s all right.', ['You’re welcome.', 'Yes, you are.', 'I’m fine, thanks.']], ['Congratulations on passing the exam!', 'Thank you.', ['You’re welcome.', 'Never mind.', 'Same to you.']], ['Can I borrow your pen?', 'Sure, here you are.', ['Yes, I can.', 'No, you are.', 'Thank you.']], ['What a beautiful dress!', 'Thanks. I’m glad you like it.', ['Yes, it is a dress.', 'You’re welcome.', 'No, thanks.']], ['Happy New Year!', 'Happy New Year to you, too!', ['Thank you, I am happy.', 'You’re welcome.', 'Yes, it is.']], ['Do you feel like going to the cinema?', 'Yes, I’d love to.', ['Yes, I feel.', 'I like cinema.', 'No, I’m not.']], ['Let’s recycle these bottles.', 'Good idea!', ['Yes, they are bottles.', 'You’re welcome.', 'No, thank you very much.']]];
const STRESS = { a1: ['happy', 'teacher', 'father', 'table', 'window', 'garden', 'mountain', 'city', 'picture', 'water', 'future', 'island', 'pretty', 'colour'], a2: ['begin', 'enjoy', 'invite', 'prefer', 'decide', 'relax', 'arrive', 'explore', 'protect', 'prepare', 'between', 'today', 'hotel', 'Japan'], b1: ['family', 'beautiful', 'festival', 'holiday', 'animal', 'different', 'interesting', 'chocolate', 'cinema', 'telephone'], b2: ['important', 'computer', 'tomorrow', 'fantastic', 'together', 'delicious', 'November', 'banana', 'potato', 'umbrella'] };
const CLOZE = [
  ['Every morning, Nam gets up [early]. He [brushes] his teeth and has breakfast. Then he [goes] to school by bike.', [['early', 'late', 'fast', 'soon'], ['brushes', 'brush', 'brushing', 'brushed'], ['goes', 'go', 'going', 'went']]],
  ['Last summer, my family [went] to Da Nang. We [stayed] in a hotel near the beach. It was a [wonderful] holiday.', [['went', 'go', 'goes', 'going'], ['stayed', 'stay', 'stays', 'staying'], ['wonderful', 'wonder', 'wonderfully', 'wondered']]],
  ['Tet is the [most] important festival in Viet Nam. People clean and [decorate] their houses. Children [receive] lucky money.', [['most', 'more', 'much', 'best'], ['decorate', 'decorating', 'decorates', 'decoration'], ['receive', 'receives', 'receiving', 'to receive']]],
  ['Plastic bags are bad [for] the environment. We should [use] cloth bags instead. If everyone [recycles], our planet will be greener.', [['for', 'with', 'at', 'of'], ['use', 'using', 'used', 'to use'], ['recycles', 'recycle', 'recycled', 'recycling']]],
  ['My best friend is Lan. She is [kind] and funny. She [has] long black hair. We [have known] each other since we were six.', [['kind', 'kindly', 'kindness', 'kinder'], ['has', 'have', 'is', 'having'], ['have known', 'knew', 'know', 'are knowing']]],
  ['In the future, robots [will] do many jobs. They will help us [clean] the house. However, they [can’t] feel like humans.', [['will', 'would', 'are', 'did'], ['clean', 'cleaning', 'cleans', 'cleaned'], ['can’t', 'don’t', 'aren’t', 'won’t be']]],
];
const singleWords = themes => themes.flatMap(t => (THEMES[t] || [])).filter(w => /^[a-z]{4,10}$/.test(w[0]));
const misspell = w => { const out = new Set(), i = ri(1, w.length - 2); out.add(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2)); out.add(w.slice(0, i) + w.slice(i + 1)); out.add(w.slice(0, i) + w[i] + w.slice(i)); const v = w.replace(/[aeiou]/, m => ({ a: 'e', e: 'i', i: 'e', o: 'u', u: 'o' })[m]); out.add(v); out.delete(w); return [...out]; };
const themesForGrade = g => { const ks = Object.keys(THEMES); const per = { 2: ['colour', 'fruit', 'pets', 'body', 'toys', 'food', 'zoo', 'farm'], 3: ['things', 'colour', 'family', 'pets', 'toys', 'zoo', 'body', 'jobs', 'room'], 4: ['jobs', 'weather', 'subjects', 'zoo', 'food', 'clothes', 'days', 'sports', 'appearance'], 5: ['jobs', 'weather', 'transport', 'subjects', 'health', 'seasons', 'trip', 'interest', 'free'] }[g]; return (per || ks).filter(k => THEMES[k]); };

const ADV_EN = [
  { id: 'oddone', name: 'Chọn từ khác loại', icon: '🧺', g1: 2, g2: 7, tips: [['Xếp các từ vào nhóm nghĩa: con vật, màu sắc, nghề nghiệp…', 'Từ khác loại thuộc nhóm khác ba từ còn lại.'], 'Chọn theo cách viết thay vì theo nghĩa.'],
    gen: g => { const [a, b] = sample(themesForGrade(g), 2), A = THEMES[a].map(x => x[0]), B = THEMES[b].map(x => x[0]).filter(x => !A.includes(x)); if (A.length < 3 || !B.length) return null; const three = sample(A, 3), odd = pick(B); return Q('Chọn từ <b>khác loại</b> với các từ còn lại:', odd, three, `${three.join(', ')} cùng một nhóm; “${odd}” thuộc nhóm khác.`); } },
  { id: 'spell', name: 'Chọn từ viết đúng chính tả', icon: '✍️', g1: 2, g2: 6, tips: [['Nghe kĩ từng âm, nhớ các chữ cái đôi (ee, oo, ll, ss…).'], 'Bỏ sót chữ cái câm hoặc chữ cái đôi.'],
    gen: g => { const w = pick(singleWords(themesForGrade(g))); if (!w) return null; const bad = misspell(w[0]); if (bad.length < 3) return null; return Object.assign(Q(`🔊 Nghe và chọn từ viết đúng (${w[1]}):`, w[0], bad, `Viết đúng: ${w[0]}.`), { say: w[0] }); } },
  { id: 'rearr', name: 'Sắp xếp từ thành câu', icon: '🔀', g1: 3, g2: 9, tips: [['Tìm chủ ngữ và động từ trước.', 'Câu hỏi bắt đầu bằng từ để hỏi hoặc trợ động từ.', 'Trạng từ chỉ thời gian thường đứng cuối câu.'], 'Đặt tính từ sau danh từ như tiếng Việt.'],
    gen: g => { const s = pick(g <= 5 ? EN_REARR.low : EN_REARR.high), end = s.slice(-1), ws = s.slice(0, -1).split(' '); const wrongs = new Set(); let guard = 0; while (wrongs.size < 3 && guard++ < 50) { const x = shuf(ws.slice()); const t = x.join(' ') + end; if (t !== s) wrongs.add(cap(t)); } const lc = w => /^(I|I’m|I’d|Mai|Lan|Nam|Hung|Ha|Hue|Noi|English|Monday|Friday|Da|Nang)$/.test(w) ? w : w.toLowerCase(); return Q(`Sắp xếp thành câu đúng: <b>${shuf(ws.map(lc)).join(' / ')}</b>`, s, [...wrongs].map(x => cap(x.split(' ').map(lc).join(' '))), `Câu đúng: ${s}`); } },
  { id: 'error', name: 'Tìm lỗi sai', icon: '🔍', g1: 5, g2: 9, tips: [['Kiểm tra sự hòa hợp chủ ngữ – động từ.', 'Xem dấu hiệu thì (yesterday, since, now…).', 'Kiểm tra giới từ đi kèm tính từ, động từ.'], 'Chỉ đọc lướt mà không xét từng phần gạch chân.'],
    gen: g => { const [s, k, fix] = pick(g <= 5 ? EN_ERR5 : EN_ERR); let i = 0; const L = 'ABCD'; const html = s.replace(/\[(.*?)\]/g, (_, w) => `<u>${w}</u><sub>${L[i++]}</sub>`); const parts = [...s.matchAll(/\[(.*?)\]/g)].map(m => m[1]); const ch = parts.map((p, j) => `${L[j]}. ${p}`); return Q(`Tìm phần <b>sai</b> trong câu:<br>${html}`, ch[k], ch.filter((_, j) => j !== k), `Phần sai: “${parts[k]}”. Sửa: ${fix}.`); } },
  { id: 'wordform', name: 'Dạng đúng của từ', icon: '🧬', g1: 6, g2: 9, tips: [['Sau a/an/the hoặc tính từ sở hữu là danh từ.', 'Trước danh từ, sau be là tính từ.', 'Bổ nghĩa cho động từ là trạng từ (thường có đuôi -ly).'], 'Nhầm tính từ với trạng từ.'],
    gen: () => { const [s, fam, k] = pick(EN_WF); return Q(`${s} <b>(${fam[0].toUpperCase()})</b>`, fam[k], fam.filter((_, j) => j !== k), `Đáp án: ${fam[k]}.`); } },
  { id: 'trans', name: 'Viết lại câu không đổi nghĩa', icon: '🔁', g1: 7, g2: 9, tips: [['Xác định cấu trúc cần dùng: so sánh, bị động, câu ước, tường thuật, điều kiện…', 'Câu mới phải giữ nguyên nghĩa và đúng thì.'], 'Đổi cấu trúc nhưng quên lùi thì hoặc chia động từ.'],
    gen: () => { const [a, c, w] = pick(EN_TRANS); return Q(`Chọn câu có nghĩa <b>giống</b> câu: “${a}”`, c, w, `Đáp án: ${c}`); } },
  { id: 'prep', name: 'Giới từ đi kèm', icon: '📌', g1: 5, g2: 9, tips: [['Học theo cụm: good at, interested in, afraid of, famous for, look forward to…'], 'Dịch từng chữ từ tiếng Việt.'],
    gen: g => { const [q, c] = pick(g <= 5 ? EN_PREP5 : EN_PREP); return Q(q, c, ['at', 'in', 'on', 'of', 'for', 'to', 'from', 'with'], `Cụm cố định với “${c}”.`); } },
  { id: 'resp', name: 'Giao tiếp – đáp lời', icon: '💬', g1: 4, g2: 9, tips: [['Lời cảm ơn → You’re welcome. Lời xin lỗi → That’s all right.', 'Lời mời, gợi ý → Good idea! / I’d love to.'], 'Trả lời Yes/No cho câu không phải câu hỏi Yes/No.'],
    gen: g => { const [q, c, w] = pick(g <= 5 ? EN_RESP.filter(x => !/Would you mind|How about|feel like|Congrat/.test(x[0])) : EN_RESP); return Object.assign(Q(`Chọn câu đáp phù hợp: “${q}”`, c, w, `Đáp lời: ${c}`), { say: q }); } },
  { id: 'stress', name: 'Trọng âm', icon: '🎵', g1: 6, g2: 9, tips: [['Danh từ, tính từ hai âm tiết thường nhấn âm 1; động từ hai âm tiết thường nhấn âm 2.'], 'Nhấn theo thói quen tiếng Việt.'],
    gen: () => { const two = Math.random() < .5, [x, y] = two ? ['a1', 'a2'] : ['b1', 'b2'], flip = Math.random() < .5, A = flip ? y : x, B = flip ? x : y, three = sample(STRESS[A], 3), odd = pick(STRESS[B]); return Object.assign(Q('Chọn từ có <b>trọng âm</b> khác các từ còn lại:', odd, three, `“${odd}” nhấn âm tiết thứ ${B.endsWith('1') ? 1 : 2}; các từ kia nhấn âm tiết thứ ${A.endsWith('1') ? 1 : 2}.`), { say: [odd, ...three].join(', ') }); } },
  { id: 'cloze', name: 'Điền từ vào đoạn văn', icon: '📄', g1: 4, g2: 9, tips: [['Đọc cả đoạn trước để biết thì của câu chuyện.', 'Xem từ đứng trước và sau chỗ trống để chọn loại từ.'], 'Chỉ đọc câu có chỗ trống.'],
    gen: g => { const [p, opts] = pick(g <= 5 ? CLOZE.filter(x => !/Plastic|have known|robots/.test(x[0])) : CLOZE), k = ri(0, 2); let i = 0; const pass = p.replace(/\[(.*?)\]/g, (_, w) => i++ === k ? '<b>(___)</b>' : w); return Object.assign(Q('Chọn từ đúng điền vào chỗ trống trong đoạn văn:', opts[k][0], opts[k].slice(1), `Đáp án: ${opts[k][0]}.`), { pass }); } },
  { id: 'grammarmix', name: 'Ngữ pháp tổng hợp nâng cao', icon: '🏋️', g1: 3, g2: 9, tips: [['Xác định thì qua trạng từ chỉ thời gian.', 'Xem chủ ngữ số ít hay số nhiều.'], 'Không đọc hết câu trước khi chọn.'],
    gen: g => { const pool = [...new Set(Object.values(UNIT_GR[Math.max(3, g)] || {}).flat().concat(GRADE_GR[Math.min(9, g + 1)] || []))]; return GR[pick(pool)](); } },
];

const advList = s => s === 'en' ? ADV_EN : s === 'tv' ? (window.ADV_TV || []) : s === 'van' ? (window.ADV_VAN || []) : ADV_MATH;
const ADV_NAME = { toan: 'Toán', tv: 'Tiếng Việt', van: 'Ngữ văn', en: 'Tiếng Anh' };
function advTopics(g, s) { if (window.MK && MK.has(g, s)) return []; return advList(s).filter(t => g >= t.g1 && g <= t.g2); }
function advGen(g, s, t) { return () => t.gen(g); }
function startAdv(g, s, id) {
  const t = advList(s).find(x => x.id === id);
  const qs = buildQs(advGen(g, s, t), 9), demo = qs.pop();
  go('quiz', { mode: 'lesson', kind: 'lesson', g, s, title: t.name, topic: `🚀 Nâng cao · Lớp ${g}`, qs, demo, key: `adv|${g}|${s}|${id}`, tips: t.tips, again: () => startAdv(g, s, id), backTo: ['advanced', { g, s }] });
}
function startAdvExam(g, s, hard) {
  let ts = advTopics(g, s); if (!ts.length) return toast('Chưa có đề cho lớp này');
  let gen = () => pick(ts).gen(g);
  if (hard) { const kho = ts.filter(t => t.mang === 'kho'); if (kho.length >= 4) gen = () => (Math.random() < .7 ? pick(kho) : pick(ts)).gen(g); else { const up = ts.filter(t => t.g2 > g); if (up.length) gen = () => pick(up).gen(g + 1); } }
  startExam({ g, s, title: `Đề thi thử học sinh giỏi ${ADV_NAME[s]} lớp ${g}${hard ? ' – mức khó' : ''}`, gen, n: s === 'toan' ? 15 : 20, minutes: hard ? 45 : 30, key: `adv|${g}|${s}|exam${hard ? 'k' : ''}` });
}

SCREENS.advanced = (v, A) => {
  const p = me(), g = A.g || p.grade, s = !ADV_NAME[A.s] ? 'toan' : A.s === 'tv' || A.s === 'van' ? (g >= 6 ? 'van' : 'tv') : A.s, ts = advTopics(g, s), VN = g >= 6 ? 'van' : 'tv';
  const card = t => { const r = p.lessons[`adv|${g}|${s}|${t.id}`]; return `<button class="adv-card" data-id="${t.id}"><span class="ai">${t.icon}</span><b>${t.name}</b>${r ? starsHTML(r.best) : '<small>Chưa làm</small>'}</button>`; };
  const grid = list => `<div class="adv-grid">${list.map(card).join('')}</div>`;
  const done = list => list.filter(t => p.lessons[`adv|${g}|${s}|${t.id}`]).length;
  const MG = { toan: window.ADV_MANG, tv: window.ADV_TV_MANG, van: window.ADV_VAN_MANG }[s];
  const body = !ts.length ? '<p>Lớp này chưa có dạng nâng cao cho môn này. Chọn lớp khác nhé!</p>'
    : MG ? MG.map(([k, name]) => { const list = ts.filter(t => t.mang === k); return list.length ? `<h3 class="adv-mang">${name} <small>${done(list)}/${list.length}</small></h3>${grid(list)}` : ''; }).join('')
    : grid(ts);
  v.innerHTML = `${topbar('🚀 Nâng cao · Luyện thi học sinh giỏi')}
  <div class="seg"><button class="${s === 'toan' ? 'on' : ''}" data-s="toan">🔢 Toán nâng cao</button><button class="${s === VN ? 'on' : ''}" data-s="${VN}">📖 ${ADV_NAME[VN]} nâng cao</button><button class="${s === 'en' ? 'on' : ''}" data-s="en">🔤 Tiếng Anh nâng cao</button></div>
  <div class="grade-row">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => `<button class="gchip ${x === g ? 'on' : ''}" data-g="${x}">Lớp ${x}</button>`).join('')}</div>
  <p class="muted">${s === 'van' ? 'Hướng tới thi học sinh giỏi Ngữ văn: cảm thụ văn học, tiếng Việt nâng cao, kiến thức văn học, nghị luận và lời văn.' : s === 'tv' ? 'Nâng cao theo từng bài Luyện từ và câu của sách Kết nối tri thức, cùng các dạng thi Trạng Nguyên Tiếng Việt, học sinh giỏi: chính tả, vốn từ, cảm thụ…' : s === 'toan' ? 'Các dạng toán tư duy, toán thi học sinh giỏi và Violympic: tính nhanh, quy luật, tính tuổi, trồng cây, giả thiết tạm, chuyển động…' : 'Các dạng bài thi học sinh giỏi và IOE: từ khác loại, tìm lỗi sai, sắp xếp câu, dạng đúng của từ, viết lại câu, trọng âm…'} Câu hỏi mới mỗi lần làm.</p>
  ${ts.length ? `<button class="adv-exam" id="advExam"><span>🏅</span><b>Đề thi thử học sinh giỏi lớp ${g}</b><small>${s === 'toan' ? 15 : 20} câu · 30 phút · trộn các dạng bên dưới</small></button><button class="adv-exam hard" id="advExamK"><span>🔥</span><b>Đề thi thử mức khó lớp ${g}</b><small>${s === 'toan' ? 15 : 20} câu · 45 phút · ${s === 'toan' ? 'bài nhiều bước, kiểu đề cấp huyện, tỉnh' : 'lấy dữ liệu khó hơn một lớp'}</small></button>` : ''}
  ${body}`;
  v.querySelectorAll('.seg button').forEach(b => b.onclick = () => go('advanced', { g, s: b.dataset.s }));
  v.querySelectorAll('.gchip').forEach(b => b.onclick = () => go('advanced', { g: +b.dataset.g, s }));
  v.querySelectorAll('.adv-card').forEach(b => b.onclick = () => startAdv(g, s, b.dataset.id));
  const ex = $('#advExam'); if (ex) ex.onclick = () => startAdvExam(g, s); const ek = $('#advExamK'); if (ek) ek.onclick = () => startAdvExam(g, s, true);
};

/* PandaSchool – thêm các dạng Toán tư duy / Nâng cao (đợt 2).
   Câu hỏi tự soạn bằng mẫu sinh ngẫu nhiên; chỉ học hỏi cách chia dạng bài của các trang luyện thi. */
'use strict';
(() => {
  const NAMES = ['An', 'Bình', 'Lan', 'Minh', 'Hoa', 'Nam', 'Mai', 'Tú', 'Linh', 'Khoa'];
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const nDiv = n => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; };
  const fact = n => n <= 1 ? 1 : n * fact(n - 1);
  const C = (n, k) => fact(n) / (fact(k) * fact(n - k));
  const pad2 = x => String(x).padStart(2, '0');
  const money = (q, c, ws, ex) => Q(q, fmt(c) + ' đồng', ws.filter(x => x > 0 && x !== c).map(x => fmt(x) + ' đồng'), ex);
  const hm = m => `${Math.floor(m / 60)} giờ ${pad2(m % 60)} phút`;

  ADV_MATH.push(
    { id: 'tonghieu', name: 'Tổng – hiệu, tổng – tỉ, hiệu – tỉ', icon: '⚖️', g1: 3, g2: 6,
      tips: [['Tổng – hiệu: số lớn = (tổng + hiệu) : 2; số bé = (tổng − hiệu) : 2.', 'Tổng – tỉ: tìm tổng số phần, rồi giá trị một phần.', 'Hiệu – tỉ: tìm hiệu số phần, rồi giá trị một phần.'], 'Lấy tổng chia 2 luôn mà quên hiệu; hoặc nhầm “tổng số phần” với “hiệu số phần”.'],
      gen: g => { const t = g <= 3 ? 0 : ri(0, 3), nm = pick(NAMES), nm2 = pick(NAMES.filter(x => x !== nm));
        if (t === 0) { const b = ri(10, g <= 3 ? 60 : 400), d = ri(2, 40), a = b + d; return NUM(`${nm} và ${nm2} có tất cả ${a + b} viên bi. ${nm} có nhiều hơn ${nm2} ${d} viên. Hỏi ${nm} có bao nhiêu viên bi?`, a, `Số bi của ${nm} = (tổng + hiệu) : 2 = (${a + b} + ${d}) : 2 = ${a}.`, '', { u: 'viên', w: [b, (a + b) / 2 | 0] }); }
        if (t === 1) { const m = ri(1, 4), n = ri(m + 1, 7), k = ri(3, 25); return NUM(`Hai thùng có ${(m + n) * k} lít dầu. Số dầu thùng thứ nhất bằng ${fr(m, n)} số dầu thùng thứ hai. Hỏi thùng thứ hai có bao nhiêu lít?`, n * k, `Tổng số phần: ${m} + ${n} = ${m + n}. Một phần: ${(m + n) * k} : ${m + n} = ${k}. Thùng thứ hai: ${k} × ${n} = ${n * k} lít.`, '', { u: 'lít', w: [m * k] }); }
        if (t === 2) { const m = ri(1, 4), n = ri(m + 1, 8), k = ri(3, 30); return NUM(`Mẹ hơn con ${(n - m) * k} tuổi. Tuổi con bằng ${fr(m, n)} tuổi mẹ. Hỏi con bao nhiêu tuổi?`, m * k, `Hiệu số phần: ${n} − ${m} = ${n - m}. Một phần: ${(n - m) * k} : ${n - m} = ${k}. Tuổi con: ${k} × ${m} = ${m * k}.`, '', { u: 'tuổi', w: [n * k] }); }
        const x = ri(5, 60), d = ri(2, 15), S = 2 * x + d; return NUM(`Tổng hai số là ${S}. Nếu thêm vào số thứ nhất ${d} đơn vị thì hai số bằng nhau. Tìm số thứ nhất.`, x, `Số thứ nhất kém số thứ hai ${d} đơn vị. Số thứ nhất = (${S} − ${d}) : 2 = ${x}.`, '', { w: [x + d] }); } },

    { id: 'tbc', name: 'Trung bình cộng & điểm số', icon: '📊', g1: 4, g2: 7,
      tips: [['Trung bình cộng = tổng các số : số các số.', 'Tổng = trung bình cộng × số các số.', 'Muốn TBC tăng thêm a khi thêm một số: số đó = TBC mới + a × (số số hạng cũ).'], 'Chia cho sai số lượng (quên tính số mới thêm vào).'],
      gen: g => { const t = g <= 3 ? ri(0, 1) : ri(0, 3);
        if (t === 0) { const n = ri(3, 5), avg = ri(10, 60), a = Array.from({ length: n - 1 }, () => avg + ri(-9, 9)); a.push(avg * n - a.reduce((x, y) => x + y, 0)); return NUM(`Tìm trung bình cộng của các số: ${a.join('; ')}.`, avg, `Tổng: ${a.join(' + ')} = ${avg * n}. Trung bình cộng: ${avg * n} : ${n} = ${avg}.`); }
        if (t === 1) { const n = ri(3, 5), avg = ri(6, 9), known = Array.from({ length: n - 1 }, () => ri(5, 10)), last = avg * n - known.reduce((x, y) => x + y, 0); if (last < 1 || last > 10) return ADV_MATH.find(x => x.id === 'tbc').gen(g); return NUM(`${pick(NAMES)} có ${n} bài kiểm tra, điểm trung bình là ${avg}. ${n - 1} bài đầu được ${known.join(', ')} điểm. Bài cuối được mấy điểm?`, last, `Tổng điểm: ${avg} × ${n} = ${avg * n}. Bài cuối: ${avg * n} − (${known.join(' + ')}) = ${last}.`, '', { u: 'điểm' }); }
        if (t === 2) { const n = ri(3, 6), avg = ri(20, 50), up = ri(1, 4), x = avg + up * (n + 1); return NUM(`Trung bình cộng của ${n} số là ${avg}. Thêm số thứ ${n + 1} thì trung bình cộng tăng thêm ${up}. Số thêm vào là bao nhiêu?`, x, `TBC mới: ${avg} + ${up} = ${avg + up}. Tổng mới: ${avg + up} × ${n + 1} = ${(avg + up) * (n + 1)}. Số thêm: ${(avg + up) * (n + 1)} − ${avg} × ${n} = ${x}.`); }
        const a = ri(20, 60), b = ri(20, 60), c = 3 * ri(25, 50) - a - b; if (c <= 0) return NUM(`Trung bình cộng của ${a} và ${b} là?`, (a + b) / 2, `(${a} + ${b}) : 2 = ${(a + b) / 2}.`); const m = (a + b + c) / 3; return NUM(`Ba bạn cân nặng trung bình ${m} kg. Hai bạn đầu nặng ${a} kg và ${b} kg. Bạn thứ ba nặng bao nhiêu ki-lô-gam?`, c, `Tổng cân nặng: ${m} × 3 = ${3 * m}. Bạn thứ ba: ${3 * m} − ${a} − ${b} = ${c} kg.`, '', { u: 'kg' }); } },

    { id: 'lamnguoc', name: 'Bài toán làm ngược (tính ngược từ cuối)', icon: '↩️', g1: 2, g2: 6,
      tips: [['Đi ngược từ kết quả về đầu bài.', 'Cộng ↔ trừ, nhân ↔ chia: làm phép tính ngược lại.', 'Bài “cho đi một nửa rồi thêm…”: vẽ sơ đồ từng bước.'], 'Làm ngược nhưng vẫn giữ nguyên phép tính, hoặc làm sai thứ tự các bước.'],
      gen: g => { const t = g <= 3 ? 0 : ri(0, 2);
        if (t === 0) { const x = ri(3, 30), a = ri(2, 20), k = ri(2, g <= 2 ? 3 : 5), b = ri(1, 15), r = (x + a) * k - b; return NUM(`Tìm một số, biết lấy số đó cộng ${a}, được bao nhiêu nhân với ${k}, rồi trừ đi ${b} thì được ${r}.`, x, `Làm ngược: ${r} + ${b} = ${r + b}; ${r + b} : ${k} = ${x + a}; ${x + a} − ${a} = ${x}.`); }
        if (t === 1) { const left = ri(3, 20), give = ri(1, 6), x = 2 * (left + give); return NUM(`${pick(NAMES)} có một số kẹo. Bạn cho em một nửa số kẹo, rồi cho bạn ${give} cái thì còn ${left} cái. Lúc đầu bạn có bao nhiêu cái kẹo?`, x, `Trước khi cho bạn: ${left} + ${give} = ${left + give} cái (đó là một nửa). Lúc đầu: ${left + give} × 2 = ${x} cái.`, '', { u: 'cái', w: [2 * left + give] }); }
        const L = ri(2, 10) * 2, x0 = ((L * 2 + 2) * 2 + 2); return NUM(`Một người bán trứng: lần thứ nhất bán một nửa số trứng và thêm 1 quả; lần thứ hai bán một nửa số còn lại và thêm 1 quả thì còn ${L} quả. Lúc đầu có bao nhiêu quả trứng?`, x0, `Trước lần 2: (${L} + 1) × 2 = ${(L + 1) * 2}. Trước lần 1: (${(L + 1) * 2} + 1) × 2 = ${x0}.`, '', { u: 'quả' }); } },

    { id: 'phepmoi', name: 'Định nghĩa phép toán mới & mật mã', icon: '🔐', g1: 3, g2: 8,
      tips: [['Đọc kĩ quy tắc, thay số vào đúng vị trí a, b.', 'Phép toán lồng nhau: tính trong ngoặc trước.', 'Mật mã chữ: tìm quy luật trên ví dụ đã cho rồi áp dụng.'], 'Đổi chỗ a và b khi quy tắc không có tính giao hoán.'],
      gen: g => { const t = ri(0, 2);
        if (t === 0) { const p = ri(2, 4), a = ri(2, 12), b = ri(1, 9); return NUM(`Quy ước: a ★ b = a × ${p} + b. Tính ${a} ★ ${b}.`, a * p + b, `${a} ★ ${b} = ${a} × ${p} + ${b} = ${a * p + b}.`, '', { w: [b * p + a] }); }
        if (t === 1) { const a = ri(3, 9), b = ri(1, a - 1), c = ri(2, 6), ab = a * b - (a - b); return NUM(`Quy ước: a ⊕ b = a × b − (a − b). Tính (${a} ⊕ ${b}) ⊕ ${c}.`, ab * c - (ab - c), `${a} ⊕ ${b} = ${a * b} − ${a - b} = ${ab}. Tiếp: ${ab} ⊕ ${c} = ${ab * c} − (${ab} − ${c}) = ${ab * c - (ab - c)}.`, '', { min: -999 }); }
        const k = ri(1, 4), w = pick(['MEO', 'GAU', 'CA', 'HOA', 'SAO']), code = s => s.split('').map(ch => ch.charCodeAt(0) - 64 + k).join('-'), w2 = pick(['BE', 'AN', 'DE', 'CO']); return Q(`Biết “${w}” được mã hóa thành ${code(w)}. Theo quy luật đó, “${w2}” được mã hóa thành gì?`, code(w2), [w2.split('').map(ch => ch.charCodeAt(0) - 64).join('-'), w2.split('').map(ch => ch.charCodeAt(0) - 64 + k + 1).join('-'), w2.split('').reverse().map(ch => ch.charCodeAt(0) - 64 + k).join('-')], `Mỗi chữ cái ứng với số thứ tự trong bảng chữ cái A=1, B=2… rồi cộng thêm ${k}.`); } },

    { id: 'uocboi', name: 'Ước, bội, BCNN, ƯCLN, số nguyên tố', icon: '🧮', g1: 4, g2: 8,
      tips: [['ƯCLN: lấy các thừa số nguyên tố chung với số mũ nhỏ nhất.', 'BCNN: lấy tất cả thừa số nguyên tố với số mũ lớn nhất.', 'Số nguyên tố chỉ có 2 ước: 1 và chính nó. 1 không phải số nguyên tố.'], 'Cho rằng 1 là số nguyên tố, hoặc nhầm BCNN với ƯCLN.'],
      gen: g => { const t = g <= 5 ? ri(0, 2) : ri(0, 4);
        if (t === 0) { const n = ri(20, g <= 5 ? 60 : 99), p = [...Array(n).keys()].filter(isPrime).length; return NUM(`Có bao nhiêu số nguyên tố nhỏ hơn ${n}?`, p, `Liệt kê: ${[...Array(n).keys()].filter(isPrime).join(', ')}: có ${p} số.`, '', { inp: .2 }); }
        if (t === 1) { const a = ri(2, 9), b = ri(2, 9), k = ri(2, 6), x = a * k, y = b * k; return NUM(`Một đội có ${x} bạn nam và ${y} bạn nữ. Chia đều số nam và số nữ vào các nhóm. Có thể chia nhiều nhất bao nhiêu nhóm?`, gcd2(x, y), `Số nhóm nhiều nhất là ƯCLN(${x}, ${y}) = ${gcd2(x, y)}.`, '', { u: 'nhóm', w: [lcm2(x, y)] }); }
        if (t === 2) { const a = pick([4, 6, 8, 9, 10, 12, 15]), b = pick([6, 8, 9, 10, 12, 14, 15, 18].filter(x => x !== a)); return NUM(`Hai xe buýt cùng rời bến lúc 6 giờ. Xe thứ nhất cứ ${a} phút quay lại bến một lần, xe thứ hai cứ ${b} phút. Sau ít nhất bao nhiêu phút hai xe lại cùng ở bến?`, lcm2(a, b), `Thời gian cần tìm là BCNN(${a}, ${b}) = ${lcm2(a, b)} phút.`, '', { u: 'phút', w: [a * b, gcd2(a, b)] }); }
        if (t === 3) { const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 45, 48, 60, 72, 100]); return NUM(`Số ${n} có bao nhiêu ước?`, nDiv(n), `Các ước của ${n}: ${[...Array(n + 1).keys()].filter(i => i && n % i === 0).join(', ')}: có ${nDiv(n)} ước.`); }
        const a = ri(2, 20) * 6, b = ri(2, 20) * 4; return NUM(`Tìm ƯCLN(${a}, ${b}).`, gcd2(a, b), `Phân tích ra thừa số nguyên tố rồi lấy thừa số chung với số mũ nhỏ nhất: ƯCLN = ${gcd2(a, b)}.`, '', { w: [lcm2(a, b)] }); } },

    { id: 'tancung0', name: 'Chữ số tận cùng & số chữ số 0 của tích', icon: '0️⃣', g1: 5, g2: 9,
      tips: [['Mỗi cặp 2 × 5 tạo một chữ số 0 ở cuối tích.', 'Đếm thừa số 5: số chia hết cho 5 đóng 1, cho 25 đóng thêm 1.', 'Lũy thừa: chữ số tận cùng lặp theo chu kì (2: 2,4,8,6; 3: 3,9,7,1).'], 'Chỉ đếm các số tròn chục mà quên 5, 15, 25…'],
      gen: g => { const t = ri(0, 1);
        if (t === 0) { const n = ri(10, g <= 6 ? 50 : 130); let z = 0; for (let p = 5; p <= n; p *= 5) z += Math.floor(n / p); return NUM(`Tích 1 × 2 × 3 × … × ${n} có tận cùng bao nhiêu chữ số 0?`, z, `Đếm thừa số 5: ${n} : 5 = ${Math.floor(n / 5)}${n >= 25 ? `, ${n} : 25 = ${Math.floor(n / 25)}` : ''}${n >= 125 ? `, ${n} : 125 = ${Math.floor(n / 125)}` : ''}. Tổng: ${z}.`, '', { w: [Math.floor(n / 10), Math.floor(n / 5)] }); }
        const b = pick([2, 3, 7, 8]), e = ri(10, 99), cyc = { 2: [2, 4, 8, 6], 3: [3, 9, 7, 1], 7: [7, 9, 3, 1], 8: [8, 4, 2, 6] }[b], d = cyc[(e - 1) % 4]; return NUM(`Chữ số tận cùng của ${b}<sup>${e}</sup> là?`, d, `Chữ số tận cùng của ${b}ⁿ lặp theo chu kì ${cyc.join(', ')}. ${e} chia 4 dư ${e % 4}${e % 4 ? '' : ' (dư 0 thì lấy số thứ tư)'}, nên chữ số tận cùng là ${d}.`, '', { inp: .5 }); } },

    { id: 'lapso', name: 'Lập số, quy tắc nhân, số đối xứng', icon: '🎲', g1: 3, g2: 8,
      tips: [['Lập số: chọn chữ số hàng cao nhất trước (không được là 0).', 'Quy tắc nhân: số cách = cách chọn bước 1 × cách chọn bước 2 × …', 'Số đối xứng (số “gương”): đọc xuôi, đọc ngược như nhau.'], 'Quên rằng chữ số 0 không đứng đầu.'],
      gen: g => { const t = g <= 4 ? ri(0, 1) : ri(0, 3);
        if (t === 0) { const digs = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3); return NUM(`Từ ba chữ số ${digs.join(', ')} lập được bao nhiêu số có ba chữ số khác nhau?`, 6, `Hàng trăm có 3 cách, hàng chục 2 cách, hàng đơn vị 1 cách: 3 × 2 × 1 = 6 số.`, '', { w: [9, 27, 3] }); }
        if (t === 1) { const digs = [0, ...sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3)]; return NUM(`Từ bốn chữ số ${digs.join(', ')} lập được bao nhiêu số có ba chữ số khác nhau?`, 18, `Hàng trăm có 3 cách (khác 0), hàng chục 3 cách, hàng đơn vị 2 cách: 3 × 3 × 2 = 18 số.`, '', { w: [24, 12, 27] }); }
        if (t === 2) { const k = pick([3, 4, 5]); const ans = k === 3 ? 90 : k === 4 ? 90 : 900; return NUM(`Có bao nhiêu số đối xứng có ${k} chữ số? (Ví dụ: ${k === 3 ? '121' : k === 4 ? '1221' : '12321'})`, ans, k === 3 ? 'Chữ số đầu (= chữ số cuối) có 9 cách, chữ số giữa 10 cách: 9 × 10 = 90.' : k === 4 ? 'Chỉ cần chọn hai chữ số đầu: 9 × 10 = 90.' : 'Chọn ba chữ số đầu: 9 × 10 × 10 = 900.', '', { w: [100, 81, 1000] }); }
        const a = ri(2, 5), b = ri(2, 5), c = ri(2, 4); return NUM(`Bạn có ${a} chiếc áo, ${b} chiếc quần và ${c} đôi giày. Hỏi có bao nhiêu cách chọn một bộ gồm 1 áo, 1 quần, 1 đôi giày?`, a * b * c, `Quy tắc nhân: ${a} × ${b} × ${c} = ${a * b * c} cách.`, '', { w: [a + b + c] }); } },

    { id: 'xepcho', name: 'Xếp hàng, chọn nhóm, đấu vòng tròn', icon: '🪑', g1: 5, g2: 9,
      tips: [['Xếp n bạn thành hàng: n × (n − 1) × … × 1 cách.', 'Chọn 2 người từ n người (không thứ tự): n × (n − 1) : 2.', 'Đấu vòng tròn n đội: mỗi cặp đấu 1 trận → n × (n − 1) : 2 trận.'], 'Không chia 2 khi việc chọn không phân biệt thứ tự.'],
      gen: g => { const t = ri(0, 3), n = ri(4, 8);
        if (t === 0) { const k = ri(3, 5); return NUM(`Có bao nhiêu cách xếp ${k} bạn ngồi thành một hàng ngang?`, fact(k), `${Array.from({ length: k }, (_, i) => k - i).join(' × ')} = ${fact(k)} cách.`, '', { w: [k * k, k * (k - 1)] }); }
        if (t === 1) return NUM(`Một giải bóng đá có ${n} đội, đá vòng tròn một lượt (hai đội bất kì gặp nhau đúng một lần). Có tất cả bao nhiêu trận?`, C(n, 2), `${n} × ${n - 1} : 2 = ${C(n, 2)} trận.`, '', { w: [n * (n - 1)] });
        if (t === 2) return NUM(`Lớp có ${n + 4} bạn. Cô cần chọn 1 lớp trưởng và 1 lớp phó. Có bao nhiêu cách chọn?`, (n + 4) * (n + 3), `Lớp trưởng: ${n + 4} cách, lớp phó: ${n + 3} cách. Có thứ tự nên ${n + 4} × ${n + 3} = ${(n + 4) * (n + 3)} cách.`, '', { w: [C(n + 4, 2)] });
        return NUM(`Có ${n} bạn, cần chọn 3 bạn đi thi (không phân biệt thứ tự). Có bao nhiêu cách chọn?`, C(n, 3), `${n} × ${n - 1} × ${n - 2} : (3 × 2 × 1) = ${C(n, 3)} cách.`, '', { w: [n * (n - 1) * (n - 2)] }); } },

    { id: 'venn', name: 'Sơ đồ Venn & phần chung', icon: '⭕', g1: 3, g2: 7,
      tips: [['Số bạn thích ít nhất một môn = A + B − (thích cả hai).', 'Vẽ hai vòng tròn giao nhau, điền phần chung trước.'], 'Cộng A + B mà quên trừ phần chung bị đếm hai lần.'],
      gen: g => { const both = ri(2, 10), a = both + ri(3, 15), b = both + ri(3, 15), none = ri(0, 8), tot = a + b - both + none, t = ri(0, 2);
        if (t === 0) return NUM(`Lớp có ${tot} bạn. Có ${a} bạn thích bóng đá, ${b} bạn thích cầu lông, ${both} bạn thích cả hai môn. Hỏi bao nhiêu bạn không thích môn nào trong hai môn đó?`, none, `Thích ít nhất một môn: ${a} + ${b} − ${both} = ${a + b - both}. Không thích môn nào: ${tot} − ${a + b - both} = ${none}.`, '', { u: 'bạn', w: [tot - a - b + 2 * both] });
        if (t === 1) return NUM(`Có ${a} bạn biết bơi, ${b} bạn biết đi xe đạp, trong đó ${both} bạn biết cả hai. Hỏi có bao nhiêu bạn biết ít nhất một trong hai việc?`, a + b - both, `${a} + ${b} − ${both} = ${a + b - both}.`, '', { u: 'bạn', w: [a + b] });
        return NUM(`Lớp có ${a + b - both} bạn, mỗi bạn thích ít nhất một trong hai môn Vẽ hoặc Hát. Có ${a} bạn thích Vẽ, ${b} bạn thích Hát. Hỏi bao nhiêu bạn thích cả hai môn?`, both, `${a} + ${b} − ${a + b - both} = ${both}.`, '', { u: 'bạn' }); } },

    { id: 'xacsuat', name: 'Khả năng xảy ra, xác suất bằng phân số', icon: '🎯', g1: 4, g2: 9,
      tips: [['Xác suất = số kết quả thuận lợi : tổng số kết quả.', 'Viết dưới dạng phân số rồi rút gọn.'], 'Lấy số kết quả thuận lợi chia cho số kết quả KHÔNG thuận lợi.'],
      gen: g => { const t = ri(0, 2);
        if (t === 0) { const r = ri(1, 8), b = ri(1, 8), y = ri(1, 6), T = r + b + y, [n, d] = reduce(r, T); return Q(`Hộp có ${r} bi đỏ, ${b} bi xanh, ${y} bi vàng. Lấy ngẫu nhiên 1 viên. Xác suất lấy được bi đỏ là?`, fr(n, d), [fr(r, b + y), fr(b, T), fr(1, 3)], `Có ${T} viên, ${r} viên đỏ: ${r}/${T}${gcd2(r, T) > 1 ? ' = ' + n + '/' + d : ''}.`); }
        if (t === 1) { const kind = pick([['số chẵn', [2, 4, 6]], ['số lớn hơn 4', [5, 6]], ['số chia hết cho 3', [3, 6]], ['số nguyên tố', [2, 3, 5]]]), [n, d] = reduce(kind[1].length, 6); return Q(`Gieo một con xúc xắc 6 mặt. Xác suất được ${kind[0]} là?`, fr(n, d), [fr(kind[1].length, 6 - kind[1].length), fr(1, 6), fr(5, 6)].filter(x => x !== fr(n, d)), `Các mặt thuận lợi: ${kind[1].join(', ')} (${kind[1].length} mặt) trên 6 mặt: ${kind[1].length}/6${gcd2(kind[1].length, 6) > 1 ? ' = ' + n + '/' + d : ''}.`); }
        const N = pick([10, 12, 20]), k = pick([2, 3, 5].filter(x => x < N)), cnt = Math.floor(N / k), [n, d] = reduce(cnt, N); return Q(`Có ${N} tấm thẻ ghi số từ 1 đến ${N}. Rút ngẫu nhiên 1 thẻ. Xác suất rút được số chia hết cho ${k} là?`, fr(n, d), [fr(cnt, N - cnt), fr(1, k + 1), fr(k, N)], `Có ${cnt} số chia hết cho ${k} trong ${N} số: ${cnt}/${N}${gcd2(cnt, N) > 1 ? ' = ' + n + '/' + d : ''}.`); } },

    { id: 'phantram', name: 'Tỉ số phần trăm nâng cao', icon: '💯', g1: 5, g2: 8,
      tips: [['Tăng a% rồi giảm a% thì KHÔNG trở về như cũ.', 'Tìm số khi biết a% của nó là b: b : a × 100.', 'Lãi = giá bán − giá vốn; % lãi tính theo giá vốn.'], 'Cộng trừ phần trăm trực tiếp mà không tính trên cùng một số.'],
      gen: g => { const t = ri(0, 3);
        if (t === 0) { const p = pick([10, 20, 25, 50]), P = ri(2, 20) * 100000; const r = P * (100 + p) / 100 * (100 - p) / 100; return money(`Một món hàng giá ${fmt(P)} đồng. Cửa hàng tăng giá ${p}%, sau đó lại giảm ${p}%. Giá cuối cùng là bao nhiêu đồng?`, r, [P, P * (100 + p) / 100, P * (100 - p) / 100], `Sau khi tăng: ${fmt(P)} × ${100 + p}% = ${fmt(P * (100 + p) / 100)}. Sau khi giảm: × ${100 - p}% = ${fmt(r)} đồng.`); }
        if (t === 1) { const p = pick([10, 20, 25, 40, 50, 75]), N = ri(2, 30) * 20; return NUM(`${p}% số học sinh của trường là ${N * p / 100} bạn. Trường có bao nhiêu học sinh?`, N, `Số học sinh: ${N * p / 100} : ${p} × 100 = ${N}.`, '', { u: 'bạn', w: [N * p / 100 * p / 100] }); }
        if (t === 2) { const v = ri(2, 20) * 10000, p = pick([10, 20, 25, 50]); return money(`Mua một quyển sách giá ${fmt(v)} đồng, bán lại được lãi ${p}% so với giá mua. Giá bán là bao nhiêu đồng?`, v * (100 + p) / 100, [v * p / 100, v * (100 - p) / 100, v + p * 1000], `Tiền lãi: ${fmt(v)} × ${p}% = ${fmt(v * p / 100)}. Giá bán: ${fmt(v)} + ${fmt(v * p / 100)} = ${fmt(v * (100 + p) / 100)} đồng.`); }
        const A = ri(2, 9) * 10, B = A + pick([5, 10, 20, 25, 50]) * A / 100; return NUM(`Năm ngoái vườn thu ${A} tạ cam, năm nay thu ${B} tạ. Năm nay tăng bao nhiêu phần trăm so với năm ngoái?`, (B - A) / A * 100, `Tăng ${B - A} tạ. Tỉ số: ${B - A} : ${A} = ${fmt((B - A) / A)} = ${fmt((B - A) / A * 100)}%.`, '', { u: '%', w: [B - A] }); } },

    { id: 'gocdongho', name: 'Góc giữa kim giờ và kim phút', icon: '🕒', g1: 4, g2: 8,
      tips: [['Mỗi khoảng giữa hai số trên mặt đồng hồ là 30°.', 'Kim phút quay 6° mỗi phút; kim giờ quay 0,5° mỗi phút.', 'Góc = |30 × giờ − 5,5 × phút|; nếu lớn hơn 180° thì lấy 360° trừ đi.'], 'Quên rằng kim giờ cũng nhích dần theo số phút.'],
      gen: g => { const h = ri(1, 12), m = g <= 5 ? pick([0, 30]) : pick([0, 10, 20, 30, 40, 50]); let a = Math.abs(30 * (h % 12) - 5.5 * m); if (a > 180) a = 360 - a; return NUM(`Lúc ${h} giờ ${m ? m + ' phút' : 'đúng'}, góc nhỏ hơn tạo bởi kim giờ và kim phút là bao nhiêu độ?`, a, `Kim giờ ở ${fmt(30 * (h % 12) + .5 * m)}°, kim phút ở ${6 * m}° (tính từ số 12). Hiệu: ${fmt(Math.abs(30 * (h % 12) - 5.5 * m))}°${Math.abs(30 * (h % 12) - 5.5 * m) > 180 ? ', lấy 360° trừ đi được ' + fmt(a) + '°' : ''}.`, '', { u: '°', w: [Math.abs(30 * (h % 12) - 6 * m) % 360] }); } },

    { id: 'dongnuoc', name: 'Dòng nước, vận tốc trung bình, đến sớm – muộn', icon: '🚤', g1: 5, g2: 8,
      tips: [['Xuôi dòng: v thuyền + v nước. Ngược dòng: v thuyền − v nước.', 'v nước = (v xuôi − v ngược) : 2.', 'Vận tốc trung bình = tổng quãng đường : tổng thời gian (không lấy trung bình hai vận tốc).'], 'Tính vận tốc trung bình bằng cách cộng hai vận tốc rồi chia 2.'],
      gen: g => { const t = ri(0, 2);
        if (t === 0) { const v = ri(10, 30), w = ri(2, 5); return NUM(`Một ca nô đi xuôi dòng với vận tốc ${v + w} km/giờ, đi ngược dòng với vận tốc ${v - w} km/giờ. Vận tốc dòng nước là bao nhiêu?`, w, `v nước = (${v + w} − ${v - w}) : 2 = ${w} km/giờ.`, '', { u: 'km/giờ', w: [2 * w, v] }); }
        if (t === 1) { const [a, b] = pick([[30, 20], [60, 40], [40, 60], [20, 30], [60, 30], [30, 60], [60, 20]]), S = lcm2(a, b) * ri(1, 2); return NUM(`Một người đi từ A đến B với vận tốc ${a} km/giờ, rồi quay về với vận tốc ${b} km/giờ. Quãng đường AB dài ${S} km. Vận tốc trung bình cả đi lẫn về là bao nhiêu?`, 2 * S / (S / a + S / b), `Thời gian đi: ${S} : ${a} = ${fmt(S / a)} giờ; về: ${S} : ${b} = ${fmt(S / b)} giờ. Vận tốc TB = ${2 * S} : ${fmt(S / a + S / b)} = ${fmt(2 * S / (S / a + S / b))} km/giờ.`, '', { u: 'km/giờ', w: [(a + b) / 2] }); }
        const v1 = pick([40, 50, 60]), v2 = v1 - 10, T = v1 * v2 / (v1 - v2), diff = 1, S = T * diff; return NUM(`Đi từ nhà đến thành phố, nếu đi với vận tốc ${v1} km/giờ thì đến sớm hơn so với đi vận tốc ${v2} km/giờ là 1 giờ. Quãng đường dài bao nhiêu ki-lô-mét?`, S, `Quãng đường = (${v1} × ${v2}) : (${v1} − ${v2}) × 1 = ${S} km (cùng quãng đường, thời gian tỉ lệ nghịch với vận tốc).`, '', { u: 'km', w: [v1 + v2] }); } },

    { id: 'muigio', name: 'Múi giờ, giờ bay, số đo thời gian', icon: '✈️', g1: 4, g2: 9,
      tips: [['Giờ đến (giờ nơi đi) = giờ cất cánh + thời gian bay.', 'Đổi sang giờ nơi đến: cộng/trừ độ chênh lệch múi giờ.', '1 giờ = 60 phút, 1 ngày = 24 giờ.'], 'Quên đổi khi số phút vượt quá 60 hoặc qua ngày hôm sau.'],
      gen: g => { const t = g <= 5 ? ri(0, 1) : ri(0, 2);
        if (t === 0) { const s = ri(6, 20) * 60 + pick([0, 15, 30, 45]), d = ri(1, 5) * 60 + pick([10, 20, 40, 50]), e = (s + d) % 1440; return Q(`Một chuyến tàu khởi hành lúc ${hm(s)} và chạy mất ${hm(d)}. Tàu đến nơi lúc mấy giờ?`, hm(e), [hm((e + 60) % 1440), hm((e + 1430) % 1440), hm((s + d - 40 + 1440) % 1440)], `${hm(s)} + ${hm(d)} = ${hm(e)}.`); }
        if (t === 1) { const s = ri(7, 18) * 60, e = s + ri(1, 6) * 60 + pick([5, 25, 35, 55]); return Q(`Bạn bắt đầu làm bài lúc ${hm(s)} và xong lúc ${hm(e)}. Bạn làm bài trong bao lâu?`, hm(e - s), [hm(e - s + 60), hm(e - s - 5), hm(e - s + 10)], `${hm(e)} − ${hm(s)} = ${hm(e - s)}.`); }
        const city = pick([['Tô-ky-ô', 2], ['Luân Đôn', -7], ['Bắc Kinh', 1], ['Pa-ri', -6], ['Xít-ni', 4]]), dep = ri(6, 14) * 60, fly = ri(2, 12) * 60, arr = ((dep + fly + city[1] * 60) % 1440 + 1440) % 1440; return Q(`Máy bay cất cánh ở Hà Nội lúc ${hm(dep)} (giờ Hà Nội), bay ${fly / 60} giờ tới ${city[0]}. Giờ ở ${city[0]} ${city[1] > 0 ? 'nhanh' : 'chậm'} hơn Hà Nội ${Math.abs(city[1])} giờ. Máy bay hạ cánh lúc mấy giờ theo giờ ${city[0]}?`, hm(arr), [hm((dep + fly) % 1440), hm(((dep + fly - city[1] * 60) % 1440 + 1440) % 1440), hm((arr + 60) % 1440)], `Theo giờ Hà Nội, hạ cánh lúc ${hm((dep + fly) % 1440)}. ${city[1] > 0 ? 'Cộng' : 'Trừ'} ${Math.abs(city[1])} giờ: ${hm(arr)}.`); } },

    { id: 'nhiphan', name: 'Hệ nhị phân & thuật toán từng bước', icon: '🤖', g1: 4, g2: 9,
      tips: [['Hệ nhị phân chỉ dùng 0 và 1; các hàng lần lượt là 1, 2, 4, 8, 16, 32…', 'Chạy thuật toán: làm đúng từng bước, ghi lại kết quả sau mỗi vòng.'], 'Đọc số nhị phân từ trái sang phải mà gán sai giá trị hàng.'],
      gen: g => { const t = ri(0, 2);
        if (t === 0) { const n = ri(5, g <= 5 ? 31 : 127), b = n.toString(2); return NUM(`Số nhị phân ${b} bằng số nào trong hệ thập phân?`, n, `${b.split('').map((d, i) => d === '1' ? 2 ** (b.length - 1 - i) : 0).filter(Boolean).join(' + ')} = ${n}.`, '', { inp: .3 }); }
        if (t === 1) { const n = ri(5, g <= 5 ? 31 : 100), b = n.toString(2); return Q(`Viết số ${n} trong hệ nhị phân.`, b, [(n + 1).toString(2), (n - 1).toString(2), b.split('').reverse().join('')], `${n} = ${b.split('').map((d, i) => d === '1' ? 2 ** (b.length - 1 - i) : 0).filter(Boolean).join(' + ')} → ${b}.`); }
        let x = ri(3, 12); const x0 = x, steps = ri(3, 5), log = [x]; for (let i = 0; i < steps; i++) { x = x % 2 === 0 ? x / 2 : x * 3 + 1; log.push(x); } return NUM(`Cho số ${x0}. Mỗi bước: nếu số chẵn thì chia 2, nếu số lẻ thì nhân 3 rồi cộng 1. Sau ${steps} bước ta được số nào?`, x, `Lần lượt: ${log.join(' → ')}.`); } },

    { id: 'tinhtien', name: 'Tính tiền theo bậc, chia nhóm – chở xe', icon: '🧾', g1: 3, g2: 8,
      tips: [['Chở xe / mua hộp: nếu còn dư thì phải thêm 1 xe (1 hộp).', 'Tính tiền theo bậc: tính riêng từng bậc rồi cộng lại.'], 'Lấy thương rồi trả lời luôn, quên phần dư vẫn cần thêm một xe.'],
      gen: g => { const t = g <= 4 ? 0 : ri(0, 1);
        if (t === 0) { const per = pick([4, 6, 7, 8, 9, 12, 16, 30, 45]), n = per * ri(2, 9) + ri(1, per - 1); return NUM(`Có ${n} bạn đi tham quan, mỗi xe chở được nhiều nhất ${per} bạn. Cần ít nhất bao nhiêu xe?`, Math.ceil(n / per), `${n} : ${per} = ${Math.floor(n / per)} (dư ${n % per}). Còn ${n % per} bạn nên cần thêm 1 xe: ${Math.ceil(n / per)} xe.`, '', { u: 'xe', w: [Math.floor(n / per)] }); }
        const k = ri(60, 160), p1 = 2000, p2 = 2500, p3 = 3000, cost = Math.min(k, 50) * p1 + Math.max(0, Math.min(k, 100) - 50) * p2 + Math.max(0, k - 100) * p3; return money(`Giá điện: 50 số đầu 2 000 đ/số; từ số 51 đến 100: 2 500 đ/số; từ số 101 trở đi: 3 000 đ/số. Nhà bạn dùng ${k} số. Phải trả bao nhiêu đồng?`, cost, [k * p2, k * p1, cost + 50000, cost - 25000], `50 × 2 000 = 100 000; ${Math.min(k, 100) - 50} × 2 500 = ${fmt((Math.min(k, 100) - 50) * p2)}${k > 100 ? `; ${k - 100} × 3 000 = ${fmt((k - 100) * p3)}` : ''}. Tổng: ${fmt(cost)} đồng.`); } },

    { id: 'vitri', name: 'Vị trí trong hàng & vòng tròn', icon: '🧍', g1: 1, g2: 5,
      tips: [['Số bạn trong hàng = vị trí từ trái + vị trí từ phải − 1.', 'Xếp vòng tròn n bạn: bạn đối diện cách n : 2 vị trí.'], 'Cộng hai vị trí mà quên trừ 1 (bạn đó bị đếm hai lần).'],
      gen: g => { const t = g <= 2 ? 0 : ri(0, 2), nm = pick(NAMES);
        if (t === 0) { const a = ri(2, g <= 2 ? 9 : 25), b = ri(2, g <= 2 ? 9 : 25); return NUM(`Các bạn xếp một hàng dọc. ${nm} đứng thứ ${a} tính từ đầu hàng và thứ ${b} tính từ cuối hàng. Hàng có bao nhiêu bạn?`, a + b - 1, `${a} + ${b} − 1 = ${a + b - 1} bạn (${nm} được đếm hai lần).`, '', { u: 'bạn', w: [a + b] }); }
        if (t === 1) { const n = ri(4, 15) * 2, k = ri(1, n / 2); return NUM(`${n} bạn đứng thành vòng tròn, đánh số từ 1 đến ${n} theo chiều kim đồng hồ. Bạn số ${k} đứng đối diện bạn số mấy?`, k + n / 2, `Đối diện cách ${n} : 2 = ${n / 2} vị trí: ${k} + ${n / 2} = ${k + n / 2}.`); }
        const a = ri(3, 12), b = ri(3, 12); return NUM(`Trong một hàng, có ${a} bạn đứng trước ${nm} và ${b} bạn đứng sau ${nm}. Hàng có bao nhiêu bạn?`, a + b + 1, `${a} + ${b} + 1 = ${a + b + 1} bạn (cộng thêm chính ${nm}).`, '', { u: 'bạn', w: [a + b] }); } },
  );
})();

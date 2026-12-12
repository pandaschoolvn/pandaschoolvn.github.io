/* PandaSchool – Toán nâng cao MỨC KHÓ (bài nhiều bước, kiểu đề học sinh giỏi cấp huyện, tỉnh lớp 3–5).
   Đề tự soạn, sinh ngẫu nhiên. Nạp sau advmath3.js. */
'use strict';
(() => {
  const nm = () => pick(['An', 'Bình', 'Lan', 'Minh', 'Hoa', 'Nam', 'Mai', 'Khôi']);
  const H = (id, name, icon, g1, g2, tips, gen) => ({ id, name, icon, g1, g2, mang: 'kho', tips, gen });
  const WD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const MD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  const LIST = [
    H('h_tonghieu', 'Tổng – hiệu ẩn', '🧩', 3, 5, [['Đưa về bài tổng – hiệu: tìm hiệu thật của hai số trước.', 'Thêm vào số này, bớt ở số kia làm hiệu thay đổi.'], 'Dùng luôn hiệu sau khi thay đổi.'], g => {
      const y = ri(20, g <= 3 ? 200 : 900), x = y + ri(5, 90), a = ri(3, 30), b = ri(2, 20), d = x - y + a + b;
      return NUM(`Tổng hai số là ${x + y}. Nếu thêm ${a} vào số thứ nhất và bớt ${b} ở số thứ hai thì số thứ nhất hơn số thứ hai ${d}. Tìm số thứ nhất.`, x,
        `Hiệu thật của hai số: ${d} − ${a} − ${b} = ${x - y}. Số thứ nhất: (${x + y} + ${x - y}) : 2 = ${x}.`, '', { w: [(x + y + d) / 2 | 0, y] }); }),
    H('h_xoaso', 'Xóa, viết thêm chữ số', '✂️', 4, 5, [['Xóa chữ số 0 ở hàng đơn vị: số lớn gấp 10 lần số bé.', 'Viết thêm chữ số k vào bên phải: số mới = số cũ × 10 + k.'], 'Quên rằng số lớn = 10 lần số bé + chữ số viết thêm.'], () => {
      if (Math.random() < .5) { const y = ri(12, 999); return NUM(`Tổng hai số là ${fmt(11 * y)}. Nếu xóa chữ số 0 ở hàng đơn vị của số lớn thì được số bé. Tìm số lớn.`, 10 * y, `Số lớn gấp 10 lần số bé. Tổng ứng với 11 phần: số bé = ${fmt(11 * y)} : 11 = ${y}, số lớn = ${fmt(10 * y)}.`, '', { w: [y, 11 * y] }); }
      const y = ri(12, 500), k = ri(1, 9); return NUM(`Tổng hai số là ${fmt(11 * y + k)}. Nếu viết thêm chữ số ${k} vào bên phải số bé thì được số lớn. Tìm số bé.`, y, `Số lớn = số bé × 10 + ${k}. Tổng = 11 lần số bé + ${k}. Số bé = (${fmt(11 * y + k)} − ${k}) : 11 = ${y}.`, '', { w: [10 * y + k] }); }),
    H('h_tuoi', 'Tuổi: gấp lần sau vài năm', '🎂', 4, 5, [['Hiệu số tuổi không đổi.', 'Tìm tuổi ở thời điểm “gấp lần” trước, rồi lùi về hiện tại.'], 'Chia tổng tuổi hiện tại theo tỉ số của tương lai.'], () => {
      for (;;) { const c = ri(4, 12), n = ri(2, 8), k = ri(3, 5), m = k * (c + n) - n; if (m - c < 20 || m - c > 36) continue;
        const who = nm(); return NUM(`Hiện nay mẹ hơn ${who} ${m - c} tuổi. Sau ${n} năm nữa, tuổi mẹ gấp ${k} lần tuổi ${who}. Hỏi hiện nay ${who} bao nhiêu tuổi?`, c,
          `Hiệu tuổi ${m - c} không đổi. Sau ${n} năm, hiệu ứng với ${k} − 1 = ${k - 1} phần: tuổi ${who} lúc đó = ${m - c} : ${k - 1} = ${c + n}. Hiện nay: ${c + n} − ${n} = ${c} tuổi.`, '', { u: 'tuổi', w: [c + n] }); } }),
    H('h_tbc', 'Trung bình cộng nhiều bước', '⚖️', 4, 5, [['Tổng = trung bình cộng × số lượng.', 'Thêm một người mà trung bình tăng d: người mới = TBC cũ + (số người mới) × d.'], 'Quên nhân lại để tìm tổng.'], () => {
      if (Math.random() < .5) { const X = ri(25, 45), d = ri(1, 4), n = ri(2, 4); return NUM(`Trung bình cân nặng của ${n} bạn là ${X} kg. Khi thêm bạn ${nm()} thì trung bình cân nặng của cả nhóm tăng thêm ${d} kg. Bạn đó nặng bao nhiêu ki-lô-gam?`, X + (n + 1) * d,
        `Cả nhóm ${n + 1} bạn có trung bình ${X + d} kg, tổng ${(n + 1) * (X + d)} kg. ${n} bạn đầu nặng ${n * X} kg. Bạn mới: ${(n + 1) * (X + d)} − ${n * X} = ${X + (n + 1) * d} kg.`, '', { u: 'kg', w: [X + d] }); }
      const c = 3 * ri(2, 15), A = 10 * c / 3; return NUM(`Trung bình cộng của ba số là ${A}. Số thứ nhất gấp đôi số thứ hai, số thứ hai gấp 3 lần số thứ ba. Tìm số thứ nhất.`, 6 * c,
        `Tổng ba số: ${A} × 3 = ${10 * c}. Coi số thứ ba là 1 phần thì số thứ hai 3 phần, số thứ nhất 6 phần, tổng 10 phần. Số thứ ba = ${c}, số thứ nhất = ${6 * c}.`, '', { w: [3 * c, c] }); }),
    H('h_lamnguoc', 'Tìm số qua nhiều phép tính', '↩️', 3, 4, [['Đi ngược từ kết quả: cộng ↔ trừ, nhân ↔ chia.', 'Làm ngược đúng thứ tự từ bước cuối lên bước đầu.'], 'Làm ngược nhưng giữ nguyên thứ tự các bước.'], g => {
      for (;;) { const x = ri(2, g <= 3 ? 40 : 120), m = ri(2, 6), a = ri(3, 30), dv = pick([2, 3, 4, 5]), b = ri(1, 20); if ((x * m + a) % dv) continue; const r = (x * m + a) / dv - b; if (r <= 0) continue;
        return NUM(`Tìm một số, biết lấy số đó nhân với ${m}, được bao nhiêu cộng thêm ${a}, rồi chia cho ${dv}, cuối cùng trừ đi ${b} thì được ${r}.`, x,
          `Làm ngược: ${r} + ${b} = ${r + b}; ${r + b} × ${dv} = ${(r + b) * dv}; ${(r + b) * dv} − ${a} = ${x * m}; ${x * m} : ${m} = ${x}.`); } }),
    H('h_gapnhau', 'Chuyển động: gặp nhau, đuổi kịp', '🚗', 5, 5, [['Ngược chiều: thời gian gặp = quãng đường : tổng vận tốc.', 'Cùng chiều: thời gian đuổi kịp = khoảng cách : hiệu vận tốc.'], 'Cộng vận tốc khi đi cùng chiều.'], () => {
      const h0 = ri(6, 8);
      if (Math.random() < .5) { const v1 = 5 * ri(8, 12), v2 = 5 * ri(6, 10), t = ri(1, 3), D = (v1 + v2) * t; return Q(`Hai ô tô khởi hành cùng lúc ${h0} giờ từ A và B, đi ngược chiều nhau. Quãng đường AB dài ${D} km. Xe từ A đi ${v1} km/giờ, xe từ B đi ${v2} km/giờ. Hai xe gặp nhau lúc mấy giờ?`, `${h0 + t} giờ`, [`${h0 + t + 1} giờ`, `${t} giờ`, `${h0 + t - 1} giờ 30 phút`], `Tổng vận tốc: ${v1 + v2} km/giờ. Thời gian gặp: ${D} : ${v1 + v2} = ${t} giờ. Gặp lúc ${h0} + ${t} = ${h0 + t} giờ.`); }
      const v1 = 5 * ri(8, 12), v2 = v1 - 5 * ri(2, 4), t = ri(2, 4), D = (v1 - v2) * t; return Q(`Lúc ${h0} giờ, một xe máy đi từ A với vận tốc ${v2} km/giờ. Cùng lúc đó, một ô tô đi từ B cách A ${D} km đuổi theo cùng chiều với vận tốc ${v1} km/giờ. Hỏi ô tô đuổi kịp xe máy lúc mấy giờ?`, `${h0 + t} giờ`, [`${h0 + t + 1} giờ`, `${h0 + 1} giờ`, `${t} giờ`], `Hiệu vận tốc: ${v1 - v2} km/giờ. Thời gian đuổi kịp: ${D} : ${v1 - v2} = ${t} giờ. Lúc ${h0 + t} giờ.`); }),
    H('h_congviec', 'Làm chung một công việc', '🛠️', 4, 5, [['Một giờ, người A làm được 1/a công việc, người B làm 1/b.', 'Cùng làm: một giờ làm được 1/a + 1/b, rồi lấy 1 chia cho số đó.'], 'Cộng số giờ của hai người.'], () => {
      const [a, b] = pick([[3, 6], [4, 12], [6, 12], [10, 15], [12, 24], [6, 3], [20, 30], [12, 6]]), t = a * b / (a + b);
      return NUM(`Người thứ nhất làm xong một công việc trong ${a} giờ, người thứ hai làm xong công việc đó trong ${b} giờ. Nếu hai người cùng làm thì xong công việc trong mấy giờ?`, t,
        `Một giờ cả hai làm được 1/${a} + 1/${b} = ${(a + b) / gcd2(a + b, a * b)}/${a * b / gcd2(a + b, a * b)} công việc. Thời gian: ${t} giờ.`, '', { u: 'giờ', w: [a + b, (a + b) / 2] }); }),
    H('h_chuvi', 'Chu vi biết, tìm diện tích', '▭', 3, 5, [['Nửa chu vi = dài + rộng.', 'Biết tổng và hiệu (hoặc tỉ) của dài và rộng thì tìm được từng cạnh.'], 'Lấy cả chu vi làm tổng dài và rộng.'], g => {
      const r = ri(3, g <= 3 ? 12 : 30), t = ri(0, g <= 3 ? 1 : 2);
      if (t === 0) { const d = r + ri(2, 15); return NUM(`Một hình chữ nhật có chu vi ${2 * (r + d)} cm, chiều dài hơn chiều rộng ${d - r} cm. Tính diện tích hình chữ nhật.`, r * d, `Nửa chu vi: ${r + d} cm. Chiều dài: (${r + d} + ${d - r}) : 2 = ${d} cm; chiều rộng ${r} cm. Diện tích: ${d} × ${r} = ${r * d} cm².`, '', { u: 'cm²', w: [2 * (r + d), (r + d) * (d - r)] }); }
      if (t === 1) { const k = ri(2, 8), d = r + k; return NUM(`Một hình chữ nhật có chu vi ${2 * (r + d)} m. Nếu tăng chiều rộng thêm ${k} m thì được một hình vuông. Tính diện tích hình chữ nhật ban đầu.`, r * d, `Tăng chiều rộng ${k} m được hình vuông nên chiều dài hơn chiều rộng ${k} m. Nửa chu vi ${r + d} m: dài ${d} m, rộng ${r} m. Diện tích ${r * d} m².`, '', { u: 'm²', w: [d * d] }); }
      const k = ri(2, 4), d = k * r; return NUM(`Một mảnh vườn hình chữ nhật có chu vi ${2 * (r + d)} m, chiều dài gấp ${k} lần chiều rộng. Tính diện tích mảnh vườn.`, r * d, `Nửa chu vi ${r + d} m ứng với ${k} + 1 = ${k + 1} phần. Chiều rộng ${r} m, chiều dài ${d} m. Diện tích ${r * d} m².`, '', { u: 'm²' }); }),
    H('h_doicho', 'Cấu tạo số: đổi chỗ chữ số', '🔄', 4, 5, [['Số ab = a × 10 + b.', 'Đổi chỗ hai chữ số: hiệu hai số = 9 × hiệu hai chữ số.'], 'Thử từng số mà không lập luận.'], () => {
      const a = ri(1, 7), b = ri(a + 1, 9); return NUM(`Tìm số có hai chữ số, biết tổng hai chữ số bằng ${a + b} và nếu đổi chỗ hai chữ số thì được số mới lớn hơn số cũ ${9 * (b - a)} đơn vị.`, 10 * a + b,
        `Đổi chỗ được số lớn hơn ${9 * (b - a)} nên chữ số hàng đơn vị hơn hàng chục ${9 * (b - a)} : 9 = ${b - a}. Hai chữ số có tổng ${a + b}, hiệu ${b - a}: hàng đơn vị ${b}, hàng chục ${a}. Số đó là ${10 * a + b}.`, '', { w: [10 * b + a] }); }),
    H('h_trang', 'Đánh số trang sách', '📖', 3, 5, [['Trang 1–9: mỗi trang 1 chữ số (9 chữ số).', 'Trang 10–99: mỗi trang 2 chữ số (180 chữ số).', 'Từ trang 100: mỗi trang 3 chữ số.'], 'Đếm số trang rồi nhân luôn với 2 hoặc 3.'], () => {
      const N = ri(40, 400), dg = n => n < 10 ? n : n < 100 ? 9 + 2 * (n - 9) : 189 + 3 * (n - 99);
      if (Math.random() < .5) return NUM(`Để đánh số trang một cuốn sách dày ${N} trang (bắt đầu từ trang 1) cần dùng bao nhiêu chữ số?`, dg(N), N < 100 ? `Trang 1–9: 9 chữ số. Trang 10–${N}: ${N - 9} trang × 2 = ${2 * (N - 9)}. Tổng ${dg(N)}.` : `Trang 1–9: 9; trang 10–99: 180; trang 100–${N}: ${N - 99} × 3 = ${3 * (N - 99)}. Tổng ${dg(N)} chữ số.`, '', { w: [N * 2, N * 3] });
      return NUM(`Người ta dùng ${dg(N)} chữ số để đánh số trang một cuốn sách (bắt đầu từ trang 1). Hỏi cuốn sách dày bao nhiêu trang?`, N, N < 100 ? `Trang 1–9 dùng 9 chữ số. Còn ${dg(N) - 9} chữ số cho các trang có 2 chữ số: ${(dg(N) - 9) / 2} trang. Số trang: 9 + ${(dg(N) - 9) / 2} = ${N}.` : `Trang 1–99 dùng 189 chữ số. Còn ${dg(N) - 189} chữ số, mỗi trang 3 chữ số: ${N - 99} trang. Số trang: 99 + ${N - 99} = ${N}.`, '', { u: 'trang' }); }),
    H('h_phanso', 'Phân số của phần còn lại', '🍰', 4, 5, [['Tìm phần còn lại sau mỗi lần trước khi lấy phân số tiếp.', '“2/5 số còn lại” khác “2/5 số ban đầu”.'], 'Lấy phân số của số ban đầu cho mọi lần.'], () => {
      const [p1, q1] = pick([[1, 3], [1, 4], [2, 5], [1, 2]]), [p2, q2] = pick([[2, 5], [1, 3], [3, 4], [1, 2]]), x = q1 * q2 * ri(2, 12), r1 = x - x * p1 / q1, r2 = r1 - r1 * p2 / q2;
      return NUM(`Một cửa hàng có ${x} kg gạo. Ngày đầu bán ${p1}/${q1} số gạo. Ngày thứ hai bán ${p2}/${q2} số gạo còn lại. Hỏi cửa hàng còn bao nhiêu ki-lô-gam gạo?`, r2,
        `Ngày đầu bán ${x * p1 / q1} kg, còn ${r1} kg. Ngày thứ hai bán ${r1} × ${p2}/${q2} = ${r1 * p2 / q2} kg. Còn ${r2} kg.`, '', { u: 'kg', w: [x - x * p1 / q1 - x * p2 / q2] }); }),
    H('h_phantram', 'Tỉ số phần trăm hai bước', '💯', 5, 5, [['Giảm p% rồi tăng q%: lần sau tính trên giá đã giảm.', 'Giá sau = giá trước × (100 − p)% × (100 + q)%.'], 'Lấy p − q rồi tính một lần.'], () => {
      const P = 1000 * ri(10, 50) * 10, p = pick([10, 20, 25]), q = pick([10, 20]), a = P * (100 - p) / 100, b = a * (100 + q) / 100;
      return NUM(`Một chiếc áo giá ${fmt(P)} đồng. Cửa hàng giảm giá ${p}%, sau đó lại tăng giá mới thêm ${q}%. Hỏi giá cuối cùng của chiếc áo là bao nhiêu đồng?`, b,
        `Sau khi giảm: ${fmt(P)} × ${100 - p}% = ${fmt(a)} đồng. Sau khi tăng: ${fmt(a)} × ${100 + q}% = ${fmt(b)} đồng.`, '', { u: 'đồng', w: [P * (100 - p + q) / 100, a, P * (100 + q) / 100], inp: 0 }); }),
    H('h_gatho', 'Gà và thỏ theo số chân', '🐇', 4, 5, [['Giả sử tất cả là gà (hoặc thỏ), so sánh số chân với thực tế.', 'Mỗi con thỏ hơn con gà 2 chân.'], 'Chia tổng chân cho 4 hoặc 2 rồi dừng.'], () => {
      for (;;) { const r = ri(3, 30), c = ri(3, 30), d = 4 * r - 2 * c; if (d <= 0) continue; const n = r + c;
        return NUM(`Một bác nông dân nuôi ${n} con vừa gà vừa thỏ. Số chân thỏ nhiều hơn số chân gà là ${d} chân. Hỏi có bao nhiêu con thỏ?`, r,
          `Gọi số thỏ là T thì số gà là ${n} − T. Số chân thỏ hơn số chân gà: 4 × T − 2 × (${n} − T) = ${d}, tức 6 × T − ${2 * n} = ${d}. Vậy 6 × T = ${d + 2 * n}, T = ${r} con.`, '', { u: 'con', w: [c] }); } }),
    H('h_ghephinh', 'Cắt, ghép hình', '🔲', 3, 5, [['Cắt hình vuông thành 2 hình chữ nhật: tổng chu vi = chu vi hình vuông + 2 lần cạnh.', 'Vẽ hình ra để thấy các cạnh nào được tính thêm.'], 'Cho rằng tổng chu vi hai hình bằng chu vi hình ban đầu.'], g => {
      const a = ri(3, g <= 3 ? 15 : 30);
      if (Math.random() < .5) return NUM(`Một hình vuông được cắt thành hai hình chữ nhật. Tổng chu vi hai hình chữ nhật là ${6 * a} cm. Tính diện tích hình vuông ban đầu.`, a * a, `Tổng chu vi hai hình chữ nhật = chu vi hình vuông + 2 cạnh = 6 cạnh. Cạnh: ${6 * a} : 6 = ${a} cm. Diện tích: ${a} × ${a} = ${a * a} cm².`, '', { u: 'cm²', w: [Math.round(6 * a / 4) ** 2] });
      return NUM(`Ghép ${3} hình vuông bằng nhau cạnh ${a} cm thành một hình chữ nhật (xếp thành một hàng). Tính chu vi hình chữ nhật đó.`, 8 * a, `Hình chữ nhật dài ${3 * a} cm, rộng ${a} cm. Chu vi: (${3 * a} + ${a}) × 2 = ${8 * a} cm.`, '', { u: 'cm', w: [12 * a] }); }),
    H('h_demchia', 'Đếm số chia hết, số dư', '🔍', 4, 5, [['Số các số có 3 chữ số chia hết cho k = (số lớn nhất − số nhỏ nhất) : k + 1.', 'Số chia cho 2 dư 1 là số lẻ; chia 5 dư 3 có tận cùng 3 hoặc 8.'], 'Quên cộng 1 khi đếm.'], () => {
      if (Math.random() < .5) { const k = pick([3, 4, 6, 7, 9, 11, 12, 15]), lo = Math.ceil(100 / k) * k, hi = Math.floor(999 / k) * k; return NUM(`Có bao nhiêu số có ba chữ số chia hết cho ${k}?`, (hi - lo) / k + 1, `Số nhỏ nhất: ${lo}, lớn nhất: ${hi}. Số lượng: (${hi} − ${lo}) : ${k} + 1 = ${(hi - lo) / k + 1}.`, '', { w: [(hi - lo) / k] }); }
      const r5 = pick([1, 2, 3, 4]); let x = 999; while (!(x % 2 === 1 && x % 5 === r5)) x--; return NUM(`Tìm số lớn nhất có ba chữ số, chia cho 2 dư 1 và chia cho 5 dư ${r5}.`, x, `Chia 2 dư 1 nên là số lẻ; chia 5 dư ${r5} nên tận cùng là ${r5} hoặc ${r5 + 5}. Chữ số tận cùng lẻ: ${r5 % 2 ? r5 : r5 + 5}. Số lớn nhất: ${x}.`); }),
    H('h_ngay', 'Ngày, thứ qua các tháng', '📅', 3, 5, [['Một tuần 7 ngày: cách nhau 7, 14, 21… ngày thì cùng thứ.', 'Nhớ số ngày từng tháng (tháng 2 có 28 hoặc 29 ngày).'], 'Quên tháng có 31 ngày.'], () => {
      const m = ri(0, 10), d = ri(1, 28), w = ri(0, 6), add = MD[m], w2 = (w + add) % 7;
      return Q(`Trong một năm không nhuận, ngày ${d} tháng ${m + 1} là ${WD[w]}. Hỏi ngày ${d} tháng ${m + 2} năm đó là thứ mấy?`, WD[w2], sample(WD.filter((_, i) => i !== w2), 3),
        `Tháng ${m + 1} có ${add} ngày, nên từ ngày ${d}/${m + 1} đến ${d}/${m + 2} là ${add} ngày = ${Math.floor(add / 7)} tuần ${add % 7} ngày. Thứ lùi thêm ${add % 7} ngày: ${WD[w2]}.`); }),
  ];
  ADV_MATH.push(...LIST);
  if (window.ADV_MANG) ADV_MANG.push(['kho', '🔥 Thử thách khó – đề học sinh giỏi cấp huyện, tỉnh']);
})();

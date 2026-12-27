/* PandaSchool – khu Python: chặng 1–4 và phần chấm bài. Nội dung tự soạn, không chia theo lớp. Chặng 5–7, thử thách: js/pybai.js.
   Mỗi bài: L(mã, biểu tượng, tên, [đoạn lí thuyết], 'con hay nhầm', mã mẫu, {đoán kết quả}, [câu hỏi], [bài tự viết], thêm)
     P(kết quả đúng, [sai]) = câu đoán mã mẫu in ra gì; PQ(câu hỏi, đúng, [sai]) = câu đoán không so với kết quả chạy (rùa, ngẫu nhiên).
     Q(câu hỏi, mã, đúng, [sai], lời giải, {i: dữ liệu nhập, no: 1 = không so với kết quả chạy})  – đáp án 'Báo lỗi' = mã chạy ra lỗi.
     B(đề, [[dữ liệu nhập], kết quả]…, gợi ý, lời giải, {c: mã cho sẵn, n: mã bắt buộc có, nv: lời nhắc, f: hàm chấm riêng}); t = null: bài vẽ, chấm theo hình.
   Kiểm tra: node tools/pycheck.js . */
'use strict';
(() => {
  const L = (id, ic, t, r, k, c, p, q, b, x) => ({ id, ic, t, r, k, c, p, q, b, ...x });
  const P = (a, w) => ({ q: 'Con đoán xem chương trình in ra gì?', a, w, out: 1 }), PQ = (q, a, w) => ({ q, a, w });
  const Q = (q, c, a, w, e, x) => ({ q, c, a, w, e, ...x }), B = (d, t, h, s, x) => ({ d, t, h, s, ...x });
  const IN = 'Đoạn này in ra gì?';

  /* ---- chấm bài ---- */
  const norm = s => String(s).replace(/\r/g, '').split('\n').map(x => x.trimEnd()).join('\n').trimEnd();
  const bare = c => c.replace(/("""|''')[\s\S]*?\1|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, '""').replace(/#.*/g, '');
  /** dấu vân tay của hình vẽ: không phụ thuộc chỗ đặt, hướng quay, vẽ xuôi hay ngược */
  function shape(draw) {
    const m = new Map(), pts = new Map(), pt = (x, y) => { const k = Math.round(x) + ',' + Math.round(y); if (!pts.has(k)) pts.set(k, [x, y]); return k; };
    for (const d of draw) if (d.k === 'line' && Math.hypot(d.x - d.a, d.y - d.b) > .5) { const a = pt(d.a, d.b), b = pt(d.x, d.y); m.set([a, b].sort().join('|'), Math.round(Math.hypot(d.x - d.a, d.y - d.b))); }
    const V = [...pts.values()].slice(0, 160), D = []; for (let i = 0; i < V.length; i++) for (let j = 0; j < i; j++) D.push(Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1]));
    return { n: m.size, len: [...m.values()].sort((a, b) => a - b), D: D.sort((a, b) => a - b), fill: draw.filter(d => d.k === 'fill').length };
  }
  const near = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) <= 2.1);
  function check(t, code) {
    const b = bare(code); if (!b.trim()) return { ok: false, vi: 'Con chưa viết gì cả. Thử viết dòng đầu tiên nhé!' };
    if (t.n && !t.n.test(b)) return { ok: false, vi: t.nv };
    if (t.f) return t.f(code, PY);
    if (!t.t) {
      const r = PY.run(code, { eof: true }); if (r.err) return { ok: false, err: r.err }; const a = shape(r.draw), z = shape(PY.run(t.s).draw);
      if (!a.n) return { ok: false, vi: 'Rùa chưa vẽ nét nào. Con nhớ import turtle và cho rùa đi bằng turtle.forward(…).' };
      if (a.n !== z.n) return { ok: false, vi: `Hình của con có ${a.n} nét, hình cần vẽ có ${z.n} nét.` }; if (!near(a.len, z.len)) return { ok: false, vi: 'Số nét đúng rồi nhưng độ dài chưa đúng. Con xem lại số bước đi.' };
      if (!near(a.D, z.D)) return { ok: false, vi: 'Độ dài các nét đúng rồi nhưng góc quay chưa đúng. Con xem lại số độ.' }; if (a.fill < z.fill) return { ok: false, vi: 'Hình đúng rồi nhưng chưa tô màu. Con dùng begin_fill() và end_fill().' }; return { ok: true };
    }
    for (let i = 0; i < t.t.length; i++) {
      const [inp, exp] = t.t[i], r = PY.run(code, { inputs: inp, eof: true }); if (r.err) return { ok: false, err: r.err, inp, exp, got: r.text, i };
      if (norm(r.text) !== norm(exp)) { const s = x => norm(x).toLowerCase().replace(/\s+/g, ''), vi = !r.text ? 'Chương trình chưa in ra gì. Con dùng print(…) nhé.' : s(r.text) === s(exp) ? 'Gần đúng rồi! Chỉ khác chữ hoa, chữ thường, dấu cách hoặc xuống dòng.' : 'Kết quả chưa khớp.'; return { ok: false, vi, inp, exp, got: r.text, i }; }
    }
    return { ok: true, n: t.t.length };
  }

  const STAGES = [
    { id: 's1', ic: '👋', t: 'Làm quen', c: '#43a047', d: 'In chữ, tính toán, đọc lỗi', l: [
      L('p1', '💬', 'Lời chào đầu tiên', [
        '<b>Python</b> là một ngôn ngữ để ra lệnh cho máy tính. Con viết lệnh bằng chữ, máy đọc từ trên xuống dưới và làm theo từng dòng.',
        'Lệnh <code>print(…)</code> bảo máy in ra màn hình. Muốn in chữ, con đặt chữ trong dấu nháy <code>"…"</code>. In số thì không cần nháy.',
        'Dòng bắt đầu bằng dấu <code>#</code> là <b>ghi chú</b> cho người đọc, máy bỏ qua.'],
        'Viết <code>Print</code> chữ P hoa, hoặc quên dấu nháy. Python phân biệt chữ hoa và chữ thường.',
        '# Chương trình đầu tiên của em\nprint("Xin chào!")\nprint("Em là Gấu Trúc")', P('Xin chào!\nEm là Gấu Trúc', ['Em là Gấu Trúc\nXin chào!', '"Xin chào!"\n"Em là Gấu Trúc"']), [
          Q('Lệnh nào in đúng ra chữ Hà Nội?', '', 'print("Hà Nội")', ['Print("Hà Nội")', 'print(Hà Nội)'], 'print viết thường, chữ đặt trong dấu nháy.'),
          Q(IN, '# print("A")\nprint("B")', 'B', ['A\nB', 'A'], 'Dòng đầu có dấu # nên là ghi chú, máy bỏ qua.'),
          Q('Chạy đoạn này thì sao?', 'Print("Chào")', 'Báo lỗi', ['Chào', 'Không có gì xảy ra'], 'Python không biết Print (P hoa). Lệnh đúng là print.')], [
          B('In ra đúng hai dòng:<pre>Em học Python\nPython rất vui</pre>', [[[], 'Em học Python\nPython rất vui']], 'Mỗi dòng dùng một lệnh print("…").', 'print("Em học Python")\nprint("Python rất vui")'),
          B('Đoạn mã này đang bị lỗi. Con sửa để nó in ra <b>Chào buổi sáng</b>.', [[[], 'Chào buổi sáng']], 'Nhìn chữ cái đầu của lệnh và dấu nháy ở cuối.', 'print("Chào buổi sáng")', { c: 'Print("Chào buổi sáng)' })]),
      L('p2', '🎨', 'Vẽ hình bằng chữ', [
        'Dấu <code>*</code> đặt giữa chữ và số nghĩa là <b>lặp lại</b>: <code>"ha" * 3</code> cho <code>hahaha</code>.',
        'Dấu <code>+</code> <b>nối</b> hai chuỗi chữ: <code>"Gấu" + "Trúc"</code> cho <code>GấuTrúc</code>.',
        'Trong ngoặc của print, ngăn nhiều thứ bằng dấu phẩy thì máy tự chèn một dấu cách: <code>print("Tuổi:", 9)</code> cho <code>Tuổi: 9</code>.'],
        'Dấu <code>+</code> không tự thêm dấu cách. Muốn có dấu cách thì phải viết nó trong dấu nháy.',
        'print("*")\nprint("*" * 2)\nprint("*" * 3)', P('*\n**\n***', ['***\n***\n***', '*\n* 2\n* 3']), [
          Q(IN, 'print("la" * 3)', 'lalala', ['la 3', 'la la la'], 'Lặp chữ la 3 lần, không có dấu cách.'),
          Q(IN, 'print("Gấu" + "Trúc")', 'GấuTrúc', ['Gấu Trúc', 'Gấu + Trúc'], 'Dấu + nối liền hai chuỗi, không thêm dấu cách.'),
          Q(IN, 'print("Có", 5, "quả táo")', 'Có 5 quả táo', ['Có5quả táo', 'Có, 5, quả táo'], 'Dấu phẩy trong print tự thêm một dấu cách.')], [
          B('Dùng dấu * để in một hàng rào gồm <b>20</b> dấu <code>#</code> trên một dòng.', [[[], '#'.repeat(20)]], 'print("#" * …)', 'print("#" * 20)', { n: /\*/, nv: 'Con thử dùng dấu * để lặp, đừng gõ tay 20 lần nhé.' }),
          B('In ra cái cây:<pre>  *\n ***\n*****\n  |</pre>Dòng đầu có 2 dấu cách ở trước.', [[[], '  *\n ***\n*****\n  |']], 'Dấu cách cũng là một kí tự, viết luôn trong dấu nháy: print("  *")', 'print("  *")\nprint(" ***")\nprint("*****")\nprint("  |")')]),
      L('p3', '🧮', 'Python làm toán', [
        'Phép tính trong Python: cộng <code>+</code>, trừ <code>-</code>, nhân <code>*</code>, chia <code>/</code>. Nhân chia trước, cộng trừ sau, trong ngoặc làm trước như con học ở trường.',
        '<code>//</code> là chia lấy <b>thương nguyên</b>, <code>%</code> là lấy <b>số dư</b>. Ví dụ 17 chia 5 được 3 dư 2: <code>17 // 5</code> là 3, <code>17 % 5</code> là 2.',
        '<code>**</code> là lũy thừa: <code>2 ** 3</code> nghĩa là 2 × 2 × 2 = 8.'],
        'Phép <code>/</code> luôn cho số có dấu chấm: <code>6 / 2</code> ra <code>3.0</code>, không phải 3. Và <code>print("2 + 3")</code> in nguyên chữ, không tính.',
        'print(2 + 3 * 4)\nprint(17 // 5)\nprint(17 % 5)', P('14\n3\n2', ['20\n3\n2', '14\n3.4\n2']), [
          Q(IN, 'print("2 + 3")', '2 + 3', ['5', 'Báo lỗi'], 'Nằm trong dấu nháy thì là chữ, máy không tính.'),
          Q(IN, 'print(10 / 2)', '5.0', ['5', '5,0'], 'Phép / luôn cho số thực, có phần .0.'),
          Q(IN, 'print(23 % 4)', '3', ['5', '5.75'], '23 = 4 × 5 + 3, số dư là 3.')], [
          B('Có 100 cái kẹo chia đều cho 7 bạn. In ra <b>hai dòng</b>: dòng đầu là số kẹo mỗi bạn được, dòng sau là số kẹo còn dư.', [[[], '14\n2']], 'Dùng // để lấy thương, % để lấy số dư.', 'print(100 // 7)\nprint(100 % 7)', { n: /\/\/[\s\S]*%|%[\s\S]*\/\//, nv: 'Con để máy tính giúp: dùng cả // và % nhé.' }),
          B('Hình chữ nhật dài 25 cm, rộng 18 cm. In ra <b>chu vi</b> rồi <b>diện tích</b>, mỗi số một dòng.', [[[], '86\n450']], 'Chu vi = (dài + rộng) × 2. Nhớ dấu ngoặc.', 'print((25 + 18) * 2)\nprint(25 * 18)', { n: /\*/, nv: 'Con viết phép tính để máy tính giúp nhé.' })]),
      L('p4', '🔍', 'Thám tử bắt lỗi', [
        'Ai viết chương trình cũng gặp lỗi, kể cả người giỏi. Lỗi giúp con biết phải sửa ở đâu.',
        'Khi báo lỗi, máy cho biết <b>dòng số mấy</b> và <b>tên lỗi</b>. Con nhìn dòng đó trước, nếu dòng đó đúng thì xem dòng ngay phía trên.',
        '<ul><li><code>SyntaxError</code>: viết sai quy tắc (thiếu ngoặc, thiếu nháy).</li><li><code>NameError</code>: dùng một tên máy không biết.</li><li><code>TypeError</code>: trộn lẫn hai loại khác nhau, như chữ + số.</li><li><code>IndentationError</code>: thụt lề sai.</li></ul>'],
        'Thấy lỗi là xóa hết làm lại. Con chỉ cần đọc số dòng rồi sửa đúng chỗ đó.',
        'print("Dòng 1")\nprint("Dòng 2")\nprint(Dòng3)', PQ('Chương trình sẽ thế nào?', 'In hai dòng đầu rồi báo lỗi ở dòng 3', ['In đủ ba dòng', 'Báo lỗi ngay, không in gì']), [
          Q('Đoạn này sai ở đâu?', 'print("Chào bạn"', 'Thiếu dấu đóng ngoặc )', ['Thiếu dấu nháy', 'Thiếu dấu chấm'], 'Mở ngoặc ( thì phải có dấu ) để đóng.', { no: 1 }),
          Q('Lỗi nào sẽ xuất hiện?', 'print("Tuổi: " + 9)', 'TypeError', ['NameError', 'IndentationError'], 'Không nối chữ với số bằng dấu + được: khác loại nên là TypeError.', { no: 1 }),
          Q('Máy báo lỗi ở dòng 5 nhưng dòng 5 trông vẫn đúng. Con nên làm gì?', '', 'Xem thêm dòng 4, có thể thiếu ngoặc hoặc nháy', ['Xóa hết viết lại', 'Bấm chạy nhiều lần'], 'Quên đóng ngoặc ở dòng trên làm máy báo lỗi ở dòng dưới.')], [
          B('Sửa 3 lỗi để chương trình in ra:<pre>Con mèo\nCon chó\nCon gà</pre>', [[[], 'Con mèo\nCon chó\nCon gà']], 'Mỗi dòng có một lỗi: ngoặc, nháy, tên lệnh.', 'print("Con mèo")\nprint("Con chó")\nprint("Con gà")', { c: 'print("Con mèo"\nprint(Con chó")\nprnt("Con gà")' }),
          B('Sửa để chương trình in ra <b>Em 9 tuổi</b>.', [[[], 'Em 9 tuổi']], 'Dùng dấu phẩy thay cho dấu + thì trộn chữ và số được.', 'print("Em", 9, "tuổi")', { c: 'print("Em " + 9 + " tuổi")' })], { bug: 1 }),
    ] },
    { id: 's2', ic: '🐢', t: 'Rùa vẽ tranh', c: '#00897b', d: 'Điều khiển chú rùa vẽ hình, làm quen vòng lặp', l: [
      L('t1', '🐢', 'Rùa đi và quay', [
        'Python có sẵn một chú rùa mang bút. Dòng <code>import turtle</code> gọi rùa ra. Rùa đi đến đâu vẽ nét đến đó.',
        '<code>turtle.forward(100)</code>: đi thẳng 100 bước. <code>turtle.left(90)</code>: quay trái 90 độ. <code>turtle.right(90)</code>: quay phải 90 độ.',
        'Lúc đầu rùa đứng giữa màn hình và nhìn sang <b>phải</b>.'],
        'Lệnh quay chỉ làm rùa đổi hướng, <b>không</b> vẽ gì. Phải có thêm forward thì mới ra nét.',
        'import turtle\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)', PQ('Rùa vẽ ra hình gì?', 'Hai nét tạo thành góc vuông', ['Một đường thẳng dài 200 bước', 'Một hình vuông']), [
          Q('Lệnh nào cho rùa quay phải?', '', 'turtle.right(90)', ['turtle.left(90)', 'turtle.forward(90)'], 'right là bên phải, left là bên trái.'),
          Q('Rùa đang nhìn sang phải. Sau lệnh này rùa nhìn đi đâu?', 'turtle.left(90)', 'Lên trên', ['Xuống dưới', 'Sang trái'], 'Quay trái 90 độ từ hướng phải là hướng lên trên.', { no: 1 }),
          Q('Quay một vòng tròn về lại hướng cũ là bao nhiêu độ?', '', '360', ['180', '90'], 'Một vòng đầy đủ là 360 độ.')], [
          B('Vẽ <b>hình vuông</b> cạnh 100 bước.', null, 'Lặp lại 4 lần: đi 100 bước rồi quay 90 độ.', 'import turtle\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)', { c: 'import turtle\n' }),
          B('Vẽ <b>hình chữ nhật</b> dài 150 bước, rộng 80 bước.', null, 'Đi 150, quay, đi 80, quay, rồi làm lại lần nữa.', 'import turtle\nturtle.forward(150)\nturtle.left(90)\nturtle.forward(80)\nturtle.left(90)\nturtle.forward(150)\nturtle.left(90)\nturtle.forward(80)', { c: 'import turtle\n' })]),
      L('t2', '🖍️', 'Bút màu, nhấc bút', [
        '<code>turtle.color("red")</code> đổi màu bút. Tên màu viết bằng tiếng Anh: red đỏ, blue xanh dương, green xanh lá, yellow vàng, orange cam, purple tím, pink hồng, black đen.',
        '<code>turtle.pensize(5)</code> làm nét to hơn. <code>turtle.penup()</code> nhấc bút lên để đi mà không vẽ, <code>turtle.pendown()</code> đặt bút xuống để vẽ tiếp.',
        '<code>turtle.goto(x, y)</code> đưa rùa tới một điểm. Giữa màn hình là <code>(0, 0)</code>, x lớn hơn thì sang phải, y lớn hơn thì lên trên.'],
        'Nhấc bút rồi quên đặt xuống: các nét sau sẽ không hiện ra.',
        'import turtle\nturtle.pensize(5)\nturtle.color("red")\nturtle.forward(60)\nturtle.penup()\nturtle.forward(40)\nturtle.pendown()\nturtle.color("blue")\nturtle.forward(60)', PQ('Rùa vẽ ra gì?', 'Nét đỏ, khoảng trống, rồi nét xanh', ['Một nét liền đỏ rồi xanh', 'Chỉ có một nét đỏ']), [
          Q('Muốn rùa đi mà không vẽ thì dùng lệnh nào?', '', 'turtle.penup()', ['turtle.pendown()', 'turtle.pensize(0)'], 'penup là nhấc bút lên.'),
          Q('turtle.color("green") cho bút màu gì?', '', 'Xanh lá cây', ['Xanh dương', 'Vàng'], 'green là xanh lá, blue là xanh dương.'),
          Q('Điểm nào nằm phía trên, giữa màn hình?', '', '(0, 100)', ['(100, 0)', '(0, -100)'], 'x = 0 là ở giữa, y = 100 là lên trên 100 bước.')], [
          B('Vẽ <b>hai đoạn thẳng</b> nằm ngang, mỗi đoạn 80 bước, cách nhau một khoảng trống 40 bước trên cùng một đường.', null, 'Đi 80, nhấc bút, đi 40, đặt bút, đi 80.', 'import turtle\nturtle.forward(80)\nturtle.penup()\nturtle.forward(40)\nturtle.pendown()\nturtle.forward(80)', { c: 'import turtle\n' }),
          B('Vẽ <b>dấu cộng</b>: một nét ngang dài 100 và một nét dọc dài 100 cắt nhau ở chính giữa. Mỗi nét vẽ một lần.', null, 'Dùng penup và goto để tới đầu nét: goto(-50, 0) rồi vẽ tới goto(50, 0). Làm tương tự với (0, -50) và (0, 50).', 'import turtle\nturtle.penup()\nturtle.goto(-50, 0)\nturtle.pendown()\nturtle.goto(50, 0)\nturtle.penup()\nturtle.goto(0, -50)\nturtle.pendown()\nturtle.goto(0, 50)', { c: 'import turtle\n' })]),
      L('t3', '🔁', 'Vòng lặp for', [
        'Hình vuông phải viết 4 lần giống nhau, thật mỏi tay! <b>Vòng lặp</b> bảo máy làm lại nhiều lần.',
        '<code>for i in range(4):</code> nghĩa là làm 4 lần. Các dòng cần lặp phải <b>thụt vào 4 dấu cách</b> (phím Tab).',
        'Hết phần thụt lề là hết phần lặp.'],
        'Quên dấu hai chấm <code>:</code> ở cuối dòng for, hoặc quên thụt lề các dòng bên trong.',
        'import turtle\nfor i in range(4):\n    turtle.forward(100)\n    turtle.left(90)', PQ('Rùa vẽ ra hình gì?', 'Hình vuông', ['Bốn đường thẳng nối tiếp nhau', 'Hình tam giác']), [
          Q('Chữ Chào được in mấy lần?', 'for i in range(3):\n    print("Chào")', 'Chào\nChào\nChào', ['Chào', 'Chào\nChào'], 'range(3) lặp 3 lần.'),
          Q(IN, 'for i in range(2):\n    print("A")\nprint("B")', 'A\nA\nB', ['A\nB\nA\nB', 'A\nB'], 'Dòng print("B") không thụt lề nên nằm ngoài vòng lặp, chỉ chạy một lần.'),
          Q('Chạy đoạn này thì sao?', 'for i in range(3):\nprint("Chào")', 'Báo lỗi', ['In Chào 3 lần', 'In Chào 1 lần'], 'Dòng print phải thụt vào 4 dấu cách.')], [
          B('Dùng vòng lặp vẽ <b>tam giác đều</b> cạnh 120 bước. Ở mỗi đỉnh rùa quay 120 độ.', null, 'for i in range(3): đi 120 rồi quay 120.', 'import turtle\nfor i in range(3):\n    turtle.forward(120)\n    turtle.left(120)', { c: 'import turtle\n', n: /\bfor\b/, nv: 'Bài này con dùng vòng lặp for nhé.' }),
          B('Dùng vòng lặp vẽ <b>đường nét đứt</b> gồm 5 nét, mỗi nét 20 bước, cách nhau 20 bước.', null, 'Trong vòng lặp: vẽ 20, nhấc bút, đi 20, đặt bút.', 'import turtle\nfor i in range(5):\n    turtle.forward(20)\n    turtle.penup()\n    turtle.forward(20)\n    turtle.pendown()', { c: 'import turtle\n', n: /\bfor\b/, nv: 'Bài này con dùng vòng lặp for nhé.' })]),
      L('t4', '⭐', 'Đa giác và ngôi sao', [
        'Đi hết một hình khép kín, rùa quay đủ một vòng 360 độ. Vậy hình có n cạnh bằng nhau thì mỗi lần quay <code>360 / n</code> độ.',
        'Lục giác (6 cạnh): <code>360 / 6 = 60</code> độ. Bát giác (8 cạnh): 45 độ.',
        'Ngôi sao 5 cánh đặc biệt hơn: rùa quay <b>hai vòng</b> (720 độ) cho 5 lần, mỗi lần 144 độ.'],
        'Nhầm góc quay của rùa với góc trong của hình. Tam giác đều có góc 60 độ nhưng rùa phải quay 120 độ.',
        'import turtle\nn = 6\nfor i in range(n):\n    turtle.forward(70)\n    turtle.left(360 / n)', PQ('Rùa vẽ ra hình gì?', 'Hình có 6 cạnh bằng nhau', ['Ngôi sao 6 cánh', 'Hình có 5 cạnh']), [
          Q('Vẽ hình 8 cạnh đều, mỗi lần quay bao nhiêu độ?', '', '45', ['80', '60'], '360 : 8 = 45.'),
          Q('Muốn vẽ hình 5 cạnh đều thì thay số nào vào dấu chấm hỏi?', 'for i in range(5):\n    turtle.forward(80)\n    turtle.left(?)', '72', ['50', '144'], '360 : 5 = 72. Nếu quay 144 thì ra ngôi sao.', { no: 1 }),
          Q('Vẽ hình 100 cạnh rất ngắn thì trông giống hình gì?', '', 'Hình tròn', ['Hình vuông', 'Ngôi sao'], 'Càng nhiều cạnh ngắn, hình càng tròn.')], [
          B('Vẽ <b>ngôi sao 5 cánh</b>, mỗi nét 150 bước, mỗi lần quay 144 độ.', null, 'Lặp 5 lần: đi 150, quay phải 144.', 'import turtle\nfor i in range(5):\n    turtle.forward(150)\n    turtle.right(144)', { c: 'import turtle\n', n: /\bfor\b/, nv: 'Bài này con dùng vòng lặp for nhé.' }),
          B('Vẽ <b>hình 8 cạnh đều</b> (bát giác), mỗi cạnh 50 bước.', null, 'Lặp 8 lần, mỗi lần quay 360 / 8 độ.', 'import turtle\nfor i in range(8):\n    turtle.forward(50)\n    turtle.left(45)', { c: 'import turtle\n', n: /\bfor\b/, nv: 'Bài này con dùng vòng lặp for nhé.' })]),
      L('t5', '🌸', 'Tô màu, hình tròn, bông hoa', [
        'Tô màu hình khép kín: đặt <code>turtle.begin_fill()</code> trước khi vẽ và <code>turtle.end_fill()</code> sau khi vẽ xong.',
        '<code>turtle.color("red", "yellow")</code>: màu thứ nhất là nét viền, màu thứ hai là màu tô.',
        '<code>turtle.circle(50)</code> vẽ hình tròn bán kính 50. <code>turtle.dot(20, "blue")</code> chấm một chấm tròn.',
        'Đặt vòng lặp vẽ hình trong một vòng lặp khác và xoay dần, con được hoa văn rất đẹp.'],
        'Quên <code>end_fill()</code> thì hình không được tô.',
        'import turtle\nturtle.speed(0)\nturtle.color("deeppink")\nfor i in range(12):\n    turtle.circle(50)\n    turtle.left(30)', PQ('Rùa vẽ ra gì?', 'Bông hoa gồm 12 hình tròn', ['Một hình tròn rất đậm', '12 hình tròn xếp thành hàng ngang']), [
          Q('Lệnh nào đặt trước khi vẽ hình để tô màu?', '', 'turtle.begin_fill()', ['turtle.end_fill()', 'turtle.fill()'], 'begin là bắt đầu, end là kết thúc.'),
          Q('turtle.circle(50) vẽ hình tròn có đường kính bao nhiêu?', '', '100', ['50', '25'], '50 là bán kính, đường kính gấp đôi là 100.'),
          Q('Vòng lặp ở mã mẫu lặp 12 lần, mỗi lần quay 30 độ. Tổng cộng quay bao nhiêu độ?', '', '360', ['42', '180'], '12 × 30 = 360, vừa đủ một vòng nên hoa tròn đều.')], [
          B('Vẽ <b>hình vuông</b> cạnh 100 và <b>tô màu</b> con thích.', null, 'begin_fill() → vòng lặp vẽ hình vuông → end_fill().', 'import turtle\nturtle.color("orange")\nturtle.begin_fill()\nfor i in range(4):\n    turtle.forward(100)\n    turtle.left(90)\nturtle.end_fill()', { c: 'import turtle\n', n: /begin_fill[\s\S]*end_fill/, nv: 'Con nhớ dùng begin_fill() trước và end_fill() sau.' }),
          B('Vẽ <b>chong chóng</b> gồm 6 hình vuông cạnh 60, mỗi hình vuông xoay thêm 60 độ so với hình trước.', null, 'Vòng lặp ngoài chạy 6 lần. Bên trong: một vòng lặp vẽ hình vuông, sau đó quay 60 độ.', 'import turtle\nfor i in range(6):\n    for j in range(4):\n        turtle.forward(60)\n        turtle.left(90)\n    turtle.left(60)', { c: 'import turtle\n', n: /\bfor\b/, nv: 'Bài này con dùng vòng lặp for nhé.' })]),
    ] },
    { id: 's3', ic: '📦', t: 'Biến và nhập dữ liệu', c: '#1e88e5', d: 'Cho máy ghi nhớ và trò chuyện với người dùng', l: [
      L('v1', '📦', 'Biến: chiếc hộp có tên', [
        '<b>Biến</b> giống chiếc hộp có dán nhãn, dùng để cất giá trị. <code>tuoi = 9</code> nghĩa là cất số 9 vào hộp tên <code>tuoi</code>.',
        'Dấu <code>=</code> ở đây là <b>cất vào</b>, không phải “bằng nhau”. Máy tính vế phải trước rồi cất vào vế trái.',
        'Vì thế <code>diem = diem + 1</code> có nghĩa: lấy điểm cũ cộng 1 rồi cất lại. Viết gọn: <code>diem += 1</code>.',
        'Tên biến nên viết không dấu, không có dấu cách, không bắt đầu bằng số. Nhiều chữ thì nối bằng gạch dưới: <code>so_keo</code>.'],
        'Viết <code>print("tuoi")</code> sẽ in ra chữ tuoi. Muốn in giá trị trong hộp thì bỏ dấu nháy: <code>print(tuoi)</code>.',
        'keo = 5\nkeo = keo + 3\nprint(keo)\nprint("keo")', P('8\nkeo', ['8\n8', '5\nkeo']), [
          Q(IN, 'a = 2\nb = a\na = 7\nprint(b)', '2', ['7', 'a'], 'b nhận giá trị của a lúc đó là 2. Sau này a đổi thì b không đổi theo.'),
          Q('Tên biến nào đúng?', '', 'so_hoc_sinh', ['2banh', 'so hoc sinh'], 'Tên biến không bắt đầu bằng số và không có dấu cách.'),
          Q(IN, 'x = 10\nx -= 4\nx *= 2\nprint(x)', '12', ['16', '2'], '10 − 4 = 6, rồi 6 × 2 = 12.')], [
          B('Tạo biến <code>dai = 12</code>, <code>rong = 7</code>, rồi dùng hai biến đó để in ra <b>diện tích</b> hình chữ nhật.', [[[], '84']], 'dien_tich = dai * rong', 'dai = 12\nrong = 7\nprint(dai * rong)', { n: /dai\s*\*\s*rong|rong\s*\*\s*dai/, nv: 'Con dùng hai biến dai và rong trong phép nhân nhé.' }),
          B('Biến <code>a</code> đang là 3, <code>b</code> đang là 8. Viết thêm để <b>đổi chỗ</b> giá trị của hai biến (không sửa dòng cho sẵn, không gõ lại số 3 và 8).', [[[], '8 3']], 'Dùng một hộp thứ ba: tam = a, rồi a = b, rồi b = tam. Python còn cho viết gọn: a, b = b, a', 'a = 3\nb = 8\ntam = a\na = b\nb = tam\nprint(a, b)', { c: 'a = 3\nb = 8\n# viết thêm ở đây\n\nprint(a, b)', n: /(=\s*a\b[\s\S]*=\s*b\b|=\s*b\b[\s\S]*=\s*a\b|=\s*b\s*,\s*a\b)/, nv: 'Con đổi chỗ bằng cách gán biến này cho biến kia nhé.' })]),
      L('v2', '⌨️', 'input: hỏi người dùng', [
        '<code>input("Tên em là gì? ")</code> hiện câu hỏi và chờ người dùng gõ câu trả lời.',
        'Cất câu trả lời vào biến để dùng sau: <code>ten = input("Tên em là gì? ")</code>.',
        'Khi bấm Chạy, ô nhập sẽ hiện ngay dưới màn hình kết quả. Con gõ rồi bấm Enter.'],
        'Quên cất vào biến: viết mỗi <code>input()</code> thì máy hỏi xong rồi quên luôn.',
        'ten = input("Tên em là gì? ")\nprint("Xin chào", ten)', PQ('Nếu gõ An thì máy in ra gì?', 'Xin chào An', ['Xin chào ten', 'Xin chào "An"']), [
          Q('Nếu gõ <b>mèo</b> thì in ra gì?', 'con_vat = input()\nprint("con", con_vat, con_vat)', 'con mèo mèo', ['con con_vat con_vat', 'con mèo'], 'Biến con_vat đang giữ chữ mèo, in hai lần.', { i: ['mèo'] }),
          Q('Dòng nào cất câu trả lời vào biến mon?', '', 'mon = input("Món em thích? ")', ['input("Món em thích? ") = mon', 'mon(input)'], 'Tên biến ở bên trái dấu =.'),
          Q('Nếu gõ <b>5</b> thì in ra gì?', 'x = input()\nprint(x * 3)', '555', ['15', '5 5 5'], 'input luôn trả về chữ, nên "5" * 3 là lặp chữ 5 ba lần.', { i: ['5'] })], [
          B('Hỏi tên người dùng, rồi in ra <b>Chúc … học giỏi!</b><br>Ví dụ nhập <code>Lan</code> thì in <code>Chúc Lan học giỏi!</code>', [[['Lan'], 'Chúc Lan học giỏi!'], [['Minh'], 'Chúc Minh học giỏi!']], 'ten = input() rồi print("Chúc", ten, "học giỏi!")', 'ten = input("Tên bạn? ")\nprint("Chúc", ten, "học giỏi!")'),
          B('Nhập lần lượt <b>tên con vật</b> rồi <b>tiếng kêu</b>. In theo mẫu: nhập <code>mèo</code>, <code>meo</code> thì in <code>Con mèo kêu meo meo</code>', [[['mèo', 'meo'], 'Con mèo kêu meo meo'], [['vịt', 'cạp'], 'Con vịt kêu cạp cạp']], 'Dùng input() hai lần, cất vào hai biến.', 'con = input()\nkeu = input()\nprint("Con", con, "kêu", keu, keu)')], { i: ['An'] }),
      L('v3', '🔢', 'Nhập số với int()', [
        '<code>input()</code> luôn trả về <b>chữ</b>, dù con gõ số. Muốn tính toán, phải đổi sang số.',
        '<code>int("12")</code> đổi thành số nguyên 12. <code>float("3.5")</code> đổi thành số thập phân. Python dùng <b>dấu chấm</b>, không dùng dấu phẩy.',
        'Hay viết gọn trong một dòng: <code>n = int(input("Nhập n: "))</code>. Nhớ đóng đủ <b>hai</b> dấu ngoặc.',
        'Chiều ngược lại, <code>str(12)</code> đổi số thành chữ "12".'],
        'Quên <code>int</code>: <code>"3" + "4"</code> cho <code>34</code> chứ không phải 7.',
        'a = int(input("Số thứ nhất: "))\nb = int(input("Số thứ hai: "))\nprint("Tổng là", a + b)', PQ('Nhập 3 và 4, máy in ra gì?', 'Tổng là 7', ['Tổng là 34', 'Tổng là a + b']), [
          Q('Nhập 3 rồi 4 thì in ra gì?', 'a = input()\nb = input()\nprint(a + b)', '34', ['7', 'Báo lỗi'], 'Chưa đổi sang số nên dấu + nối hai chữ lại.', { i: ['3', '4'] }),
          Q(IN, 'print(int("7") + 1)', '8', ['71', 'Báo lỗi'], 'int("7") là số 7, cộng 1 được 8.'),
          Q('Chạy đoạn này thì sao?', 'print(int("ba"))', 'Báo lỗi', ['3', 'ba'], 'Chữ “ba” không đổi thành số được: ValueError.')], [
          B('Nhập một số nguyên, in ra <b>gấp đôi</b> số đó.', [[['7'], '14'], [['25'], '50'], [['0'], '0']], 'n = int(input()) rồi print(n * 2)', 'n = int(input())\nprint(n * 2)'),
          B('Nhập <b>cạnh</b> hình vuông. In ra chu vi ở dòng 1, diện tích ở dòng 2.', [[['5'], '20\n25'], [['12'], '48\n144']], 'Chu vi = cạnh × 4, diện tích = cạnh × cạnh.', 'a = int(input())\nprint(a * 4)\nprint(a * a)')], { i: ['3', '4'] }),
      L('v4', '🧵', 'f-string: ghép chữ và số', [
        'Đặt chữ <code>f</code> trước dấu nháy, rồi viết biến trong ngoặc nhọn: <code>f"Em {tuoi} tuổi"</code>. Máy thay <code>{tuoi}</code> bằng giá trị thật.',
        'Trong ngoặc nhọn có thể viết cả phép tính: <code>f"Sang năm em {tuoi + 1} tuổi"</code>.',
        'Làm tròn số thập phân: <code>f"{x:.2f}"</code> giữ 2 chữ số sau dấu chấm.'],
        'Quên chữ <code>f</code> ở đầu thì máy in nguyên <code>{tuoi}</code>.',
        'ten = "Bo"\ntuoi = 9\nprint(f"{ten} {tuoi} tuổi, sang năm {tuoi + 1} tuổi")', P('Bo 9 tuổi, sang năm 10 tuổi', ['{ten} {tuoi} tuổi, sang năm {tuoi + 1} tuổi', 'Bo 9 tuổi, sang năm 9 + 1 tuổi']), [
          Q(IN, 'x = 4\nprint("x = {x}")', 'x = {x}', ['x = 4', '4 = 4'], 'Thiếu chữ f nên máy in nguyên văn.'),
          Q(IN, 'x = 4\nprint(f"{x} x {x} = {x * x}")', '4 x 4 = 16', ['x x x = 16', '{4} x {4} = {16}'], 'Phần trong { } được tính, phần ngoài giữ nguyên.'),
          Q(IN, 'print(f"{10 / 3:.2f}")', '3.33', ['3.3333333', '3'], '.2f nghĩa là lấy 2 chữ số sau dấu chấm.')], [
          B('Nhập tên và số tuổi. In theo mẫu: nhập <code>Mai</code>, <code>10</code> thì in <code>Mai 10 tuổi.</code> (có dấu chấm sát chữ tuổi)', [[['Mai', '10'], 'Mai 10 tuổi.'], [['Tí', '8'], 'Tí 8 tuổi.']], 'print(f"{ten} {tuoi} tuổi.")', 'ten = input()\ntuoi = input()\nprint(f"{ten} {tuoi} tuổi.")'),
          B('Một quyển vở giá 8000 đồng. Nhập số quyển, in theo mẫu: nhập <code>3</code> thì in <code>3 quyển hết 24000 đồng</code>', [[['3'], '3 quyển hết 24000 đồng'], [['10'], '10 quyển hết 80000 đồng']], 'f"{n} quyển hết {n * 8000} đồng"', 'n = int(input())\nprint(f"{n} quyển hết {n * 8000} đồng")')]),
      L('v5', '🎲', 'Số ngẫu nhiên', [
        '<code>import random</code> gọi thư viện ngẫu nhiên. <code>random.randint(1, 6)</code> cho một số bất kì từ 1 đến 6, <b>kể cả</b> 1 và 6, giống như tung xúc xắc.',
        '<code>random.choice(["kéo", "búa", "bao"])</code> chọn bừa một món trong danh sách.',
        'Mỗi lần chạy, kết quả có thể khác nhau.'],
        'Quên dòng <code>import random</code> ở đầu chương trình.',
        'import random\na = random.randint(1, 6)\nb = random.randint(1, 6)\nprint(f"Xúc xắc: {a} và {b}")\nprint("Tổng:", a + b)', PQ('Tổng hai xúc xắc có thể là số nào?', 'Từ 2 đến 12', ['Từ 1 đến 6', 'Từ 0 đến 12']), [
          Q('random.randint(1, 3) có thể cho những số nào?', '', '1, 2, 3', ['1, 2', '0, 1, 2, 3'], 'randint lấy cả hai đầu.'),
          Q('Muốn chọn bừa tên một bạn trong danh sách ds thì viết gì?', '', 'random.choice(ds)', ['random.randint(ds)', 'choice.random(ds)'], 'choice nghĩa là chọn.'),
          Q('Tung đồng xu: 0 là sấp, 1 là ngửa. Viết thế nào?', '', 'random.randint(0, 1)', ['random.randint(1, 2, 0)', 'random.randint(0, 2)'], 'Chỉ có hai khả năng 0 và 1.')], [
          B('Làm <b>xúc xắc 20 mặt</b>: mỗi lần chạy in ra một số ngẫu nhiên từ 1 đến 20.', null, 'import random rồi print(random.randint(1, 20))', 'import random\nprint(random.randint(1, 20))', { n: /randint|randrange|choice/, nv: 'Con dùng random.randint nhé.', f: (c, PY) => { const S = new Set(); for (let s = 1; s <= 400; s++) { const r = PY.run(c, { seed: s * 7919, eof: true }); if (r.err) return { ok: false, err: r.err }; const x = r.text.trim(); if (!/^\d+$/.test(x)) return { ok: false, vi: 'Con chỉ in ra đúng một số thôi nhé.', got: r.text }; if (+x < 1 || +x > 20) return { ok: false, vi: `Có lần ra số ${x}, ngoài khoảng 1 đến 20.` }; S.add(x); } return S.size === 20 ? { ok: true } : { ok: false, vi: `Chạy thử 400 lần chỉ thấy ${S.size} số khác nhau. Phải đủ 20 số từ 1 đến 20.` }; } }),
          B('Máy chơi <b>oẳn tù tì</b>: mỗi lần chạy in ra bừa một trong ba chữ <code>kéo</code>, <code>búa</code>, <code>bao</code>.', null, 'random.choice(["kéo", "búa", "bao"])', 'import random\nprint(random.choice(["kéo", "búa", "bao"]))', { f: (c, PY) => { const S = new Set(); for (let s = 1; s <= 60; s++) { const r = PY.run(c, { seed: s * 7919, eof: true }); if (r.err) return { ok: false, err: r.err }; const x = r.text.trim(); if (!['kéo', 'búa', 'bao'].includes(x)) return { ok: false, vi: 'Mỗi lần chỉ in một chữ: kéo, búa hoặc bao.', got: r.text }; S.add(x); } return S.size === 3 ? { ok: true } : { ok: false, vi: 'Chạy thử nhiều lần mà chưa thấy đủ cả ba chữ.' }; } })]),
    ] },
    { id: 's4', ic: '🚦', t: 'Máy biết quyết định', c: '#fb8c00', d: 'So sánh, if, elif, else', l: [
      L('i1', '⚖️', 'Đúng hay sai?', [
        'Máy trả lời câu hỏi so sánh bằng <code>True</code> (đúng) hoặc <code>False</code> (sai).',
        'Các dấu so sánh: <code>&gt;</code> lớn hơn, <code>&lt;</code> bé hơn, <code>&gt;=</code> lớn hơn hoặc bằng, <code>&lt;=</code> bé hơn hoặc bằng, <code>==</code> bằng nhau, <code>!=</code> khác nhau.',
        'Số chẵn thì chia 2 dư 0, nên <code>n % 2 == 0</code> là cách hỏi “n có chẵn không?”.'],
        'Một dấu <code>=</code> là cất vào biến. <b>Hai</b> dấu <code>==</code> mới là hỏi bằng nhau.',
        'print(5 > 3)\nprint(5 == 6)\nprint(10 % 2 == 0)', P('True\nFalse\nTrue', ['True\nTrue\nTrue', 'đúng\nsai\nđúng']), [
          Q(IN, 'print(7 >= 7)', 'True', ['False', '7'], '>= là lớn hơn hoặc bằng, 7 bằng 7 nên đúng.'),
          Q(IN, 'print("Mèo" == "mèo")', 'False', ['True', 'Báo lỗi'], 'Chữ hoa và chữ thường là khác nhau.'),
          Q('Muốn hỏi “x có khác 0 không?” thì viết thế nào?', '', 'x != 0', ['x =! 0', 'x <> 0'], '!= đọc là “khác”.')], [
          B('Nhập một số nguyên, in <code>True</code> nếu số đó <b>chia hết cho 5</b>, ngược lại in <code>False</code>.', [[['15'], 'True'], [['12'], 'False'], [['0'], 'True']], 'print(n % 5 == 0)', 'n = int(input())\nprint(n % 5 == 0)'),
          B('Nhập hai số nguyên, mỗi số một dòng. In <code>True</code> nếu số thứ nhất <b>lớn hơn</b> số thứ hai, ngược lại in <code>False</code>.', [[['9', '10'], 'False'], [['10', '9'], 'True'], [['4', '4'], 'False']], 'Nhớ đổi sang int trước khi so sánh, vì chữ "9" lại lớn hơn chữ "10".', 'a = int(input())\nb = int(input())\nprint(a > b)')]),
      L('i2', '🚦', 'if: nếu … thì', [
        '<code>if điều_kiện:</code> nghĩa là “nếu đúng thì làm các dòng thụt vào bên dưới”. Nếu sai thì bỏ qua.',
        'Giống vòng for: cuối dòng có dấu <code>:</code> và các dòng bên trong thụt vào 4 dấu cách.'],
        'Viết <code>if x = 5:</code> là lỗi. So sánh phải dùng <code>==</code>.',
        'diem = 9\nif diem >= 8:\n    print("Giỏi quá!")\nif diem == 10:\n    print("Tuyệt đối!")\nprint("Hết")', P('Giỏi quá!\nHết', ['Giỏi quá!\nTuyệt đối!\nHết', 'Hết']), [
          Q(IN, 'x = 3\nif x > 5:\n    print("A")\n    print("B")\nprint("C")', 'C', ['A\nB\nC', 'B\nC'], '3 > 5 sai nên bỏ qua cả hai dòng thụt lề.'),
          Q(IN, 'x = 6\nif x > 5:\n    x = x + 10\nprint(x)', '16', ['6', '10'], '6 > 5 đúng nên x được cộng thêm 10.'),
          Q('Chạy đoạn này thì sao?', 'x = 5\nif x == 5\n    print("Năm")', 'Báo lỗi', ['Năm', 'Không in gì'], 'Thiếu dấu hai chấm ở cuối dòng if.')], [
          B('Nhập nhiệt độ (số nguyên). Nếu <b>trên 35</b> thì in <code>Nóng quá</code>. Sau đó luôn in <code>Tạm biệt</code>.', [[['38'], 'Nóng quá\nTạm biệt'], [['35'], 'Tạm biệt'], [['20'], 'Tạm biệt']], 'Dòng print("Tạm biệt") không thụt lề.', 't = int(input())\nif t > 35:\n    print("Nóng quá")\nprint("Tạm biệt")'),
          B('Nhập mật khẩu. Nếu đúng là <code>gautruc</code> thì in <code>Mở cửa</code>. Sai thì không in gì. Cuối cùng luôn in <code>Xong</code>.', [[['gautruc'], 'Mở cửa\nXong'], [['meocon'], 'Xong']], 'So sánh chữ cũng dùng ==, và chữ gautruc phải có nháy.', 'mk = input()\nif mk == "gautruc":\n    print("Mở cửa")\nprint("Xong")')]),
      L('i3', '🔀', 'else: nếu không thì', [
        '<code>else:</code> là “nếu không thì”. Máy luôn chọn đúng <b>một</b> trong hai nhánh.',
        '<code>else</code> thụt lề ngang với <code>if</code>, có dấu <code>:</code> và <b>không</b> có điều kiện.'],
        'Viết điều kiện sau else, như <code>else x &lt; 5:</code>. else không cần điều kiện.',
        'n = 7\nif n % 2 == 0:\n    print("chẵn")\nelse:\n    print("lẻ")', P('lẻ', ['chẵn', 'chẵn\nlẻ']), [
          Q(IN, 'a = 4\nb = 9\nif a > b:\n    print(a)\nelse:\n    print(b)', '9', ['4', '4\n9'], '4 > 9 sai nên chạy nhánh else, in số lớn hơn.'),
          Q('Hai nhánh if và else có thể cùng chạy không?', '', 'Không, chỉ một nhánh chạy', ['Có, chạy cả hai', 'Không nhánh nào chạy'], 'Điều kiện đúng thì chạy if, sai thì chạy else.'),
          Q(IN, 'tien = 5000\nif tien >= 5000:\n    print("Mua được")\nelse:\n    print("Chưa đủ")', 'Mua được', ['Chưa đủ', 'Mua được\nChưa đủ'], '5000 >= 5000 là đúng.')], [
          B('Nhập một số nguyên. In <code>chẵn</code> hoặc <code>lẻ</code>.', [[['8'], 'chẵn'], [['13'], 'lẻ'], [['0'], 'chẵn']], 'Số chẵn: n % 2 == 0', 'n = int(input())\nif n % 2 == 0:\n    print("chẵn")\nelse:\n    print("lẻ")'),
          B('Nhập hai số nguyên, mỗi số một dòng. In ra <b>hiệu của số lớn và số bé</b> (luôn không âm).', [[['3', '10'], '7'], [['10', '3'], '7'], [['5', '5'], '0']], 'Nếu a > b thì in a - b, nếu không thì in b - a.', 'a = int(input())\nb = int(input())\nif a > b:\n    print(a - b)\nelse:\n    print(b - a)')]),
      L('i4', '🪜', 'elif: nhiều lựa chọn', [
        'Có từ ba khả năng trở lên thì thêm <code>elif</code> (viết tắt của else if): “nếu không thì, nếu …”.',
        'Máy xét <b>từ trên xuống</b>, gặp nhánh đúng đầu tiên thì chạy nhánh đó rồi bỏ qua phần còn lại.'],
        'Xếp sai thứ tự. Nếu hỏi <code>diem &gt;= 5</code> trước <code>diem &gt;= 8</code> thì bạn 9 điểm cũng rơi vào nhánh đầu.',
        'diem = 7\nif diem >= 9:\n    print("Xuất sắc")\nelif diem >= 7:\n    print("Khá")\nelif diem >= 5:\n    print("Đạt")\nelse:\n    print("Cố lên")', P('Khá', ['Khá\nĐạt', 'Xuất sắc']), [
          Q(IN, 'x = 9\nif x >= 5:\n    print("A")\nelif x >= 8:\n    print("B")', 'A', ['B', 'A\nB'], '9 >= 5 đã đúng nên máy không xét elif nữa.'),
          Q(IN, 'x = 0\nif x > 0:\n    print("dương")\nelif x < 0:\n    print("âm")\nelse:\n    print("không")', 'không', ['dương', 'âm'], '0 không lớn hơn 0, cũng không bé hơn 0.'),
          Q('Trong một bộ if – elif – else, có thể có mấy elif?', '', 'Bao nhiêu cũng được', ['Chỉ một', 'Đúng hai'], 'Con thêm bao nhiêu elif cũng được, nhưng else chỉ có một.')], [
          B('Nhập một số nguyên. In <code>dương</code>, <code>âm</code> hoặc <code>không</code> (khi bằng 0).', [[['5'], 'dương'], [['-3'], 'âm'], [['0'], 'không']], 'if n > 0 … elif n < 0 … else …', 'n = int(input())\nif n > 0:\n    print("dương")\nelif n < 0:\n    print("âm")\nelse:\n    print("không")'),
          B('Vé xem phim: <b>dưới 6 tuổi</b> miễn phí, <b>từ 6 đến 15 tuổi</b> giá 40000, <b>trên 15 tuổi</b> giá 80000. Nhập tuổi, in ra giá vé (miễn phí thì in 0).', [[['4'], '0'], [['6'], '40000'], [['15'], '40000'], [['16'], '80000']], 'if tuoi < 6 … elif tuoi <= 15 … else …', 'tuoi = int(input())\nif tuoi < 6:\n    print(0)\nelif tuoi <= 15:\n    print(40000)\nelse:\n    print(80000)')]),
      L('i5', '🔗', 'and, or, not', [
        '<code>and</code> (và): đúng khi <b>cả hai</b> đều đúng. <code>or</code> (hoặc): đúng khi <b>ít nhất một</b> bên đúng. <code>not</code> (không): đảo ngược.',
        'Kiểm tra một số nằm trong khoảng, Python cho viết gọn như trong Toán: <code>1 &lt;= x &lt;= 10</code>.'],
        'Viết <code>if x == 1 or 2:</code> luôn đúng. Phải viết đủ: <code>if x == 1 or x == 2:</code>.',
        'x = 15\nprint(x > 10 and x < 20)\nprint(x < 10 or x > 100)\nprint(not x == 15)', P('True\nFalse\nFalse', ['True\nTrue\nFalse', 'True\nFalse\nTrue']), [
          Q(IN, 'print(3 > 1 and 2 > 5)', 'False', ['True', 'True\nFalse'], '2 > 5 sai nên cả câu and là sai.'),
          Q('Được chơi khi đã làm xong bài VÀ đã dọn phòng. Viết thế nào?', '', 'if xong_bai and don_phong:', ['if xong_bai or don_phong:', 'if xong_bai, don_phong:'], 'and nghĩa là cả hai việc đều phải xong.'),
          Q(IN, 'thu = "CN"\nif thu == "T7" or thu == "CN":\n    print("Nghỉ")\nelse:\n    print("Đi học")', 'Nghỉ', ['Đi học', 'Nghỉ\nĐi học'], 'Chỉ cần một bên đúng là đủ.')], [
          B('Nhập một số nguyên. In <code>có</code> nếu số đó <b>chia hết cho cả 2 và 3</b>, ngược lại in <code>không</code>.', [[['12'], 'có'], [['8'], 'không'], [['9'], 'không']], 'n % 2 == 0 and n % 3 == 0', 'n = int(input())\nif n % 2 == 0 and n % 3 == 0:\n    print("có")\nelse:\n    print("không")'),
          B('Nhập độ dài ba đoạn thẳng, mỗi số một dòng. In <code>được</code> nếu ghép được thành <b>tam giác</b> (tổng hai cạnh bất kì lớn hơn cạnh còn lại), nếu không in <code>không được</code>.', [[['3', '4', '5'], 'được'], [['1', '2', '3'], 'không được'], [['9', '2', '3'], 'không được'], [['5', '5', '5'], 'được']], 'Phải đủ ba điều kiện nối bằng and.', 'a = int(input())\nb = int(input())\nc = int(input())\nif a + b > c and a + c > b and b + c > a:\n    print("được")\nelse:\n    print("không được")')]),
    ] },
  ];
  window.PYD = { STAGES, CH: [], PLAY: [], check, norm, mk: { L, P, PQ, Q, B, IN } };
})();

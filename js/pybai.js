/* PandaSchool – khu Python: chặng 5–7, Thử thách (dạng bài thi: đọc dữ liệu, in kết quả, chấm bằng nhiều bộ thử), mã mẫu ở Sân chơi, Sổ tay, phần cho bố mẹ.
   Cú pháp như js/pydata.js. Nội dung tự soạn. Kiểm tra: node tools/pycheck.js . */
'use strict';
(() => {
  const { L, P, PQ, Q, B, IN } = PYD.mk;
  const FOR = { n: /\bfor\b|\bwhile\b/, nv: 'Bài này con dùng vòng lặp nhé.' };
  PYD.STAGES.push(
    { id: 's5', ic: '🔁', t: 'Vòng lặp thành thạo', c: '#8e24aa', d: 'range, cộng dồn, while, lặp lồng nhau', l: [
      L('l1', '🔢', 'for và biến đếm', [
        'Trong <code>for i in range(5):</code>, biến <code>i</code> lần lượt nhận các giá trị <b>0, 1, 2, 3, 4</b>.',
        '<code>range(5)</code> bắt đầu từ 0 và <b>dừng trước</b> 5. Vẫn đủ 5 số.',
        'Muốn đếm từ 1 đến 5 thì viết <code>range(1, 6)</code>.'],
        'Nghĩ rằng <code>range(1, 5)</code> có cả số 5. Thật ra chỉ có 1, 2, 3, 4.',
        'for i in range(4):\n    print(i)', P('0\n1\n2\n3', ['1\n2\n3\n4', '0\n1\n2\n3\n4']), [
          Q(IN, 'for i in range(1, 4):\n    print(i)', '1\n2\n3', ['1\n2\n3\n4', '0\n1\n2\n3'], 'Bắt đầu từ 1, dừng trước 4.'),
          Q('Muốn in các số từ 1 đến 10 thì dùng range nào?', '', 'range(1, 11)', ['range(1, 10)', 'range(10)'], 'range dừng trước số cuối nên phải viết 11.'),
          Q(IN, 'for i in range(1, 4):\n    print(i * 10, end=" ")', '10 20 30', ['10\n20\n30', '1 2 3'], 'end=" " làm máy in dấu cách thay vì xuống dòng.')], [
          B('Nhập số <code>n</code>. In các số từ <b>1 đến n</b>, mỗi số một dòng.', [[['3'], '1\n2\n3'], [['5'], '1\n2\n3\n4\n5'], [['1'], '1']], 'range(1, n + 1)', 'n = int(input())\nfor i in range(1, n + 1):\n    print(i)', FOR),
          B('Nhập số <code>n</code>, in <b>bảng nhân n</b> từ 1 đến 10 theo mẫu <code>7 x 1 = 7</code>, mỗi phép tính một dòng.', [[['7'], Array.from({ length: 10 }, (_, i) => `7 x ${i + 1} = ${7 * (i + 1)}`).join('\n')], [['3'], Array.from({ length: 10 }, (_, i) => `3 x ${i + 1} = ${3 * (i + 1)}`).join('\n')]], 'print(f"{n} x {i} = {n * i}")', 'n = int(input())\nfor i in range(1, 11):\n    print(f"{n} x {i} = {n * i}")', FOR)]),
      L('l2', '🐸', 'Bước nhảy của range', [
        '<code>range(bắt_đầu, dừng_trước, bước)</code>: <code>range(0, 10, 2)</code> cho 0, 2, 4, 6, 8.',
        'Bước âm thì đếm lùi: <code>range(5, 0, -1)</code> cho 5, 4, 3, 2, 1.'],
        'Đếm lùi mà quên bước <code>-1</code>: <code>range(5, 0)</code> không có số nào.',
        'for i in range(10, 0, -3):\n    print(i)', P('10\n7\n4\n1', ['10\n7\n4', '10\n-3\n0']), [
          Q(IN, 'for i in range(3, 10, 3):\n    print(i)', '3\n6\n9', ['3\n6', '3\n4\n5\n6\n7\n8\n9'], 'Bắt đầu 3, mỗi lần thêm 3, dừng trước 10.'),
          Q('range(5, 0) có mấy số?', 'print(len(range(5, 0)))', '0', ['5', '4'], 'Không ghi bước thì bước là 1, không đi lùi được.'),
          Q('Các số lẻ từ 1 đến 9 là range nào?', '', 'range(1, 10, 2)', ['range(1, 9, 2)', 'range(0, 10, 2)'], 'range(1, 9, 2) dừng trước 9 nên thiếu số 9.')], [
          B('<b>Đếm ngược phóng tên lửa</b>: nhập <code>n</code>, in từ n về 1, mỗi số một dòng, rồi in <code>Phóng!</code>', [[['3'], '3\n2\n1\nPhóng!'], [['5'], '5\n4\n3\n2\n1\nPhóng!']], 'range(n, 0, -1)', 'n = int(input())\nfor i in range(n, 0, -1):\n    print(i)\nprint("Phóng!")', FOR),
          B('Nhập <code>n</code>, in tất cả <b>số chẵn</b> từ 2 đến n trên <b>một dòng</b>, cách nhau một dấu cách.', [[['10'], '2 4 6 8 10'], [['7'], '2 4 6'], [['2'], '2']], 'print(i, end=" ")', 'n = int(input())\nfor i in range(2, n + 1, 2):\n    print(i, end=" ")', FOR)]),
      L('l3', '➕', 'Cộng dồn và đếm', [
        'Muốn tính tổng nhiều số: tạo hộp <code>tong = 0</code> <b>trước</b> vòng lặp, rồi trong vòng lặp cộng thêm vào hộp: <code>tong += i</code>.',
        'Muốn đếm: tạo <code>dem = 0</code>, gặp thứ cần đếm thì <code>dem += 1</code>.',
        'In kết quả <b>sau</b> vòng lặp, không thụt lề.'],
        'Đặt <code>tong = 0</code> ở trong vòng lặp: mỗi lần lặp lại xóa hết về 0.',
        'tong = 0\nfor i in range(1, 5):\n    tong += i\nprint(tong)', P('10', ['4', '1\n3\n6\n10']), [
          Q(IN, 'dem = 0\nfor i in range(1, 11):\n    if i % 3 == 0:\n        dem += 1\nprint(dem)', '3', ['18', '10'], 'Các số chia hết cho 3 là 3, 6, 9: có 3 số.'),
          Q(IN, 'for i in range(3):\n    t = 0\n    t += i\nprint(t)', '2', ['3', '0'], 't bị đặt về 0 mỗi lần, nên chỉ còn lần cuối: 0 + 2.'),
          Q(IN, 'p = 1\nfor i in range(1, 5):\n    p *= i\nprint(p)', '24', ['10', '0'], '1 × 2 × 3 × 4 = 24. Tích thì bắt đầu từ 1.')], [
          B('Nhập <code>n</code>, in <b>tổng</b> 1 + 2 + … + n.', [[['4'], '10'], [['100'], '5050'], [['1'], '1']], 'tong = 0 trước vòng lặp.', 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    tong += i\nprint(tong)'),
          B('Nhập <code>n</code>, sau đó nhập <code>n</code> số nguyên, mỗi số một dòng. In ra <b>có bao nhiêu số chẵn</b>.', [[['4', '2', '5', '8', '7'], '2'], [['3', '1', '3', '5'], '0'], [['2', '10', '0'], '2']], 'Trong vòng lặp: x = int(input()), nếu x chẵn thì dem += 1.', 'n = int(input())\ndem = 0\nfor i in range(n):\n    x = int(input())\n    if x % 2 == 0:\n        dem += 1\nprint(dem)', FOR)]),
      L('l4', '♾️', 'while: lặp khi còn đúng', [
        '<code>while điều_kiện:</code> lặp mãi <b>khi điều kiện còn đúng</b>. Dùng khi chưa biết trước phải lặp mấy lần.',
        'Trong vòng lặp phải có gì đó thay đổi để điều kiện có lúc sai. Nếu không, máy lặp mãi không dừng.',
        'Biết trước số lần lặp thì dùng <code>for</code>.'],
        'Quên thay đổi biến: <code>while n &gt; 0:</code> mà không có <code>n -= 1</code> sẽ chạy mãi. Ở PandaSchool, máy tự dừng và nhắc con.',
        'n = 20\nwhile n > 1:\n    print(n)\n    n = n // 2', P('20\n10\n5\n2', ['20\n10\n5\n2\n1', '20\n18\n16']), [
          Q(IN, 'x = 1\nwhile x < 20:\n    x = x * 3\nprint(x)', '27', ['9', '20'], '1 → 3 → 9 → 27. Lúc này 27 < 20 sai nên dừng.'),
          Q('Vòng lặp này chạy mấy lần?', 'k = 5\nwhile k > 5:\n    k -= 1', '0 lần', ['5 lần', 'Chạy mãi'], '5 > 5 sai ngay từ đầu nên không chạy lần nào.', { no: 1 }),
          Q('Vì sao đoạn này chạy mãi không dừng?', 'a = 1\nwhile a < 10:\n    print(a)', 'Vì a không thay đổi', ['Vì thiếu else', 'Vì a bé quá'], 'a luôn là 1 nên a < 10 luôn đúng. Cần thêm a += 1.', { no: 1 })], [
          B('<b>Heo đất</b>: mỗi ngày bỏ vào heo 5000 đồng. Nhập giá món đồ chơi, in ra số <b>ngày ít nhất</b> để đủ tiền mua.', [[['20000'], '4'], [['23000'], '5'], [['4000'], '1']], 'tien = 0, ngay = 0. Khi tien < gia thì cộng 5000 và thêm một ngày.', 'gia = int(input())\ntien = 0\nngay = 0\nwhile tien < gia:\n    tien += 5000\n    ngay += 1\nprint(ngay)', { n: /\bwhile\b/, nv: 'Bài này con tập dùng while nhé.' }),
          B('Nhập các số nguyên, mỗi số một dòng, tới khi gặp số <b>0</b> thì dừng. In ra <b>tổng</b> các số đã nhập.', [[['5', '3', '2', '0'], '10'], [['0'], '0'], [['-4', '10', '0'], '6']], 'Đọc số đầu tiên trước vòng lặp, rồi đọc số tiếp theo ở cuối vòng lặp.', 'tong = 0\nx = int(input())\nwhile x != 0:\n    tong += x\n    x = int(input())\nprint(tong)', { n: /\bwhile\b/, nv: 'Bài này con tập dùng while nhé.' })]),
      L('l5', '🛑', 'break và continue', [
        '<code>break</code>: thoát ngay khỏi vòng lặp. <code>continue</code>: bỏ qua phần còn lại của lần này, sang lần lặp kế tiếp.',
        'Hay dùng <code>while True:</code> (lặp mãi) kèm <code>if …: break</code> để dừng đúng lúc.'],
        'Đặt lệnh sau <code>break</code> trong cùng một khối: lệnh đó không bao giờ chạy.',
        'for i in range(1, 10):\n    if i == 3:\n        continue\n    if i == 6:\n        break\n    print(i)', P('1\n2\n4\n5', ['1\n2\n3\n4\n5', '1\n2\n4\n5\n6']), [
          Q(IN, 'for c in "panda":\n    if c == "d":\n        break\n    print(c)', 'p\na\nn', ['p\na\nn\nd', 'p\na\nn\na'], 'Gặp chữ d thì thoát luôn, chưa kịp in.'),
          Q('Muốn bỏ qua một lần lặp nhưng vẫn lặp tiếp thì dùng gì?', '', 'continue', ['break', 'pass'], 'continue nhảy sang lần lặp kế tiếp.'),
          Q(IN, 'n = 0\nwhile True:\n    n += 1\n    if n * n > 50:\n        break\nprint(n)', '8', ['7', '50'], '7 × 7 = 49 chưa quá 50, 8 × 8 = 64 thì dừng.')], [
          B('Hỏi mật khẩu cho tới khi gõ đúng <code>panda</code>. Mỗi lần sai in <code>Sai rồi</code>, khi đúng in <code>Mời vào</code> rồi dừng.', [[['abc', '123', 'panda'], 'Sai rồi\nSai rồi\nMời vào'], [['panda'], 'Mời vào']], 'while True: đọc mk, nếu đúng thì in và break, không thì in Sai rồi.', 'while True:\n    mk = input()\n    if mk == "panda":\n        print("Mời vào")\n        break\n    print("Sai rồi")', { n: /\bwhile\b/, nv: 'Bài này con dùng while nhé.' }),
          B('Nhập <code>n</code> (lớn hơn 1). In ra <b>ước nhỏ nhất lớn hơn 1</b> của n.', [[['15'], '3'], [['8'], '2'], [['13'], '13'], [['49'], '7']], 'Thử i từ 2 đến n, gặp số chia hết đầu tiên thì in rồi break.', 'n = int(input())\nfor i in range(2, n + 1):\n    if n % i == 0:\n        print(i)\n        break', FOR)]),
      L('l6', '🧇', 'Vòng lặp lồng nhau', [
        'Đặt một vòng lặp <b>bên trong</b> vòng lặp khác. Vòng ngoài chạy 1 lần thì vòng trong chạy <b>hết một lượt</b>.',
        'Vòng ngoài thường là <b>hàng</b>, vòng trong là <b>cột</b>. <code>print()</code> trống dùng để xuống dòng khi hết một hàng.'],
        'Dùng chung một tên biến <code>i</code> cho cả hai vòng. Nên đặt i cho vòng ngoài và j cho vòng trong.',
        'for i in range(2):\n    for j in range(3):\n        print("*", end="")\n    print()', P('***\n***', ['**\n**\n**', '******']), [
          Q('Chữ A được in mấy lần?', 'dem = 0\nfor i in range(4):\n    for j in range(3):\n        dem += 1    # coi như in chữ A\nprint(dem)', '12', ['7', '4'], '4 × 3 = 12 lần.'),
          Q(IN, 'for i in range(1, 4):\n    print("#" * i)', '#\n##\n###', ['###\n##\n#', '###\n###\n###'], 'Hàng thứ i có i dấu #.'),
          Q(IN, 'for i in range(1, 3):\n    for j in range(1, 3):\n        print(i * j, end=" ")\n    print()', '1 2\n2 4', ['1 2 3 4', '1 2\n1 2'], 'Hàng 1: 1×1, 1×2. Hàng 2: 2×1, 2×2.')], [
          B('Nhập <code>n</code>, in <b>tam giác sao</b> n hàng. Ví dụ n = 3:<pre>*\n**\n***</pre>', [[['3'], '*\n**\n***'], [['5'], '*\n**\n***\n****\n*****'], [['1'], '*']], 'Hàng thứ i có i dấu sao.', 'n = int(input())\nfor i in range(1, n + 1):\n    print("*" * i)', FOR),
          B('Nhập số hàng <code>h</code> và số cột <code>c</code> (mỗi số một dòng), in <b>khung rỗng</b> bằng dấu #. Ví dụ h = 4, c = 5:<pre>#####\n#   #\n#   #\n#####</pre>', [[['4', '5'], '#####\n#   #\n#   #\n#####'], [['3', '3'], '###\n# #\n###'], [['5', '8'], '########\n#      #\n#      #\n#      #\n########']], 'Hàng đầu và hàng cuối in "#" * c. Các hàng giữa: "#" + " " * (c - 2) + "#".', 'h = int(input())\nc = int(input())\nfor i in range(h):\n    if i == 0 or i == h - 1:\n        print("#" * c)\n    else:\n        print("#" + " " * (c - 2) + "#")', FOR)]),
    ] },
    { id: 's6', ic: '🗂️', t: 'Chữ và danh sách', c: '#e53935', d: 'Xử lí chuỗi, danh sách, từ điển', l: [
      L('d1', '🔤', 'Chuỗi: từng chữ cái có số thứ tự', [
        'Trong chuỗi, mỗi kí tự có một vị trí, bắt đầu từ <b>0</b>. Với <code>s = "PANDA"</code> thì <code>s[0]</code> là P, <code>s[1]</code> là A.',
        '<code>len(s)</code> cho độ dài. <code>s[-1]</code> là chữ cuối cùng.',
        'Cắt chuỗi: <code>s[1:3]</code> lấy từ vị trí 1 đến <b>trước</b> vị trí 3. <code>s[::-1]</code> là chuỗi viết ngược.'],
        'Chuỗi dài 5 thì vị trí cuối là 4, không phải 5. Viết <code>s[5]</code> sẽ báo IndexError.',
        's = "PANDA"\nprint(s[0])\nprint(s[-1])\nprint(s[1:4])\nprint(len(s))', P('P\nA\nAND\n5', ['P\nA\nANDA\n5', 'A\nA\nAND\n4']), [
          Q(IN, 's = "HOCSINH"\nprint(s[3])', 'S', ['C', 'I'], 'Đếm từ 0: H0, O1, C2, S3.'),
          Q(IN, 'print("abc"[::-1])', 'cba', ['abc', 'c'], '[::-1] viết ngược chuỗi.'),
          Q('Chạy đoạn này thì sao?', 's = "mèo"\nprint(s[3])', 'Báo lỗi', ['o', 'mèo'], 'Chuỗi có 3 chữ, vị trí 0, 1, 2. Không có vị trí 3.')], [
          B('Nhập một từ. In ra <b>chữ cái đầu</b>, <b>chữ cái cuối</b> và <b>độ dài</b>, mỗi thứ một dòng.', [[['panda'], 'p\na\n5'], [['x'], 'x\nx\n1'], [['python'], 'p\nn\n6']], 's[0], s[-1], len(s)', 's = input()\nprint(s[0])\nprint(s[-1])\nprint(len(s))'),
          B('Từ đọc xuôi hay ngược đều giống nhau gọi là <b>từ đối xứng</b>. Nhập một từ, in <code>có</code> nếu đối xứng, nếu không in <code>không</code>.', [[['level'], 'có'], [['panda'], 'không'], [['aa'], 'có']], 'So sánh s với s[::-1].', 's = input()\nif s == s[::-1]:\n    print("có")\nelse:\n    print("không")')]),
      L('d2', '✂️', 'Lệnh của chuỗi', [
        '<code>s.upper()</code> thành chữ hoa, <code>s.lower()</code> thành chữ thường, <code>s.replace("a", "o")</code> thay chữ, <code>s.count("a")</code> đếm số lần xuất hiện.',
        '<code>for c in s:</code> đi qua từng chữ cái một. <code>if c in "aeiou":</code> hỏi chữ c có nằm trong nhóm không.',
        'Các lệnh này tạo ra chuỗi <b>mới</b>, chuỗi cũ giữ nguyên. Muốn đổi thì gán lại: <code>s = s.upper()</code>.'],
        'Viết mỗi <code>s.upper()</code> rồi in <code>s</code>: s vẫn như cũ vì chưa gán lại.',
        's = "banana"\nprint(s.count("a"))\nprint(s.replace("n", "l"))\nprint(s)', P('3\nbalala\nbanana', ['3\nbalala\nbalala', '2\nbalala\nbanana']), [
          Q(IN, 's = "gấu"\ns.upper()\nprint(s)', 'gấu', ['GẤU', 'Gấu'], 'Chưa gán lại nên s không đổi.'),
          Q(IN, 'd = 0\nfor c in "hoa sen":\n    if c in "aeiou":\n        d += 1\nprint(d)', '3', ['2', '7'], 'Các nguyên âm là o, a, e.'),
          Q(IN, 'for c in "ABC":\n    print(c, end="-")', 'A-B-C-', ['ABC-', 'A-B-C'], 'Sau mỗi chữ in thêm dấu gạch, kể cả chữ cuối.')], [
          B('Nhập một câu, in ra câu đó <b>viết hoa hết</b>, rồi in số <b>dấu cách</b> trong câu.', [[['em yeu truong'], 'EM YEU TRUONG\n2'], [['chao'], 'CHAO\n0']], 's.upper() và s.count(" ")', 's = input()\nprint(s.upper())\nprint(s.count(" "))'),
          B('Nhập một câu có lẫn chữ số. In ra <b>tổng các chữ số</b> có trong câu. Ví dụ <code>a1b23</code> thì in <code>6</code>.', [[['a1b23'], '6'], [['khong co so'], '0'], [['2026'], '10']], 'c.isdigit() hỏi c có phải chữ số không, rồi int(c).', 's = input()\ntong = 0\nfor c in s:\n    if c.isdigit():\n        tong += int(c)\nprint(tong)', FOR)]),
      L('d3', '🎒', 'Danh sách (list)', [
        '<b>Danh sách</b> cất nhiều giá trị trong một biến: <code>qua = ["táo", "cam", "xoài"]</code>. Vị trí cũng đếm từ 0.',
        '<code>qua.append("ổi")</code> thêm vào cuối. <code>qua.remove("cam")</code> xóa. <code>len(qua)</code> đếm số phần tử. <code>"táo" in qua</code> hỏi có hay không.',
        'Sửa một phần tử: <code>qua[0] = "lê"</code>. Đi qua từng phần tử: <code>for x in qua:</code>.'],
        'Viết <code>qua = qua.append("ổi")</code> làm mất danh sách, vì append không trả về gì (None). Chỉ viết <code>qua.append("ổi")</code>.',
        'qua = ["táo", "cam"]\nqua.append("ổi")\nqua[0] = "lê"\nprint(qua)\nprint(len(qua))', P("['lê', 'cam', 'ổi']\n3", ["['táo', 'cam', 'ổi']\n3", "['lê', 'cam']\n2"]), [
          Q(IN, 'a = [10, 20, 30]\nprint(a[1])', '20', ['10', '[10, 20, 30]'], 'Vị trí 1 là phần tử thứ hai.'),
          Q(IN, 'a = [1, 2, 3]\nfor x in a:\n    print(x * 2, end=" ")', '2 4 6', ['1 2 3 1 2 3', '2 4 6 8'], 'Mỗi phần tử nhân 2.'),
          Q(IN, 'a = [4, 5]\na.append(6)\na.remove(4)\nprint(a)', '[5, 6]', ['[4, 5, 6]', '[5]'], 'Thêm 6 vào cuối rồi xóa số 4.')], [
          B('Nhập <code>n</code> rồi nhập <code>n</code> tên bạn, mỗi tên một dòng. In các tên theo <b>thứ tự ngược lại</b>, mỗi tên một dòng.', [[['3', 'An', 'Bình', 'Chi'], 'Chi\nBình\nAn'], [['1', 'Tí'], 'Tí']], 'Cất vào danh sách bằng append, rồi duyệt ds[::-1].', 'n = int(input())\nds = []\nfor i in range(n):\n    ds.append(input())\nfor ten in ds[::-1]:\n    print(ten)', FOR),
          B('Cho sẵn danh sách <code>do_dung</code>. Nhập tên một món. Nếu có trong danh sách thì in <code>Có rồi</code>, chưa có thì <b>thêm vào</b> rồi in <code>Đã thêm</code>. Dòng cuối in số món hiện có.', [[['bút'], 'Có rồi\n3'], [['tẩy'], 'Đã thêm\n4']], 'if mon in do_dung: … else: append', 'do_dung = ["bút", "vở", "thước"]\nmon = input()\nif mon in do_dung:\n    print("Có rồi")\nelse:\n    do_dung.append(mon)\n    print("Đã thêm")\nprint(len(do_dung))', { c: 'do_dung = ["bút", "vở", "thước"]\n' })]),
      L('d4', '📊', 'Tổng, lớn nhất, sắp xếp', [
        'Với danh sách số: <code>sum(a)</code> tính tổng, <code>max(a)</code> lớn nhất, <code>min(a)</code> bé nhất, <code>len(a)</code> số phần tử.',
        '<code>sorted(a)</code> cho danh sách mới đã xếp tăng dần. <code>sorted(a, reverse=True)</code> xếp giảm dần.',
        'Trung bình cộng = <code>sum(a) / len(a)</code>.'],
        'So sánh các số còn ở dạng chữ: <code>max("9", "10")</code> cho "9". Phải đổi sang int trước.',
        'a = [7, 10, 8, 9]\nprint(max(a), min(a))\nprint(sum(a) / len(a))\nprint(sorted(a))', P('10 7\n8.5\n[7, 8, 9, 10]', ['10 7\n34\n[7, 8, 9, 10]', '10 7\n8.5\n[7, 10, 8, 9]']), [
          Q(IN, 'print(sorted([3, 1, 2], reverse=True))', '[3, 2, 1]', ['[1, 2, 3]', '[2, 1, 3]'], 'reverse=True là xếp giảm dần.'),
          Q(IN, 'a = [5, 2, 9]\nprint(sorted(a)[0])', '2', ['5', '9'], 'Xếp tăng dần xong, vị trí 0 là số bé nhất.'),
          Q(IN, 'a = [1, 2, 3, 4]\nprint(sum(a[1:]))', '9', ['10', '6'], 'a[1:] bỏ phần tử đầu: 2 + 3 + 4 = 9.')], [
          B('Nhập <code>n</code> rồi <code>n</code> điểm số nguyên, mỗi điểm một dòng. In điểm <b>cao nhất</b>, <b>thấp nhất</b>, mỗi số một dòng.', [[['4', '7', '10', '8', '9'], '10\n7'], [['2', '5', '5'], '5\n5'], [['3', '9', '10', '2'], '10\n2']], 'Nhớ đổi sang int khi append.', 'n = int(input())\na = []\nfor i in range(n):\n    a.append(int(input()))\nprint(max(a))\nprint(min(a))', FOR),
          B('Nhập <code>n</code> rồi <code>n</code> số nguyên khác nhau (n ≥ 2), mỗi số một dòng. In ra số <b>lớn thứ nhì</b>.', [[['4', '7', '10', '8', '9'], '9'], [['2', '1', '5'], '1'], [['3', '-1', '-5', '-3'], '-3']], 'Sắp xếp giảm dần rồi lấy vị trí 1.', 'n = int(input())\na = []\nfor i in range(n):\n    a.append(int(input()))\na = sorted(a, reverse=True)\nprint(a[1])', FOR)]),
      L('d5', '📨', 'Nhiều số trên một dòng', [
        'Đề thi lập trình hay cho nhiều số trên cùng một dòng, ví dụ <code>3 4 5</code>. Lệnh <code>split()</code> tách chuỗi thành danh sách ở các dấu cách: <code>"3 4 5".split()</code> cho <code>[\'3\', \'4\', \'5\']</code>.',
        'Đổi tất cả sang số: <code>a, b = map(int, input().split())</code> khi biết trước có 2 số.',
        'Không biết trước bao nhiêu số: <code>a = list(map(int, input().split()))</code>.'],
        'Viết <code>int(input())</code> khi dòng có nhiều số sẽ báo ValueError.',
        'a, b = map(int, input().split())\nprint(a + b)\nds = list(map(int, input().split()))\nprint(len(ds), sum(ds))', PQ('Dòng 1 nhập “3 4”, dòng 2 nhập “1 2 3 4”. Máy in ra gì?', '7 rồi 4 10', ['34 rồi 4 10', '7 rồi 1234']), [
          Q(IN, 'print("a b c".split())', "['a', 'b', 'c']", ['a b c', "['a b c']"], 'split() tách ở dấu cách, cho ra danh sách.'),
          Q('Nhập dòng <b>10 20 30</b> thì in ra gì?', 'x = input().split()\nprint(x[0] + x[1])', '1020', ['30', '10 20'], 'Chưa đổi sang số nên dấu + nối chữ.', { i: ['10 20 30'] }),
          Q('Ghép danh sách chữ thành một câu có dấu cách ở giữa thì viết gì?', '', '" ".join(ds)', ['ds.join(" ")', 'ds.split(" ")'], 'join là nối, split là tách.')], [
          B('Một dòng có <b>3 số nguyên</b> cách nhau dấu cách. In ra tổng của chúng.', [[['1 2 3'], '6'], [['10 -5 7'], '12']], 'a, b, c = map(int, input().split())', 'a, b, c = map(int, input().split())\nprint(a + b + c)'),
          B('Một dòng có nhiều số nguyên. In ra các số đó theo thứ tự <b>tăng dần</b>, trên một dòng, cách nhau dấu cách.', [[['3 1 2'], '1 2 3'], [['10 9 100 1'], '1 9 10 100'], [['5'], '5']], 'print(*danh_sách) in các phần tử cách nhau dấu cách.', 'a = list(map(int, input().split()))\na.sort()\nprint(*a)')], { i: ['3 4', '1 2 3 4'] }),
      L('d6', '📖', 'Từ điển (dict)', [
        '<b>Từ điển</b> cất từng cặp <b>khóa: giá trị</b>. Tra bằng khóa thay vì vị trí: <code>gia = {"bút": 5000, "vở": 8000}</code>, <code>gia["bút"]</code> là 5000.',
        'Thêm hoặc sửa: <code>gia["tẩy"] = 3000</code>. Hỏi có khóa không: <code>"vở" in gia</code>.',
        'Đi qua từng cặp: <code>for ten, tien in gia.items():</code>.',
        'Rất hợp để <b>đếm</b>: <code>dem[c] = dem.get(c, 0) + 1</code> (chưa có thì coi là 0).'],
        'Tra khóa không có thì báo KeyError. Kiểm tra bằng <code>in</code> hoặc dùng <code>.get()</code>.',
        'gia = {"bút": 5000, "vở": 8000}\ngia["tẩy"] = 3000\ngia["bút"] = 6000\nprint(gia["bút"])\nprint(len(gia))', P('6000\n3', ['5000\n3', '6000\n4']), [
          Q(IN, 'd = {"mèo": 4, "gà": 2}\nprint(d["gà"])', '2', ['4', 'gà'], 'Tra khóa "gà" được 2.'),
          Q(IN, 'd = {"a": 1}\nprint(d.get("b", 0))', '0', ['1', 'Báo lỗi'], 'Không có khóa b nên get trả về giá trị dự phòng 0.'),
          Q(IN, 'd = {"x": 1, "y": 2}\nfor k in d:\n    print(k, end=" ")', 'x y', ['1 2', 'x 1 y 2'], 'Duyệt từ điển thì đi qua các khóa.')], [
          B('Cho sẵn từ điển Anh – Việt. Nhập một từ tiếng Anh, in nghĩa tiếng Việt. Không có thì in <code>Chưa học</code>.', [[['cat'], 'mèo'], [['dog'], 'chó'], [['lion'], 'Chưa học']], 'if tu in td: print(td[tu])', 'td = {"cat": "mèo", "dog": "chó", "fish": "cá"}\ntu = input()\nif tu in td:\n    print(td[tu])\nelse:\n    print("Chưa học")', { c: 'td = {"cat": "mèo", "dog": "chó", "fish": "cá"}\n' }),
          B('Nhập một từ. In mỗi chữ cái và số lần xuất hiện, theo thứ tự <b>xuất hiện lần đầu</b>. Ví dụ <code>banana</code>:<pre>b 1\na 3\nn 2</pre>', [[['banana'], 'b 1\na 3\nn 2'], [['xx'], 'x 2']], 'dem[c] = dem.get(c, 0) + 1, rồi duyệt dem.items().', 's = input()\ndem = {}\nfor c in s:\n    dem[c] = dem.get(c, 0) + 1\nfor c, n in dem.items():\n    print(c, n)', FOR)]),
    ] },
    { id: 's7', ic: '🧠', t: 'Hàm và thuật toán', c: '#3949ab', d: 'Tự tạo lệnh mới, giải bài toán lớn', l: [
      L('f1', '🧩', 'Tự tạo lệnh mới với def', [
        '<b>Hàm</b> là một nhóm lệnh được đặt tên. Viết một lần, dùng nhiều lần. Bắt đầu bằng <code>def tên():</code>, các dòng bên trong thụt lề.',
        'Viết <code>def</code> xong thì hàm <b>chưa chạy</b>. Phải <b>gọi</b> nó: <code>tên()</code>.',
        'Thứ trong ngoặc là <b>tham số</b>, thông tin đưa cho hàm: <code>def chao(ten):</code> rồi gọi <code>chao("An")</code>.'],
        'Viết def mà quên gọi hàm: chương trình không in ra gì.',
        'def chao(ten):\n    print("Chào", ten)\n\nchao("An")\nchao("Bình")', P('Chào An\nChào Bình', ['Chào ten\nChào ten', 'Chào An Bình']), [
          Q('Đoạn này in ra mấy dòng?', 'def hat():\n    print("la la")\n\nprint("xong")', '1 dòng: xong', ['2 dòng: la la, xong', 'Không in gì'], 'Hàm hat chưa được gọi nên không chạy.', { no: 1 }),
          Q(IN, 'def ve(n):\n    print("*" * n)\n\nve(2)\nve(4)', '**\n****', ['*\n*', '******'], 'Mỗi lần gọi, n nhận một giá trị khác.'),
          Q('Gọi hàm đúng cách là dòng nào?', 'def nhay():\n    print("hop")', 'nhay()', ['def nhay', 'nhay'], 'Phải có ngoặc tròn thì hàm mới chạy.', { no: 1 })], [
          B('Viết hàm <code>khung(chu)</code> in ra 3 dòng: một dòng 10 dấu <code>=</code>, dòng chữ, một dòng 10 dấu <code>=</code>. Rồi gọi hàm với chữ <code>PANDA</code>.', [[[], '==========\nPANDA\n==========']], 'def khung(chu): rồi 3 lệnh print bên trong. Nhớ gọi khung("PANDA").', 'def khung(chu):\n    print("=" * 10)\n    print(chu)\n    print("=" * 10)\n\nkhung("PANDA")', { n: /\bdef\s+khung\b/, nv: 'Con viết hàm tên là khung nhé.' }),
          B('Viết hàm <code>hinh_vuong(canh)</code> cho rùa vẽ hình vuông, rồi gọi 3 lần để vẽ 3 hình vuông lồng nhau chung một góc: cạnh 40, 80, 120.', null, 'Trong hàm: lặp 4 lần đi canh bước rồi quay 90 độ. Sau mỗi hình rùa về đúng chỗ cũ.', 'import turtle\ndef hinh_vuong(canh):\n    for i in range(4):\n        turtle.forward(canh)\n        turtle.left(90)\n\nhinh_vuong(40)\nhinh_vuong(80)\nhinh_vuong(120)', { c: 'import turtle\n', n: /\bdef\b/, nv: 'Con viết hàm bằng def nhé.' })]),
      L('f2', '📤', 'return: hàm trả kết quả', [
        '<code>return</code> đưa kết quả ra ngoài để dùng tiếp, giống máy xay: cho nguyên liệu vào, nhận nước ép ra.',
        '<code>print</code> chỉ hiện lên màn hình. <code>return</code> mới đưa giá trị để cất vào biến hoặc tính tiếp.',
        'Gặp <code>return</code> là hàm kết thúc ngay.'],
        'Dùng print thay cho return: <code>x = tong(2, 3)</code> khi đó x là None.',
        'def dien_tich(d, r):\n    return d * r\n\na = dien_tich(3, 4)\nb = dien_tich(5, 2)\nprint(a + b)', P('22', ['12\n10', 'None']), [
          Q(IN, 'def f(x):\n    return x + 1\n\nprint(f(f(5)))', '7', ['6', '5'], 'f(5) là 6, rồi f(6) là 7.'),
          Q(IN, 'def g(x):\n    x * 2\n\nprint(g(4))', 'None', ['8', '4'], 'Quên return nên hàm trả về None.'),
          Q(IN, 'def h(n):\n    if n > 0:\n        return "dương"\n    return "khác"\n\nprint(h(3))', 'dương', ['dương\nkhác', 'khác'], 'Gặp return đầu tiên là hàm dừng.')], [
          B('Viết hàm <code>lon_nhat(a, b, c)</code> trả về số lớn nhất trong ba số (tự dùng if, không dùng max). Chương trình nhập ba số trên một dòng và in kết quả của hàm.', [[['3 9 5'], '9'], [['7 1 2'], '7'], [['-3 -2 -1'], '-1']], 'Đặt m = a, nếu b > m thì m = b, nếu c > m thì m = c, rồi return m.', 'def lon_nhat(a, b, c):\n    m = a\n    if b > m:\n        m = b\n    if c > m:\n        m = c\n    return m\n\na, b, c = map(int, input().split())\nprint(lon_nhat(a, b, c))', { n: /^(?=[\s\S]*\bdef\s+lon_nhat\b)(?=[\s\S]*\breturn\b)(?![\s\S]*\bmax\s*\()/, nv: 'Con viết hàm lon_nhat có return và không dùng max nhé.' }),
          B('Viết hàm <code>nhuan(nam)</code> trả về True nếu là <b>năm nhuận</b> (chia hết cho 4 nhưng không chia hết cho 100, hoặc chia hết cho 400). Nhập năm, in <code>nhuận</code> hoặc <code>không nhuận</code>.', [[['2024'], 'nhuận'], [['2026'], 'không nhuận'], [['1900'], 'không nhuận'], [['2000'], 'nhuận']], 'return (nam % 4 == 0 and nam % 100 != 0) or nam % 400 == 0', 'def nhuan(nam):\n    return (nam % 4 == 0 and nam % 100 != 0) or nam % 400 == 0\n\nn = int(input())\nif nhuan(n):\n    print("nhuận")\nelse:\n    print("không nhuận")', { n: /\bdef\s+nhuan\b/, nv: 'Con viết hàm tên là nhuan nhé.' })]),
      L('f3', '🔎', 'Thuật toán: tìm kiếm', [
        '<b>Thuật toán</b> là các bước rõ ràng để giải một bài toán. Cùng một bài có thể có nhiều thuật toán, có cách nhanh, có cách chậm.',
        '<b>Tìm tuần tự</b>: xem từng phần tử từ đầu tới cuối. Danh sách 1000 phần tử có khi phải xem cả 1000.',
        '<b>Tìm nhị phân</b>: khi danh sách <b>đã xếp thứ tự</b>, xem phần tử ở giữa rồi bỏ đi một nửa. 1000 phần tử chỉ cần khoảng 10 lần.'],
        'Dùng tìm nhị phân cho danh sách chưa sắp xếp: kết quả sẽ sai.',
        'a = [2, 5, 8, 12, 16, 23, 38]\nx = 23\ntrai = 0\nphai = len(a) - 1\nlan = 0\nwhile trai <= phai:\n    lan += 1\n    giua = (trai + phai) // 2\n    if a[giua] == x:\n        print("Thấy ở vị trí", giua)\n        break\n    elif a[giua] < x:\n        trai = giua + 1\n    else:\n        phai = giua - 1\nprint("Số lần xem:", lan)', P('Thấy ở vị trí 5\nSố lần xem: 2', ['Thấy ở vị trí 5\nSố lần xem: 6', 'Thấy ở vị trí 6\nSố lần xem: 2']), [
          Q('Nghĩ một số từ 1 đến 100. Đoán theo cách nào nhanh nhất?', '', 'Đoán số ở giữa, bỏ đi một nửa', ['Đoán lần lượt 1, 2, 3…', 'Đoán bừa'], 'Mỗi lần bỏ một nửa thì nhiều nhất 7 lần là ra.'),
          Q('Tìm nhị phân cần danh sách thế nào?', '', 'Đã sắp xếp', ['Toàn số chẵn', 'Có ít phần tử'], 'Có thứ tự thì mới biết bỏ nửa nào.'),
          Q(IN, 'a = [4, 9, 2]\nm = a[0]\nfor x in a:\n    if x > m:\n        m = x\nprint(m)', '9', ['4', '2'], 'Đây là thuật toán tìm số lớn nhất: gặp số lớn hơn thì ghi nhớ lại.')], [
          B('Dòng 1 là các số nguyên cách nhau dấu cách. Dòng 2 là số <code>x</code>. In <b>vị trí đầu tiên</b> (đếm từ 1) của x trong dãy, không có thì in <code>-1</code>.', [[['5 8 2 8', '8'], '2'], [['1 2 3', '9'], '-1'], [['7', '7'], '1']], 'Duyệt i từ 0 đến len(a) - 1, gặp thì ghi lại i + 1 rồi break.', 'a = list(map(int, input().split()))\nx = int(input())\nvt = -1\nfor i in range(len(a)):\n    if a[i] == x:\n        vt = i + 1\n        break\nprint(vt)'),
          B('Một dòng các số nguyên. Không dùng max, min, sorted: in ra số <b>bé nhất</b>.', [[['5 3 9'], '3'], [['-1 -7 0'], '-7'], [['4'], '4']], 'm = a[0], gặp số bé hơn m thì m = số đó.', 'a = list(map(int, input().split()))\nm = a[0]\nfor x in a:\n    if x < m:\n        m = x\nprint(m)', { n: /^(?![\s\S]*(\bmin\s*\(|\bmax\s*\(|sort))[\s\S]*\bfor\b/, nv: 'Con tự tìm bằng vòng lặp, không dùng min, max, sort nhé.' })]),
      L('f4', '🔐', 'Số nguyên tố và ước số', [
        '<b>Ước</b> của n là số mà n chia hết. Tìm các ước bằng cách thử từng số từ 1 đến n: <code>if n % i == 0</code>.',
        '<b>Số nguyên tố</b> là số lớn hơn 1, chỉ chia hết cho 1 và chính nó: 2, 3, 5, 7, 11, 13…',
        'Chỉ cần thử tới khi <code>i * i &gt; n</code>. Không có ước nào tới đó thì n là số nguyên tố. Cách này nhanh hơn rất nhiều.'],
        'Quên rằng 1 <b>không</b> phải là số nguyên tố, còn 2 là số nguyên tố chẵn duy nhất.',
        'def nguyen_to(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i += 1\n    return True\n\nfor n in range(1, 12):\n    if nguyen_to(n):\n        print(n, end=" ")', P('2 3 5 7 11', ['1 2 3 5 7 11', '2 3 5 7 9 11']), [
          Q('Số nào là số nguyên tố?', '', '17', ['15', '21'], '15 = 3 × 5, 21 = 3 × 7, còn 17 chỉ chia hết cho 1 và 17.'),
          Q(IN, 'n = 12\nfor i in range(1, n + 1):\n    if n % i == 0:\n        print(i, end=" ")', '1 2 3 4 6 12', ['2 3 4 6', '1 2 3 4 6'], 'Đó là tất cả các ước của 12.'),
          Q('Kiểm tra 101 có phải số nguyên tố, chỉ cần thử chia tới số nào?', '', '10', ['50', '100'], '11 × 11 = 121 lớn hơn 101 nên chỉ cần thử tới 10.')], [
          B('Nhập <code>n</code>, in <b>số lượng ước</b> của n.', [[['12'], '6'], [['7'], '2'], [['1'], '1'], [['36'], '9']], 'Đếm các i từ 1 đến n mà n % i == 0.', 'n = int(input())\ndem = 0\nfor i in range(1, n + 1):\n    if n % i == 0:\n        dem += 1\nprint(dem)', FOR),
          B('Nhập <code>n</code>. In <code>YES</code> nếu n là số nguyên tố, ngược lại in <code>NO</code>. Có số rất lớn nên con dùng cách thử tới <code>i * i &lt;= n</code>.', [[['7'], 'YES'], [['1'], 'NO'], [['9'], 'NO'], [['1000003'], 'YES'], [['999999937'], 'YES']], 'Dùng hàm nguyen_to ở phần mẫu.', 'def nguyen_to(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i += 1\n    return True\n\nif nguyen_to(int(input())):\n    print("YES")\nelse:\n    print("NO")')]),
      L('f5', '🏁', 'Dự án: trò chơi đoán số', [
        'Con đã đủ kiến thức để làm một trò chơi thật! Cách làm dự án: <b>nghĩ ý tưởng → chia thành việc nhỏ → làm từng phần → chạy thử sau mỗi phần</b>.',
        'Trò đoán số cần: máy chọn số bí mật (<code>random</code>), hỏi người chơi (<code>input</code>), so sánh (<code>if</code>), lặp tới khi đúng (<code>while</code>), đếm số lần (<code>+= 1</code>).',
        'Chạy mã mẫu để chơi thử. Sau đó sang <b>Sân chơi</b> để thêm ý của riêng con: giới hạn số lần, đổi khoảng số, lời khen khác nhau.'],
        'Viết cả chương trình dài rồi mới chạy. Nên chạy thử sau mỗi vài dòng để dễ tìm lỗi.',
        'import random\nbi_mat = random.randint(1, 20)\nlan = 0\nwhile True:\n    doan = int(input("Đoán số từ 1 đến 20: "))\n    lan += 1\n    if doan < bi_mat:\n        print("Lớn hơn nữa!")\n    elif doan > bi_mat:\n        print("Bé hơn thôi!")\n    else:\n        print("Đúng rồi! Con đoán", lan, "lần.")\n        break', PQ('Nếu số bí mật là 12 và con đoán 15, máy nói gì?', 'Bé hơn thôi!', ['Lớn hơn nữa!', 'Đúng rồi!']), [
          Q('Vì sao dùng while True mà trò chơi vẫn dừng được?', '', 'Vì có break khi đoán đúng', ['Vì True tự thành False', 'Vì máy mệt'], 'break thoát khỏi vòng lặp.'),
          Q('Muốn chỉ cho đoán 5 lần thì thêm gì vào vòng lặp?', '', 'if lan == 5: break', ['lan = 5', 'print(5)'], 'Đủ 5 lần thì thoát vòng lặp.'),
          Q('Nên làm gì sau khi viết xong mỗi phần nhỏ?', '', 'Chạy thử ngay', ['Viết tiếp cho xong hết', 'Xóa đi viết lại'], 'Chạy thử sớm thì dễ biết lỗi nằm ở đâu.')], [
          B('<b>Trọng tài đoán số</b> (số bí mật cho sẵn để chấm được). Dòng 1 là số bí mật. Các dòng sau là các số đoán, tới khi đúng. Mỗi lần in <code>Lớn hơn</code> (cần đoán lớn hơn), <code>Bé hơn</code> hoặc <code>Đúng sau k lần</code>.', [[['12', '15', '8', '12'], 'Bé hơn\nLớn hơn\nĐúng sau 3 lần'], [['5', '5'], 'Đúng sau 1 lần']], 'Giống mã mẫu, chỉ thay random bằng input.', 'bi_mat = int(input())\nlan = 0\nwhile True:\n    doan = int(input())\n    lan += 1\n    if doan < bi_mat:\n        print("Lớn hơn")\n    elif doan > bi_mat:\n        print("Bé hơn")\n    else:\n        print("Đúng sau", lan, "lần")\n        break', { n: /\bwhile\b/, nv: 'Bài này con dùng while nhé.' }),
          B('<b>Máy tính bỏ túi</b>: một dòng dạng <code>12 + 5</code> (có dấu cách). Phép tính là <code>+</code>, <code>-</code> hoặc <code>*</code>. In ra kết quả.', [[['12 + 5'], '17'], [['7 * 8'], '56'], [['3 - 10'], '-7']], 'a, dau, b = input().split() rồi đổi a, b sang int.', 'a, dau, b = input().split()\na = int(a)\nb = int(b)\nif dau == "+":\n    print(a + b)\nelif dau == "-":\n    print(a - b)\nelse:\n    print(a * b)')], { i: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'] }),
    ] });

  /* ================= THỬ THÁCH: kiểu đề thi, tự soạn. m = mức 1–3 ================= */
  const C = (id, m, name, d, t, h, s) => ({ id, m, name, d, t, h, s });
  PYD.CH.push(
    C('c1', 1, 'Chia bánh', 'Mẹ có <code>n</code> cái bánh chia đều cho <code>k</code> bạn. Một dòng gồm n và k. In số bánh mỗi bạn được và số bánh còn dư, cách nhau dấu cách.', [[['17 5'], '3 2'], [['20 4'], '5 0'], [['3 7'], '0 3']], 'n // k và n % k', 'n, k = map(int, input().split())\nprint(n // k, n % k)'),
    C('c2', 1, 'Đổi giờ', 'Nhập số phút <code>p</code>. In ra dạng <code>g giờ m phút</code>. Ví dụ 135 → <code>2 giờ 15 phút</code>.', [[['135'], '2 giờ 15 phút'], [['60'], '1 giờ 0 phút'], [['45'], '0 giờ 45 phút']], 'p // 60 và p % 60', 'p = int(input())\nprint(f"{p // 60} giờ {p % 60} phút")'),
    C('c3', 1, 'Chữ số hàng đơn vị', 'Nhập một số tự nhiên có từ hai chữ số. In chữ số <b>hàng chục</b> rồi chữ số <b>hàng đơn vị</b>, cách nhau dấu cách.', [[['347'], '4 7'], [['20'], '2 0'], [['9105'], '0 5']], 'Số dư khi chia 10 là hàng đơn vị. Bỏ chữ số cuối bằng // 10.', 'n = int(input())\nprint(n // 10 % 10, n % 10)'),
    C('c4', 1, 'Trồng cây', 'Con đường dài <code>d</code> mét, cứ <code>k</code> mét trồng một cây, trồng ở <b>cả hai đầu</b> (d chia hết cho k). Một dòng gồm d và k. In số cây.', [[['100 5'], '21'], [['12 4'], '4'], [['7 7'], '2']], 'Số khoảng cách là d // k, số cây nhiều hơn số khoảng 1.', 'd, k = map(int, input().split())\nprint(d // k + 1)'),
    C('c5', 1, 'Xếp thuyền', 'Có <code>n</code> bạn đi thuyền, mỗi thuyền chở nhiều nhất <code>k</code> bạn. Một dòng gồm n và k. Cần ít nhất mấy thuyền?', [[['10 4'], '3'], [['12 4'], '3'], [['1 5'], '1'], [['1000000 3'], '333334']], 'Chia có dư thì thêm một thuyền.', 'n, k = map(int, input().split())\nt = n // k\nif n % k > 0:\n    t += 1\nprint(t)'),
    C('c6', 1, 'Đếm chữ cái', 'Dòng 1 là một câu, dòng 2 là một chữ cái. In số lần chữ cái đó xuất hiện, <b>không phân biệt</b> hoa thường.', [[['An va Anh', 'a'], '3'], [['Panda', 'P'], '1'], [['hello', 'z'], '0']], 'Đổi cả hai về chữ thường rồi count.', 's = input().lower()\nc = input().lower()\nprint(s.count(c))'),
    C('c7', 1, 'Bậc thang sao', 'Nhập <code>n</code>, in tam giác sao <b>ngược</b>: hàng đầu n sao, hàng cuối 1 sao.', [[['3'], '***\n**\n*'], [['1'], '*'], [['4'], '****\n***\n**\n*']], 'range(n, 0, -1)', 'n = int(input())\nfor i in range(n, 0, -1):\n    print("*" * i)'),
    C('c8', 1, 'Đủ tiền chưa?', 'Một dòng gồm giá món đồ và số tiền con có. Nếu đủ tiền, in <code>Dư x</code> (x là tiền thừa), nếu thiếu in <code>Thiếu x</code>.', [[['15000 20000'], 'Dư 5000'], [['15000 9000'], 'Thiếu 6000'], [['500 500'], 'Dư 0']], 'So sánh rồi in hiệu.', 'g, t = map(int, input().split())\nif t >= g:\n    print("Dư", t - g)\nelse:\n    print("Thiếu", g - t)'),
    C('c9', 2, 'Tổng chữ số', 'Nhập số tự nhiên <code>n</code> (có thể rất dài). In tổng các chữ số của n.', [[['2026'], '10'], [['0'], '0'], [['9'.repeat(50)], '450']], 'Giữ n ở dạng chữ và duyệt từng chữ số.', 't = 0\nfor c in input():\n    t += int(c)\nprint(t)'),
    C('c10', 2, 'Gà và chó', 'Vừa gà vừa chó có <code>c</code> con và <code>n</code> chân. Một dòng gồm c và n. In số gà và số chó. Nếu không có cách nào, in <code>-1</code>.', [[['36 100'], '22 14'], [['5 10'], '5 0'], [['3 7'], '-1'], [['2 100'], '-1']], 'Thử mọi số gà từ 0 đến c.', 'c, n = map(int, input().split())\nkq = -1\nfor ga in range(c + 1):\n    if ga * 2 + (c - ga) * 4 == n:\n        kq = ga\nif kq == -1:\n    print(-1)\nelse:\n    print(kq, c - kq)'),
    C('c11', 2, 'Dãy số nhảy', 'Dãy số: 1, 2, 4, 7, 11, 16, … (cộng thêm 1, rồi 2, rồi 3…). Nhập <code>n</code>, in số thứ n.', [[['1'], '1'], [['6'], '16'], [['100'], '4951']], 'Bắt đầu x = 1, lần thứ i cộng thêm i.', 'n = int(input())\nx = 1\nfor i in range(1, n):\n    x += i\nprint(x)'),
    C('c12', 2, 'FizzBuzz kiểu Gấu', 'Nhập <code>n</code>. Đếm từ 1 đến n, mỗi số một dòng. Số chia hết cho 3 in <code>Gấu</code>, chia hết cho 5 in <code>Trúc</code>, chia hết cho cả hai in <code>GấuTrúc</code>.', [[['5'], '1\n2\nGấu\n4\nTrúc'], [['15'], '1\n2\nGấu\n4\nTrúc\nGấu\n7\n8\nGấu\nTrúc\n11\nGấu\n13\n14\nGấuTrúc'], [['1'], '1']], 'Xét trường hợp chia hết cho cả 3 và 5 trước tiên.', 'n = int(input())\nfor i in range(1, n + 1):\n    if i % 15 == 0:\n        print("GấuTrúc")\n    elif i % 3 == 0:\n        print("Gấu")\n    elif i % 5 == 0:\n        print("Trúc")\n    else:\n        print(i)'),
    C('c13', 2, 'Ước chung lớn nhất', 'Một dòng gồm hai số nguyên dương. In <b>ước chung lớn nhất</b> của chúng.', [[['12 18'], '6'], [['7 5'], '1'], [['1000000 750000'], '250000']], 'Cách của Ơ-clít: trong khi b khác 0 thì a, b = b, a % b.', 'a, b = map(int, input().split())\nwhile b != 0:\n    a, b = b, a % b\nprint(a)'),
    C('c14', 2, 'Trên trung bình', 'Một dòng là điểm của cả lớp. In số bạn có điểm <b>cao hơn</b> điểm trung bình.', [[['5 7 9'], '1'], [['8 8 8'], '0'], [['1 10 10 10'], '3']], 'Tính trung bình trước, rồi duyệt lại để đếm.', 'a = list(map(int, input().split()))\ntb = sum(a) / len(a)\ndem = 0\nfor x in a:\n    if x > tb:\n        dem += 1\nprint(dem)'),
    C('c15', 2, 'Mật mã dịch chữ', 'Dòng 1 là một từ gồm chữ cái thường a–z. Dòng 2 là số <code>k</code>. Dịch mỗi chữ đi k bước trong bảng chữ cái, quá z thì quay lại a. In từ mới.', [[['abc', '1'], 'bcd'], [['xyz', '3'], 'abc'], [['panda', '26'], 'panda']], 'ord(c) - ord("a") cho số thứ tự 0–25, cộng k rồi % 26, đổi lại bằng chr.', 's = input()\nk = int(input())\nkq = ""\nfor c in s:\n    kq += chr((ord(c) - ord("a") + k) % 26 + ord("a"))\nprint(kq)'),
    C('c16', 2, 'Dãy con dài nhất giống nhau', 'Nhập một chuỗi. In độ dài của đoạn <b>liên tiếp giống nhau</b> dài nhất. Ví dụ <code>aabbbc</code> → 3.', [[['aabbbc'], '3'], [['abc'], '1'], [['zzzz'], '4'], [['abbaaa'], '3']], 'Giữ biến đếm hiện tại, giống chữ trước thì tăng, khác thì về 1.', 's = input()\nht = 1\nln = 1\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        ht += 1\n    else:\n        ht = 1\n    if ht > ln:\n        ln = ht\nprint(ln)'),
    C('c17', 3, 'Cặp số có tổng bằng S', 'Dòng 1 gồm các số nguyên khác nhau. Dòng 2 là <code>S</code>. In số <b>cặp</b> hai số khác nhau trong dãy có tổng bằng S.', [[['1 2 3 4 5', '6'], '2'], [['1 2', '10'], '0'], [['-1 1 0 5', '0'], '1']], 'Hai vòng lặp lồng nhau, j bắt đầu từ i + 1.', 'a = list(map(int, input().split()))\ns = int(input())\ndem = 0\nfor i in range(len(a)):\n    for j in range(i + 1, len(a)):\n        if a[i] + a[j] == s:\n            dem += 1\nprint(dem)'),
    C('c18', 3, 'Phân tích ra thừa số', 'Nhập <code>n</code> ≥ 2. In n dưới dạng tích các số nguyên tố tăng dần. Ví dụ 60 → <code>2 x 2 x 3 x 5</code>.', [[['60'], '2 x 2 x 3 x 5'], [['13'], '13'], [['1024'], Array(10).fill('2').join(' x ')], [['999983'], '999983']], 'Chia n cho i khi còn chia hết. " x ".join(…) để nối.', 'n = int(input())\nkq = []\ni = 2\nwhile i * i <= n:\n    while n % i == 0:\n        kq.append(str(i))\n        n = n // i\n    i += 1\nif n > 1:\n    kq.append(str(n))\nprint(" x ".join(kq))'),
    C('c19', 3, 'Leo cầu thang', 'Cầu thang có <code>n</code> bậc, mỗi bước leo 1 hoặc 2 bậc. Có bao nhiêu cách leo hết cầu thang?', [[['1'], '1'], [['3'], '3'], [['5'], '8'], [['50'], '20365011074']], 'Số cách leo n bậc = cách leo n−1 bậc + cách leo n−2 bậc.', 'n = int(input())\na = 1\nb = 1\nfor i in range(n - 1):\n    a, b = b, a + b\nprint(b)'),
    C('c20', 3, 'Từ xuất hiện nhiều nhất', 'Nhập một câu. In từ xuất hiện <b>nhiều nhất</b> và số lần. Nếu bằng nhau, chọn từ gặp trước.', [[['mẹ đi chợ mẹ mua cá'], 'mẹ 2'], [['a b b a'], 'a 2'], [['gấu'], 'gấu 1']], 'Đếm bằng từ điển, rồi duyệt tìm lớn nhất với dấu >.', 'dem = {}\nfor t in input().split():\n    dem[t] = dem.get(t, 0) + 1\ntot = ""\nsl = 0\nfor t, n in dem.items():\n    if n > sl:\n        tot = t\n        sl = n\nprint(tot, sl)'),
    C('c21', 3, 'Kho báu trên lưới', 'Dòng 1 là <code>h</code> và <code>c</code>. Sau đó là <code>h</code> dòng, mỗi dòng <code>c</code> số: số vàng ở mỗi ô. In <b>tổng vàng</b> của hàng nhiều vàng nhất.', [[['2 3', '1 2 3', '4 5 6'], '15'], [['3 2', '9 9', '1 1', '5 5'], '18'], [['1 1', '7'], '7']], 'Đọc từng hàng, tính sum, giữ lại số lớn nhất.', 'h, c = map(int, input().split())\nln = 0\nfor i in range(h):\n    t = sum(map(int, input().split()))\n    if t > ln:\n        ln = t\nprint(ln)'),
    C('c22', 3, 'Đoạn con lớn nhất', 'Một dòng gồm các số nguyên (có thể âm). Tìm đoạn <b>liên tiếp</b> có tổng lớn nhất (ít nhất một số), in tổng đó.', [[['1 -3 4 -1 2 1 -5 4'], '6'], [['-5 -2 -9'], '-2'], [['1 2 3'], '6']], 'Ở mỗi số x: hoặc nối vào đoạn đang có, hoặc bắt đầu đoạn mới. ht = max(x, ht + x).', 'a = list(map(int, input().split()))\nht = a[0]\nln = a[0]\nfor x in a[1:]:\n    ht = max(x, ht + x)\n    ln = max(ln, ht)\nprint(ln)'),
    C('c23', 3, 'Hình thoi sao', 'Nhập số lẻ <code>n</code>. In hình thoi bằng dấu *, hàng giữa có n sao. Ví dụ n = 5:<pre>  *\n ***\n*****\n ***\n  *</pre>', [[['5'], '  *\n ***\n*****\n ***\n  *'], [['1'], '*'], [['3'], ' *\n***\n *']], 'Số sao các hàng: 1, 3, …, n, …, 3, 1. Số dấu cách phía trước: (n − số sao) // 2.', 'n = int(input())\nfor i in list(range(1, n + 1, 2)) + list(range(n - 2, 0, -2)):\n    print(" " * ((n - i) // 2) + "*" * i)'),
    C('c24', 3, 'Đổi tiền ít tờ nhất', 'Có các tờ 1, 2, 5, 10, 20, 50 (nghìn đồng), số lượng không hạn chế. Nhập số tiền <code>n</code> (nghìn đồng), in <b>số tờ ít nhất</b> để đủ n.', [[['88'], '6'], [['1'], '1'], [['100'], '2'], [['37'], '4']], 'Luôn lấy tờ lớn nhất có thể trước.', 'n = int(input())\ndem = 0\nfor t in [50, 20, 10, 5, 2, 1]:\n    dem += n // t\n    n = n % t\nprint(dem)'),
  );

  /* ================= SÂN CHƠI: mã mẫu để nghịch ================= */
  PYD.PLAY.push(
    { ic: '🌈', n: 'Xoắn ốc cầu vồng', c: 'import turtle\nturtle.speed(0)\nturtle.bgcolor("black")\nmau = ["red", "orange", "yellow", "lime", "deepskyblue", "violet"]\nfor i in range(120):\n    turtle.color(mau[i % 6])\n    turtle.forward(i * 2)\n    turtle.left(59)\n' },
    { ic: '🏠', n: 'Ngôi nhà', c: 'import turtle\n\ndef da_giac(n, canh, mau):\n    turtle.color("black", mau)\n    turtle.begin_fill()\n    for i in range(n):\n        turtle.forward(canh)\n        turtle.left(360 / n)\n    turtle.end_fill()\n\nda_giac(4, 120, "lightyellow")   # tường\nturtle.penup()\nturtle.goto(0, 120)\nturtle.pendown()\nda_giac(3, 120, "tomato")        # mái\nturtle.penup()\nturtle.goto(45, 0)\nturtle.pendown()\nda_giac(4, 30, "sienna")         # cửa\nturtle.hideturtle()\n' },
    { ic: '🌳', n: 'Cây tự mọc', c: 'import turtle\n\ndef cay(dai):\n    if dai < 8:\n        return\n    turtle.pensize(dai / 10)\n    turtle.color("green" if dai < 20 else "sienna")\n    turtle.forward(dai)\n    turtle.left(28)\n    cay(dai * 0.72)\n    turtle.right(56)\n    cay(dai * 0.72)\n    turtle.left(28)\n    turtle.penup()\n    turtle.backward(dai)\n    turtle.pendown()\n\nturtle.speed(0)\nturtle.left(90)\nturtle.penup()\nturtle.goto(0, -150)\nturtle.pendown()\ncay(80)\nturtle.hideturtle()\n' },
    { ic: '✂️', n: 'Oẳn tù tì', c: 'import random\nten = ["kéo", "búa", "bao"]\nmay = random.randint(0, 2)\nban = int(input("Con ra gì? 0 kéo, 1 búa, 2 bao: ")) % 3\nprint("Con ra", ten[ban], "- máy ra", ten[may])\nif ban == may:\n    print("Hòa!")\nelif (ban - may) % 3 == 1:\n    print("Con thắng!")\nelse:\n    print("Máy thắng, chơi lại nhé!")\n' },
    { ic: '🧮', n: 'Đố bảng nhân', c: 'import random\ndiem = 0\nfor i in range(5):\n    a = random.randint(2, 9)\n    b = random.randint(2, 9)\n    tl = int(input(f"{a} x {b} = "))\n    if tl == a * b:\n        print("Đúng!")\n        diem += 1\n    else:\n        print("Chưa đúng, kết quả là", a * b)\nprint(f"Con được {diem}/5 điểm")\n' },
    { ic: '📝', n: 'Trang trắng', c: '' });

  /* ================= SỔ TAY ================= */
  PYD.NOTE = [
    ['💬 In và nhập', 'print("Chào", ten)        # in, cách nhau dấu cách\nprint("a", end=" ")       # in xong không xuống dòng\nten = input("Tên? ")      # nhập chữ\nn = int(input())          # nhập số nguyên\nx = float(input())        # nhập số thập phân\na, b = map(int, input().split())        # hai số một dòng\nds = list(map(int, input().split()))    # nhiều số một dòng'],
    ['🧮 Phép tính', 'a + b   a - b   a * b\na / b     # chia, ra số thực\na // b    # thương nguyên\na % b     # số dư\na ** b    # lũy thừa\nround(x, 2)   abs(x)   max(a, b)   min(a, b)'],
    ['🚦 Rẽ nhánh', 'if x > 0:\n    print("dương")\nelif x < 0:\n    print("âm")\nelse:\n    print("không")\n\n# so sánh: ==  !=  <  >  <=  >=     nối: and  or  not'],
    ['🔁 Lặp', 'for i in range(5):          # 0 1 2 3 4\nfor i in range(1, 6):       # 1 2 3 4 5\nfor i in range(10, 0, -2):  # 10 8 6 4 2\nfor c in "abc":             # từng chữ\nwhile n > 0:                # khi còn đúng\nbreak      # thoát vòng lặp\ncontinue   # sang lần sau'],
    ['🔤 Chuỗi', 's[0]   s[-1]   s[1:4]   s[::-1]   len(s)\ns.upper()   s.lower()   s.replace("a", "b")\ns.count("a")   s.split()   " ".join(ds)\nf"{ten} {tuoi} tuổi"   f"{x:.2f}"'],
    ['🎒 Danh sách, từ điển', 'a = [3, 1, 2]\na.append(5)   a.remove(3)   a.pop()   a.sort()\nlen(a)   sum(a)   max(a)   min(a)   sorted(a)\n\nd = {"bút": 5000}\nd["vở"] = 8000   d.get("tẩy", 0)   "bút" in d\nfor k, v in d.items():'],
    ['🧩 Hàm', 'def tong(a, b):\n    return a + b\n\nprint(tong(2, 3))'],
    ['🐢 Rùa', 'import turtle\nturtle.forward(100)   turtle.backward(50)\nturtle.left(90)   turtle.right(90)\nturtle.color("red")   turtle.pensize(3)\nturtle.penup()   turtle.goto(0, 100)   turtle.pendown()\nturtle.begin_fill()   turtle.end_fill()\nturtle.circle(50)   turtle.dot(20)   turtle.speed(0)'],
    ['🎲 Thư viện', 'import random\nrandom.randint(1, 6)   random.choice(ds)   random.shuffle(ds)\n\nimport math\nmath.sqrt(16)   math.pi   math.gcd(12, 18)'],
  ];
  PYD.ERRS = [
    ['SyntaxError', 'Viết sai quy tắc', 'Kiểm tra dấu ngoặc, dấu nháy, dấu hai chấm. Xem cả dòng phía trên.'], ['IndentationError', 'Thụt lề sai', 'Sau dòng có dấu : thì thụt vào 4 dấu cách. Các dòng cùng khối phải thẳng hàng.'],
    ['NameError', 'Dùng tên máy chưa biết', 'Viết sai tên, sai chữ hoa, quên dấu nháy, hoặc chưa gán giá trị.'], ['TypeError', 'Trộn hai loại không hợp nhau', 'Hay gặp nhất là chữ + số. Dùng int(…), str(…) hoặc f-string.'],
    ['ValueError', 'Giá trị không đổi được', 'Ví dụ int("ba") hoặc int("3 4").'], ['IndexError', 'Vị trí không có', 'Đếm từ 0. Danh sách 5 phần tử thì vị trí cuối là 4.'], ['KeyError', 'Từ điển không có khóa đó', 'Hỏi bằng in trước, hoặc dùng .get().'], ['ZeroDivisionError', 'Chia cho 0', 'Kiểm tra số chia khác 0 trước khi chia.'],
  ];

  /* ================= CHO BỐ MẸ (tìm hiểu ngày 27/12/2026) ================= */
  PYD.INFO = `
  <h3>Bao giờ nên học Python?</h3>
  <p>Không có tuổi cố định. Bé nên đọc thạo, gõ phím được và chịu được việc sửa lỗi. PandaSchool gợi ý (không phải quy định):</p>
  <ul><li><b>Khoảng 8–9 tuổi:</b> làm chặng 1–2 cùng bố mẹ, chủ yếu là rùa vẽ tranh. Học song song Scratch rất tốt.</li>
  <li><b>Khoảng 10–11 tuổi:</b> tự học được tới chặng 4, sang chặng 5 với chút trợ giúp.</li>
  <li><b>Từ 12 tuổi:</b> học hết 7 chặng rồi luyện Thử thách.</li></ul>
  <h3>Trong trường và kì thi</h3>
  <ul><li>Môn Tin học theo sách Kết nối tri thức: lớp 4, 5 học Scratch. Python thường gặp ở lớp 10, nên với tiểu học và THCS đây là phần <b>học thêm</b>.</li>
  <li><b>Hội thi Tin học trẻ</b> (quy chế vòng quốc gia 2025): bảng A (tiểu học) được dùng <b>Scratch hoặc Python</b>; bảng B (THCS) dùng <b>Pascal, C++ hoặc Python</b>. Thể lệ có thể thay đổi mỗi năm, bố mẹ xem thông báo mới nhất của ban tổ chức.</li></ul>
  <h3>Các chương trình khác dạy theo thứ tự nào?</h3>
  <ul><li>Chương trình của Anh (Teach Computing): 12–13 tuổi học nhập, in, phép tính, ngẫu nhiên, rẽ nhánh, lặp; 13–14 tuổi học danh sách và chuỗi.</li>
  <li>PyCrafters của Python Institute: cho 11–14 tuổi, khoảng 90 giờ; có dự án vẽ bằng rùa.</li>
  <li>Nhiều khóa cho trẻ nhỏ mở đầu bằng rùa vẽ, vì thấy kết quả ngay. PandaSchool xếp theo thứ tự này.</li></ul>
  <h3>Mỗi bài ở đây học thế nào?</h3>
  <p>Đọc → <b>đoán</b> xem mã in ra gì → <b>chạy</b> thử → <b>sửa</b> và nghịch → trả lời câu hỏi → <b>tự viết</b>. Đây là cách dạy lập trình có tên PRIMM, dùng ở nhiều trường. Nên học 2–3 bài mỗi tuần, mỗi lần 20–30 phút.</p>
  <h3>Bố mẹ giúp con thế nào?</h3>
  <ul><li>Con bị lỗi thì hỏi “máy báo dòng mấy?”, đừng sửa hộ ngay.</li><li>Khuyến khích con đổi số, đổi màu trong mã mẫu xem điều gì xảy ra.</li><li>Máy tính có bàn phím thật sẽ dễ hơn điện thoại nhiều.</li></ul>
  <h3>Muốn cài Python thật</h3>
  <p>Tải miễn phí ở <b>python.org</b> (kèm phần mềm IDLE để viết mã). Phần chạy mã ở đây là bản thu nhỏ, đủ cho mọi bài học, chưa có <code>class</code>, tệp và thư viện ngoài.</p>
  <p class="py-src">Nguồn: <a href="https://www.tainangviet.vn/source/files/THT2025_Quychethi_Vongloaiquocgia_phathanh.pdf" target="_blank" rel="noopener">Quy chế Tin học trẻ 2025</a> · <a href="https://teachcomputing.org/curriculum/key-stage-3/python-programming-with-sequences-of-data" target="_blank" rel="noopener">Teach Computing</a> · <a href="https://pythoninstitute.org/pycrafters" target="_blank" rel="noopener">PyCrafters</a> · <a href="https://jst.tnu.edu.vn/jst/article/view/11640" target="_blank" rel="noopener">Tạp chí KH&amp;CN ĐH Thái Nguyên</a></p>`;
})();

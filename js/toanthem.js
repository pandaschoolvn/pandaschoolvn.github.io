/* PandaSchool – Toán lớp 1, 2, 4, 6, 7, 8: thêm kiểu câu cho các bài còn ít câu (24/12): hình phẳng, hình khối, vuông góc – song song,
   chia hết, số nguyên tố, đối xứng, định lí, thu thập dữ liệu. Tự soạn. Tên dạng bắt đầu bằng tb_.
   B(`...`) = câu có sẵn, mỗi dòng: câu hỏi|đúng|sai|sai|sai # lời giải */
'use strict';
(() => {
  const B = s => s.trim().split('\n').map(x => { const [b, ex] = x.trim().split(' # '), r = b.split('|'); return () => Q(r[0], r[1], r.slice(2), ex || ''); });
  const mixK = (...L) => { L = L.filter(x => x.length); return () => { for (let i = 0; i < 20; i++) { const q = pick(pick(L))(); if (q) return q; } return null; }; };
  const up = s => s[0].toUpperCase() + s.slice(1), G = '#2e7d32';

  /* ================= LỚP 1, 2: HÌNH PHẲNG, HÌNH KHỐI ================= */
  const S4 = ['hình vuông', 'hình tròn', 'hình tam giác', 'hình chữ nhật'];
  const one = (k, x, y, f = '#c8e6c9', z = 1) => { const st = `fill="${f}" stroke="${G}" stroke-width="3"`, a = v => +(v * z).toFixed(1); return {
    'hình vuông': `<rect x="${x + a(5)}" y="${y + a(5)}" width="${a(40)}" height="${a(40)}" ${st}/>`, 'hình tròn': `<circle cx="${x + a(25)}" cy="${y + a(25)}" r="${a(21)}" ${st}/>`,
    'hình tam giác': `<polygon points="${x + a(25)},${y + a(4)} ${x + a(47)},${y + a(45)} ${x + a(3)},${y + a(45)}" ${st}/>`, 'hình chữ nhật': `<rect x="${x + a(2)}" y="${y + a(12)}" width="${a(46)}" height="${a(26)}" ${st}/>` }[k]; };
  const FC = ['#c8e6c9', '#ffe0b2', '#bbdefb', '#f8bbd0', '#fff9c4'];
  const row = L => svgWrap(L.length * 56 + 8, 60, L.map((k, i) => k === '?' ? `<rect x="${i * 56 + 6}" y="6" width="44" height="44" rx="8" fill="#fff" stroke="#90a4ae" stroke-width="3" stroke-dasharray="6 5"/>${T(i * 56 + 28, 36, '?', 22)}` : one(k, i * 56 + 4, 4, FC[S4.indexOf(k)])).join(''));
  const VAT = { 'hình tròn': ['🍪 Cái bánh quy tròn', '⏰ Mặt đồng hồ tròn', '🪙 Đồng xu', '🍽️ Cái đĩa tròn'], 'hình vuông': ['🟨 Viên gạch lát nền có 4 cạnh dài bằng nhau', '🎲 Một mặt của con xúc xắc', '🟦 Khăn tay có 4 cạnh dài bằng nhau'], 'hình tam giác': ['⚠️ Biển báo nguy hiểm', '🔺 Lá cờ đuôi nheo có 3 cạnh', '🍕 Miếng bánh cắt có 3 cạnh thẳng'], 'hình chữ nhật': ['🚪 Cánh cửa ra vào', '📱 Màn hình điện thoại', '💵 Tờ tiền', '✉️ Phong bì thư'] };
  const phang = [
    () => { const k = pick(S4), L = shuf(S4.flatMap(s => Array(s === k ? ri(2, 4) : ri(0, 2)).fill(s))).slice(0, 8), n = L.filter(x => x === k).length; return NUM(`Có mấy <b>${k}</b>?`, n, `Đếm lần lượt từng ${k}: có ${n} hình.`, row(L), { inp: 0, min: 0 }); },
    () => { const [a, b] = sample(S4, 2), t = ri(0, 2), P = [[a, b, a, b, a], [a, a, b, a, a], [a, b, b, a, b]][t], c = [b, b, b][t]; return Q('Hình thích hợp đặt vào dấu <b>?</b> là hình nào?', up(c), S4.map(up), `Các hình lặp lại theo thứ tự: ${P.slice(0, t === 0 ? 2 : 3).join(', ')}. Hình tiếp theo là ${c}.`, row([...P, '?'])); },
    () => { const k = pick(S4), v = pick(VAT[k]); return Q(`<b>${v}</b> có dạng hình gì?`, up(k), S4.map(up), `${v.replace(/^\S+ /, '')} có dạng ${k}.`); },
    () => { const k = pick(S4); return Q(`Đồ vật nào có dạng <b>${k}</b>?`, pick(VAT[k]), sample(S4.filter(x => x !== k), 3).map(x => pick(VAT[x])), `Tìm đồ vật có đường viền giống ${k}.`); },
    () => { const [a, b] = sample(S4, 2), at = ri(1, 4), L = Array(4).fill(a); L[at - 1] = b; return Q('Hình nào <b>khác</b> với các hình còn lại?', `Hình thứ ${at}`, [1, 2, 3, 4].map(i => `Hình thứ ${i}`), `Hình thứ ${at} là ${b}, các hình kia đều là ${a}.`, row(L)); },
    () => { const L = sample(S4, 4), i = ri(0, 3); return Q(`Hình thứ <b>${i + 1}</b> (đếm từ trái sang) là hình gì?`, up(L[i]), S4.map(up), `Đếm từ trái sang: hình thứ ${i + 1} là ${L[i]}.`, row(L)); },
    () => { const [a, b] = sample(S4, 2), x = ri(1, 4); let y = ri(1, 4); if (x === y) y = x % 4 + 1; return Q(`Số ${a} và số ${b}, hình nào <b>nhiều hơn</b>?`, up(x > y ? a : b), [up(x > y ? b : a), 'Bằng nhau'], `Có ${x} ${a} và ${y} ${b}. ${Math.max(x, y)} lớn hơn ${Math.min(x, y)}.`, row(shuf([...Array(x).fill(a), ...Array(y).fill(b)]))); },
    ...B(`
Hình nào có 3 cạnh?|Hình tam giác|Hình vuông|Hình tròn|Hình chữ nhật # Hình tam giác có 3 cạnh.
Hình nào không có cạnh thẳng nào?|Hình tròn|Hình vuông|Hình tam giác|Hình chữ nhật # Đường viền hình tròn là đường cong.
Hình nào lăn được?|Hình tròn|Hình vuông|Hình tam giác|Hình chữ nhật # Hình tròn không có góc nên lăn được, giống bánh xe.
Bánh xe đạp có dạng hình gì?|Hình tròn|Hình vuông|Hình tam giác|Hình chữ nhật # Bánh xe có dạng hình tròn để lăn dễ dàng.`)];
  /* lắp ghép, xếp hình */
  const st = f => `fill="${f}" stroke="${G}" stroke-width="3"`;
  const GH = [
    ['Hình vuông này được ghép từ mấy hình tam giác?', 2, svgWrap(120, 120, `<polygon points="10,10 110,10 10,110" ${st('#ffe0b2')}/><polygon points="110,10 110,110 10,110" ${st('#bbdefb')}/>`)],
    ['Hình vuông này được ghép từ mấy hình tam giác?', 4, svgWrap(120, 120, `<polygon points="10,10 110,10 60,60" ${st('#ffe0b2')}/><polygon points="110,10 110,110 60,60" ${st('#bbdefb')}/><polygon points="110,110 10,110 60,60" ${st('#f8bbd0')}/><polygon points="10,110 10,10 60,60" ${st('#fff9c4')}/>`)],
    ['Hình này được ghép từ mấy hình vuông bằng nhau?', 4, svgWrap(120, 120, [0, 1].flatMap(i => [0, 1].map(j => `<rect x="${10 + i * 50}" y="${10 + j * 50}" width="50" height="50" ${st('#c8e6c9')}/>`)).join(''))],
    ['Ngôi nhà này được ghép từ mấy hình tam giác?', 1, 'nha'], ['Trong hình ngôi nhà có mấy hình chữ nhật (cửa ra vào)?', 1, 'nha'],
  ];
  const nha = svgWrap(140, 150, `<polygon points="70,8 132,62 8,62" ${st('#ffab91')}/><rect x="25" y="62" width="90" height="80" ${st('#fff9c4')}/><rect x="56" y="92" width="28" height="50" ${st('#bcaaa4')}/>`);
  const ghep = [
    () => { const [q, n, a] = pick(GH); return NUM(q, n, `Chỉ tay vào từng hình rồi đếm: có ${n} hình.`, a === 'nha' ? nha : a, { inp: 0, min: 1 }); },
    () => { const n = ri(2, 6); return NUM('Hình chữ nhật này được ghép từ mấy hình vuông bằng nhau?', n, `Đếm lần lượt từ trái sang phải: có ${n} hình vuông.`, svgWrap(n * 40 + 20, 60, Array.from({ length: n }, (_, i) => `<rect x="${10 + i * 40}" y="10" width="40" height="40" ${st(FC[i % 5])}/>`).join('')), { inp: 0, min: 1 }); },
    () => { const [p, c] = pick([['Mái nhà', 'hình tam giác'], ['Cửa ra vào', 'hình chữ nhật']]); return Q(`Trong bức tranh ngôi nhà, <b>${p.toLowerCase()}</b> là hình gì?`, up(c), S4.map(up), `${p} có dạng ${c}.`, nha); },
    () => NUM('Xếp một hình tam giác, mỗi cạnh dùng 1 que tính. Cần mấy que tính?', 3, 'Hình tam giác có 3 cạnh nên cần 3 que tính.', '', { inp: 0, min: 1 }),
    ...B(`
Ghép 2 hình vuông bằng nhau cạnh nhau, ta được hình gì?|Hình chữ nhật|Hình tròn|Hình tam giác # Hai hình vuông xếp liền nhau thành một hình dài hơn: hình chữ nhật.
Ghép 4 hình vuông bằng nhau thành 2 hàng, mỗi hàng 2 hình, ta được hình gì?|Hình vuông|Hình tròn|Hình tam giác # Mỗi cạnh của hình mới đều dài bằng 2 cạnh hình vuông nhỏ.
Cắt hình vuông theo đường nối hai góc đối diện, ta được 2 hình gì?|Hình tam giác|Hình tròn|Hình vuông # Đường cắt chéo chia hình vuông thành 2 hình tam giác.
Xếp 1 hình vuông (mỗi cạnh 1 que tính) cần mấy que tính?|4 que|3 que|5 que|2 que # Hình vuông có 4 cạnh.
Muốn xếp mái nhà nhọn, em chọn hình nào?|Hình tam giác|Hình tròn|Hình vuông # Hình tam giác có một góc nhọn ở trên.
Muốn xếp bánh xe ô tô, em chọn hình nào?|Hình tròn|Hình tam giác|Hình vuông # Bánh xe có dạng hình tròn.
Muốn ghép hình ông mặt trời, em chọn hình nào làm khuôn mặt?|Hình tròn|Hình tam giác|Hình chữ nhật # Mặt trời có dạng tròn.
Gấp đôi tờ giấy hình vuông cho hai cạnh đối diện trùng nhau, mỗi phần là hình gì?|Hình chữ nhật|Hình tròn|Hình tam giác # Mỗi phần có hai cạnh dài và hai cạnh ngắn.
Ghép 2 hình tam giác như nhau (cắt ra từ một hình vuông) có thể được hình nào?|Hình vuông|Hình tròn|Không ghép được hình nào # Ghép lại đúng như lúc chưa cắt thì được hình vuông.`)];
  /* khối */
  const K4 = ['khối lập phương', 'khối hộp chữ nhật', 'khối trụ', 'khối cầu'];
  const VK = { 'khối lập phương': ['🎲 Con xúc xắc', '🧊 Viên đá vuông vức, các mặt đều là hình vuông', '🟥 Khối ru-bích'], 'khối hộp chữ nhật': ['🧃 Hộp sữa giấy', '📦 Hộp đựng giày', '🧱 Viên gạch xây nhà', '📚 Quyển từ điển dày'], 'khối trụ': ['🥫 Lon nước ngọt', '🔋 Viên pin tiểu', '🥁 Cái trống tròn', '🕯️ Cây nến tròn'], 'khối cầu': ['⚽ Quả bóng đá', '🔮 Viên bi', '🌍 Quả địa cầu', '🏀 Quả bóng rổ'] };
  const mini = L => `<div class="emo-row">${L.map(k => `<span style="display:inline-block;zoom:.55">${solidSVG(k)}</span>`).join('')}</div>`;
  const khoi = set => [
    () => { const k = pick(set), v = pick(VK[k]); return Q(`<b>${v}</b> có dạng khối gì?`, up(k), set.map(up), `${v.replace(/^\S+ /, '').split(',')[0]} có dạng ${k}.`); },
    () => { const k = pick(set), o = K4.filter(x => x !== k); return Q(`Đồ vật nào có dạng <b>${k}</b>?`, pick(VK[k]), (set.length < 4 ? [...set.filter(x => x !== k), ...o] : o).slice(0, 3).map(x => pick(VK[x])), `Tìm đồ vật có hình dáng giống ${k}.`); },
    () => { const k = pick(set), L = shuf(set.flatMap(s => Array(s === k ? ri(2, 3) : ri(1, 2)).fill(s))), n = L.filter(x => x === k).length; return NUM(`Có mấy <b>${k}</b>?`, n, `Đếm lần lượt từng ${k}: có ${n} khối.`, mini(L), { inp: 0, min: 1 }); },
    () => { const [a, b] = sample(set, 2); return Q('Khối thích hợp đặt tiếp theo vào dãy là khối nào?', up(a), (set.length > 2 ? set : K4).map(up), `Các khối lặp lại: ${a}, ${b}. Tiếp theo là ${a}.`, mini([a, b, a, b])); },
  ];
  const LP = B(`
Các mặt của khối lập phương là hình gì?|Hình vuông|Hình tròn|Hình tam giác # Khối lập phương có các mặt đều là hình vuông.
Khối nào có tất cả các mặt đều là hình vuông?|Khối lập phương|Khối trụ|Khối cầu # Con xúc xắc là ví dụ: mặt nào cũng là hình vuông.
Xếp 2 khối lập phương bằng nhau liền nhau, ta được khối gì?|Khối hộp chữ nhật|Khối cầu|Khối trụ # Khối mới dài hơn, có dạng khối hộp chữ nhật.
Hộp phấn dài, có mặt trên là hình chữ nhật. Hộp phấn có dạng khối gì?|Khối hộp chữ nhật|Khối cầu|Khối trụ # Hộp phấn có các mặt phẳng, dài và rộng khác nhau.
Khối lập phương có lăn được như quả bóng không?|Không|Có # Các mặt của khối lập phương đều phẳng nên không lăn như quả bóng.
Muốn xếp chồng thành tháp thật vững, em chọn các khối nào?|Khối lập phương|Quả bóng|Viên bi # Mặt phẳng xếp chồng lên nhau rất vững.
Bể cá có mặt trước là hình chữ nhật, em gọi bể cá có dạng khối gì?|Khối hộp chữ nhật|Khối cầu|Khối trụ # Bể cá kiểu này có dạng khối hộp chữ nhật.`);
  const thap = () => { const n = ri(2, 7); return NUM('Có mấy khối lập phương nhỏ được xếp chồng lên nhau?', n, `Đếm từ dưới lên trên: có ${n} khối.`, svgWrap(90, n * 26 + 24, Array.from({ length: n }, (_, i) => { const y = 14 + (n - 1 - i) * 26; return `<rect x="20" y="${y}" width="28" height="26" ${st('#c8e6c9')}/><polygon points="48,${y} 60,${y - 9} 60,${y + 17} 48,${y + 26}" ${st('#81c784')}/>`; }).join('') + `<polygon points="20,14 32,5 60,5 48,14" ${st('#a5d6a7')}/>`), { inp: 0, min: 1 }); };
  const TC = B(`
Hai mặt đáy của khối trụ là hình gì?|Hình tròn|Hình vuông|Hình tam giác # Nhìn lon nước ngọt: mặt trên và mặt dưới đều là hình tròn.
Khối nào lăn được về mọi phía?|Khối cầu|Khối lập phương|Khối hộp chữ nhật # Khối cầu tròn đều nên lăn về phía nào cũng được.
Khối nào vừa đứng vững trên mặt đáy, vừa lăn được khi nằm ngang?|Khối trụ|Khối cầu|Khối lập phương # Khối trụ có 2 mặt đáy phẳng và phần thân cong.
Vật nào KHÔNG có dạng khối cầu?|Hộp sữa Ông Thọ|Quả bóng đá|Viên bi|Quả bóng tennis # Hộp sữa Ông Thọ có dạng khối trụ.
Vật nào KHÔNG có dạng khối trụ?|Quả bóng bàn|Lon nước ngọt|Ống tre cắt bằng hai đầu|Viên pin tiểu # Quả bóng bàn có dạng khối cầu.
Xếp chồng 2 khối trụ bằng nhau (khít mặt đáy), ta được khối gì?|Khối trụ|Khối cầu|Khối lập phương # Khối mới cao hơn nhưng vẫn là khối trụ.
Khối nào có 2 mặt phẳng hình tròn?|Khối trụ|Khối cầu|Khối lập phương|Khối hộp chữ nhật # Đó là hai mặt đáy của khối trụ.
Khối nào không có mặt phẳng nào?|Khối cầu|Khối trụ|Khối lập phương|Khối hộp chữ nhật # Bề mặt khối cầu cong ở mọi chỗ.
Thùng nước tròn, đáy phẳng có dạng khối gì?|Khối trụ|Khối cầu|Khối lập phương # Thùng có hai đáy hình tròn và thân cong.
Vì sao người ta khó xếp chồng các quả bóng lên nhau?|Vì quả bóng có dạng khối cầu, không có mặt phẳng|Vì quả bóng nặng|Vì quả bóng có màu # Không có mặt phẳng nên dễ lăn.`);
  SK.tb_phang = mixK(phang); SK.tb_ghep = mixK(ghep, phang.slice(0, 2)); SK.tb_lapphuong = mixK(khoi(['khối lập phương', 'khối hộp chữ nhật']), LP, [thap]); SK.tb_trucau = mixK(khoi(K4), TC);
  SK.tb_onhinh1 = mixK(phang, khoi(['khối lập phương', 'khối hộp chữ nhật']), LP);

  /* ================= LỚP 4: VUÔNG GÓC, SONG SONG, HÌNH BÌNH HÀNH, HÌNH THOI ================= */
  const ln = (x1, y1, x2, y2, c = G) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
  const goc = (x, y, sx = 1, sy = -1) => `<path d="M${x + 12 * sx},${y} v${12 * sy} h${-12 * sx}" fill="none" stroke="#c62828" stroke-width="2"/>`;
  const PIC = {
    vg: () => { const a = ri(-25, 25); return `<g transform="rotate(${a} 100 65)">${ln(30, 65, 170, 65)}${ln(100, 10, 100, 120)}${goc(100, 65)}</g>`; },
    ss: () => { const a = ri(-20, 20), d = ri(36, 50); return `<g transform="rotate(${a} 100 65)">${ln(30, 65 - d / 2, 170, 65 - d / 2)}${ln(30, 65 + d / 2, 170, 65 + d / 2)}</g>`; },
    cat: () => { const a = ri(-15, 15); return `<g transform="rotate(${a} 100 65)">${ln(30, 65, 170, 65)}${ln(65, 15, 135, 115)}</g>`; },
  };
  const TEN = { vg: 'Vuông góc với nhau', ss: 'Song song với nhau', cat: 'Cắt nhau nhưng không vuông góc' };
  const nhin = () => { const k = pick(['vg', 'ss', 'cat']); return Q('Hai đường thẳng trong hình <b>có quan hệ</b> gì?', TEN[k], Object.values(TEN), k === 'vg' ? 'Hai đường thẳng cắt nhau tạo thành góc vuông (có kí hiệu góc vuông) nên vuông góc với nhau.' : k === 'ss' ? 'Hai đường thẳng luôn cách đều nhau, kéo dài mãi cũng không cắt nhau nên song song.' : 'Hai đường thẳng cắt nhau tại một điểm nhưng các góc không phải góc vuông.', svgWrap(200, 130, PIC[k]())); };
  const HT = { // hình có cặp cạnh vuông góc / song song: [svg, cặp vuông góc, cặp song song]
    'hình thang vuông ABCD': [`${ln(50, 25, 120, 25)}${ln(120, 25, 175, 110)}${ln(175, 110, 50, 110)}${ln(50, 110, 50, 25)}${goc(50, 110)}${goc(50, 25, 1, 1)}${T(40, 22, 'A')}${T(130, 22, 'B')}${T(186, 124, 'C')}${T(38, 124, 'D')}`, [['AD', 'AB'], ['AD', 'DC']], [['AB', 'DC']], ['AB', 'BC', 'DC', 'AD']],
    'hình chữ nhật MNPQ': [`${ln(35, 30, 175, 30)}${ln(175, 30, 175, 105)}${ln(175, 105, 35, 105)}${ln(35, 105, 35, 30)}${T(25, 28, 'M')}${T(186, 28, 'N')}${T(186, 118, 'P')}${T(25, 118, 'Q')}`, [['MN', 'NP'], ['NP', 'PQ'], ['PQ', 'QM'], ['QM', 'MN']], [['MN', 'PQ'], ['NP', 'QM']], ['MN', 'NP', 'PQ', 'QM']],
    'hình tam giác vuông ABC': [`${ln(45, 20, 45, 110)}${ln(45, 110, 175, 110)}${ln(175, 110, 45, 20)}${goc(45, 110)}${T(35, 18, 'B')}${T(33, 124, 'A')}${T(187, 122, 'C')}`, [['AB', 'AC']], [], ['AB', 'AC', 'BC']],
  };
  const canh = kind => () => {
    const [n, [a, vg, ss, all]] = pick(Object.entries(HT).filter(([, x]) => kind === 'vg' || x[2].length)), key = p => p.slice().sort().join(), ok = kind === 'vg' ? vg : ss, c = pick(ok), okS = new Set(ok.map(key)), oth = [];
    all.forEach((x, i) => all.slice(i + 1).forEach(y => { if (!okS.has(key([x, y]))) oth.push([x, y]); })); if (oth.length < 2) return null;
    return Q(`Trong ${n}, cặp cạnh nào <b>${kind === 'vg' ? 'vuông góc' : 'song song'}</b> với nhau?`, `${c[0]} và ${c[1]}`, sample(oth, Math.min(3, oth.length)).map(x => x.join(' và ')), kind === 'vg' ? `${c[0]} và ${c[1]} cắt nhau tạo thành góc vuông nên vuông góc với nhau.` : `${c[0]} và ${c[1]} kéo dài mãi cũng không cắt nhau nên song song với nhau.`, svgWrap(205, 132, a));
  };
  const dem = kind => () => { const [n, [a, vg, ss]] = pick(Object.entries(HT)); const L = kind === 'vg' ? vg : ss; return NUM(`Trong ${n} có mấy cặp cạnh <b>${kind === 'vg' ? 'vuông góc' : 'song song'}</b> với nhau?`, L.length, L.length ? `Đó là: ${L.map(x => x.join(' và ')).join('; ')}.` : 'Các cạnh của hình tam giác đều cắt nhau nên không có cặp cạnh song song.', svgWrap(205, 132, a), { inp: 0, min: 0, w: [0, 1, 2, 3, 4].filter(x => x !== L.length) }); };
  const VG = B(`
Dùng dụng cụ nào để kiểm tra hai đường thẳng có vuông góc không?|Ê ke|Com pa|Thước dây|Bút chì # Đặt góc vuông của ê ke vào góc tạo bởi hai đường thẳng.
Góc tạo bởi hai đường thẳng vuông góc có số đo là bao nhiêu độ?|90°|45°|60°|180° # Góc vuông có số đo 90°.
Hai đường thẳng cắt nhau tạo thành một góc vuông thì ba góc còn lại là góc gì?|Đều là góc vuông|Góc nhọn|Góc tù|Góc bẹt # Hai đường thẳng vuông góc tạo thành 4 góc vuông.
Hình ảnh nào cho ta hai đường thẳng vuông góc?|Hai mép liền nhau của bảng lớp|Hai đường ray tàu hỏa|Hai mép đối diện của quyển vở|Hai kim đồng hồ lúc 6 giờ # Hai mép liền nhau của bảng gặp nhau ở góc vuông.
Kim giờ và kim phút của đồng hồ vuông góc với nhau lúc mấy giờ?|3 giờ|6 giờ|12 giờ|1 giờ # Lúc 3 giờ, hai kim tạo thành góc vuông.
Hình nào có 4 góc vuông?|Hình chữ nhật|Hình tam giác vuông|Hình thoi có góc nhọn|Hình bình hành có góc tù # Hình chữ nhật và hình vuông có 4 góc vuông.
Chữ in hoa nào có hai nét vuông góc với nhau?|L|V|S|O # Chữ L có nét đứng vuông góc với nét ngang.
Đường thẳng a vuông góc với đường thẳng b thì có thể nói:|Đường thẳng b vuông góc với đường thẳng a|Đường thẳng b song song với đường thẳng a|Hai đường thẳng không cắt nhau|Hai đường thẳng tạo thành góc nhọn # Quan hệ vuông góc có tính hai chiều.`);
  const VE = B(`
Vẽ đường thẳng đi qua điểm E và vuông góc với đường thẳng AB, bước đầu tiên là gì?|Đặt một cạnh góc vuông của ê ke trùng với đường thẳng AB|Vẽ một đường tròn tâm E|Đo độ dài AB|Vẽ một đường thẳng bất kì qua E # Sau đó trượt ê ke cho tới khi cạnh góc vuông kia chạm điểm E.
Khi vẽ hai đường thẳng vuông góc, ta trượt ê ke theo đường thẳng AB đến khi nào thì dừng?|Cạnh góc vuông thứ hai gặp điểm E|Ê ke ra khỏi giấy|Ê ke chạm điểm A|Ê ke quay nửa vòng # Rồi vạch một đường thẳng theo cạnh đó.
Qua một điểm cho trước, vẽ được mấy đường thẳng vuông góc với đường thẳng AB?|1|2|3|Rất nhiều # Chỉ có một đường thẳng như vậy.
Đường cao của tam giác ABC vẽ từ đỉnh A có đặc điểm gì?|Đi qua A và vuông góc với cạnh BC|Đi qua A và song song với BC|Nối A với điểm B|Chia BC thành hai phần bằng nhau trong mọi tam giác # Đường cao luôn vuông góc với cạnh đáy.
Dụng cụ cần dùng để vẽ hai đường thẳng vuông góc là gì?|Thước thẳng và ê ke|Com pa và tẩy|Cân và thước dây|Thước đo góc hỏng # Ê ke có sẵn một góc vuông.
Vẽ xong hai đường thẳng vuông góc, em kiểm tra lại bằng cách nào?|Đặt góc vuông của ê ke vào góc vừa vẽ|Nhìn bằng mắt là đủ|Đo chu vi tờ giấy|Tô màu hai đường thẳng # Nếu khít thì đó là góc vuông.
Để vẽ hình chữ nhật dài 6 cm, rộng 4 cm, sau khi vẽ đoạn AB = 6 cm, em làm gì tiếp?|Vẽ đường thẳng vuông góc với AB tại A, lấy AD = 4 cm|Vẽ đường thẳng song song với AB qua A|Vẽ đường tròn tâm A|Vẽ AD dài 6 cm, không cần vuông góc # Các cạnh liền nhau của hình chữ nhật vuông góc với nhau.
Vẽ hình vuông cạnh 5 cm, bốn cạnh phải dài bao nhiêu và các góc phải thế nào?|Đều dài 5 cm, các góc đều vuông|Đều dài 5 cm, góc nào cũng được|Hai cạnh 5 cm, hai cạnh 3 cm|Các góc đều nhọn # Hình vuông có 4 cạnh bằng nhau và 4 góc vuông.`);
  const SS = B(`
Hình ảnh nào cho ta hai đường thẳng song song?|Hai đường ray thẳng của tàu hỏa|Hai mép liền nhau của bảng|Hai kim đồng hồ lúc 3 giờ|Hai nét của chữ V # Hai đường ray luôn cách đều nhau, không gặp nhau.
Hai đường thẳng song song có mấy điểm chung?|0|1|2|Rất nhiều # Chúng không bao giờ cắt nhau.
Các dòng kẻ ngang trong vở ô li có quan hệ gì với nhau?|Song song|Vuông góc|Cắt nhau|Trùng nhau # Các dòng kẻ cách đều, không cắt nhau.
Hình vuông có mấy cặp cạnh song song?|2|1|3|4 # Mỗi cặp cạnh đối diện song song với nhau.
Kéo dài hai cạnh đối diện của hình chữ nhật về hai phía, điều gì xảy ra?|Không bao giờ gặp nhau|Gặp nhau tại một điểm|Tạo thành góc vuông|Gặp nhau tại hai điểm # Hai cạnh đối diện của hình chữ nhật song song.
Chữ in hoa nào có hai nét song song với nhau?|H|V|X|L # Hai nét đứng của chữ H song song.
Hai đường thẳng cùng vuông góc với một đường thẳng thì chúng thế nào với nhau?|Song song|Vuông góc|Cắt nhau ở một điểm|Tạo thành góc nhọn # Ví dụ hai cạnh bên của hình chữ nhật cùng vuông góc với cạnh đáy.
Trong lớp học, hai vật nào cho hình ảnh đường thẳng song song?|Mép trên và mép dưới của bảng|Mép trên và mép bên của bảng|Chân bàn và mặt bàn|Hai cạnh liền nhau của cửa sổ # Hai mép đối diện luôn cách đều nhau.`);
  const VS = B(`
Để vẽ đường thẳng đi qua M và song song với đường thẳng AB, trước hết vẽ gì?|Đường thẳng đi qua M và vuông góc với AB|Đường tròn tâm M|Đường thẳng MA|Đường thẳng MB # Sau đó vẽ tiếp đường thẳng qua M vuông góc với đường vừa vẽ.
Đường thẳng MN vuông góc với AB. Qua M vẽ CD vuông góc với MN thì CD và AB thế nào?|Song song với nhau|Vuông góc với nhau|Cắt nhau tại M|Trùng nhau # Hai đường thẳng cùng vuông góc với MN thì song song.
Vẽ hai đường thẳng song song bằng ê ke, ta phải vẽ mấy lần góc vuông?|2 lần|1 lần|3 lần|Không lần nào # Vẽ một đường vuông góc với AB, rồi vẽ đường vuông góc với đường đó.
Qua điểm M nằm ngoài đường thẳng AB, vẽ được mấy đường thẳng song song với AB?|1|2|3|Rất nhiều # Chỉ có một đường thẳng như vậy.
Kiểm tra hai đường thẳng vừa vẽ có song song không, em làm thế nào?|Đo khoảng cách giữa chúng ở hai chỗ, thấy bằng nhau|Đo độ dài hai đường thẳng|Xem có cùng màu không|Đo góc nhọn # Hai đường thẳng song song luôn cách đều nhau.
Vẽ đoạn thẳng trên giấy ô li, cách nào cho hai đoạn song song?|Vẽ theo hai dòng kẻ ngang khác nhau|Vẽ một đoạn theo dòng kẻ ngang, một đoạn theo dòng kẻ dọc|Vẽ hai đoạn cắt nhau|Vẽ hai đoạn chung một đầu # Các dòng kẻ ngang song song với nhau.
Dụng cụ nào giúp vẽ hai đường thẳng song song?|Thước thẳng và ê ke|Com pa hỏng|Cái cân|Đồng hồ # Dùng ê ke vẽ hai góc vuông liên tiếp.`);
  const pg = (k) => k === 'bh' ? svgWrap(220, 130, `<polygon points="70,25 200,25 150,105 20,105" ${st('#c8e6c9')}/>${T(62, 20, 'A')}${T(208, 20, 'B')}${T(158, 122, 'C')}${T(12, 122, 'D')}`) : svgWrap(220, 150, `<polygon points="110,15 185,75 110,135 35,75" ${st('#ffe0b2')}/>${T(110, 12, 'A', 13)}${T(196, 80, 'B')}${T(110, 149, 'C', 13)}${T(24, 80, 'D')}`);
  const BH = [
    () => { const [s, c, o] = pick([['AB', 'DC', ['AD', 'BC']], ['AD', 'BC', ['AB', 'DC']], ['BC', 'AD', ['AB', 'DC']], ['DC', 'AB', ['AD', 'BC']]]), k = pick(['bh', 'thoi']); return Q(`Trong ${k === 'bh' ? 'hình bình hành' : 'hình thoi'} ABCD, cạnh <b>${s}</b> song song với cạnh nào?`, c, o, `Các cạnh đối diện song song với nhau: ${s} // ${c}.`, pg(k)); },
    () => { const a = ri(4, 15), b = a + ri(1, 9), [s, v] = pick([['DC', b], ['BC', a]]); return NUM(`Hình bình hành ABCD có AB = ${b} cm, AD = ${a} cm. Độ dài cạnh ${s} là bao nhiêu?`, v, `Hai cạnh đối diện của hình bình hành bằng nhau: ${s} = ${s === 'DC' ? 'AB' : 'AD'} = ${v} cm.`, pg('bh'), { u: 'cm', w: [v === a ? b : a] }); },
    () => { const a = ri(3, 25); return NUM(`Hình thoi có một cạnh dài ${a} cm. Tính tổng độ dài bốn cạnh của hình thoi.`, 4 * a, BG([['Tổng độ dài bốn cạnh của hình thoi là:', `${a} × 4 = ${4 * a} (cm)`]], `${4 * a} cm`, 'Hình thoi có 4 cạnh bằng nhau.'), pg('thoi'), { u: 'cm', w: [2 * a] }); },
    () => { const a = ri(4, 20), b = a + ri(1, 12); return NUM(`Hình bình hành có hai cạnh liền nhau dài ${b} cm và ${a} cm. Tính tổng độ dài bốn cạnh.`, 2 * (a + b), BG([['Tổng độ dài bốn cạnh của hình bình hành là:', `(${b} + ${a}) × 2 = ${2 * (a + b)} (cm)`]], `${2 * (a + b)} cm`, 'Các cạnh đối diện của hình bình hành bằng nhau.'), pg('bh'), { u: 'cm', w: [a + b] }); },
    () => { const a = ri(3, 12); return NUM(`Uốn một sợi dây thép dài ${4 * a} cm vừa đủ thành một hình thoi. Mỗi cạnh hình thoi dài bao nhiêu?`, a, BG([['Độ dài mỗi cạnh của hình thoi là:', `${4 * a} : 4 = ${a} (cm)`]], `${a} cm`, 'Hình thoi có 4 cạnh bằng nhau nên lấy tổng chia cho 4.'), '', { u: 'cm', w: [2 * a] }); },
    () => { const s = ['hình bình hành', 'hình thoi', 'hình thang', 'hình tam giác', 'hình chữ nhật'], k = pick(s.slice(0, 2)); return Q('Đây là hình gì?', up(k), sample(s.filter(x => x !== k), 3).map(up), k === 'hình thoi' ? 'Bốn cạnh bằng nhau, hai cặp cạnh đối diện song song: hình thoi.' : 'Hai cặp cạnh đối diện song song và bằng nhau: hình bình hành.', shapeSVG(k, pick(FC))); },
    ...B(`
Hình bình hành có đặc điểm gì?|Hai cặp cạnh đối diện song song và bằng nhau|Bốn góc đều vuông|Chỉ một cặp cạnh song song|Có ba cạnh # Đây là đặc điểm nhận biết hình bình hành.
Hình thoi có đặc điểm gì?|Hai cặp cạnh đối diện song song và bốn cạnh bằng nhau|Bốn góc luôn vuông|Chỉ có hai cạnh bằng nhau|Không có cạnh song song # Hình thoi giống hình bình hành nhưng cả 4 cạnh bằng nhau.
Hai đường chéo của hình thoi thế nào với nhau?|Vuông góc với nhau|Song song với nhau|Không cắt nhau|Luôn dài bằng nhau # Dùng ê ke kiểm tra: hai đường chéo hình thoi vuông góc.
Hình bình hành có mấy cặp cạnh song song?|2|1|3|4 # AB song song với DC, AD song song với BC.
Vật nào có mặt dạng hình thoi?|Họa tiết quân rô trong bộ bài|Bánh xe|Tờ giấy A4|Biển báo tròn # Quân rô là hình thoi.
Phát biểu nào đúng?|Hình thoi có 4 cạnh bằng nhau|Hình thoi có 4 góc luôn bằng 60°|Hình bình hành có 4 cạnh luôn bằng nhau|Hình bình hành có 3 cặp cạnh song song # Hình bình hành chỉ cần hai cạnh đối diện bằng nhau.
Mỗi hình thoi có mấy đường chéo?|2|1|3|4 # Nối hai cặp đỉnh đối diện được 2 đường chéo.`)];
  const chung4 = [() => SK.perpPar({}), nhin];
  SK.tb_vg = mixK(VG, [canh('vg'), dem('vg'), nhin], chung4); SK.tb_vevg = mixK(VE, VE, [canh('vg'), nhin]); SK.tb_ss = mixK(SS, [canh('ss'), dem('ss'), nhin], chung4); SK.tb_vess = mixK(VS, VS, [canh('ss'), nhin]); SK.tb_bhthoi = mixK(BH);

  /* ================= LỚP 6: CHIA HẾT, SỐ NGUYÊN TỐ ================= */
  const RL = { 2: 'chữ số tận cùng là 0; 2; 4; 6; 8', 5: 'chữ số tận cùng là 0 hoặc 5', 3: 'tổng các chữ số chia hết cho 3', 9: 'tổng các chữ số chia hết cho 9' }, cs = n => [...String(n)].reduce((a, b) => a + +b, 0);
  const near = (n, k) => { const L = []; for (let x = n - 11; L.length < 6; x++) if (x % k && x > 0) L.push(x); return sample(L, 3); };
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }, PR = Array.from({ length: 200 }, (_, i) => i).filter(isP);
  const fac = n => { const r = []; for (let p = 2; n > 1; p++) while (n % p === 0) { r.push(p); n /= p; } return r; }, facS = n => { const m = {}; fac(n).forEach(p => m[p] = (m[p] || 0) + 1); return Object.entries(m).map(([p, e]) => e > 1 ? `${p}<sup>${e}</sup>` : p).join(' · '); };
  const uoc = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0);
  const quanhe = [
    () => { const k = pick([3, 4, 6, 7, 8, 9, 11]), a = k * ri(5, 15), b = k * ri(2, 4), c = b + ri(1, k - 1), op = pick(['+', '−']); return Q(`Tổng hoặc hiệu nào <b>chia hết cho ${k}</b>? (không tính kết quả)`, `${a} ${op} ${b}`, [`${a} ${op} ${c}`, `${a + 1} + ${b}`, `${a} + ${b + 1}`], `${a} ⋮ ${k} và ${b} ⋮ ${k} nên ${a} ${op} ${b} chia hết cho ${k}. Ở các câu còn lại chỉ có một số chia hết cho ${k}.`); },
    () => { const k = pick([4, 6, 7, 8, 9]), a = k * ri(3, 12), r = ri(1, k - 1); return NUM(`Tìm số tự nhiên x <b>nhỏ nhất, khác 0</b> để (${a + r} + x) chia hết cho ${k}.`, k - r, `${a + r} chia ${k} dư ${r}. Muốn tổng chia hết cho ${k} thì x nhỏ nhất là ${k} − ${r} = ${k - r}.`, '', { min: 1, w: [r] }); },
    () => { const n = pick([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48]), u = uoc(n); return NUM(`Số ${n} có bao nhiêu ước (là số tự nhiên)?`, u.length, `Ư(${n}) = {${u.join('; ')}}: có ${u.length} ước.`, '', { min: 1, w: [u.length - 2] }); },
    () => { const n = pick([18, 24, 28, 30, 36, 40, 42, 45]), u = uoc(n), c = pick(u.slice(1, -1)), w = sample(Array.from({ length: n - 1 }, (_, i) => i + 2).filter(x => n % x), 3); return Q(`Số nào là <b>ước</b> của ${n}?`, c, w, `${n} : ${c} = ${n / c} (chia hết) nên ${c} là ước của ${n}.`); },
    () => { const k = ri(6, 15), c = k * ri(3, 9); return Q(`Số nào là <b>bội</b> của ${k}?`, c, near(c, k), `${c} = ${k} · ${c / k} nên ${c} là bội của ${k}.`); },
    () => { const k = ri(4, 12), m = pick([30, 40, 50, 60]), n = Math.floor(m / k) + (m % k ? 1 : 0); return NUM(`Có bao nhiêu bội của ${k} nhỏ hơn ${m} (kể cả số 0)?`, n, `Các bội đó là: ${Array.from({ length: n }, (_, i) => i * k).join('; ')}. Có ${n} số.`, '', { min: 1, w: [n - 1] }); },
    () => { const n = pick([24, 30, 36, 40, 42, 48]), lo = pick([4, 5, 6]), u = uoc(n).filter(d => d >= lo); return NUM(`Cô chia đều ${n} bạn thành các nhóm, mỗi nhóm có ít nhất ${lo} bạn và chia được ít nhất 2 nhóm. Hỏi có bao nhiêu cách chia?`, u.length - 1, `Số bạn mỗi nhóm là ước của ${n}, từ ${lo} trở lên và nhỏ hơn ${n}: ${u.slice(0, -1).join('; ')}. Có ${u.length - 1} cách.`, '', { min: 1, w: [u.length] }); },
    ...B(`
Nếu a ⋮ m và b ⋮ m thì khẳng định nào đúng?|(a + b) ⋮ m|(a + b) không chia hết cho m|a = b|a ⋮ b # Tính chất chia hết của một tổng.
Nếu a ⋮ m và b không chia hết cho m thì (a + b) thế nào?|Không chia hết cho m|Luôn chia hết cho m|Luôn là số chẵn|Luôn bằng m # Chỉ một số hạng không chia hết thì tổng không chia hết.
Số nào là ước của mọi số tự nhiên khác 0?|1|0|2|10 # Mọi số tự nhiên đều chia hết cho 1.
Số nào là bội của mọi số tự nhiên khác 0?|0|1|2|100 # 0 chia hết cho mọi số khác 0.
Nếu 48 = 6 · 8 thì phát biểu nào đúng?|6 là ước của 48|48 là ước của 6|6 là bội của 48|8 là bội của 48 # 48 chia hết cho 6 nên 6 là ước, 48 là bội.
Tích 5 · 14 · 9 chắc chắn chia hết cho số nào?|14|11|13|16 # Trong tích có thừa số 14.`)];
  const dauhieu = [
    () => { const k = pick([2, 3, 5, 9]), n = ri(12, 999) * k; return Q(`Số nào chia hết cho <b>${k}</b>?`, fmt(n), near(n, k).map(fmt), `Số chia hết cho ${k} khi có ${RL[k]}. ${k === 3 || k === 9 ? `Tổng các chữ số của ${fmt(n)} là ${cs(n)}.` : ''}`); },
    () => { const k = pick([3, 9]), a = ri(1, 9), b = ri(0, 9), c = ri(0, 9), s = a + b + c, L = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => (s + d) % k === 0); if (k === 9 && L.length > 1) return null; return Q(`Thay * bằng chữ số nào để số <b>${a}${b}*${c}</b> chia hết cho ${k}?`, pick(L), sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => !L.includes(d)), 3), `Tổng các chữ số đã biết: ${a} + ${b} + ${c} = ${s}. Cần thêm * để tổng chia hết cho ${k}: * ∈ {${L.join('; ')}}.`); },
    () => { const n = ri(3, 98) * 10; return Q('Số nào chia hết cho <b>cả 2 và 5</b>?', n, [n + 5, n + 2, n + 4], 'Số chia hết cho cả 2 và 5 thì có chữ số tận cùng là 0.'); },
    () => { let n = ri(20, 300) * 3; while (n % 9 === 0) n += 3; return Q('Số nào chia hết cho 3 mà <b>không</b> chia hết cho 9?', n, [n - n % 9, n - n % 9 + 9, n + 1], `Tổng các chữ số của ${n} là ${cs(n)}: chia hết cho 3 nhưng không chia hết cho 9.`); },
    () => { const D = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2); D.push(0); const k = pick([2, 5]), P = []; D.forEach(a => D.forEach(b => D.forEach(c => { if (a && a !== b && b !== c && a !== c) P.push(100 * a + 10 * b + c); }))); const n = P.filter(x => x % k === 0).length; return NUM(`Dùng cả ba chữ số ${shuf(D).join('; ')} (mỗi chữ số một lần), viết được bao nhiêu số có ba chữ số chia hết cho ${k}?`, n, `Các số đó là: ${P.filter(x => x % k === 0).join('; ')}. Có ${n} số.`, '', { min: 0, w: [P.length] }); },
    () => { const k = pick([3, 5, 9]), n = ri(5, 30) * k, r = ri(1, k - 1), v = pick(['quả cam', 'cái kẹo', 'quyển vở']); return Q(`Có ${n + r} ${v}, chia đều vào ${k} túi thì có thừa không?`, `Có, thừa ${r} ${v}`, ['Không thừa', `Có, thừa ${k} ${v}`, r > 1 ? `Có, thừa ${r - 1} ${v}` : `Có, thừa ${r + 1} ${v}`], `${n + r} = ${k} · ${n / k} + ${r}. Số dư là ${r}.`); },
    () => { const a = ri(2, 9) * 100 + ri(0, 9) * 10 + pick([0, 5]), b = ri(1, 9) * 10 + pick([0, 5]), c = pick([1, 2, 3, 4, 6, 7, 8, 9]) + 10 * ri(1, 9); return Q('Tổng nào <b>chia hết cho 5</b>?', `${a} + ${b}`, [`${a} + ${c}`, `${b} + ${c}`, `${a + 5} + ${c}`], 'Cả hai số hạng có tận cùng là 0 hoặc 5 thì tổng chia hết cho 5; nếu chỉ một số hạng chia hết cho 5 thì tổng không chia hết.'); },
    ...B(`
Phát biểu nào đúng?|Số chia hết cho 9 thì chia hết cho 3|Số chia hết cho 3 thì chia hết cho 9|Số lẻ thì chia hết cho 3|Số có tận cùng là 3 thì chia hết cho 3 # Ví dụ 6 chia hết cho 3 nhưng không chia hết cho 9.
Dấu hiệu chia hết cho 9 dựa vào đâu?|Tổng các chữ số|Chữ số tận cùng|Chữ số đầu tiên|Số chữ số # Tổng các chữ số chia hết cho 9 thì số đó chia hết cho 9.
Số chẵn nhỏ nhất có ba chữ số chia hết cho 9 là số nào?|108|100|106|117 # 1 + 0 + 8 = 9 và 108 là số chẵn; 117 là số lẻ.
Số lớn nhất có hai chữ số chia hết cho cả 2 và 5 là số nào?|90|95|98|99 # Tận cùng là 0, lớn nhất có hai chữ số: 90.
Số nào chia hết cho cả 2; 3; 5 và 9?|180|150|120|145 # Tận cùng là 0 và tổng chữ số 1 + 8 + 0 = 9.`)];
  const nguyento = [
    () => { const p = pick(PR.filter(x => x > 10 && x < 100)); return Q('Số nào là <b>số nguyên tố</b>?', p, sample([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 99, 25, 35, 45].filter(x => x !== p), 3), `${p} chỉ có hai ước là 1 và ${p}.`); },
    () => { const c = pick([21, 27, 33, 39, 49, 51, 57, 77, 87, 91, 93]), f = fac(c); return Q('Số nào là <b>hợp số</b>?', c, sample(PR.filter(x => x > 10 && x < 100), 3), `${c} = ${f.join(' · ')} nên ${c} có nhiều hơn hai ước.`); },
    () => { const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 72, 75, 84, 90, 100]), W = new Set(); for (const m of shuf([n + 2, n - 2, n + 4, n - 3, n + 6, n * 2, n + 10, n / 2])) if (Number.isInteger(m) && m > 3) W.add(facS(m)); return Q(`Phân tích số <b>${n}</b> ra thừa số nguyên tố:`, facS(n), [...W].slice(0, 3), `${n} = ${fac(n).join(' · ')} = ${facS(n)}.`); },
    () => { const [a, b] = pick([[10, 20], [20, 30], [30, 40], [40, 50], [50, 60], [1, 10], [60, 70], [70, 80]]), L = PR.filter(x => x > a && x < b); return NUM(`Có bao nhiêu số nguyên tố lớn hơn ${a} và nhỏ hơn ${b}?`, L.length, `Đó là: ${L.join('; ')}. Có ${L.length} số.`, '', { min: 0 }); },
    () => { const e = [ri(1, 3), ri(1, 2)], [p, q] = sample([2, 3, 5], 2), n = p ** e[0] * q ** e[1]; return NUM(`Số nào có dạng phân tích là ${p}${e[0] > 1 ? `<sup>${e[0]}</sup>` : ''} · ${q}${e[1] > 1 ? `<sup>${e[1]}</sup>` : ''}?`, n, `${e[0] > 1 ? `${p}<sup>${e[0]}</sup> = ${p ** e[0]}. ` : ''}${e[1] > 1 ? `${q}<sup>${e[1]}</sup> = ${q ** e[1]}. ` : ''}Tích: ${p ** e[0]} · ${q ** e[1]} = ${n}.`, '', { min: 1, w: [p * e[0] * q * e[1]].filter(x => x !== n) }); },
    () => { const d = ri(1, 9), L = [1, 3, 7, 9].filter(x => isP(10 * d + x)); if (!L.length) return null; const bad = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => !isP(10 * d + x)); return Q(`Thay * bằng chữ số nào để <b>${d}*</b> là số nguyên tố?`, pick(L), sample(bad, 3), `Các số nguyên tố trong khoảng từ ${d}0 đến ${d}9: ${L.map(x => 10 * d + x).join('; ')}.`); },
    () => { const n = pick([30, 42, 60, 70, 84, 90, 105, 110, 66, 78]), L = [...new Set(fac(n))]; return Q(`Các ước nguyên tố của ${n} là:`, L.join('; '), [[1, ...L].join('; '), L.slice(0, -1).join('; '), [...L.slice(0, -1), L[L.length - 1] + 2].join('; ')], `${n} = ${facS(n)}. Ước nguyên tố: ${L.join('; ')}.`); },
    ...B(`
Số nguyên tố chẵn duy nhất là số nào?|2|0|4|1 # Mọi số chẵn lớn hơn 2 đều chia hết cho 2 nên là hợp số.
Số 1 là số gì?|Không là số nguyên tố, không là hợp số|Số nguyên tố|Hợp số|Vừa là số nguyên tố vừa là hợp số # Số 1 chỉ có một ước.
Số nguyên tố là số tự nhiên lớn hơn 1 và có:|chỉ hai ước là 1 và chính nó|ít nhất ba ước|đúng một ước|vô số ước # Đó là định nghĩa số nguyên tố.
Tổng của hai số nguyên tố là 9. Hai số đó là:|2 và 7|3 và 6|4 và 5|1 và 8 # Tổng lẻ nên có một số chẵn, đó là 2; số kia là 7.
Phát biểu nào đúng?|Tích hai số nguyên tố là một hợp số|Mọi số lẻ là số nguyên tố|Mọi số nguyên tố là số lẻ|Tổng hai số nguyên tố luôn là số nguyên tố # Tích p · q có ước là p và q nên có nhiều hơn hai ước.`)];
  SK.tb_quanhe = mixK(quanhe.slice(0, 7), quanhe.slice(0, 7), quanhe.slice(7)); SK.tb_dauhieu = mixK(dauhieu.slice(0, 7), dauhieu.slice(0, 7), dauhieu.slice(7)); SK.tb_nguyento = mixK(nguyento.slice(0, 7), nguyento.slice(0, 7), nguyento.slice(7));

  /* ---------- lớp 6: hình phẳng trong thực tiễn, đối xứng, dữ liệu ---------- */
  const deu = [
    () => { const [n, k, s] = pick([['tam giác đều', 3, 'hình tam giác'], ['hình vuông', 4, 'hình vuông'], ['lục giác đều', 6, 'hình lục giác']]), a = ri(3, 20); return NUM(`${up(n)} có cạnh ${a} cm. Tính chu vi.`, k * a, `${up(n)} có ${k} cạnh bằng nhau: ${k} · ${a} = ${k * a} (cm).`, shapeSVG(s), { u: 'cm', w: [(k + 1) * a, (k - 1) * a] }); },
    () => { const [n, k] = pick([['tam giác đều', 3], ['hình vuông', 4], ['hình lục giác đều', 6]]), a = ri(3, 15); return NUM(`Dùng một sợi dây dài ${k * a} cm uốn vừa đủ thành một ${n}. Mỗi cạnh dài bao nhiêu?`, a, `Hình có ${k} cạnh bằng nhau: ${k * a} : ${k} = ${a} (cm).`, '', { u: 'cm' }); },
    () => { const a = ri(3, 12); return NUM(`Hình lục giác đều được ghép từ 6 tam giác đều cạnh ${a} cm. Đường chéo chính của lục giác đều dài bao nhiêu?`, 2 * a, `Đường chéo chính gồm hai cạnh của tam giác đều: 2 · ${a} = ${2 * a} (cm).`, shapeSVG('hình lục giác'), { u: 'cm', w: [a, 3 * a] }); },
    () => { const a = ri(4, 15); return NUM(`Hình vuông có chu vi ${4 * a} cm. Tính diện tích hình vuông.`, a * a, `Cạnh hình vuông: ${4 * a} : 4 = ${a} (cm). Diện tích: ${a} · ${a} = ${a * a} (cm²).`, shapeSVG('hình vuông'), { u: 'cm²', w: [4 * a] }); },
    ...B(`
Mỗi góc của tam giác đều bằng bao nhiêu độ?|60°|90°|45°|120° # Ba góc của tam giác đều bằng nhau và bằng 60°.
Mỗi góc của hình lục giác đều bằng bao nhiêu độ?|120°|60°|90°|100° # Sáu góc của lục giác đều bằng nhau, mỗi góc 120°.
Hình lục giác đều có mấy đường chéo chính?|3|2|6|9 # Đó là 3 đường chéo nối các đỉnh đối diện, bằng nhau.
Hai đường chéo của hình vuông có tính chất gì?|Bằng nhau|Song song|Đường này gấp đôi đường kia|Không cắt nhau # Hình vuông có hai đường chéo bằng nhau.
Vật nào thường có dạng hình lục giác đều?|Mặt ô của tổ ong|Bánh xe|Trang vở|Biển báo nguy hiểm # Các ô tổ ong là hình lục giác đều xếp khít.
Ghép 6 tam giác đều bằng nhau quanh một điểm được hình gì?|Hình lục giác đều|Hình vuông|Hình thang|Hình chữ nhật # 6 góc 60° ghép lại vừa đủ 360°.
Hình nào có 3 cạnh bằng nhau và 3 góc bằng nhau?|Tam giác đều|Hình vuông|Lục giác đều|Tam giác vuông # Đó là đặc điểm của tam giác đều.
Phát biểu nào SAI?|Hình vuông có bốn góc bằng 60°|Lục giác đều có 6 cạnh bằng nhau|Tam giác đều có 3 góc bằng nhau|Hình vuông có 4 cạnh bằng nhau # Bốn góc của hình vuông đều bằng 90°.
Cắt hình vuông theo một đường chéo được hai hình gì?|Hai tam giác vuông có hai cạnh bằng nhau|Hai tam giác đều|Hai hình vuông|Hai hình thang # Mỗi tam giác có một góc 90° và hai cạnh bằng cạnh hình vuông.`)];
  const tugiac6 = [
    () => { const a = ri(4, 20), b = a + ri(1, 10); return NUM(`Hình bình hành có hai cạnh kề dài ${b} cm và ${a} cm. Tính chu vi.`, 2 * (a + b), `2 · (${b} + ${a}) = ${2 * (a + b)} (cm).`, shapeSVG('hình bình hành'), { u: 'cm', w: [a + b, a * b] }); },
    () => { const a = ri(3, 18); return NUM(`Hình thoi có cạnh ${a} cm. Tính chu vi.`, 4 * a, `Hình thoi có 4 cạnh bằng nhau: 4 · ${a} = ${4 * a} (cm).`, shapeSVG('hình thoi'), { u: 'cm', w: [2 * a, a * a] }); },
    () => { const a = ri(3, 12), b = ri(2, 10); return NUM(`Hình thoi có hai đường chéo dài ${2 * a} cm và ${2 * b} cm. Tính diện tích.`, 2 * a * b, `S = ${2 * a} · ${2 * b} : 2 = ${2 * a * b} (cm²).`, shapeSVG('hình thoi'), { u: 'cm²', w: [4 * a * b] }); },
    () => { const a = ri(5, 20), h = ri(3, 12); return NUM(`Hình bình hành có một cạnh ${a} cm, chiều cao tương ứng ${h} cm. Tính diện tích.`, a * h, `S = ${a} · ${h} = ${a * h} (cm²).`, shapeSVG('hình bình hành'), { u: 'cm²', w: [2 * (a + h), a * h / 2] }); },
    () => { const a = ri(3, 10), b = a + 2 * ri(1, 5), h = 2 * ri(2, 6); return NUM(`Hình thang cân có hai đáy ${a} cm và ${b} cm, chiều cao ${h} cm. Tính diện tích.`, (a + b) * h / 2, `S = (${a} + ${b}) · ${h} : 2 = ${(a + b) * h / 2} (cm²).`, shapeSVG('hình thang'), { u: 'cm²', w: [(a + b) * h] }); },
    () => { const a = ri(6, 20), b = ri(3, a - 1); return NUM(`Hình chữ nhật có chiều dài ${a} m, chu vi ${2 * (a + b)} m. Tính chiều rộng.`, b, `Nửa chu vi: ${2 * (a + b)} : 2 = ${a + b} (m). Chiều rộng: ${a + b} − ${a} = ${b} (m).`, '', { u: 'm', w: [a + 2 * b] }); },
    () => { const d = ri(5, 25); return NUM(`Hình thang cân ABCD có đường chéo AC = ${d} cm. Tính độ dài đường chéo BD.`, d, 'Hai đường chéo của hình thang cân bằng nhau.', shapeSVG('hình thang'), { u: 'cm', w: [2 * d] }); },
    ...B(`
Hình nào có hai đường chéo vuông góc với nhau?|Hình thoi|Hình chữ nhật không phải hình vuông|Hình bình hành bất kì|Hình thang cân bất kì # Hai đường chéo của hình thoi vuông góc.
Hình nào có hai đường chéo bằng nhau?|Hình chữ nhật|Hình thoi có góc nhọn|Hình bình hành có góc nhọn|Không có hình nào # Hình chữ nhật và hình thang cân có hai đường chéo bằng nhau.
Hình thang cân có đặc điểm gì?|Hai cạnh bên bằng nhau, hai góc kề một đáy bằng nhau|Bốn cạnh bằng nhau|Bốn góc vuông|Hai cặp cạnh đối song song # Ngoài ra hai đường chéo cũng bằng nhau.
Trong hình bình hành, hai góc đối diện thế nào?|Bằng nhau|Tổng bằng 90°|Luôn vuông|Góc này gấp đôi góc kia # Tính chất của hình bình hành.
Hình thoi khác hình bình hành thường ở điểm nào?|Bốn cạnh bằng nhau|Có cạnh song song|Có hai đường chéo|Có bốn đỉnh # Hình bình hành chỉ cần các cạnh đối bằng nhau.
Mặt bàn học thường có dạng hình gì?|Hình chữ nhật|Hình thoi|Hình tam giác đều|Hình lục giác đều # Bốn góc vuông, các cạnh đối bằng nhau.`)];
  const TR = [['Hình vuông', 4], ['Hình chữ nhật (không phải hình vuông)', 2], ['Hình tam giác đều', 3], ['Hình lục giác đều', 6], ['Hình thoi (không phải hình vuông)', 2], ['Hình thang cân', 1]];
  const truc = [
    () => { const [n, k] = pick(TR); return Q(`<b>${n}</b> có bao nhiêu trục đối xứng?`, k, [1, 2, 3, 4, 6, 0], `${n} có ${k} trục đối xứng.`); },
    () => { const c = pick(['A', 'H', 'M', 'O', 'T', 'U', 'V', 'X', 'Y', 'E', 'B', 'C', 'D', 'I']); return Q('Chữ cái in hoa nào có <b>trục đối xứng</b>?', c, sample(['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z', 'Q'], 3), `Gấp đôi chữ ${c} theo một đường thẳng, hai nửa trùng khít.`); },
    () => { const c = pick(['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z']); return Q('Chữ cái in hoa nào <b>không có</b> trục đối xứng?', c, sample(['A', 'H', 'M', 'O', 'T', 'U', 'V', 'X', 'Y', 'E', 'B', 'C', 'D'], 3), `Không có đường thẳng nào chia chữ ${c} thành hai nửa trùng khít khi gấp.`); },
    () => { const c = pick(['H', 'I', 'X', 'O']); return Q('Chữ cái in hoa nào có <b>nhiều hơn một</b> trục đối xứng?', c, sample(['A', 'M', 'T', 'U', 'V', 'Y', 'E', 'B', 'C', 'D'], 3), `Chữ ${c} có cả trục dọc và trục ngang.`); },
    () => { const [a, b] = sample(TR.filter(x => x[1] !== 2), 2); if (a[1] === b[1]) return null; const m = a[1] > b[1] ? a : b; return Q(`Hình nào có <b>nhiều</b> trục đối xứng hơn: ${a[0].toLowerCase()} hay ${b[0].toLowerCase()}?`, m[0], [m === a ? b[0] : a[0], 'Bằng nhau'], `${a[0]} có ${a[1]} trục, ${b[0].toLowerCase()} có ${b[1]} trục.`); },
    ...B(`
Trục đối xứng của hình tròn là gì?|Mỗi đường thẳng đi qua tâm|Mọi đường thẳng cắt hình tròn|Chỉ một đường kính nằm ngang|Đường tròn đó # Hình tròn có vô số trục đối xứng.
Hình tròn có bao nhiêu trục đối xứng?|Vô số|1|2|4 # Mỗi đường thẳng đi qua tâm đều là trục đối xứng.
Gấp hình theo trục đối xứng thì hai nửa thế nào?|Trùng khít lên nhau|Chỉ trùng một phần|Không chạm nhau|Nửa này lớn hơn nửa kia # Đó là cách nhận biết hình có trục đối xứng.
Hình nào KHÔNG có trục đối xứng?|Hình bình hành (không phải hình thoi, hình chữ nhật)|Hình thang cân|Hình tam giác đều|Hình tròn # Gấp hình bình hành theo đường chéo, hai nửa không trùng nhau.
Con vật nào có dáng gần như có trục đối xứng khi xòe cánh?|Con bướm|Con ốc sên|Con cua một càng to|Con tôm nhìn ngang # Hai cánh bướm giống nhau ở hai bên thân.
Trục đối xứng của hình thang cân là đường thẳng nào?|Đường thẳng đi qua trung điểm hai đáy|Đường chéo|Đường thẳng chứa đáy lớn|Đường thẳng chứa cạnh bên # Gấp theo đường này, hai cạnh bên trùng nhau.
Hai trục đối xứng của hình thoi là hai đường nào?|Hai đường chéo|Hai cạnh kề|Hai đường đi qua trung điểm các cạnh đối|Hai cạnh đối # Gấp theo mỗi đường chéo, hai nửa trùng khít.
Đường chéo của hình chữ nhật (không phải hình vuông) có phải trục đối xứng không?|Không|Có # Gấp theo đường chéo, hai nửa không trùng khít.
Biển báo nào có trục đối xứng?|Biển cấm đi ngược chiều (hình tròn, vạch ngang ở giữa)|Biển rẽ trái|Biển rẽ phải|Biển có hình người đi bộ # Vạch ngang nằm chính giữa hình tròn.`)];
  const tam = [
    () => { const c = pick(['H', 'I', 'N', 'O', 'S', 'X', 'Z']); return Q('Chữ cái in hoa nào có <b>tâm đối xứng</b>?', c, sample(['A', 'E', 'F', 'K', 'L', 'T', 'U', 'V', 'Y', 'B', 'C', 'D', 'M'], 3), `Quay chữ ${c} nửa vòng quanh điểm chính giữa, chữ trùng với chính nó.`); },
    () => { const c = pick(['A', 'E', 'F', 'L', 'T', 'U', 'V', 'Y', 'B', 'C', 'D', 'M']); return Q('Chữ cái in hoa nào <b>không có</b> tâm đối xứng?', c, sample(['H', 'I', 'N', 'O', 'S', 'X', 'Z'], 3), `Quay chữ ${c} nửa vòng thì không trùng với chính nó.`); },
    () => { const c = pick(['N', 'S', 'Z']); return Q('Chữ cái in hoa nào có tâm đối xứng nhưng <b>không có</b> trục đối xứng?', c, sample(['H', 'I', 'O', 'X', 'A', 'M', 'T'], 3), `Chữ ${c} quay nửa vòng thì trùng với chính nó, nhưng không gấp đôi khít được.`); },
    () => { const c = pick(['Hình vuông', 'Hình chữ nhật', 'Hình thoi', 'Hình bình hành', 'Hình lục giác đều', 'Hình tròn']); return Q('Hình nào có <b>tâm đối xứng</b>?', c, ['Hình tam giác đều', 'Hình thang cân', 'Hình tam giác vuông'], `Quay ${c.toLowerCase()} nửa vòng quanh tâm thì trùng với chính nó.`); },
    () => { const [n, c] = pick([['hình vuông', 'Giao điểm hai đường chéo'], ['hình bình hành', 'Giao điểm hai đường chéo'], ['hình tròn', 'Tâm của hình tròn'], ['hình lục giác đều', 'Giao điểm các đường chéo chính'], ['hình thoi', 'Giao điểm hai đường chéo'], ['đoạn thẳng', 'Trung điểm của đoạn thẳng']]); return Q(`Tâm đối xứng của <b>${n}</b> là điểm nào?`, c, ['Một đỉnh hoặc một đầu mút bất kì', 'Trung điểm của một cạnh', 'Một điểm nằm ngoài hình'], `${c} là tâm đối xứng của ${n}.`); },
    () => { const a = ri(3, 15); return NUM(`O là tâm đối xứng của hình bình hành ABCD, OA = ${a} cm. Tính AC.`, 2 * a, `O là trung điểm của AC nên AC = 2 · ${a} = ${2 * a} (cm).`, shapeSVG('hình bình hành'), { u: 'cm', w: [a, 4 * a] }); },
    ...B(`
Muốn kiểm tra một hình có tâm đối xứng O, ta quay hình quanh O một góc bao nhiêu?|180° (nửa vòng)|90°|60°|45° # Quay nửa vòng mà hình trùng với chính nó thì O là tâm đối xứng.
Hình nào vừa có trục đối xứng vừa có tâm đối xứng?|Hình chữ nhật|Hình tam giác đều|Hình thang cân|Chữ N # Hình chữ nhật có 2 trục và tâm là giao điểm hai đường chéo.
Hình nào có trục đối xứng nhưng KHÔNG có tâm đối xứng?|Hình tam giác đều|Hình vuông|Hình thoi|Hình tròn # Tam giác đều quay nửa vòng sẽ lộn ngược đỉnh.
Hình nào có tâm đối xứng nhưng không có trục đối xứng?|Hình bình hành thường|Hình chữ nhật|Hình thoi|Hình vuông # Hình bình hành chỉ có tâm đối xứng.
Một hình có thể có nhiều nhất mấy tâm đối xứng (hình phẳng đã học)?|1|2|4|Vô số # Các hình phẳng đã học có tối đa một tâm đối xứng.
Cánh quạt nào có tâm đối xứng?|Chong chóng 4 cánh bằng nhau|Quạt 3 cánh bằng nhau|Quạt 5 cánh bằng nhau|Quạt 1 cánh # Số cánh chẵn thì quay nửa vòng, các cánh trùng nhau.
Số nào khi viết kiểu đồng hồ điện tử có tâm đối xứng?|8|3|4|7 # Số 8 quay nửa vòng vẫn là số 8.
Lá bài hoặc hoa văn nào có tâm đối xứng?|Họa tiết quân rô|Hình trái tim|Hình mũi tên|Hình ngôi sao 5 cánh # Quân rô là hình thoi.`)];
  const SL = ['Chiều cao (cm) của các bạn trong lớp', 'Số anh chị em của mỗi bạn', 'Điểm kiểm tra môn Toán', 'Cân nặng (kg) của các bạn', 'Số quyển sách mỗi bạn đã đọc', 'Nhiệt độ lúc 7 giờ sáng trong tuần', 'Số học sinh đi học muộn mỗi ngày', 'Thời gian chạy 100 m của mỗi bạn', 'Số cây mỗi lớp trồng được', 'Lượng mưa (mm) từng tháng'];
  const KSL = ['Màu sắc yêu thích của các bạn', 'Môn thể thao yêu thích', 'Nơi sinh của các bạn', 'Loại quả yêu thích', 'Phương tiện đến trường', 'Tên các loài cây trong vườn', 'Món ăn sáng của mỗi bạn', 'Tháng sinh ghi bằng chữ của các bạn', 'Nghề nghiệp mơ ước', 'Tên các câu lạc bộ trong trường'];
  const VL = [['cân nặng (kg) của 6 bạn', () => Array.from({ length: 5 }, () => ri(32, 55)), ['−40', '450', 'xanh']], ['số học sinh vắng mỗi ngày', () => Array.from({ length: 5 }, () => ri(0, 5)), ['−2', '2,5', 'Lan']], ['điểm kiểm tra (thang 10)', () => Array.from({ length: 5 }, () => ri(4, 10)), ['15', '−3', 'tốt']], ['tuổi của các bạn lớp 6', () => Array.from({ length: 5 }, () => pick([11, 12])), ['120', '−11', '0']]];
  const dl = [
    () => Q('Dữ liệu nào dưới đây là <b>số liệu</b>?', pick(SL), sample(KSL, 3), 'Số liệu là dữ liệu được biểu diễn bằng các con số.'),
    () => Q('Dữ liệu nào dưới đây <b>không phải là số liệu</b>?', pick(KSL), sample(SL, 3), 'Đây là dữ liệu dạng chữ (tên, màu sắc, loại…).'),
    () => { const [n, f, bad] = pick(VL), b = pick(bad), L = f(); return Q(`Dãy dữ liệu về ${n}: <b>${shuf([...L, b]).join('; ')}</b>. Giá trị nào không hợp lí?`, b, sample([...new Set(L)], Math.min(3, new Set(L).size)), `“${b}” không thể là ${n.split(' (')[0]}.`); },
    () => { const [v, c, w] = pick([['chiều cao của các bạn trong lớp', 'Đo trực tiếp bằng thước', ['Tra trong từ điển', 'Tung đồng xu', 'Đoán bằng mắt']], ['môn thể thao yêu thích của học sinh toàn trường', 'Phát phiếu hỏi', ['Dùng nhiệt kế đo', 'Tra sách giáo khoa Toán', 'Cân từng bạn']], ['số lần mặt ngửa xuất hiện khi tung đồng xu', 'Làm thí nghiệm rồi ghi lại', ['Phỏng vấn người lớn', 'Xem bản tin thời tiết', 'Đo bằng thước']], ['dân số các tỉnh, thành phố', 'Xem trang web, báo cáo của cơ quan thống kê', ['Hỏi vài bạn cùng lớp', 'Đo bằng thước dây', 'Đếm người qua cổng trường']], ['nhiệt độ ngoài trời mỗi giờ', 'Quan sát nhiệt kế rồi ghi lại', ['Phát phiếu hỏi sở thích', 'Đoán theo màu trời', 'Tung xúc xắc']], ['ý kiến của phụ huynh về giờ tan học', 'Phỏng vấn hoặc phát phiếu hỏi', ['Đo bằng cân', 'Làm thí nghiệm với đồng xu', 'Xem lịch treo tường']]]); return Q(`Cách nào hợp lí nhất để thu thập dữ liệu về <b>${v}</b>?`, c, w, `Với dữ liệu này, nên chọn: ${c.toLowerCase()}.`); },
    () => { const M = sample(['bóng đá', 'cầu lông', 'bơi', 'cờ vua'], 3), n = M.map(() => ri(2, 5)), L = shuf(M.flatMap((m, i) => Array(n[i]).fill(m))), i = ri(0, 2); return NUM(`Khảo sát môn thể thao yêu thích, kết quả ghi lại: <i>${L.join(', ')}</i>. Có bao nhiêu bạn thích ${M[i]}?`, n[i], `Đếm số lần “${M[i]}” xuất hiện: ${n[i]}.`, '', { min: 0, inp: 0 }); },
    () => { const M = ['A', 'B', 'C', 'D'], n = M.map(() => ri(3, 15)), s = n.reduce((a, b) => a + b, 0); return NUM('Bảng dưới đây cho biết số cây mỗi tổ trồng được. Cả bốn tổ trồng được bao nhiêu cây?', s, `${n.join(' + ')} = ${s} (cây).`, tableHTML(['Tổ', ...M], [['Số cây', ...n]]), { min: 1 }); },
    () => { const M = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], n = sample([20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], 4), mx = Math.max(...n); return Q('Ngày nào có nhiệt độ <b>cao nhất</b>?', M[n.indexOf(mx)], M, `Nhiệt độ cao nhất là ${mx} °C.`, tableHTML(['Ngày', ...M], [['Nhiệt độ (°C)', ...n]])); },
  ];
  const DL6 = B(`
Thông tin thu được như số, chữ, hình ảnh… gọi chung là gì?|Dữ liệu|Phép tính|Hình học|Đáp số # Dữ liệu có thể là số hoặc không phải số.
Muốn dữ liệu đáng tin cậy, cần làm gì?|Thu thập cẩn thận từ nguồn rõ ràng|Chỉ hỏi một người|Tự nghĩ ra cho nhanh|Bỏ các số khó # Dữ liệu sai dẫn đến kết luận sai.
Khi thấy một giá trị vô lí trong bảng dữ liệu, nên làm gì?|Kiểm tra lại cách đo, cách ghi rồi sửa hoặc loại bỏ|Giữ nguyên, không cần xem lại|Đổi hết các giá trị khác|Xóa cả bảng # Có thể do ghi nhầm hoặc đo sai.
Lớp trưởng ghi số bạn vắng mỗi ngày. Bạn ấy đang làm việc gì?|Thu thập dữ liệu|Vẽ biểu đồ|Chứng minh|Giải phương trình # Ghi lại thông tin quan sát được là thu thập dữ liệu.`);
  const DL78 = B(`
Dữ liệu định lượng là gì?|Dữ liệu được biểu diễn bằng số thực|Dữ liệu chỉ tên, loại|Dữ liệu chỉ màu sắc|Dữ liệu không đếm, không đo được # Còn gọi là số liệu.
Dữ liệu định tính là gì?|Dữ liệu không là số, như tên, loại, mức độ|Dữ liệu đo bằng thước|Dữ liệu là số nguyên|Dữ liệu là số thập phân # Ví dụ màu tóc, môn học yêu thích.
Dữ liệu nào có thể sắp xếp theo thứ tự?|Xếp loại hạnh kiểm: Tốt, Khá, Đạt|Màu áo của các bạn|Tên các loài hoa|Nơi sinh # Tốt – Khá – Đạt có thứ tự từ cao xuống thấp.
Dữ liệu nào KHÔNG sắp xếp được theo thứ tự?|Màu sắc yêu thích|Mức độ hài lòng: rất hài lòng, hài lòng, không hài lòng|Cỡ áo S, M, L|Điểm kiểm tra # Không có màu nào “lớn hơn” màu nào.
Muốn biết ý kiến học sinh toàn trường, chọn mẫu nào mang tính đại diện nhất?|Chọn ngẫu nhiên ở mỗi lớp vài bạn|Chỉ hỏi lớp chuyên Toán|Chỉ hỏi các bạn trong đội bóng|Chỉ hỏi bạn thân # Mẫu cần có đủ các đối tượng.
Khảo sát thói quen đọc sách mà chỉ hỏi người đang ở thư viện thì thế nào?|Dữ liệu không đại diện cho mọi người|Dữ liệu rất đại diện|Kết quả luôn chính xác|Không có dữ liệu # Người ở thư viện thường đọc sách nhiều hơn.
Số tầng của các tòa nhà là dữ liệu gì?|Số liệu rời rạc (đếm được)|Dữ liệu định tính|Màu sắc|Không phải dữ liệu # Số tầng chỉ nhận các số tự nhiên.
Chiều cao của cây đo theo tuần là dữ liệu gì?|Số liệu liên tục|Dữ liệu định tính|Tên gọi|Không phải số liệu # Chiều cao có thể nhận mọi giá trị trong một khoảng.`);
  SK.tb_deu = mixK(deu); SK.tb_tugiac6 = mixK(tugiac6); SK.tb_truc = mixK(truc.slice(0, 5), truc.slice(5)); SK.tb_tam = mixK(tam.slice(0, 6), tam.slice(6)); SK.tb_dl6 = mixK(dl, dl, DL6); SK.tb_dl78 = mixK(dl.slice(0, 5), DL78);

  /* ================= LỚP 7: SỐ THẬP PHÂN VÔ HẠN TUẦN HOÀN, ĐỊNH LÍ ================= */
  const vh = [
    () => { const a = ri(1, 8); return Q(`Số thập phân ${`0,${String(a).repeat(4)}…`} viết gọn là:`, `0,(${a})`, [`0,${a}`, `0,${a}(0)`, `${a},(0)`], `Chữ số ${a} lặp lại mãi nên chu kì là ${a}: 0,(${a}).`); },
    () => { const n = ri(12, 98); if (n % 11 === 0) return null; return Q(`Chu kì của số 0,${String(n).repeat(3)}… là:`, n, [String(n)[0], String(n)[1], String(n).repeat(2)], `Nhóm chữ số ${n} lặp lại mãi nên chu kì là ${n}.`); },
    () => { const a = ri(1, 8), g = gcd(a, 9); return Q(`Số 0,(${a}) viết dưới dạng phân số là:`, fr(a / g, 9 / g), [fr(a, 10), fr(a, 99), fr(a, 90)], `0,(1) = 1/9 nên 0,(${a}) = ${a}/9${g > 1 ? ` = ${a / g}/${9 / g}` : ''}.`); },
    () => { const [a, b, v] = pick([[3, 4, '0,75'], [7, 8, '0,875'], [3, 20, '0,15'], [9, 25, '0,36'], [7, 5, '1,4'], [11, 20, '0,55'], [5, 16, '0,3125'], [13, 50, '0,26']]); return Q(`Viết ${fr(a, b)} dưới dạng số thập phân:`, v, sample(['0,45', '0,8', '0,(3)', '0,125', '1,(4)', '0,24'].filter(x => x !== v), 3), `${a} : ${b} = ${v}: số thập phân hữu hạn.`); },
    () => { const [a, b] = pick([[1, 3], [5, 6], [2, 7], [4, 9], [1, 12], [7, 15], [5, 11], [3, 14]]); return Q('Phân số nào viết được dưới dạng số thập phân <b>vô hạn tuần hoàn</b>?', fr(a, b), sample([[3, 4], [7, 8], [3, 20], [9, 25], [1, 16], [7, 5]], 3).map(x => fr(...x)), `Mẫu ${b} có ước nguyên tố khác 2 và 5.`); },
    () => { const a = ri(1, 8), d = pick([2, 3]), s = '0,' + String(a).repeat(d) + (a >= 5 ? '' : ''), r = a >= 5 ? +(('0.' + String(a).repeat(d))) + 10 ** -d : +('0.' + String(a).repeat(d)); return Q(`Làm tròn 0,(${a}) đến chữ số thập phân thứ ${d === 2 ? 'hai' : 'ba'}:`, fmt(+r.toFixed(d)), [a >= 5 ? s : fmt(+(r + 10 ** -d).toFixed(d)), fmt(+(+r.toFixed(d) + 10 ** -(d - 1)).toFixed(d)), '0,' + a], `0,(${a}) = 0,${String(a).repeat(d + 1)}…; chữ số ngay sau hàng làm tròn là ${a} ${a >= 5 ? '≥ 5 nên làm tròn lên' : '< 5 nên giữ nguyên'}.`); },
    () => { const [a, b, s] = pick([['0,(3)', '0,3', '>'], ['0,(6)', '0,67', '<'], ['0,(12)', '0,12', '>'], ['1,(4)', '1,45', '<'], ['0,(25)', '0,25', '>'], ['0,(9)', '1', '='], ['2,(1)', '2,2', '<']]); return Q(`Điền dấu: <b>${a} … ${b}</b>`, s, ['>', '<', '='], s === '=' ? '0,(9) = 9 · 0,(1) = 9 · 1/9 = 1.' : `Viết rõ các chữ số của ${a} rồi so sánh từng hàng: ${a} ${s} ${b}.`); },
    ...B(`
Phân số tối giản có mẫu dương viết được thành số thập phân hữu hạn khi nào?|Mẫu không có ước nguyên tố khác 2 và 5|Mẫu là số lẻ|Tử nhỏ hơn mẫu|Mẫu chia hết cho 3 # Ví dụ mẫu 8, 20, 25.
Trong số 0,1(6), chu kì là:|6|1|16|0 # Phần trong ngoặc là chu kì.
Mọi số hữu tỉ đều viết được dưới dạng:|số thập phân hữu hạn hoặc vô hạn tuần hoàn|số nguyên|chỉ số thập phân hữu hạn|số thập phân vô hạn không tuần hoàn # Đó là kết luận quan trọng của bài.
Làm tròn 3,1415 với độ chính xác 0,005 là làm tròn đến hàng nào?|Hàng phần trăm|Hàng phần mười|Hàng phần nghìn|Hàng đơn vị # Độ chính xác 0,005 ứng với làm tròn đến hàng phần trăm: 3,14.`)];
  const DLI = [['Nếu hai góc đối đỉnh thì hai góc đó bằng nhau.', 'hai góc đối đỉnh', 'hai góc đó bằng nhau'], ['Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau.', 'một đường thẳng cắt hai đường thẳng song song', 'hai góc so le trong bằng nhau'], ['Nếu hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì chúng song song với nhau.', 'hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba', 'chúng song song với nhau'], ['Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia.', 'một đường thẳng vuông góc với một trong hai đường thẳng song song', 'nó cũng vuông góc với đường thẳng kia'], ['Nếu hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì chúng song song với nhau.', 'hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba', 'chúng song song với nhau'], ['Nếu hai góc kề bù thì tổng số đo của chúng bằng 180°.', 'hai góc kề bù', 'tổng số đo của chúng bằng 180°']];
  const dinhli = [
    () => { const [s, gt, kl] = pick(DLI), o = pick(DLI.filter(x => x[1] !== gt && x[2] !== kl)), ask = ri(0, 1); return Q(`Định lí: “${s}”<br>Phần <b>${ask ? 'kết luận' : 'giả thiết'}</b> là:`, ask ? kl : gt, [ask ? gt : kl, ask ? o[2] : o[1], 'cả câu'], 'Trong định lí “Nếu … thì …”: phần sau “Nếu” là giả thiết, phần sau “thì” là kết luận.'); },
    () => { const x = ri(25, 155); return NUM(`Hai đường thẳng cắt nhau tạo thành một góc ${x}°. Góc đối đỉnh với góc đó bằng bao nhiêu độ?`, x, 'Định lí: hai góc đối đỉnh thì bằng nhau.', '', { u: '°', w: [180 - x] }); },
    () => { const x = ri(25, 155); if (x === 90) return null; return NUM(`Hai góc kề bù, một góc bằng ${x}°. Góc còn lại bằng bao nhiêu độ?`, 180 - x, `Tổng hai góc kề bù bằng 180°: 180° − ${x}° = ${180 - x}°.`, '', { u: '°', w: [x] }); },
    () => { const x = ri(30, 150); if (x === 90) return null; return NUM(`Cho a // b, đường thẳng c cắt a và b. Một góc so le trong bằng ${x}°. Góc so le trong còn lại (cùng cặp) bằng bao nhiêu?`, x, 'Hai đường thẳng song song thì hai góc so le trong bằng nhau.', '', { u: '°', w: [180 - x] }); },
    () => { const [a, b, c] = sample(['a', 'b', 'c', 'd', 'm', 'n'], 3), t = ri(0, 2), D = [[`${a} // ${b} và ${b} // ${c}`, `${a} // ${c}`, `${a} ⊥ ${c}`], [`${a} ⊥ ${b} và ${b} // ${c}`, `${a} ⊥ ${c}`, `${a} // ${c}`], [`${a} ⊥ ${b} và ${c} ⊥ ${b}`, `${a} // ${c}`, `${a} ⊥ ${c}`]][t]; return Q(`Cho ba đường thẳng phân biệt, biết <b>${D[0]}</b>. Kết luận nào đúng?`, D[1], [D[2], `${a} trùng ${c}`, `Không kết luận được gì`], ['Hai đường thẳng cùng song song với đường thẳng thứ ba thì song song với nhau.', 'Đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường còn lại.', 'Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song với nhau.'][t]); },
    ...B(`
Định lí là gì?|Một khẳng định được suy ra từ những khẳng định đúng đã biết|Một câu hỏi|Một điều đoán chưa kiểm tra|Một phép đo # Định lí phải được chứng minh.
Chứng minh định lí là gì?|Dùng lập luận từ giả thiết và điều đã biết để suy ra kết luận|Vẽ hình rồi đo|Thử vài trường hợp|Đọc lại định lí nhiều lần # Đo đạc chỉ giúp dự đoán.
Giả thiết của định lí được viết tắt là gì?|GT|KL|ĐL|CM # GT: giả thiết; KL: kết luận.
Bước đầu tiên khi chứng minh định lí hình học thường là gì?|Vẽ hình, ghi giả thiết và kết luận|Viết kết quả|Đo góc bằng thước|Tô màu hình # Sau đó mới lập luận.
Câu nào phát biểu được thành định lí đúng?|Hai góc đối đỉnh thì bằng nhau|Hai góc bằng nhau thì đối đỉnh|Hai góc bù nhau thì kề nhau|Hai đường thẳng không cắt nhau thì vuông góc # Hai góc bằng nhau chưa chắc đã đối đỉnh.
Để chỉ ra một khẳng định là SAI, chỉ cần làm gì?|Đưa ra một ví dụ trái với khẳng định|Đưa ra nhiều ví dụ đúng|Đọc lại đề|Vẽ hình thật đẹp # Đó gọi là phản ví dụ.
“Hai góc bằng nhau thì đối đỉnh”. Phản ví dụ nào bác bỏ câu này?|Hai góc đáy của một tam giác cân|Hai góc đối đỉnh bằng 50°|Một góc vuông|Hai đường thẳng song song # Hai góc đó bằng nhau nhưng không đối đỉnh.
Trong lập luận “Vì Ô<sub>1</sub> + Ô<sub>2</sub> = 180° (hai góc kề bù)”, phần trong ngoặc là gì?|Căn cứ (lí do) của khẳng định|Kết luận của bài|Giả thiết mới|Câu hỏi # Mỗi khẳng định trong chứng minh cần có căn cứ.`)];
  SK.tb_vohan = mixK(vh.slice(0, 7), vh.slice(0, 7), vh.slice(7)); SK.tb_dinhli = mixK(dinhli.slice(0, 5), dinhli.slice(5));

  /* ================= LỚP 8: HÌNH CHỮ NHẬT, HÌNH THOI, HÌNH VUÔNG ================= */
  const PY = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]];
  const cn8 = [
    () => { const [a, b, c] = pick(PY); return NUM(`Hình chữ nhật có hai cạnh kề ${a} cm và ${b} cm. Tính độ dài đường chéo.`, c, `Theo định lí Pythagore: d² = ${a}² + ${b}² = ${c * c} nên d = ${c} (cm).`, rectSVG(a + ' cm', b + ' cm'), { u: 'cm', w: [a + b] }); },
    () => { const [a, b, c] = pick(PY); return NUM(`Hình chữ nhật có đường chéo ${c} cm, một cạnh ${a} cm. Tính cạnh còn lại.`, b, `b² = ${c}² − ${a}² = ${b * b} nên b = ${b} (cm).`, '', { u: 'cm', w: [c - a] }); },
    () => { const d = ri(4, 20) * 2; return NUM(`Hình chữ nhật ABCD có AC = ${d} cm, hai đường chéo cắt nhau tại O. Tính OB.`, d / 2, `BD = AC = ${d} cm, O là trung điểm của BD nên OB = ${d / 2} cm.`, '', { u: 'cm', w: [d] }); },
    () => { const m = ri(3, 15); return NUM(`Tam giác ABC vuông tại A, trung tuyến AM = ${m} cm. Tính BC.`, 2 * m, `Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: BC = 2 · ${m} = ${2 * m} (cm).`, '', { u: 'cm', w: [m] }); },
    () => { const x = ri(20, 40); return NUM(`Hình chữ nhật ABCD có hai đường chéo cắt nhau tại O, góc OAB = ${x}°. Tính góc AOB.`, 180 - 2 * x, `OA = OB nên tam giác OAB cân tại O: góc AOB = 180° − 2 · ${x}° = ${180 - 2 * x}°.`, '', { u: '°', w: [2 * x, 90 - x] }); },
    () => { const a = ri(4, 20), b = a + ri(1, 9); return NUM(`Hình chữ nhật có diện tích ${a * b} cm², một cạnh ${b} cm. Tính chu vi.`, 2 * (a + b), `Cạnh kia: ${a * b} : ${b} = ${a} (cm). Chu vi: 2 · (${a} + ${b}) = ${2 * (a + b)} (cm).`, '', { u: 'cm', w: [a + b] }); },
    ...B(`
Dấu hiệu nào nhận biết hình chữ nhật?|Hình bình hành có hai đường chéo bằng nhau|Tứ giác có hai đường chéo bằng nhau|Hình thang có hai cạnh bên bằng nhau|Tứ giác có một góc vuông # Hai đường chéo bằng nhau phải đi kèm điều kiện là hình bình hành.
Tứ giác có ba góc vuông là hình gì?|Hình chữ nhật|Hình thoi|Hình vuông|Hình thang cân # Góc thứ tư cũng bằng 360° − 270° = 90°.
Hai đường chéo của hình chữ nhật có tính chất gì?|Bằng nhau và cắt nhau tại trung điểm mỗi đường|Vuông góc với nhau|Là phân giác của các góc|Không cắt nhau # Vuông góc chỉ khi đó là hình vuông.
Hình bình hành có một góc vuông là hình gì?|Hình chữ nhật|Hình thoi|Hình thang cân không vuông|Hình tam giác # Các góc còn lại cũng vuông.
Tam giác có trung tuyến ứng với một cạnh bằng nửa cạnh đó là tam giác gì?|Tam giác vuông|Tam giác đều|Tam giác tù|Tam giác nhọn # Đây là dấu hiệu nhận biết tam giác vuông.
Hình thang cân có một góc vuông là hình gì?|Hình chữ nhật|Hình thoi|Hình thang vuông không cân|Tam giác vuông # Hai góc kề một đáy bằng nhau và cùng bằng 90°.
Phát biểu nào SAI?|Tứ giác có hai đường chéo bằng nhau là hình chữ nhật|Hình chữ nhật là hình bình hành|Hình chữ nhật là hình thang cân|Hình chữ nhật có 4 góc bằng nhau # Hình thang cân cũng có hai đường chéo bằng nhau.`)];
  const tv8 = [
    () => { const [a, b, c] = pick(PY); return NUM(`Hình thoi có hai đường chéo ${2 * a} cm và ${2 * b} cm. Tính cạnh hình thoi.`, c, `Hai nửa đường chéo là ${a} cm và ${b} cm: cạnh² = ${a}² + ${b}² = ${c * c}, cạnh = ${c} cm.`, shapeSVG('hình thoi'), { u: 'cm', w: [a + b] }); },
    () => { const [a, b, c] = pick(PY); return NUM(`Hình thoi cạnh ${c} cm, một đường chéo dài ${2 * a} cm. Tính đường chéo còn lại.`, 2 * b, `Nửa đường chéo kia: √(${c}² − ${a}²) = ${b} (cm). Đường chéo: ${2 * b} cm.`, shapeSVG('hình thoi'), { u: 'cm', w: [b] }); },
    () => { const x = ri(25, 65); return NUM(`Hình thoi ABCD có góc BAC = ${x}°. Tính góc BAD.`, 2 * x, `AC là phân giác của góc BAD nên góc BAD = 2 · ${x}° = ${2 * x}°.`, shapeSVG('hình thoi'), { u: '°', w: [180 - x, 90 - x] }); },
    () => { const a = ri(3, 14), b = ri(3, 14); return NUM(`Hình thoi có hai đường chéo ${2 * a} cm và ${b} cm. Tính diện tích.`, a * b, `S = ${2 * a} · ${b} : 2 = ${a * b} (cm²).`, shapeSVG('hình thoi'), { u: 'cm²', w: [2 * a * b] }); },
    () => { const p = ri(3, 20); return NUM(`Hình vuông có chu vi ${4 * p} cm. Tính diện tích.`, p * p, `Cạnh: ${4 * p} : 4 = ${p} (cm). Diện tích: ${p}² = ${p * p} (cm²).`, shapeSVG('hình vuông'), { u: 'cm²', w: [4 * p] }); },
    () => { const d = ri(2, 10) * 2; return NUM(`Hình vuông có đường chéo ${d} cm. Tính diện tích.`, d * d / 2, `Hình vuông cũng là hình thoi: S = ${d} · ${d} : 2 = ${d * d / 2} (cm²).`, shapeSVG('hình vuông'), { u: 'cm²', w: [d * d] }); },
    ...B(`
Dấu hiệu nào nhận biết hình thoi?|Hình bình hành có hai đường chéo vuông góc|Tứ giác có hai đường chéo vuông góc|Hình bình hành có hai đường chéo bằng nhau|Tứ giác có hai cạnh bằng nhau # Hai đường chéo vuông góc phải kèm điều kiện là hình bình hành.
Hình chữ nhật có hai cạnh kề bằng nhau là hình gì?|Hình vuông|Hình thoi không vuông|Hình thang cân|Tam giác cân # Bốn cạnh bằng nhau và bốn góc vuông.
Hình thoi có một góc vuông là hình gì?|Hình vuông|Hình chữ nhật không vuông|Hình thang|Hình bình hành thường # Đó là dấu hiệu nhận biết hình vuông.
Hình thoi có hai đường chéo bằng nhau là hình gì?|Hình vuông|Hình thang cân|Hình chữ nhật thường|Tam giác đều # Vừa là hình thoi, vừa là hình chữ nhật.
Tứ giác có bốn cạnh bằng nhau là hình gì?|Hình thoi|Hình thang cân|Hình chữ nhật|Chỉ có thể là hình vuông # Hình vuông là trường hợp riêng của hình thoi.
Mỗi đường chéo của hình thoi có tính chất gì?|Là phân giác của các góc|Bằng cạnh hình thoi|Song song với cạnh|Bằng đường chéo kia trong mọi hình thoi # Hai đường chéo còn vuông góc với nhau.
Góc giữa đường chéo và cạnh của hình vuông bằng bao nhiêu?|45°|90°|60°|30° # Đường chéo chia đôi góc vuông.
Phát biểu nào đúng?|Hình vuông vừa là hình chữ nhật vừa là hình thoi|Hình thoi luôn là hình vuông|Hình chữ nhật luôn là hình thoi|Hình bình hành luôn là hình thoi # Hình vuông có đủ tính chất của cả hai hình.`)];
  SK.tb_cn8 = mixK(cn8.slice(0, 6), cn8.slice(6)); SK.tb_tv8 = mixK(tv8.slice(0, 6), tv8.slice(6));

  /* ================= LUẬT (giữ dạng cũ đứng đầu để dùng thẻ Trọng tâm có sẵn) ================= */
  const R = (g, re, old, k, topic) => ({ g1: g, g2: g, re, topic, skills: [...(old ? [old] : []), ...Array(old ? 5 : 1).fill([k])] });
  MATH_RULES.unshift(
    R(1, /^Hình vuông, hình tròn/, ['shapeName', {}], 'tb_phang'), R(1, /^Thực hành lắp ghép/, ['shapeName', {}], 'tb_ghep'), R(1, /^Khối lập phương/, ['solidName', { set: ['khối lập phương', 'khối hộp chữ nhật'] }], 'tb_lapphuong'), R(1, /^Ôn tập hình học$/, ['shapeName', {}], 'tb_onhinh1'),
    R(2, /^Khối trụ, khối cầu/, ['solidName', {}], 'tb_trucau'),
    R(4, /^Hai đường thẳng vuông góc/, ['perpPar'], 'tb_vg'), R(4, /^Thực hành vẽ hai đường thẳng vuông góc/, ['perpPar'], 'tb_vevg'), R(4, /^Hai đường thẳng song song/, ['perpPar'], 'tb_ss'), R(4, /^Thực hành vẽ hai đường thẳng song song/, ['perpPar'], 'tb_vess'), R(4, /^Hình bình hành, hình thoi/, ['shapeName', { set: ['hình bình hành', 'hình thoi', 'hình chữ nhật', 'hình tam giác'] }], 'tb_bhthoi'),
    R(6, /^Quan hệ chia hết/, ['divisible'], 'tb_quanhe'), R(6, /^Dấu hiệu chia hết/, ['divisible'], 'tb_dauhieu'), R(6, /^Số nguyên tố/, ['prime'], 'tb_nguyento'),
    R(6, /^Hình tam giác đều/, ['shapeName', { set: ['hình vuông', 'hình tam giác', 'hình lục giác', 'hình thoi'] }], 'tb_deu'), R(6, /^Hình chữ nhật\. Hình thoi/, ['shapeName', { set: ['hình chữ nhật', 'hình thoi', 'hình bình hành', 'hình thang'] }], 'tb_tugiac6'),
    R(6, /^Hình có trục đối xứng/, ['symmetry', {}], 'tb_truc'), R(6, /^Hình có tâm đối xứng/, ['symmetry', { center: true }], 'tb_tam'), R(6, /^Dữ liệu và thu thập/, ['dataType'], 'tb_dl6'),
    R(7, /vô hạn tuần hoàn/, ['repeatDec'], 'tb_vohan'), R(7, /^Định lí và chứng minh/, ['theorem'], 'tb_dinhli'), R(7, /^Thu thập và phân loại/, ['dataType'], 'tb_dl78'),
    R(8, /^Hình chữ nhật/, ['quadProps', { kind: 'cn' }], 'tb_cn8'), R(8, /^Hình thoi và hình vuông/, ['quadProps', { kind: 'thoi' }], 'tb_tv8'), R(8, /^Thu thập và phân loại/, ['dataType'], 'tb_dl78'),
  );
})();

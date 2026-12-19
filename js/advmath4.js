/* PandaSchool – Toán nâng cao đợt 4 (tự soạn) cho lớp 3–5: Hình học + Thống kê – Xác suất, mức khó hơn sách.
   Nạp sau advmath3.js; tự gắn mảng (hinh / thongke). */
'use strict';
(() => {
  const PI = 3.14, r2 = x => +x.toFixed(2);
  const COL = ['#ff8a65', '#4fc3f7', '#81c784', '#ba68c8', '#ffd54f'];

  const pie = (labels, pcts) => {
    let a0 = -Math.PI / 2, out = '';
    pcts.forEach((p, i) => {
      const a1 = a0 + p / 100 * 2 * Math.PI, big = p > 50 ? 1 : 0, R = 70, cx = 90, cy = 90;
      const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1), m = (a0 + a1) / 2;
      out += `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 ${big} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${COL[i % 5]}" stroke="#fff" stroke-width="2"/>`;
      out += `<text x="${(cx + R * .62 * Math.cos(m)).toFixed(1)}" y="${(cy + R * .62 * Math.sin(m) + 5).toFixed(1)}" font-size="14" font-weight="800" text-anchor="middle">${p}%</text>`;
      a0 = a1;
    });
    const leg = labels.map((l, i) => `<rect x="185" y="${30 + i * 26}" width="14" height="14" fill="${COL[i % 5]}"/><text x="205" y="${42 + i * 26}" font-size="14">${l}</text>`).join('');
    return svgWrap(320, 180, out + leg);
  };
  const trapSVG = (a, b, h) => svgWrap(220, 130, `<polygon points="${70 + 10},20 ${70 + 10 + 80 * b / a},20 190,110 30,110" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/><line x1="100" y1="20" x2="100" y2="110" stroke="#ef6c00" stroke-dasharray="4"/>` + T(110, 14, `đáy bé ${b}`, 12) + T(110, 126, `đáy lớn ${a}`, 12) + T(132, 68, `cao ${h}`, 12, 'start', '#ef6c00'));
  const circSVG = (r, ring) => svgWrap(160, 130, `<circle cx="80" cy="65" r="55" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/>${ring ? `<circle cx="80" cy="65" r="28" fill="#fff" stroke="#1565c0" stroke-width="2"/>` : ''}<line x1="80" y1="65" x2="135" y2="65" stroke="#ef6c00" stroke-width="2"/>` + T(108, 60, `r = ${r}`, 12) + (ring ? T(80, 69, `r = ${ring}`, 11) : ''));

  /* ---------- lớp 3–4: chu vi, diện tích nhiều bước ---------- */
  const hcn = {
    id: 'hcn_buoc', name: 'Chu vi, diện tích nhiều bước (hình chữ nhật, hình vuông)', icon: '🟩', g1: 3, g2: 4, mang: 'hinh',
    tips: [['Chu vi hình chữ nhật = (dài + rộng) × 2; diện tích = dài × rộng.', 'Hình vuông: chu vi = cạnh × 4, diện tích = cạnh × cạnh.', 'Đổi cùng đơn vị đo trước khi tính.'], 'Nhầm chu vi với diện tích, quên nhân 2 hoặc quên đổi đơn vị.'],
    gen: g => {
      const t = ri(0, 4);
      if (t === 0) { const r = ri(4, 12), d = r + ri(3, 12); return NUM(`Một mảnh vườn hình chữ nhật có chu vi ${(d + r) * 2} m, chiều dài ${d} m. Diện tích mảnh vườn là bao nhiêu mét vuông?`, d * r, `Nửa chu vi = ${d + r} m → chiều rộng = ${d + r} − ${d} = ${r} m. Diện tích = ${d} × ${r} = ${d * r} m².`, '', { u: 'm²' }); }
      if (t === 1) { const a = ri(4, 12), k = ri(2, 4); return NUM(`Xếp ${k} hình vuông cạnh ${a} cm thành một hàng, được một hình chữ nhật. Chu vi hình chữ nhật đó là bao nhiêu xăng-ti-mét?`, (a * k + a) * 2, `Dài = ${a} × ${k} = ${a * k} cm, rộng = ${a} cm. Chu vi = (${a * k} + ${a}) × 2 = ${(a * k + a) * 2} cm.`, '', { u: 'cm' }); }
      if (t === 2) { const a = ri(6, 14), c = ri(1, 3); return NUM(`Một tấm bìa hình vuông cạnh ${a} cm. Người ta cắt đi một hình vuông cạnh ${c} cm ở một góc. Diện tích phần còn lại là bao nhiêu xăng-ti-mét vuông?`, a * a - c * c, `${a} × ${a} − ${c} × ${c} = ${a * a} − ${c * c} = ${a * a - c * c} cm².`, '', { u: 'cm²' }); }
      if (t === 3) { let w = ri(3, 9), d = w + 2 * ri(1, 5); const s = (d + w) / 2; return NUM(`Hình chữ nhật có chiều dài ${d} cm, chiều rộng ${w} cm và hình vuông có chu vi bằng chu vi hình chữ nhật đó. Diện tích hình vuông lớn hơn diện tích hình chữ nhật bao nhiêu xăng-ti-mét vuông?`, s * s - d * w, `Cạnh hình vuông = (${d} + ${w}) : 2 = ${s} cm. Diện tích hình vuông = ${s * s} cm², hình chữ nhật = ${d * w} cm². Hiệu = ${s * s - d * w} cm².`, '', { u: 'cm²' }); }
      const c = pick([2, 5]), x = ri(5, 12), y = ri(4, 10);
      return NUM(`Một căn phòng hình chữ nhật dài ${c * x} dm, rộng ${c * y} dm. Người ta lát nền bằng những viên gạch hình vuông cạnh ${c} dm, vừa khít. Cần bao nhiêu viên gạch?`, x * y, `Theo chiều dài: ${c * x} : ${c} = ${x} viên; theo chiều rộng: ${c * y} : ${c} = ${y} viên. Tổng = ${x} × ${y} = ${x * y} viên.`, '', { u: 'viên', min: 1 });
    }
  };

  /* ---------- lớp 3–4: khả năng xảy ra ---------- */
  const khaNang = {
    id: 'khanang', name: 'Khả năng xảy ra (chắc chắn – có thể – không thể)', icon: '🎲', g1: 3, g2: 4, mang: 'thongke',
    tips: [['Chắc chắn: luôn xảy ra. Không thể: không bao giờ xảy ra. Có thể: có lúc xảy ra, có lúc không.', 'Muốn CHẮC CHẮN lấy được màu nào đó, phải xét trường hợp xấu nhất.'], 'Nhầm “có thể” với “chắc chắn”.'],
    gen: g => {
      const t = ri(0, 5), a = ri(3, 9), b = ri(2, 8), col = pick([['đỏ', 'xanh'], ['vàng', 'trắng'], ['đen', 'cam']]);
      const O = ['Chắc chắn', 'Có thể', 'Không thể'];
      if (t === 0) return Q(`Hộp có ${a} viên bi ${col[0]}, không có viên bi nào khác. Lấy ngẫu nhiên 1 viên. Khả năng lấy được bi ${col[1]} là:`, 'Không thể', ['Chắc chắn', 'Có thể'], `Trong hộp chỉ có bi ${col[0]}.`);
      if (t === 1) return Q(`Hộp có ${a} viên bi ${col[0]}, không có viên bi nào khác. Lấy ngẫu nhiên 1 viên. Khả năng lấy được bi ${col[0]} là:`, 'Chắc chắn', ['Không thể', 'Có thể'], `Mọi viên bi trong hộp đều ${col[0]}.`);
      if (t === 2) return Q(`Hộp có ${a} viên bi ${col[0]} và ${b} viên bi ${col[1]}. Lấy ngẫu nhiên 1 viên. Khả năng lấy được bi ${pick(col)} là:`, 'Có thể', ['Chắc chắn', 'Không thể'], 'Trong hộp có cả hai màu nên lấy được màu nào cũng có thể xảy ra, chưa chắc chắn.');
      if (t === 3) { const s = pick([['số chấm lớn hơn 6', 'Không thể'], ['số chấm nhỏ hơn 7', 'Chắc chắn'], ['số chấm là số chẵn', 'Có thể'], ['số chấm bằng 3', 'Có thể']]); return Q(`Gieo một con xúc xắc 6 mặt (các mặt có 1 đến 6 chấm). Khả năng gieo được ${s[0]} là:`, s[1], O.filter(x => x !== s[1]), 'Các mặt có 1, 2, 3, 4, 5, 6 chấm.'); }
      if (t === 4) { const x = Math.max(a, b), y = Math.min(a, b) === x ? x - 1 : Math.min(a, b); return Q(`Hộp có ${x} viên bi ${col[0]} và ${y} viên bi ${col[1]}. Lấy ngẫu nhiên 1 viên. Khả năng lấy được bi màu nào cao hơn?`, 'Bi ' + col[0], ['Bi ' + col[1], 'Hai khả năng bằng nhau'], `${x} viên ${col[0]} nhiều hơn ${y} viên ${col[1]}.`); }
      return NUM(`Hộp có ${a} viên bi ${col[0]} và ${b} viên bi ${col[1]}. Nhắm mắt lấy ra từng viên một. Phải lấy ít nhất bao nhiêu viên để CHẮC CHẮN có ít nhất 1 viên bi ${col[0]}?`, b + 1, `Trường hợp xấu nhất là lấy hết ${b} viên bi ${col[1]} trước, nên viên thứ ${b + 1} chắc chắn là bi ${col[0]}.`, '', { u: 'viên', min: 1 });
    }
  };

  /* ---------- lớp 3–4: bảng số liệu ---------- */
  const bangSo = {
    id: 'bangso', name: 'Đọc và xử lí bảng số liệu', icon: '📋', g1: 3, g2: 5, mang: 'thongke',
    tips: [['Đọc tên bảng, hàng, cột trước. Dóng đúng hàng với đúng cột.', 'Tổng = cộng các ô; “nhiều hơn” = trừ.'], 'Đọc nhầm hàng hoặc cột.'],
    gen: g => {
      const cls = ['3A', '3B', '3C', '3D'].map(x => x.replace('3', String(Math.min(g, 5)))), items = pick([['Toán', 'Tiếng Việt'], ['bóng đá', 'cầu lông'], ['sách', 'truyện']]);
      const A = cls.map(() => ri(8, 25)), B = cls.map(() => ri(8, 25));
      const cell = (v, h) => `<td style="border:1px solid #90a4ae;padding:4px 10px;text-align:center;${h ? 'background:#e3f2fd;font-weight:800' : ''}">${v}</td>`;
      const tab = `<table style="border-collapse:collapse;font-size:15px;margin:auto"><tr>${cell('', 1)}${cls.map(c => cell('Lớp ' + c, 1)).join('')}</tr><tr>${cell(items[0], 1)}${A.map(v => cell(v)).join('')}</tr><tr>${cell(items[1], 1)}${B.map(v => cell(v)).join('')}</tr></table>`;
      const head = `Bảng cho biết số bạn thích ${items[0]} và ${items[1]} của mỗi lớp. `;
      const t = ri(0, 3), sA = A.reduce((x, y) => x + y), sB = B.reduce((x, y) => x + y), i = ri(0, 3);
      if (t === 0) return NUM(head + `Lớp ${cls[i]} có tất cả bao nhiêu bạn thích hai môn này?`, A[i] + B[i], `${A[i]} + ${B[i]} = ${A[i] + B[i]}.`, tab, { u: 'bạn' });
      if (t === 1 && sA !== sB) return Q(head + `Cả bốn lớp, ${items[0]} hay ${items[1]} có nhiều bạn thích hơn?`, sA > sB ? cap(items[0]) : cap(items[1]), [sA > sB ? cap(items[1]) : cap(items[0]), 'Bằng nhau'], `Tổng ${items[0]}: ${A.join(' + ')} = ${sA}; tổng ${items[1]}: ${B.join(' + ')} = ${sB}.`, tab);
      if (t === 2) { const tot = cls.map((_, k) => A[k] + B[k]), mx = Math.max(...tot); if (tot.filter(v => v === mx).length === 1) return Q(head + 'Lớp nào có tổng số bạn thích hai môn nhiều nhất?', 'Lớp ' + cls[tot.indexOf(mx)], cls.filter((_, k) => tot[k] !== mx).map(c => 'Lớp ' + c), `Tổng từng lớp: ${tot.join(', ')}.`, tab); }
      return NUM(head + `Số bạn thích ${items[0]} của cả bốn lớp nhiều hơn số bạn thích ${items[1]} bao nhiêu bạn? (Nếu ít hơn thì ghi hiệu của số lớn trừ số bé.)`, Math.abs(sA - sB), `Tổng ${items[0]} = ${sA}, tổng ${items[1]} = ${sB}. Hiệu = ${Math.abs(sA - sB)}.`, tab, { u: 'bạn' });
    }
  };
  const cap = s => s[0].toUpperCase() + s.slice(1);

  /* ---------- lớp 5: hình thang ---------- */
  const thang = {
    id: 'hinhthang', name: 'Hình thang: diện tích, tìm chiều cao và đáy', icon: '⏢', g1: 5, g2: 5, mang: 'hinh',
    tips: [['S = (đáy lớn + đáy bé) × chiều cao : 2.', 'Tìm chiều cao: h = S × 2 : (a + b). Tìm tổng hai đáy: S × 2 : h.'], 'Quên chia 2, hoặc lấy một đáy thay cho tổng hai đáy.'],
    gen: g => {
      let a, b, h; do { b = ri(4, 14); a = b + ri(2, 10); h = ri(3, 12); } while ((a + b) * h % 2);
      const S = (a + b) * h / 2, art = trapSVG(a, b, h), t = ri(0, 3);
      if (t === 0) return NUM(`Hình thang có đáy lớn ${a} cm, đáy bé ${b} cm, chiều cao ${h} cm. Diện tích hình thang là bao nhiêu?`, S, `(${a} + ${b}) × ${h} : 2 = ${S} cm².`, art, { u: 'cm²' });
      if (t === 1) return NUM(`Hình thang có diện tích ${S} cm², hai đáy dài ${a} cm và ${b} cm. Chiều cao hình thang là bao nhiêu xăng-ti-mét?`, h, `h = ${S} × 2 : (${a} + ${b}) = ${S * 2} : ${a + b} = ${h} cm.`, art, { u: 'cm' });
      if (t === 2) return NUM(`Hình thang có diện tích ${S} cm², chiều cao ${h} cm, đáy lớn ${a} cm. Đáy bé dài bao nhiêu xăng-ti-mét?`, b, `Tổng hai đáy = ${S} × 2 : ${h} = ${a + b} cm. Đáy bé = ${a + b} − ${a} = ${b} cm.`, art, { u: 'cm' });
      const k = pick([2, 3]); return NUM(`Một thửa ruộng hình thang có đáy lớn ${a} m, đáy bé ${b} m, chiều cao ${h} m. Mỗi mét vuông thu hoạch ${k} kg thóc. Cả thửa ruộng thu được bao nhiêu ki-lô-gam thóc?`, S * k, `Diện tích = (${a} + ${b}) × ${h} : 2 = ${S} m². Thóc: ${S} × ${k} = ${S * k} kg.`, '', { u: 'kg' });
    }
  };

  /* ---------- lớp 5: hình tròn ---------- */
  const tron = {
    id: 'hinhtron', name: 'Hình tròn: chu vi, diện tích, hình ghép (π = 3,14)', icon: '⭕', g1: 5, g2: 5, mang: 'hinh',
    tips: [['Chu vi C = d × 3,14 = r × 2 × 3,14. Diện tích S = r × r × 3,14.', 'Biết C thì r = C : 3,14 : 2.', 'Vành khăn: S = (R × R − r × r) × 3,14.'], 'Nhầm bán kính với đường kính, hoặc quên nhân r hai lần.'],
    gen: g => {
      const r = ri(2, 12), t = ri(0, 5), pi = '3,14';
      if (t === 0) return NUM(`Hình tròn có bán kính ${r} cm. Chu vi hình tròn là bao nhiêu xăng-ti-mét? (π = ${pi})`, r2(2 * r * PI), `C = ${r} × 2 × 3,14 = ${fmt(r2(2 * r * PI))} cm.`, circSVG(r), { u: 'cm', inp: .5 });
      if (t === 1) return NUM(`Hình tròn có bán kính ${r} cm. Diện tích hình tròn là bao nhiêu xăng-ti-mét vuông? (π = ${pi})`, r2(r * r * PI), `S = ${r} × ${r} × 3,14 = ${fmt(r2(r * r * PI))} cm².`, circSVG(r), { u: 'cm²', inp: .5 });
      if (t === 2) return NUM(`Một bánh xe có chu vi ${fmt(r2(2 * r * PI))} cm. Bán kính bánh xe là bao nhiêu xăng-ti-mét? (π = ${pi})`, r, `r = ${fmt(r2(2 * r * PI))} : 3,14 : 2 = ${r} cm.`, '', { u: 'cm' });
      if (t === 3) { const R = r + ri(2, 6); return NUM(`Một vành khăn có bán kính ngoài ${R} cm và bán kính trong ${r} cm. Diện tích vành khăn là bao nhiêu xăng-ti-mét vuông? (π = ${pi})`, r2((R * R - r * r) * PI), `S = (${R} × ${R} − ${r} × ${r}) × 3,14 = ${R * R - r * r} × 3,14 = ${fmt(r2((R * R - r * r) * PI))} cm².`, circSVG(R, r), { u: 'cm²', inp: .5 }); }
      const w = 2 * ri(2, 7), d = w + ri(3, 9);
      if (t === 4) return NUM(`Một mảnh đất gồm hình chữ nhật dài ${d} m, rộng ${w} m, ghép thêm một nửa hình tròn đường kính ${w} m ở một đầu chiều rộng. Diện tích mảnh đất là bao nhiêu mét vuông? (π = ${pi})`, r2(d * w + PI * (w / 2) * (w / 2) / 2), `Nửa hình tròn có bán kính ${w / 2} m: ${w / 2} × ${w / 2} × 3,14 : 2 = ${fmt(r2(PI * (w / 2) * (w / 2) / 2))} m². Cộng hình chữ nhật ${d * w} m² được ${fmt(r2(d * w + PI * (w / 2) * (w / 2) / 2))} m².`, '', { u: 'm²', inp: .5 });
      return NUM(`Sân vận động gồm hình chữ nhật dài ${d} m, rộng ${w} m và hai nửa hình tròn đường kính ${w} m ở hai đầu. Vòng quanh sân (đường biên) dài bao nhiêu mét? (π = ${pi})`, r2(2 * d + PI * w), `Hai nửa hình tròn ghép thành một hình tròn đường kính ${w} m: chu vi ${w} × 3,14 = ${fmt(r2(PI * w))} m. Cộng hai chiều dài ${2 * d} m được ${fmt(r2(2 * d + PI * w))} m.`, '', { u: 'm', inp: .5 });
    }
  };

  /* ---------- lớp 5: thể tích, hình hộp, hình lập phương ---------- */
  const theTich = {
    id: 'thetich', name: 'Hình hộp, hình lập phương: diện tích và thể tích', icon: '📦', g1: 5, g2: 5, mang: 'hinh',
    tips: [['V = dài × rộng × cao. Hình lập phương: V = cạnh × cạnh × cạnh.', 'Sxq = chu vi đáy × chiều cao; Stp = Sxq + 2 × S đáy. Lập phương: Sxq = 4 × a × a, Stp = 6 × a × a.', '1 dm³ = 1 lít.'], 'Đổi sai đơn vị (1 m³ = 1000 dm³), lẫn diện tích với thể tích.'],
    gen: g => {
      const a = ri(3, 12), b = ri(3, 10), c = ri(2, 9), t = ri(0, 5);
      if (t === 0) return NUM(`Bể nước hình hộp chữ nhật dài ${a} dm, rộng ${b} dm, cao ${c} dm. Bể chứa được nhiều nhất bao nhiêu lít nước? (1 dm³ = 1 lít)`, a * b * c, `V = ${a} × ${b} × ${c} = ${a * b * c} dm³ = ${a * b * c} lít.`, '', { u: 'lít', min: 1 });
      if (t === 1) { const h = ri(2, c); return NUM(`Bể nước hình hộp chữ nhật có đáy dài ${a} dm, rộng ${b} dm. Đổ vào bể ${a * b * h} lít nước. Mực nước trong bể cao bao nhiêu đề-xi-mét?`, h, `Thể tích nước = ${a * b * h} dm³. Chiều cao = ${a * b * h} : (${a} × ${b}) = ${h} dm.`, '', { u: 'dm', min: 1 }); }
      if (t === 2) return NUM(`Hình lập phương có cạnh ${a} cm. Diện tích toàn phần của hình lập phương là bao nhiêu xăng-ti-mét vuông?`, 6 * a * a, `Stp = 6 × ${a} × ${a} = ${6 * a * a} cm².`, '', { u: 'cm²' });
      if (t === 3) return NUM(`Hình hộp chữ nhật có đáy dài ${a} cm, rộng ${b} cm, cao ${c} cm. Diện tích xung quanh là bao nhiêu xăng-ti-mét vuông?`, (a + b) * 2 * c, `Sxq = (${a} + ${b}) × 2 × ${c} = ${(a + b) * 2 * c} cm².`, '', { u: 'cm²' });
      if (t === 4) { const k = ri(2, 4); return NUM(`Hình lập phương có cạnh ${a} cm. Nếu tăng cạnh lên ${k} lần thì thể tích tăng lên bao nhiêu lần?`, k * k * k, `Cạnh mới ${a * k} cm. Thể tích mới = ${k * a} × ${k * a} × ${k * a}; so với ${a} × ${a} × ${a} thì gấp ${k} × ${k} × ${k} = ${k * k * k} lần.`, '', { u: 'lần', min: 1 }); }
      const L = ri(2, 4); return NUM(`Một bể cá hình hộp chữ nhật dài ${a * 10} cm, rộng ${b * 10} cm, cao ${c * 10} cm. Trong bể có nước cao ${(c - 1) * 10} cm. Cần đổ thêm bao nhiêu lít nước để nước đầy bể? (1 lít = 1 dm³)`, a * b, `Cần thêm lớp nước cao 10 cm = 1 dm. Đáy ${a} dm × ${b} dm, nên thể tích thêm = ${a} × ${b} × 1 = ${a * b} dm³ = ${a * b} lít.`, '', { u: 'lít', min: 1 });
    }
  };

  /* ---------- lớp 5: tam giác ---------- */
  const tamGiac = {
    id: 'tamgiac', name: 'Diện tích tam giác và hình chữ nhật', icon: '🔺', g1: 5, g2: 5, mang: 'hinh',
    tips: [['S tam giác = đáy × chiều cao : 2.', 'Tam giác có đáy là một cạnh hình chữ nhật và đỉnh nằm trên cạnh đối diện thì S bằng nửa hình chữ nhật.', 'Hai tam giác cùng đáy, cùng chiều cao thì diện tích bằng nhau.'], 'Quên chia 2.'],
    gen: g => {
      const d = ri(6, 20), w = 2 * ri(3, 9), t = ri(0, 3);
      if (t === 0) return NUM(`Hình chữ nhật ABCD có AB = ${d} cm, BC = ${w} cm. M là một điểm bất kì trên cạnh CD. Diện tích tam giác ABM là bao nhiêu xăng-ti-mét vuông?`, d * w / 2, `Tam giác ABM có đáy AB = ${d} cm và chiều cao bằng BC = ${w} cm (M ở trên CD). S = ${d} × ${w} : 2 = ${d * w / 2} cm².`, '', { u: 'cm²' });
      if (t === 1) { const k = ri(2, 4), h = 2 * ri(2, 8); return NUM(`Tam giác có đáy ${d} cm, chiều cao ${h} cm. Nếu giữ nguyên chiều cao và kéo dài đáy gấp ${k} lần thì diện tích tăng thêm bao nhiêu xăng-ti-mét vuông?`, d * h / 2 * (k - 1), `S cũ = ${d} × ${h} : 2 = ${d * h / 2}. S mới = ${d * k} × ${h} : 2 = ${d * k * h / 2}. Tăng ${d * k * h / 2 - d * h / 2} cm².`, '', { u: 'cm²' }); }
      if (t === 2) { const h = ri(4, 14), S = d * h; return NUM(`Tam giác có diện tích ${S} cm², đáy dài ${d} cm. Chiều cao tương ứng là bao nhiêu xăng-ti-mét?`, 2 * h, `h = ${S} × 2 : ${d} = ${2 * h} cm.`, '', { u: 'cm' }); }
      return NUM(`Hình chữ nhật ABCD có diện tích ${d * w} cm². Diện tích tam giác ABD là bao nhiêu xăng-ti-mét vuông?`, d * w / 2, `Đường chéo BD chia hình chữ nhật thành hai tam giác bằng nhau, nên S(ABD) = ${d * w} : 2 = ${d * w / 2} cm².`, '', { u: 'cm²' });
    }
  };

  /* ---------- lớp 5: biểu đồ hình quạt ---------- */
  const quat = {
    id: 'bieuquat', name: 'Biểu đồ hình quạt tròn', icon: '🥧', g1: 5, g2: 5, mang: 'thongke',
    tips: [['Cả hình tròn là 100%. Số phần của một nhóm = tổng số × tỉ số phần trăm : 100.', 'Tổng các phần trăm phải bằng 100%.'], 'Quên cộng đủ 100%, hoặc lẫn phần trăm với số lượng.'],
    gen: g => {
      const sets = [['Môn thể thao yêu thích', ['Bóng đá', 'Cầu lông', 'Bơi', 'Cờ vua']], ['Trái cây yêu thích', ['Cam', 'Xoài', 'Chuối', 'Ổi']], ['Phương tiện đến trường', ['Đi bộ', 'Xe đạp', 'Xe máy', 'Xe buýt']]];
      const s = pick(sets), P = pick([[40, 30, 20, 10], [45, 25, 20, 10], [35, 30, 25, 10], [50, 20, 20, 10], [30, 30, 25, 15]]), N = pick([40, 60, 80, 100, 120, 200]);
      const pcts = shuf(P), cnt = pcts.map(p => p * N / 100), art = pie(s[1], pcts), head = `Biểu đồ cho biết ${s[0].toLowerCase()} của ${N} bạn học sinh. `;
      const t = ri(0, 3), i = ri(0, 3), j = (i + ri(1, 3)) % 4;
      if (t === 0) return NUM(head + `Có bao nhiêu bạn chọn “${s[1][i]}”?`, cnt[i], `${N} × ${pcts[i]} : 100 = ${cnt[i]}.`, art, { u: 'bạn' });
      if (t === 1) return NUM(head + `Số bạn chọn “${s[1][i]}” nhiều hơn số bạn chọn “${s[1][j]}” bao nhiêu bạn? (Nếu ít hơn thì ghi hiệu của số lớn trừ số bé.)`, Math.abs(cnt[i] - cnt[j]), `${cnt[i]} và ${cnt[j]}, hiệu = ${Math.abs(cnt[i] - cnt[j])}.`, art, { u: 'bạn' });
      if (t === 2) { const k = pcts.indexOf(Math.max(...pcts)); return Q(head + 'Lựa chọn nào có nhiều bạn nhất?', s[1][k], s[1].filter((_, x) => x !== k), `Hình quạt lớn nhất là ${pcts[k]}%.`, art); }
      const miss = ri(0, 3), others = pcts.filter((_, x) => x !== miss).reduce((a, b) => a + b);
      return NUM(`Một biểu đồ hình quạt có ba phần là ${pcts.filter((_, x) => x !== miss).map(p => p + '%').join(', ')}. Phần thứ tư chiếm bao nhiêu phần trăm?`, 100 - others, `100% − (${pcts.filter((_, x) => x !== miss).join('% + ')}%) = ${100 - others}%.`, '', { u: '%' });
    }
  };

  const NEW = [hcn, khaNang, bangSo, thang, tron, theTich, tamGiac, quat];
  NEW.forEach(t => { if (!ADV_MATH.some(x => x.id === t.id)) ADV_MATH.push(t); });
})();

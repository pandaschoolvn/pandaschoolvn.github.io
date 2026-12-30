/* PandaSchool – khu LUYỆN THI kiểu Violympic (Toán), Trạng Nguyên (Tiếng Việt), IOE (Tiếng Anh).
   Mỗi môn, mỗi lớp có 10 vòng; mỗi vòng 3 bài với các dạng tương tác:
   tìm cặp bằng nhau, nối cột, sắp xếp tăng / giảm, xếp ô thành câu / thành từ, điền từ vào chỗ trống,
   điền chữ còn thiếu, và bài "Vượt chướng ngại" (trắc nghiệm, điền số). Thêm 3 mức đề thi thử.
   Toàn bộ câu hỏi do PandaSchool tự soạn bằng mẫu sinh ngẫu nhiên. Nạp sau fun.js. */
'use strict';
(() => {
  const ROUNDS = 10;
  const ARENA = {
    toan: { name: 'Violympic Toán', short: 'Violympic', icon: '🏅', g1: 1, g2: 9,
      desc: 'Luyện kiểu thi Violympic: tìm cặp bằng nhau, nối phép tính với kết quả, sắp xếp số, Đi tìm kho báu (toán có lời điền số), rồi Vượt chướng ngại. Vòng 1–3 mức cấp trường, vòng 4–7 cấp huyện, vòng 8–10 cấp tỉnh.' },
    tv: { name: 'Trạng Nguyên Tiếng Việt', short: 'Trạng Nguyên', icon: '📜', g1: 1, g2: 5,
      desc: 'Luyện kiểu thi Trạng Nguyên Tiếng Việt: ghép cặp từ đồng nghĩa, trái nghĩa, nối từ với nghĩa, ghép câu với kiểu câu, trạng ngữ, biện pháp tu từ, chọn đáp án trong ngoặc, xếp từ vào nhóm, Trâu vàng uyên bác (gõ chữ, tiếng còn thiếu), sắp xếp câu thành đoạn văn, tìm từ sai chính tả, từ khác loại, giải câu đố. Vòng càng cao càng khó.' },
    en: { name: 'IOE Tiếng Anh', short: 'IOE', icon: '🌐', g1: 1, g2: 9,
      desc: 'Luyện kiểu thi IOE: ghép từ với nghĩa, điền chữ cái còn thiếu, xếp chữ thành từ, xếp từ thành câu, điền từ vào chỗ trống, nghe chọn từ, số đếm, đọc giờ, từ để hỏi, trắc nghiệm ngữ pháp. Vòng càng cao càng khó.' },
  };
  const LEVELS = [['truong', 'Cấp trường', 20, 20, .3, '🥉'], ['huyen', 'Cấp huyện', 25, 30, .5, '🥈'], ['tinh', 'Cấp tỉnh', 30, 40, .7, '🥇']];

  /* ====================== tiện ích ====================== */
  const N = x => x < 0 ? `(−${fmt(-x)})` : fmt(x);
  const FR = (p, q) => `<span class="fr"><i>${p}</i><i>${q}</i></span>`;
  const rows = s => s.trim().split('|').map(x => x.trim().split('=').map(t => t.trim()));
  /** lấy n phần tử khác nhau: không trùng khóa, không trùng nhóm (cột thứ 3) */
  function pickDistinct(list, n, keys = x => [x[0], x[1]]) {
    const out = [], used = new Set(), grp = new Set();
    for (const x of shuf(list)) {
      if (out.length >= n) break;
      const ks = keys(x).map(k => String(k).toLowerCase());
      if (ks.some(k => used.has(k)) || (x[2] && grp.has(x[2]))) continue;
      ks.forEach(k => used.add(k)); if (x[2]) grp.add(x[2]); out.push(x);
    }
    return out;
  }
  function distinctBy(n, mk) {
    const seen = new Set(), out = []; let guard = 0;
    while (out.length < n && guard++ < 800) { const x = mk(); if (!x || seen.has(x.k)) continue; seen.add(x.k); out.push(x); }
    return out;
  }

  /* ====================== TOÁN ====================== */
  const TOP = g => [0, 20, 100, 1000, 100000, 100000][g] || 100000;
  function mVal(g, L) {
    if (g === 1) return ri(L <= 4 ? 3 : 6, L <= 4 ? 10 : 20);
    if (g === 2) return ri(L <= 4 ? 11 : 20, L <= 4 ? 60 : 100);
    if (g === 3) return L <= 3 ? ri(20, 100) : ri(50, 1000);
    if (g <= 5) return L <= 3 ? ri(100, 1000) : ri(500, 20000);
    return ri(L <= 4 ? -30 : -80, L <= 4 ? 60 : 150);
  }
  const POW = { 1: [[1, 5]], 4: [[2, 2]], 8: [[2, 3]], 9: [[3, 2]], 16: [[2, 4], [4, 2]], 25: [[5, 2]], 27: [[3, 3]], 32: [[2, 5]], 36: [[6, 2]], 49: [[7, 2]], 64: [[2, 6], [4, 3], [8, 2]], 81: [[3, 4], [9, 2]], 100: [[10, 2]], 121: [[11, 2]], 125: [[5, 3]], 144: [[12, 2]], '-1': [[-1, 3]], '-8': [[-2, 3]], '-27': [[-3, 3]], '-32': [[-2, 5]], '-64': [[-4, 3]] };
  /** một cách viết khác của số nguyên v */
  function mRep(g, v) {
    const f = [];
    if (g >= 6) {
      const a = ri(-40, 40) || 7; f.push(`${N(a)} + ${N(v - a)}`);
      const b = ri(-30, 30) || -6; f.push(`${N(v + b)} − ${N(b)}`);
      const ds = [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6].filter(d => v && v % d === 0 && Math.abs(v / d) >= 2); if (ds.length) { const d = pick(ds); f.push(`${N(d)} · ${N(v / d)}`); }
      const k = pick([2, 3, 4, 5, -2, -3]); f.push(`${N(v * k)} : ${N(k)}`);
      if (g >= 7 && v >= 2 && v <= 25) f.push(`√${fmt(v * v)}`);
      if (v > 0) f.push(`|−${fmt(v)}|`);
      const pw = (POW[v] || []).filter(([B]) => B > 0 || g >= 7); if (pw.length) { const [B, e] = pick(pw); f.push(`${N(B)}<sup>${e}</sup>`); }
      return pick(f);
    }
    if (v >= 2) { const a = ri(1, v - 1); f.push(`${fmt(a)} + ${fmt(v - a)}`); }
    const T = TOP(g); if (v < T) { const c = ri(v + 1, Math.min(T, v + Math.max(5, Math.round(v * .8)))); f.push(`${fmt(c)} − ${fmt(c - v)}`); }
    if (g >= 2) { const ds = (g === 2 ? [2, 5] : [2, 3, 4, 5, 6, 7, 8, 9]).filter(d => v % d === 0 && v / d >= 2 && (g >= 4 || v / d <= 10)); if (ds.length) { const d = pick(ds); f.push(`${d} × ${fmt(v / d)}`); } }
    if (g >= 3) { const k = ri(2, 9); if (v * k <= T) f.push(`${fmt(v * k)} : ${k}`); }
    if (g >= 4 && v > 20) { const a = ri(2, 9), b = Math.floor((v - 1) / a), c = v - a * b; if (b >= 2 && c >= 1) f.push(`${a} × ${fmt(b)} + ${fmt(c)}`); }
    return f.length ? pick(f) : fmt(v);
  }
  // đơn vị đo: [tên, quy ra đơn vị nhỏ nhất, từ lớp]
  const UNITS = {
    len: [['km', 1e6, 4], ['m', 1000, 3], ['dm', 100, 3], ['cm', 10, 3], ['mm', 1, 3]],
    mass: [['tấn', 1e6, 4], ['tạ', 1e5, 4], ['yến', 1e4, 4], ['kg', 1000, 3], ['g', 1, 3]],
    time: [['giờ', 3600, 3], ['phút', 60, 3], ['giây', 1, 4]],
  };
  function unitItem(g, fam) {
    const U = UNITS[fam].filter(u => u[2] <= g);
    let i, j, guard = 0;
    do { i = ri(0, U.length - 2); j = ri(i + 1, U.length - 1); } while (U[i][1] / U[j][1] > (g <= 3 ? 1000 : 1e5) && guard++ < 50);
    const R = U[i][1] / U[j][1], a = ri(1, g <= 3 ? 9 : 20), b = R <= 100 && Math.random() < .4 ? ri(1, R - 1) : 0;
    const base = a * U[i][1] + b * U[j][1];
    const big = b ? `${a} ${U[i][0]} ${b} ${U[j][0]}` : `${a} ${U[i][0]}`, small = `${fmt(base / U[j][1])} ${U[j][0]}`;
    return { k: fam + base, v: base, a: big, b: small };
  }
  function fracItem(g) {
    const q0 = pick(g <= 4 ? [2, 3, 4, 5, 6, 8, 10] : [2, 3, 4, 5, 6, 8, 10, 20, 25]), p0 = ri(1, g <= 4 ? q0 - 1 : 2 * q0 - 1), d = gcd(p0, q0), p = p0 / d, q = q0 / d;
    const reps = () => {
      const f = [FR(p, q)], k = ri(2, g <= 4 ? 4 : 6); f.push(FR(p * k, q * k));
      const term = (() => { let x = q; while (x % 2 === 0) x /= 2; while (x % 5 === 0) x /= 5; return x === 1; })();
      if (g >= 5 && term) { f.push(fmt(p / q)); if ((p * 100) % q === 0) f.push(fmt(p * 100 / q) + '%'); }
      if (g >= 5 && p > q && p % q) f.push(`${Math.floor(p / q)}${FR(p % q, q)}`);
      return f;
    };
    const r = shuf(reps());
    return { k: p + '/' + q, v: p / q, a: r[0], b: r[1] || FR(p * 3, q * 3) };
  }
  function decItem(L) {
    const h = ri(L <= 4 ? 10 : 100, L <= 4 ? 999 : 9999), f = [fmt(h / 100)];
    const a = ri(1, h - 1); f.push(`${fmt(a / 100)} + ${fmt((h - a) / 100)}`);
    f.push(`${fmt(h / 10)} : 10`); f.push(`${fmt(h / 1000)} × 10`);
    if (h % 2 === 0) f.push(`${fmt(h / 200)} × 2`);
    const r = shuf(f); return { k: 'd' + h, v: h / 100, a: r[0], b: r[1] };
  }
  function calcItem(g, L) {
    const v = mVal(g, L); let a = mRep(g, v), b, k = 0;
    do b = Math.random() < .3 ? fmt(v) : mRep(g, v); while (b === a && k++ < 20);
    if (b === a) b = fmt(v);
    return { k: 'c' + v, v, a, b, n: fmt(v) };
  }
  function mKinds(g, forSort) {
    if (g <= 2) return ['calc'];
    if (g === 3) return ['calc', 'calc', 'unit'];
    if (g === 4) return ['calc', 'unit', 'frac'];
    if (g === 5) return forSort ? ['dec', 'frac', 'unit', 'calc'] : ['dec', 'frac', 'unit', 'calc'];
    return ['calc', 'calc', 'frac'];
  }
  function mathItems(g, L, n, kind) {
    const fam = pick(g >= 4 ? ['len', 'mass', 'time'] : ['len', 'mass', 'time', 'len']);
    const mk = kind === 'unit' ? () => unitItem(g, fam) : kind === 'frac' ? () => fracItem(g) : kind === 'dec' ? () => decItem(L) : () => calcItem(g, L);
    return distinctBy(n, mk).filter(x => x.a !== x.b);
  }
  const M_KIND_NAME = { calc: 'phép tính', unit: 'số đo', frac: 'phân số', dec: 'số thập phân' };
  function mathPairs(g, L) {
    const kind = pick(mKinds(g)), it = mathItems(g, L, 8, kind);
    return { type: 'pairs', icon: '🧩', title: 'Tìm cặp bằng nhau', guide: `Chạm lần lượt hai ô có giá trị bằng nhau (${M_KIND_NAME[kind]}). Sai 3 lần là dừng bài.`, items: it.map(x => [x.a, x.b]), sec: g <= 2 ? 150 : 120 };
  }
  function mathMatch(g, L) {
    const kind = pick(mKinds(g)), it = mathItems(g, L, 5, kind);
    return { type: 'match', icon: '🔗', title: 'Nối cột', guide: 'Chạm một ô bên trái rồi chạm ô bên phải có cùng giá trị.', items: it.map(x => kind === 'calc' ? [x.a === x.n ? x.b : x.a, x.n] : [x.a, x.b]), sec: 100 };
  }
  function mathSort(g, L) {
    const kind = pick(mKinds(g, true)), n = g <= 1 ? 6 : L >= 6 ? 8 : 7, desc = Math.random() < .4;
    let it;
    if (kind === 'dec') { const I = ri(0, 20); it = distinctBy(n, () => { const v = I * 1000 + pick([ri(1, 9) * 100, ri(1, 99) * 10, ri(1, 999)]); return { k: v, v, t: fmt(v / 1000) }; }); }
    else it = mathItems(g, L, n, kind).map(x => ({ v: x.v, t: kind === 'calc' && (g === 1 && L <= 3 || Math.random() < .4) ? fmt(x.v) : pick([x.a, x.b]) }));
    return { type: 'sort', icon: '📶', title: `Sắp xếp theo thứ tự ${desc ? 'giảm dần' : 'tăng dần'}`, guide: `Chạm các ô từ ${desc ? 'lớn nhất đến bé nhất' : 'bé nhất đến lớn nhất'}. Chạm ô đã xếp để bỏ ra.`, desc, items: it, sec: 120 };
  }

  /* ====================== TIẾNG VIỆT (ngân hàng tự soạn) ====================== */
  const TV_SYN = rows(`siêng năng=chăm chỉ=cham|kiên trì=bền bỉ=cham|gan dạ=dũng cảm|hiền lành=hiền hậu=hien|nhân hậu=nhân từ=hien|thông minh=sáng dạ|vui vẻ=vui tươi|buồn bã=rầu rĩ|
    yên tĩnh=tĩnh lặng|bao la=mênh mông=to|khổng lồ=to tướng=to|thật thà=trung thực|đoàn kết=đồng lòng|Tổ quốc=đất nước=nuoc|giang sơn=non sông=nuoc|quả=trái|lợn=heo|ngô=bắp|hổ=cọp|
    máy bay=phi cơ|tàu hỏa=xe lửa|bắt đầu=khởi đầu|tiết kiệm=dành dụm|ngăn nắp=gọn gàng|lười biếng=biếng nhác|nhỏ xíu=tí hon|nhanh nhẹn=lanh lẹ|xinh đẹp=xinh xắn|giúp đỡ=hỗ trợ|
    sợ hãi=hoảng sợ|bố=ba|mẹ=má|bát=chén|thơm ngát=thơm phức|biếu=tặng|nhìn=ngắm`);
  const TV_ANT = rows(`cao=thấp|dài=ngắn|nóng=lạnh|sáng=tối|vui=buồn|chăm chỉ=lười biếng|nhanh=chậm|to=nhỏ|mở=đóng|trước=sau|trên=dưới=ud|lên=xuống=ud|khóc=cười|đứng=ngồi|
    thật thà=gian dối|dũng cảm=hèn nhát|mạnh=yếu|giàu=nghèo|cứng=mềm|sạch=bẩn=xau|đẹp=xấu=xau|xa=gần|ít=nhiều|mới=cũ=age|trẻ=già=age|rộng=hẹp|dày=mỏng|nặng=nhẹ|thắng=thua|
    ồn ào=yên tĩnh|khô=ướt|ngọt=đắng|vào=ra|mua=bán|đầy=vơi|đen=trắng`);
  const TV_PIC = rows(`🐟=con cá|🐄=con bò|🐔=con gà|🐐=con dê|🐯=con hổ|🐒=con khỉ|🐰=con thỏ|🦀=con cua|🐢=con rùa|🐘=con voi|🐝=con ong|🐱=con mèo|🐶=con chó|🐷=con lợn|🐸=con ếch|🦆=con vịt|
    ⭐=ngôi sao|🍃=chiếc lá|🌙=mặt trăng|☀️=mặt trời|🏠=ngôi nhà|🚲=xe đạp|✈️=máy bay|🚢=con tàu|☂️=cái ô|🍉=dưa hấu|🍌=quả chuối|🍎=quả táo|🌽=bắp ngô|🥕=củ cà rốt|⚽=quả bóng|📚=quyển sách|✏️=bút chì|🌈=cầu vồng|🌧️=cơn mưa|🌸=bông hoa`);
  const TV_NGHIA = rows(`trung thực=ngay thẳng, nói đúng sự thật|dũng cảm=không sợ nguy hiểm, khó khăn|nhân hậu=thương người, hay giúp đỡ người khác=hien|khiêm tốn=không khoe khoang, không tự cho mình hơn người|
    đoàn kết=cùng chung sức, gắn bó với nhau|kiên trì=bền bỉ làm đến cùng, không bỏ dở|tiết kiệm=dùng đúng mức, không phí phạm|hiếu thảo=kính yêu, chăm sóc ông bà, cha mẹ|lễ phép=cư xử đúng mực, kính trọng người trên|
    tự tin=tin vào khả năng của mình|hào phóng=rộng rãi, sẵn lòng cho người khác=hien|ngăn nắp=đồ đạc xếp gọn gàng, có thứ tự|cẩn thận=chú ý từng việc để không sai sót|sáng tạo=nghĩ ra cái mới, cách làm mới|
    biết ơn=ghi nhớ công lao của người đã giúp mình|tò mò=muốn tìm hiểu điều mình chưa biết|hòa thuận=sống êm ấm, không cãi nhau|tự trọng=coi trọng phẩm giá của bản thân|bao dung=rộng lòng tha thứ cho người khác=hien|chăm chỉ=chịu khó làm việc, học tập đều đặn`);
  const TV_TN = rows(`Chịu thương chịu khó=cần cù, không ngại vất vả=kho|Thẳng như ruột ngựa=tính tình ngay thẳng, nghĩ gì nói nấy|Lá lành đùm lá rách=người khá hơn giúp đỡ người khó khăn=giup|
    Uống nước nhớ nguồn=biết ơn người làm ra thành quả cho mình hưởng|Chân cứng đá mềm=vững vàng vượt qua mọi khó khăn=gan|Một nắng hai sương=làm lụng vất vả ngoài đồng=kho|
    Cầu được ước thấy=mong điều gì thì được điều ấy|Đồng cam cộng khổ=cùng chia sẻ sướng vui và gian khổ=dk|Năm châu bốn biển=khắp nơi trên thế giới|Ăn vóc học hay=ăn uống đủ thì khỏe, chăm học thì giỏi|
    Kính trên nhường dưới=lễ phép với người trên, nhường nhịn người dưới|Tôn sư trọng đạo=kính trọng thầy cô, coi trọng việc học|Muôn người như một=mọi người cùng một lòng=dk|
    Gan vàng dạ sắt=rất gan dạ, dũng cảm=gan|Non xanh nước biếc=cảnh núi sông tươi đẹp|Nhường cơm sẻ áo=đùm bọc nhau lúc khó khăn=giup|Mưa thuận gió hòa=thời tiết thuận lợi cho mùa màng`);
  const TV_CLOZE1 = [['Con mèo kêu ___.', 'meo meo'], ['Con chó sủa ___.', 'gâu gâu'], ['Ông mặt trời ___ ở đằng đông.', 'mọc'], ['Con cá ___ dưới nước.', 'bơi'], ['Con chim ___ trên trời.', 'bay'],
    ['Bé ___ tay trước khi ăn cơm.', 'rửa'], ['Cây bút dùng để ___.', 'viết'], ['Đôi mắt dùng để ___.', 'nhìn'], ['Đôi tai dùng để ___.', 'nghe'], ['Quả chanh có vị ___.', 'chua'], ['Viên kẹo có vị ___.', 'ngọt'],
    ['Ban đêm, bầu trời có trăng và ___.', 'sao'], ['Con ong chăm chỉ đi hút ___.', 'mật'], ['Con trâu giúp bác nông dân ___ ruộng.', 'cày'], ['Mẹ ___ cơm cho cả nhà.', 'nấu'], ['Mùa hè, trời rất ___.', 'nóng'],
    ['Bé đội ___ để che nắng.', 'mũ'], ['Em ___ bài trước khi đi ngủ.', 'học'], ['Chú gà trống ___ vang mỗi sáng.', 'gáy'], ['Lá cây có màu ___.', 'xanh']];
  const TV_CLOZE2 = [['Uống nước nhớ ___.', 'nguồn'], ['Ăn quả nhớ kẻ trồng ___.', 'cây'], ['Lá lành đùm lá ___.', 'rách'], ['Có công mài sắt, có ngày nên ___.', 'kim'], ['Gần mực thì đen, gần đèn thì ___.', 'rạng'],
    ['Anh em như thể tay ___.', 'chân'], ['Bầu ơi thương lấy bí cùng, tuy rằng khác giống nhưng chung một ___.', 'giàn'], ['Tốt gỗ hơn tốt ___ sơn.', 'nước'], ['Thua keo này, bày keo ___.', 'khác'],
    ['Học thầy không tày học ___.', 'bạn'], ['Đói cho sạch, rách cho ___.', 'thơm'], ['Tấc đất, tấc ___.', 'vàng'], ['Thương người như thể thương ___.', 'thân'], ['Ăn trông nồi, ngồi trông ___.', 'hướng'],
    ['Lời chào cao hơn mâm ___.', 'cỗ'], ['Kiến tha lâu cũng đầy ___.', 'tổ'], ['Nước chảy đá ___.', 'mòn'], ['Chuồn chuồn bay thấp thì mưa, bay cao thì nắng, bay vừa thì ___.', 'râm'],
    ['Đi một ngày đàng, học một sàng ___.', 'khôn'], ['Tiên học lễ, hậu học ___.', 'văn'], ['Có chí thì ___.', 'nên'], ['Một con ngựa đau, cả tàu bỏ ___.', 'cỏ'], ['Ăn cây nào, rào cây ___.', 'nấy'],
    ['Chị ngã, em ___.', 'nâng'], ['Không thầy đố mày làm ___.', 'nên'], ['Cái nết đánh chết cái ___.', 'đẹp']];
  const TV_SENT1 = ['Mẹ đưa em đến trường.', 'Con mèo đang rình chuột.', 'Chú gà trống gáy vang.', 'Em yêu ông bà của em.', 'Đàn gà con chạy theo mẹ.', 'Chú bộ đội đứng gác.', 'Bông hoa hồng thơm ngát.',
    'Em giúp mẹ tưới cây.', 'Bố đọc truyện cho em nghe.', 'Lớp em có nhiều bạn mới.', 'Cô giáo dạy em tập viết.', 'Bé rửa tay bằng xà phòng.', 'Chú mèo mướp nằm sưởi nắng.', 'Bà em trồng rau cải.'];
  const TV_SENT2 = ['Mùa xuân, cây cối đâm chồi nảy lộc.', 'Tiếng ve râm ran báo hiệu mùa hè đã đến.', 'Bà kể cho em nghe những câu chuyện cổ tích.', 'Dòng sông quê em hiền hòa chảy qua làng.',
    'Sau cơn mưa, cầu vồng hiện lên rực rỡ.', 'Bạn Minh luôn giúp đỡ các bạn trong lớp.', 'Trên cành cao, chim chích bông hót líu lo.', 'Em cố gắng học thật giỏi để bố mẹ vui lòng.',
    'Hàng phượng vĩ nở đỏ rực sân trường.', 'Ông em trồng một vườn cam rất sai quả.', 'Mặt trời đỏ rực như một quả cầu lửa.', 'Đàn trâu thong thả gặm cỏ bên bờ đê.', 'Sáng sớm, sương mù phủ trắng cánh đồng.',
    'Chúng em trồng cây xanh để bảo vệ môi trường.', 'Những chú chim én bay về báo hiệu mùa xuân.'];

  function tvPairs(g) {
    const kind = g <= 1 ? 'pic' : g === 2 ? pick(['pic', 'ant']) : pick(['syn', 'ant']);
    const L = { pic: TV_PIC, syn: TV_SYN, ant: TV_ANT }[kind], n = g <= 2 ? 6 : 8;
    const it = pickDistinct(L, n);
    const t = { pic: ['Ghép hình với từ', 'Chạm hình rồi chạm từ chỉ đúng hình đó.'], syn: ['Tìm cặp từ đồng nghĩa', 'Chạm hai từ có nghĩa giống nhau hoặc gần giống nhau.'], ant: ['Tìm cặp từ trái nghĩa', 'Chạm hai từ có nghĩa trái ngược nhau.'] }[kind];
    return { type: 'pairs', icon: '🧩', title: t[0], guide: t[1] + ' Sai 3 lần là dừng bài.', items: it.map(x => [x[0], x[1]]), sec: 120, big: kind === 'pic' };
  }
  function tvMatch(g) {
    const kind = g <= 2 ? 'pic' : g === 3 ? 'nghia' : pick(['nghia', 'tn']);
    const L = { pic: TV_PIC, nghia: TV_NGHIA, tn: TV_TN }[kind], it = pickDistinct(L, 5);
    const t = { pic: ['Nối hình với từ', 'Chạm hình bên trái rồi chạm từ đúng bên phải.'], nghia: ['Nối từ với nghĩa', 'Chạm từ bên trái rồi chạm lời giải nghĩa đúng bên phải.'], tn: ['Nối thành ngữ, tục ngữ với nghĩa', 'Chạm câu bên trái rồi chạm ý nghĩa đúng bên phải.'] }[kind];
    return { type: 'match', icon: '🔗', title: t[0], guide: t[1], items: it.map(x => [x[0], x[1]]), sec: 120 };
  }
  function sentTiles(s, lower = true) {
    const m = s.match(/^(.*?)([.!?])$/), body = m ? m[1] : s, tail = m ? m[2] : '';
    const ws = body.split(' '), keep = w => /^(Minh|Lan|Mai|Nam|I|Mr|Mrs|Ms|Ha|Noi|Viet|Hoi|An|Tet|English|Monday|Friday|Sunday|Saturday|Tuesday|Wednesday|Thursday|Vietnamese|Da|Nang|Hue|Tom|Linda|Peter)$/.test(w.replace(/[,.'’]/g, ''));
    const tiles = ws.map((w, i) => i === 0 && lower && !keep(w) ? w[0].toLowerCase() + w.slice(1) : w);
    let sh, guard = 0; do sh = shuf(tiles); while (sh.join(' ') === tiles.join(' ') && guard++ < 20);
    return { tiles: sh, ans: tiles, join: ' ', tail, full: s };
  }
  function tvOrder(g) {
    const src = g <= 2 ? TV_SENT1 : TV_SENT2, n = g <= 2 ? 3 : 4;
    return { type: 'order', icon: '🧱', title: 'Xếp từ thành câu', guide: 'Chạm các ô theo thứ tự để được câu đúng. Chạm ô đã xếp để bỏ ra.', items: sample(src, n).map(s => sentTiles(s)), sec: g <= 2 ? 150 : 180 };
  }
  function bankStage(src, n, title, guide, sec) {
    const ch = pickDistinct(src, n + 2, x => [x[1]]), items = ch.slice(0, n).map(x => ({ s: x[0], a: x[1] }));
    return { type: 'bank', icon: '✍️', title, guide, items, bank: shuf(ch.map(x => x[1])), sec };
  }
  const tvBank = g => g <= 2 ? bankStage(TV_CLOZE1, 4, 'Chọn từ điền vào chỗ trống', 'Chạm chỗ trống rồi chạm từ thích hợp bên dưới (có 2 từ thừa).', 120)
    : bankStage(TV_CLOZE2, 5, 'Điền từ hoàn thành thành ngữ, tục ngữ', 'Chạm chỗ trống rồi chạm từ thích hợp bên dưới (có 2 từ thừa).', 150);

  /* ---- dạng kiểu đề Trạng Nguyên Tiếng Việt (kho tự soạn ở js/tntv.js) ---- */
  const TN = window.TNTV || { QUIZ: [], CHOOSE: [], GROUP: [], MATCH: [] };
  const upTo = (L, g) => L.filter(x => x.g <= g);
  function tvChoose(g) {
    const L = upTo(TN.CHOOSE, g), pref = L.filter(x => x.g >= g - 1);
    const items = sample(pref.length >= 4 ? pref : L, 4).map(x => ({ parts: x.s.split(/(\[[^\]]+\])/).filter(Boolean).map(t => t[0] === '[' ? (o => ({ a: o[0], opts: shuf(o) }))(t.slice(1, -1).split('|')) : t) }));
    return { type: 'choose', icon: '🎯', title: 'Chọn đáp án thích hợp điền vào chỗ trống', guide: 'Ở mỗi chỗ trống, chạm vào từ đúng trong ngoặc. Xong hết thì bấm Kiểm tra.', items, sec: 150 };
  }
  function tvGroup(g) {
    const L = upTo(TN.GROUP, g), pref = L.filter(y => y.g >= g - 1), x = pick(pref.length ? pref : L);
    const words = shuf(x.gs.flatMap(([, ws], i) => sample(ws, Math.min(ws.length, x.gs.length > 2 ? 4 : 5)).map(w => ({ w, k: i }))));
    return { type: 'group', icon: '🗂️', title: x.t, guide: 'Chạm một từ rồi chạm vào nhóm đúng của nó. Chạm từ trong nhóm để lấy ra.', groups: x.gs.map(y => y[0]), items: words, sec: 180 };
  }
  function tvMatch2(g) {
    const x = pick(upTo(TN.MATCH, g)), ks = sample(Object.keys(x.m), Math.min(5, Object.keys(x.m).length));
    const two = Object.values(x.m).every(v => v.length === 1);
    return { type: 'match', icon: '🔗', title: x.t, guide: 'Chạm ô bên trái rồi chạm ô đúng bên phải.', items: ks.map(k => two ? [k, x.m[k][0]] : [pick(x.m[k]), k]), sec: 150 };
  }
  const tnQuiz = g => { const L = upTo(TN.QUIZ, g), pref = L.filter(x => x.g >= g - 1); return () => { const x = pick(pref.length && Math.random() < .7 ? pref : L); return Q(x.q, x.c, x.w, x.ex); }; };

  /* ====================== TIẾNG ANH ====================== */
  const EN_SENT_EASY = ['This is my school bag.', 'I like eating apples.', 'My mother is a nurse.', 'He has a big dog.', 'Can you swim?', 'We play football after school.', 'There is a cat under the table.',
    'What colour is your pen?', 'I get up at six o’clock.', 'She is wearing a red dress.', 'They are in the classroom.', 'How old is your brother?', 'I have two pencils.', 'Where is the library?', 'It is sunny today.'];
  const EN_IRR = rows(`go=went|eat=ate|see=saw|buy=bought|take=took|make=made|have=had|come=came|write=wrote|swim=swam|drink=drank|run=ran|sing=sang|give=gave|get=got|find=found|think=thought|teach=taught|
    catch=caught|bring=brought|sleep=slept|leave=left|meet=met|speak=spoke|break=broke|fly=flew|know=knew|grow=grew|begin=began|fall=fell|feel=felt|keep=kept|ride=rode|wear=wore|drive=drove|tell=told`);
  const EN_ANT = rows(`big=small|hot=cold|fast=slow|happy=sad|old=new|clean=dirty|early=late|easy=difficult|cheap=expensive|heavy=light|strong=weak|rich=poor|wet=dry|noisy=quiet|empty=full|thick=thin|
    hard=soft|right=wrong|push=pull|buy=sell|win=lose|remember=forget|before=after|always=never|inside=outside|safe=dangerous|beautiful=ugly|tall=short|open=close`);
  const EN_CLOZE_LOW = [['My father is a ___. (bác sĩ)', 'doctor'], ['I go to school by ___. (xe đạp)', 'bike'], ['It is ___ today. (trời nắng)', 'sunny'], ['I have English on ___. (thứ Hai)', 'Monday'],
    ['She likes ___ very much. (bơi lội)', 'swimming'], ['There is a ___ in my bedroom. (cái giường)', 'bed'], ['Can you ___ the piano? (chơi)', 'play'], ['My favourite food is ___. (thịt gà)', 'chicken'],
    ['The ___ is very big. (con voi)', 'elephant'], ['I ___ my teeth every morning. (đánh)', 'brush'], ['Put on your ___. It is cold. (áo khoác)', 'jacket'], ['My ___ is ten years old. (anh trai)', 'brother'],
    ['Open your ___, please. (sách)', 'book'], ['The cat is ___ the table. (ở dưới)', 'under'], ['I live in a small ___. (ngôi nhà)', 'house'], ['I drink a glass of ___ every day. (sữa)', 'milk']];
  const EN_CLOZE_HIGH = [['She is good ___ maths.', 'at'], ['I am interested ___ history.', 'in'], ['My little brother is afraid ___ dogs.', 'of'], ['Hoi An is famous ___ its old town.', 'for'],
    ['Please turn ___ the lights before you leave.', 'off'], ['We should take care ___ our grandparents.', 'of'], ['I am looking forward ___ seeing you.', 'to'], ['He has lived here ___ 2015.', 'since'],
    ['They have studied English ___ five years.', 'for'], ['The meeting starts ___ 8 a.m.', 'at'], ['My birthday is ___ May.', 'in'], ['We often go swimming ___ Sundays.', 'on'],
    ['This book is different ___ that one.', 'from'], ['Can you look ___ my cat while I am away?', 'after'], ['She is proud ___ her son.', 'of'], ['It depends ___ the weather.', 'on']];
  if (window.KHO) { // kho bổ sung (js/khothem.js)
    const K = KHO, adds = { TV_SYN, TV_ANT, TV_TN, EN_IRR, EN_ANT };
    Object.keys(adds).forEach(k => K.rows[k] && adds[k].push(...rows(K.rows[k])));
    const arrs = { TV_CLOZE2, TV_SENT2, TV_SENT1, EN_SENT_EASY, EN_CLOZE_LOW, EN_CLOZE_HIGH };
    Object.keys(arrs).forEach(k => K.arr[k] && arrs[k].push(...K.arr[k]));
  }
  const enWords = (g, re) => { const seen = new Set(); return wordsForGrade(g).filter(w => re.test(w[0]) && !seen.has(w[0]) && seen.add(w[0])); };
  function enPairs(g) {
    const kind = g <= 2 ? 'pic' : g <= 5 ? pick(['vi', 'vi', 'pic']) : pick(['vi', 'irr', 'ant']);
    const n = g <= 2 ? 6 : 8;
    let it;
    if (kind === 'irr') it = pickDistinct(EN_IRR, n);
    else if (kind === 'ant') it = pickDistinct(EN_ANT, n);
    else it = pickDistinct(enWords(g, /./).map(w => kind === 'pic' ? [w[2], w[0]] : [w[0], w[1]]), n);
    const t = { pic: ['Match the picture', 'Chạm hình rồi chạm từ tiếng Anh đúng.'], vi: ['Match the words', 'Chạm từ tiếng Anh rồi chạm nghĩa tiếng Việt đúng.'], irr: ['Verb – past form', 'Ghép động từ với dạng quá khứ của nó.'], ant: ['Find the opposites', 'Ghép hai từ trái nghĩa.'] }[kind];
    return { type: 'pairs', icon: '🧩', title: t[0], guide: t[1] + ' Sai 3 lần là dừng bài.', items: it.map(x => [x[0], x[1]]), sec: 120, big: kind === 'pic' };
  }
  function enMatch(g) {
    const kind = g <= 3 ? 'pic' : g <= 5 ? 'vi' : pick(['vi', 'irr', 'ant']);
    let it;
    if (kind === 'irr') it = pickDistinct(EN_IRR, 5); else if (kind === 'ant') it = pickDistinct(EN_ANT, 5);
    else it = pickDistinct(enWords(g, /./).map(w => kind === 'pic' ? [w[2], w[0]] : [w[0], w[1]]), 5);
    const t = { pic: ['Match the picture', 'Chạm hình bên trái rồi chạm từ đúng bên phải.'], vi: ['Match the words', 'Nối từ tiếng Anh với nghĩa tiếng Việt.'], irr: ['Verb – past form', 'Nối động từ với dạng quá khứ.'], ant: ['Find the opposites', 'Nối từ với từ trái nghĩa của nó.'] }[kind];
    return { type: 'match', icon: '🔗', title: t[0], guide: t[1], items: it.map(x => [x[0], x[1]]), sec: 100 };
  }
  function maskWord(w, g) {
    const k = Math.min(g <= 2 ? 1 : g <= 5 ? 2 : 3, w.length - 2), idx = new Set(sample(w.split('').map((_, i) => i).filter(i => w[i] !== ' '), k));
    return { mask: w.split('').map((c, i) => idx.has(i) ? '<i class="gap">_</i>' : c === ' ' ? '&nbsp;' : c).join(''), miss: [...idx].sort((a, b) => a - b).map(i => w[i]).join('') };
  }
  function enSpell(g) {
    const ws = sample(enWords(g, g <= 2 ? /^[a-z]{3,6}$/ : /^[a-z]{3,10}$/), 5);
    return { type: 'spell', icon: '🔡', title: 'Fill in the missing letters', guide: 'Gõ các chữ cái còn thiếu (hoặc gõ cả từ) rồi bấm Kiểm tra. Bấm 🔊 để nghe từ.',
      items: ws.map(w => Object.assign({ word: w[0], hint: `${w[2]} ${w[1]}` }, maskWord(w[0], g))), sec: 150 };
  }
  function enLetters(g) {
    const ws = sample(enWords(g, g <= 5 ? /^[a-z]{3,8}$/ : /^[a-z]{4,10}$/), 4);
    return { type: 'order', icon: '🔤', title: 'Put the letters in order', guide: 'Chạm các chữ cái theo thứ tự để được từ đúng.',
      items: ws.map(w => { const L = w[0].split(''); let sh, k = 0; do sh = shuf(L); while (sh.join('') === w[0] && k++ < 20); return { tiles: sh, ans: L, join: '', tail: '', full: w[0], hint: `${w[2]} ${w[1]}` }; }), sec: 150 };
  }
  function enOrder(g) {
    const src = g <= 4 ? EN_SENT_EASY : g <= 6 ? EN_SENT_EASY.concat(EN_REARR.low) : EN_REARR.low.concat(EN_REARR.high);
    return { type: 'order', icon: '🧱', title: 'Make a sentence', guide: 'Chạm các từ theo thứ tự để được câu đúng.', items: sample(src.filter(x => !/ and /.test(x)), g <= 4 ? 3 : 4).map(s => sentTiles(s)), sec: 180 };
  }
  const enBank = g => g <= 5 ? bankStage(EN_CLOZE_LOW, 4, 'Fill in the blanks', 'Chạm chỗ trống rồi chạm từ đúng bên dưới (có 2 từ thừa).', 120)
    : bankStage(EN_CLOZE_HIGH, 5, 'Fill in the blanks', 'Chạm chỗ trống rồi chạm từ đúng bên dưới (có 2 từ thừa).', 150);

  /* ====================== bài "Vượt chướng ngại" và đề thi thử ====================== */
  /** mức khó theo vòng: vòng 1–3 cấp trường, 4–7 cấp huyện, 8–10 cấp tỉnh */
  const lvOf = r => r <= 3 ? 1 : r <= 7 ? 2 : 3;
  /** kho dạng thi (Violympic / Trạng Nguyên / IOE) đến mức lv; mức cao được ưu tiên ở vòng cao */
  function contestGens(s, g, lv) {
    const L = s === 'toan' ? (window.VIO ? VIO.forGrade(g, lv) : []) : s === 'tv' ? (window.THI ? THI.tvFor(g, lv) : []) : (window.THI ? THI.enFor(g, lv) : []);
    return L.flatMap(t => Array(t.lv === lv ? 2 : 1).fill(() => t.gen(g)));
  }
  function quizGen(s, g, r, pAdv, lvX) {
    const tops = topicsOf(g, s), upto = Math.max(1, Math.ceil(tops.length * r / ROUNDS)), lv = lvX || lvOf(r);
    let cur = gensInRange(g, s, 0, upto); if (!cur.length) cur = gensInRange(g, s, 0, tops.length);
    const adv = advTopics(g, s).filter(t => (t.mang !== 'kho' || r >= 6) && t.mang !== 'vio' && t.mang !== 'tn' && !/^ioe_/.test(t.id)).map(t => () => t.gen(g));
    const vio = contestGens(s, g, lv);
    const p = pAdv ?? (.25 + r * .04), pv = s === 'toan' ? .2 + r * .06 : .15 + r * .04;
    const tn = s === 'tv' && g >= 3 && TN.QUIZ.length ? tnQuiz(g) : null;
    return () => {
      const x = Math.random();
      if (vio.length && x < pv) return pick(vio)();
      if (tn && x < pv + .25) return tn();
      return (adv.length && (Math.random() < p || !cur.length) ? pick(adv) : pick(cur))();
    };
  }
  /** bài "Đi tìm kho báu": 10 câu toán có lời kiểu Violympic, chủ yếu điền số */
  const khoBau = (g, r) => { const L = contestGens('toan', g, lvOf(r)); return { type: 'quiz', icon: '💎', title: 'Đi tìm kho báu', guide: 'Giải 10 bài toán kiểu Violympic. Đọc kĩ đề, có thể dùng giấy nháp. Gõ số rồi bấm Trả lời.', qs: buildQs(() => pick(L)(), 10), sec: g <= 2 ? 480 : 420 }; };
  const quizStage = (s, g, r) => {
    const base = { type: 'quiz', icon: '🏁', title: 'Vượt chướng ngại', guide: 'Trả lời nhanh 10 câu. Chọn đáp án hoặc gõ số rồi bấm Trả lời.', qs: buildQs(quizGen(s, g, r), 10), sec: g <= 2 ? 360 : 300 };
    if (r % 3 === 0) return Object.assign(base, { skin: 'leo', icon: '⛰️', title: 'Leo dốc', guide: 'Trả lời đúng để Gấu leo lên cờ trên đỉnh núi. Sai thì Gấu tụt xuống một bậc. 10 câu, nhanh tay nhé!' });
    if (r % 3 === 2) return Object.assign(base, { skin: 'dap', icon: '🔨', title: 'Đập dế', guide: 'Mỗi câu có 4 chú dế mang đáp án. Đập đúng chú dế mang đáp án đúng nhé! (Câu điền số thì gõ số rồi bấm Trả lời.)' });
    return base;
  };

  function stagesFor(s, g, r) {
    const odd = r % 2 === 1, T = window.THI;
    if (s === 'toan') return [odd ? mathPairs(g, r) : mathMatch(g, r), g >= 2 && contestGens('toan', g, lvOf(r)).length >= 6 && (!odd || r >= 7) ? khoBau(g, r) : mathSort(g, r), quizStage(s, g, r)];
    if (s === 'tv' && g >= 3) return [[tvPairs, tvGroup, tvMatch, tvMatch2][(r - 1) % 4](g), [T ? T.trauStage : tvChoose, tvChoose, T ? T.paraStage : tvOrder, tvBank, T ? T.trauStage : tvGroup][(r - 1) % 5](g), quizStage(s, g, r)];
    if (s === 'tv') return [odd ? tvPairs(g) : tvMatch(g), T && r % 3 === 0 ? T.trauStage(g) : ((r - 1) >> 1) % 2 ? tvBank(g) : tvOrder(g), quizStage(s, g, r)];
    const B = [g >= 3 ? enOrder : enLetters, enSpell, enLetters, g >= 3 ? enBank : enSpell][(r - 1) % 4];
    return [odd ? enPairs(g) : enMatch(g), B(g), quizStage(s, g, r)];
  }

  /* ====================== giao diện các dạng bài ====================== */
  const norm = s => String(s).normalize('NFC').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
  const nextBtn = (box, label, fn) => { const nb = box.querySelector('.nav-bottom'); nb.innerHTML = `<button class="btn big" id="ltGo">${label}</button>`; nb.querySelector('#ltGo').onclick = fn; };
  const isEmo = t => /\p{Extended_Pictographic}|\u20e3/u.test(t) && !/\p{L}/u.test(t);
  const COLS = ['#ef5350', '#42a5f5', '#66bb6a', '#ffa726', '#ab47bc', '#26c6da'];

  const RENDER = {
    pairs(box, st, finish) {
      const n = st.items.length, cells = shuf(st.items.flatMap((p, i) => [[p[0], i], [p[1], i]]));
      let sel = -1, found = 0, miss = 0, over = false;
      box.innerHTML = `<div class="lt-stat">Đã tìm <b id="ltF">0</b>/${n} cặp · Sai <b id="ltM">0</b>/3</div>
        <div class="lt-pairs ${st.big ? 'big' : ''} ${n <= 6 ? 'c3' : ''}">${cells.map((c, j) => `<button class="lt-cell ${isEmo(c[0]) ? 'emo' : ''}" data-j="${j}">${c[0]}</button>`).join('')}</div>`;
      const bs = [...box.querySelectorAll('.lt-cell')];
      const end = why => {
        if (over) return; over = true;
        const got = new Set(bs.filter(b => b.classList.contains('gone')).map(b => cells[+b.dataset.j][1]));
        finish(found / n, st.items.filter((_, i) => !got.has(i)).map(p => ({ q: 'Cặp bằng nhau', ans: `${p[0]} ⟷ ${p[1]}` })), why);
      };
      bs.forEach(b => b.onclick = () => {
        if (over || b.classList.contains('gone')) return; const j = +b.dataset.j;
        if (sel < 0) { sel = j; b.classList.add('sel'); SND.tap(); return; }
        if (sel === j) { b.classList.remove('sel'); sel = -1; return; }
        const a = bs[sel]; a.classList.remove('sel');
        if (cells[sel][1] === cells[j][1]) { a.classList.add('gone'); b.classList.add('gone'); found++; SND.ok(); box.querySelector('#ltF').textContent = found; if (found === n) after(() => end(), 500); }
        else { miss++; SND.no(); [a, b].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 500); }); box.querySelector('#ltM').textContent = miss; if (miss >= 3) after(() => end('Sai 3 lần rồi!'), 600); }
        sel = -1;
      });
      return () => end('Hết giờ!');
    },

    match(box, st, finish) {
      const n = st.items.length, perm = shuf(st.items.map((_, i) => i)), link = Array(n).fill(-1);
      let sel = 0, over = false;
      box.innerHTML = `<div class="lt-match"><div class="lt-col">${st.items.map((p, i) => `<button class="lt-m ${isEmo(p[0]) ? 'emo' : ''}" data-l="${i}">${p[0]}</button>`).join('')}</div>
        <div class="lt-col">${perm.map((i, k) => `<button class="lt-m" data-r="${k}">${st.items[i][1]}</button>`).join('')}</div></div>
        <div class="nav-bottom"><button class="btn big" id="ltChk" disabled>Kiểm tra</button></div>`;
      const Ls = [...box.querySelectorAll('[data-l]')], Rs = [...box.querySelectorAll('[data-r]')];
      const paint = () => {
        Ls.forEach((b, i) => { b.classList.toggle('sel', sel === i && !over); b.classList.toggle('on', link[i] >= 0); b.style.setProperty('--lc', link[i] >= 0 ? COLS[i] : ''); b.dataset.n = link[i] >= 0 ? i + 1 : ''; });
        Rs.forEach((b, k) => { const i = link.indexOf(k); b.classList.toggle('on', i >= 0); b.style.setProperty('--lc', i >= 0 ? COLS[i] : ''); b.dataset.n = i >= 0 ? i + 1 : ''; });
        const c = box.querySelector('#ltChk'); if (c) c.disabled = link.includes(-1);
      };
      Ls.forEach((b, i) => b.onclick = () => { if (over) return; SND.tap(); sel = i; paint(); });
      Rs.forEach((b, k) => b.onclick = () => {
        if (over) return; SND.tap(); const o = link.indexOf(k);
        if (sel < 0) { if (o >= 0) { link[o] = -1; sel = o; paint(); } return; }
        if (o >= 0) link[o] = -1; link[sel] = k; sel = link.indexOf(-1); paint();
      });
      const check = why => {
        if (over) return; over = true; let ok = 0; const wr = [];
        Ls.forEach((b, i) => { const good = link[i] >= 0 && perm[link[i]] === i; if (good) ok++; else { wr.push({ q: st.items[i][0], ans: st.items[i][1] }); b.insertAdjacentHTML('beforeend', `<small class="lt-fix">→ ${st.items[i][1]}</small>`); } b.classList.add(good ? 'ok' : 'no'); });
        paint(); ok === n ? SND.ok() : SND.no();
        nextBtn(box, `Đúng ${ok}/${n} · Tiếp tục →`, () => finish(ok / n, wr, why));
      };
      box.querySelector('#ltChk').onclick = () => check();
      paint();
      return () => check('Hết giờ!');
    },

    sort(box, st, finish) {
      const n = st.items.length, pool = shuf(st.items.map((_, i) => i)), row = [];
      const want = st.items.map((_, i) => i).sort((a, b) => st.desc ? st.items[b].v - st.items[a].v : st.items[a].v - st.items[b].v);
      let over = false;
      const draw = () => {
        box.innerHTML = `<div class="lt-row">${row.map((i, k) => `<button class="lt-tile in" data-k="${k}">${st.items[i].t}</button>`).join('') || `<span class="muted">Chạm vào ô ${st.desc ? 'lớn' : 'bé'} nhất trước…</span>`}</div>
          <div class="lt-pool">${pool.map(i => `<button class="lt-tile ${row.includes(i) ? 'used' : ''}" data-i="${i}">${st.items[i].t}</button>`).join('')}</div>
          <div class="nav-bottom"><button class="btn big" id="ltChk" ${row.length === n ? '' : 'disabled'}>Kiểm tra</button></div>`;
        box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (over || row.includes(+b.dataset.i)) return; SND.tap(); row.push(+b.dataset.i); draw(); });
        box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (over) return; row.splice(+b.dataset.k, 1); draw(); });
        box.querySelector('#ltChk').onclick = () => check();
      };
      const check = why => {
        if (over) return; over = true;
        let ok = 0; const tiles = [...box.querySelectorAll('.lt-row .lt-tile')];
        row.forEach((i, k) => { const good = st.items[i].v === st.items[want[k]].v; if (good) ok++; tiles[k]?.classList.add(good ? 'ok' : 'no'); });
        box.querySelector('.lt-pool').innerHTML = `<div class="lt-ans">Thứ tự đúng: ${want.map(i => `<span class="lt-tile mini">${st.items[i].t}</span>`).join(' ')}</div>`;
        ok === n ? SND.ok() : SND.no();
        nextBtn(box, `Đúng ${ok}/${n} vị trí · Tiếp tục →`, () => finish(ok / n, ok === n ? [] : [{ q: st.title, ans: want.map(i => st.items[i].t).join(' ; ') }], why));
      };
      draw();
      return () => check('Hết giờ!');
    },

    order(box, st, finish) {
      const m = st.items.length; let it = 0, ok = 0, over = false; const wr = [];
      const show = () => {
        const x = st.items[it], row = [];
        const draw = () => {
          box.innerHTML = `<div class="lt-stat">Câu ${it + 1}/${m} · Đúng ${ok}</div>${x.hint ? `<div class="lt-hint">${x.hint}</div>` : ''}
            <div class="lt-row ${x.join ? '' : 'word'} ${x.long ? 'para' : ''}">${row.map((j, k) => `<button class="lt-tile in" data-k="${k}">${x.tiles[j]}</button>`).join('') || '<span class="muted">Chạm các ô bên dưới…</span>'}${row.length && x.tail ? `<b class="lt-tail">${x.tail}</b>` : ''}</div>
            <div class="lt-pool ${x.long ? 'para' : ''}">${x.tiles.map((t, j) => `<button class="lt-tile ${row.includes(j) ? 'used' : ''}" data-i="${j}">${t}</button>`).join('')}</div>
            <div class="nav-bottom"><button class="btn ghost" id="ltClr">Xóa hết</button><button class="btn big" id="ltChk" ${row.length === x.tiles.length ? '' : 'disabled'}>Kiểm tra</button></div>`;
          box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (over || row.includes(+b.dataset.i)) return; SND.tap(); row.push(+b.dataset.i); draw(); });
          box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (over) return; row.splice(+b.dataset.k, 1); draw(); });
          box.querySelector('#ltClr').onclick = () => { row.length = 0; draw(); };
          box.querySelector('#ltChk').onclick = () => {
            const good = norm(row.map(j => x.tiles[j]).join(x.join)) === norm(x.ans.join(x.join));
            if (good) { ok++; SND.ok(); } else { SND.no(); wr.push({ q: `${st.title}: ${x.tiles.join(x.join ? ' / ' : ' ')}`, ans: x.full }); }
            box.querySelector('.lt-row').classList.add(good ? 'ok' : 'no');
            box.querySelector('.lt-pool').innerHTML = good ? '<div class="lt-ans good">✅ Chính xác!</div>' : `<div class="lt-ans">Đáp án: <b>${x.full}</b></div>`;
            nextBtn(box, it < m - 1 ? 'Câu tiếp →' : 'Xong bài →', () => { if (over) return; it++; if (it < m) show(); else { over = true; finish(ok / m, wr); } });
          };
        };
        draw();
      };
      show();
      return () => { if (over) return; over = true; finish(ok / m, wr, 'Hết giờ!'); };
    },

    bank(box, st, finish) {
      const n = st.items.length, fill = Array(n).fill(-1); let cur = 0, over = false;
      const draw = () => {
        box.innerHTML = `<ol class="lt-cloze">${st.items.map((x, i) => { const [a, b] = x.s.split('___'); return `<li>${a}<button class="lt-blank ${cur === i ? 'sel' : ''} ${fill[i] >= 0 ? 'on' : ''}" data-b="${i}">${fill[i] >= 0 ? st.bank[fill[i]] : '……'}</button>${b}</li>`; }).join('')}</ol>
          <div class="lt-pool">${st.bank.map((w, j) => `<button class="lt-tile ${fill.includes(j) ? 'used' : ''}" data-i="${j}">${w}</button>`).join('')}</div>
          <div class="nav-bottom"><button class="btn big" id="ltChk" ${fill.includes(-1) ? 'disabled' : ''}>Kiểm tra</button></div>`;
        box.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { if (over) return; const i = +b.dataset.b; fill[i] = -1; cur = i; draw(); });
        box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
          const j = +b.dataset.i; if (over || fill.includes(j)) return; SND.tap();
          const t = cur >= 0 && fill[cur] < 0 ? cur : fill.indexOf(-1); if (t < 0) return;
          fill[t] = j; cur = fill.indexOf(-1); draw();
        });
        box.querySelector('#ltChk').onclick = () => check();
      };
      const check = why => {
        if (over) return; over = true; let ok = 0; const wr = [];
        box.querySelectorAll('.lt-blank').forEach((b, i) => { const good = fill[i] >= 0 && st.bank[fill[i]] === st.items[i].a; if (good) ok++; else { wr.push({ q: st.items[i].s, ans: st.items[i].a }); b.insertAdjacentHTML('afterend', `<small class="lt-fix">→ ${st.items[i].a}</small>`); } b.classList.add(good ? 'ok' : 'no'); });
        box.querySelector('.lt-pool').innerHTML = '';
        ok === n ? SND.ok() : SND.no();
        nextBtn(box, `Đúng ${ok}/${n} · Tiếp tục →`, () => finish(ok / n, wr, why));
      };
      draw();
      return () => check('Hết giờ!');
    },

    choose(box, st, finish) {
      const blanks = st.items.flatMap(x => x.parts.filter(t => typeof t !== 'string')), pickd = Array(blanks.length).fill(-1); let over = false;
      let bi = 0;
      box.innerHTML = `<ol class="lt-cloze lt-choose">${st.items.map(x => `<li>${x.parts.map(t => typeof t === 'string' ? t : (j => `<span class="lt-opts" data-b="${j}">(${t.opts.map((o, k) => `<button class="lt-opt" data-k="${k}">${o}</button>`).join('<i>/</i>')})</span>`)(bi++)).join('')}</li>`).join('')}</ol>
        <div class="nav-bottom"><button class="btn big" id="ltChk" disabled>Kiểm tra</button></div>`;
      const spans = [...box.querySelectorAll('.lt-opts')];
      spans.forEach((sp, j) => sp.querySelectorAll('.lt-opt').forEach(b => b.onclick = () => {
        if (over) return; SND.tap(); pickd[j] = +b.dataset.k;
        sp.querySelectorAll('.lt-opt').forEach(x => x.classList.toggle('on', x === b));
        box.querySelector('#ltChk').disabled = pickd.includes(-1);
      }));
      const check = why => {
        if (over) return; over = true; let ok = 0; const wr = [];
        spans.forEach((sp, j) => {
          const B = blanks[j], good = pickd[j] >= 0 && B.opts[pickd[j]] === B.a; if (good) ok++;
          sp.querySelectorAll('.lt-opt').forEach((x, k) => { if (B.opts[k] === B.a) x.classList.add('ok'); else if (k === pickd[j]) x.classList.add('no'); else x.classList.add('dim'); });
          if (!good) { const li = sp.closest('li'); wr.push({ q: li.textContent.replace(/\s+/g, ' '), ans: B.a }); }
        });
        ok === blanks.length ? SND.ok() : SND.no();
        nextBtn(box, `Đúng ${ok}/${blanks.length} · Tiếp tục →`, () => finish(ok / blanks.length, wr, why));
      };
      box.querySelector('#ltChk').onclick = () => check();
      return () => check('Hết giờ!');
    },

    group(box, st, finish) {
      const n = st.items.length, at = Array(n).fill(-1); let sel = -1, over = false;
      const draw = () => {
        box.innerHTML = `<div class="lt-pool">${st.items.map((x, i) => at[i] < 0 ? `<button class="lt-tile ${sel === i ? 'sel' : ''}" data-i="${i}">${x.w}</button>` : '').join('') || '<span class="muted">Đã xếp hết, bấm Kiểm tra nhé!</span>'}</div>
          <div class="lt-groups">${st.groups.map((gname, k) => `<div class="lt-grp" data-g="${k}"><b>${gname}</b><div>${st.items.map((x, i) => at[i] === k ? `<button class="lt-tile in" data-o="${i}">${x.w}</button>` : '').join('')}</div></div>`).join('')}</div>
          <div class="nav-bottom"><button class="btn big" id="ltChk" ${at.includes(-1) ? 'disabled' : ''}>Kiểm tra</button></div>`;
        box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (over) return; SND.tap(); sel = sel === +b.dataset.i ? -1 : +b.dataset.i; draw(); });
        box.querySelectorAll('[data-o]').forEach(b => b.onclick = e => { e.stopPropagation(); if (over) return; at[+b.dataset.o] = -1; draw(); });
        box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { if (over || sel < 0) return; SND.tap(); at[sel] = +b.dataset.g; sel = -1; draw(); });
        box.querySelector('#ltChk').onclick = () => check();
      };
      const check = why => {
        if (over) return; over = true; let ok = 0; const wr = [];
        st.items.forEach((x, i) => { if (at[i] === x.k) ok++; else wr.push({ q: `Xếp “${x.w}” vào nhóm nào?`, ans: st.groups[x.k] }); });
        box.querySelectorAll('[data-o]').forEach(b => { const i = +b.dataset.o; b.classList.add(at[i] === st.items[i].k ? 'ok' : 'no'); if (at[i] !== st.items[i].k) b.insertAdjacentHTML('beforeend', `<small class="lt-fix"> → ${st.groups[st.items[i].k]}</small>`); });
        box.querySelector('.lt-pool').innerHTML = '';
        ok === n ? SND.ok() : SND.no();
        nextBtn(box, `Đúng ${ok}/${n} từ · Tiếp tục →`, () => finish(ok / n, wr, why));
      };
      draw();
      return () => check('Hết giờ!');
    },

    spell(box, st, finish) {
      const m = st.items.length; let it = 0, ok = 0, over = false; const wr = [];
      const show = () => {
        const x = st.items[it];
        box.innerHTML = `<div class="lt-stat">Từ ${it + 1}/${m} · Đúng ${ok}</div><div class="card lt-spell"><div class="lt-hint">${x.hint}</div><div class="lt-mask">${x.mask}</div>
          <button class="say" data-say="${esc(x.word)}">🔊 Nghe</button></div>
          <input class="lt-input" id="ltIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ chữ còn thiếu…">
          <div class="nav-bottom"><button class="btn big" id="ltChk">Kiểm tra</button></div>`;
        const inp = box.querySelector('#ltIn'); setTimeout(() => inp.focus(), 50);
        const go2 = () => {
          const u = norm(inp.value).replace(/[\s_]/g, ''); if (!u) return;
          const good = u === x.word.replace(/\s/g, '') || u === x.miss;
          if (good) { ok++; SND.ok(); } else { SND.no(); wr.push({ q: `Điền chữ còn thiếu: ${x.mask} (${x.hint})`, ans: x.word }); }
          inp.disabled = true; inp.classList.add(good ? 'ok' : 'no');
          box.querySelector('.lt-mask').innerHTML = `<b class="${good ? 'okc' : 'noc'}">${x.word}</b>`;
          nextBtn(box, it < m - 1 ? 'Từ tiếp →' : 'Xong bài →', () => { if (over) return; it++; if (it < m) show(); else { over = true; finish(ok / m, wr); } });
        };
        box.querySelector('#ltChk').onclick = go2;
        inp.onkeydown = e => { if (e.key === 'Enter' && !inp.disabled) go2(); };
      };
      show();
      return () => { if (over) return; over = true; finish(ok / m, wr, 'Hết giờ!'); };
    },

    typein(box, st, finish) {
      const m = st.items.length; let it = 0, ok = 0, over = false; const wr = [], strip = (window.THI || {}).strip || norm;
      const show = () => {
        const x = st.items[it];
        box.innerHTML = `<div class="lt-stat">Câu ${it + 1}/${m} · Đúng ${ok}</div><div class="card lt-spell"><div class="lt-mask lt-trau">${x.s.replace('…', '<i class="gap">…</i>')}</div><small class="muted">${x.kind === 'c' ? 'Điền chữ cái (âm đầu) còn thiếu' : 'Điền tiếng còn thiếu'}</small></div>
          <input class="lt-input" id="ltIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${x.kind === 'c' ? 'Gõ chữ cái…' : 'Gõ tiếng…'}">
          <div class="nav-bottom"><button class="btn big" id="ltChk">Kiểm tra</button></div>`;
        const inp = box.querySelector('#ltIn'); setTimeout(() => inp.focus(), 50);
        const go2 = () => {
          const u = norm(inp.value).replace(/[.…]/g, '').trim(); if (!u) return;
          const good = u === norm(x.a) || strip(u) === strip(x.a);
          if (good) { ok++; SND.ok(); } else { SND.no(); wr.push({ q: `Trâu vàng: ${x.s}`, ans: x.a }); }
          inp.disabled = true; inp.classList.add(good ? 'ok' : 'no');
          box.querySelector('.lt-mask').innerHTML = `<b class="${good ? 'okc' : 'noc'}">${x.s.replace('…', `<u>${x.a}</u>`)}</b>`;
          nextBtn(box, it < m - 1 ? 'Câu tiếp →' : 'Xong bài →', () => { if (over) return; it++; if (it < m) show(); else { over = true; finish(ok / m, wr); } });
        };
        box.querySelector('#ltChk').onclick = go2;
        inp.onkeydown = e => { if (e.key === 'Enter' && !inp.disabled) go2(); };
      };
      show();
      return () => { if (over) return; over = true; finish(ok / m, wr, 'Hết giờ!'); };
    },
    quiz(box, st, finish) {
      const m = st.qs.length; let it = 0, ok = 0, over = false, pos = 0; const wr = [], sk = st.skin;
      const hill = () => `<div class="lt-hill"><span class="lt-hp" style="left:${Math.min(100, pos / m * 100)}%">🐼</span><span class="lt-flag">🚩</span></div>`;
      const show = () => {
        const q = st.qs[it]; let input = '', done = false;
        box.innerHTML = `<div class="lt-stat">Câu ${it + 1}/${m} · Đúng ${ok}${sk === 'leo' ? ` · Độ cao ${pos}/${m}` : ''}</div>${sk === 'leo' ? hill() : ''}<div class="card">${qBody(q)}</div>${answerView(q)}
          ${q.type === 'input' ? '<div class="nav-bottom"><button class="btn big" id="ltOk" disabled>Trả lời</button></div>' : ''}<div id="ltRes"></div>`;
        const ans = q.type === 'input' ? fmt(+q.ans) + (q.unit ? ' ' + q.unit : '') : q.ch[q.a];
        const judge = good => {
          if (done || over) return; done = true;
          if (good) { ok++; pos++; SND.ok(); } else { pos = Math.max(0, pos - 1); SND.no(); wr.push({ q: q.q, ans, ex: q.ex, ch: q.ch, art: q.art, pass: q.pass, raw: q }); }
          if (sk === 'leo') { const h = box.querySelector('.lt-hp'); if (h) { h.style.left = Math.min(100, pos / m * 100) + '%'; h.classList.add(good ? 'up' : 'down'); } }
          box.querySelector('#ltRes').innerHTML = `<div class="lt-ans ${good ? 'good' : ''}">${good ? '✅ Đúng rồi!' : `Đáp án đúng: <b>${ans}</b>`}</div>`;
          after(() => { if (over) return; it++; if (it < m) show(); else { over = true; finish(ok / m, wr); } }, good ? 800 : 2000);
        };
        if (sk === 'dap') box.querySelectorAll('.ch').forEach(b => b.classList.add('dap'));
        box.querySelectorAll('.ch').forEach(b => b.onclick = () => {
          if (done) return; const k = +b.dataset.i;
          box.querySelectorAll('.ch').forEach((x, j) => { x.disabled = true; x.classList.add(j === q.a ? 'ok' : j === k ? 'no' : 'dim'); if (sk === 'dap' && j === k) x.classList.add(k === q.a ? 'hit' : 'miss'); });
          judge(k === q.a);
        });
        box.querySelectorAll('.key').forEach(b => b.onclick = () => {
          if (done) return; SND.tap(); const k = b.dataset.k;
          if (k === '⌫') input = input.slice(0, -1); else if (k === '−') input = input.startsWith('−') ? input.slice(1) : '−' + input; else if (input.length < 12) input += k;
          box.querySelector('#inpVal').textContent = input; box.querySelector('#ltOk').disabled = !input;
        });
        const okb = box.querySelector('#ltOk');
        if (okb) okb.onclick = () => { const good = sameAnswer(input, q.ans); box.querySelector('#inpBox').classList.add(good ? 'ok' : 'no'); okb.disabled = true; judge(good); };
      };
      show();
      return () => { if (over) return; over = true; finish(ok / m, wr, 'Hết giờ!'); };
    },
  };

  /* ====================== lưu kết quả ====================== */
  const ltRec = (p, s, g) => { p.lt = p.lt || {}; return p.lt[s + '|' + g] || (p.lt[s + '|' + g] = { open: 1, best: {} }); };
  const roundStars = sc => sc >= 270 ? 3 : sc >= 210 ? 2 : sc >= 150 ? 1 : 0;
  const clampG = (s, g) => Math.min(ARENA[s].g2, Math.max(ARENA[s].g1, g));

  function startRound(s, g, r) {
    let st; try { st = stagesFor(s, g, r); } catch (e) { console.warn(e); }
    if (!st || st.some(x => !(x.items || x.qs || []).length)) { toast('🐼 Vòng này Gấu đang soạn, thử vòng khác nhé!'); return; }
    go('ltround', { mode: 'lesson', s, g, r, stages: st });
  }
  function startLtExam(s, g, lv) {
    const L = LEVELS.find(x => x[0] === lv), k = LEVELS.indexOf(L) + 1, qs = buildQs(quizGen(s, g, [4, 7, 10][k - 1], L[4], k), L[2]);
    if (!qs.length) { toast('🐼 Chưa tạo được đề, thử lại nhé!'); return; }
    go('quiz', { mode: 'exam', g, s, title: `${ARENA[s].short} · Thi thử ${L[1].toLowerCase()} · Lớp ${g}`, qs, minutes: L[3], key: `lt|${g}|${s}|${lv}`, backTo: ['luyenthi', { s, g }], again: () => startLtExam(s, g, lv) });
  }

  /* ====================== màn hình chọn vòng ====================== */
  /* bảng thi đua giữa các bé trong nhà (theo môn): tổng điểm các vòng, số vòng đã vượt */
  function race(s, me0) {
    if (DB.profiles.length < 2) return '';
    const medal = ['🥇', '🥈', '🥉'];
    const rows = DB.profiles.map(x => {
      let pts = 0, rounds = 0;
      Object.entries(x.lt || {}).forEach(([k, r]) => { if (k.split('|')[0] === s) { Object.values(r.best || {}).forEach(b => { pts += b; rounds++; }); } });
      return { x, pts, rounds };
    }).sort((a, b) => b.pts - a.pts);
    return `<div class="card"><h3>🏆 Thi đua nhà mình · ${ARENA[s].name}</h3><div class="rank-tbl">${rows.map((r, i) => `<div class="rk ${r.x.id === me0.id ? 'me' : ''}"><span class="rk-n">${medal[i] || i + 1}</span><div class="rk-who"><b>${esc(r.x.name)}</b><small>Lớp ${r.x.grade}</small></div><div class="rk-st"><span>🎯 <b>${fmt(r.pts)}</b> điểm</span><span>🏁 <b>${r.rounds}</b> vòng đã thi</span></div></div>`).join('')}</div></div>`;
  }
  SCREENS.luyenthi = (v, A) => {
    const p = me(), s = ARENA[A.s] ? A.s : 'toan', g = clampG(s, A.g || p.grade), Ar = ARENA[s], rec = ltRec(p, s, g);
    const open = DB.freePlay ? ROUNDS : rec.open;
    const total = Object.values(rec.best).reduce((a, b) => a + b, 0);
    v.innerHTML = `${topbar('🏅 Luyện thi')}
      <div class="seg lt-seg">${Object.entries(ARENA).map(([k, x]) => `<button class="${k === s ? 'on' : ''}" data-s="${k}">${x.icon} ${x.name}</button>`).join('')}</div>
      <div class="grade-row">${Array.from({ length: Ar.g2 - Ar.g1 + 1 }, (_, i) => Ar.g1 + i).map(x => `<button class="gchip ${x === g ? 'on' : ''}" data-g="${x}">Lớp ${x}</button>`).join('')}</div>
      <p class="muted">${Ar.desc} Mỗi vòng có 3 bài, tối đa 300 điểm. Đạt từ 150 điểm là mở vòng tiếp theo.</p>
      <div class="lt-sum"><span>${Ar.icon} <b>${Ar.name} · Lớp ${g}</b></span><span>Đã mở ${open}/${ROUNDS} vòng · Tổng điểm ${fmt(total)}</span></div>
      <div class="lt-rounds">${Array.from({ length: ROUNDS }, (_, i) => i + 1).map(r => {
        const b = rec.best[r], lock = r > open;
        return `<button class="lt-round ${lock ? 'lock' : ''} ${b != null ? 'done' : ''}" data-r="${r}" ${lock ? 'aria-disabled="true"' : ''}><small>Vòng</small><b>${r}</b>${lock ? '<span>🔒</span>' : b != null ? `${starsHTML(roundStars(b))}<span>${b} điểm</span>` : '<span>Chưa thi</span>'}</button>`;
      }).join('')}</div>
      <h3 class="adv-mang">📝 Thi thử</h3>
      ${LEVELS.map(([k, name, n, mins, , ic]) => { const r = p.lessons[`lt|${g}|${s}|${k}`]; return `<button class="adv-exam lt-ex" data-ex="${k}"><span>${ic}</span><b>Đề thi thử ${name.toLowerCase()} · ${Ar.short} lớp ${g}</b><small>${n} câu · ${mins} phút${r ? ` · điểm cao nhất ${fmt(Math.round(r.pct * 100) / 10)}/10` : ''}</small></button>`; }).join('')}
      ${race(s, p)}
      <p class="muted lt-note">Câu hỏi do PandaSchool tự soạn theo dạng bài của các kì thi, không phải đề thi chính thức.</p>`;
    v.querySelectorAll('.lt-seg button').forEach(b => b.onclick = () => go('luyenthi', { s: b.dataset.s, g }));
    v.querySelectorAll('.gchip').forEach(b => b.onclick = () => go('luyenthi', { s, g: +b.dataset.g }));
    v.querySelectorAll('.lt-round').forEach(b => b.onclick = () => { const r = +b.dataset.r; if (r > open) return toast(`🔒 Đạt từ 150 điểm ở vòng ${r - 1} để mở vòng ${r} nhé!`); startRound(s, g, r); });
    v.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => startLtExam(s, g, b.dataset.ex));
  };

  /* ====================== màn hình thi một vòng ====================== */
  SCREENS.ltround = (v, A) => {
    const n = A.stages.length, Z = { k: 0, scores: [], wrong: [], tid: null, fin: false, log: [], t0: Date.now() };
    const Ar = ARENA[A.s];
    const quit = () => { if (confirm('Thoát vòng thi này? Kết quả sẽ không được lưu.')) go('luyenthi', { s: A.s, g: A.g }); };
    function timer(sec, onEnd) {
      const end = Date.now() + sec * 1000;
      const tick = () => { const t = Math.max(0, end - Date.now()), el = $('#timer'); if (el) { el.textContent = `⏱ ${String(Math.floor(t / 60000)).padStart(2, '0')}:${String(Math.floor(t / 1000) % 60).padStart(2, '0')}`; el.classList.toggle('low', t < 15000); } if (t <= 0) { clearInterval(Z.tid); onEnd(); } };
      Z.tid = every(tick, 500); tick();
    }
    function runStage() {
      const st = A.stages[Z.k]; Z.fin = false;
      v.innerHTML = `<div class="qtop"><button class="round" id="ltQuit" aria-label="Thoát">✕</button><div class="pbar"><i style="width:${Z.k / n * 100}%"></i></div><div class="cnt">Bài ${Z.k + 1}/${n}</div><div id="timer" class="timer"></div></div>
        <div class="lt-head"><span class="lt-ic">${st.icon}</span><div><small>${Ar.icon} ${Ar.short} · Lớp ${A.g} · Vòng ${A.r}</small><b>${st.title}</b><span>${st.guide}</span></div>${window.BAOLOI && st.type !== 'quiz' ? BAOLOI.btn({ ...st, stage: 1, q: st.title + ' – ' + st.guide }) : ''}</div><div id="ltBox"></div>`;
      $('#ltQuit').onclick = quit;
      const end = RENDER[st.type]($('#ltBox'), st, (pct, wr, note) => {
        if (Z.fin) return; Z.fin = true; clearInterval(Z.tid);
        Z.scores.push(Math.round(pct * 100)); Z.wrong.push(...wr); Z.log.push({ st, pct: pct * 100, wrong: wr }); between(note);
      });
      timer(st.sec, end);
    }
    function between(note) {
      const sc = Z.scores[Z.k], last = Z.k === n - 1;
      if (sc >= 80) SND.win();
      v.innerHTML = `<div class="result lt-between">${panda(100, sc >= 50 ? 'hop' : 'shake')}<h2>${note ? note + ' ' : ''}Bài ${Z.k + 1}: ${sc} điểm</h2>
        <div class="lt-sc">${A.stages.map((st, i) => `<span class="${i === Z.k ? 'cur' : ''}">${st.icon} Bài ${i + 1}<b>${Z.scores[i] ?? '…'}</b></span>`).join('')}</div>
        <button class="btn big" id="ltNext">${last ? 'Xem kết quả 🏁' : 'Bài tiếp theo →'}</button></div>`;
      $('#ltNext').onclick = () => { if (last) result(); else { Z.k++; runStage(); } };
    }
    function result() {
      const p = me(), tot = Z.scores.reduce((a, b) => a + b, 0), pct = tot / (n * 100), st = roundStars(tot * 3 / n);
      const rec = ltRec(p, A.s, A.g), prev = rec.best[A.r];
      rec.best[A.r] = Math.max(prev || 0, tot);
      let opened = false; if (pct >= .5 && rec.open <= A.r && A.r < ROUNDS) { rec.open = A.r + 1; opened = true; }
      if (window.TK) TK.logRound(p, A, Z.log, (Date.now() - Z.t0) / 1000);
      if (window.NK) { const c = Z.log.map(({ st: s2, pct: x }) => { const m = (s2.items || s2.qs || []).length || 10; return [Math.round(x / 100 * m), m]; }); NK.add(p, { s: A.s, g: A.g, n: `${Ar.name} · Vòng ${A.r}`, k: 'de', r: c.reduce((a, x) => a + x[0], 0), m: c.reduce((a, x) => a + x[1], 0), d: Math.round(pct * 100) / 10, sec: Math.min((Date.now() - Z.t0) / 1000, 5400) }, Z.wrong); }
      const kept = window.ONSAI ? ONSAI.take(p, A, Z.wrong.filter(w => w.raw).map(w => ({ q: w.raw, ok: false }))) : 0;
      const rw = giveRewards(p, Math.round(pct * 10), 10, 'lesson'); save(); if (kept) rw.push(`🔁 ${kept} câu sai sẽ quay lại để ôn từ ngày mai`);
      if (st >= 2) { confetti(); SND.win(); }
      v.innerHTML = `<div class="result">${panda(130, st ? 'hop' : 'shake')}
        <h2>${st === 3 ? 'Xuất sắc!' : st === 2 ? 'Giỏi lắm!' : st === 1 ? 'Qua vòng rồi!' : 'Chưa qua vòng, thử lại nhé!'}</h2>
        <div class="score10">${tot}<small>/${n * 100} điểm</small></div><div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < st ? 'on' : ''}">★</i>`).join('')}</div>
        <div class="lt-sc">${A.stages.map((s2, i) => `<span>${s2.icon} ${s2.title}<b>${Z.scores[i]}</b></span>`).join('')}</div>
        <div class="score">${Ar.name} · Lớp ${A.g} · Vòng ${A.r}${prev != null && tot > prev ? ' · 🎉 Kỉ lục mới!' : ''}</div>
        ${opened ? `<div class="lt-open">🔓 Mở khóa <b>Vòng ${A.r + 1}</b>!</div>` : pct < .5 ? '<div class="lt-open no">Cần từ 150 điểm để mở vòng tiếp theo.</div>' : ''}
        <div class="rewards">${rw.map(r => `<span class="rw">${r}</span>`).join('')}</div>
        <div class="actions"><button class="btn" id="again">🔁 Thi lại vòng này</button>${opened || (A.r < ROUNDS && rec.open > A.r) ? `<button class="btn" id="nextR">▶ Vòng ${A.r + 1}</button>` : ''}<button class="btn ghost" id="back">🏅 Về Luyện thi</button></div>
        ${Z.wrong.length ? `<div class="review"><h3>📌 Xem lại câu sai</h3><ol>${Z.wrong.slice(0, 20).map(w => `<li><div>${w.q}</div><div class="right">Đáp án: <b>${w.ans}</b></div>${w.ex ? `<div class="ex">${w.ex}</div>` : ''}${window.BAOLOI ? BAOLOI.btn(w) : ''}</li>`).join('')}</ol></div>` : ''}</div>`;
      $('#again').onclick = () => startRound(A.s, A.g, A.r);
      const nr = $('#nextR'); if (nr) nr.onclick = () => startRound(A.s, A.g, A.r + 1);
      $('#back').onclick = () => go('luyenthi', { s: A.s, g: A.g });
    }
    runStage();
  };

  /* ====================== lối vào ở làng ====================== */
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const ex = v.querySelector('.village [data-go="exams"]');
    ex?.insertAdjacentHTML('afterend', `<button class="house" style="--c:#ff7043" data-go="luyenthi"><span class="roof"></span><span class="ic">🏅</span><b>Luyện thi</b><small>Violympic · Trạng Nguyên · IOE</small></button>`);
  };

  window.LT_DEBUG = { stagesFor, quizGen, ROUNDS, ARENA, LEVELS, startLtExam };
})();

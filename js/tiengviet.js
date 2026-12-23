/* PandaSchool – Tiếng Việt theo tuần (lớp 2–5, bộ Kết nối tri thức).
   Câu hỏi và các đoạn đọc hiểu do PandaSchool tự viết; mỗi bài lấy dạng câu theo
   tuần học: luyện từ và câu, chính tả, đọc hiểu theo chủ điểm. Thứ tự dạng theo tuần là xếp gần đúng. */
'use strict';
(() => {
  const mc = (q, c, w, ex = '', pass = '') => { const o = Q(q, c, w, ex); if (pass) o.pass = pass; return o; };

  /* ================= CHÍNH TẢ ================= */
  const HOI = 'ảẳẩẻểỉỏổởủửỷ', NGA = 'ãẵẫẽễĩõỗỡũữỹ', PLAIN = 'aăâeêioôơuưy';
  const flipTone = s => { for (const ch of s) { let i = HOI.indexOf(ch); if (i >= 0) return s.replace(ch, NGA[i]); i = NGA.indexOf(ch); if (i >= 0) return s.replace(ch, HOI[i]); } return null; };
  const hasHN = s => [...s].some(c => HOI.includes(c) || NGA.includes(c));
  const stripHN = s => [...s].map(c => { let i = HOI.indexOf(c); if (i < 0) i = NGA.indexOf(c); return i >= 0 ? PLAIN[i] : c; }).join('');
  const isV = c => !!c && 'aeiouy'.includes(c.normalize('NFD')[0]);
  const initOf = (s, pair) => {
    if (pair === 'sx') return /^[sx]/.test(s) ? [s[0], s.slice(1)] : null;
    if (pair === 'chtr') return /^(ch|tr)/.test(s) ? [s.slice(0, 2), s.slice(2)] : null;
    if (pair === 'ln') return /^l/.test(s) || (/^n/.test(s) && !/^n[gh]/.test(s)) ? [s[0], s.slice(1)] : null;
    if (pair === 'ck') return /^k(?!h)/.test(s) || /^c(?!h)/.test(s) ? [s[0], s.slice(1)] : null;
    if (pair === 'gh') return /^gh/.test(s) ? ['gh', s.slice(2)] : /^g(?![i])/.test(s) ? ['g', s.slice(1)] : null;
    if (pair === 'ngh') return /^ngh/.test(s) ? ['ngh', s.slice(3)] : /^ng/.test(s) ? ['ng', s.slice(2)] : null;
    if (pair === 'rdgi') { if (/^gi/.test(s)) return isV(s[2]) ? ['gi', s.slice(2)] : null; return /^[rd]/.test(s) ? [s[0], s.slice(1)] : null; }
    return null;
  };
  const ALT = { sx: { s: ['x'], x: ['s'] }, chtr: { ch: ['tr'], tr: ['ch'] }, ln: { l: ['n'], n: ['l'] }, rdgi: { r: ['d', 'gi'], d: ['r', 'gi'], gi: ['r', 'd'] }, ck: { c: ['k'], k: ['c'] }, gh: { g: ['gh'], gh: ['g'] }, ngh: { ng: ['ngh'], ngh: ['ng'] } };
  const joinI = (ini, rest) => ini === 'gi' && rest.normalize('NFD')[0] === 'i' ? 'g' + rest : ini + rest;
  function misspell(word, pair) {
    const sy = word.split(' '), out = new Set();
    if (pair === 'hoinga') {
      sy.forEach((s, i) => { const f = flipTone(s); if (f) { const c = [...sy]; c[i] = f; out.add(c.join(' ')); } });
      out.add(sy.map(s => flipTone(s) || s).join(' '));
    } else {
      sy.forEach((s, i) => { const p = initOf(s, pair); if (!p) return; ALT[pair][p[0]].forEach(a => { const c = [...sy]; c[i] = joinI(a, p[1]); out.add(c.join(' ')); }); });
      out.add(sy.map(s => { const p = initOf(s, pair); return p ? joinI(ALT[pair][p[0]][0], p[1]) : s; }).join(' '));
    }
    out.delete(word); return [...out];
  }
  const CT = {
    sx: { opts: ['s', 'x'], note: 'Đọc to và nhớ nghĩa của từ để phân biệt s / x.', words: ['sáng sớm', 'xinh xắn', 'sạch sẽ', 'xôn xao', 'sung sướng', 'xào xạc', 'sột soạt', 'xa xôi', 'sân trường', 'xe đạp', 'sắp xếp', 'xuất sắc', 'sôi nổi', 'sương sớm', 'xanh biếc', 'sản xuất', 'san sát', 'xót xa', 'sâu sắc', 'xấu xí', 'sợi chỉ', 'xây nhà', 'cây xoan', 'ngôi sao', 'sáng tạo', 'xưa kia', 'xinh tươi', 'sáo trúc', 'xâu kim', 'song song'] },
    chtr: { opts: ['ch', 'tr'], note: 'Nhớ cách viết từng từ: ch / tr đọc gần giống nhau.', words: ['chăm chỉ', 'trong trẻo', 'che chở', 'trò chuyện', 'chân thành', 'trung thực', 'chênh vênh', 'tròn trịa', 'trắng tinh', 'chong chóng', 'chói chang', 'trang trí', 'chơi đùa', 'trẻ em', 'con trâu', 'cây tre', 'chú chim', 'trống trường', 'chiếc thuyền', 'trầm trồ', 'chật chội', 'tranh vẽ', 'buổi trưa', 'trái cây', 'chăn trâu', 'trải nghiệm', 'chiến sĩ', 'truyện tranh'] },
    ln: { opts: ['l', 'n'], note: 'Đặt lưỡi đúng chỗ khi đọc: l (lưỡi cong lên), n (âm mũi).', words: ['lo lắng', 'náo nức', 'lung linh', 'lấp lánh', 'nết na', 'nồng nàn', 'lững lờ', 'non nớt', 'lóng lánh', 'nắng nóng', 'long lanh', 'nao núng', 'lặng lẽ', 'nõn nà', 'lúa non', 'nước lũ', 'làng quê', 'nón lá', 'lên nương', 'lanh lợi', 'no nê', 'lời nói', 'nụ cười', 'lá non', 'năm học'] },
    rdgi: { opts: ['r', 'd', 'gi'], note: 'r / d / gi đọc gần giống nhau, cần nhớ mặt chữ và nghĩa của từ.', words: ['rì rào', 'dịu dàng', 'gia đình', 'rung rinh', 'róc rách', 'dồn dập', 'giản dị', 'rực rỡ', 'dạy dỗ', 'giữ gìn', 'reo hò', 'dẻo dai', 'gió thổi', 'ríu rít', 'dòng sông', 'giọt mưa', 'rộn ràng', 'dũng cảm', 'giúp đỡ', 'rừng cây', 'dỗ dành', 'giặt giũ', 'rạng rỡ', 'giao thông', 'diễn văn', 'giải thưởng', 'rau cải'] },
    ck: { opts: ['c', 'k'], note: 'k đứng trước e, ê, i; c đứng trước các chữ còn lại.', words: ['con cá', 'cái kéo', 'kể chuyện', 'cái cân', 'quả cam', 'kính mắt', 'cặp sách', 'con kiến', 'cổng làng', 'kẹo ngọt', 'con công', 'cái kệ', 'kì nghỉ', 'cây cau', 'con cua', 'thước kẻ'] },
    gh: { opts: ['g', 'gh'], note: 'gh đứng trước e, ê, i; g đứng trước các chữ còn lại.', words: ['bàn ghế', 'ghi nhớ', 'gà gáy', 'gọn gàng', 'ghé thăm', 'gấu bông', 'con ghẹ', 'gõ cửa', 'ghép hình', 'gặp gỡ', 'ghim giấy', 'gốc cây', 'ghế đá', 'nhà ga'] },
    ngh: { opts: ['ng', 'ngh'], note: 'ngh đứng trước e, ê, i; ng đứng trước các chữ còn lại.', words: ['nghỉ hè', 'ngôi nhà', 'nghe giảng', 'ngọn núi', 'suy nghĩ', 'ngả nghiêng', 'con nghé', 'ngủ ngon', 'củ nghệ', 'bắp ngô', 'nghề nghiệp', 'con ngựa', 'ngộ nghĩnh', 'ngân nga'] },
    hoinga: { note: 'Mẹo với từ láy: tiếng có dấu hỏi thường đi với tiếng không dấu hoặc dấu sắc (lủng lẳng); dấu ngã đi với dấu huyền, dấu nặng (mạnh mẽ). Từ không phải từ láy thì cần nhớ nghĩa.', words: ['nghỉ ngơi', 'suy nghĩ', 'sửa chữa', 'vững chãi', 'mải miết', 'sẵn sàng', 'cửa sổ', 'gỗ quý', 'bẽn lẽn', 'rủ rê', 'nhõng nhẽo', 'vẽ tranh', 'ngẫm nghĩ', 'lủng lẳng', 'đỏ thẫm', 'mạnh mẽ', 'vẻ đẹp', 'ngõ nhỏ', 'thẳng thắn', 'dũng cảm', 'sạch sẽ', 'bão lũ', 'lẽ phải', 'mũ len', 'cũ kĩ', 'nghiêng ngả', 'giữ gìn', 'ngả mũ', 'hiểu biết', 'kể chuyện'] },
    van: { list: [['khăn quàng', 'khăn quàn', 'vần ang'], ['buôn làng', 'buông làng', 'vần uôn'], ['chuông gió', 'chuôn gió', 'vần uông'], ['bền vững', 'bềnh vững', 'vần ên'], ['bập bênh', 'bập bên', 'vần ênh'], ['xin lỗi', 'xinh lỗi', 'vần in'], ['xinh đẹp', 'xin đẹp', 'vần inh'], ['ngoằn ngoèo', 'ngoằng ngoèo', 'vần oăn'], ['loay hoay', 'loai hoai', 'vần oay'], ['khoai lang', 'khoay lang', 'vần oai'], ['cứu giúp', 'cíu giúp', 'vần ưu'], ['dìu dắt', 'dừu dắt', 'vần iu'], ['bát ngát', 'bác ngác', 'vần at'], ['bác sĩ', 'bát sĩ', 'vần ac'], ['xanh biếc', 'xanh biết', 'vần iêc'], ['hiểu biết', 'hiểu biếc', 'vần iêt'], ['vườn tược', 'vường tược', 'vần ươn'], ['con đường', 'con đườn', 'vần ương'], ['nuôi dưỡng', 'nui dưỡng', 'vần uôi'], ['ngọn núi', 'ngọn nuối', 'vần ui'], ['chuyên cần', 'chuên cần', 'vần uyên'], ['ngoan ngoãn', 'ngoang ngoãn', 'vần oan'], ['mênh mông', 'mên mông', 'vần ênh'], ['thân thiết', 'thâng thiết', 'vần ân'], ['vâng lời', 'vân lời', 'vần âng']] },
  };
  function ctQ(pair) {
    const P = CT[pair];
    if (pair === 'van') {
      const it = sample(P.list, 4);
      if (Math.random() < .55) return mc('Từ nào viết đúng chính tả?', it[0][0], it.slice(1).map(x => x[1]), `Viết đúng: “${it[0][0]}” (${it[0][2]}).`);
      return mc('Từ nào viết <b>sai</b> chính tả?', it[0][1], it.slice(1).map(x => x[0]), `“${it[0][1]}” viết sai, phải viết là “${it[0][0]}” (${it[0][2]}).`);
    }
    const t = ri(0, 2), ws = sample(P.words, 4);
    if (t === 0) return mc('Từ nào viết đúng chính tả?', ws[0], ws.slice(1).map(w => pick(misspell(w, pair))), `“${ws[0]}” viết đúng. ${P.note}`);
    if (t === 1) { const bad = pick(misspell(ws[0], pair)); return mc('Từ nào viết <b>sai</b> chính tả?', bad, ws.slice(1), `“${bad}” viết sai, phải viết là “${ws[0]}”. ${P.note}`); }
    if (pair === 'hoinga') {
      const w = pick(P.words), sy = w.split(' '), i = pick(sy.map((s, j) => hasHN(s) ? j : -1).filter(j => j >= 0)), hoi = [...sy[i]].some(c => HOI.includes(c));
      return mc(`Tiếng được gạch chân cần đánh <b>dấu hỏi</b> hay <b>dấu ngã</b>? “${sy.map((s, j) => j === i ? `<u>${stripHN(s)}</u>` : s).join(' ')}”`, hoi ? 'dấu hỏi' : 'dấu ngã', [hoi ? 'dấu ngã' : 'dấu hỏi'], `Viết đúng: “${w}”.`);
    }
    const w = pick(P.words.filter(x => x.split(' ').some(s => initOf(s, pair)))), sy = w.split(' '), i = pick(sy.map((s, j) => initOf(s, pair) ? j : -1).filter(j => j >= 0)), [ini, rest] = initOf(sy[i], pair);
    return mc(`Điền <b>${P.opts.length > 2 ? P.opts.slice(0, -1).join(', ') + ' hay ' + P.opts.slice(-1) : P.opts.join(' hay ')}</b> vào chỗ trống: “${sy.map((s, j) => j === i ? `<b>…${rest}</b>` : s).join(' ')}”`, ini, P.opts.filter(o => o !== ini), `Viết đúng: “${w}”.`);
  }

  /* ================= KHO CÂU, KHO TỪ ================= */
  // câu mẫu: chủ ngữ | vị ngữ | kiểu (lam: Ai làm gì, the: Ai thế nào, la: Ai là gì) | từ chỉ sự vật | hoạt động | đặc điểm
  const SENTS = [
    'Đàn cò trắng|bay lả trên cánh đồng|lam|cánh đồng|bay|trắng', 'Bé Lan|đang tưới cây ngoài vườn|lam|vườn|tưới|', 'Các bạn học sinh|chăm chú nghe cô giảng bài|lam|học sinh|nghe|',
    'Bác nông dân|cày ruộng từ sáng sớm|lam|ruộng|cày|', 'Chú mèo mướp|nằm sưởi nắng bên hiên nhà|lam|hiên nhà|nằm|', 'Mẹ em|nấu cơm trong bếp|lam|bếp|nấu|', 'Em|quét nhà giúp bà|lam|nhà|quét|',
    'Bầy chim sẻ|nhảy nhót trên cành cây|lam|cành cây|nhảy nhót|', 'Chú gà trống|gáy vang mỗi sáng|lam|gà trống|gáy|', 'Các chú công nhân|đang xây nhà mới|lam|công nhân|xây|mới',
    'Những chiếc lá vàng|rơi xuống mặt hồ|lam|mặt hồ|rơi|vàng', 'Anh em|đá bóng ở sân trường|lam|sân trường|đá bóng|', 'Ông em|đọc báo bên cửa sổ|lam|cửa sổ|đọc|', 'Chị Hoa|đang giặt quần áo|lam|quần áo|giặt|',
    'Bông hoa hồng|đỏ thắm|the|hoa hồng||đỏ thắm', 'Bầu trời mùa thu|xanh ngắt|the|bầu trời||xanh ngắt', 'Dòng sông quê em|rất hiền hòa|the|dòng sông||hiền hòa', 'Chú voi con|rất khỏe mạnh|the|voi||khỏe mạnh',
    'Quả bưởi|chín vàng óng|the|quả bưởi||vàng óng', 'Bà em|rất hiền hậu|the|bà||hiền hậu', 'Cánh đồng lúa chín|rộng mênh mông|the|cánh đồng||mênh mông', 'Bạn Nam|rất nhanh nhẹn|the|bạn Nam||nhanh nhẹn',
    'Mặt hồ|phẳng lặng|the|mặt hồ||phẳng lặng', 'Chiếc cặp của em|rất bền|the|chiếc cặp||bền', 'Mái tóc của mẹ|dài và mượt|the|mái tóc||mượt',
    'Mẹ em|là bác sĩ|la|bác sĩ||', 'Hoa sen|là loài hoa của mùa hạ|la|hoa sen||', 'Bạn Hà|là lớp trưởng lớp em|la|lớp trưởng||', 'Thư viện|là nơi chúng em đọc sách|la|thư viện||',
    'Trâu|là bạn của nhà nông|la|nhà nông||', 'Hà Nội|là thủ đô của nước ta|la|thủ đô||', 'Bố em|là kĩ sư xây dựng|la|kĩ sư||',
  ].map(s => { const [cn, vn, k, sv, hd, dd] = s.split('|'); return { cn, vn, k, sv, hd, dd, t: cn + ' ' + vn + '.' }; });
  const SV = ['cái bàn', 'quyển vở', 'con mèo', 'cây bàng', 'bác sĩ', 'ngôi nhà', 'dòng sông', 'chiếc lá', 'đôi dép', 'cô giáo', 'con đường', 'bông hoa', 'cánh diều', 'mặt trời', 'chú bộ đội', 'cái trống'];
  const HD = ['chạy', 'nhảy', 'đọc', 'viết', 'quét nhà', 'tưới cây', 'ca hát', 'bơi', 'nấu cơm', 'vẽ', 'học bài', 'đá bóng', 'gặt lúa', 'thổi sáo', 'leo trèo', 'múa', 'lau bàn', 'trồng cây'];
  const DD = ['xanh biếc', 'đỏ thắm', 'cao lớn', 'nhỏ xíu', 'tròn xoe', 'chăm chỉ', 'hiền lành', 'thơm ngát', 'ngọt lịm', 'nhanh nhẹn', 'dũng cảm', 'mềm mại', 'vàng óng', 'trong veo', 'xinh xắn', 'cần cù', 'thông minh'];
  const CAT = g => g <= 3 ? { sv: 'sự vật', hd: 'hoạt động', dd: 'đặc điểm' } : { sv: 'danh từ', hd: 'động từ', dd: 'tính từ' };
  const LISTS = { sv: SV, hd: HD, dd: DD };
  function tuloaiQ(g, only) {
    const C = CAT(g), keys = only || ['sv', 'hd', 'dd'], k = pick(keys), t = ri(0, 2), lab = g <= 3 ? `từ chỉ ${C[k]}` : C[k];
    if (t === 0) { const c = pick(LISTS[k]), w = Object.keys(LISTS).filter(x => x !== k).flatMap(x => sample(LISTS[x], 2)); return mc(`Từ nào là <b>${lab}</b>?`, c, w, `“${c}” là ${lab}.`); }
    if (t === 1) { const grp = l => sample(l, 3).join(', '), c = grp(LISTS[k]), w = Object.keys(LISTS).filter(x => x !== k).map(x => grp(LISTS[x])).concat([[pick(SV), pick(HD), pick(DD)].join(', ')]); return mc(`Nhóm từ nào đều là <b>${lab}</b>?`, c, w, `Các từ ${c} đều là ${lab}.`); }
    const s = pick(SENTS.filter(x => x[k])), c = s[k], w = ['sv', 'hd', 'dd'].filter(x => x !== k && s[x]).map(x => s[x]).concat(sample(LISTS[k === 'sv' ? 'dd' : 'sv'], 2));
    return mc(`Trong câu “${s.t}”, ${g <= 3 ? 'từ chỉ ' + C[k] : C[k]} là:`, c, w, `“${c}” là ${lab}.`);
  }

  const DN = [['chăm chỉ', 'siêng năng', 'cần cù', 'chịu khó'], ['to', 'lớn', 'to lớn'], ['đẹp', 'xinh', 'xinh đẹp'], ['nhanh', 'mau', 'lẹ'], ['vui', 'mừng', 'vui vẻ'], ['bố', 'ba', 'cha'], ['mẹ', 'má', 'u'],
    ['đất nước', 'tổ quốc', 'non sông', 'giang sơn'], ['dũng cảm', 'gan dạ', 'can đảm', 'anh dũng'], ['thông minh', 'sáng dạ', 'nhanh trí'], ['yên tĩnh', 'tĩnh lặng', 'yên ắng'], ['nhỏ', 'bé', 'nhỏ bé'], ['trung thực', 'thật thà', 'ngay thẳng'],
    ['hạnh phúc', 'sung sướng', 'vui sướng'], ['bao la', 'mênh mông', 'bát ngát', 'thênh thang'], ['nhân hậu', 'nhân ái', 'nhân từ'], ['ngắm', 'nhìn', 'xem'], ['xanh ngắt', 'xanh biếc', 'xanh thẳm'], ['đoàn kết', 'đồng lòng', 'chung sức'], ['học tập', 'học hành'], ['chăm sóc', 'săn sóc', 'chăm nom'], ['quê hương', 'quê nhà', 'quê quán']];
  const TN = [['cao', 'thấp'], ['to', 'nhỏ'], ['dài', 'ngắn'], ['nóng', 'lạnh'], ['sáng', 'tối'], ['vui', 'buồn'], ['chăm chỉ', 'lười biếng'], ['nhanh', 'chậm'], ['mới', 'cũ'], ['khỏe', 'yếu'], ['giàu', 'nghèo'], ['thật thà', 'gian dối'],
    ['dũng cảm', 'hèn nhát'], ['rộng', 'hẹp'], ['sạch', 'bẩn'], ['ồn ào', 'yên tĩnh'], ['đông đúc', 'vắng vẻ'], ['thắng', 'thua'], ['xa', 'gần'], ['khóc', 'cười'], ['nhiều', 'ít'], ['ngọt', 'đắng'], ['chìm', 'nổi'], ['hiền', 'dữ'], ['yêu', 'ghét'], ['đầu tiên', 'cuối cùng'], ['trước', 'sau'], ['mở', 'đóng']];
  function dongnghiaQ(g) {
    const t = ri(0, g >= 5 ? 3 : 2), G = pick(DN), [a, b] = sample(G, 2), flat = DN.filter(x => x !== G).flat(), anti = (TN.find(p => p.includes(a)) || []).filter(x => x !== a);
    if (t === 0) return mc(`Từ có nghĩa <b>giống</b> với “${a}” là:`, b, anti.concat(sample(flat, 3)), `“${a}” và “${b}” là những từ có nghĩa giống nhau${g >= 5 ? ' (từ đồng nghĩa)' : ''}.`);
    if (t === 1) return mc(`Cặp từ nào có nghĩa <b>giống nhau</b>?`, `${a} – ${b}`, sample(TN, 3).map(p => p.join(' – ')), `“${a}” và “${b}” có nghĩa giống nhau.`);
    if (t === 2) { const odd = pick(flat); const set = sample(G, Math.min(3, G.length)); return mc(`Từ nào <b>không cùng nghĩa</b> với các từ còn lại: ${shuf([...set, odd]).join(', ')}?`, odd, set, `Các từ ${set.join(', ')} có nghĩa giống nhau; “${odd}” khác nghĩa.`); }
    const S = pick([['Bạn Nam rất ___ trong học tập.', 'chăm chỉ', ['chăm chỉ', 'siêng năng', 'cần cù'], ['lười biếng', 'nhút nhát', 'chậm chạp']], ['Cánh đồng lúa quê em rộng ___.', 'mênh mông', ['mênh mông', 'bát ngát', 'bao la'], ['chật chội', 'nhỏ hẹp', 'thấp bé']], ['Chú bộ đội rất ___ khi làm nhiệm vụ.', 'dũng cảm', ['dũng cảm', 'gan dạ', 'can đảm'], ['nhút nhát', 'hèn nhát', 'yếu ớt']]]);
    const ok = pick(S[2]); return mc(`Từ nào điền vào chỗ trống <b>đúng</b> nghĩa? “${S[0]}”`, ok, S[3], `Có thể dùng các từ đồng nghĩa: ${S[2].join(', ')}.`);
  }
  function trainghiaQ(g) {
    const t = ri(0, 2), P = pick(TN), [a, b] = Math.random() < .5 ? P : [P[1], P[0]], syn = (DN.find(x => x.includes(a)) || []).filter(x => x !== a), flat = TN.filter(x => x !== P).flat();
    if (t === 0) return mc(`Từ <b>trái nghĩa</b> với “${a}” là:`, b, syn.concat(sample(flat, 3)), `“${a}” ↔ “${b}”.`);
    if (t === 1) return mc(`Cặp từ nào <b>trái nghĩa</b> với nhau?`, `${a} – ${b}`, sample(DN, 3).map(x => sample(x, 2).join(' – ')), `“${a}” và “${b}” có nghĩa trái ngược nhau.`);
    const S = pick([['Cái cây này cao, cái cây kia ___.', 'thấp', 'cao'], ['Mùa hè nóng, mùa đông ___.', 'lạnh', 'nóng'], ['Con voi to, con kiến ___.', 'nhỏ', 'to'], ['Ban ngày sáng, ban đêm ___.', 'tối', 'sáng'], ['Thỏ chạy nhanh, rùa bò ___.', 'chậm', 'nhanh'], ['Chị em ngủ dậy sớm, còn em dậy ___.', 'muộn', 'sớm']]);
    return mc(`Điền từ trái nghĩa thích hợp: “${S[0]}”`, S[1], [S[2], ...sample(flat.filter(x => x !== S[1]), 2)], `${S[2]} ↔ ${S[1]}.`);
  }

  /* --- kiểu câu --- */
  const CAU = {
    ke: ['Sáng nay em dậy rất sớm.', 'Nhà em ở gần trường học.', 'Bà em đang tưới rau ngoài vườn.', 'Lớp em có ba mươi bạn.', 'Chú mèo đang ngủ trên ghế.', 'Mùa xuân, cây cối đâm chồi nảy lộc.'],
    hoi: ['Bạn tên là gì?', 'Nhà bạn ở đâu?', 'Bao giờ lớp mình đi tham quan?', 'Vì sao lá cây có màu xanh?', 'Bạn đã làm xong bài tập chưa?', 'Ai là người vẽ bức tranh này?'],
    cam: ['Ôi, bông hoa đẹp quá!', 'Chà, chiếc bánh thơm thật!', 'Bạn Lan hát hay quá!', 'Trời ơi, nóng quá!', 'A, mẹ về rồi!', 'Biển hôm nay xanh biết bao!'],
    khien: ['Em hãy mở sách ra.', 'Các bạn đừng nói chuyện riêng!', 'Con nhớ khóa cửa trước khi đi học nhé.', 'Chúng ta cùng hát nào!', 'Hãy giữ gìn vệ sinh chung.', 'Bạn đưa mình mượn cái bút nhé!'],
  };
  const CAUN = { ke: 'câu kể', hoi: 'câu hỏi', cam: 'câu cảm', khien: 'câu khiến' }, CAUX = { ke: 'Câu kể dùng để kể, tả, giới thiệu; cuối câu có dấu chấm.', hoi: 'Câu hỏi dùng để hỏi; cuối câu có dấu chấm hỏi.', cam: 'Câu cảm bộc lộ cảm xúc (ôi, chà, quá, thật, biết bao…); cuối câu thường có dấu chấm than.', khien: 'Câu khiến dùng để yêu cầu, đề nghị (hãy, đừng, chớ, nhé, nào…).' };
  function kieucauQ() {
    const t = ri(0, 2), k = pick(Object.keys(CAU)), s = pick(CAU[k]);
    if (t === 0) return mc(`Câu nào là <b>${CAUN[k]}</b>?`, s, Object.keys(CAU).filter(x => x !== k).map(x => pick(CAU[x])), CAUX[k]);
    if (t === 1) return mc(`Câu “${s}” thuộc kiểu câu nào?`, CAUN[k], Object.keys(CAU).filter(x => x !== k).map(x => CAUN[x]), CAUX[k]);
    const k2 = pick(['ke', 'hoi', 'cam']), s2 = pick(CAU[k2]), mark = s2.slice(-1), names = { '.': 'dấu chấm (.)', '?': 'dấu chấm hỏi (?)', '!': 'dấu chấm than (!)' };
    return mc(`Chọn dấu câu thích hợp đặt ở cuối câu: “${s2.slice(0, -1)} …”`, names[mark], Object.values(names).filter(x => x !== names[mark]).concat(['dấu phẩy (,)']), CAUX[k2]);
  }
  const KN = { la: 'Câu giới thiệu (Ai là gì?)', lam: 'Câu nêu hoạt động (Ai làm gì?)', the: 'Câu nêu đặc điểm (Ai thế nào?)' };
  function caunhomQ(g) {
    const s = pick(SENTS), t = ri(0, 2);
    if (t === 0) return mc(`Câu “${s.t}” thuộc kiểu câu nào?`, KN[s.k], Object.values(KN).filter(x => x !== KN[s.k]), `Bộ phận “${s.vn}” ${s.k === 'la' ? 'giới thiệu “là gì”' : s.k === 'lam' ? 'nêu hoạt động “làm gì”' : 'nêu đặc điểm “thế nào”'}.`);
    const q = g >= 4 ? (t === 1 ? 'chủ ngữ' : 'vị ngữ') : t === 1 ? 'bộ phận trả lời câu hỏi “Ai? (Cái gì? Con gì?)”' : `bộ phận trả lời câu hỏi “${s.k === 'la' ? 'Là gì?' : s.k === 'lam' ? 'Làm gì?' : 'Thế nào?'}”`;
    const c = t === 1 ? s.cn : s.vn, words = s.t.replace('.', '').split(' ');
    const w = [t === 1 ? s.vn : s.cn, words.slice(0, 2).join(' '), words.slice(-2).join(' '), words.slice(1, 3).join(' ')];
    return mc(`Trong câu “${s.t}”, ${q} là:`, c, w, g >= 4 ? 'Chủ ngữ trả lời câu hỏi Ai? Cái gì? Con gì?; vị ngữ trả lời câu hỏi Làm gì? Thế nào? Là gì?' : `“${s.cn}” trả lời câu hỏi Ai (Cái gì, Con gì)? “${s.vn}” cho biết ${s.k === 'la' ? 'là gì' : s.k === 'lam' ? 'làm gì' : 'thế nào'}.`);
  }

  /* --- trạng ngữ / câu hỏi Khi nào, Ở đâu, Vì sao, Để làm gì, Bằng gì --- */
  const TRS = ['Sáng sớm|bà em ra vườn hái rau|tg', 'Mùa hè|hoa phượng nở đỏ rực sân trường|tg', 'Tối qua|cả nhà em cùng xem phim|tg', 'Đầu năm học|chúng em được nhận sách mới|tg', 'Khi mặt trời lặn|đàn trâu thong thả về làng|tg',
    'Trên cành cây|chú chim nhỏ đang hót|nc', 'Ngoài đồng|các bác nông dân đang gặt lúa|nc', 'Giữa sân trường|cây bàng tỏa bóng mát|nc', 'Dưới gốc tre|lũ trẻ chơi đùa vui vẻ|nc', 'Trong lớp học|các bạn chăm chú làm bài|nc',
    'Vì trời mưa to|trận bóng phải hoãn lại|nn', 'Nhờ chăm chỉ luyện tập|Mai đã bơi rất giỏi|nn', 'Do mải chơi|Tí quên làm bài tập|nn', 'Vì bị ốm|Nam phải nghỉ học|nn', 'Tại không cẩn thận|em làm đổ lọ mực|nn',
    'Để có sức khỏe tốt|em tập thể dục mỗi sáng|md', 'Để chuẩn bị đón Tết|mẹ dọn dẹp nhà cửa sạch sẽ|md', 'Để đạt điểm cao|Hùng ôn bài rất kĩ|md', 'Nhằm bảo vệ môi trường|lớp em thu gom giấy vụn|md',
    'Bằng đôi bàn tay khéo léo|bà đan cho em chiếc khăn len|pt', 'Bằng xe đạp|anh em đến trường mỗi ngày|pt', 'Với chiếc cần câu nhỏ|ông câu được mấy con cá|pt', 'Bằng giọng nói ấm áp|cô giáo kể cho chúng em nghe câu chuyện|pt',
  ].map(s => { const [tn, rest, l] = s.split('|'); return { tn, rest, l }; });
  const TRQ = { tg: 'Khi nào?', nc: 'Ở đâu?', nn: 'Vì sao?', md: 'Để làm gì?', pt: 'Bằng gì?' }, TRL = { tg: 'thời gian', nc: 'nơi chốn', nn: 'nguyên nhân', md: 'mục đích', pt: 'phương tiện' };
  function cauhoiQ(g) {
    const s = pick(TRS), full = `${s.tn}, ${s.rest}.`;
    if (g <= 3) return mc(`Bộ phận được gạch chân trong câu sau trả lời cho câu hỏi nào? “<u>${s.tn}</u>, ${s.rest}.”`, TRQ[s.l], Object.values(TRQ).filter(x => x !== TRQ[s.l]), `“${s.tn}” chỉ ${TRL[s.l]}, trả lời câu hỏi ${TRQ[s.l]}`);
    if (Math.random() < .5) { const ws = s.rest.split(' '); return mc(`Trạng ngữ trong câu “${full}” là:`, s.tn, [ws.slice(0, 2).join(' '), ws.slice(2).join(' '), ws.slice(-2).join(' ')], 'Trạng ngữ đứng đầu câu, thường ngăn cách với chủ ngữ và vị ngữ bằng dấu phẩy.'); }
    return mc(`Trạng ngữ “${s.tn}” trong câu “${full}” bổ sung ý nghĩa gì?`, `Chỉ ${TRL[s.l]}`, Object.keys(TRL).filter(x => x !== s.l).map(x => `Chỉ ${TRL[x]}`), `Trạng ngữ trả lời câu hỏi ${TRQ[s.l]}`);
  }

  /* --- so sánh, nhân hóa --- */
  const SS = ['Mặt trăng|tròn|như|chiếc đĩa bạc', 'Những ngôi sao|lấp lánh|như|những viên kim cương', 'Đôi mắt bé|tròn xoe|như|hai hạt nhãn', 'Hoa phượng|đỏ rực|như|những đốm lửa', 'Mái tóc bà|bạc trắng|như|cước',
    'Cánh diều|chao lượn|như|một cánh chim', 'Lá cọ|xòe ra|như|chiếc ô xanh', 'Bé|chạy nhanh|như|chú sóc nhỏ', 'Giọng cô giáo|ấm áp|như|nắng mai', 'Dòng sông|uốn khúc|như|một dải lụa mềm',
    'Cầu vồng|cong cong|giống như|chiếc cầu bảy màu', 'Ông mặt trời|đỏ rực|tựa|quả cầu lửa', 'Mặt hồ|phẳng lặng|như|tấm gương khổng lồ', 'Con thuyền nhỏ|trôi bồng bềnh|như|chiếc lá trên sông', 'Bông lúa trĩu hạt|cong|như|lưỡi liềm',
    'Em|đã cao|bằng|mẹ', 'Hoa cúc|vàng|hơn|nắng', 'Tình mẹ|bao la|hơn|biển cả', 'Sao trên trời|chẳng sáng|bằng|mắt em'].map(s => { const [a, d, w, b] = s.split('|'); return { a, d, w, b, t: `${a} ${d} ${w} ${b}.`, hk: w === 'hơn' || /chẳng/.test(d) }; });
  function sosanhQ(g) {
    const s = pick(SS), t = ri(0, g <= 3 ? 4 : 3), oth = SS.filter(x => x !== s);
    if (t === 0) return mc(`Trong câu “${s.t}”, “${s.a}” được so sánh với gì?`, s.b, sample(oth, 3).map(x => x.b), `${s.a} được so sánh với ${s.b} (từ so sánh: “${s.w}”).`);
    if (t === 1) return mc(`Từ ngữ dùng để <b>so sánh</b> trong câu “${s.t}” là:`, s.w, [s.d, s.a.split(' ')[0], s.b.split(' ').slice(-1)[0]], `Từ so sánh: như, giống như, tựa, bằng, hơn, kém…`);
    if (t === 2) return mc('Câu nào có hình ảnh <b>so sánh</b>?', s.t, sample(SENTS, 3).map(x => x.t), `“${s.a}” được so sánh với “${s.b}”.`);
    if (t === 3) { const ns = pick(SS.filter(x => x.w === 'như')); return mc(`Điền từ so sánh thích hợp: “${ns.a} ${ns.d} … ${ns.b}.”`, 'như', ['và', 'của', 'với', 'cho'], `${ns.t}`); }
    return mc(`Câu “${s.t}” là kiểu so sánh nào?`, s.hk ? 'So sánh hơn kém' : 'So sánh ngang bằng', [s.hk ? 'So sánh ngang bằng' : 'So sánh hơn kém', 'Không có so sánh'], 'Ngang bằng: như, giống như, tựa, bằng… Hơn kém: hơn, kém, chẳng bằng, không bằng…');
  }
  const NH = ['Bác mặt trời thức dậy, vươn vai chào ngày mới|mặt trời', 'Chị gió nhẹ nhàng ru hàng cây ngủ|gió', 'Những nụ hồng e ấp trong nắng sớm|nụ hồng', 'Cây bàng già đứng trầm ngâm giữa sân trường|cây bàng',
    'Dòng sông mải miết hát ca suốt ngày đêm|dòng sông', 'Ông trăng tròn mỉm cười với em qua khung cửa|trăng', 'Cô mây trắng thong thả dạo chơi trên bầu trời|mây', 'Bác chổi tre cần mẫn quét sạch sân nhà|chổi tre',
    'Hàng tre xanh vẫy tay chào em đến lớp|hàng tre', 'Bạn bút chì ngoan ngoãn nằm trong hộp|bút chì', 'Mưa xuân thì thầm kể chuyện với cây cỏ|mưa xuân', 'Chú gà trống oai vệ gọi cả xóm thức dậy|gà trống'].map(s => { const [t, v] = s.split('|'); return { t: t + '.', v }; });
  function nhanhoaQ() {
    const s = pick(NH), t = ri(0, 1);
    if (t === 0) return mc('Câu nào sử dụng biện pháp <b>nhân hóa</b>?', s.t, sample(SS, 2).map(x => x.t).concat([pick(SENTS.filter(x => x.k === 'the')).t]), `${s.v[0].toUpperCase() + s.v.slice(1)} được gọi, được tả bằng từ ngữ dùng cho người.`);
    return mc(`Trong câu “${s.t}”, sự vật nào được <b>nhân hóa</b>?`, s.v, sample(NH.filter(x => x !== s).map(x => x.v), 3), `“${s.v}” được gán hoạt động, tính nết của người.`);
  }

  /* --- dấu câu --- */
  const DAU = [
    ['Vườn nhà em có nhiều cây ăn quả: cam, quýt, bưởi, xoài.', ':', 'dấu hai chấm', 'báo hiệu phần liệt kê', 3], ['Vườn nhà em có nhiều cây ăn quả: cam, quýt, bưởi, xoài.', ',', 'dấu phẩy', 'ngăn cách các từ ngữ cùng loại (liệt kê)', 3],
    ['Bé Na nói: “Con chào mẹ, con đi học ạ!”', ':', 'dấu hai chấm', 'báo hiệu lời nói của nhân vật', 3], ['Sáng nay, lớp em đi tham quan bảo tàng.', ',', 'dấu phẩy', 'ngăn cách bộ phận chỉ thời gian với các bộ phận khác của câu', 3],
    ['Bạn Minh – lớp trưởng lớp em – học rất giỏi.', '–', 'dấu gạch ngang', 'đánh dấu bộ phận chú thích, giải thích', 4], ['Chuyến tàu Hà Nội – Hải Phòng khởi hành lúc 6 giờ.', '–', 'dấu gạch ngang', 'nối các từ ngữ trong một liên danh', 5],
    ['– Cháu chào ông ạ! – Bé Tí lễ phép nói.', '–', 'dấu gạch ngang', 'đánh dấu lời nói trực tiếp của nhân vật', 3], ['Em thích đọc truyện “Dế Mèn phiêu lưu kí”.', '“', 'dấu ngoặc kép', 'đánh dấu tên tác phẩm, tên sách', 4],
    ['Mẹ dặn: “Con nhớ mặc áo ấm nhé!”', '“', 'dấu ngoặc kép', 'đánh dấu lời nói trực tiếp của nhân vật', 3], ['Ông em, bà em và bố mẹ em đều rất yêu cây cảnh.', ',', 'dấu phẩy', 'ngăn cách các từ ngữ cùng loại (liệt kê)', 3],
  ].map(([t, m, d, f, g]) => ({ t, m, d, f, g }));
  const MARKS = { ',': 'dấu phẩy (,)', ':': 'dấu hai chấm (:)', '–': 'dấu gạch ngang (–)', '“': 'dấu ngoặc kép (“ ”)', '.': 'dấu chấm (.)', '?': 'dấu chấm hỏi (?)' };
  function daucauQ(g) {
    const pool = DAU.filter(x => x.g <= Math.max(3, g)), s = pick(pool);
    if (Math.random() < .6) { const fs = [...new Set(pool.filter(x => x.f !== s.f).map(x => x.f))]; return mc(`<b>${s.d[0].toUpperCase() + s.d.slice(1)}</b> trong câu “${s.t}” dùng để:`, s.f[0].toUpperCase() + s.f.slice(1), sample(fs, 3).map(f => f[0].toUpperCase() + f.slice(1)), `Trong câu này, ${s.d} dùng để ${s.f}.`); }
    const f = pool.filter(x => x.m !== '“'), s2 = pick(f), i = s2.t.indexOf(s2.m), shown = s2.t.slice(0, i) + ' <b>(…)</b>' + s2.t.slice(i + 1);
    return mc(`Chọn dấu câu thích hợp điền vào chỗ (…): “${shown}”`, MARKS[s2.m], Object.values(MARKS).filter(x => x !== MARKS[s2.m]), `Điền ${s2.d}: dùng để ${s2.f}.`);
  }

  /* --- từ ngữ theo chủ điểm --- */
  const MRVT = {
    traiNghiem: ['Trải nghiệm', ['tham quan', 'cắm trại', 'du lịch', 'khám phá', 'dã ngoại', 'leo núi', 'tắm biển']],
    truonghoc: ['Trường học', ['thầy giáo', 'bảng đen', 'lớp học', 'sân trường', 'học sinh', 'phấn trắng', 'thư viện', 'giờ ra chơi']],
    giadinh: ['Gia đình', ['ông bà', 'cha mẹ', 'anh chị', 'hiếu thảo', 'sum họp', 'con cháu', 'mái ấm', 'chăm sóc']],
    quehuong: ['Quê hương', ['cánh đồng', 'lũy tre', 'con đò', 'mái đình', 'giếng nước', 'cây đa', 'đồng lúa', 'bến sông']],
    thiennhien: ['Thiên nhiên', ['bầu trời', 'núi non', 'biển cả', 'rừng xanh', 'mây trắng', 'thác nước', 'cầu vồng', 'dòng suối']],
    congdong: ['Cộng đồng', ['hàng xóm', 'láng giềng', 'tương trợ', 'đồng bào', 'chia sẻ', 'đùm bọc', 'giúp đỡ', 'khu phố']],
    nghenghiep: ['Nghề nghiệp', ['bác sĩ', 'kĩ sư', 'nông dân', 'công nhân', 'giáo viên', 'thợ may', 'phi công', 'đầu bếp']],
    thethao: ['Thể thao', ['bóng đá', 'bơi lội', 'cầu lông', 'điền kinh', 'võ thuật', 'cờ vua', 'bóng chuyền', 'nhảy dây']],
    datnuoc: ['Đất nước', ['Tổ quốc', 'non sông', 'giang sơn', 'dân tộc', 'biển đảo', 'quốc kì', 'quốc ca', 'đồng bào']],
    moitruong: ['Bảo vệ môi trường', ['tái chế', 'phân loại rác', 'trồng cây gây rừng', 'tiết kiệm nước', 'chống ô nhiễm', 'giảm rác thải nhựa', 'tắt đèn khi ra ngoài']],
    tuoitho: ['Tuổi thơ', ['thả diều', 'nhảy dây', 'trốn tìm', 'ô ăn quan', 'kéo co', 'đồ chơi', 'cổ tích', 'hồn nhiên']],
    hoctap: ['Học tập', ['tự học', 'đọc sách', 'kiến thức', 'ham học hỏi', 'chuyên cần', 'sáng tạo', 'nghiên cứu', 'ôn luyện']],
    nghethuat: ['Nghệ thuật', ['hội họa', 'âm nhạc', 'điêu khắc', 'múa ba lê', 'họa sĩ', 'nhạc cụ', 'sân khấu', 'tranh dân gian']],
  };
  /* chủ điểm gần nhau: không lấy từ của nhau làm đáp án sai */
  const GAN = [['thiennhien', 'quehuong', 'datnuoc', 'traiNghiem', 'moitruong'], ['congdong', 'giadinh', 'datnuoc', 'quehuong'], ['tuoitho', 'thethao', 'truonghoc', 'traiNghiem'], ['truonghoc', 'hoctap', 'nghenghiep'], ['nghethuat', 'nghenghiep', 'tuoitho'], ['thethao', 'traiNghiem']];
  function mrvtQ(key) {
    const [name, words] = MRVT[key], rest = Object.entries(MRVT).filter(([k]) => k !== key && !GAN.some(n => n.includes(k) && n.includes(key))).flatMap(([, v]) => v[1]).filter(w => !words.includes(w));
    if (Math.random() < .55) { const c = pick(words); return mc(`Từ nào thuộc chủ điểm <b>${name}</b>?`, c, sample(rest, 3), `“${c}” là từ ngữ về ${name.toLowerCase()}.`); }
    const odd = pick(rest), set = sample(words, 3); return mc(`Ba từ thuộc chủ điểm <b>${name}</b>, một từ không thuộc. Đó là từ nào: ${shuf([...set, odd]).join(', ')}?`, odd, set, `${set.join(', ')} là từ ngữ về ${name.toLowerCase()}; “${odd}” thì không.`);
  }

  /* --- thành ngữ, tục ngữ --- */
  const TNG = [['Uống nước nhớ nguồn', 'biết ơn người đã làm ra thành quả cho mình hưởng', 'bo'], ['Ăn quả nhớ kẻ trồng cây', 'biết ơn người đã làm ra thành quả cho mình hưởng', 'bo'], ['Lá lành đùm lá rách', 'đùm bọc, giúp đỡ người gặp khó khăn', 'dk'],
    ['Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao', 'đoàn kết sẽ tạo nên sức mạnh', 'dk'], ['Có công mài sắt, có ngày nên kim', 'kiên trì, nhẫn nại thì sẽ thành công', 'kt'], ['Nước chảy đá mòn', 'kiên trì, nhẫn nại thì sẽ thành công', 'kt'],
    ['Anh em như thể tay chân', 'anh chị em ruột thịt gắn bó, thương yêu nhau', 'gd'], ['Chị ngã em nâng', 'anh chị em ruột thịt gắn bó, thương yêu nhau', 'gd'], ['Công cha như núi Thái Sơn', 'công ơn cha mẹ vô cùng to lớn', 'cm'],
    ['Tôn sư trọng đạo', 'kính trọng thầy cô, quý trọng điều thầy dạy', 'tc'], ['Không thầy đố mày làm nên', 'kính trọng thầy cô, quý trọng điều thầy dạy', 'tc'], ['Thương người như thể thương thân', 'yêu thương người khác như yêu thương chính mình', 'th'],
    ['Gần mực thì đen, gần đèn thì rạng', 'bạn bè, môi trường sống ảnh hưởng tới mỗi người', 'mt'], ['Tốt gỗ hơn tốt nước sơn', 'phẩm chất bên trong quý hơn vẻ bề ngoài', 'pc'], ['Đi một ngày đàng, học một sàng khôn', 'đi nhiều nơi thì học được nhiều điều hay', 'hh'],
    ['Học thầy không tày học bạn', 'học hỏi từ bạn bè cũng rất quan trọng', 'hb'], ['Kính trên nhường dưới', 'lễ phép với người trên, nhường nhịn người dưới', 'lp'], ['Lá rụng về cội', 'luôn gắn bó, hướng về quê hương, nguồn cội', 'qh']];
  function thanhnguQ() {
    const s = pick(TNG), wr = [...new Set(TNG.filter(x => x[2] !== s[2]).map(x => x[1]))];
    if (Math.random() < .55) return mc(`Câu “${s[0]}” khuyên chúng ta điều gì?`, s[1][0].toUpperCase() + s[1].slice(1), sample(wr, 3).map(x => x[0].toUpperCase() + x.slice(1)), `“${s[0]}”: ${s[1]}.`);
    return mc(`Câu thành ngữ, tục ngữ nào nói về ý: <b>${s[1]}</b>?`, s[0], sample(TNG.filter(x => x[2] !== s[2]).map(x => x[0]), 3), `“${s[0]}”: ${s[1]}.`);
  }

  /* --- viết hoa --- */
  const VH = { 3: ['Nguyễn Văn Trỗi', 'Võ Thị Sáu', 'Trần Hưng Đạo', 'Lê Lợi', 'Hà Nội', 'Đà Nẵng', 'Phú Quốc', 'Tây Nguyên', 'Cà Mau', 'Hạ Long', 'Sa Pa', 'Thành phố Hồ Chí Minh'],
    4: ['Lu-i Pa-xtơ', 'Mát-xcơ-va', 'Pa-ri', 'Bắc Kinh', 'Luân Đôn', 'Niu Oóc', 'An-đéc-xen', 'Xin-ga-po'],
    5: ['Trường Tiểu học Kim Đồng', 'Bộ Giáo dục và Đào tạo', 'Đội Thiếu niên Tiền phong Hồ Chí Minh', 'Nhà xuất bản Kim Đồng', 'Trường Trung học cơ sở Lê Quý Đôn'] };
  const lowerAll = s => s.toLowerCase(), capFirst = s => s[0].toUpperCase() + s.slice(1).toLowerCase(), capAll = s => s.split(' ').map(w => w.split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('-')).join(' ');
  function viethoaQ(g) {
    const pool = [3, 4, 5].filter(x => x <= Math.max(3, g)).flatMap(x => VH[x]), c = pick(pool);
    const w = new Set([lowerAll(c), capFirst(c), capAll(c), c.split(' ').map((x, i) => i % 2 ? x.toLowerCase() : x).join(' '), c.replace(/-([A-ZĐ])/, (m, a) => '-' + a.toLowerCase()), c.replace(/-/g, ' ')]); w.delete(c);
    const rule = VH[5].includes(c) ? 'Tên cơ quan, tổ chức: viết hoa chữ cái đầu của bộ phận tạo thành tên riêng.' : VH[4].includes(c) ? 'Tên nước ngoài phiên âm: viết hoa chữ cái đầu mỗi bộ phận, các tiếng trong một bộ phận nối bằng dấu gạch nối.' : 'Tên người, tên địa lí Việt Nam: viết hoa chữ cái đầu của mỗi tiếng.';
    return mc('Tên riêng nào được viết <b>đúng</b>?', c, [...w], rule);
  }

  /* ================= RIÊNG LỚP 5 ================= */
  const DT = [['Mai rủ Lan đi thư viện nhưng bạn ấy bận trực nhật.', 'bạn ấy', 'Lan'], ['Con mèo nhà em rất lười. Nó suốt ngày nằm ngủ.', 'Nó', 'Con mèo nhà em'], ['Bố mẹ em đều là giáo viên. Họ rất yêu nghề.', 'Họ', 'Bố mẹ em'],
    ['Hùng thích bóng đá, Nam cũng vậy.', 'vậy', 'thích bóng đá'], ['Cây bàng này do ông em trồng. Nó đã hơn hai mươi tuổi.', 'Nó', 'Cây bàng này'], ['Hà và Mai là bạn thân. Hai bạn ấy học cùng lớp.', 'Hai bạn ấy', 'Hà và Mai'],
    ['Lan học giỏi, Hoa cũng thế.', 'thế', 'học giỏi'], ['Chú Tư rất thích trồng hoa. Chú ấy có cả một vườn hồng.', 'Chú ấy', 'Chú Tư']];
  const XH = { 1: ['tôi', 'tớ', 'mình', 'chúng tôi', 'chúng ta', 'chúng mình'], 2: ['bạn', 'cậu', 'các bạn', 'các cậu'], 3: ['nó', 'họ', 'chúng nó', 'bạn ấy'] };
  function daituQ() {
    const s = pick(DT), t = ri(0, 1);
    if (t === 0) { const ws = s[0].replace(/[.,]/g, '').split(' ').filter(x => !s[1].split(' ').includes(x) && x.length > 1 && !['em', 'Em', 'tôi', 'mình', 'nó', 'họ'].includes(x)); return mc(`Đại từ trong đoạn “${s[0]}” là:`, s[1], sample(ws, 3), 'Đại từ dùng để xưng hô hoặc thay thế cho danh từ, động từ, tính từ (cụm từ) để khỏi lặp lại.'); }
    return mc(`Trong đoạn “${s[0]}”, đại từ “${s[1]}” thay thế cho từ ngữ nào?`, s[2], sample(DT.filter(x => x !== s).map(x => x[2]), 3), `“${s[1]}” thay cho “${s[2]}” để khỏi lặp từ.`);
  }
  function daituXHQ() {
    const t = ri(0, 1);
    if (t === 0) { const c = pick(Object.values(XH).flat()); return mc('Từ nào là <b>đại từ xưng hô</b>?', c, sample(['bàn học', 'cửa sổ', 'chạy nhảy', 'xinh đẹp', 'sân trường', 'quyển sách', 'nhanh nhẹn'], 3), 'Đại từ xưng hô: tôi, tớ, mình, chúng tôi, chúng ta, bạn, cậu, nó, họ…'); }
    const n = pick([1, 2, 3]), lab = { 1: 'người nói (ngôi thứ nhất)', 2: 'người nghe (ngôi thứ hai)', 3: 'người hay vật được nhắc tới (ngôi thứ ba)' }, c = pick(XH[n]);
    return mc(`Đại từ nào dùng để chỉ <b>${lab[n]}</b>?`, c, [1, 2, 3].filter(x => x !== n).flatMap(x => sample(XH[x], 2)), `Ngôi thứ nhất: ${XH[1].join(', ')}. Ngôi thứ hai: ${XH[2].join(', ')}. Ngôi thứ ba: ${XH[3].join(', ')}.`);
  }
  const KT = [['Em thích đọc truyện ___ chị em thích xem phim.', 'còn', ['vì', 'nên', 'để']], ['Trời mưa to ___ đường rất trơn.', 'nên', ['nhưng', 'còn', 'của']], ['Nhà em ở xa trường ___ em vẫn đi học đúng giờ.', 'nhưng', ['nên', 'vì', 'để']],
    ['Quyển sách ___ em có bìa màu xanh.', 'của', ['và', 'nhưng', 'vì']], ['Em cố gắng học tập ___ bố mẹ vui lòng.', 'để', ['nhưng', 'còn', 'của']], ['Mẹ ___ em cùng đi chợ.', 'và', ['nhưng', 'nên', 'vì']],
    ['Em được điểm cao ___ em chăm chỉ ôn bài.', 'vì', ['nhưng', 'còn', 'để']], ['Bạn đi bằng xe đạp ___ đi bộ?', 'hay', ['nên', 'vì', 'của']], ['Bà kể chuyện ___ cháu nghe.', 'cho', ['nhưng', 'vì', 'hay']]];
  const KTW = ['và', 'nhưng', 'còn', 'vì', 'nên', 'để', 'của', 'hay', 'cho', 'với', 'mà', 'thì', 'bằng', 'do', 'tại', 'nhờ', 'cùng'];
  function ketuQ() {
    const s = pick(KT);
    if (Math.random() < .55) return mc(`Chọn kết từ thích hợp điền vào chỗ trống: “${s[0]}”`, s[1], s[2], `“${s[0].replace('___', s[1])}” – kết từ nối các từ ngữ hoặc các vế câu.`);
    const full = s[0].replace('___', s[1]), ws = full.replace(/[.,?]/g, '').split(' ').filter(x => !KTW.includes(x.toLowerCase()) && x.length > 1);
    return mc(`Kết từ trong câu “${full}” là:`, s[1], sample(ws, 3), 'Kết từ: và, với, hay, hoặc, nhưng, mà, thì, của, ở, tại, bằng, như, để, vì, nên…');
  }
  const CKT = [['___ trời mưa ___ chúng em nghỉ tập thể dục.', 'Vì … nên …', 'nguyên nhân – kết quả'], ['___ nhà xa ___ Lan chưa bao giờ đi học muộn.', 'Tuy … nhưng …', 'tương phản'],
    ['___ em chăm học ___ em sẽ tiến bộ.', 'Nếu … thì …', 'điều kiện (giả thiết) – kết quả'], ['___ Nam học giỏi ___ bạn ấy còn hát hay.', 'Không những … mà …', 'tăng tiến'], ['___ chăm chỉ luyện tập ___ đội bóng lớp em đã giành chiến thắng.', 'Nhờ … mà …', 'nguyên nhân – kết quả'],
    ['___ bạn ấy bị ốm ___ bạn ấy vẫn đến lớp.', 'Mặc dù … nhưng …', 'tương phản'], ['___ trời nắng ___ đường bụi mù.', 'Hễ … thì …', 'điều kiện (giả thiết) – kết quả']];
  function capketuQ() {
    const s = pick(CKT), grp = { 'nguyên nhân – kết quả': ['Vì … nên …', 'Nhờ … mà …', 'Do … nên …'], 'tương phản': ['Tuy … nhưng …', 'Mặc dù … nhưng …'], 'điều kiện (giả thiết) – kết quả': ['Nếu … thì …', 'Hễ … thì …'], 'tăng tiến': ['Không những … mà …', 'Chẳng những … mà …'] };
    if (Math.random() < .55) { const w = Object.entries(grp).filter(([k]) => k !== s[2]).map(([, v]) => pick(v)); return mc(`Chọn cặp kết từ thích hợp: “${s[0]}”`, s[1], w, `Cặp kết từ “${s[1]}” biểu thị quan hệ ${s[2]}.`); }
    return mc(`Cặp kết từ “${s[1]}” biểu thị quan hệ gì giữa các vế câu?`, s[2][0].toUpperCase() + s[2].slice(1), Object.keys(grp).filter(k => k !== s[2]).map(k => k[0].toUpperCase() + k.slice(1)), `${s[1]}: quan hệ ${s[2]}.`);
  }
  const GHEP = [['Trời nắng, chim hót líu lo.', 2, 'dấu phẩy'], ['Mẹ nấu cơm, bố quét nhà, còn em tưới cây.', 3, 'dấu phẩy và kết từ “còn”'], ['Vì trời mưa nên đường trơn.', 2, 'cặp kết từ “Vì … nên …”'], ['Mặt trời mọc, sương tan dần.', 2, 'dấu phẩy'],
    ['Tuy nhà nghèo nhưng Lan học rất giỏi.', 2, 'cặp kết từ “Tuy … nhưng …”'], ['Gió thổi mạnh, cây cối nghiêng ngả, mây đen kéo đến.', 3, 'dấu phẩy'], ['Nếu em chăm chỉ thì em sẽ đạt kết quả tốt.', 2, 'cặp kết từ “Nếu … thì …”'], ['Chị em đọc sách còn em làm bài tập.', 2, 'kết từ “còn”']];
  const DON = ['Những chú chim sẻ hót líu lo trên cành.', 'Sáng nay, lớp em đi tham quan.', 'Mẹ và em cùng đi chợ.', 'Bạn Hoa hát hay và múa đẹp.', 'Cánh đồng lúa chín vàng óng.', 'Ngoài vườn, hoa hồng nở rộ.'];
  function caughepQ() {
    const t = ri(0, 3), s = pick(GHEP);
    if (t === 0) return mc('Câu nào là <b>câu ghép</b>?', s[0], sample(DON, 3), 'Câu ghép do nhiều vế câu ghép lại; mỗi vế thường có đủ chủ ngữ và vị ngữ.');
    if (t === 1) { const d = pick(DON); return mc('Câu nào là <b>câu đơn</b>?', d, sample(GHEP, 3).map(x => x[0]), 'Câu đơn chỉ có một cụm chủ ngữ – vị ngữ (chủ ngữ hoặc vị ngữ có thể gồm nhiều từ ngữ).'); }
    if (t === 2) return mc(`Câu ghép “${s[0]}” có mấy vế câu?`, `${s[1]} vế`, ['1 vế', '2 vế', '3 vế', '4 vế'], `Mỗi vế có một cụm chủ ngữ – vị ngữ: câu có ${s[1]} vế.`);
    const all = ['dấu phẩy', 'cặp kết từ “Vì … nên …”', 'kết từ “còn”', 'cặp kết từ “Nếu … thì …”', 'cặp kết từ “Tuy … nhưng …”', 'dấu phẩy và kết từ “còn”'];
    return mc(`Các vế trong câu ghép “${s[0]}” được nối với nhau bằng:`, s[2][0].toUpperCase() + s[2].slice(1), all.filter(x => x !== s[2]).map(x => x[0].toUpperCase() + x.slice(1)), `Các vế câu được nối bằng ${s[2]}.`);
  }
  const DNG = [['chân', 'đôi chân của bé', ['chân bàn', 'chân núi', 'chân tường']], ['mắt', 'đôi mắt em bé', ['mắt na', 'mắt lưới', 'mắt bão']], ['đầu', 'đội mũ lên đầu', ['đầu làng', 'đầu sông', 'đầu bút']],
    ['lưỡi', 'bé thè lưỡi', ['lưỡi dao', 'lưỡi liềm', 'lưỡi cày']], ['miệng', 'miệng em bé cười', ['miệng chén', 'miệng giếng', 'miệng túi']], ['mũi', 'mũi chú hề đỏ', ['mũi tàu', 'mũi kim', 'mũi đất']],
    ['cổ', 'cổ chú hươu cao cổ', ['cổ chai', 'cổ áo', 'cổ lọ']], ['lưng', 'đấm lưng cho ông', ['lưng đồi', 'lưng ghế', 'lưng chừng núi']], ['ăn', 'cả nhà ngồi ăn cơm', ['tàu ăn hàng ở cảng', 'da ăn nắng', 'xe ăn xăng']], ['chạy', 'em chạy thi ở sân trường', ['đồng hồ chạy', 'máy chạy êm', 'chạy ăn từng bữa']]];
  function danghiaQ() {
    const s = pick(DNG);
    if (Math.random() < .5) return mc(`Cụm từ nào có từ “${s[0]}” mang <b>nghĩa gốc</b>?`, s[1], s[2], `Trong “${s[1]}”, từ “${s[0]}” mang nghĩa gốc; trong ${s[2].map(x => '“' + x + '”').join(', ')} là nghĩa chuyển.`);
    const c = pick(s[2]); return mc(`Từ “${s[0]}” trong cụm từ “${c}” được dùng theo nghĩa nào?`, 'Nghĩa chuyển', ['Nghĩa gốc', 'Từ trái nghĩa', 'Từ đồng âm'], `Nghĩa gốc của “${s[0]}” như trong “${s[1]}”. Trong “${c}”, từ “${s[0]}” mang nghĩa chuyển.`);
  }
  const LK = [['Nhà em có một con chó. Con chó ấy rất khôn.', 'lap', 'từ “con chó” được lặp lại'], ['Bác Hồ rất yêu thiếu nhi. Người luôn dành cho các cháu những tình cảm tốt đẹp.', 'thay', '“Người” thay cho “Bác Hồ”'],
    ['Trời đã tối. Tuy vậy, các bác nông dân vẫn chưa về.', 'noi', 'từ nối “Tuy vậy”'], ['Mùa đông đã đến. Vì thế, cây bàng trút hết lá.', 'noi', 'từ nối “Vì thế”'], ['Hoa phượng nở đỏ rực. Hoa phượng báo hiệu mùa hè đã về.', 'lap', 'từ “hoa phượng” được lặp lại'],
    ['Chú mèo nhà em lười lắm. Nó chỉ thích nằm ngủ.', 'thay', '“Nó” thay cho “chú mèo”'], ['Em rất thích đọc sách. Sách giúp em hiểu biết thêm nhiều điều.', 'lap', 'từ “sách” được lặp lại'], ['Bà em năm nay đã tám mươi tuổi. Cụ vẫn còn minh mẫn lắm.', 'thay', '“Cụ” thay cho “Bà em”'],
    ['Sáng nay trời mưa rất to. Nhưng chúng em vẫn đến lớp đúng giờ.', 'noi', 'từ nối “Nhưng”'], ['Cả lớp đã làm xong bài. Sau đó, cô giáo cho chúng em ra chơi.', 'noi', 'từ nối “Sau đó”'], ['Hà Nội là thủ đô của nước ta. Thủ đô có nhiều danh lam thắng cảnh.', 'thay', '“Thủ đô” thay cho “Hà Nội”']];
  const LKN = { lap: 'Lặp từ ngữ', thay: 'Thay thế từ ngữ', noi: 'Dùng từ ngữ nối' };
  function lienketQ() { const s = pick(LK); return mc(`Hai câu sau liên kết với nhau bằng cách nào? “${s[0]}”`, LKN[s[1]], Object.values(LKN).filter(x => x !== LKN[s[1]]), `${LKN[s[1]]}: ${s[2]}.`); }
  const DIEP = [['Em yêu cánh đồng, em yêu dòng sông, em yêu lũy tre làng.', 'em yêu'], ['Mưa rơi trên mái nhà, mưa rơi trên lá cây, mưa rơi trên con đường em đi học.', 'mưa rơi'], ['Nhớ sao tiếng trống trường, nhớ sao giờ ra chơi, nhớ sao những người bạn nhỏ.', 'nhớ sao'],
    ['Quê em có đồng lúa xanh, quê em có dòng sông hiền, quê em có những con người chăm chỉ.', 'quê em có'], ['Mỗi ngày em đọc một trang sách, mỗi ngày em biết thêm một điều hay.', 'mỗi ngày em'], ['Ở đâu cũng có hoa, ở đâu cũng có nắng, ở đâu cũng có tiếng cười.', 'ở đâu cũng có'], ['Cố lên, cố lên, đội bạn ơi!', 'cố lên']];
  function diepnguQ() {
    const s = pick(DIEP), t = ri(0, 2);
    if (t === 0) { const ws = s[0].replace(/[.,!]/g, '').split(' '), w = new Set(); let guard = 0; while (w.size < 3 && guard++ < 60) { const i = ri(0, ws.length - 2); const p = ws.slice(i, i + 2).join(' ').toLowerCase(); if (!p.includes(s[1]) && !s[1].includes(p)) w.add(p); } return mc(`Từ ngữ nào được lặp lại (điệp ngữ) trong câu “${s[0]}”?`, s[1], [...w], `“${s[1]}” được nhắc lại nhiều lần để nhấn mạnh.`); }
    if (t === 1) return mc('Câu nào sử dụng biện pháp <b>điệp từ, điệp ngữ</b>?', s[0], [pick(SS).t, pick(NH).t, pick(SENTS).t], `“${s[1]}” được lặp lại.`);
    return mc('Biện pháp điệp từ, điệp ngữ có tác dụng gì?', 'Nhấn mạnh ý, gây ấn tượng, tăng sức biểu cảm', ['Gọi sự vật bằng từ ngữ dùng cho người', 'Đối chiếu sự vật này với sự vật khác', 'Giúp câu văn ngắn gọn hơn'], 'Điệp từ, điệp ngữ: lặp lại một từ ngữ để nhấn mạnh, gây ấn tượng.');
  }

  /* ================= RIÊNG LỚP 2, 4 ================= */
  const ABC = 'a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y'.split(' ');
  const NAMES = ['An', 'Bình', 'Chi', 'Dũng', 'Đào', 'Giang', 'Hà', 'Khánh', 'Lan', 'Minh', 'Nam', 'Oanh', 'Phúc', 'Quân', 'Sơn', 'Tú', 'Uyên', 'Vy', 'Xuân', 'Yến'];
  function abcQ() {
    const t = ri(0, 2);
    if (t === 2) { const i = ri(0, ABC.length - 2); return mc(`Trong bảng chữ cái, chữ nào đứng ngay sau chữ <b>${ABC[i]}</b>?`, ABC[i + 1], sample(ABC.filter((x, j) => j !== i && j !== i + 1), 3), `Thứ tự: …${ABC.slice(Math.max(0, i - 1), i + 3).join(', ')}…`); }
    const set = sample(NAMES, 4), sorted = [...set].sort((a, b) => NAMES.indexOf(a) - NAMES.indexOf(b));
    if (t === 0) return mc(`Xếp tên theo bảng chữ cái, bạn nào đứng <b>đầu tiên</b>: ${set.join(', ')}?`, sorted[0], sorted.slice(1), `Thứ tự đúng: ${sorted.join(', ')}.`);
    return mc(`Xếp tên theo bảng chữ cái, bạn nào đứng <b>cuối cùng</b>: ${set.join(', ')}?`, sorted[3], sorted.slice(0, 3), `Thứ tự đúng: ${sorted.join(', ')}.`);
  }
  const PHAY = ['Mẹ mua cam, táo và chuối.', 'Lan, Mai và Hà là bạn thân.', 'Em quét nhà, rửa bát giúp mẹ.', 'Vườn hoa có hoa hồng, hoa cúc và hoa huệ.', 'Trong cặp em có sách, vở và bút.', 'Chú mèo nhà em nhanh nhẹn, đáng yêu.', 'Bạn Nam học giỏi, hát hay.', 'Sân trường rộng rãi, sạch sẽ.'];
  function dau2Q() {
    if (Math.random() < .4) {
      const s = pick(PHAY), w = s.replace('.', '').split(' '), c = s.indexOf(','), bare = s.replace(',', '');
      const at = i => w.map((x, j) => (j === i ? x + ',' : x)).join(' ') + '.';
      const good = s.slice(0, c).split(' ').length - 1, bad = sample(w.map((x, i) => i).filter(i => i !== good && i < w.length - 1 && w[i + 1] !== 'và'), 3);
      return mc(`Câu nào đặt dấu phẩy <b>đúng</b>? “${bare}”`, s, bad.map(at), 'Dấu phẩy ngăn cách các từ ngữ cùng loại (cùng chỉ người, vật, hoạt động, đặc điểm).');
    }
    const k = pick(['ke', 'hoi', 'cam']), s = pick(CAU[k]), m = s.slice(-1), names = { '.': 'dấu chấm (.)', '?': 'dấu chấm hỏi (?)', '!': 'dấu chấm than (!)' };
    return mc(`Chọn dấu câu đặt ở cuối câu: “${s.slice(0, -1)} …”`, names[m], Object.values(names).filter(x => x !== names[m]).concat(['dấu phẩy (,)']), CAUX[k]);
  }
  const DTR = [['bạn học sinh', 'Nguyễn Ngọc Mai'], ['dòng sông', 'Hương Giang'], ['thành phố', 'Đà Nẵng'], ['ngọn núi', 'Phan Xi Păng'], ['vị anh hùng', 'Trần Quốc Toản'], ['nhà thơ', 'Trần Đăng Khoa'], ['con sông', 'Cửu Long'], ['hòn đảo', 'Phú Quốc'], ['thủ đô', 'Hà Nội'], ['hồ nước', 'Ba Bể'], ['nhà bác học', 'Lê Quý Đôn'], ['bãi biển', 'Sầm Sơn']];
  function dtriengQ() {
    const t = ri(0, 2), [c, r] = pick(DTR), others = sample(DTR.filter(x => x[1] !== r), 3);
    if (t === 0) return mc('Từ nào là <b>danh từ riêng</b>?', r, others.map(x => x[0]), `“${r}” là tên riêng của một người, một nơi nên là danh từ riêng và được viết hoa.`);
    if (t === 1) return mc('Từ nào là <b>danh từ chung</b>?', c, others.map(x => x[1]), `“${c}” là tên chung của một loại người, vật.`);
    return mc(`Trong cụm từ “${c} ${r}”, danh từ riêng là:`, r, [c, c.split(' ')[0], c.split(' ').slice(-1)[0]], `“${r}” là tên riêng, viết hoa; “${c}” là danh từ chung.`);
  }
  function cnvnQ() {
    const s = pick(SENTS), cn = Math.random() < .5, c = cn ? s.cn : s.vn, words = s.t.replace('.', '').split(' ');
    return mc(`${cn ? 'Chủ ngữ' : 'Vị ngữ'} của câu “${s.t}” là:`, c, [cn ? s.vn : s.cn, words.slice(0, 2).join(' '), words.slice(-2).join(' '), words.slice(1, 3).join(' ')], 'Chủ ngữ trả lời câu hỏi Ai? Cái gì? Con gì?; vị ngữ trả lời câu hỏi Làm gì? Thế nào? Là gì?');
  }

  /* ================= ĐỌC HIỂU (đoạn văn PandaSchool tự viết) ================= */
  const R = (t, qs) => ({ t, qs });
  const RD = {
    2: {
      lonlen: [
        R('Sáng nay, Bi tự dậy sớm mà không cần mẹ gọi. Bi gấp chăn gọn gàng rồi đi đánh răng, rửa mặt. Mẹ ngạc nhiên lắm. Bi cười: “Con lên lớp Hai rồi mà mẹ!”.', [
          ['Ai gọi Bi dậy?', 'Không ai, Bi tự dậy', ['Mẹ', 'Bố', 'Bà']], ['Dậy rồi, việc đầu tiên Bi làm là gì?', 'Gấp chăn', ['Ăn sáng', 'Đi học', 'Xem ti vi']], ['Bi nói mình đã lên lớp mấy?', 'Lớp Hai', ['Lớp Một', 'Lớp Ba', 'Lớp Bốn']], ['Từ nào chỉ đặc điểm trong bài?', 'gọn gàng', ['gấp', 'chăn', 'đánh răng']]])],
      dihoc: [
        R('Giờ ra chơi, sân trường thật vui. Các bạn gái nhảy dây dưới gốc phượng. Các bạn trai đá cầu ở giữa sân. Riêng Na ngồi trên ghế đá đọc truyện. Trống vào lớp vang lên, ai cũng nhanh chân xếp hàng.', [
          ['Các bạn gái chơi gì?', 'Nhảy dây', ['Đá cầu', 'Đọc truyện', 'Kéo co']], ['Na làm gì trong giờ ra chơi?', 'Đọc truyện', ['Nhảy dây', 'Đá cầu', 'Vẽ tranh']], ['Nghe trống, các bạn làm gì?', 'Nhanh chân xếp hàng', ['Chạy ra cổng', 'Tiếp tục chơi', 'Ngồi trên ghế đá']], ['Từ nào chỉ sự vật?', 'ghế đá', ['nhảy', 'vui', 'đọc']]])],
      tuoitho: [
        R('Chiều nay, Tí và Tôm làm thuyền giấy. Tí gấp chiếc thuyền màu đỏ, Tôm gấp chiếc màu xanh. Hai bạn thả thuyền xuống chậu nước rồi thổi nhẹ. Thuyền của Tôm chạy nhanh hơn. Tí vỗ tay khen bạn.', [
          ['Hai bạn làm đồ chơi gì?', 'Thuyền giấy', ['Diều giấy', 'Đèn ông sao', 'Máy bay giấy']], ['Thuyền của Tí màu gì?', 'Màu đỏ', ['Màu xanh', 'Màu vàng', 'Màu trắng']], ['Thuyền của ai chạy nhanh hơn?', 'Tôm', ['Tí', 'Cả hai bằng nhau', 'Không thuyền nào chạy']], ['Tí vỗ tay khen bạn cho thấy Tí là người thế nào?', 'Biết vui cùng bạn', ['Hay giận dỗi', 'Thích ganh tị', 'Nhút nhát']]])],
      giadinh: [
        R('Bà ngoại bị đau lưng. Bé Mi lấy chiếc gối mềm kê cho bà. Mi rót một cốc nước ấm, hai tay bưng mời bà. Bà xoa đầu Mi và khen: “Cháu bà ngoan quá!”. Mi thấy trong lòng vui như có hoa nở.', [
          ['Bà ngoại bị làm sao?', 'Đau lưng', ['Đau răng', 'Đau chân', 'Bị ho']], ['Mi mời bà uống gì?', 'Nước ấm', ['Nước cam', 'Sữa nóng', 'Nước chè']], ['Bà khen Mi thế nào?', 'Cháu bà ngoan quá!', ['Cháu bà giỏi quá!', 'Cháu bà xinh quá!', 'Cháu bà lớn quá!']], ['Việc làm của Mi thể hiện điều gì?', 'Biết quan tâm, chăm sóc bà', ['Thích được khen', 'Thích uống nước', 'Muốn đi chơi']]])],
      vedep: [
        R('Mùa xuân đã về trên khu vườn nhỏ. Cây đào nở hoa hồng thắm. Cây quất trĩu quả vàng. Mấy chú chim sâu chuyền từ cành này sang cành khác, hót líu lo. Cả khu vườn như khoác áo mới.', [
          ['Khu vườn đang vào mùa nào?', 'Mùa xuân', ['Mùa hè', 'Mùa thu', 'Mùa đông']], ['Cây đào nở hoa màu gì?', 'Hồng thắm', ['Vàng', 'Trắng', 'Tím']], ['Chim sâu làm gì?', 'Chuyền cành và hót líu lo', ['Ngủ trong tổ', 'Bay đi xa', 'Ăn quả quất']], ['Từ nào tả tiếng chim?', 'líu lo', ['thắm', 'trĩu', 'nhỏ']]])],
      hanhtinh: [
        R('Một chú rùa con bị mắc vào túi ni lông trên bãi biển. Bạn Sóc nhìn thấy liền gỡ túi ra cho rùa. Sau đó, Sóc nhặt chiếc túi bỏ vào thùng rác. Rùa con chậm rãi bò về phía biển, như muốn nói lời cảm ơn.', [
          ['Rùa con bị mắc vào đâu?', 'Túi ni lông', ['Tấm lưới', 'Sợi dây', 'Cành cây']], ['Ai đã giúp rùa?', 'Bạn Sóc', ['Bạn Thỏ', 'Chú bộ đội', 'Bác ngư dân']], ['Sóc làm gì với chiếc túi?', 'Bỏ vào thùng rác', ['Vứt xuống biển', 'Mang về chơi', 'Chôn dưới cát']], ['Bài đọc khuyên em điều gì?', 'Không vứt rác bừa bãi', ['Không ra biển', 'Nuôi rùa trong nhà', 'Dùng nhiều túi ni lông']]])],
      giaotiep: [
        R('Bố của Lam đi công tác xa. Tối nào Lam cũng gọi điện cho bố. Lam kể chuyện ở lớp, khoe được cô khen. Bố dặn Lam ngủ sớm và nghe lời mẹ. Tắt máy rồi, Lam vẫn còn nhớ giọng nói ấm áp của bố.', [
          ['Bố của Lam đang ở đâu?', 'Đi công tác xa', ['Ở cơ quan gần nhà', 'Ở quê', 'Ở trường']], ['Lam liên lạc với bố bằng cách nào?', 'Gọi điện', ['Viết thư', 'Gửi bưu thiếp', 'Gửi quà']], ['Bố dặn Lam điều gì?', 'Ngủ sớm và nghe lời mẹ', ['Ăn nhiều rau', 'Học thuộc bài', 'Trông em']], ['Giọng nói của bố thế nào?', 'Ấm áp', ['Lạnh lùng', 'Ồn ào', 'Nhỏ xíu']]])],
      connguoi: [
        R('Sáng sớm, khi mọi người còn ngủ, cô lao công đã cầm chổi quét đường. Mùa hè nóng bức, mùa đông giá rét, cô vẫn làm việc chăm chỉ. Nhờ có cô, đường phố lúc nào cũng sạch đẹp. Em không vứt rác ra đường để cô đỡ vất vả.', [
          ['Cô lao công làm việc gì?', 'Quét đường', ['Bán hàng', 'Trồng rau', 'Lái xe']], ['Cô làm việc vào lúc nào?', 'Sáng sớm', ['Giữa trưa', 'Buổi chiều', 'Nửa đêm']], ['Nhờ có cô, đường phố thế nào?', 'Sạch đẹp', ['Đông vui', 'Rộng hơn', 'Nhiều cây']], ['Bạn nhỏ làm gì để cô đỡ vất vả?', 'Không vứt rác ra đường', ['Mang chổi cho cô', 'Dậy sớm cùng cô', 'Tặng hoa cho cô']]])],
      quehuong: [
        R('Quê em có con đê dài chạy dọc bờ sông. Chiều chiều, đàn trâu thong thả gặm cỏ trên đê. Xa xa, cánh đồng lúa chín vàng như tấm thảm. Gió đưa hương lúa thơm ngát. Em rất yêu quê hương mình.', [
          ['Con đê chạy dọc theo đâu?', 'Bờ sông', ['Bờ biển', 'Chân núi', 'Phố chợ']], ['Đàn trâu làm gì trên đê?', 'Thong thả gặm cỏ', ['Kéo cày', 'Tắm mát', 'Ngủ say']], ['Cánh đồng lúa chín được ví với gì?', 'Tấm thảm', ['Dải lụa', 'Chiếc gương', 'Biển xanh']], ['Từ “thơm ngát” tả cái gì?', 'Hương lúa', ['Con đê', 'Đàn trâu', 'Dòng sông']]])],
    },
    4: {
      moinguoi: [
        R('Lớp 4B chuẩn bị biểu diễn văn nghệ. Hằng hát hay nên nhận phần đơn ca. Khôi nhút nhát, không dám lên sân khấu, nhưng vẽ rất đẹp nên xin được làm phông nền. Đến ngày diễn, bức phông có dòng sông và cánh diều của Khôi khiến cả hội trường trầm trồ. Cô giáo nói: “Mỗi người một vẻ, ai cũng có thể tỏa sáng theo cách của mình.”', [
          ['Vì sao Hằng nhận phần đơn ca?', 'Vì Hằng hát hay', ['Vì Hằng vẽ đẹp', 'Vì không ai nhận', 'Vì Hằng là lớp trưởng']], ['Khôi đã đóng góp bằng cách nào?', 'Làm phông nền', ['Hát đơn ca', 'Đánh đàn', 'Dẫn chương trình']], ['Từ “trầm trồ” cho thấy mọi người cảm thấy thế nào?', 'Thán phục, khen ngợi', ['Buồn chán', 'Lo lắng', 'Tức giận']], ['Lời cô giáo muốn nói điều gì?', 'Mỗi người đều có điểm mạnh riêng', ['Ai cũng phải hát', 'Chỉ người vẽ đẹp mới giỏi', 'Không nên biểu diễn']], ['Trong câu “Khôi nhút nhát”, từ “nhút nhát” là:', 'tính từ', ['danh từ', 'động từ', 'danh từ riêng']]])],
      trainghiem: [
        R('Hè năm ngoái, Phong theo ông đi câu cá ở đầm sen. Lúc đầu, cứ thấy phao động đậy là Phong giật cần ngay, nên chẳng được con nào. Ông cười, bảo cậu phải chờ cho phao chìm hẳn. Phong nín thở ngồi đợi. Một lúc sau, cậu kéo lên được con cá rô béo tròn. Phong hiểu rằng nhiều việc muốn thành công thì phải biết kiên nhẫn.', [
          ['Phong đi câu cá ở đâu?', 'Ở đầm sen', ['Ở bờ biển', 'Ở suối trên núi', 'Ở bể cá']], ['Vì sao lúc đầu Phong không câu được cá?', 'Vì giật cần quá sớm', ['Vì không có mồi', 'Vì trời mưa', 'Vì cần bị gãy']], ['Ông khuyên Phong điều gì?', 'Chờ phao chìm hẳn', ['Giật cần thật nhanh', 'Đổi chỗ ngồi', 'Đi về nhà']], ['Phong rút ra bài học gì?', 'Phải biết kiên nhẫn', ['Câu cá rất dễ', 'Không nên nghe ai', 'Làm gì cũng phải thật nhanh']], ['“Một lúc sau” trong câu là:', 'trạng ngữ chỉ thời gian', ['chủ ngữ', 'vị ngữ', 'trạng ngữ chỉ nơi chốn']]])],
      sangtao: [
        R('An muốn tặng bà một món quà nhưng không có tiền. Cậu nghĩ ra cách làm một chiếc hộp đựng kim chỉ từ vỏ hộp bánh cũ. An dán giấy màu bên ngoài, chia bên trong thành từng ngăn nhỏ. Cậu làm đi làm lại ba lần mới vừa ý. Nhận quà, bà ngắm mãi rồi bảo đó là chiếc hộp đẹp nhất bà từng có.', [
          ['An làm chiếc hộp từ vật gì?', 'Vỏ hộp bánh cũ', ['Gỗ', 'Đất sét', 'Vỏ chai nhựa']], ['Chiếc hộp dùng để làm gì?', 'Đựng kim chỉ', ['Đựng bút', 'Đựng bánh', 'Đựng tiền']], ['Chi tiết nào cho thấy An rất cẩn thận, kiên trì?', 'Làm đi làm lại ba lần mới vừa ý', ['Không có tiền', 'Dán giấy màu', 'Tặng quà cho bà']], ['Vì sao bà cho là chiếc hộp đẹp nhất?', 'Vì cháu tự làm với tất cả tình cảm', ['Vì hộp rất đắt', 'Vì hộp mua ở xa', 'Vì hộp đựng bánh ngon']], ['Từ nào là động từ?', 'ngắm', ['hộp', 'đẹp', 'nhỏ']]])],
      uocmo: [
        R('Từ bé, Vân đã thích ngắm bầu trời đêm. Bạn ghi vào cuốn sổ tay hình dạng của Mặt Trăng mỗi tối. Ước mơ của Vân là trở thành nhà thiên văn học. Bạn bè bảo ước mơ ấy xa vời quá. Vân chỉ mỉm cười, vì bạn biết mỗi trang sổ hôm nay là một bước nhỏ đến gần những vì sao.', [
          ['Vân thích làm gì từ bé?', 'Ngắm bầu trời đêm', ['Trồng hoa', 'Nuôi cá', 'Đá cầu']], ['Vân ghi gì vào sổ tay?', 'Hình dạng của Mặt Trăng mỗi tối', ['Số điểm mỗi ngày', 'Tên các bạn', 'Công thức nấu ăn']], ['Vân ước mơ làm nghề gì?', 'Nhà thiên văn học', ['Phi công', 'Họa sĩ', 'Bác sĩ']], ['Từ “xa vời” có nghĩa gần với từ nào?', 'viển vông', ['gần gũi', 'dễ dàng', 'chắc chắn']], ['Bài đọc muốn nói điều gì?', 'Kiên trì từng bước thì sẽ đến gần ước mơ', ['Không nên ước mơ lớn', 'Chỉ cần ước là được', 'Ước mơ phải giống bạn bè']]])],
      yeuthuong: [
        R('Đầu xóm có cụ Bảy sống một mình. Trận bão vừa qua làm mái nhà cụ bị tốc mấy tấm tôn. Sáng hôm sau, bố của Tú sang lợp lại mái, còn Tú cùng các bạn quét dọn sân vườn. Mẹ Tú nấu một nồi cháo nóng mang sang. Cụ rơm rớm nước mắt, nắm tay mọi người mãi không rời.', [
          ['Chuyện gì đã xảy ra với nhà cụ Bảy?', 'Mái nhà bị tốc vì bão', ['Nhà bị ngập', 'Vườn bị cháy', 'Cổng bị đổ']], ['Ai đã lợp lại mái nhà?', 'Bố của Tú', ['Tú', 'Mẹ của Tú', 'Cụ Bảy']], ['Mẹ Tú mang sang món gì?', 'Cháo nóng', ['Cơm nắm', 'Bánh mì', 'Canh cá']], ['Vì sao cụ Bảy rơm rớm nước mắt?', 'Vì cảm động trước tình làng nghĩa xóm', ['Vì bị đau chân', 'Vì giận bọn trẻ', 'Vì mất đồ']], ['Thành ngữ, tục ngữ nào hợp với câu chuyện?', 'Lá lành đùm lá rách', ['Đèn nhà ai nhà nấy rạng', 'Nước đổ lá khoai', 'Ếch ngồi đáy giếng']]])],
      nhonguon: [
        R('Ngày 27 tháng 7, trường em đến thắp hương ở nghĩa trang liệt sĩ. Chúng em nhổ cỏ, lau từng tấm bia và đặt lên mộ những bông cúc vàng. Cô giáo kể rằng nhiều chú bộ đội nằm đây khi mới mười tám, đôi mươi. Cả đoàn đứng lặng. Trên đường về, không ai nói to, ai cũng tự hứa sẽ học tập thật tốt.', [
          ['Trường em đến nghĩa trang vào ngày nào?', 'Ngày 27 tháng 7', ['Ngày 20 tháng 11', 'Ngày 2 tháng 9', 'Ngày 1 tháng 6']], ['Các bạn đặt hoa gì lên mộ?', 'Hoa cúc vàng', ['Hoa hồng đỏ', 'Hoa sen', 'Hoa ly']], ['Vì sao cả đoàn đứng lặng?', 'Vì xúc động và biết ơn các liệt sĩ', ['Vì mệt', 'Vì trời nắng', 'Vì sợ cô mắng']], ['Việc làm trong bài thể hiện đạo lí nào?', 'Uống nước nhớ nguồn', ['Học thầy không tày học bạn', 'Đi một ngày đàng, học một sàng khôn', 'Tốt gỗ hơn tốt nước sơn']], ['Dấu phẩy trong “mười tám, đôi mươi” dùng để:', 'ngăn cách các từ ngữ cùng loại', ['kết thúc câu', 'báo hiệu lời nói', 'đánh dấu tên tác phẩm']]])],
      quetoi: [
        R('Làng tôi nằm bên chân núi. Sáng sớm, mây trắng quấn quanh đỉnh như chiếc khăn lụa. Những nương chè xanh mướt xếp thành từng bậc. Các bà, các chị đeo gùi đi hái chè, tiếng cười nói râm ran cả sườn đồi. Đi đâu xa, tôi cũng nhớ mùi chè mới sao thơm ngào ngạt.', [
          ['Làng của tác giả nằm ở đâu?', 'Bên chân núi', ['Ven biển', 'Giữa phố', 'Trên đảo']], ['Mây trắng được so sánh với gì?', 'Chiếc khăn lụa', ['Bông tuyết', 'Đàn cừu', 'Làn khói']], ['Các bà, các chị đi làm gì?', 'Hái chè', ['Gặt lúa', 'Kiếm củi', 'Bắt cá']], ['Đi xa, tác giả nhớ điều gì?', 'Mùi chè mới sao thơm ngào ngạt', ['Tiếng còi xe', 'Vị muối biển', 'Ánh đèn phố']], ['Từ nào tả màu sắc của nương chè?', 'xanh mướt', ['râm ran', 'ngào ngạt', 'trắng']]])],
      binhyen: [
        R('Hai bạn Gia và Bảo cùng muốn làm nhóm trưởng. Lúc đầu, hai bạn cãi nhau, không ai chịu nhường ai. Bạn Thư đề nghị mỗi người nói xem mình làm được việc gì rồi cả nhóm bỏ phiếu. Gia được chọn, còn Bảo nhận phần trình bày vì bạn nói rõ ràng. Cuối cùng, bài của nhóm được cô khen.', [
          ['Gia và Bảo cãi nhau vì điều gì?', 'Cùng muốn làm nhóm trưởng', ['Tranh nhau quyển sách', 'Tranh chỗ ngồi', 'Chia quà không đều']], ['Ai đưa ra cách giải quyết?', 'Bạn Thư', ['Cô giáo', 'Bạn Gia', 'Bạn Bảo']], ['Bảo nhận phần việc gì?', 'Trình bày', ['Vẽ tranh', 'Ghi chép', 'Làm nhóm trưởng']], ['Bài học rút ra là gì?', 'Bình tĩnh bàn bạc thì mâu thuẫn được giải quyết', ['Ai nói to hơn thì thắng', 'Không nên làm việc nhóm', 'Phải luôn giành phần hơn']], ['“Cuối cùng” trong câu cuối là:', 'trạng ngữ chỉ thời gian', ['chủ ngữ', 'vị ngữ', 'danh từ riêng']]])],
    },
    3: {
      traiNghiem: [
        R('Cuối tuần, lớp 3A đi cắm trại ở bãi cỏ ven hồ. Các bạn chia nhau dựng lều, nhặt cành khô và trải bạt. Minh được giao việc thổi bóng bay để trang trí. Chiều xuống, cô giáo tổ chức trò chơi kéo co, tiếng hò reo vang cả mặt hồ. Tối đến, cả lớp quây quần bên đống lửa trại, cùng hát những bài ca quen thuộc. Minh thầm nghĩ: “Đây là chuyến đi vui nhất của mình!”.', [
          ['Lớp 3A cắm trại ở đâu?', 'Ở bãi cỏ ven hồ', ['Ở sân trường', 'Trên núi cao', 'Ở công viên']], ['Minh được giao việc gì?', 'Thổi bóng bay để trang trí', ['Dựng lều', 'Nhặt cành khô', 'Nấu ăn']],
          ['Buổi tối, cả lớp làm gì?', 'Quây quần bên đống lửa trại, cùng hát', ['Chơi kéo co', 'Đi ngủ sớm', 'Đi dạo quanh hồ']], ['Câu nói của Minh cho thấy bạn cảm thấy thế nào?', 'Rất vui, thích thú', ['Mệt mỏi', 'Buồn bã', 'Sợ hãi']],
          ['Trong câu “Các bạn chia nhau dựng lều”, từ chỉ hoạt động là:', 'dựng', ['lều', 'các bạn', 'nhau']]]),
        R('Mùa hè này, bố dạy Na tập bơi ở bể bơi gần nhà. Lúc đầu, Na sợ lắm, cứ bám chặt lấy thành bể. Bố nhẹ nhàng nói: “Con cứ thả lỏng người, bố ở ngay đây.”. Na hít một hơi thật sâu rồi đạp chân. Đến ngày thứ ba, Na đã bơi được mấy mét. Na sung sướng reo lên, nước bắn tung tóe.', [
          ['Ai dạy Na tập bơi?', 'Bố', ['Mẹ', 'Thầy giáo', 'Anh trai']], ['Lúc đầu Na thế nào?', 'Sợ, bám chặt lấy thành bể', ['Bơi rất giỏi', 'Nhảy ngay xuống nước', 'Khóc đòi về']],
          ['Bố khuyên Na điều gì?', 'Thả lỏng người', ['Bơi thật nhanh', 'Nín thở thật lâu', 'Đứng yên một chỗ']], ['Đến ngày thứ mấy thì Na đã tự bơi được?', 'Ngày thứ ba', ['Ngày đầu tiên', 'Ngày thứ hai', 'Ngày thứ năm']],
          ['Từ nào trong bài có nghĩa giống với “vui mừng”?', 'sung sướng', ['nhẹ nhàng', 'thả lỏng', 'bám chặt']]])],
      truong: [
        R('Góc thư viện của lớp em nằm cạnh cửa sổ. Trên giá có đủ loại sách: truyện cổ tích, sách khoa học và những cuốn truyện tranh nhiều màu. Sách do các bạn mang từ nhà đến góp. Bạn Lan làm thủ thư, ghi chép cẩn thận ai mượn cuốn nào. Giờ ra chơi, nhiều bạn ngồi đọc say sưa. Nhờ có góc thư viện, cả lớp ai cũng thích đọc sách hơn.', [
          ['Góc thư viện của lớp nằm ở đâu?', 'Cạnh cửa sổ', ['Cạnh bảng đen', 'Ngoài hành lang', 'Dưới gốc cây']], ['Sách trong góc thư viện ở đâu mà có?', 'Các bạn mang từ nhà đến góp', ['Cô giáo mua', 'Nhà trường tặng', 'Mượn của lớp bên']],
          ['Ai làm thủ thư?', 'Bạn Lan', ['Cô giáo', 'Bạn Minh', 'Lớp trưởng']], ['Từ “say sưa” trong bài có nghĩa là gì?', 'Tập trung, thích thú đến quên cả xung quanh', ['Buồn ngủ', 'Vội vàng', 'Ồn ào']],
          ['Nhờ có góc thư viện, điều gì đã thay đổi?', 'Cả lớp thích đọc sách hơn', ['Lớp học rộng hơn', 'Các bạn ít ra chơi', 'Lớp được thêm bàn ghế']]]),
        R('Năm nay lớp em có cô giáo mới. Cô có mái tóc dài và giọng nói ấm áp như nắng sớm. Ngày đầu tiên, cô mang đến một chậu hoa nhỏ đặt trên bàn. Cô bảo: “Mỗi ngày các con chăm một chút, hoa sẽ nở thật đẹp.”. Thế là cả lớp thay nhau tưới nước, nhổ cỏ cho chậu hoa. Một tháng sau, những bông hoa đầu tiên đã hé nở.', [
          ['Giọng nói của cô được so sánh với gì?', 'Nắng sớm', ['Tiếng chim', 'Dòng suối', 'Gió mát']], ['Ngày đầu tiên cô mang gì đến lớp?', 'Một chậu hoa nhỏ', ['Một hộp bút', 'Một quyển truyện', 'Một bức tranh']],
          ['Cả lớp đã làm gì cho chậu hoa?', 'Thay nhau tưới nước, nhổ cỏ', ['Mang về nhà', 'Đặt ngoài sân', 'Tặng lớp bên']], ['Lời cô dặn muốn nói với các bạn điều gì?', 'Chăm chỉ mỗi ngày sẽ có kết quả tốt', ['Hoa rất dễ trồng', 'Phải tưới thật nhiều nước', 'Không được chạm vào hoa']],
          ['Từ so sánh trong câu “giọng nói ấm áp như nắng sớm” là:', 'như', ['ấm áp', 'giọng nói', 'nắng']]])],
      giadinh: [
        R('Tối nào, cả nhà em cũng quây quần bên mâm cơm. Bố kể chuyện ở cơ quan, mẹ hỏi han hai chị em về bài vở. Bà gắp cho em miếng cá ngon nhất. Em cũng gắp lại cho bà miếng trứng mềm vì bà đã yếu răng. Ăn xong, chị rửa bát, em lau bàn, bố mẹ pha ấm trà nóng. Căn bếp nhỏ lúc nào cũng rộn tiếng cười.', [
          ['Trong bữa cơm, mẹ làm gì?', 'Hỏi han hai chị em về bài vở', ['Kể chuyện ở cơ quan', 'Rửa bát', 'Pha trà']], ['Vì sao em gắp miếng trứng mềm cho bà?', 'Vì bà đã yếu răng', ['Vì bà thích trứng', 'Vì hết cá', 'Vì mẹ bảo']],
          ['Ăn xong, em làm việc gì?', 'Lau bàn', ['Rửa bát', 'Pha trà', 'Quét nhà']], ['Bài văn nói lên điều gì?', 'Tình cảm ấm áp trong gia đình', ['Cách nấu một bữa cơm', 'Công việc ở cơ quan của bố', 'Một ngày đi học']],
          ['Từ “quây quần” có nghĩa là gì?', 'Tụ họp đông vui, gần gũi bên nhau', ['Đi lại vội vàng', 'Ngồi xa nhau', 'Chạy vòng quanh']]]),
        R('Ông em năm nay đã bảy mươi tuổi nhưng vẫn rất khỏe. Sáng nào ông cũng dậy sớm tập thể dục rồi ra vườn chăm cây. Ông dạy em cách bắt sâu cho cây bưởi, cách tưới nước cho luống rau. Những buổi chiều, hai ông cháu ngồi dưới gốc cây, ông kể chuyện ngày xưa. Em yêu ông lắm và mong ông sống thật lâu.', [
          ['Ông em năm nay bao nhiêu tuổi?', 'Bảy mươi tuổi', ['Sáu mươi tuổi', 'Tám mươi tuổi', 'Năm mươi tuổi']], ['Sáng nào ông cũng làm gì?', 'Tập thể dục rồi ra vườn chăm cây', ['Đọc báo', 'Đi chợ', 'Đưa em đi học']],
          ['Buổi chiều, hai ông cháu làm gì?', 'Ngồi dưới gốc cây, ông kể chuyện ngày xưa', ['Đi câu cá', 'Đá bóng', 'Xem ti vi']], ['Từ trái nghĩa với “khỏe” là:', 'yếu', ['mạnh', 'to', 'cao']]])],
      congdong: [
        R('Sáng chủ nhật, cả khu phố em tổ chức trồng cây. Người lớn đào hố, trẻ em xách nước. Bác tổ trưởng chia cho mỗi nhà một cây sấu non. Nhà em trồng cây ngay trước cổng. Bố nói: “Vài năm nữa, cây sẽ tỏa bóng mát cho cả xóm.”. Ai cũng mồ hôi nhễ nhại nhưng miệng vẫn cười tươi.', [
          ['Khu phố tổ chức hoạt động gì?', 'Trồng cây', ['Dọn rác', 'Văn nghệ', 'Đá bóng']], ['Trẻ em làm việc gì?', 'Xách nước', ['Đào hố', 'Chia cây', 'Nấu cơm']],
          ['Mỗi nhà được chia cây gì?', 'Cây sấu', ['Cây bàng', 'Cây phượng', 'Cây xoài']], ['Câu cuối bài cho thấy mọi người thế nào?', 'Mệt nhưng rất vui vẻ, hăng hái', ['Buồn bã', 'Lười biếng', 'Cãi nhau']],
          ['Hoạt động trồng cây thể hiện điều gì?', 'Mọi người cùng chung tay làm đẹp nơi ở', ['Mỗi nhà làm một việc riêng', 'Chỉ người lớn mới làm việc', 'Trẻ em không cần giúp']]]),
        R('Trường em có bác bảo vệ tên là Tư. Sáng nào bác cũng mở cổng từ rất sớm. Trời mưa, bác cầm ô đưa các bạn nhỏ từ cổng vào lớp. Có lần, một bạn lớp Một bị lạc mẹ, bác dắt bạn vào phòng bảo vệ, rót nước cho bạn uống rồi gọi điện cho gia đình. Chúng em ai cũng quý mến bác.', [
          ['Bác bảo vệ tên là gì?', 'Bác Tư', ['Bác Ba', 'Bác Năm', 'Bác Sáu']], ['Trời mưa, bác làm gì?', 'Cầm ô đưa các bạn nhỏ vào lớp', ['Đóng cổng trường', 'Cho các bạn về nhà', 'Ngồi trong phòng']],
          ['Khi một bạn lớp Một bị lạc mẹ, bác đã làm gì?', 'Dắt bạn vào phòng, rót nước và gọi điện cho gia đình', ['Đưa bạn về lớp', 'Bảo bạn tự đi tìm mẹ', 'Đưa bạn ra công an']], ['Từ ngữ nào nói lên tình cảm của các bạn nhỏ với bác?', 'quý mến', ['sợ hãi', 'xa lạ', 'giận dỗi']]])],
      thiennhien: [
        R('Trời đang nắng chang chang bỗng tối sầm lại. Gió thổi ào ào, lá cây xoay tít. Rồi mưa rơi lộp độp, mỗi lúc một to. Những hạt mưa trắng xóa như ai đang rắc muối khắp sân. Chỉ một lát sau, mưa tạnh. Mặt trời lại ló ra, cây cối tươi xanh như vừa được tắm mát.', [
          ['Trước khi mưa, bầu trời thế nào?', 'Đang nắng bỗng tối sầm lại', ['Có cầu vồng', 'Có nhiều sao', 'Trong xanh, không gió']], ['Hạt mưa được so sánh với hình ảnh nào?', 'Ai đang rắc muối khắp sân', ['Những viên ngọc', 'Sợi chỉ bạc', 'Bông tuyết']],
          ['Từ nào tả âm thanh của mưa?', 'lộp độp', ['ào ào', 'xoay tít', 'chang chang']], ['Sau cơn mưa, cây cối thế nào?', 'Tươi xanh như vừa được tắm mát', ['Gãy đổ', 'Héo úa', 'Trụi lá']]]),
        R('Sau nhà bà ngoại có một dòng suối nhỏ. Nước suối trong veo, nhìn rõ cả những viên sỏi trắng dưới đáy. Đàn cá con bơi lượn tung tăng. Hai bên bờ, hoa dại nở vàng rực. Tiếng suối róc rách suốt ngày đêm như tiếng đàn. Mỗi lần về quê, em đều ra suối ngồi ngắm thật lâu.', [
          ['Dòng suối ở đâu?', 'Sau nhà bà ngoại', ['Trước cổng trường', 'Giữa thành phố', 'Trên đỉnh núi']], ['Nước suối thế nào?', 'Trong veo, nhìn rõ sỏi dưới đáy', ['Đục ngầu', 'Chảy xiết', 'Có màu xanh']],
          ['Tiếng suối được so sánh với gì?', 'Tiếng đàn', ['Tiếng sáo', 'Tiếng mưa', 'Tiếng chim']], ['Trong câu “Nước suối trong veo”, từ chỉ đặc điểm là:', 'trong veo', ['nước', 'suối', 'nước suối']]])],
      baihoc: [
        R('Mùa hè, kiến cần mẫn tha từng hạt thóc về tổ. Châu chấu thấy vậy thì cười: “Trời đẹp thế này, sao cậu không đi chơi?”. Kiến đáp: “Tớ phải dành dụm cho mùa đông.”. Mùa đông đến, đồng ruộng trơ trụi. Châu chấu đói lả, phải tìm đến nhà kiến xin ăn. Kiến chia cho bạn mấy hạt thóc và nói: “Từ nay cậu nhớ chăm chỉ nhé!”.', [
          ['Mùa hè, kiến làm gì?', 'Tha từng hạt thóc về tổ', ['Đi chơi', 'Ca hát', 'Ngủ suốt ngày']], ['Vì sao kiến chăm chỉ tha thóc?', 'Để dành dụm cho mùa đông', ['Để đem bán', 'Để khoe với bạn', 'Vì bị bắt làm']],
          ['Mùa đông, châu chấu thế nào?', 'Đói lả, phải đi xin ăn', ['No đủ, vui vẻ', 'Đi du lịch', 'Ở nhà ngủ']], ['Câu chuyện khuyên em điều gì?', 'Chăm chỉ và biết lo xa', ['Nên đi chơi nhiều', 'Không nên giúp bạn', 'Mùa đông rất đẹp']],
          ['Từ “cần mẫn” có nghĩa giống với từ nào?', 'chăm chỉ', ['lười biếng', 'vội vàng', 'vui vẻ']]]),
        R('Trong lúc chơi bóng trong nhà, Tí làm vỡ chiếc bình hoa của mẹ. Tí sợ quá, định giấu các mảnh vỡ dưới gầm tủ. Nhưng nghĩ một lúc, Tí quyết định kể thật với mẹ. Mẹ không mắng mà ôm Tí vào lòng: “Mẹ vui vì con đã dám nhận lỗi. Lần sau con nhớ không chơi bóng trong nhà nhé!”. Tí gật đầu, thấy lòng nhẹ nhõm hẳn.', [
          ['Tí đã làm vỡ đồ vật gì?', 'Chiếc bình hoa của mẹ', ['Cái cốc', 'Ô cửa kính', 'Chiếc đĩa']], ['Lúc đầu, Tí định làm gì?', 'Giấu các mảnh vỡ dưới gầm tủ', ['Kể ngay với mẹ', 'Dán bình lại', 'Đổ lỗi cho em']],
          ['Vì sao mẹ không mắng Tí?', 'Vì Tí đã dám nhận lỗi', ['Vì mẹ không thích bình hoa', 'Vì mẹ không biết', 'Vì bình hoa rẻ tiền']], ['Câu chuyện khuyên em điều gì?', 'Trung thực, dũng cảm nhận lỗi', ['Nên chơi bóng trong nhà', 'Giấu lỗi để khỏi bị mắng', 'Không cần xin lỗi']]])],
      datnuoc: [
        R('Ở nơi địa đầu phía bắc của Tổ quốc, trên đỉnh một ngọn núi cao, có cột cờ Lũng Cú. Lá cờ đỏ sao vàng trên đỉnh cột tung bay giữa trời mây. Đứng trên cột cờ, du khách có thể ngắm những thửa ruộng bậc thang và những bản làng nhỏ xinh. Ai đến đây cũng thấy tự hào về đất nước mình.', [
          ['Cột cờ Lũng Cú ở đâu?', 'Ở nơi địa đầu phía bắc của Tổ quốc', ['Ở mũi Cà Mau', 'Ở giữa Thủ đô', 'Trên một hòn đảo']], ['Trên đỉnh cột cờ có gì?', 'Lá cờ đỏ sao vàng', ['Một ngọn đèn', 'Một cái chuông', 'Một tổ chim']],
          ['Đứng trên cột cờ, du khách có thể ngắm gì?', 'Ruộng bậc thang và bản làng nhỏ xinh', ['Biển xanh', 'Nhà cao tầng', 'Cánh đồng muối']], ['Ai đến đây cũng có cảm xúc gì?', 'Tự hào về đất nước', ['Buồn chán', 'Sợ độ cao', 'Mệt mỏi']]]),
        R('Quê em ở miền Tây Nam Bộ, nơi có những dòng kênh xanh chằng chịt. Người dân đi lại chủ yếu bằng xuồng, ghe. Sáng sớm, chợ nổi họp ngay trên sông, thuyền nào cũng chở đầy dưa hấu, xoài, chôm chôm. Tiếng mời chào vang khắp mặt nước. Em yêu quê em, yêu cả vị ngọt của trái cây miền sông nước.', [
          ['Quê bạn nhỏ ở đâu?', 'Miền Tây Nam Bộ', ['Tây Nguyên', 'Miền núi phía Bắc', 'Thủ đô Hà Nội']], ['Người dân đi lại chủ yếu bằng gì?', 'Xuồng, ghe', ['Ô tô', 'Tàu hỏa', 'Xe ngựa']],
          ['Chợ nổi họp ở đâu?', 'Ngay trên sông', ['Trong nhà văn hóa', 'Ở sân đình', 'Trên đồi']], ['Từ “chằng chịt” có nghĩa là gì?', 'Nhiều và đan xen vào nhau', ['Thẳng tắp', 'Ít ỏi', 'Rộng lớn']]])],
      traidat: [
        R('Trên đường đi học, Bống thấy nhiều chai nhựa bị vứt bừa bên đường. Về nhà, Bống rủ em gom chai nhựa lại, rửa sạch. Hai chị em cắt chai làm thành những chậu cây nhỏ xinh, trồng rau thơm treo ngoài ban công. Mẹ khen: “Các con vừa làm đẹp nhà, vừa bảo vệ môi trường.”. Bống vui lắm, định rủ cả lớp cùng làm.', [
          ['Bống thấy gì trên đường đi học?', 'Nhiều chai nhựa bị vứt bừa bên đường', ['Một chú chó lạc', 'Một vườn hoa', 'Một cây đổ']], ['Hai chị em làm gì với chai nhựa?', 'Làm chậu trồng rau thơm', ['Đem bán', 'Vứt vào thùng rác', 'Làm đồ chơi']],
          ['Việc làm của Bống có ích gì?', 'Làm đẹp nhà và bảo vệ môi trường', ['Kiếm được tiền', 'Được nghỉ học', 'Làm vui lòng bạn bè']], ['Bống định làm gì tiếp theo?', 'Rủ cả lớp cùng làm', ['Không làm nữa', 'Giấu kín bí mật', 'Đi mua chậu mới']]]),
        R('Mỗi khi đánh răng, Bin luôn khóa vòi nước lại. Bin còn dùng nước vo gạo để tưới cây. Bin hiểu rằng nước sạch không phải là vô tận. Ở nhiều nơi, các bạn nhỏ phải đi rất xa mới lấy được một can nước. Bin tự nhủ sẽ nhắc cả nhà cùng tiết kiệm nước.', [
          ['Khi đánh răng, Bin làm gì?', 'Khóa vòi nước lại', ['Để nước chảy', 'Dùng nước nóng', 'Tắm luôn']], ['Bin dùng nước vo gạo để làm gì?', 'Tưới cây', ['Rửa mặt', 'Nấu canh', 'Lau nhà']],
          ['Vì sao cần tiết kiệm nước?', 'Vì nước sạch không phải là vô tận', ['Vì nước rất đắt', 'Vì nước làm hỏng răng', 'Vì mẹ không cho dùng']], ['Từ trái nghĩa với “tiết kiệm” là:', 'lãng phí', ['dành dụm', 'giữ gìn', 'cẩn thận']]])],
    },
    5: {
      tuoitho: [
        R('Chiều nào cũng vậy, khi nắng đã dịu, lũ trẻ chúng tôi lại kéo nhau ra bãi đê thả diều. Những cánh diều giấy do chính tay chúng tôi làm, dán bằng hồ nấu từ cơm nguội. Diều của thằng Tùng to nhất, có cả sáo tre kêu vi vu. Khi gió nổi lên, cánh diều vút cao, chao nghiêng như cánh chim. Chúng tôi ngửa cổ nhìn theo, lòng phơi phới như chính mình đang bay. Bây giờ đã lớn, mỗi lần nghe tiếng sáo diều, tôi lại thấy tuổi thơ ùa về.', [
          ['Lũ trẻ thả diều ở đâu?', 'Trên bãi đê', ['Trên sân thượng', 'Trong sân trường', 'Ngoài bãi biển']], ['Những cánh diều được dán bằng gì?', 'Hồ nấu từ cơm nguội', ['Keo mua ở chợ', 'Băng dính', 'Nhựa cây']],
          ['Câu “cánh diều vút cao, chao nghiêng như cánh chim” sử dụng biện pháp gì?', 'So sánh', ['Nhân hóa', 'Điệp ngữ', 'Liệt kê']], ['Từ đồng nghĩa với “phơi phới” trong bài là:', 'phấn chấn', ['buồn bã', 'lo lắng', 'mệt mỏi']],
          ['Đại từ “chúng tôi” trong bài chỉ ai?', 'Lũ trẻ, trong đó có người kể chuyện', ['Những cánh diều', 'Bố mẹ của tác giả', 'Thằng Tùng']]]),
        R('Ngày ấy, cả xóm chỉ có một chiếc ti vi đen trắng ở nhà bác Hai. Tối thứ bảy, lũ trẻ chúng tôi rủ nhau đến sớm, ngồi kín cả hiên nhà. Bác Hai không bao giờ phàn nàn, còn mang ra rổ khoai lang luộc cho cả bọn. Có hôm mất điện, bác thắp đèn dầu, kể cho chúng tôi nghe chuyện cổ tích. Nhiều năm trôi qua, tôi vẫn nhớ mãi mùi khoai thơm và giọng kể trầm ấm của bác.', [
          ['Cả xóm xem ti vi ở đâu?', 'Ở nhà bác Hai', ['Ở nhà văn hóa', 'Ở trường học', 'Ở nhà tác giả']], ['Bác Hai đối xử với lũ trẻ thế nào?', 'Không phàn nàn, còn mang khoai cho ăn', ['Đuổi về nhà', 'Bắt trả tiền', 'Không cho vào nhà']],
          ['Khi mất điện, bác Hai làm gì?', 'Thắp đèn dầu, kể chuyện cổ tích', ['Đi ngủ sớm', 'Cho lũ trẻ về', 'Sửa điện']], ['Từ “trầm ấm” trong bài thuộc từ loại nào?', 'Tính từ', ['Danh từ', 'Động từ', 'Đại từ']]])],
      thiennhien: [
        R('Tháng Giêng, rừng mơ phủ một màu trắng tinh khôi. Hoa mơ nở dày đặc trên những cành khẳng khiu, trông như ai vừa rắc tuyết. Sáng sớm, sương mù giăng mắc, rừng mơ ẩn hiện như một bức tranh thủy mặc. Ong bướm rủ nhau về, rì rầm suốt ngày. Đứng giữa rừng mơ, ta có cảm giác như lạc vào xứ sở thần tiên.', [
          ['Rừng mơ nở hoa vào tháng nào?', 'Tháng Giêng', ['Tháng Năm', 'Tháng Tám', 'Tháng Mười']], ['Hoa mơ được so sánh với gì?', 'Tuyết', ['Mây', 'Bông', 'Sương']],
          ['Câu “Ong bướm rủ nhau về” sử dụng biện pháp gì?', 'Nhân hóa', ['So sánh', 'Điệp ngữ', 'Nói quá']], ['Từ “khẳng khiu” có nghĩa là gì?', 'Gầy, nhỏ và trơ trụi', ['To khỏe', 'Xanh tốt', 'Mềm mại']],
          ['Từ đồng nghĩa với “tinh khôi” là:', 'tinh khiết', ['cũ kĩ', 'lấm lem', 'sặc sỡ']]]),
        R('Đêm trên biển thật yên tĩnh. Mặt trăng nhô lên khỏi rặng dừa, rải ánh vàng lấp lánh xuống mặt nước. Sóng vỗ nhẹ vào mạn thuyền, rì rầm như lời ru. Xa xa, những ngọn đèn của đoàn thuyền đánh cá lung linh như một thành phố nổi. Gió biển mát rượi, mang theo vị mặn mòi của muối.', [
          ['Mặt trăng nhô lên từ đâu?', 'Rặng dừa', ['Đỉnh núi', 'Mái nhà', 'Rặng tre']], ['Tiếng sóng được so sánh với gì?', 'Lời ru', ['Tiếng đàn', 'Tiếng trống', 'Tiếng chim']],
          ['Ánh đèn của đoàn thuyền được ví với hình ảnh nào?', 'Một thành phố nổi', ['Những vì sao', 'Đàn đom đóm', 'Ngọn hải đăng']], ['Từ “mặn mòi” thuộc từ loại nào?', 'Tính từ', ['Danh từ', 'Động từ', 'Kết từ']]])],
      hoctap: [
        R('Nhà Tâm nghèo, không có tiền mua đèn học. Tối tối, Tâm ra ngồi dưới cột đèn đầu ngõ để học bài. Có hôm gió lạnh thổi buốt, cậu vẫn chăm chú đọc từng trang sách cũ. Thấy vậy, bác tổ trưởng tặng Tâm một chiếc đèn bàn nhỏ. Từ đó, năm nào Tâm cũng là học sinh giỏi. Tâm nói: “Cháu sẽ học thật giỏi để sau này giúp đỡ những bạn nhỏ khó khăn như cháu.”', [
          ['Vì sao Tâm phải học dưới cột đèn đầu ngõ?', 'Vì nhà nghèo, không có tiền mua đèn học', ['Vì trong nhà ồn ào', 'Vì thích ngồi ngoài trời', 'Vì cột đèn gần trường']], ['Chi tiết nào cho thấy Tâm rất ham học?', 'Gió lạnh thổi buốt, cậu vẫn chăm chú đọc sách', ['Được tặng đèn bàn', 'Nhà ở gần ngõ', 'Có nhiều sách cũ']],
          ['Ai đã tặng Tâm chiếc đèn bàn?', 'Bác tổ trưởng', ['Cô giáo', 'Bố mẹ', 'Bạn cùng lớp']], ['Từ đồng nghĩa với “chăm chú” là:', 'chuyên chú', ['lơ đãng', 'hời hợt', 'vội vàng']],
          ['Kết từ “để” trong câu nói của Tâm nêu quan hệ gì?', 'Mục đích', ['Nguyên nhân', 'Tương phản', 'Điều kiện']]]),
        R('Hưởng ứng Ngày Sách và Văn hóa đọc Việt Nam, trường em tổ chức ngày hội đọc sách. Mỗi lớp trang trí một gian hàng sách thật bắt mắt. Lớp em chọn chủ đề “Khám phá thế giới”, bày những cuốn sách về vũ trụ, đại dương và các loài động vật. Các bạn còn hóa trang thành nhân vật để giới thiệu sách. Cuối buổi, gian hàng của lớp em được bình chọn là gian hàng ấn tượng nhất.', [
          ['Lớp em chọn chủ đề gì cho gian hàng?', 'Khám phá thế giới', ['Cổ tích Việt Nam', 'Thơ thiếu nhi', 'Truyện tranh']], ['Các bạn giới thiệu sách bằng cách nào?', 'Hóa trang thành nhân vật', ['Phát tờ rơi', 'Hát một bài', 'Đọc to cả cuốn sách']],
          ['Dấu ngoặc kép trong bài dùng để làm gì?', 'Đánh dấu tên chủ đề được nhắc tới', ['Đánh dấu lời nói của cô giáo', 'Kết thúc câu', 'Nối hai vế câu']], ['Kết quả cuối buổi thế nào?', 'Gian hàng của lớp được bình chọn ấn tượng nhất', ['Lớp không tham gia', 'Gian hàng bị đổ', 'Sách bị mất']]])],
      nghethuat: [
        R('Đàn bầu là nhạc cụ dân tộc độc đáo của người Việt. Đàn chỉ có một dây nhưng có thể tạo ra rất nhiều âm thanh trầm bổng. Người chơi dùng một tay gảy dây, tay kia uốn cần đàn để thay đổi cao độ. Tiếng đàn khi thì réo rắt như tiếng chim, khi thì trầm lắng như lời tâm tình. Nghe tiếng đàn bầu, ta như thấy hiện lên hình ảnh làng quê thanh bình.', [
          ['Đàn bầu có mấy dây?', 'Một dây', ['Hai dây', 'Bốn dây', 'Sáu dây']], ['Người chơi thay đổi cao độ bằng cách nào?', 'Uốn cần đàn', ['Thổi hơi', 'Gõ vào thân đàn', 'Lên dây mới']],
          ['Tiếng đàn réo rắt được so sánh với gì?', 'Tiếng chim', ['Tiếng suối', 'Tiếng trống', 'Lời tâm tình']], ['Trong từ “trầm bổng”, hai tiếng “trầm” và “bổng” có nghĩa thế nào với nhau?', 'Trái ngược nhau', ['Giống hệt nhau', 'Không liên quan', 'Cùng chỉ màu sắc']],
          ['Câu “Đàn chỉ có một dây nhưng có thể tạo ra rất nhiều âm thanh” dùng kết từ nào?', 'nhưng', ['chỉ', 'có thể', 'rất']]]),
        R('Thu rất thích vẽ. Bức tranh mới nhất của Thu vẽ cảnh chợ quê ngày Tết với những sạp hàng đầy hoa đào, hoa mai và câu đối đỏ. Thu tỉ mỉ tô từng nét, chọn từng màu. Cô giáo gửi bức tranh đi dự cuộc thi vẽ tranh thiếu nhi của thành phố. Ngày nhận giải, Thu hồi hộp đến nỗi tay run run. Bức tranh của Thu đã đạt giải Nhì.', [
          ['Bức tranh của Thu vẽ cảnh gì?', 'Chợ quê ngày Tết', ['Biển buổi sáng', 'Sân trường giờ ra chơi', 'Cánh đồng lúa']], ['Từ ngữ nào cho thấy Thu vẽ rất cẩn thận?', 'tỉ mỉ', ['hồi hộp', 'run run', 'mới nhất']],
          ['Bức tranh của Thu đạt giải gì?', 'Giải Nhì', ['Giải Nhất', 'Giải Ba', 'Giải Khuyến khích']], ['Từ “sạp hàng” thuộc từ loại nào?', 'Danh từ', ['Động từ', 'Tính từ', 'Đại từ']]])],
      cuocsong: [
        R('Đầu ngõ nhà em có cô Hạnh bán xôi. Sáng nào cô cũng dậy từ ba giờ để đồ xôi. Xôi của cô dẻo thơm, gói trong lá chuối xanh. Có những bạn nhỏ quên tiền, cô vẫn cười hiền: “Mai đưa cô cũng được.”. Mùa mưa bão năm ngoái, cô còn nấu hàng trăm suất xôi gửi tặng bà con vùng lũ. Cả xóm ai cũng quý cô.', [
          ['Cô Hạnh dậy từ mấy giờ để đồ xôi?', 'Ba giờ', ['Năm giờ', 'Sáu giờ', 'Bảy giờ']], ['Xôi của cô được gói bằng gì?', 'Lá chuối xanh', ['Túi ni lông', 'Giấy báo', 'Hộp xốp']],
          ['Việc cô nấu xôi tặng bà con vùng lũ thể hiện điều gì?', 'Tấm lòng nhân hậu, biết sẻ chia', ['Cô muốn bán được nhiều', 'Cô thích đi xa', 'Cô có quá nhiều gạo']], ['Trong câu “Mai đưa cô cũng được.”, từ “cô” được dùng để làm gì?', 'Để xưng hô (cô tự xưng)', ['Để chỉ một đồ vật', 'Để nối hai câu', 'Để chỉ thời gian']]])],
      trammien: [
        R('Mùa xuân về trên cao nguyên đá, hoa đào, hoa mận nở trắng hồng khắp các sườn núi. Những bức tường rào xếp bằng đá xám bao quanh những ngôi nhà trình tường. Phiên chợ vùng cao họp vào sáng chủ nhật, người các bản đổ về đông vui. Các cô gái mặc váy xòe sặc sỡ, các chàng trai thổi khèn, tiếng khèn vang vọng khắp núi rừng.', [
          ['Mùa xuân trên cao nguyên đá có những loài hoa nào nở?', 'Hoa đào, hoa mận', ['Hoa sen, hoa súng', 'Hoa phượng, hoa bằng lăng', 'Hoa cúc, hoa hồng']], ['Tường rào được xếp bằng gì?', 'Đá xám', ['Gạch đỏ', 'Tre nứa', 'Gỗ']],
          ['Các chàng trai làm gì trong phiên chợ?', 'Thổi khèn', ['Bán hàng', 'Đánh trống', 'Múa lân']], ['Câu “Các cô gái mặc váy xòe sặc sỡ, các chàng trai thổi khèn…” là câu gì?', 'Câu ghép', ['Câu đơn', 'Câu hỏi', 'Câu khiến']],
          ['Từ “sặc sỡ” có nghĩa là gì?', 'Có nhiều màu sắc tươi, nổi bật', ['Cũ và bạc màu', 'Một màu trắng', 'Tối và tối tăm']]]),
        R('Quê ngoại em ở một làng chài ven biển miền Trung. Mỗi sáng, thuyền về bến, bãi cát rộn ràng tiếng mua bán. Cá thu, cá ngừ, mực tươi còn lấp lánh ánh bạc. Bà ngoại thường làm món cá kho thơm lừng. Mỗi lần ăn, em lại thấy vị mặn mòi của biển, vị ngọt ngào của tình bà cháu.', [
          ['Quê ngoại của bạn nhỏ ở đâu?', 'Làng chài ven biển miền Trung', ['Vùng núi phía Bắc', 'Đồng bằng sông Cửu Long', 'Cao nguyên đá']], ['Buổi sáng, bãi cát thế nào?', 'Rộn ràng tiếng mua bán', ['Vắng vẻ', 'Im lặng', 'Ngập nước']],
          ['Cụm từ “vị ngọt ngào của tình bà cháu” muốn nói điều gì?', 'Tình cảm yêu thương giữa bà và cháu', ['Món cá kho rất ngọt', 'Bà cho cháu ăn kẹo', 'Cháu không thích ăn mặn']], ['Hai câu “Quê ngoại em ở một làng chài… Mỗi sáng, thuyền về bến…” nói về điều gì?', 'Cảnh làng chài nơi quê ngoại', ['Một chuyến đi xa', 'Ngày đầu đi học', 'Một trận bão']]])],
      chaong: [
        R('Hằng năm, vào ngày mùng mười tháng Ba âm lịch, nhân dân cả nước hướng về Đền Hùng để tưởng nhớ các Vua Hùng – những người có công dựng nước. Từ sáng sớm, dòng người đã nối nhau leo lên núi Nghĩa Lĩnh, mang theo hương hoa, bánh chưng, bánh giầy dâng lên tổ tiên. Ngày Giỗ Tổ nhắc nhở mỗi người Việt Nam về đạo lí “Uống nước nhớ nguồn”.', [
          ['Giỗ Tổ Hùng Vương vào ngày nào?', 'Mùng mười tháng Ba âm lịch', ['Mùng một Tết', 'Rằm tháng Tám', 'Ngày 2 tháng 9']], ['Đền Hùng nằm trên núi nào?', 'Núi Nghĩa Lĩnh', ['Núi Bà Đen', 'Núi Ba Vì', 'Núi Ngự Bình']],
          ['Dấu gạch ngang trong câu đầu dùng để làm gì?', 'Đánh dấu bộ phận chú thích, giải thích', ['Nối các từ trong liên danh', 'Đánh dấu lời nói nhân vật', 'Liệt kê các ý']], ['Câu “Uống nước nhớ nguồn” nhắc nhở điều gì?', 'Biết ơn tổ tiên, những người đi trước', ['Phải uống nhiều nước', 'Bảo vệ nguồn nước', 'Đi xa phải nhớ nhà']]]),
        R('Giữa biển khơi mênh mông, các chiến sĩ hải quân ngày đêm canh giữ đảo. Nắng gió làm làn da các anh sạm đen nhưng nụ cười lúc nào cũng rạng rỡ. Các anh trồng rau xanh trên đảo, chăm từng luống cải như chăm con. Mỗi khi tàu từ đất liền ra thăm, cả đảo vui như Tết. Các anh nói: “Đảo là nhà, biển cả là quê hương.”', [
          ['Các chiến sĩ hải quân làm nhiệm vụ gì?', 'Ngày đêm canh giữ đảo', ['Đánh bắt cá', 'Đưa khách du lịch', 'Xây nhà cao tầng']], ['Vì sao da các anh sạm đen?', 'Vì nắng gió', ['Vì bị ốm', 'Vì làm việc trong hầm', 'Vì ăn nhiều cá']],
          ['Kết từ “nhưng” trong câu thứ hai thể hiện quan hệ gì?', 'Tương phản', ['Nguyên nhân – kết quả', 'Điều kiện – kết quả', 'Tăng tiến']], ['Câu “cả đảo vui như Tết” sử dụng biện pháp gì?', 'So sánh', ['Nhân hóa', 'Điệp ngữ', 'Đảo ngữ']]])],
      thegioi: [
        R('Gia đình bạn Minh đã biến căn hộ nhỏ thành một “ngôi nhà xanh”. Bố lắp tấm pin mặt trời trên mái để dùng điện. Mẹ trồng rau trong những chiếc thùng xốp cũ. Minh thì phân loại rác: rác hữu cơ để ủ phân, chai nhựa và giấy vụn để bán phế liệu. Nhờ vậy, tiền điện mỗi tháng giảm hẳn, rau nhà trồng lúc nào cũng tươi ngon. Hàng xóm thấy hay cũng bắt chước làm theo.', [
          ['Bố Minh lắp gì trên mái nhà?', 'Tấm pin mặt trời', ['Bồn nước', 'Ăng-ten', 'Mái tôn mới']], ['Minh làm việc gì?', 'Phân loại rác', ['Trồng rau', 'Lắp điện', 'Nấu cơm']],
          ['Dấu ngoặc kép trong “ngôi nhà xanh” dùng để làm gì?', 'Đánh dấu từ ngữ được dùng với ý nghĩa đặc biệt', ['Đánh dấu lời nói trực tiếp', 'Đánh dấu tên tác phẩm', 'Kết thúc câu']], ['Từ ngữ “Nhờ vậy” trong bài dùng để làm gì?', 'Nối câu, liên kết câu', ['Chỉ thời gian', 'Chỉ nơi chốn', 'Gọi tên sự vật']]]),
        R('Cách đây không lâu, con người chỉ có thể gửi thư tay và chờ nhiều ngày mới nhận được hồi âm. Ngày nay, chỉ với một chiếc điện thoại, ta có thể trò chuyện, nhìn thấy nhau dù ở hai đầu Trái Đất. Tuy vậy, nếu dùng điện thoại quá nhiều, mắt sẽ mỏi và ta ít trò chuyện với người thân hơn. Vì thế, mỗi người cần biết dùng điện thoại một cách hợp lí.', [
          ['Ngày xưa, con người liên lạc với nhau chủ yếu bằng cách nào?', 'Gửi thư tay', ['Gọi video', 'Gửi tin nhắn', 'Gửi thư điện tử']], ['Theo bài, dùng điện thoại quá nhiều có hại gì?', 'Mắt mỏi, ít trò chuyện với người thân', ['Tốn nhiều điện', 'Không hại gì', 'Làm điện thoại nhanh hỏng']],
          ['Từ ngữ “Tuy vậy” dùng để liên kết câu theo cách nào?', 'Dùng từ ngữ nối', ['Lặp từ ngữ', 'Thay thế từ ngữ', 'Không liên kết']], ['Bài viết khuyên chúng ta điều gì?', 'Dùng điện thoại một cách hợp lí', ['Không bao giờ dùng điện thoại', 'Dùng điện thoại cả ngày', 'Chỉ viết thư tay']]])],
    },
  };
  // slot: số thứ tự bài học trong chủ điểm; lớp 3, 5 mỗi bài học dùng một đoạn riêng (docthem.js)
  function readQ(g, theme, slot) {
    const set = (RD[g] || {})[theme] || Object.values(RD[g] || RD[3]).flat(), P = (slot >= 0 && window.DOC && set.length > 2 && DOC.passOf(g, theme, slot)) || pick(set), q = pick(P.qs);
    return mc(q[0], q[1], q[2], window.DOC ? DOC.exOf(P, q) : 'Đọc lại đoạn văn để tìm ý trả lời.', P.t);
  }

  /* ================= GẮN DẠNG VÀO TUẦN ================= */
  const SKILL = {
    tuloai: g => tuloaiQ(g), tuloai_svhd: g => tuloaiQ(g, ['sv', 'hd']), tuloai_dd: g => tuloaiQ(g, ['dd', 'sv']), dongnghia: dongnghiaQ, trainghia: trainghiaQ,
    kieucau: kieucauQ, caunhom: caunhomQ, cauhoi: cauhoiQ, trangngu: cauhoiQ, sosanh: sosanhQ, nhanhoa: nhanhoaQ, daucau: daucauQ, thanhngu: thanhnguQ, viethoa: viethoaQ,
    abc: abcQ, dau2: dau2Q, dtrieng: dtriengQ, cnvn: cnvnQ, danhtu: g => tuloaiQ(g, ['sv']), dongtu: g => tuloaiQ(g, ['hd']), tinhtu: g => tuloaiQ(g, ['dd']),
    daitu: daituQ, daituXH: daituXHQ, ketu: ketuQ, capketu: capketuQ, caughep: caughepQ, danghia: danghiaQ, lienket: lienketQ, diepngu: diepnguQ,
  };
  const SKNAME = { abc: 'Bảng chữ cái', dau2: 'Dấu câu', danhtu: 'Danh từ', dtrieng: 'Danh từ chung, danh từ riêng', dongtu: 'Động từ', tinhtu: 'Tính từ', cnvn: 'Chủ ngữ, vị ngữ', tuloai: 'Từ loại', dongnghia: 'Từ đồng nghĩa', trainghia: 'Từ trái nghĩa', kieucau: 'Kiểu câu', caunhom: 'Câu Ai là gì? Ai làm gì? Ai thế nào?', cauhoi: 'Trả lời câu hỏi Khi nào? Ở đâu? Vì sao?', trangngu: 'Trạng ngữ', sosanh: 'So sánh', nhanhoa: 'Nhân hóa', daucau: 'Dấu câu', thanhngu: 'Thành ngữ, tục ngữ', viethoa: 'Viết hoa', daitu: 'Đại từ', daituXH: 'Đại từ xưng hô', ketu: 'Kết từ', capketu: 'Cặp kết từ', caughep: 'Câu ghép', danghia: 'Từ đa nghĩa', lienket: 'Liên kết câu', diepngu: 'Điệp từ, điệp ngữ' };
  const runSkill = (k, g) => {
    const q = k.startsWith('mrvt:') ? mrvtQ(k.slice(5)) : k.startsWith('ct:') ? ctQ(k.slice(3)) : SKILL[k](g);
    if (q) q.sk = k.startsWith('mrvt:') ? 'Mở rộng vốn từ' : k.startsWith('ct:') ? 'Chính tả ' + CTTIP[k.slice(3)] : SKNAME[k.replace(/_.*/, '')]; // tên dạng cho thống kê
    return q;
  };
  // [tuần bắt đầu, chủ điểm đọc hiểu, tên chủ điểm]
  const THEME = {
    2: [[1, 'lonlen', 'Em lớn lên từng ngày'], [5, 'dihoc', 'Đi học vui sao'], [10, 'tuoitho', 'Niềm vui tuổi thơ'], [14, 'giadinh', 'Mái ấm gia đình'], [19, 'vedep', 'Vẻ đẹp quanh em'], [23, 'hanhtinh', 'Hành tinh xanh của em'], [28, 'giaotiep', 'Giao tiếp và kết nối'], [30, 'connguoi', 'Con người Việt Nam'], [32, 'quehuong', 'Việt Nam quê hương em']],
    4: [[1, 'moinguoi', 'Mỗi người một vẻ'], [5, 'trainghiem', 'Trải nghiệm và khám phá'], [10, 'sangtao', 'Niềm vui sáng tạo'], [14, 'uocmo', 'Chắp cánh ước mơ'], [19, 'yeuthuong', 'Sống để yêu thương'], [23, 'nhonguon', 'Uống nước nhớ nguồn'], [28, 'quetoi', 'Quê hương trong tôi'], [32, 'binhyen', 'Vì một thế giới bình yên']],
    3: [[1, 'traiNghiem', 'Những trải nghiệm thú vị'], [5, 'truong', 'Cổng trường rộng mở'], [10, 'giadinh', 'Mái nhà yêu thương'], [14, 'congdong', 'Cộng đồng gắn bó'], [19, 'thiennhien', 'Những sắc màu thiên nhiên'], [23, 'baihoc', 'Bài học từ cuộc sống'], [28, 'datnuoc', 'Đất nước ngàn năm'], [32, 'traidat', 'Trái Đất của chúng mình']],
    5: [[1, 'tuoitho', 'Thế giới tuổi thơ'], [5, 'thiennhien', 'Thiên nhiên kì thú'], [10, 'hoctap', 'Trên con đường học tập'], [14, 'nghethuat', 'Nghệ thuật muôn màu'], [19, 'cuocsong', 'Vẻ đẹp cuộc sống'], [23, 'trammien', 'Hương sắc trăm miền'], [28, 'chaong', 'Tiếp bước cha ông'], [32, 'thegioi', 'Thế giới của chúng ta']],
  };
  // mỗi tuần: [dạng bài 1, dạng bài 2, chính tả]
  const WEEK = {
    2: { 1: ['tuloai_svhd', 'caunhom', 'ck'], 2: ['tuloai_svhd', 'abc', 'gh'], 3: ['caunhom', 'tuloai_svhd', 'ngh'], 4: ['tuloai_dd', 'dau2', 'chtr'],
      5: ['tuloai_dd', 'caunhom', 'ck'], 6: ['mrvt:truonghoc', 'abc', 'sx'], 7: ['tuloai_svhd', 'dau2', 'ln'], 8: ['mrvt:truonghoc', 'tuloai_dd', 'van'],
      10: ['tuloai_dd', 'dau2', 'gh'], 11: ['mrvt:tuoitho', 'kieucau', 'ngh'], 12: ['mrvt:tuoitho', 'caunhom', 'rdgi'], 13: ['tuloai_svhd', 'dau2', 'sx'],
      14: ['mrvt:giadinh', 'dongnghia', 'chtr'], 15: ['mrvt:giadinh', 'caunhom', 'hoinga'], 16: ['caunhom', 'trainghia', 'van'], 17: ['tuloai_dd', 'kieucau', 'ln'],
      19: ['mrvt:thiennhien', 'cauhoi', 'sx'], 20: ['tuloai_dd', 'dau2', 'chtr'], 21: ['mrvt:thiennhien', 'cauhoi', 'ck'], 22: ['trainghia', 'caunhom', 'hoinga'],
      23: ['mrvt:thiennhien', 'cauhoi', 'ngh'], 24: ['mrvt:moitruong', 'dau2', 'rdgi'], 25: ['mrvt:moitruong', 'cauhoi', 'gh'], 26: ['tuloai_svhd', 'dau2', 'van'],
      28: ['kieucau', 'mrvt:congdong', 'ln'], 29: ['kieucau', 'dau2', 'sx'], 30: ['mrvt:nghenghiep', 'caunhom', 'chtr'], 31: ['mrvt:nghenghiep', 'dongnghia', 'hoinga'],
      32: ['mrvt:datnuoc', 'viethoa', 'rdgi'], 33: ['mrvt:datnuoc', 'trainghia', 'ngh'], 34: ['viethoa', 'kieucau', 'van'] },
    4: { 1: ['danhtu', 'cnvn', 'ln'], 2: ['danhtu', 'dtrieng', 'chtr'], 3: ['dtrieng', 'viethoa', 'sx'], 4: ['danhtu', 'dtrieng', 'rdgi'],
      5: ['dongtu', 'danhtu', 'hoinga'], 6: ['dongtu', 'daucau', 'van'], 7: ['dongtu', 'nhanhoa', 'ln'], 8: ['nhanhoa', 'mrvt:traiNghiem', 'chtr'],
      10: ['tinhtu', 'nhanhoa', 'sx'], 11: ['tinhtu', 'sosanh', 'rdgi'], 12: ['tinhtu', 'mrvt:nghethuat', 'hoinga'], 13: ['tuloai', 'daucau', 'van'],
      14: ['tinhtu', 'dongnghia', 'ln'], 15: ['cnvn', 'kieucau', 'chtr'], 16: ['cnvn', 'mrvt:nghenghiep', 'sx'], 17: ['cnvn', 'tuloai', 'rdgi'],
      19: ['cnvn', 'caunhom', 'hoinga'], 20: ['cnvn', 'thanhngu', 'van'], 21: ['cnvn', 'mrvt:congdong', 'ln'], 22: ['caunhom', 'cnvn', 'chtr'],
      23: ['daucau', 'thanhngu', 'sx'], 24: ['daucau', 'mrvt:datnuoc', 'rdgi'], 25: ['thanhngu', 'daucau', 'hoinga'], 26: ['daucau', 'dongnghia', 'van'],
      28: ['trangngu', 'mrvt:quehuong', 'ln'], 29: ['trangngu', 'viethoa', 'chtr'], 30: ['trangngu', 'sosanh', 'sx'], 31: ['trangngu', 'cnvn', 'rdgi'],
      32: ['trangngu', 'viethoa', 'hoinga'], 33: ['trangngu', 'trainghia', 'van'], 34: ['cnvn', 'trangngu', 'ln'] },
    3: { 1: ['tuloai_svhd', 'kieucau', 'ln'], 2: ['tuloai_dd', 'kieucau', 'chtr'], 3: ['tuloai_svhd', 'mrvt:traiNghiem', 'sx'], 4: ['mrvt:traiNghiem', 'daucau', 'rdgi'],
      5: ['tuloai_dd', 'mrvt:truonghoc', 'hoinga'], 6: ['mrvt:truonghoc', 'kieucau', 'ln'], 7: ['kieucau', 'daucau', 'chtr'], 8: ['mrvt:truonghoc', 'kieucau', 'van'],
      10: ['tuloai_dd', 'kieucau', 'sx'], 11: ['mrvt:giadinh', 'daucau', 'rdgi'], 12: ['tuloai_svhd', 'caunhom', 'hoinga'], 13: ['mrvt:giadinh', 'sosanh', 'van'],
      14: ['trainghia', 'kieucau', 'ln'], 15: ['mrvt:nghenghiep', 'kieucau', 'chtr'], 16: ['tuloai_svhd', 'daucau', 'sx'], 17: ['mrvt:quehuong', 'sosanh', 'hoinga'],
      19: ['mrvt:thiennhien', 'kieucau', 'van'], 20: ['dongnghia', 'cauhoi', 'ln'], 21: ['sosanh', 'cauhoi', 'chtr'], 22: ['tuloai_dd', 'cauhoi', 'sx'],
      23: ['dongnghia', 'daucau', 'hoinga'], 24: ['daucau', 'cauhoi', 'van'], 25: ['daucau', 'mrvt:nghenghiep', 'ln'], 26: ['kieucau', 'cauhoi', 'chtr'],
      28: ['dongnghia', 'sosanh', 'sx'], 29: ['mrvt:datnuoc', 'kieucau', 'hoinga'], 30: ['daucau', 'kieucau', 'van'], 31: ['mrvt:congdong', 'daucau', 'ln'],
      32: ['daucau', 'cauhoi', 'rdgi'], 33: ['daucau', 'mrvt:moitruong', 'sx'], 34: ['mrvt:moitruong', 'kieucau', 'chtr'] },
    5: { 1: ['dongtu', 'tinhtu', 'hoinga'], 2: ['daitu', 'danhtu', 'rdgi'], 3: ['daitu', 'daituXH', 'sx'], 4: ['daitu', 'daituXH', 'chtr'],
      5: ['dongnghia', 'mrvt:thiennhien', 'hoinga'], 6: ['dongnghia', 'mrvt:thiennhien', 'ln'], 7: ['danghia', 'dongnghia', 'rdgi'], 8: ['danghia', 'mrvt:thiennhien', 'van'],
      10: ['mrvt:hoctap', 'daucau', 'sx'], 11: ['mrvt:hoctap', 'daucau', 'hoinga'], 12: ['daucau', 'mrvt:hoctap', 'chtr'], 13: ['daucau', 'viethoa', 'rdgi'],
      14: ['diepngu', 'nhanhoa', 'ln'], 15: ['diepngu', 'sosanh', 'hoinga'], 16: ['ketu', 'mrvt:nghethuat', 'sx'], 17: ['ketu', 'daucau', 'van'],
      19: ['caughep', 'kieucau', 'chtr'], 20: ['caughep', 'capketu', 'hoinga'], 21: ['caughep', 'capketu', 'rdgi'], 22: ['caughep', 'kieucau', 'sx'],
      23: ['lienket', 'mrvt:quehuong', 'ln'], 24: ['lienket', 'capketu', 'hoinga'], 25: ['lienket', 'kieucau', 'chtr'], 26: ['lienket', 'daucau', 'rdgi'],
      28: ['daitu', 'ketu', 'van'], 29: ['dongnghia', 'danghia', 'sx'], 30: ['caughep', 'mrvt:datnuoc', 'ln'], 31: ['daucau', 'mrvt:quehuong', 'chtr'],
      32: ['viethoa', 'mrvt:moitruong', 'hoinga'], 33: ['viethoa', 'daucau', 'rdgi'], 34: ['lienket', 'kieucau', 'van'] },
  };
  const themeOf = (g, w) => { const T = THEME[g]; if (!T) return null; let r = T[0]; for (const t of T) if (w >= t[0]) r = t; return r; };
  const specOf = (g, w) => (WEEK[g] && WEEK[g][w]) || null;
  function weekGen(g, w, li) {
    const sp = specOf(g, w); if (!sp) return null;
    const main = li % 2 ? sp[1] : sp[0], other = li % 2 ? sp[0] : sp[1], ct = 'ct:' + sp[2], th = themeOf(g, w), slot = th ? (w - th[0]) * 2 + li % 2 : 0;
    return () => { const r = Math.random();
      if (th && r < .3) return readQ(g, th[1], slot);
      if (r < .72) return runSkill(main, g);
      if (r < .87) return runSkill(other, g);
      return runSkill(ct, g); };
  }
  function rangeGen(g, w1, w2) {
    const gens = []; for (let w = w1; w <= w2; w++) { const f = weekGen(g, w, w % 2); if (f) gens.push(f); }
    return gens.length ? () => pick(gens)() : null;
  }
  const lessonSpec = {};
  /** hàm sinh câu cho một bài Tiếng Việt; null nếu dùng ngân hàng cũ */
  window.tvGenFor = (g, topic, title, li) => {
    if (g === 1) return null;
    const m = /Tuần\s*(\d+)/i.exec(topic), w = m ? +m[1] : 0;
    if (w && /Ôn tập/i.test(title)) { const r = { 9: [1, 8], 18: [1, 17], 27: [19, 26], 35: [19, 34] }[w] || [Math.max(1, w - 8), w - 1]; return rangeGen(g, r[0], r[1]); }
    if (w) { const f = weekGen(g, w, Math.max(0, li)); if (f) { lessonSpec[g + '|' + title] = specOf(g, w); return f; } }
    if (THEME[g]) { // buổi học thứ 2, bài tổng hợp
      const T = THEME[g], i = T.findIndex(t => title.includes(t[2]));
      if (i >= 0) return rangeGen(g, T[i][0], (T[i + 1] ? T[i + 1][0] : 35) - 1);
      if (/Học kì 1/i.test(title)) return rangeGen(g, 1, 17);
      if (/Học kì 2/i.test(title)) return rangeGen(g, 19, 34);
    }
    return WEEK[g] ? rangeGen(g, 1, 34) : null;
  };

  /* ================= THẺ TRỌNG TÂM ================= */
  const TIPS = {
    abc: [['Thuộc thứ tự bảng chữ cái: a, ă, â, b, c, d, đ, e, ê, g, h, i, k…', 'Xếp tên theo chữ cái đầu tiên của tên.'], 'Quên rằng ă, â đứng ngay sau a; đ đứng sau d.'],
    dau2: [['Câu kể: dấu chấm. Câu hỏi: dấu chấm hỏi. Câu bộc lộ cảm xúc: dấu chấm than.', 'Dấu phẩy ngăn cách các từ ngữ cùng loại.'], 'Đặt dấu phẩy vào giữa một từ (ví dụ: “hoa, hồng”).'],
    danhtu: [['Danh từ là từ chỉ người, vật, hiện tượng tự nhiên, thời gian.'], 'Nhầm danh từ với tính từ đứng ngay sau nó.'],
    dtrieng: [['Danh từ chung: tên chung của một loại (sông, thành phố).', 'Danh từ riêng: tên riêng của một người, một nơi (Cửu Long, Đà Nẵng) – luôn viết hoa.'], 'Quên viết hoa danh từ riêng.'],
    dongtu: [['Động từ là từ chỉ hoạt động, trạng thái (chạy, đọc, ngủ, yêu).'], 'Bỏ sót động từ chỉ trạng thái.'],
    tinhtu: [['Tính từ là từ chỉ đặc điểm của sự vật, hoạt động (xanh, cao, nhanh, hiền).'], 'Nhầm tính từ với động từ.'],
    cnvn: [['Chủ ngữ trả lời: Ai? Cái gì? Con gì?', 'Vị ngữ trả lời: Làm gì? Thế nào? Là gì?'], 'Lấy thiếu từ của chủ ngữ (chỉ lấy “Đàn” thay vì “Đàn cò trắng”).'],
    tuloai: [['Từ chỉ sự vật: người, con vật, đồ vật, cây cối… (trả lời “Ai? Cái gì? Con gì?”).', 'Từ chỉ hoạt động: chạy, đọc, viết, nấu…', 'Từ chỉ đặc điểm: màu sắc, hình dáng, tính nết (xanh, tròn, hiền…).'], 'Nhầm từ chỉ đặc điểm với từ chỉ sự vật khi chúng đứng cạnh nhau (hoa hồng ↔ đỏ thắm).'],
    dongnghia: [['Từ có nghĩa giống nhau (đồng nghĩa) có thể thay thế cho nhau trong nhiều câu.', 'Thử thay từ vào câu xem nghĩa có đổi không.'], 'Chọn từ chỉ liên quan (cùng chủ đề) chứ không cùng nghĩa.'],
    trainghia: [['Từ trái nghĩa có nghĩa trái ngược nhau: cao – thấp, vui – buồn.', 'Mỗi cặp phải cùng nói về một mặt (cùng chỉ chiều cao, cùng chỉ tính nết…).'], 'Chọn nhầm từ cùng nghĩa thay vì trái nghĩa.'],
    kieucau: [['Câu kể: kể, tả, giới thiệu – dấu chấm.', 'Câu hỏi: dùng để hỏi – dấu chấm hỏi.', 'Câu cảm: bộc lộ cảm xúc (ôi, chà, quá…) – dấu chấm than.', 'Câu khiến: yêu cầu, đề nghị (hãy, đừng, nhé…).'], 'Thấy dấu chấm than là chọn câu cảm, quên rằng câu khiến cũng có thể có dấu chấm than.'],
    caunhom: [['Ai là gì? → câu giới thiệu.', 'Ai làm gì? → câu nêu hoạt động.', 'Ai thế nào? → câu nêu đặc điểm.'], 'Chỉ nhìn chữ “là” mà không xét cả câu.'],
    cauhoi: [['Khi nào? → thời gian. Ở đâu? → nơi chốn.', 'Vì sao? → nguyên nhân. Để làm gì? → mục đích. Bằng gì? → phương tiện.'], 'Nhầm “Vì sao?” (nguyên nhân) với “Để làm gì?” (mục đích).'],
    trangngu: [['Trạng ngữ thường đứng đầu câu, ngăn cách bằng dấu phẩy.', 'Trạng ngữ chỉ thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện.'], 'Nhầm trạng ngữ với chủ ngữ.'],
    sosanh: [['So sánh: sự vật A – (đặc điểm) – từ so sánh – sự vật B.', 'Từ so sánh: như, giống như, tựa, bằng, hơn, kém…'], 'Nhầm sự vật được so sánh (A) với sự vật dùng để so sánh (B).'],
    nhanhoa: [['Nhân hóa: gọi hoặc tả sự vật bằng từ ngữ dùng cho người (bác, chị, mỉm cười, thì thầm…).'], 'Nhầm so sánh (có từ “như”) với nhân hóa.'],
    daucau: [['Dấu phẩy: ngăn cách các từ cùng loại, ngăn cách trạng ngữ.', 'Dấu hai chấm: báo hiệu lời nói hoặc phần liệt kê.', 'Dấu gạch ngang: lời nhân vật, chú thích, nối liên danh.', 'Dấu ngoặc kép: lời nói trực tiếp, tên tác phẩm, từ dùng đặc biệt.'], 'Nhầm tác dụng của dấu hai chấm và dấu ngoặc kép khi chúng đi cùng nhau.'],
    thanhngu: [['Đọc kĩ hình ảnh trong câu, rồi nghĩ đến ý nghĩa sâu xa (nghĩa bóng).'], 'Hiểu theo nghĩa đen của từng chữ.'],
    viethoa: [['Tên người, tên địa lí Việt Nam: viết hoa chữ cái đầu mỗi tiếng.', 'Tên nước ngoài phiên âm: viết hoa chữ đầu mỗi bộ phận, nối các tiếng bằng gạch nối.', 'Tên cơ quan, tổ chức: viết hoa chữ đầu của bộ phận tạo thành tên riêng.'], 'Viết hoa tất cả các chữ trong tên cơ quan, tổ chức.'],
    daitu: [['Đại từ dùng để xưng hô hoặc thay thế cho danh từ, động từ, tính từ để khỏi lặp.', 'Đại từ thay thế: nó, họ, vậy, thế…'], 'Không tìm được từ ngữ mà đại từ thay thế cho.'],
    daituXH: [['Ngôi thứ nhất: tôi, tớ, mình, chúng tôi, chúng ta.', 'Ngôi thứ hai: bạn, cậu, các bạn.', 'Ngôi thứ ba: nó, họ, chúng nó.'], 'Nhầm “chúng ta” (gồm cả người nghe) với “chúng tôi” (không gồm người nghe).'],
    ketu: [['Kết từ nối các từ ngữ hoặc các vế câu: và, với, hay, nhưng, mà, thì, của, để, vì, nên…'], 'Chọn kết từ làm sai quan hệ ý nghĩa giữa hai vế.'],
    capketu: [['Vì … nên …, Nhờ … mà …: nguyên nhân – kết quả.', 'Tuy … nhưng …, Mặc dù … nhưng …: tương phản.', 'Nếu … thì …, Hễ … thì …: điều kiện – kết quả.', 'Không những … mà (còn) …: tăng tiến.'], 'Nhầm quan hệ tương phản với nguyên nhân – kết quả.'],
    caughep: [['Câu ghép có từ hai vế câu trở lên, mỗi vế có chủ ngữ – vị ngữ.', 'Các vế nối bằng dấu câu, kết từ hoặc cặp kết từ.'], 'Coi câu có nhiều vị ngữ (một chủ ngữ) là câu ghép.'],
    danghia: [['Từ đa nghĩa có nghĩa gốc và nghĩa chuyển; các nghĩa có liên hệ với nhau.', 'Nghĩa gốc thường chỉ bộ phận cơ thể, hoạt động của người.'], 'Nhầm từ đa nghĩa với từ đồng âm.'],
    lienket: [['Lặp từ ngữ: nhắc lại từ ở câu trước.', 'Thay thế: dùng đại từ hoặc từ đồng nghĩa thay cho từ ở câu trước.', 'Dùng từ ngữ nối: vì thế, tuy vậy, sau đó, nhưng…'], 'Bỏ sót từ nối đứng đầu câu sau.'],
    diepngu: [['Điệp từ, điệp ngữ: lặp lại một từ ngữ để nhấn mạnh, gây ấn tượng.'], 'Nhầm với liệt kê.'],
    mrvt: [['Đọc kĩ tên chủ điểm, chọn từ có nghĩa gắn với chủ điểm đó.'], 'Chọn từ chỉ gặp trong chủ điểm khác.'],
  };
  const CTTIP = { sx: 's / x', chtr: 'ch / tr', ln: 'l / n', rdgi: 'r / d / gi', hoinga: 'dấu hỏi / dấu ngã', van: 'các vần dễ lẫn', ck: 'c / k', gh: 'g / gh', ngh: 'ng / ngh' };
  window.tvTipsFor = (g, title) => {
    const sp = lessonSpec[g + '|' + title]; if (!sp) return null;
    const tipOf = k => { if (!k.startsWith('mrvt:')) return TIPS[k.replace(/_.*/, '')]; const [nm, ws] = MRVT[k.slice(5)]; return [[`Từ ngữ chủ điểm ${nm}: ${ws.slice(0, 4).join(', ')}…`], TIPS.mrvt[1]]; };
    const t0 = tipOf(sp[0]) || TIPS.mrvt, t1 = tipOf(sp[1]);
    return [[...t0[0], ...(t1 ? [t1[0][0]] : []), `Chính tả: luyện viết đúng ${CTTIP[sp[2]]}.`, 'Đọc hiểu: đọc kĩ đoạn văn, gạch chân ý chính rồi mới chọn đáp án.'], t0[1]];
  };
  window.TV_DEBUG = { ctQ, misspell, SKILL, runSkill, readQ, RD, WEEK, SS, MRVT, THEME, themeOf, specOf };
})();

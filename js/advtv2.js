/* PandaSchool – Tiếng Việt NÂNG CAO bám theo nội dung Luyện từ và câu sách Kết nối tri thức lớp 2–5.
   Câu hỏi tự soạn. Nạp sau advtv.js. */
'use strict';
(() => {
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const D = window.TV_DEBUG || {}, A = window.ADV_TV_DATA || {};

  /* ---------- Từ loại trong câu (lớp 2–3: sự vật/hoạt động/đặc điểm; lớp 4: danh/động/tính từ) ---------- */
  const TL = `Mẹ em đang nấu cơm trong căn bếp nhỏ ấm áp.|mẹ,cơm,căn bếp|nấu|nhỏ,ấm áp
    Bạn Lan chăm chỉ quét lớp và lau bảng.|Lan,lớp,bảng|quét,lau|chăm chỉ
    Những bông hoa hồng đỏ thắm nở rộ trong vườn.|bông hoa,vườn|nở rộ|đỏ thắm
    Bác nông dân cần cù cày những thửa ruộng mênh mông.|bác nông dân,thửa ruộng|cày|cần cù,mênh mông
    Dòng sông quê em hiền hòa uốn quanh xóm nhỏ.|dòng sông,xóm|uốn quanh|hiền hòa,nhỏ
    Các bạn nhỏ vui vẻ nhảy dây dưới gốc bàng già.|bạn,gốc bàng|nhảy dây|vui vẻ,già
    Ông mặt trời đỏ rực từ từ nhô lên sau rặng tre.|mặt trời,rặng tre|nhô lên|đỏ rực
    Chú bộ đội dũng cảm canh giữ vùng biển xa xôi.|chú bộ đội,vùng biển|canh giữ|dũng cảm,xa xôi
    Đàn ong chăm chỉ hút mật trên những bông hoa vàng.|ong,mật,bông hoa|hút|chăm chỉ,vàng
    Cây bàng cao lớn tỏa bóng mát khắp sân trường.|cây bàng,sân trường|tỏa|cao lớn,mát
    Chú mèo mướp lười biếng nằm ngủ bên bếp lửa.|mèo,bếp lửa|nằm,ngủ|lười biếng
    Cô giáo hiền hậu kể chuyện cho chúng em nghe.|cô giáo,chuyện|kể,nghe|hiền hậu`
    .split('\n').map(r => { const [t, sv, hd, dd] = r.trim().split('|'); return { t, sv: sv.split(','), hd: hd.split(','), dd: dd.split(',') }; });
  function tuloaiNC(g) {
    const s = pick(TL), k = pick(['sv', 'hd', 'dd']), others = ['sv', 'hd', 'dd'].filter(x => x !== k);
    const lab = g <= 3 ? { sv: 'từ chỉ sự vật', hd: 'từ chỉ hoạt động', dd: 'từ chỉ đặc điểm' }[k] : { sv: 'danh từ', hd: 'động từ', dd: 'tính từ' }[k];
    if (Math.random() < .5) return Q(`Trong câu “${s.t}”, nhóm từ nào đều là <b>${lab}</b>?`, s[k].join(', '), [...others.map(x => s[x].join(', ')), [s[k][0], s[others[0]][0]].join(', ')], `${cap(lab)}: ${s[k].join(', ')}.`);
    const w = others.flatMap(x => s[x]);
    return Q(`Từ nào trong câu “${s.t}” là <b>${lab}</b>?`, pick(s[k]), sample(w, Math.min(3, w.length)), `${cap(lab)} trong câu: ${s[k].join(', ')}.`);
  }

  /* ---------- Câu hỏi dùng với mục đích khác (lớp 3–4) ---------- */
  const MD = [['Bạn có thể cho mình mượn cái thước không?', 'Nhờ, đề nghị'], ['Sao cậu giỏi thế?', 'Khen ngợi'], ['Sao cậu lại làm vỡ cốc nữa rồi?', 'Trách móc, chê'], ['Hôm nay bạn đi học bằng gì?', 'Hỏi điều chưa biết'],
    ['Bạn nói nhỏ một chút được không?', 'Nhờ, đề nghị'], ['Ai mà chẳng thương mẹ?', 'Khẳng định'], ['Lan ơi, sao bạn hát hay thế?', 'Khen ngợi'], ['Mấy giờ thì tàu chạy hả bác?', 'Hỏi điều chưa biết'],
    ['Con có biết mấy giờ rồi không mà còn chơi?', 'Trách móc, chê'], ['Có ai lại không yêu quê hương mình?', 'Khẳng định']];
  function mucdich() {
    const [s, c] = pick(MD), all = [...new Set(MD.map(x => x[1]))];
    if (Math.random() < .6) return Q(`Câu hỏi “${s}” được dùng để làm gì?`, c, all.filter(x => x !== c), 'Câu hỏi không chỉ để hỏi; còn dùng để nhờ, khen, chê, khẳng định… Hãy xét người nói muốn gì.');
    return Q(`Câu hỏi nào được dùng để <b>${c.toLowerCase()}</b>?`, s, sample(MD.filter(x => x[1] !== c), 3).map(x => x[0]), `“${s}” dùng để ${c.toLowerCase()}.`);
  }

  /* ---------- So sánh (lớp 3), nhân hóa (lớp 4) ---------- */
  function sosanhNC() {
    const SS = D.SS || [], s = pick(SS), t = ri(0, 2);
    if (t === 0) return Q(`Trong câu “${s.t}”, hai sự vật được so sánh với nhau là:`, `${s.a} – ${s.b}`, [`${s.a} – ${s.d}`, `${s.d} – ${s.b}`, `${s.a} – ${pick(SS.filter(x => x !== s)).b}`], `${s.a} được so sánh với ${s.b}.`);
    if (t === 1) return Q(`Trong câu “${s.t}”, đặc điểm được dùng để so sánh là:`, s.d, [s.a, s.b, s.w], `Hai sự vật giống nhau ở đặc điểm “${s.d}”.`);
    const nb = SS.filter(x => !x.hk), hk = SS.filter(x => x.hk), want = Math.random() < .5;
    return Q(`Câu nào là so sánh <b>${want ? 'hơn kém' : 'ngang bằng'}</b>?`, pick(want ? hk : nb).t, sample(want ? nb : hk, 3).map(x => x.t), 'Ngang bằng: như, giống, tựa, bằng. Hơn kém: hơn, kém, chẳng bằng, không bằng.');
  }
  const NH = [['Những bông hoa nhỏ mỉm cười đón nắng sớm.', 'mỉm cười', ['bông hoa', 'nhỏ', 'nắng sớm']], ['Cây bàng già trầm ngâm suy nghĩ giữa sân.', 'trầm ngâm suy nghĩ', ['cây bàng', 'già', 'giữa sân']],
    ['Dòng sông hát mãi bài ca quê hương.', 'hát', ['dòng sông', 'quê hương', 'bài ca']], ['Chị gà mái mắng yêu đàn con.', 'chị, mắng yêu', ['gà mái', 'đàn con', 'con']],
    ['Những ngôi sao thức suốt đêm canh giấc cho em.', 'thức, canh giấc', ['ngôi sao', 'suốt đêm', 'em']], ['Chiếc lá vàng nhẹ nhàng chào tạm biệt cây mẹ.', 'chào tạm biệt, cây mẹ', ['chiếc lá', 'vàng', 'nhẹ nhàng']],
    ['Bác xe lu ì ạch lăn trên con đường mới.', 'bác', ['xe lu', 'con đường', 'mới']], ['Gió ơi, gió đừng làm rụng hoa của em nhé!', 'gió ơi (trò chuyện với gió như người)', ['hoa', 'rụng', 'của em']]];
  function nhanhoaNC() { const [s, c, w] = pick(NH); return Q(`Từ ngữ nào cho thấy sự vật được <b>nhân hóa</b> trong câu: “${s}”`, c, w, `Sự vật được gọi, tả hoặc trò chuyện như người qua từ ngữ: ${c}.`); }

  /* ---------- Chủ ngữ, vị ngữ, trạng ngữ (lớp 4) ---------- */
  const CV = `Sáng sớm|những giọt sương long lanh|đọng trên lá cỏ|tg
    Trên cành cây cao|đôi chim sáo nhỏ|đang ríu rít trò chuyện|nc
    Vì mải đọc truyện|Minh|quên cả giờ ăn trưa|nn
    Giữa sân trường|cây phượng già|nở hoa đỏ rực|nc
    Để chuẩn bị cho hội diễn|các bạn lớp 4A|tập múa suốt cả tuần|md
    Mùa thu|bầu trời quê em|cao và xanh ngắt|tg
    Bằng đôi tay khéo léo|bà em|đã đan xong chiếc khăn len|pt
    Ngoài đồng|bà con nông dân|đang hối hả gặt lúa|nc
    Nhờ chăm chỉ luyện tập|đội bóng của trường|đã giành chức vô địch|nn
    Dưới ánh trăng|dòng sông|lấp lánh như dát bạc|nc
    Để bảo vệ môi trường|học sinh trường em|thu gom giấy vụn mỗi tháng|md
    Tối qua|cả nhà em|quây quần xem phim hoạt hình|tg`.split('\n').map(r => { const [tn, cn, vn, l] = r.trim().split('|'); return { tn, cn, vn, l, t: `${tn}, ${cn} ${vn}.` }; });
  const TRL = { tg: 'thời gian', nc: 'nơi chốn', nn: 'nguyên nhân', md: 'mục đích', pt: 'phương tiện' };
  function cnvnNC() {
    const s = pick(CV), t = ri(0, 3), cw = s.cn.split(' '), vw = s.vn.split(' ');
    if (t === 0) return Q(`Chủ ngữ của câu “${s.t}” là:`, s.cn, [s.tn, cw.length > 1 ? cw.slice(-1)[0] : vw[0], `${s.cn} ${vw[0]}`].filter(x => x !== s.cn), 'Chủ ngữ trả lời câu hỏi Ai? Cái gì? Con gì? – lấy đủ cả cụm.');
    if (t === 1) return Q(`Vị ngữ của câu “${s.t}” là:`, s.vn, [s.cn, vw.slice(-2).join(' '), s.tn], 'Vị ngữ trả lời câu hỏi Làm gì? Thế nào? – lấy đủ cả cụm.');
    if (t === 2) return Q(`Trạng ngữ của câu “${s.t}” là:`, s.tn, [s.cn, s.vn, `${s.tn}, ${cw[0]}`], 'Trạng ngữ đứng đầu câu, ngăn với chủ ngữ bằng dấu phẩy.');
    return Q(`Trạng ngữ “${s.tn}” trong câu “${s.t}” chỉ điều gì?`, cap(TRL[s.l]), Object.keys(TRL).filter(x => x !== s.l).map(x => cap(TRL[x])), `Trạng ngữ chỉ ${TRL[s.l]}.`);
  }

  /* ---------- Dấu câu nâng cao (lớp 3–5) ---------- */
  const DC = [['–', 'đánh dấu lời nói của nhân vật', '– Con chào mẹ ạ! – Bé Na nói.'], ['–', 'đánh dấu lời nói của nhân vật', '– Bác ơi, đường ra ga đi lối nào ạ?'],
    ['–', 'đánh dấu phần chú thích, giải thích', 'Lan – bạn thân của em – học rất giỏi.'], ['–', 'đánh dấu phần chú thích, giải thích', 'Sa Pa – thị trấn trong sương – đẹp như tranh.'],
    ['–', 'nối các từ ngữ trong một liên danh', 'Tuyến đường sắt Hà Nội – Lào Cai rất đông khách.'], ['–', 'nối các từ ngữ trong một liên danh', 'Trận đấu Việt Nam – Thái Lan diễn ra tối qua.'],
    ['“ ”', 'đánh dấu lời nói trực tiếp', 'Mẹ dặn: “Con nhớ mặc áo ấm nhé!”'], ['“ ”', 'đánh dấu lời nói trực tiếp', 'Cô giáo khen: “Cả lớp làm bài tốt lắm!”'],
    ['“ ”', 'đánh dấu tên tác phẩm', 'Em đã đọc xong truyện “Dế Mèn phiêu lưu kí”.'], ['“ ”', 'đánh dấu tên tác phẩm', 'Bài hát “Cháu yêu bà” rất hay.'],
    ['“ ”', 'đánh dấu từ ngữ dùng với nghĩa đặc biệt', 'Chú mèo là “cảnh sát” của khu vườn.'], ['“ ”', 'đánh dấu từ ngữ dùng với nghĩa đặc biệt', 'Chiếc xe đạp cũ là “chiến mã” của bố.'],
    [':', 'báo hiệu lời nói của nhân vật', 'Bé reo lên: “A, mẹ về!”'], [':', 'báo hiệu phần liệt kê', 'Vườn nhà em có nhiều loại cây: cam, bưởi, nhãn, ổi.'],
    [':', 'báo hiệu phần liệt kê', 'Em cần mang: sách, vở, bút và thước kẻ.'], [':', 'báo hiệu phần giải thích', 'Em rất vui: hôm nay em được điểm mười.']];
  const DCN = { '–': 'dấu gạch ngang', '“ ”': 'dấu ngoặc kép', ':': 'dấu hai chấm' };
  function daucauNC(g) {
    const pool = DC.filter(x => g >= 5 || !/liên danh/.test(x[1])), s = pick(pool), same = pool.filter(x => x[0] === s[0] && x[1] !== s[1]);
    if (Math.random() < .5 && same.length >= 2) return Q(`${cap(DCN[s[0]])} trong câu nào dùng để <b>${s[1]}</b>?`, s[2], sample(same, 3).map(x => x[2]), `Trong câu “${s[2]}”, ${DCN[s[0]]} dùng để ${s[1]}.`);
    const fs = [...new Set(pool.filter(x => x[0] === s[0] && x[1] !== s[1]).map(x => x[1]))].concat(['kết thúc câu kể', 'ngăn cách chủ ngữ và vị ngữ']);
    return Q(`${cap(DCN[s[0]])} trong câu “${s[2]}” dùng để làm gì?`, cap(s[1]), sample(fs, 3).map(cap), `Ở câu này, ${DCN[s[0]]} dùng để ${s[1]}.`);
  }

  /* ---------- Từ đồng nghĩa (lớp 5) ---------- */
  const HT = ['máy bay – tàu bay – phi cơ', 'hổ – cọp – hùm', 'lợn – heo', 'quả – trái', 'ngô – bắp', 'bố – ba – cha'];
  const KHT = ['ăn – xơi – chén', 'chết – hi sinh – từ trần', 'cho – biếu – tặng', 'nhìn – ngó – liếc', 'to – lớn – khổng lồ', 'đi – chạy – lao'];
  const DNC = [['Cháu kính ___ ông bà hộp bánh này ạ.', 'biếu', ['thí', 'ban', 'quẳng']], ['Các chiến sĩ đã anh dũng ___ vì Tổ quốc.', 'hi sinh', ['chết toi', 'tắt thở', 'ngoẻo']],
    ['Mời cụ ___ trầu ạ.', 'xơi', ['đớp', 'tọng', 'ngốn']], ['Bạn ấy ___ sang tôi một cái rồi quay đi, ra vẻ giận dỗi.', 'liếc', ['chiêm ngưỡng', 'ngắm nghía', 'quan sát']],
    ['Ngọn núi ___ sừng sững giữa trời.', 'cao vút', ['cao ráo', 'cao kều', 'cao lêu nghêu']], ['Mặt hồ ___ như tấm gương.', 'phẳng lặng', ['im thin thít', 'lặng thinh', 'câm lặng']]];
  function dongnghiaNC() {
    const t = ri(0, 2);
    if (t === 0) return Q('Nhóm nào là từ <b>đồng nghĩa hoàn toàn</b> (thay được cho nhau trong mọi trường hợp)?', pick(HT), sample(KHT, 3), 'Đồng nghĩa hoàn toàn: nghĩa giống hệt, thay thế được cho nhau. Không hoàn toàn: khác nhau về sắc thái.');
    if (t === 1) return Q('Nhóm nào là từ <b>đồng nghĩa không hoàn toàn</b> (khác nhau về sắc thái)?', pick(KHT), sample(HT, 3), 'Các từ khác nhau về sắc thái (kính trọng, mức độ…) nên không phải lúc nào cũng thay được cho nhau.');
    const [s, c, w] = pick(DNC); return Q(`Chọn từ <b>phù hợp nhất</b> điền vào chỗ trống: “${s}”`, c, w, `“${s.replace('___', c)}” – từ “${c}” hợp với sắc thái của câu.`);
  }

  /* ---------- Từ nhiều nghĩa, từ đồng âm (lớp 5) ---------- */
  const DA = ['hòn đá – đá bóng', 'đường cát – con đường', 'con bò – em bé bò', 'cái bàn – bàn bạc', 'lá cờ – đánh cờ', 'sợi chỉ – chỉ đường', 'năm học – số năm', 'quả cam – cam chịu'];
  const NN = ['chân người – chân bàn', 'mũi người – mũi thuyền', 'ăn cơm – xe ăn xăng', 'lưỡi người – lưỡi dao', 'đầu người – đầu làng', 'chạy bộ – đồng hồ chạy', 'mắt người – mắt na', 'miệng người – miệng chén'];
  function danghiaNC() {
    if (Math.random() < .5) return Q('Cặp nào là <b>từ đồng âm</b>?', pick(DA), sample(NN, 3), 'Từ đồng âm: phát âm giống nhau, nghĩa khác hẳn, không liên quan.');
    return Q('Cặp nào là <b>từ nhiều nghĩa</b> (nghĩa gốc – nghĩa chuyển)?', pick(NN), sample(DA, 3), 'Từ nhiều nghĩa: các nghĩa có liên hệ với nhau (nghĩa chuyển sinh ra từ nghĩa gốc).');
  }

  /* ---------- Đại từ (lớp 5) ---------- */
  const DT = [['Hôm nay tôi được điểm mười.', 'tôi', 1], ['Chúng mình cùng chơi nhé!', 'Chúng mình', 1], ['Cậu có khỏe không?', 'Cậu', 2], ['Các bạn hãy giữ trật tự.', 'Các bạn', 2],
    ['Nó chạy rất nhanh.', 'Nó', 3], ['Họ đang gặt lúa ngoài đồng.', 'Họ', 3], ['Tớ sẽ đợi ở cổng trường.', 'Tớ', 1], ['Chúng nó rủ nhau đi đá bóng.', 'Chúng nó', 3]];
  const NG = { 1: 'ngôi thứ nhất (người nói)', 2: 'ngôi thứ hai (người nghe)', 3: 'ngôi thứ ba (người được nói tới)' };
  function daituNC() {
    const s = pick(DT);
    if (Math.random() < .5) return Q(`Đại từ “${s[1]}” trong câu “${s[0]}” chỉ ngôi nào?`, cap(NG[s[2]]), Object.keys(NG).filter(k => +k !== s[2]).map(k => cap(NG[k])).concat(['Không phải đại từ']), `“${s[1]}” chỉ ${NG[s[2]]}.`);
    return Q(`Câu nào có đại từ chỉ <b>${NG[s[2]]}</b>?`, s[0], sample(DT.filter(x => x[2] !== s[2]), 3).map(x => x[0]), `Đại từ “${s[1]}” chỉ ${NG[s[2]]}.`);
  }

  /* ---------- Câu ghép, cặp kết từ (lớp 5) ---------- */
  const CG = { 'nguyên nhân – kết quả': ['Vì trời mưa to nên trận đấu bị hoãn.', 'Nhờ bạn bè giúp đỡ mà Lan tiến bộ nhanh.', 'Do đường trơn nên xe đi rất chậm.'],
    'tương phản': ['Tuy nhà xa nhưng Hùng chưa đi học muộn bao giờ.', 'Mặc dù trời rét nhưng bà vẫn dậy sớm.', 'Trời đã tối, nhưng bố vẫn chưa về.'],
    'điều kiện – kết quả': ['Nếu ngày mai trời đẹp thì lớp em đi cắm trại.', 'Hễ gió mùa về thì cây bàng rụng lá.', 'Giá em chăm hơn thì em đã đạt giải.'],
    'tăng tiến': ['Không những Mai học giỏi mà bạn còn hát hay.', 'Chẳng những cây cho bóng mát mà cây còn cho quả ngọt.'] };
  const DON = ['Lan và Mai cùng đi học.', 'Bạn Nam vừa học giỏi vừa hát hay.', 'Sáng nay, trên cành cây, chim hót líu lo.', 'Những chiếc lá vàng rơi xuống mặt hồ.', 'Vì trời mưa, chúng em nghỉ tập thể dục.'];
  function caughepNC() {
    const k = pick(Object.keys(CG)), s = pick(CG[k]), t = ri(0, 2), others = Object.keys(CG).filter(x => x !== k);
    if (t === 0) return Q(`Câu ghép “${s}” biểu thị quan hệ gì giữa các vế?`, cap(k), others.map(cap), `Quan hệ ${k}.`);
    if (t === 1) return Q(`Câu ghép nào biểu thị quan hệ <b>${k}</b>?`, s, others.map(x => pick(CG[x])), `“${s}” – quan hệ ${k}.`);
    const d = pick(DON); return Q('Câu nào <b>không phải</b> câu ghép?', d, sample(Object.values(CG).flat(), 3), `“${d}” chỉ có một cụm chủ ngữ – vị ngữ (có thể có nhiều chủ ngữ, vị ngữ hoặc trạng ngữ) nên là câu đơn.`);
  }

  /* ---------- Liên kết câu (lớp 5) ---------- */
  const LK = [['Cô bé rất chăm chỉ.', 'Vì thế, năm nào em cũng là học sinh giỏi.', 'Vì thế', 'Dùng từ ngữ nối'], ['Ông em trồng một cây xoài.', 'Cây xoài ấy nay đã sai trĩu quả.', 'Cây xoài', 'Lặp từ ngữ'],
    ['Thánh Gióng đánh tan giặc Ân.', 'Người cưỡi ngựa sắt bay về trời.', 'Người', 'Thay thế từ ngữ'], ['Mẹ đi chợ từ sớm.', 'Sau đó, mẹ nấu bữa sáng cho cả nhà.', 'Sau đó', 'Dùng từ ngữ nối'],
    ['Hà Nội có Hồ Gươm.', 'Thủ đô còn có nhiều di tích nổi tiếng khác.', 'Thủ đô', 'Thay thế từ ngữ'], ['Tôi yêu những trang sách.', 'Sách cho tôi bao điều kì diệu.', 'Sách', 'Lặp từ ngữ'],
    ['Trời mưa rất to.', 'Tuy nhiên, các bạn vẫn đến lớp đúng giờ.', 'Tuy nhiên', 'Dùng từ ngữ nối'], ['Chú chó Mực rất khôn.', 'Nó biết ra cổng đón em mỗi chiều.', 'Nó', 'Thay thế từ ngữ']];
  function lienketNC() {
    const [a, b, w, k] = pick(LK), words = b.replace(/[.,]/g, '').split(' ').filter(x => !w.split(' ').includes(x) && x.length > 2);
    if (Math.random() < .5) return Q(`Từ ngữ nào giúp câu sau liên kết với câu trước? “${a} ${b}”`, w, sample(words, 3), `“${w}”: ${k.toLowerCase()}.`);
    return Q(`Hai câu “${a} ${b}” liên kết với nhau bằng cách nào?`, k, ['Lặp từ ngữ', 'Thay thế từ ngữ', 'Dùng từ ngữ nối', 'Không liên kết'].filter(x => x !== k), `Từ ngữ liên kết: “${w}”.`);
  }

  /* ---------- Thành ngữ trong ngữ cảnh (lớp 3–5) ---------- */
  const TNG = [['Hai bạn ấy lúc nào cũng có nhau, quấn quýt ___.', 'như hình với bóng', ['như nước với lửa', 'như chó với mèo', 'như mò kim đáy bể']],
    ['Hai anh em ghét nhau, gặp nhau là cãi, chẳng khác gì ___.', 'chó với mèo', ['hình với bóng', 'chân với tay', 'tre già măng mọc']],
    ['Bài này dễ ___, em làm xong ngay.', 'như trở bàn tay', ['như mò kim đáy bể', 'như lên trời', 'như nước đổ lá khoai']],
    ['Tìm chiếc khuyên tai bé tí giữa bãi cát khó ___.', 'như mò kim đáy bể', ['như trở bàn tay', 'như hình với bóng', 'như tên bắn']],
    ['Chú ngựa phi nhanh ___.', 'như tên bắn', ['như rùa bò', 'như sên', 'như trở bàn tay']],
    ['Khuyên mãi mà nó chẳng nghe, đúng là ___.', 'nước đổ lá khoai', ['uống nước nhớ nguồn', 'lá lành đùm lá rách', 'tre già măng mọc']],
    ['Lớp trước nghỉ, lớp sau tiếp nối, đúng là ___.', 'tre già măng mọc', ['nước đổ lá khoai', 'đầu voi đuôi chuột', 'chó với mèo']],
    ['Hứa làm báo tường thật lớn, làm vài hôm rồi bỏ, thật là ___.', 'đầu voi đuôi chuột', ['tre già măng mọc', 'chân cứng đá mềm', 'một nắng hai sương']],
    ['Các chú bộ đội hành quân vượt núi, ___.', 'chân cứng đá mềm', ['đầu voi đuôi chuột', 'nước đổ lá khoai', 'mò kim đáy bể']],
    ['Bác nông dân ___ trên đồng ruộng để làm ra hạt gạo.', 'một nắng hai sương', ['đầu voi đuôi chuột', 'chó với mèo', 'nước đổ lá khoai']],
    ['Mới gặp lần đầu mà hai bạn đã ___, nói chuyện mãi không thôi.', 'tâm đầu ý hợp', ['mỗi người một ngả', 'nước với lửa', 'đầu voi đuôi chuột']]];
  function thanhnguNC() { const [s, c, w] = pick(TNG); return Q(`Chọn thành ngữ thích hợp điền vào chỗ trống: “${s}”`, c, w, `“${s.replace('___', c)}”`); }

  /* ---------- Đếm lỗi chính tả trong đoạn (lớp 2–5) ---------- */
  function demloi() {
    const SAI = A.SAI || [], ss = sample(SAI, 3), k = ri(0, 3), bad = new Set(sample([0, 1, 2], k));
    const txt = ss.map((r, i) => bad.has(i) ? r[0].replace(r[1], r[2]) : r[0]).join(' ');
    const opts = ['Không có lỗi', '1 lỗi', '2 lỗi', '3 lỗi'];
    return Q(`Đoạn văn sau có mấy từ viết <b>sai chính tả</b>?<br><i>${txt}</i>`, opts[k], opts.filter((_, i) => i !== k), k ? `Từ sai: ${ss.filter((_, i) => bad.has(i)).map(r => `“${r[2]}” → “${r[1]}”`).join(', ')}.` : 'Đoạn văn không có lỗi chính tả.');
  }

  const T = (id, name, icon, g1, g2, mang, tips, gen) => ({ id, name, icon, g1, g2, mang, tips, gen });
  const K = s => `Sách KNTT: ${s}.`;
  ADV_TV.push(
    T('k_tuloai', 'Từ loại trong câu', '🏷️', 2, 5, 'ltvc', [[K('lớp 2–3 từ chỉ sự vật, hoạt động, đặc điểm; lớp 4 danh từ, động từ, tính từ'), 'Hỏi từng từ: chỉ người/vật? chỉ việc làm? chỉ màu sắc, tính nết?'], 'Bỏ sót từ chỉ đặc điểm đứng sau danh từ.'], tuloaiNC),
    T('k_sosanh', 'So sánh nâng cao', '⚖️', 3, 5, 'ltvc', [[K('lớp 3, các bài So sánh'), 'Tìm A (sự vật được so sánh), đặc điểm, từ so sánh và B.'], 'Nhầm vị trí A và B.'], sosanhNC),
    T('k_mucdich', 'Câu hỏi dùng để làm gì?', '❓', 3, 5, 'ltvc', [[K('lớp 3 câu hỏi, câu khiến, câu cảm'), 'Câu hỏi còn dùng để nhờ, khen, chê, khẳng định.'], 'Thấy dấu chấm hỏi là cho rằng để hỏi.'], mucdich),
    T('k_daucau', 'Dấu câu nâng cao', '❝', 3, 5, 'ltvc', [[K('lớp 3–5 dấu hai chấm, dấu gạch ngang, dấu ngoặc kép'), 'Mỗi dấu có nhiều công dụng: xét vị trí của dấu trong câu.'], 'Nhầm gạch ngang chú thích với gạch ngang nối liên danh.'], daucauNC),
    T('k_nhanhoa', 'Nhân hóa nâng cao', '🌞', 4, 5, 'ltvc', [[K('lớp 4, Biện pháp nhân hóa'), 'Ba cách: gọi vật bằng từ gọi người; tả vật bằng từ tả người; trò chuyện với vật như người.'], 'Chọn tên sự vật thay vì từ ngữ nhân hóa.'], nhanhoaNC),
    T('k_cnvn', 'Chủ ngữ, vị ngữ, trạng ngữ', '🧱', 4, 5, 'ltvc', [[K('lớp 4, Hai thành phần chính của câu, Trạng ngữ'), 'Tách trạng ngữ ra trước (trước dấu phẩy), rồi tìm chủ ngữ, vị ngữ.'], 'Lấy thiếu từ của chủ ngữ hoặc vị ngữ.'], cnvnNC),
    T('k_dongnghia', 'Đồng nghĩa và sắc thái', '🪞', 5, 5, 'ltvc', [[K('lớp 5, Từ đồng nghĩa'), 'Đồng nghĩa không hoàn toàn khác nhau về sắc thái: kính trọng, mức độ…'], 'Chọn từ đúng nghĩa nhưng sai sắc thái.'], dongnghiaNC),
    T('k_danghia', 'Nhiều nghĩa hay đồng âm?', '🎭', 5, 5, 'ltvc', [[K('lớp 5, Từ đa nghĩa'), 'Các nghĩa có liên quan → từ nhiều nghĩa; không liên quan → đồng âm.'], 'Nhầm “chân bàn” là đồng âm.'], danghiaNC),
    T('k_daitu', 'Đại từ xưng hô', '🙋', 5, 5, 'ltvc', [[K('lớp 5, Đại từ, Đại từ xưng hô'), 'Ngôi 1: người nói; ngôi 2: người nghe; ngôi 3: người được nói tới.'], 'Nhầm “chúng mình” là ngôi thứ hai.'], daituNC),
    T('k_caughep', 'Câu ghép và cặp kết từ', '🔗', 5, 5, 'ltvc', [[K('lớp 5, Câu ghép, Cặp kết từ'), 'Đếm số cụm chủ ngữ – vị ngữ; xét cặp kết từ để biết quan hệ.'], 'Coi câu có hai vị ngữ chung một chủ ngữ là câu ghép.'], caughepNC),
    T('k_lienket', 'Liên kết câu', '🧵', 5, 5, 'ltvc', [[K('lớp 5, Liên kết câu bằng lặp, thay thế, từ ngữ nối'), 'Tìm từ ở câu sau nhắc lại, thay thế hoặc nối với câu trước.'], 'Bỏ sót từ nối ở đầu câu sau.'], lienketNC),
    T('k_thanhngu', 'Thành ngữ trong câu', '💬', 3, 5, 'tuvung', [['Đọc cả câu để hiểu tình huống, rồi chọn thành ngữ có ý nghĩa hợp.'], 'Chọn thành ngữ quen nhưng sai nghĩa.'], thanhnguNC),
    T('k_demloi', 'Đếm lỗi chính tả', '🔎', 2, 5, 'chinhta', [['Đọc chậm từng từ, chú ý s/x, ch/tr, r/d/gi, l/n, hỏi/ngã.'], 'Đếm nhầm vì đọc lướt.'], demloi),
  );

  const MANG = { vantieng: 'chinhta', saict: 'chinhta', sapxep: 'ltvc', loicau: 'ltvc', tutu: 'ltvc', gheptu: 'tuvung', khacnhom: 'tuvung', tucngu: 'tuvung', nghia: 'tuvung', layghep: 'tuvung', hanviet: 'tuvung', dongam: 'tuvung', doan: 'doc', camthu: 'doc', caudo: 'vui' };
  ADV_TV.forEach(t => { t.mang = t.mang || MANG[t.id] || 'vui'; });
  window.ADV_TV_MANG = [['ltvc', '📝 Luyện từ và câu (theo bài học sách KNTT)'], ['tuvung', '📚 Vốn từ, thành ngữ, tục ngữ'], ['chinhta', '✍️ Chính tả'], ['doc', '🌷 Đọc hiểu, cảm thụ'], ['vui', '🧩 Trạng Nguyên – Tiếng Việt vui']];
})();

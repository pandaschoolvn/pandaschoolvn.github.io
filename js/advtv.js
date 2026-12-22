/* PandaSchool – Tiếng Việt NÂNG CAO lớp 1–5 (kiểu Trạng Nguyên, thi học sinh giỏi). Nội dung tự soạn.
   Nạp sau advanced.js và tiengviet1.js. */
'use strict';
(() => {
  const rows = s => s.trim().split('\n').map(x => x.trim().split('|'));
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const byGrade = (g, lo, hi) => g <= 2 ? lo : hi;

  /* ---------- sắp xếp từ thành câu ---------- */
  const SX = {
    1: ['Cây bàng rất to.', 'Con gà gáy vang.', 'Em đi học đều.', 'Bố đọc báo mới.', 'Hoa sen rất thơm.', 'Con thỏ ăn cỏ.', 'Bà nấu cơm ngon.', 'Chim hót trên cành.', 'Chú voi có vòi dài.', 'Cá bơi dưới ao.'],
    2: ['Chúng em chăm chỉ học bài.', 'Đàn kiến tha mồi về tổ.', 'Bông hoa hồng nở rất đẹp.', 'Mẹ mua cho em quyển vở mới.', 'Các bạn nhảy dây ở sân trường.', 'Ông em trồng nhiều cây ăn quả.', 'Chú mèo mướp nằm sưởi nắng.', 'Bầu trời hôm nay trong xanh.', 'Em tưới nước cho luống rau.', 'Bác bảo vệ đánh trống vào lớp.'],
    3: ['Những cánh diều bay lượn trên bầu trời.', 'Dòng sông quê em uốn quanh cánh đồng.', 'Cô giáo giảng bài bằng giọng nói ấm áp.', 'Đàn bò thung thăng gặm cỏ bên sườn đồi.', 'Tiếng ve râm ran trong vòm lá xanh.', 'Các bác nông dân đang gặt lúa ngoài đồng.', 'Mặt trời từ từ nhô lên sau rặng tre.', 'Bạn Lan giúp em bé nhặt chiếc mũ rơi.', 'Hoa phượng thắp lửa đỏ rực khắp sân trường.', 'Chú công nhân xây những ngôi nhà cao tầng.'],
  };
  function sapxep(g) {
    const s = pick(SX[Math.min(g, 3)]), ws = s.slice(0, -1).split(' '), wrong = new Set(); let guard = 0;
    const lc = w => /^(Lan|Mai|Nam)$/.test(w) ? w : w.toLowerCase();
    const kept = a => a.filter((w, i) => i && ws.indexOf(w) === ws.indexOf(a[i - 1]) + 1).length;
    while (wrong.size < 3 && guard++ < 300) { const a = shuf(ws.slice()); if (kept(a) <= 1) wrong.add(cap(a.map(lc).join(' ')) + '.'); }
    return Q(`Sắp xếp thành câu đúng: <b>${shuf(ws.map(lc)).join(' / ')}</b>`, s, [...wrong], `Câu đúng: ${s}`);
  }

  /* ---------- ghép tiếng thành từ ---------- */
  const GHEP = rows(`
    học|sinh,hành,tập,bài|bàn,mưa,xanh
    nhà|cửa,trường,bếp,sàn|chạy,ngủ,vui
    xe|đạp,máy,buýt,lửa|hát,đỏ,mèo
    bạn|bè,thân,học,gái|nước,cao,ăn
    quê|hương,nhà,ngoại,nội|bút,chậm,ngồi
    yêu|thương,mến,quý,dấu|ghế,sông,cứng
    sách|vở,giáo khoa,truyện,báo|ngọt,bay,cười
    vui|vẻ,sướng,mừng,tươi|sắt,đá,bảng
    mùa|xuân,hè,thu,đông|kéo,dép,hiền
    cây|cối,bàng,xanh,cảnh|ngoan,nghĩ,mỏi
    đất|nước,đai,liền,sét|vở,khóc,nhanh
    thầy|giáo,cô,trò,thuốc|lạnh,tròn,dừa
    chăm|chỉ,sóc,lo,học|đỏ,ghế,mưa
    dũng|cảm,sĩ,mãnh,khí|bàn,ăn,xanh`);
  function ghepTu() {
    const [h, good, bad] = pick(GHEP), G = good.split(','), B = bad.split(',');
    if (Math.random() < .5) return Q(`Tiếng nào ghép với “<b>${h}</b>” để tạo thành từ có nghĩa?`, pick(G), B, `Ví dụ: ${G.map(x => h + ' ' + x).join(', ')}.`);
    const odd = pick(B); return Q(`Tiếng nào <b>không</b> ghép được với “<b>${h}</b>” thành từ?`, odd, sample(G, 3), `Ghép được: ${G.map(x => h + ' ' + x).join(', ')}.`);
  }

  /* ---------- từ khác nhóm ---------- */
  const NHOM = rows(`
    con vật nuôi|trâu,bò,lợn,gà,vịt,chó,mèo
    con vật sống trong rừng|hổ,báo,voi,hươu,gấu,khỉ,sói
    đồ dùng học tập|bút,thước,tẩy,vở,sách,com-pa,bảng con
    người trong gia đình|ông,bà,bố,mẹ,anh,chị,em
    nghề nghiệp|bác sĩ,giáo viên,công nhân,nông dân,kĩ sư,phi công,thợ may
    loài hoa|hồng,cúc,sen,lan,huệ,đào,mai
    loại quả|cam,xoài,ổi,táo,chuối,mít,bưởi
    hoạt động|chạy,nhảy,viết,đọc,hát,bơi,leo
    màu sắc|đỏ,vàng,tím,nâu,hồng nhạt,xanh lơ,trắng tinh
    tính tốt|chăm chỉ,trung thực,dũng cảm,lễ phép,nhân hậu,khiêm tốn,tiết kiệm
    hiện tượng thời tiết|mưa,nắng,gió,bão,sương,sấm,chớp`);
  function khacnhom() {
    const [a, b] = sample(NHOM, 2), good = sample(a[1].split(','), 3), odd = pick(b[1].split(',').filter(x => !a[1].split(',').includes(x)));
    return Q('Từ nào <b>không</b> cùng nhóm với các từ còn lại?', odd, good, `${good.join(', ')}: chỉ ${a[0]}; “${odd}” thì không.`);
  }

  /* ---------- tiếng cùng vần (lớp 1–2) ---------- */
  function vanTieng() {
    const V = TV1.VAN, keys = Object.keys(V).filter(k => V[k].length >= 2), k = pick(keys), [a, b] = sample(V[k], 2);
    if (a.s === b.s) return null;
    const wrong = sample(keys.filter(x => x !== k), 3).map(x => pick(V[x]).s);
    return Q(`Tiếng nào <b>cùng vần</b> với tiếng “<b>${a.s}</b>”?`, b.s, wrong, `“${a.s}” và “${b.s}” cùng vần ${k}.`);
  }

  /* ---------- câu đố chữ ---------- */
  const DO = rows(`
    Tiếng “ca” thêm dấu sắc thành con gì?|cá|cà,cả,cạ
    Tiếng “bo” thêm dấu huyền thành con gì?|bò|bó,bỏ,bọ
    Tiếng “ho” thêm mũ và dấu hỏi thành con gì?|hổ|hồ,hỗ,hộ
    Tiếng “de” thêm mũ và dấu sắc thành con gì?|dế|dề,dể,dệ
    Tiếng “rua” thêm dấu huyền thành con gì?|rùa|rúa,rủa,rụa
    Tiếng “cưa” thêm dấu hỏi thành bộ phận nào của ngôi nhà?|cửa|cữa,cứa,cựa
    Tiếng “trăng” bỏ “tr”, thêm “m” thành gì?|măng|mắng,mặn,mâm
    Tiếng “sao” thêm dấu huyền thành vật dùng để phơi quần áo. Đó là gì?|sào|sáo,sảo,sạo
    Chữ “bàn” thay âm đầu “b” bằng “đ” được tiếng nào?|đàn|đành,đàm,đằn
    Tiếng “mưa” thay “m” bằng “d” được tên loại quả nào?|dưa|dừa,dứa,dựa
    Tiếng “voi” thay “v” bằng “c”, thêm dấu huyền thành vật để thổi. Đó là gì?|còi|cói,cỏi,cọi
    Tiếng “mai” thay “m” bằng “t” được bộ phận nào của cơ thể?|tai|tay,tài,tải
    Tiếng “chó” bỏ dấu sắc, thêm dấu nặng thành nơi mua bán. Đó là gì?|chợ|chọ,chờ,chỗ
    Tiếng “cam” thêm dấu huyền thành việc làm nào sau đây?|càm (càm ràm)|cám (cám gạo),cảm (cảm ơn),cạm (cạm bẫy)
    Tiếng “nắng” thay “n” bằng “tr” được tiếng nào?|trắng|trăng,trắm,chắng`)
    .filter(r => !/thành việc làm|thành nơi mua bán/.test(r[0]));
  function caudo() { const [q, c, w] = pick(DO); return Q(`🧩 ${q}`, c, w.split(','), `Đáp án: ${c}.`); }

  /* ---------- điền tục ngữ, thành ngữ ---------- */
  const TUC = rows(`
    Uống nước nhớ ___.|nguồn|suối,sông,giếng
    Ăn quả nhớ kẻ trồng ___.|cây|hoa,rau,lúa
    Lá lành đùm lá ___.|rách|úa,héo,khô
    Có công mài sắt, có ngày nên ___.|kim|dao,búa,kéo
    Một cây làm chẳng nên ___.|non|núi,rừng,đồi
    Gần mực thì đen, gần đèn thì ___.|rạng|sáng,trắng,đỏ
    Đi một ngày đàng, học một ___ khôn.|sàng|rổ,thúng,bồ
    Anh em như thể tay ___.|chân|vai,đầu,mắt
    Chị ngã em ___.|nâng|đỡ,dìu,kéo
    Học thầy không tày học ___.|bạn|cô,sách,anh
    Tốt gỗ hơn tốt nước ___.|sơn|bóng,sông,mưa
    Kính trên ___ dưới.|nhường|nhịn,yêu,thương
    Không thầy đố mày làm ___.|nên|được,xong,giỏi
    Thương người như thể thương ___.|thân|mình,nhà,bạn
    Công cha như núi ___ Sơn.|Thái|Trường,Hoành,Hồng
    Nước chảy đá ___.|mòn|trôi,vỡ,lăn
    Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa ___ nhau.|lòng|ý,tai,bụng
    Nhiễu điều phủ lấy giá ___.|gương|sách,đèn,tranh
    Bầu ơi thương lấy ___ cùng.|bí|cà,mướp,dưa
    Đói cho sạch, rách cho ___.|thơm|đẹp,lành,sang`);
  function tucngu() { const [q, c, w] = pick(TUC); return Q(`Điền từ còn thiếu: “${q}”`, c, w.split(','), `“${q.replace('___', c)}”`); }

  /* ---------- tìm từ viết sai trong câu ---------- */
  const SAI = rows(`
    Buổi sớm, sương còn đọng trên lá non.|sương|xương
    Đàn chim sẻ ríu rít ngoài sân.|ríu rít|díu dít
    Bạn Nam chăm chỉ học bài.|chăm chỉ|trăm chỉ
    Mẹ dịu dàng ru em ngủ.|dịu dàng|rịu ràng
    Cây tre xanh tỏa bóng mát.|tre|che
    Dòng sông lấp lánh dưới nắng.|lấp lánh|nấp nánh
    Chúng em giữ gìn sách vở sạch sẽ.|giữ gìn|dữ dìn
    Ông em kể chuyện cổ tích rất hay.|kể chuyện|kể truyện
    Bà ngoại trồng một giàn mướp trước sân.|giàn|dàn
    Em suy nghĩ rất kĩ trước khi làm bài.|suy nghĩ|suy nghỉ
    Sau cơn mưa, cầu vồng hiện lên rực rỡ.|rực rỡ|rực rở
    Cả lớp sôi nổi phát biểu ý kiến.|sôi nổi|xôi nổi
    Chú bộ đội dũng cảm canh giữ biển trời.|dũng cảm|dủng cảm
    Trên cành cây, chim non đang há mỏ chờ mẹ.|chờ|trờ
    Cánh đồng lúa chín vàng trải rộng mênh mông.|trải rộng|chải rộng
    Bạn Lan có giọng hát trong trẻo.|trong trẻo|chong chẻo`);
  function saiCT() {
    const [s, good, bad] = pick(SAI), shown = s.replace(good, bad);
    const words = shown.replace(/[.,]/g, '').split(' ').filter(w => !bad.split(' ').includes(w) && w.length > 1);
    return Q(`Từ nào viết <b>sai chính tả</b> trong câu: “${shown}”`, bad, sample(words, 3), `Viết đúng là “${good}”.`);
  }

  /* ---------- nghĩa của từ ---------- */
  const NGHIA = rows(`
    Cố gắng làm việc đều đặn, không lười|chăm chỉ
    Không sợ nguy hiểm, khó khăn|dũng cảm
    Nói đúng sự thật, không gian dối|trung thực
    Yêu thương, giúp đỡ mọi người|nhân hậu
    Không tự cho mình là hơn người|khiêm tốn
    Rộng đến mức như không có giới hạn|bao la
    Cùng góp sức làm một việc chung|đoàn kết
    Dùng của cải, thời gian đúng mức, không phí phạm|tiết kiệm
    Nhớ và biết ơn người đã giúp mình|hiếu nghĩa
    Nhanh trí, hiểu bài và xử lí giỏi|thông minh
    Lặng lẽ, không có tiếng ồn|yên tĩnh
    Biết cư xử đúng mực với người trên|lễ phép
    Chịu đựng bền bỉ, không bỏ dở|kiên trì`);
  function nghia() {
    const [d, w] = pick(NGHIA), others = sample(NGHIA.filter(x => x[1] !== w), 3);
    if (Math.random() < .5) return Q(`Từ nào có nghĩa là: “<i>${d}</i>”?`, w, others.map(x => x[1]), `${cap(w)}: ${d.toLowerCase()}.`);
    return Q(`Từ “<b>${w}</b>” có nghĩa là gì?`, d, others.map(x => x[0]), `${cap(w)}: ${d.toLowerCase()}.`);
  }

  /* ---------- từ ghép, từ láy ---------- */
  const LAY = ['lung linh', 'long lanh', 'rì rào', 'xinh xắn', 'chăm chỉ', 'nhanh nhẹn', 'đo đỏ', 'lao xao', 'thăm thẳm', 'mênh mông', 'rực rỡ', 'khéo léo', 'lấp ló', 'ngoan ngoãn', 'róc rách', 'mải miết', 'bồng bềnh', 'vội vàng'];
  const GH = ['bàn ghế', 'quần áo', 'sách vở', 'xe đạp', 'hoa hồng', 'núi sông', 'học hành', 'nhà cửa', 'ăn uống', 'bút chì', 'cây cối', 'đất nước', 'vui mừng', 'tươi tốt', 'làng xóm', 'mưa gió'];
  function layghep() {
    const lay = Math.random() < .5, c = pick(lay ? LAY : GH);
    return Q(`Từ nào là <b>${lay ? 'từ láy' : 'từ ghép'}</b>?`, c, sample(lay ? GH : LAY, 3), lay ? `“${c}” là từ láy: các tiếng giống nhau về âm đầu, vần hoặc cả tiếng.` : `“${c}” là từ ghép: các tiếng có quan hệ với nhau về nghĩa.`);
  }

  /* ---------- từ đồng âm ---------- */
  const DA = rows(`
    Con ngựa đá đá con ngựa đá.|đá|một nghĩa là hòn đá, một nghĩa là dùng chân hất
    Ruồi đậu mâm xôi đậu.|đậu|một nghĩa là dừng lại, một nghĩa là hạt đỗ
    Kiến bò đĩa thịt bò.|bò|một nghĩa là di chuyển, một nghĩa là con bò
    Bác đang bác trứng cho cả nhà ăn sáng.|bác|một nghĩa là cách xưng hô, một nghĩa là làm chín trứng
    Chúng em bàn nhau kê lại bàn học.|bàn|một nghĩa là trao đổi, một nghĩa là đồ vật
    Mùa thu, mẹ đi thu tiền điện.|thu|một nghĩa là mùa, một nghĩa là nhận tiền
    Năm nay em vừa tròn năm tuổi.|năm|một nghĩa là thời gian 12 tháng, một nghĩa là số 5
    Cái cuốc này dùng để cuốc đất.|cuốc|một nghĩa là dụng cụ, một nghĩa là xới đất
    Ba em trồng ba cây cau.|ba|một nghĩa là bố, một nghĩa là số 3
    Con đường này rải rất nhiều đường.|đường|một nghĩa là lối đi, một nghĩa là chất ngọt
    Chị Sáu mua sáu quả cam.|sáu|một nghĩa là tên người, một nghĩa là số 6
    Lá cờ tung bay, ông em ngồi đánh cờ.|cờ|một nghĩa là vải có hình biểu tượng, một nghĩa là trò chơi`);
  function dongam() {
    const [s, w, m] = pick(DA), others = sample(DA.filter(x => x[1] !== w), 3);
    if (Math.random() < .5) return Q(`Từ nào là <b>từ đồng âm</b> trong câu: “${s}”`, w, sample(s.replace(/[.,]/g, '').split(' ').map(x => x.toLowerCase()).filter(x => x !== w), 3), `“${w}”: ${m}.`);
    return Q(`Hai từ “<b>${w}</b>” trong câu “${s}” có nghĩa thế nào?`, cap(m), others.map(x => cap(x[2])), `Đồng âm: phát âm giống nhau nhưng nghĩa khác nhau. ${cap(m)}.`);
  }

  /* ---------- nghĩa yếu tố Hán Việt ---------- */
  const HV = rows(`
    đồng|cùng|đồng bào,đồng đội,đồng hương,đồng lòng|đồng ruộng,đồng tiền,tượng đồng
    thiên|trời|thiên nhiên,thiên văn,thiên thanh|thiên vị,thiên lệch,thiên đô
    hữu|bạn bè|bằng hữu,hữu nghị,chiến hữu|hữu ích,hữu hạn,sở hữu
    nhân|người|nhân dân,nhân loại,công nhân|nhân ái,nguyên nhân,nhân bánh
    quốc|nước|quốc kì,quốc ca,tổ quốc|cuốc đất,cuốc bộ,con cuốc
    gia|nhà|gia đình,gia sản,gia súc|gia vị,tham gia,gia tăng`);
  function hanviet() {
    const [t, m, good, bad] = pick(HV);
    return Q(`Tiếng “<b>${t}</b>” trong từ nào có nghĩa là “<b>${m}</b>”?`, pick(good.split(',')), bad.split(','), `${good}: “${t}” nghĩa là ${m}.`);
  }

  /* ---------- câu đúng, câu thiếu thành phần ---------- */
  const TRON = ['Chiếc cặp của em còn rất mới.', 'Đàn bướm bay lượn quanh vườn hoa.', 'Bạn Hà là lớp trưởng gương mẫu.', 'Sáng nay, cả lớp đi thăm bảo tàng.', 'Những bông lúa trĩu hạt.', 'Ông em chăm sóc vườn cây mỗi ngày.'];
  const THIEU_VN = ['Bạn Minh, người học giỏi nhất lớp em.', 'Chiếc áo len màu xanh mà bà đan cho em.', 'Hình ảnh đàn chim én bay về từ phương nam.', 'Những kỉ niệm đẹp dưới mái trường thân yêu.', 'Cánh đồng lúa chín vàng của quê hương em.', 'Tiếng cười giòn tan của các bạn trong giờ ra chơi.'];
  const THIEU_CN = ['Trên cành cây, hót líu lo suốt buổi sáng.', 'Qua câu chuyện này, cho em thấy lòng dũng cảm.', 'Với sự cố gắng của mình, đã đạt điểm cao.', 'Ngoài đồng, đang gặt lúa rất khẩn trương.', 'Khi về đến nhà, liền chạy đi tìm bà.', 'Nhờ chăm chỉ tập luyện, đã bơi rất giỏi.'];
  function loicau() {
    const cn = Math.random() < .5;
    if (Math.random() < .35) return Q('Câu nào viết <b>đủ</b> chủ ngữ và vị ngữ?', pick(TRON), [pick(THIEU_CN), ...sample(THIEU_VN, 2)], 'Câu đủ thành phần trả lời được cả “Ai/Cái gì?” và “Làm gì/Thế nào/Là gì?”.');
    return Q(`Câu nào <b>thiếu ${cn ? 'chủ ngữ' : 'vị ngữ'}</b>?`, pick(cn ? THIEU_CN : THIEU_VN), sample(TRON, 3), cn ? 'Câu này không cho biết ai (cái gì) thực hiện.' : 'Câu này mới chỉ nêu sự vật, chưa nói sự vật đó làm gì, thế nào.');
  }

  /* ---------- biện pháp tu từ ---------- */
  const TUTU = {
    'So sánh': ['Trăng khuyết trông như con thuyền nhỏ.', 'Tiếng suối trong như tiếng hát xa.', 'Đôi bàn tay mẹ ấm hơn ngọn lửa.', 'Lá bàng đỏ tựa ánh đèn lồng.', 'Cây gạo sừng sững như một tháp đèn khổng lồ.', 'Mái tóc bà trắng như mây.'],
    'Nhân hóa': ['Ông sấm vỗ tay cười khanh khách.', 'Chị ong chăm chỉ đi tìm mật từ sớm.', 'Cây dừa dang tay đón gió.', 'Bác đồng hồ cần mẫn đếm từng phút.', 'Những giọt sương còn ngái ngủ trên lá.', 'Anh gió tinh nghịch giật chiếc mũ của em.'],
    'Điệp từ, điệp ngữ': ['Học, học nữa, học mãi.', 'Mưa trên mái ngói, mưa trên lá chuối, mưa trên vai mẹ.', 'Tre giữ làng, tre giữ nước, tre giữ mái nhà tranh.', 'Đây là trời của chúng ta, đây là đất của chúng ta.', 'Em yêu màu đỏ, em yêu màu xanh, em yêu màu vàng.'],
  };
  function tutu() {
    const k = pick(Object.keys(TUTU)), s = pick(TUTU[k]), other = Object.keys(TUTU).filter(x => x !== k);
    if (Math.random() < .5) return Q(`Câu “${s}” sử dụng biện pháp tu từ nào?`, k, [...other, 'Câu hỏi tu từ'], `Đây là biện pháp ${k.toLowerCase()}.`);
    return Q(`Câu nào sử dụng biện pháp <b>${k.toLowerCase()}</b>?`, s, [...other.map(x => pick(TUTU[x])), 'Sáng nay, em đi học lúc bảy giờ.'], `Câu này dùng biện pháp ${k.toLowerCase()}.`);
  }

  /* ---------- cảm thụ thơ ---------- */
  const THO = [
    ['Bà ngồi xâu chỉ luồn kim<br>Mắt mờ tay chậm, bà tìm mãi thôi<br>Cháu rằng: “Để cháu, bà ơi!”<br>Sợi chỉ qua lỗ, bà cười hiền sao.', ['Bà đang làm gì?;Xâu chỉ luồn kim;Nấu cơm;Đọc báo;Tưới cây', 'Vì sao bà xâu mãi không được?;Vì mắt mờ, tay chậm;Vì chỉ quá ngắn;Vì trời mưa;Vì bà buồn ngủ', 'Bạn nhỏ là người thế nào?;Biết quan tâm, giúp đỡ bà;Ham chơi;Hay dỗi;Lười biếng', 'Từ “hiền” tả cái gì?;Nụ cười của bà;Sợi chỉ;Cái kim;Bạn nhỏ']],
    ['Mầm non bé xíu nhú lên<br>Vươn vai đón giọt nắng mềm ban mai<br>Gió đưa khe khẽ bên tai:<br>“Lớn nhanh em nhé, ngày mai ra cành.”', ['Đoạn thơ nói về sự vật nào?;Mầm non;Con chim;Dòng suối;Ngôi sao', 'Hình ảnh “vươn vai” dùng biện pháp gì?;Nhân hóa;So sánh;Điệp ngữ;Liệt kê', 'Ai nói với mầm non?;Gió;Nắng;Mưa;Đất', 'Từ nào là từ láy?;khe khẽ;mầm non;ban mai;ngày mai']],
    ['Sông quê như dải lụa đào<br>Ôm làng xóm nhỏ, rì rào sớm trưa<br>Con đò nằm dưới bóng dừa<br>Đợi người qua lại, nắng mưa chẳng nề.', ['Sông quê được so sánh với gì?;Dải lụa đào;Chiếc gương;Con đường;Tấm thảm', 'Con đò đang ở đâu?;Dưới bóng dừa;Giữa biển;Trên bãi cát;Sau đình làng', '“Nắng mưa chẳng nề” nói lên điều gì?;Sự chịu khó, bền bỉ;Sự lười biếng;Trời hay mưa;Đò đã cũ', 'Từ nào gợi âm thanh?;rì rào;dải lụa;làng xóm;bóng dừa']],
    ['Đêm khuya cô vẫn chong đèn<br>Chấm từng trang vở, viết thêm lời hiền<br>Sáng ra em mở trang liền<br>Thấy dòng mực đỏ nở trên giấy hồng.', ['Đêm khuya cô giáo làm gì?;Chấm vở cho học sinh;Đi dạo;Nấu ăn;Xem ti vi', '“Dòng mực đỏ” là gì?;Lời phê của cô;Bông hoa thật;Vết bẩn;Bức tranh', 'Từ “chong đèn” có nghĩa là gì?;Thắp đèn để thức khuya;Tắt đèn đi ngủ;Mua đèn mới;Treo đèn lồng', 'Đoạn thơ ca ngợi điều gì?;Sự tận tụy của cô giáo;Vẻ đẹp của đêm;Đồ dùng học tập;Buổi sáng']],
    ['Hạt mưa gõ cửa mái nhà<br>Tí ta tí tách như là đánh đàn<br>Vườn rau khát nước từ lâu<br>Giờ đây uống mát, tươi màu lá xanh.', ['“Hạt mưa gõ cửa” là biện pháp gì?;Nhân hóa;Điệp ngữ;Liệt kê;Câu hỏi tu từ', 'Tiếng mưa được so sánh với gì?;Đánh đàn;Đánh trống;Thổi sáo;Hát ru', 'Vườn rau thế nào sau mưa?;Tươi xanh;Héo úa;Ngập hết;Không đổi', 'Từ tượng thanh trong đoạn là:;tí tách;vườn rau;khát nước;lá xanh']],
  ];
  function camthu() {
    const [t, qs] = pick(THO), [q, c, ...w] = pick(qs).split(';');
    return Object.assign(Q(q, c, w, 'Đọc lại đoạn thơ rồi chọn đáp án phù hợp nhất.'), { pass: t });
  }

  /* ---------- sắp xếp câu thành đoạn ---------- */
  const DOAN = [
    ['Sáng sớm, em thức dậy.', 'Em đánh răng, rửa mặt.', 'Sau đó, em ăn sáng.', 'Cuối cùng, em đến trường.'],
    ['Bố gieo hạt xuống đất.', 'Ít hôm sau, hạt nảy mầm.', 'Mầm lớn thành cây xanh tốt.', 'Đến mùa, cây ra quả ngọt.'],
    ['Trời bỗng tối sầm lại.', 'Mưa bắt đầu rơi lộp độp.', 'Một lúc sau, mưa tạnh dần.', 'Cầu vồng hiện ra rực rỡ.'],
    ['Đầu tiên, em vo gạo cho sạch.', 'Tiếp theo, em đổ nước vừa đủ.', 'Sau đó, em bật nồi cơm điện.', 'Khi cơm chín, cả nhà cùng ăn.'],
    ['Một chú chim non rơi khỏi tổ.', 'Nam nhìn thấy, liền nâng chim lên.', 'Bạn trèo thang, đặt chim về tổ.', 'Chim mẹ bay đến, hót vui mừng.'],
    ['Kiến tha mồi từ sáng đến tối.', 'Nhờ vậy, tổ kiến đầy thức ăn.', 'Mùa đông đến, trời rét buốt.', 'Đàn kiến vẫn no ấm trong tổ.'],
  ];
  function doan() {
    const d = pick(DOAN), order = shuf([0, 1, 2, 3]), label = o => o.map(i => order.indexOf(i) + 1).join(' – '), wrong = new Set(); let guard = 0;
    while (wrong.size < 3 && guard++ < 100) { const s = label(shuf([0, 1, 2, 3])); if (s !== label([0, 1, 2, 3])) wrong.add(s); }
    return Q(`Sắp xếp các câu thành đoạn văn hợp lí:<br>${order.map((i, k) => `(${k + 1}) ${d[i]}`).join('<br>')}`, label([0, 1, 2, 3]), [...wrong], d.join(' '));
  }

  window.ADV_TV_DATA = { SAI };
  const T = (id, name, icon, g1, g2, tips, gen) => ({ id, name, icon, g1, g2, tips, gen });
  window.ADV_TV = [
    T('vantieng', 'Tiếng cùng vần', '🎵', 1, 2, [['Vần là phần đứng sau âm đầu.', 'Bỏ âm đầu và dấu thanh rồi so phần còn lại.'], 'Chọn tiếng cùng âm đầu thay vì cùng vần.'], vanTieng),
    T('sapxep', 'Sắp xếp từ thành câu', '🔀', 1, 5, [['Tìm người hoặc vật được nói đến trước.', 'Sau đó tìm hoạt động hoặc đặc điểm.'], 'Ghép xong không đọc lại cả câu.'], sapxep),
    T('gheptu', 'Ghép tiếng thành từ', '🧱', 1, 4, [['Thử ghép từng tiếng rồi đọc lên xem có nghĩa không.'], 'Chọn ngay tiếng đầu tiên mà không thử các tiếng khác.'], ghepTu),
    T('khacnhom', 'Từ khác nhóm', '🧺', 1, 5, [['Tìm điểm chung của ba từ, từ còn lại là đáp án.'], 'Chọn theo cách viết thay vì theo nghĩa.'], khacnhom),
    T('caudo', 'Câu đố chữ', '🧩', 1, 5, [['Làm theo từng bước: thêm, bớt, thay chữ hoặc dấu.'], 'Đặt nhầm dấu thanh.'], caudo),
    T('tucngu', 'Điền tục ngữ, thành ngữ', '📜', 2, 5, [['Đọc cả câu, chú ý vần và hai vế đối nhau.'], 'Chọn từ gần nghĩa nhưng không đúng câu quen dùng.'], tucngu),
    T('saict', 'Bắt lỗi chính tả', '🔍', 2, 5, [['Đọc chậm từng từ: s/x, ch/tr, r/d/gi, l/n, hỏi/ngã.'], 'Đọc lướt nên bỏ sót chữ sai.'], saiCT),
    T('doan', 'Sắp xếp câu thành đoạn', '🗂️', 2, 5, [['Tìm câu mở đầu trước.', 'Dựa vào từ nối: sau đó, tiếp theo, cuối cùng.'], 'Không đọc lại cả đoạn sau khi xếp.'], doan),
    T('camthu', 'Cảm thụ thơ', '🌷', 2, 5, [['Đọc đoạn thơ hai lần.', 'Tìm hình ảnh, biện pháp tu từ và tình cảm được gửi gắm.'], 'Trả lời theo suy đoán, không dựa vào câu thơ.'], camthu),
    T('nghia', 'Giải nghĩa từ', '📖', 2, 5, [['Đặt từ vào một câu quen thuộc để đoán nghĩa.'], 'Nhầm các từ cùng chỉ tính tốt.'], nghia),
    T('tutu', 'Biện pháp tu từ', '🎨', 3, 5, [['So sánh: có như, tựa, hơn…', 'Nhân hóa: vật được tả như người.', 'Điệp ngữ: lặp từ để nhấn mạnh.'], 'Thấy lặp một chữ tình cờ đã cho là điệp ngữ.'], tutu),
    T('layghep', 'Từ ghép, từ láy', '🔗', 4, 5, [['Từ láy: các tiếng giống nhau về âm.', 'Từ ghép: các tiếng đều có quan hệ về nghĩa.'], 'Thấy hai tiếng giống âm đầu là cho ngay là từ láy.'], layghep),
    T('loicau', 'Câu thiếu thành phần', '✂️', 4, 5, [['Hỏi: Ai? Cái gì? (chủ ngữ) – Làm gì? Thế nào? (vị ngữ).'], 'Nhầm trạng ngữ hoặc cụm danh từ dài là cả câu.'], loicau),
    T('hanviet', 'Từ Hán Việt', '🏮', 4, 5, [['Một tiếng có thể mang nhiều nghĩa khác nhau.', 'Thử thay tiếng đó bằng nghĩa đã cho.'], 'Chỉ nhìn mặt chữ mà không xét nghĩa.'], hanviet),
    T('dongam', 'Từ đồng âm', '🎭', 5, 5, [['Từ đồng âm: đọc giống nhau nhưng nghĩa không liên quan.'], 'Nhầm với từ nhiều nghĩa.'], dongam),
  ];
})();

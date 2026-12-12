/* PandaSchool – Tiếng Việt lớp 1: âm, vần, dấu thanh, ghép tiếng, đọc câu (tự soạn). Nạp sau tiengviet.js. */
'use strict';
(() => {
  const mc = (q, c, w, ex = '', pass = '') => { const o = Q(q, c, w, ex); if (pass) o.pass = pass; return o; };

  /* ---------- phân tích tiếng ---------- */
  const TONE = { '̀': 'huyền', '́': 'sắc', '̉': 'hỏi', '̃': 'ngã', '̣': 'nặng' };
  const TONE_RE = /[̣̀́̉̃]/;
  const ONSETS = ['ngh', 'ng', 'nh', 'ch', 'th', 'tr', 'ph', 'kh', 'gh', 'gi', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
  const parse = syl => {
    const d = syl.toLowerCase().normalize('NFD'), mark = (d.match(TONE_RE) || [''])[0];
    const flat = d.replace(TONE_RE, '').normalize('NFC');
    let on = ONSETS.find(o => flat.startsWith(o) && flat.length > o.length) || '';
    return { on, van: flat.slice(on.length), tone: TONE[mark] || 'ngang', mark };
  };
  // các tiếng khác dấu (đặt dấu đúng chỗ cũ); chỉ dùng cho tiếng đã có dấu
  const otherTones = syl => { const d = syl.normalize('NFD'); return [...Object.keys(TONE), ''].map(m => d.replace(TONE_RE, m).normalize('NFC')).filter(x => x !== syl); };

  /* ---------- kho tiếng cho bài học âm ---------- */
  const SYL = 'ba bà bá ca cá cà bé bè cỏ cò cọ bò bó cô cổ cỗ bố bộ đa đá đà đò đỏ đố đỗ da dạ dê dế dỗ cờ cớ bơ bờ bở đỡ bi bí đi kì kĩ kể kệ kê le lê lề lá lạ lọ lồ hà hạ hổ hồ hè hẹ đu đủ tủ tù thư thứ thỏ thỏi chó chả chè chị khế khô khỉ mẹ mơ má nơ na nụ nỏ gà gõ gỗ gió giỏ giá giò ghế ghẹ ghi nhà nho nhỏ ngô ngà ngõ nghé nghệ nghỉ rổ rá rễ sẻ số sư tô ti tạ tre trê trà mía tía bìa rùa cua đũa dưa cửa sữa phở phố phà quà quê quả vở ve võ xe xô xạ'.split(' ');
  const LETTERS = 'a b c e ê o ô d đ ơ i k h l u ư ch kh m n g gi gh nh ng ngh r s t tr th ph qu v x y ia ua ưa'.split(' ');
  const VOWELS = ['a', 'e', 'ê', 'o', 'ô', 'ơ', 'i', 'u', 'ư', 'y', 'ia', 'ua', 'ưa'];
  const has = (syl, k) => { const p = parse(syl); return VOWELS.includes(k) ? p.van === k : p.on === k; };
  const sylOf = k => k === 'y' ? ['y', 'ý', 'ỷ', 'ỵ'] : SYL.filter(s => has(s, k));

  /* ---------- kho từ theo vần ---------- */
  const VAN = {};
  `an:bàn ghế,bạn bè,đàn gà,cán bộ|ăn:khăn đỏ,chăn bò,khăn mặt,săn bắt|ân:cái cân,sân nhà,bàn chân,quả mận
on:con ong,non xanh,hòn đá,món quà|ôn:ôn bài,số bốn,thôn quê,lộn xộn|ơn:sơn ca,cơn mưa,lớn lên,đơn giản
en:cái kèn,hoa sen,đèn bàn,dế mèn|ên:tên bạn,bến đò,con nhện,lên núi|in:đèn pin,nhìn xa,chín đỏ,tin vui|un:con giun,mưa phùn,vun cây,cún con
am:quả cam,số tám,làm bài,đám mây|ăm:con tằm,chăm học,năm mới,tăm tre|âm:cái mâm,củ sâm,nấm rơm,âm thầm
om:con đom đóm,xóm nhỏ,chòm râu,khóm tre|ôm:con tôm,cái nơm,hôm qua,gốm sứ|ơm:cơm nguội,rơm vàng,thơm ngát,sớm mai
em:que kem,em bé,xem phim,con tem|êm:đêm khuya,cái nệm,êm đềm,thềm nhà|im:con chim,quả sim,cái kim,trái tim|um:chùm nho,cái chum,giùm bạn,um tùm
ai:hai tai,gà mái,bài hát,lái xe|ay:máy bay,bàn tay,chạy nhảy,say mê|ây:cây bàng,đám mây,nhảy dây,xây nhà
oi:con voi,cái còi,nói khẽ,ngói đỏ|ôi:cái chổi,quả ổi,đồi cỏ,buổi tối|ơi:đồ chơi,trời xanh,bơi lội,khơi xa
ui:cái túi,núi cao,vui vẻ,múi bưởi|ưi:gửi thư,ngửi hoa,chửi bậy,khung cửi
ao:ngôi sao,quả táo,cái ao,chào cô|eo:con mèo,cái kéo,leo trèo,con heo
au:cây cau,rau cải,màu nâu,con tàu|âu:con trâu,quả dâu,câu cá,cái cầu|êu:con sếu,cái lều,kêu to,thêu khăn
iu:cái rìu,dịu dàng,chịu khó,líu lo|ưu:con cừu,quả lựu,cấp cứu,ưu tiên
ac:bác sĩ,con hạc,bản nhạc,củ lạc|ăc:màu sắc,quả lắc,mắc áo,cân nhắc|âc:quả gấc,giấc ngủ,bậc thềm,nhấc lên
oc:con cóc,quả cọc,tóc bà,học bài|ôc:con ốc,cái cốc,gốc cây,thợ mộc|uc:cúc hoa,máy xúc,đục ngầu,chúc mừng|ưc:con mực,lực sĩ,bức tranh,thức dậy
at:bãi cát,ca hát,bát cơm,lạt tre|ăt:đôi mắt,mặt trời,bắt sâu,cắt giấy|ât:đất đỏ,mật ong,bật đèn,thật thà
ot:rau ngót,chim hót,ngọt lịm,giọt sương|ôt:cột cờ,cà rốt,cái chốt,một mình|ơt:quả ớt,cái vợt,lớp bớt,đợt sóng
et:con vẹt,sấm sét,đất sét,nét chữ|êt:con rết,ngày Tết,dệt vải,kết bạn|it:quả mít,con vịt,thịt gà,ít ỏi
ut:cây bút,bút chì,sút bóng,lũ lụt|ưt:mứt Tết,đứt dây,nứt nẻ,vứt rác
ap:xe đạp,cái tháp,quả đạp,áp má|ăp:cái cặp,gặp bạn,bắp ngô,khắp nơi|âp:cá mập,tập viết,lập cập,nấp bóng
op:cọp vằn,họp lớp,chóp núi,góp vui|ôp:lốp xe,hộp sữa,tốp ca,xốp giòn|ơp:tia chớp,lớp học,chợp mắt,đớp mồi
ep:đôi dép,cá chép,lễ phép,kẹp tóc|êp:bếp lửa,con rệp,xếp hàng,nếp xôi|ip:bắt nhịp,kịp giờ,dịp Tết,nhíp nhỏ|up:búp sen,giúp đỡ,cái chụp,súp gà
anh:quả chanh,cành cây,bức tranh,xanh lá|ênh:bập bênh,dòng kênh,bệnh viện,mênh mông|inh:kính mắt,bình hoa,xinh xắn,tính toán
ach:sách vở,sạch sẽ,viên gạch,khách đến|êch:con ếch,lệch vai,chênh chếch,trắng bệch|ich:tờ lịch,có ích,chim chích,du lịch
ang:cái thang,lá bàng,vàng óng,làng quê|ăng:vầng trăng,măng tre,hàm răng,nặng nề|âng:nhà tầng,nâng ly,vâng lời,dâng hoa
ong:con ong,quả bóng,vòng tròn,trong veo|ông:dòng sông,bông hồng,con công,cái trống|ung:quả sung,cái thùng,rung cây,cái vung|ưng:củ gừng,quả trứng,rừng xanh,cái lưng
iêc:xiếc thú,xem xiếc,mỏ thiếc,chiếc lá|iên:đàn kiến,con kiến,biển xanh,điện sáng|iêp:tấm thiệp,tiếp bạn,liên tiếp,nghề nghiệp
iêng:cái chiêng,củ riềng,bay liệng,tiếng nói|iêm:que diêm,lúa chiêm,cái liềm,kiếm ăn|yên:yên ngựa,chim yến,bình yên,yên lặng
iêt:chữ viết,thời tiết,hiểu biết,nhiệt độ|iêu:con diều,cái chiếu,hạt tiêu,nhiều lắm|yêu:yêu mến,yếu ớt,đáng yêu,yểu điệu
uôi:quả chuối,con muỗi,dòng suối,đuổi bắt|uôm:cánh buồm,nhuộm vải,buồm nâu,nhuộm áo
uôc:ngọn đuốc,đôi guốc,cái cuốc,thuốc bổ|uôt:con chuột,buột miệng,tuốt lúa,trắng muốt
uôn:cuộn len,khuôn bánh,buồn ngủ,muốn đi|uông:quả chuông,buồng cau,ruộng lúa,rau muống
ươi:quả bưởi,nụ cười,tươi tốt,lưỡi cày|ươu:con hươu,con khướu,rượu nếp,bướu cổ
ươc:cái lược,nước ngọt,thước kẻ,bước đi|ươt:lướt ván,ướt đẫm,mượt mà,vượt qua
ươm:con bướm,thanh gươm,hạt cườm,vườn ươm|ươp:quả mướp,giàn mướp,ướp cá,cướp cờ
ươn:khu vườn,con lươn,vươn vai,bay lượn|ương:con đường,giọt sương,hạt sương,gương soi
oa:bông hoa,cái loa,hoa đào,khoa học|oe:chích choè,múa xoè,khoẻ mạnh,đỏ hoe
oan:ngoan ngoãn,toán học,máy khoan,đoàn kết|oăn:tóc xoăn,khoắn mình,hoẵng nhỏ,ngoằn ngoèo|oat:hoạt động,soát vé,thoát ra,đoạt giải|oăt:nhọn hoắt,loắt choắt,chỗ ngoặt,thoăn thoắt
oai:củ khoai,xoài chín,điện thoại,ngoài sân|uê:hoa huệ,cây quế,thuê nhà,xum xuê|uy:huy hiệu,tàu thủy,suy nghĩ,lũy tre
uân:mùa xuân,tuần lễ,huân chương,khuân vác|uât:luật lệ,xuất phát,sản xuất,mĩ thuật
uyên:thuyền buồm,con thuyền,kể chuyện,luyện tập|uyêt:trăng khuyết,hoa tuyết,quyết tâm,duyệt binh`
    .split(/[|\n]/).forEach(s => { const [v, ws] = s.split(':'); VAN[v] = ws.split(',').map(w => ({ w, s: w.split(' ').find(x => parse(x).van === v) })).filter(x => x.s); });
  const RIMES = Object.keys(VAN);

  const PIC = '🐟=cá|🐄=bò|🐔=gà|🐐=dê|🐯=hổ|🐒=khỉ|🐰=thỏ|🦀=cua|🐢=rùa|🐘=voi|🐝=ong|🐱=mèo|🐶=chó|🐷=lợn|⭐=sao|🍃=lá|🍇=nho|🍉=dưa|🍎=táo|🏠=nhà|🚗=xe|🪑=ghế|🚩=cờ|⚽=bóng|📚=sách|✏️=bút|✂️=kéo|🌙=trăng|🦐=tôm|🐸=ếch|🦆=vịt|🍌=chuối|🍊=cam|🌸=hoa|🔑=khóa|🐜=kiến'.split('|').map(x => x.split('='));

  const hasVi = () => typeof speechSynthesis !== 'undefined' && speechSynthesis.getVoices().some(v => /^vi/i.test(v.lang));
  if (typeof speechSynthesis !== 'undefined') speechSynthesis.getVoices();
  const listenQ = (word, wrong) => Object.assign(mc('🔊 Nghe rồi chọn tiếng đúng:', word, wrong, `Tiếng vừa đọc là “${word}”.`), { say: word, lang: 'vi-VN' });

  function picQ() {
    const [e, w] = pick(PIC), others = sample(PIC.filter(x => x[1] !== w), 3).map(x => x[1]);
    if (Math.random() < .5) return mc(`${'<span style="font-size:56px">' + e + '</span>'}<br>Hình này ứng với tiếng nào?`, w, others, `${e} → ${w}`);
    const p = parse(w);
    if (!p.on || p.on === 'qu' || p.on === 'gi') return picQ();
    const rest = w.slice(p.on.length);
    return mc(`<span style="font-size:56px">${e}</span><br>Điền âm đầu: <b>…${rest}</b>`, p.on, sample(['b', 'c', 'd', 'đ', 'g', 'h', 'l', 'm', 'n', 'r', 's', 't', 'v', 'x', 'ch', 'tr', 'th', 'nh', 'kh', 'ph'].filter(x => x !== p.on && !(x === 'c' && p.on === 'k')), 3), `${p.on} + ${rest} → ${w}`);
  }
  function toneQ(pool) {
    const s = pick(pool), p = parse(s), names = ['ngang', 'huyền', 'sắc', 'hỏi', 'ngã', 'nặng'], lab = t => t === 'ngang' ? 'không có dấu (thanh ngang)' : 'dấu ' + t;
    return mc(`Tiếng “<b>${s}</b>” có dấu gì?`, lab(p.tone), sample(names.filter(t => t !== p.tone), 3).map(lab), `“${s}” có ${lab(p.tone)}.`);
  }
  function blendQ(s) {
    const p = parse(s);
    if (!p.on || !p.mark) return null;
    return mc(`Ghép <b>${p.on}</b> + <b>${p.van}</b> + dấu <b>${p.tone}</b> được tiếng nào?`, s, sample(otherTones(s), 3), `${p.on} – ${p.van} – ${p.tone}: ${s}`);
  }

  /* ---------- bài học âm ---------- */
  function letterQ(k, tone) {
    const pool = sylOf(k), r = Math.random(), other = SYL.filter(s => !s.normalize('NFD').includes(k.normalize('NFD')));
    if (tone && r < .25) return toneQ(SYL.filter(s => parse(s).tone === tone).concat(sample(SYL, 6)));
    if (r < .2) { const up = k[0].toUpperCase() + k.slice(1); return mc(`Chữ in thường của “<b>${up}</b>” là chữ nào?`, k, k === 'ngh' ? ['ng', 'nh', 'gh'] : sample(LETTERS.filter(x => x !== k && x.length === k.length), 3), `${up} – ${k}`); }
    if (r < .5) return mc(`Tiếng nào có ${VOWELS.includes(k) ? 'vần' : 'âm đầu'} “<b>${k}</b>”?`, pick(pool), sample(other, 3), `Các tiếng có “${k}”: ${pool.slice(0, 4).join(', ')}.`);
    if (r < .65) { const q = blendQ(pick(pool)); if (q) return q; }
    if (r < .8 && hasVi()) return listenQ(pick(pool), sample(SYL.filter(s => !pool.includes(s)), 3));
    if (r < .9) return picQ();
    return toneQ(pool);
  }
  /* ---------- bài học vần ---------- */
  function vanQ(v, group) {
    const list = VAN[v], it = pick(list), r = Math.random();
    const near = [...new Set(group.filter(x => x !== v).concat(sample(RIMES.filter(x => x !== v), 6)))];
    const otherSyl = () => sample(near, 3).map(x => pick(VAN[x]).s);
    if (r < .25) return mc(`Tiếng nào có vần “<b>${v}</b>”?`, it.s, otherSyl(), `“${it.s}” có vần ${v} (${it.w}).`);
    if (r < .45) return mc(`Trong từ “${it.w}”, tiếng “<b>${it.s}</b>” có vần gì?`, v, near.slice(0, 3), `“${it.s}” có vần ${v}.`);
    if (r < .65) { const q = blendQ(it.s); if (q) return q; }
    if (r < .8) return mc(`Từ nào có tiếng chứa vần “<b>${v}</b>”?`, it.w, sample(near, 3).map(x => pick(VAN[x]).w), `${it.w}: tiếng “${it.s}” có vần ${v}.`);
    if (r < .92 && hasVi()) return listenQ(it.s, otherSyl());
    return mc(`Tiếng “<b>${it.s}</b>” bắt đầu bằng âm nào?`, parse(it.s).on || 'không có âm đầu', sample(['b', 'c', 'd', 'đ', 'h', 'l', 'm', 'n', 't', 'v', 'ch', 'th', 'nh'].filter(x => x !== parse(it.s).on), 3), `Âm đầu đứng trước vần ${v}.`);
  }

  /* ---------- đọc câu, đọc đoạn (học kì 2) ---------- */
  const R = (t, qs) => ({ t, qs: qs.split('|').map(x => x.split(';')) });
  const RD = [
    [/BẠN/, [R('Bin và Nam là bạn thân. Giờ ra chơi, hai bạn đá cầu. Nam đá giỏi. Bin vỗ tay khen bạn.', 'Bin và Nam là gì của nhau?;Bạn thân;Anh em;Bố con;Cô trò|Giờ ra chơi, hai bạn làm gì?;Đá cầu;Vẽ tranh;Hát;Ngủ|Ai đá giỏi?;Nam;Bin;Cô giáo;Bố'),
      R('Thỏ quên mang bút. Sóc cho Thỏ mượn. Thỏ nói: “Cảm ơn bạn!”.', 'Thỏ quên mang gì?;Bút;Vở;Mũ;Sách|Ai cho Thỏ mượn?;Sóc;Gấu;Mèo;Voi|Thỏ nói gì?;Cảm ơn bạn!;Xin lỗi bạn!;Chào bạn!;Tạm biệt!')]],
    [/GIA ĐÌNH/, [R('Tối nay, mẹ nấu canh cá. Bố nhặt rau. Bé Na so đũa. Cả nhà ăn cơm vui vẻ.', 'Mẹ nấu món gì?;Canh cá;Thịt kho;Cháo gà;Canh cua|Ai nhặt rau?;Bố;Mẹ;Na;Bà|Bé Na làm gì?;So đũa;Rửa bát;Nấu cơm;Quét nhà'),
      R('Bà bị ho. Bé rót nước ấm cho bà. Bà khen bé ngoan.', 'Bà bị làm sao?;Bị ho;Đau chân;Đau răng;Buồn ngủ|Bé rót gì cho bà?;Nước ấm;Sữa;Nước cam;Trà đá|Bà khen bé thế nào?;Ngoan;Giỏi;Xinh;Cao')]],
    [/TRƯỜNG/, [R('Sân trường em có cây bàng to. Giờ ra chơi, chúng em ngồi dưới gốc bàng đọc sách.', 'Sân trường có cây gì?;Cây bàng;Cây phượng;Cây tre;Cây xoài|Các bạn ngồi ở đâu?;Dưới gốc bàng;Trong lớp;Ngoài cổng;Ở thư viện|Các bạn làm gì?;Đọc sách;Đá bóng;Nhảy dây;Ăn quà'),
      R('Tùng! Tùng! Tùng! Trống báo vào lớp. Các bạn xếp hàng ngay ngắn. Cô giáo mỉm cười đón cả lớp.', 'Tiếng gì báo vào lớp?;Tiếng trống;Tiếng chuông;Tiếng còi;Tiếng gà|Các bạn làm gì?;Xếp hàng;Chạy nhảy;Về nhà;Ăn sáng|Ai đón cả lớp?;Cô giáo;Bác bảo vệ;Mẹ;Bố')]],
    [/CẦN BIẾT/, [R('Đi qua đường, em nhớ nhìn đèn. Đèn đỏ thì dừng lại. Đèn xanh mới được đi.', 'Đèn đỏ thì em làm gì?;Dừng lại;Đi nhanh;Chạy;Đùa nghịch|Đèn màu gì thì được đi?;Xanh;Đỏ;Tím;Đen|Qua đường, em cần làm gì?;Nhìn đèn;Nhắm mắt;Đọc truyện;Đá bóng'),
      R('Trước khi ăn, Bi rửa tay bằng xà phòng. Tay sạch thì không lo đau bụng.', 'Bi rửa tay khi nào?;Trước khi ăn;Sau khi ngủ;Khi trời mưa;Khi đi học|Bi rửa tay bằng gì?;Xà phòng;Nước ngọt;Sữa;Cát|Tay sạch thì không lo gì?;Đau bụng;Đau chân;Ướt áo;Trễ học')]],
    [/CUỘC SỐNG/, [R('Kiến rơi xuống nước. Chim thả chiếc lá cho kiến bám vào. Kiến thoát nạn và nhớ ơn chim.', 'Ai rơi xuống nước?;Kiến;Chim;Ong;Cá|Chim thả gì?;Chiếc lá;Cành cây;Hòn đá;Sợi dây|Kiến thế nào với chim?;Nhớ ơn;Giận;Sợ;Quên'),
      R('Rùa đi chậm nhưng không nghỉ. Thỏ chạy nhanh nhưng mải chơi. Cuối cùng, rùa về đích trước.', 'Ai đi chậm?;Rùa;Thỏ;Sóc;Nai|Thỏ mải làm gì?;Chơi;Học;Ăn;Làm việc|Ai về đích trước?;Rùa;Thỏ;Cả hai;Không ai')]],
    [/THIÊN NHIÊN/, [R('Sau cơn mưa, cầu vồng hiện ra trên trời. Cầu vồng có bảy màu rực rỡ.', 'Cầu vồng hiện ra khi nào?;Sau cơn mưa;Lúc nửa đêm;Khi có bão;Mùa đông|Cầu vồng ở đâu?;Trên trời;Dưới ao;Trong nhà;Trên cây|Cầu vồng có mấy màu?;Bảy;Hai;Ba;Mười'),
      R('Voi có cái vòi dài. Voi dùng vòi để uống nước và hái lá cây.', 'Con vật nào có vòi dài?;Voi;Hổ;Khỉ;Thỏ|Voi dùng vòi làm gì?;Uống nước, hái lá;Bay;Đào hang;Ngủ|Cái vòi của voi thế nào?;Dài;Ngắn;Vuông;Nhỏ xíu')]],
    [/TRONG MẮT EM/, [R('Sáng sớm, ông mặt trời nhô lên. Chim hót líu lo. Bé thức dậy tập thể dục.', 'Ai nhô lên lúc sáng sớm?;Ông mặt trời;Chị trăng;Ngôi sao;Đám mây|Chim làm gì?;Hót líu lo;Ngủ;Bơi;Bò|Bé thức dậy làm gì?;Tập thể dục;Xem ti vi;Ăn kẹo;Ngủ tiếp'),
      R('Mùa hè, hoa phượng nở đỏ. Ve kêu râm ran. Chúng em được nghỉ học.', 'Mùa hè, hoa gì nở đỏ?;Hoa phượng;Hoa cúc;Hoa sen;Hoa đào|Con gì kêu râm ran?;Ve;Ếch;Gà;Dế|Mùa hè, các bạn được gì?;Nghỉ học;Đi thi;Trồng lúa;Mặc áo ấm')]],
    [/ĐẤT NƯỚC/, [R('Lính cứu hỏa dập lửa giúp mọi người. Các chú rất dũng cảm.', 'Ai dập lửa?;Lính cứu hỏa;Bác sĩ;Nông dân;Thợ may|Các chú là người thế nào?;Dũng cảm;Lười biếng;Nhút nhát;Cẩu thả|Lính cứu hỏa giúp ai?;Mọi người;Chỉ trẻ em;Chỉ cây cối;Không ai'),
      R('Hè này, bố mẹ cho bé đi biển. Biển xanh, cát trắng. Bé xây lâu đài cát.', 'Bé được đi đâu?;Đi biển;Đi núi;Đi chợ;Về quê|Cát có màu gì?;Trắng;Xanh;Đỏ;Đen|Bé xây gì?;Lâu đài cát;Nhà gỗ;Tổ chim;Cái cầu')]],
  ];
  const SENT = ['Bé rửa tay sạch.', 'Mẹ đi chợ mua rau.', 'Bố em là bác sĩ.', 'Con mèo nằm ngủ trên ghế.', 'Chúng em đang học bài.', 'Đàn gà ăn thóc ngoài sân.', 'Bà kể chuyện cho bé nghe.', 'Hoa sen nở trong đầm.', 'Em quét nhà giúp mẹ.', 'Chú bộ đội canh giữ biển đảo.'];
  function orderQ() {
    const s = pick(SENT), ws = s.slice(0, -1).split(' '), show = shuf(ws).join(' / ').toLowerCase(), wrong = new Set(); let guard = 0;
    const kept = a => a.filter((w, i) => i && ws.indexOf(w) === ws.indexOf(a[i - 1]) + 1).length;
    while (wrong.size < 3 && guard++ < 200) { const a = shuf(ws.slice()); if (kept(a) <= 1) wrong.add(a.join(' ') + '.'); }
    return mc(`Sắp xếp thành câu đúng: <b>${show}</b>`, s, [...wrong].map(x => x[0].toUpperCase() + x.slice(1)), `Câu đúng: ${s}`);
  }
  function spellQ() { return TV_DEBUG.ctQ(pick(['ck', 'gh', 'ngh', 'ck', 'gh', 'ngh', 'chtr'])); }
  function readQ(set) {
    const r = Math.random();
    if (r < .55) { const P = pick(set), q = pick(P.qs); return mc(q[0], q[1], q.slice(2), 'Đọc lại đoạn văn để tìm câu trả lời.', P.t); }
    return r < .75 ? orderQ() : spellQ();
  }

  /* ---------- ghép vào bài học ---------- */
  const tokens = title => {
    const low = title.toLowerCase(), tone = (low.match(/dấu (huyền|sắc|hỏi|ngã|nặng)/) || [])[1];
    const list = [...new Set(low.replace(/dấu \S+/g, '').split(/\s+/))].filter(x => VAN[x] || LETTERS.includes(x));
    return { list, tone };
  };
  const unitGen = ({ list, tone }) => () => { const k = pick(list); return VAN[k] ? vanQ(k, list) : letterQ(k, tone); };
  const tips = {};
  const prev = window.tvGenFor, prevTips = window.tvTipsFor;
  window.tvGenFor = (g, topic, title, li) => {
    if (g !== 1) return prev(g, topic, title, li);
    title = title || topic;
    if (!/CHÀO EM/i.test(topic)) { const hit = RD.find(([re]) => re.test(topic)); if (hit) return () => readQ(hit[1]); }
    if (/chính tả/i.test(title)) return spellQ;
    const t = /^(Ôn tập|Đánh giá|Bài ôn|Đề)/i.test(title) ? { list: [] } : tokens(title);
    if (t.list.length) { tips[title] = t; return unitGen(t); }
    if (/học kì 2|hàng ngày.*2/i.test(title)) return () => readQ(pick(RD)[1]);
    return () => { const r = Math.random(); return r < .4 ? letterQ(pick(LETTERS)) : r < .85 ? vanQ(pick(RIMES), RIMES) : spellQ(); };
  };
  window.tvTipsFor = (g, title) => {
    if (g !== 1) return prevTips(g, title);
    const t = tips[title]; if (!t) return null;
    const lines = t.list.map(k => VAN[k] ? `Vần “${k}”: ${VAN[k].slice(0, 3).map(x => x.w).join(', ')}.` : `${VOWELS.includes(k) ? 'Âm' : 'Âm đầu'} “${k}”: ${sylOf(k).slice(0, 4).join(', ')}.`);
    if (t.tone) lines.push(`Dấu ${t.tone}: ${SYL.filter(s => parse(s).tone === t.tone).slice(0, 4).join(', ')}.`);
    lines.push('Đánh vần: âm đầu → vần → dấu, rồi đọc trơn cả tiếng.');
    return [lines, 'Đọc nhầm dấu thanh hoặc các vần gần giống nhau.'];
  };
  window.TV1 = { VAN, parse };
})();

/* PandaSchool – kho câu kiểu đề TRẠNG NGUYÊN TIẾNG VIỆT và IOE, DO PANDASCHOOL TỰ SOẠN.
   Học theo DẠNG BÀI của đề luyện thi công khai (Trâu vàng uyên bác: điền chữ / tiếng vào thành ngữ, tục ngữ;
   tìm từ sai chính tả, từ khác loại, câu đố chữ, từ Hán Việt, từ tượng thanh, câu so sánh / nhân hóa,
   bộ phận câu; IOE: nghe chọn từ, số đếm, giờ, tháng, từ để hỏi…). Không chép câu của tài liệu nào;
   thành ngữ, tục ngữ, ca dao là của dân gian. Thêm đoạn đọc hiểu cho Tiếng Việt lớp 2, 4, 5.
   Nạp sau tntv.js, trước luyenthi.js. */
'use strict';
(() => {
  const B = s => `<b>${s}</b>`;
  const rows = s => s.trim().split('|').map(x => x.trim().split('=').map(t => t.trim()));

  /* ====================== 1. TRÂU VÀNG UYÊN BÁC: điền chữ, tiếng ====================== */
  // [từ lớp, câu có “…”, đáp án, loại: c = chữ cái đầu, t = tiếng]
  const TRAU = [
    [1, 'Chậm như …ùa', 'r', 'c'], [1, 'Nhanh như …óc', 's', 'c'], [1, 'Khỏe như …oi', 'v', 'c'], [1, 'Hiền như …ụt', 'b', 'c'], [1, 'Đen như …ực', 'm', 'c'],
    [1, 'Lạnh như …ăng', 'b', 'c'], [1, 'Nóng như …ửa', 'l', 'c'], [2, 'Ngọt như …ường', 'đ', 'c'], [2, 'Cao như …ếu', 's', 'c'], [2, 'Trắng như …ước', 'c', 'c'],
    [2, 'Đẹp như …iên', 't', 'c'], [2, 'Ăn …uả nhớ kẻ trồng cây', 'q', 'c'], [2, 'Học một …iết mười', 'b', 'c'], [2, 'Chua như …ấm', 'gi', 'c'], [2, 'Xanh như tàu …á', 'l', 'c'],
    [2, '…ăm chỉ học tập', 'ch', 'c'], [2, '…ung thực, thật thà', 'tr', 'c'], [2, 'Con …ường làng em', 'đ', 'c'], [2, '…ạch sẽ, gọn gàng', 's', 'c'], [2, 'Bông hoa …inh đẹp', 'x', 'c'],
    [2, 'Đi …ăm ông bà', 'th', 'c'], [2, '…ặp gỡ bạn bè', 'g', 'c'], [2, '…é thăm bà ngoại', 'gh', 'c'], [2, '…ể chuyện cổ tích', 'k', 'c'], [2, 'Tiếng …ượu hót trong vườn', 'kh', 'c'],
    [3, '…iêm túc lắng nghe', 'ngh', 'c'], [3, 'Đi …ược chiều gió', 'ng', 'c'], [3, '…ừng núi trùng điệp', 'r', 'c'], [3, 'Mái ấm …a đình', 'gi', 'c'], [3, 'Giọng nói …ịu dàng', 'd', 'c'],
    [3, 'Cô giáo …ạy dỗ', 'd', 'c'], [3, 'Hay …o lắng', 'l', 'c'], [3, 'Năng …ổ, hoạt bát', 'n', 'c'], [3, 'Vẽ …anh phong cảnh', 'tr', 'c'], [3, '…ăn nuôi gà vịt', 'ch', 'c'],
    [3, 'Rì …ào tiếng sóng', 'r', 'c'], [3, 'Chim hót líu …o', 'l', 'c'], [3, 'Suối chảy róc …ách', 'r', 'c'], [3, 'Lá rơi …ào xạc', 'x', 'c'], [3, 'Mưa rơi tí …ách', 't', 'c'],
    [2, 'Lá lành đùm lá …', 'rách', 't'], [2, 'Ở hiền gặp …', 'lành', 't'], [2, 'Thức khuya dậy …', 'sớm', 't'], [2, 'Tre già măng …', 'mọc', 't'], [2, 'Bầu ơi thương lấy … cùng', 'bí', 't'],
    [3, 'Ếch ngồi đáy …', 'giếng', 't'], [3, 'Đàn gảy tai …', 'trâu', 't'], [3, 'Nước đổ lá …', 'khoai', 't'], [3, 'Mất bò mới lo làm …', 'chuồng', 't'], [3, 'Gieo gió gặt …', 'bão', 't'],
    [3, 'Cây ngay không sợ chết …', 'đứng', 't'], [3, 'Trăm hay không bằng tay …', 'quen', 't'], [3, 'Giấy rách phải giữ lấy …', 'lề', 't'], [3, 'Con hơn cha là nhà có …', 'phúc', 't'], [3, 'Mưa dầm thấm …', 'lâu', 't'],
    [3, 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi …', 'cao', 't'], [3, 'Công cha như núi Thái Sơn, nghĩa mẹ như nước trong … chảy ra', 'nguồn', 't'],
    [3, 'Nhiễu điều phủ lấy giá gương, người trong một nước phải … nhau cùng', 'thương', 't'], [3, 'Muốn biết phải hỏi, muốn … phải học', 'giỏi', 't'], [3, 'Đi hỏi già, về nhà hỏi …', 'trẻ', 't'],
    [4, 'Lên thác xuống …', 'ghềnh', 't'], [4, 'Kề vai sát …', 'cánh', 't'], [4, 'Chung lưng đấu …', 'cật', 't'], [4, 'Đồng sức đồng …', 'lòng', 't'], [4, 'Non xanh nước …', 'biếc', 't'],
    [4, 'Cày sâu cuốc …', 'bẫm', 't'], [4, 'Mẹ tròn con …', 'vuông', 't'], [4, 'Cha truyền con …', 'nối', 't'], [4, 'Trên kính dưới …', 'nhường', 't'], [4, 'Một miếng khi đói bằng một … khi no', 'gói', 't'],
    [4, 'Gần nhà xa …', 'ngõ', 't'], [4, 'Lửa thử vàng, gian nan thử …', 'sức', 't'], [4, 'Sông có khúc, người có …', 'lúc', 't'], [4, 'Học ăn, học nói, học gói, học …', 'mở', 't'], [4, 'Trông mặt mà bắt hình …', 'dong', 't'],
    [4, 'Uốn cây từ thuở còn non, dạy con từ thuở con còn bi …', 'bô', 't'], [4, 'Bán anh em xa, mua láng giềng …', 'gần', 't'], [4, 'Cá không ăn muối cá …', 'ươn', 't'],
    [5, 'Tháng bảy kiến bò, chỉ lo lại …', 'lụt', 't'], [5, 'Nhất nước, nhì phân, tam cần, tứ …', 'giống', 't'], [5, 'Chớp đông nhay nháy, gà gáy thì …', 'mưa', 't'], [5, 'Ráng mỡ gà, có nhà thì …', 'giữ', 't'],
    [5, 'Cáo chết ba năm quay đầu về …', 'núi', 't'], [5, 'Chim có tổ, người có …', 'tông', 't'], [5, 'Thất bại là mẹ của thành …', 'công', 't'], [5, 'Một chữ cũng là thầy, nửa chữ cũng là …', 'thầy', 't'],
    [5, 'Ăn vóc học …', 'hay', 't'], [5, 'Dĩ hòa vi …', 'quý', 't'], [5, 'Tôn sư trọng …', 'đạo', 't'], [5, 'Có làm thì mới có …', 'ăn', 't'], [5, 'Nói lời phải giữ lấy …', 'lời', 't'],
  ];
  if (window.KHO) TRAU.push(...KHO.TRAU);
  const strip = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC').toLowerCase().trim();
  function trauStage(g) {
    const L = TRAU.filter(x => x[0] <= g), pref = L.filter(x => x[0] >= g - 1);
    const pool = pref.length >= 10 ? pref.concat(sample(L, Math.min(L.length, 6))) : L;
    const seen = new Set(), items = [];
    for (const x of shuf(pool)) { if (items.length >= 8) break; if (seen.has(x[1])) continue; seen.add(x[1]); items.push({ s: x[1], a: x[2], kind: x[3] }); }
    return { type: 'typein', icon: '🐃', title: 'Trâu vàng uyên bác', guide: 'Gõ chữ cái hoặc tiếng còn thiếu ở chỗ “…”, rồi bấm Kiểm tra. Gõ không dấu cũng được tính đúng, nhưng con nhớ xem lại cách viết có dấu nhé.', items, sec: 240 };
  }

  /* ====================== 2. TRẮC NGHIỆM KIỂU TRẠNG NGUYÊN ====================== */
  // từ viết đúng = từ viết sai
  const CT = rows(`trong veo=chong veo|sạch sẽ=sạch xẽ|xinh xắn=sinh xắn|chăm chỉ=trăm chỉ|trung thực=chung thực|long lanh=nong lanh|náo nức=láo nức|rực rỡ=dực rỡ|dịu dàng=rịu dàng|
    giản dị=dản dị|nghỉ ngơi=ngỉ ngơi|nghiêng ngả=ngiêng ngả|ghi nhớ=gi nhớ|gồ ghề=gồ gề|suy nghĩ=suy ngĩ|sung sướng=xung sướng|xào xạc=sào sạc|sẵn sàng=sẵn xàng|trầm ngâm=chầm ngâm|
    che chở=tre chở|trò chơi=chò chơi|chênh vênh=trênh vênh|lấp lánh=nấp lánh|nô đùa=lô đùa|lo lắng=no lắng|nết na=lết na|rộn ràng=dộn ràng|ríu rít=díu rít|dũng cảm=giũng cảm|
    rì rào=gì rào|vẽ tranh=vẻ tranh|mãi mãi=mải mãi|kĩ lưỡng=kỉ lưỡng|dỗ dành=dổ dành|bão táp=bảo táp|ngẫm nghĩ=ngẩm nghĩ|khuyên bảo=khiên bảo|loay hoay=loai hoai|quả xoài=quả xài|
    ngoan ngoãn=ngoan ngoản|tiến bộ=tiếng bộ|mênh mông=mêng mông|bâng khuâng=bân khuâng|ngoằn ngoèo=ngoằn ngèo|cái kéo=cái céo|con kiến=con ciến|gọn gàng=gọn ghàng|nghề nghiệp=nghề ngiệp|
    trái đất=chái đất|xum xuê=sum suê|lung linh=nung ninh|nặng nề=lặng nề|chú ý=trú ý|giúp đỡ=dúp đỡ|xôn xao=sôn sao|nghênh ngang=ngênh ngang|kiên nhẫn=kiên nhẩn|sừng sững=xừng xững`);
  if (window.KHO && KHO.rows.CT) CT.push(...rows(KHO.rows.CT));
  function ctQ(g) {
    const [r, w] = pick(CT), others = sample(CT.filter(x => x[0] !== r), 3).map(x => x[0]);
    if (Math.random() < .6) return Q('Từ nào viết <b>sai</b> chính tả?', w, others, `Viết đúng là “${r}”.`);
    const ws = sample(CT.filter(x => x[0] !== r), 3).map(x => x[1]);
    return Q('Từ nào viết <b>đúng</b> chính tả?', r, ws, `“${r}” viết đúng. Các từ kia viết đúng phải là: ${ws.map(x => CT.find(y => y[1] === x)[0]).join(', ')}.`);
  }
  // nhóm từ
  const GRP = {
    sv: ['từ chỉ sự vật', 'bàn học, cái ghế, quyển sách, cây bàng, con mèo, dòng sông, ngôi nhà, cái bút, bầu trời, đám mây, cô giáo, học sinh, chiếc lá, ông mặt trời'],
    hd: ['từ chỉ hoạt động', 'chạy, nhảy, đọc, viết, hát, múa, bơi, nấu cơm, quét nhà, tưới cây, chơi đùa, học bài, leo trèo, kể chuyện'],
    dd: ['từ chỉ đặc điểm', 'xanh biếc, đỏ thắm, cao vút, thấp bé, chăm chỉ, hiền lành, nhanh nhẹn, thơm ngát, ngọt lịm, dịu dàng, rộng rãi, xinh đẹp, vàng óng, trong veo'],
    ddht: ['đồ dùng học tập', 'bút chì, thước kẻ, cục tẩy, cặp sách, vở ô li, bảng con, hộp bút, com-pa'],
    nghe: ['từ chỉ nghề nghiệp', 'bác sĩ, kĩ sư, nông dân, giáo viên, công nhân, thợ may, phi công, đầu bếp'],
    vatnuoi: ['vật nuôi trong nhà', 'con gà, con vịt, con lợn, con trâu, con chó, con mèo, con ngỗng, con thỏ'],
    hoa: ['tên loài hoa', 'hoa hồng, hoa cúc, hoa lan, hoa sen, hoa đào, hoa mai, hoa huệ, hoa phượng'],
    bep: ['đồ dùng nhà bếp', 'cái nồi, cái chảo, cái bát, đôi đũa, cái thìa, cái muôi, cái thớt, con dao'],
    xe: ['phương tiện giao thông', 'xe đạp, ô tô, tàu hỏa, máy bay, thuyền buồm, xe máy, xe buýt, tàu thủy'],
    thoitiet: ['hiện tượng thời tiết', 'mưa phùn, nắng gắt, gió mùa, sương muối, mưa đá, giông bão, cầu vồng, sấm chớp'],
  };
  const GL = Object.fromEntries(Object.entries(GRP).map(([k, v]) => [k, v[1].split(', ')]));
  function khacQ(g) {
    const keys = g <= 3 ? ['sv', 'hd', 'dd', 'ddht', 'nghe', 'vatnuoi', 'hoa', 'bep', 'xe'] : Object.keys(GRP);
    const word = Math.random() < .5, pairOk = (a, b) => (['sv', 'hd', 'dd'].includes(a) === ['sv', 'hd', 'dd'].includes(b));
    let A, Bk; do { A = pick(keys); Bk = pick(keys); } while (A === Bk || !pairOk(A, Bk) || (word && !['sv', 'hd', 'dd'].includes(A)));
    const three = sample(GL[A], 3), odd = pick(GL[Bk]);
    return Q('Từ nào <b>khác loại</b> với các từ còn lại?', odd, three, `${three.join(', ')} đều là ${GRP[A][0]}; “${odd}” thuộc nhóm ${GRP[Bk][0]}.`);
  }
  const TT = rows(`róc rách=tiếng suối chảy|tí tách=tiếng mưa rơi nhẹ|líu lo=tiếng chim hót|ầm ầm=tiếng sấm rền|vi vu=tiếng gió thổi|ò ó o=tiếng gà trống gáy|leng keng=tiếng chuông xe đạp|
    tích tắc=tiếng đồng hồ chạy|lộp độp=tiếng mưa rơi trên mái tôn|khúc khích=tiếng cười nhỏ|oa oa=tiếng em bé khóc|ộp ộp=tiếng ếch kêu|ủn ỉn=tiếng lợn kêu|cục tác=tiếng gà mái kêu|
    rì rầm=tiếng nói nhỏ, đều đều|lạch cạch=tiếng đồ vật va vào nhau|ríu rít=tiếng chim kêu vui, liên tiếp|xào xạc=tiếng lá cây va vào nhau|ào ào=tiếng thác đổ, gió mạnh|tùng tùng=tiếng trống trường`);
  const ttQ = () => { const [w, m] = pick(TT); return Q(`Từ “${B(w)}” gợi tả âm thanh nào?`, m, sample(TT.filter(x => x[1] !== m), 3).map(x => x[1]), `“${w}” là từ tượng thanh, gợi ${m}.`); };
  const HV = rows(`thủy=thủy sản=nước|hỏa=hỏa hoạn=lửa|sơn=sơn hà=núi|giang=giang sơn=sông|thiên=thiên nhiên=trời|địa=địa cầu=đất|nhân=nhân dân=người|hữu=bằng hữu=bạn|gia=gia đình=nhà|
    phụ=phụ huynh=cha|mẫu=mẫu thân=mẹ|huynh=huynh đệ=anh|hải=hải cảng=biển|thảo=thảo nguyên=cỏ|ngư=ngư dân=cá|nhật=nhật kí=ngày|nguyệt=nguyệt thực=mặt trăng|thính=thính giác=nghe|
    thị=thị giác=nhìn|khẩu=khẩu trang=miệng|bạch=bạch mã=trắng|đại=đại dương=lớn|tiểu=tiểu học=nhỏ|tân=tân binh=mới|cổ=cổ tích=xưa, cũ|ái=ái quốc=yêu|lâm=lâm sản=rừng|mộc=thảo mộc=cây`);
  const hvQ = () => { const [t, w, m] = pick(HV); return Q(`Tiếng “${B(t)}” trong từ “${w}” có nghĩa là gì?`, m, sample(HV.filter(x => x[2] !== m), 3).map(x => x[2]), `“${t}” là tiếng Hán Việt nghĩa là “${m}”. Ví dụ: ${w}.`); };
  const SS = ['Mặt hồ phẳng lặng như một tấm gương.', 'Trăng tròn như quả bóng treo giữa trời.', 'Những chùm hoa phượng đỏ rực như lửa.', 'Tiếng suối ngân nga như tiếng đàn.', 'Bà em hiền như bà tiên trong truyện cổ.',
    'Đôi mắt bé tròn xoe như hai hòn bi ve.', 'Cánh đồng lúa chín vàng như một tấm thảm khổng lồ.', 'Dòng sông uốn khúc như một dải lụa mềm.', 'Những giọt sương long lanh như những hạt ngọc.', 'Cây bàng già đứng sừng sững như một người lính gác.',
    'Hạt mưa rơi lộp độp như ai gõ cửa.', 'Lá cờ đỏ tung bay như ngọn lửa giữa trời xanh.'];
  const NH = ['Ông mặt trời vươn vai thức dậy sau rặng tre.', 'Chị gió nhẹ nhàng lay những tàu lá chuối.', 'Cây bàng dang tay che mát cho chúng em.', 'Bác chổi tre chăm chỉ quét sạch sân nhà.', 'Dòng sông mải miết chạy về với biển.',
    'Mấy bông cúc đang tươi cười đón nắng.', 'Cô mây khoác chiếc áo trắng tinh dạo chơi trên trời.', 'Chiếc đồng hồ chăm chỉ làm việc suốt ngày đêm.', 'Những ngôi sao nháy mắt trêu đùa nhau.', 'Chú mèo mướp thì thầm hỏi chuyện chị gà mái.', 'Bác trống trường nằm ngẫm nghĩ suốt mùa hè.'];
  const TH = ['Sáng nay, em dậy sớm tập thể dục.', 'Mẹ em đi chợ mua rau.', 'Trên cành cây có một tổ chim.', 'Lớp em có ba mươi bạn.', 'Bố em là công nhân nhà máy.', 'Chiều nay trời mưa to.', 'Em và Nam cùng đi học.',
    'Vườn nhà bà trồng nhiều cây ăn quả.', 'Hôm qua, lớp em đi tham quan bảo tàng.', 'Chiếc cặp của em màu xanh.'];
  const bptQ = g => {
    if (g >= 4 && Math.random() < .5) return Q('Câu nào có sử dụng biện pháp <b>nhân hóa</b>?', pick(NH), sample(TH, 2).concat(sample(SS, 1)), 'Sự vật được gọi, tả hoặc nói như con người: đó là nhân hóa.');
    return Q('Câu nào có hình ảnh <b>so sánh</b>?', pick(SS), sample(TH, 3), 'Câu có hai sự vật được so sánh với nhau, thường có từ “như”.');
  };
  const DEM = [['Trên bàn có lọ hoa và quyển sách.', ['bàn', 'lọ hoa', 'quyển sách']], ['Đàn gà con chạy theo gà mẹ ra vườn.', ['đàn gà con', 'gà mẹ', 'vườn']], ['Bà tưới nước cho cây cam.', ['bà', 'nước', 'cây cam']],
    ['Chú công nhân đang sửa đường.', ['chú công nhân', 'đường']], ['Mặt trời chiếu sáng cánh đồng lúa.', ['mặt trời', 'cánh đồng lúa']], ['Cô giáo khen bạn Lan và bạn Nam.', ['cô giáo', 'bạn Lan', 'bạn Nam']],
    ['Ngoài sân, mèo đuổi chuột quanh gốc cau.', ['sân', 'mèo', 'chuột', 'gốc cau']], ['Con thuyền lướt nhẹ trên dòng sông.', ['con thuyền', 'dòng sông']], ['Mẹ cắm hoa hồng vào chiếc bình.', ['mẹ', 'hoa hồng', 'chiếc bình']],
    ['Gió thổi tung những chiếc lá trên sân trường.', ['gió', 'chiếc lá', 'sân trường']], ['Ông nội đọc báo bên cửa sổ.', ['ông nội', 'báo', 'cửa sổ']], ['Đàn trâu, đàn bò thong thả gặm cỏ bên bờ đê.', ['đàn trâu', 'đàn bò', 'cỏ', 'bờ đê']]];
  const demQ = () => { const [s, L] = pick(DEM); return Q(`Câu sau có mấy từ chỉ sự vật?<br>“${s}”`, String(L.length), ['1', '2', '3', '4', '5'].filter(x => +x !== L.length), `Các từ chỉ sự vật: ${L.join(', ')}.`); };
  // [câu, câu hỏi, bộ phận đúng, bộ phận khác]
  const BP = [['Sáng sớm, bà em tưới rau ngoài vườn.', 'Khi nào?', 'Sáng sớm', ['bà em', 'tưới rau', 'ngoài vườn']], ['Đàn cò trắng bay lượn trên cánh đồng.', 'Ở đâu?', 'trên cánh đồng', ['Đàn cò trắng', 'bay lượn', 'cò trắng bay']],
    ['Vì trời mưa to, chúng em phải tập thể dục trong lớp.', 'Vì sao?', 'Vì trời mưa to', ['chúng em', 'phải tập thể dục', 'trong lớp']], ['Để có sức khỏe tốt, em chăm tập thể dục.', 'Để làm gì?', 'Để có sức khỏe tốt', ['em', 'chăm tập thể dục', 'tập thể dục']],
    ['Bác thợ mộc đẽo gỗ bằng chiếc rìu sắc.', 'Bằng gì?', 'bằng chiếc rìu sắc', ['Bác thợ mộc', 'đẽo gỗ', 'chiếc rìu']], ['Bạn Lan là lớp trưởng lớp em.', 'Ai?', 'Bạn Lan', ['là lớp trưởng', 'lớp em', 'lớp trưởng lớp em']],
    ['Những bông hoa sen trong đầm nở rộ.', 'Cái gì?', 'Những bông hoa sen trong đầm', ['nở rộ', 'trong đầm', 'đầm nở rộ']], ['Chú gà trống gáy vang trên đống rơm.', 'Làm gì?', 'gáy vang trên đống rơm', ['Chú gà trống', 'trên đống rơm', 'gà trống gáy']],
    ['Mùa thu, bầu trời cao và xanh ngắt.', 'Thế nào?', 'cao và xanh ngắt', ['Mùa thu', 'bầu trời', 'Mùa thu, bầu trời']], ['Trong vườn, cây vải sai trĩu quả.', 'Ở đâu?', 'Trong vườn', ['cây vải', 'sai trĩu quả', 'trĩu quả']],
    ['Tối thứ Bảy, cả nhà em đi xem xiếc.', 'Khi nào?', 'Tối thứ Bảy', ['cả nhà em', 'đi xem xiếc', 'xem xiếc']], ['Nhờ chăm chỉ luyện tập, Nam đã bơi giỏi.', 'Nhờ đâu?', 'Nhờ chăm chỉ luyện tập', ['Nam', 'đã bơi giỏi', 'bơi giỏi']]];
  const bpQ = () => { const [s, q, a, w] = pick(BP); return Q(`Trong câu “${s}”, bộ phận nào trả lời câu hỏi <b>${q}</b>`, a, w, `Bộ phận trả lời câu hỏi ${q} là “${a}”.`); };
  const DO = [['Con gì có cái vòi dài, tai to như chiếc quạt?', 'con voi', ['con hươu', 'con ngựa', 'con trâu']], ['Quả gì vỏ xanh, ruột đỏ, hạt đen nhánh?', 'quả dưa hấu', ['quả táo', 'quả cam', 'quả na']],
    ['Cái gì có kim mà không để may, chạy suốt ngày đêm báo giờ cho mọi người?', 'cái đồng hồ', ['cái máy khâu', 'cái la bàn', 'cái quạt']], ['Con gì ban ngày ngủ, ban đêm đi bắt chuột, đôi mắt tròn xoe?', 'con cú mèo', ['con chim sẻ', 'con gà', 'con vịt']],
    ['Cây gì thân cao vút, lá dài như chiếc lược, quả có nước ngọt mát?', 'cây dừa', ['cây bàng', 'cây tre', 'cây xoài']], ['Con gì bò chậm, mang nhà trên lưng, đi đến đâu để lại vệt nhớt?', 'con ốc sên', ['con rùa', 'con cua', 'con kiến']],
    ['Cái gì có bốn chân mà không biết đi, đứng yên cho mọi người ngồi?', 'cái ghế', ['cái giường', 'cái tủ', 'cái bàn chải']], ['Hoa gì sống trong đầm, gần bùn mà chẳng hôi tanh mùi bùn?', 'hoa sen', ['hoa hồng', 'hoa cúc', 'hoa mai']],
    ['Quả gì không ăn được mà ai cũng thích đá?', 'quả bóng', ['quả bưởi', 'quả cam', 'quả na']], ['Cái gì đầy ắp chữ, mở ra là gặp cả thế giới?', 'quyển sách', ['cái bảng', 'tờ lịch', 'cái hộp']],
    ['Có dấu sắc là con vật bơi dưới nước, có dấu huyền là một loại quả màu tím. Đó là tiếng gì khi bỏ dấu?', 'ca', ['co', 'ta', 'ba']], ['Có dấu huyền là con vật kéo cày, có dấu sắc là một … hoa. Bỏ dấu là tiếng gì?', 'bo', ['bi', 'ba', 'bu']],
    ['Thêm chữ “t” vào trước tiếng “rời” thì được từ chỉ cái gì?', 'bầu trời', ['đám mây', 'mặt đất', 'cơn mưa']], ['Có dấu sắc là thứ mọc trên cây, có dấu huyền là việc làm cho quần áo phẳng. Bỏ dấu là tiếng gì?', 'la', ['lo', 'li', 'lu']],
    ['Để nguyên là con vật bắt chuột, bỏ dấu huyền đi thì thành tiếng kêu của nó. Đó là tiếng gì?', 'mèo', ['chó', 'chuột', 'gà']]];
  const doQ = () => { const [q, a, w] = pick(DO); return Q(`Giải câu đố: ${q}`, a, w, `Đáp án: ${a}.`); };
  const TN2 = rows(`Ếch ngồi đáy giếng=hiểu biết ít mà tưởng mình giỏi|Đàn gảy tai trâu=nói với người không hiểu, không chịu nghe|Nước đổ lá khoai=khuyên bảo mà không có tác dụng|
    Mất bò mới lo làm chuồng=xảy ra chuyện rồi mới lo khắc phục|Gieo gió gặt bão=làm điều xấu sẽ chịu hậu quả nặng hơn|Cây ngay không sợ chết đứng=người ngay thẳng không sợ bị nói oan|
    Tre già măng mọc=lớp trẻ nối tiếp lớp người đi trước|Ở hiền gặp lành=sống tốt sẽ gặp điều tốt|Lên thác xuống ghềnh=trải qua nhiều gian nan, vất vả|Kề vai sát cánh=cùng nhau gánh vác, đoàn kết|
    Thức khuya dậy sớm=chăm chỉ, chịu khó|Trông mặt mà bắt hình dong=đánh giá người qua vẻ bề ngoài|Một miếng khi đói bằng một gói khi no=giúp người lúc khó khăn mới thật đáng quý|
    Mưa dầm thấm lâu=làm từ từ, bền bỉ thì có tác dụng sâu sắc|Cha truyền con nối=nghề, truyền thống được truyền từ đời cha sang đời con`);
  const tnQ = () => { const [t, m] = pick(TN2); return Q(`Thành ngữ, tục ngữ “${B(t)}” có nghĩa là gì?`, m, sample(TN2.filter(x => x[1] !== m), 3).map(x => x[1]), `“${t}”: ${m}.`); };
  const TV_LIST = [
    { id: 'tn_ct', name: 'Tìm từ sai chính tả', icon: '✍️', g1: 2, g2: 5, lv: 1, re: /chính tả|viết|nghe – viết|nhớ – viết/i, gen: ctQ },
    { id: 'tn_khac', name: 'Tìm từ khác loại', icon: '🧺', g1: 2, g2: 5, lv: 1, re: /từ chỉ|từ ngữ|mở rộng vốn từ|từ loại|danh từ|động từ|tính từ/i, gen: khacQ },
    { id: 'tn_tt', name: 'Từ tượng thanh', icon: '🔔', g1: 3, g2: 5, lv: 2, re: /âm thanh|tượng thanh|mở rộng vốn từ|thiên nhiên/i, gen: ttQ },
    { id: 'tn_hv', name: 'Nghĩa của tiếng Hán Việt', icon: '🏯', g1: 4, g2: 5, lv: 3, re: /nghĩa của từ|mở rộng vốn từ|đồng nghĩa|từ ghép/i, gen: hvQ },
    { id: 'tn_bpt', name: 'Câu có so sánh, nhân hóa', icon: '🎨', g1: 3, g2: 5, lv: 2, re: /so sánh|nhân hóa|biện pháp/i, gen: bptQ },
    { id: 'tn_dem', name: 'Đếm từ chỉ sự vật', icon: '🔢', g1: 2, g2: 3, lv: 1, re: /từ chỉ sự vật|danh từ/i, gen: demQ },
    { id: 'tn_bp', name: 'Bộ phận trả lời câu hỏi', icon: '❓', g1: 3, g2: 5, lv: 2, re: /câu|trạng ngữ|chủ ngữ|vị ngữ/i, gen: bpQ },
    { id: 'tn_do', name: 'Giải câu đố', icon: '🧩', g1: 2, g2: 5, lv: 1, re: /đố|kể chuyện|đọc/i, gen: doQ },
    { id: 'tn_tn', name: 'Nghĩa thành ngữ, tục ngữ (mức khó)', icon: '📜', g1: 3, g2: 5, lv: 3, re: /thành ngữ|tục ngữ|mở rộng vốn từ/i, gen: tnQ },
  ];
  TV_LIST.forEach(t => { t.mang = 'tn'; t.tips = [['Đọc kĩ yêu cầu: chọn từ đúng hay từ sai, cùng loại hay khác loại.', 'Loại trừ từng đáp án chắc chắn sai trước.'], 'Đọc lướt rồi chọn ngay đáp án đầu tiên thấy quen.']; });
  if (window.ADV_TV) TV_LIST.forEach(t => ADV_TV.push(t));
  if (window.ADV_TV_MANG && !ADV_TV_MANG.some(x => x[0] === 'tn')) ADV_TV_MANG.push(['tn', '🏅 Dạng thi Trạng Nguyên (mức khó)']);

  /* sắp xếp các câu thành đoạn văn (dùng đoạn đọc hiểu có sẵn) */
  function paraStage(g) {
    const RD = (window.TV_DEBUG || {}).RD || {}, all = Object.values(RD[Math.max(2, Math.min(5, g))] || {}).flat();
    const items = sample(all.map(P => P.t.match(/[^.!?…]+[.!?…]+[”"]?/g) || []).filter(s => s.length >= 3 && s.length <= 5), 2).map(ss => {
      const ans = ss.map(s => s.trim()); let sh, k = 0; do sh = shuf(ans); while (sh.join() === ans.join() && k++ < 20);
      return { tiles: sh, ans, join: ' ', tail: '', full: ans.join(' '), long: true };
    });
    return { type: 'order', icon: '📃', title: 'Sắp xếp các câu thành đoạn văn', guide: 'Chạm lần lượt các câu theo thứ tự hợp lí để thành đoạn văn. Chú ý câu mở đầu và các từ nối.', items, sec: 240 };
  }

  /* ====================== 3. IOE ====================== */
  const NW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const nw = n => n < 20 ? NW[n] : n === 100 ? 'one hundred' : TENS[n / 10 | 0] + (n % 10 ? '-' + NW[n % 10] : '');
  const numQ = g => { const T = g <= 2 ? 10 : g <= 3 ? 20 : 50, a = ri(1, T), b = ri(1, T), plus = Math.random() < .6 || a <= b, r = plus ? a + b : a - b;
    return Q(`${nw(a)} ${plus ? '+' : '−'} ${nw(b)} = ?`, nw(r), [nw(r + 1), nw(Math.abs(r - 1)), nw(r + 10 > 100 ? r - 10 : r + 10), nw(plus ? Math.abs(a - b) : a + b)], `${a} ${plus ? '+' : '−'} ${b} = ${r}: ${nw(r)}.`); };
  const timeQ = () => { const h = ri(1, 11), m = pick([0, 15, 30, 45]), say = m === 0 ? `It’s ${nw(h)} o’clock.` : m === 15 ? `It’s quarter past ${nw(h)}.` : m === 30 ? `It’s half past ${nw(h)}.` : `It’s quarter to ${nw(h + 1)}.`;
    const t = (H, M) => `${H}:${String(M).padStart(2, '0')}`; return Object.assign(Q(`What time is it? “${say}”`, t(h, m), [t(h + 1, m), t(h, (m + 30) % 60), t(h, m === 45 ? 15 : 45)], `${say} = ${t(h, m)}.`), { say, lang: 'en-US' }); };
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
  const monQ = () => { const i = ri(0, 11); return Math.random() < .5 ? Q(`${MON[i]} is the ___ month of the year.`, ORD[i], [ORD[(i + 1) % 12], ORD[(i + 11) % 12], ORD[(i + 2) % 12]], `${MON[i]} là tháng ${i + 1}: ${ORD[i]}.`)
    : Q(`Which month comes after ${MON[i]}?`, MON[(i + 1) % 12], [MON[(i + 11) % 12], MON[(i + 2) % 12], MON[(i + 6) % 12]], `Sau ${MON[i]} là ${MON[(i + 1) % 12]}.`); };
  const WH = [['___ is your birthday? – It’s on the fifth of May.', 'When'], ['___ do you live? – I live in Ha Noi.', 'Where'], ['___ is your favourite subject? – It’s Maths.', 'What'], ['___ do you go to school? – By bike.', 'How'],
    ['___ are you sad? – Because I lost my pen.', 'Why'], ['___ is that girl? – She’s my sister.', 'Who'], ['___ books do you have? – Five.', 'How many'], ['___ is this T-shirt? – It’s ninety thousand dong.', 'How much'],
    ['___ old is your father? – He’s forty.', 'How'], ['___ often do you play football? – Twice a week.', 'How'], ['___ bag is this? – It’s Nam’s.', 'Whose'], ['___ colour is your bike? – It’s blue.', 'What'],
    ['___ time do you get up? – At six o’clock.', 'What'], ['___ did you go last summer? – I went to Da Nang.', 'Where'], ['___ is the weather like today? – It’s sunny.', 'What'], ['___ is the matter with you? – I have a headache.', 'What'],
    ['___ far is it from your house to school? – About two kilometres.', 'How'], ['___ one do you want, the red one or the blue one? – The red one.', 'Which'], ['___ does your mother do? – She’s a nurse.', 'What'], ['___ did you see at the zoo? – I saw some monkeys.', 'What']];
  const WHS = ['What', 'Where', 'When', 'Who', 'Why', 'How', 'How many', 'How much', 'Whose', 'Which'];
  const whQ = () => { const [q, a] = pick(WH); return Q(`Choose the correct word: ${q}`, a, sample(WHS.filter(x => x !== a), 3), `Câu trả lời cho biết thông tin → dùng “${a}”.`); };
  const listenQ = g => { const L = wordsForGrade(Math.max(1, g)).filter(w => /^[a-z]{3,9}$/.test(w[0])); const w = pick(L), near = L.filter(x => x[0] !== w[0] && x[0][0] === w[0][0]);
    const wr = sample(near.length >= 3 ? near : L.filter(x => x[0] !== w[0]), 3).map(x => x[0]); return Object.assign(Q('🎧 Listen and choose the word you hear.', w[0], wr, `${w[0]} = ${w[1]} ${w[2] || ''}`), { say: w[0], lang: 'en-US' }); };
  const EN_LIST = [
    { id: 'ioe_listen', name: 'Nghe và chọn từ', icon: '🎧', g1: 1, g2: 6, lv: 1, re: /listen|unit|lesson/i, gen: listenQ },
    { id: 'ioe_num', name: 'Số đếm bằng chữ', icon: '🔢', g1: 2, g2: 5, lv: 1, re: /number|how old|how many|count/i, gen: numQ },
    { id: 'ioe_time', name: 'Đọc giờ', icon: '⏰', g1: 3, g2: 6, lv: 2, re: /time|o’clock|o'clock|routine|day/i, gen: timeQ },
    { id: 'ioe_month', name: 'Tháng và số thứ tự', icon: '📅', g1: 4, g2: 6, lv: 2, re: /month|birthday|date|when/i, gen: monQ },
    { id: 'ioe_wh', name: 'Chọn từ để hỏi', icon: '❔', g1: 3, g2: 7, lv: 2, re: /what|where|when|who|why|how|question/i, gen: whQ },
  ];
  EN_LIST.forEach(t => { t.tips = [['Đọc cả câu trả lời để biết câu hỏi hỏi về điều gì.', 'Nghe 2 lần trước khi chọn.'], 'Chọn từ nghe giống nhất mà không để ý âm cuối.']; });
  if (typeof ADV_EN !== 'undefined') EN_LIST.forEach(t => ADV_EN.push(t));

  /* ====================== 4. ĐOẠN ĐỌC HIỂU THÊM (Tiếng Việt lớp 2, 4, 5) ====================== */
  const R = (t, qs) => ({ t, qs });
  const MORE = {
    2: {
      lonlen: R('Hồi còn bé, Na chưa với tới vòi nước để rửa tay. Bây giờ, Na đã tự rửa tay, tự buộc dây giày. Hôm qua, Na còn giúp mẹ nhặt rau. Mẹ xoa đầu Na: “Con gái mẹ lớn thật rồi!”.', [
        ['Hồi bé, Na chưa làm được việc gì?', 'Với tới vòi nước', ['Buộc dây giày', 'Nhặt rau', 'Đi học']], ['Hôm qua, Na giúp mẹ làm gì?', 'Nhặt rau', ['Rửa bát', 'Quét nhà', 'Nấu cơm']], ['Mẹ khen Na thế nào?', 'Con gái mẹ lớn thật rồi', ['Con ngoan quá', 'Con học giỏi lắm', 'Con chạy nhanh quá']], ['Từ nào chỉ hoạt động?', 'buộc', ['bé', 'giày', 'lớn']]]),
      dihoc: R('Ngày đầu đến lớp, Tí hơi rụt rè. Bạn Hà ngồi bên cạnh cho Tí mượn bút chì màu. Giờ ra chơi, hai bạn cùng chơi nhảy ô. Chiều về, Tí kể với mẹ: “Con có bạn mới rồi!”.', [
        ['Ngày đầu đến lớp, Tí thế nào?', 'Hơi rụt rè', ['Rất vui vẻ', 'Khóc to', 'Ngủ gật']], ['Hà cho Tí mượn gì?', 'Bút chì màu', ['Quyển vở', 'Cục tẩy', 'Thước kẻ']], ['Giờ ra chơi, hai bạn chơi gì?', 'Nhảy ô', ['Đá cầu', 'Kéo co', 'Trốn tìm']], ['Câu chuyện nói về điều gì?', 'Tí có bạn mới ở lớp', ['Tí bị ốm', 'Tí đi chơi xa', 'Tí được điểm mười']]]),
      tuoitho: R('Chiều hè, lũ trẻ trong xóm rủ nhau ra bờ đê thả diều. Cánh diều của Tôm là con bướm đỏ do ông làm cho. Gió thổi mạnh, cánh diều bay vút lên cao, chao lượn giữa trời xanh. Tôm reo lên sung sướng.', [
        ['Lũ trẻ thả diều ở đâu?', 'Trên bờ đê', ['Trong sân trường', 'Ngoài bãi biển', 'Trên sân thượng']], ['Ai làm diều cho Tôm?', 'Ông', ['Bố', 'Mẹ', 'Anh trai']], ['Cánh diều của Tôm có hình gì?', 'Con bướm đỏ', ['Con cá vàng', 'Con chim én', 'Ngôi sao']], ['Từ nào tả cánh diều bay?', 'chao lượn', ['sung sướng', 'rủ nhau', 'bờ đê']]]),
      giadinh: R('Tối nào cả nhà Bông cũng quây quần bên mâm cơm. Bố kể chuyện ở cơ quan, mẹ hỏi Bông về bài học. Ăn xong, Bông giúp bố dọn bát, còn mẹ pha một ấm trà cho ông bà. Căn nhà nhỏ lúc nào cũng ấm áp.', [
        ['Buổi tối, cả nhà Bông làm gì?', 'Quây quần bên mâm cơm', ['Đi xem phim', 'Đi dạo công viên', 'Đọc sách']], ['Mẹ hỏi Bông về điều gì?', 'Bài học', ['Bạn bè', 'Đồ chơi', 'Thời tiết']], ['Ăn xong, Bông làm gì?', 'Giúp bố dọn bát', ['Đi ngủ', 'Xem ti vi', 'Pha trà']], ['Từ nào tả căn nhà?', 'ấm áp', ['quây quần', 'dọn', 'nhỏ bé']]]),
      vedep: R('Sau trận mưa rào, khu vườn như được tắm mát. Những chiếc lá xanh bóng, còn đọng lại vài giọt nước long lanh. Mấy bông hồng nở đỏ thắm. Một chú chuồn chuồn đậu khẽ trên ngọn cỏ.', [
        ['Khu vườn được tả vào lúc nào?', 'Sau trận mưa rào', ['Buổi sáng sớm', 'Lúc trưa nắng', 'Buổi tối']], ['Trên lá còn đọng lại gì?', 'Giọt nước', ['Bụi đất', 'Hạt cát', 'Cánh hoa']], ['Bông hồng có màu gì?', 'Đỏ thắm', ['Vàng tươi', 'Trắng muốt', 'Tím biếc']], ['Con vật nào đậu trên ngọn cỏ?', 'Chuồn chuồn', ['Con ong', 'Con bướm', 'Con chim sẻ']]]),
      hanhtinh: R('Cuối tuần, lớp 2A cùng nhau nhặt rác ở công viên. Bạn thì nhặt vỏ chai, bạn thì nhặt túi ni lông. Cô giáo dặn: “Rác phải bỏ đúng thùng để còn tái chế”. Công viên sạch đẹp hẳn lên, ai cũng vui.', [
        ['Lớp 2A làm gì vào cuối tuần?', 'Nhặt rác ở công viên', ['Trồng cây ở trường', 'Đi tham quan', 'Tập văn nghệ']], ['Cô giáo dặn điều gì?', 'Bỏ rác đúng thùng để tái chế', ['Không đi công viên', 'Mang nước theo', 'Về nhà sớm']], ['Sau buổi nhặt rác, công viên thế nào?', 'Sạch đẹp hẳn lên', ['Vẫn còn bẩn', 'Đông người hơn', 'Có nhiều hoa hơn']], ['Việc làm của lớp 2A giúp gì?', 'Bảo vệ môi trường', ['Học giỏi hơn', 'Chạy nhanh hơn', 'Có nhiều đồ chơi']]]),
      giaotiep: R('Ông ngoại ở quê xa. Mỗi tối thứ Bảy, Bi lại gọi điện cho ông. Bi kể cho ông nghe chuyện ở lớp, ông kể cho Bi nghe về đàn gà mới nở. Trước khi tắt máy, Bi luôn nói: “Cháu chúc ông ngủ ngon ạ!”.', [
        ['Ông ngoại của Bi sống ở đâu?', 'Ở quê xa', ['Cùng nhà với Bi', 'Ở thành phố', 'Ở nước ngoài']], ['Bi gọi điện cho ông vào lúc nào?', 'Tối thứ Bảy', ['Sáng Chủ nhật', 'Trưa thứ Hai', 'Mỗi buổi sáng']], ['Ông kể cho Bi nghe chuyện gì?', 'Đàn gà mới nở', ['Chuyện cổ tích', 'Chuyện ở lớp', 'Chuyện đi câu cá']], ['Lời chào của Bi thể hiện điều gì?', 'Bi lễ phép, yêu quý ông', ['Bi buồn ngủ', 'Bi vội đi chơi', 'Bi không thích gọi điện']]]),
      connguoi: R('Bác Tư là người đưa thư của xã. Dù nắng hay mưa, bác vẫn đạp xe đi khắp các thôn. Nhà nào có thư, bác đều đưa tận tay. Ai cũng quý bác vì bác luôn vui vẻ và đúng hẹn.', [
        ['Bác Tư làm nghề gì?', 'Đưa thư', ['Bán hàng', 'Trồng lúa', 'Sửa xe']], ['Bác Tư đi đưa thư bằng gì?', 'Xe đạp', ['Xe máy', 'Ô tô', 'Đi bộ']], ['Vì sao mọi người quý bác Tư?', 'Bác vui vẻ và đúng hẹn', ['Bác rất giàu', 'Bác hát hay', 'Bác có nhiều xe']], ['Từ nào trái nghĩa với “nắng” trong bài?', 'mưa', ['xe', 'thư', 'vui']]]),
      quehuong: R('Quê em có cánh đồng lúa rộng mênh mông. Mùa lúa chín, cả cánh đồng vàng óng như tấm thảm. Chiều chiều, đàn cò trắng bay về đậu trên những bờ tre. Em yêu quê em biết bao!', [
        ['Quê em có gì rộng mênh mông?', 'Cánh đồng lúa', ['Dòng sông', 'Rừng tre', 'Bãi biển']], ['Mùa lúa chín, cánh đồng được so sánh với gì?', 'Tấm thảm', ['Biển nước', 'Bức tranh', 'Dải lụa']], ['Chiều chiều, con gì bay về?', 'Đàn cò trắng', ['Đàn sẻ nâu', 'Đàn vịt', 'Đàn én']], ['Câu cuối bài nói lên điều gì?', 'Tình yêu quê hương', ['Mong muốn đi chơi', 'Nỗi buồn', 'Sự sợ hãi']]]),
    },
    4: {
      moinguoi: R('Lớp tôi có ba người bạn thân, mỗi người một vẻ. Hùng ít nói nhưng giải toán rất nhanh. Thảo hay cười, lúc nào cũng có sẵn một câu chuyện vui. Còn Khoa vẽ đẹp nhất lớp, bức tranh nào của cậu cũng được treo ở góc học tập. Chúng tôi khác nhau nhưng luôn giúp nhau cùng tiến bộ.', [
        ['Hùng có điểm gì nổi bật?', 'Giải toán rất nhanh', ['Vẽ đẹp nhất lớp', 'Hay kể chuyện vui', 'Hát rất hay']], ['Bạn nào vẽ đẹp nhất lớp?', 'Khoa', ['Hùng', 'Thảo', 'Người kể chuyện']], ['Câu cuối bài muốn nói điều gì?', 'Mỗi người một vẻ nhưng biết giúp nhau tiến bộ', ['Các bạn hay cãi nhau', 'Chỉ Hùng là học giỏi', 'Các bạn giống hệt nhau']], ['Từ “ít nói” trái nghĩa với từ nào?', 'nói nhiều', ['im lặng', 'lặng lẽ', 'trầm tính']]]),
      trainghiem: R('Lần đầu tiên được ngủ lại trong rừng quốc gia, chúng tôi háo hức suốt cả buổi chiều. Khi trời tối, anh hướng dẫn viên tắt hết đèn pin. Lập tức, hàng trăm đốm sáng xanh lấp lánh hiện ra giữa các bụi cây. Đó là đàn đom đóm! Cả nhóm nín thở ngắm nhìn, ai cũng thấy mình như đang lạc vào truyện cổ tích.', [
        ['Các bạn nhỏ ngủ lại ở đâu?', 'Trong rừng quốc gia', ['Ở bãi biển', 'Trên núi tuyết', 'Ở nhà bà']], ['Vì sao anh hướng dẫn viên tắt đèn pin?', 'Để mọi người thấy đàn đom đóm', ['Để đi ngủ sớm', 'Vì đèn hết pin', 'Để chơi trốn tìm']], ['Cảm giác của cả nhóm khi ngắm đom đóm?', 'Như lạc vào truyện cổ tích', ['Sợ hãi muốn về', 'Buồn ngủ', 'Thấy chán']], ['Từ “háo hức” cho thấy các bạn thế nào?', 'Rất mong chờ, thích thú', ['Rất mệt mỏi', 'Rất lo lắng', 'Rất buồn bã']]]),
      sangtao: R('Thấy bà hay quên chỗ để kính, Minh nghĩ ra một cách. Cậu lấy sợi dây len đỏ, kết thành một chiếc vòng nhỏ gắn vào hai càng kính để bà đeo lên cổ. Từ hôm đó, bà không phải đi tìm kính nữa. Bà khen: “Cháu bà sáng tạo quá!”. Minh vui lắm vì việc nhỏ của mình giúp được bà.', [
        ['Bà của Minh hay gặp chuyện gì?', 'Quên chỗ để kính', ['Quên đường về nhà', 'Bị đau chân', 'Mất chìa khóa']], ['Minh dùng gì để làm vòng đeo kính?', 'Sợi dây len đỏ', ['Sợi dây thép', 'Chiếc khăn', 'Băng dính']], ['Bà khen Minh thế nào?', 'Sáng tạo', ['Chăm học', 'Khỏe mạnh', 'Vui tính']], ['Bài đọc khuyên em điều gì?', 'Biết nghĩ ra cách hay để giúp người thân', ['Không nên dùng kính', 'Chỉ cần học giỏi', 'Nên mua đồ mới']]]),
      uocmo: R('Ước mơ của Lan là trở thành bác sĩ. Lan muốn chữa bệnh cho bà con ở bản xa, nơi đường đến trạm xá phải qua mấy con suối. Để thực hiện ước mơ, Lan chăm chỉ học tập, nhất là môn Khoa học. Lan biết con đường phía trước còn dài, nhưng em tin mình sẽ làm được.', [
        ['Lan mơ ước làm nghề gì?', 'Bác sĩ', ['Cô giáo', 'Kĩ sư', 'Phi công']], ['Lan muốn chữa bệnh cho ai?', 'Bà con ở bản xa', ['Các bạn trong lớp', 'Người nước ngoài', 'Các chú bộ đội']], ['Lan đã làm gì để thực hiện ước mơ?', 'Chăm chỉ học tập', ['Đi làm thêm', 'Xem nhiều phim', 'Chơi thể thao']], ['Câu cuối thể hiện điều gì ở Lan?', 'Lòng quyết tâm, tự tin', ['Sự lo sợ', 'Sự chán nản', 'Sự vội vàng']]]),
      yeuthuong: R('Mùa đông năm ấy rất lạnh. Trên đường đi học, Nam thấy một cụ già bán vé số ngồi co ro bên gốc cây. Chiều về, Nam xin mẹ chiếc khăn len cũ còn lành rồi chạy ra quàng cho cụ. Cụ cảm động nắm tay Nam thật lâu. Nam thấy lòng mình ấm áp lạ thường.', [
        ['Nam gặp ai trên đường đi học?', 'Một cụ già bán vé số', ['Một bạn cùng lớp', 'Cô giáo', 'Một chú bộ đội']], ['Nam đã làm gì giúp cụ?', 'Quàng khăn len cho cụ', ['Mua hết vé số', 'Đưa cụ về nhà', 'Mời cụ ăn cơm']], ['Sau khi giúp cụ, Nam cảm thấy thế nào?', 'Ấm áp lạ thường', ['Lạnh run', 'Buồn bã', 'Mệt mỏi']], ['Câu chuyện ca ngợi điều gì?', 'Tấm lòng yêu thương, biết chia sẻ', ['Sự chăm học', 'Lòng dũng cảm', 'Tính tiết kiệm']]]),
      nhonguon: R('Ngày 27 tháng 7, cả lớp em đến thăm nghĩa trang liệt sĩ của xã. Chúng em quét dọn lối đi, cắm hoa và thắp hương lên từng phần mộ. Bác cựu chiến binh kể cho chúng em nghe về những người đã hi sinh để đất nước được hòa bình. Em thầm hứa sẽ học thật giỏi để xứng đáng với các anh hùng.', [
        ['Lớp em đến thăm đâu vào ngày 27 tháng 7?', 'Nghĩa trang liệt sĩ', ['Bảo tàng', 'Công viên', 'Nhà văn hóa']], ['Ai kể chuyện cho các bạn nghe?', 'Bác cựu chiến binh', ['Cô giáo', 'Bác bảo vệ', 'Ông nội']], ['Việc làm của các bạn thể hiện truyền thống gì?', 'Uống nước nhớ nguồn', ['Lá lành đùm lá rách', 'Tôn sư trọng đạo', 'Thương người như thể thương thân']], ['Em hứa điều gì?', 'Học thật giỏi', ['Đi chơi nhiều hơn', 'Không đến nghĩa trang nữa', 'Trồng thật nhiều hoa']]]),
      quetoi: R('Quê nội tôi ở một làng ven sông. Sáng sớm, sương còn giăng mờ mặt nước, những chiếc thuyền đánh cá đã rẽ sóng ra khơi. Trưa về, chợ làng tấp nập tôm cá tươi rói. Chiều xuống, bọn trẻ chúng tôi tắm sông, té nước vào nhau cười vang cả một khúc sông.', [
        ['Quê nội của tác giả ở đâu?', 'Một làng ven sông', ['Một bản trên núi', 'Một thành phố lớn', 'Một hòn đảo']], ['Sáng sớm, những chiếc thuyền làm gì?', 'Rẽ sóng ra khơi', ['Nằm yên trên bến', 'Chở khách qua sông', 'Đưa trẻ đi học']], ['Chợ làng buổi trưa thế nào?', 'Tấp nập tôm cá tươi rói', ['Vắng vẻ', 'Chỉ bán rau', 'Đóng cửa']], ['Từ nào gợi tả cảnh đông vui?', 'tấp nập', ['giăng mờ', 'rẽ sóng', 'ven sông']]]),
      binhyen: R('Trong giờ học, cô giáo cho cả lớp xem bức ảnh một em bé ở vùng chiến tranh ôm con búp bê rách. Cả lớp im lặng. Cô nói: “Trẻ em ở đâu cũng cần được đến trường, được vui chơi trong hòa bình”. Hôm đó, lớp em cùng gấp một nghìn con hạc giấy gửi tới chương trình vì trẻ em.', [
        ['Bức ảnh cô giáo cho xem chụp gì?', 'Em bé ở vùng chiến tranh', ['Một lễ hội', 'Một trường học mới', 'Một khu vườn']], ['Cô giáo muốn nói điều gì?', 'Trẻ em ở đâu cũng cần được sống trong hòa bình', ['Phải giữ gìn đồ chơi', 'Không nên xem ảnh', 'Phải gấp hạc giấy']], ['Lớp em đã làm gì?', 'Gấp một nghìn con hạc giấy', ['Vẽ tranh tường', 'Hát đồng ca', 'Trồng cây']], ['Bài đọc thuộc chủ điểm nào?', 'Vì một thế giới bình yên', ['Niềm vui sáng tạo', 'Mỗi người một vẻ', 'Quê hương trong tôi']]]),
    },
    5: {
      cuocsong: R('Ở đầu ngõ nhà tôi có một bà cụ bán xôi. Sáng nào bà cũng dậy từ ba giờ để đồ xôi. Gặp học sinh nghèo, bà thường lén cho thêm một nắm. Có lần tôi hỏi bà có lỗ không, bà cười móm mém: “Cho đi một chút, lòng mình lại được đầy thêm cháu ạ”. Câu nói ấy theo tôi mãi.', [
        ['Bà cụ bán gì?', 'Xôi', ['Bánh mì', 'Phở', 'Nước chè']], ['Gặp học sinh nghèo, bà thường làm gì?', 'Lén cho thêm một nắm xôi', ['Bán rẻ hơn', 'Không bán', 'Cho nợ']], ['Câu nói của bà có ý nghĩa gì?', 'Cho đi cũng là nhận lại niềm vui', ['Bán hàng phải có lãi', 'Phải dậy thật sớm', 'Không nên cho ai thứ gì']], ['Từ “móm mém” gợi tả điều gì?', 'Miệng người già rụng răng khi cười', ['Giọng nói to', 'Đôi mắt sáng', 'Mái tóc bạc']]]),
    },
  };
  const RD = (window.TV_DEBUG || {}).RD;
  if (RD) for (const g in MORE) for (const th in MORE[g]) { (RD[g] = RD[g] || {}); (RD[g][th] = RD[g][th] || []).push(MORE[g][th]); }

  /* ====================== xuất ====================== */
  const forG = (L, g, lv = 3) => L.filter(t => g >= t.g1 && g <= t.g2 && t.lv <= lv);
  window.THI = { TRAU, trauStage, paraStage, TV_LIST, EN_LIST, tvFor: (g, lv) => forG(TV_LIST, g, lv), enFor: (g, lv) => forG(EN_LIST, g, lv), strip,
    forLesson: (s, g, title) => (s === 'tv' ? TV_LIST : s === 'en' ? EN_LIST : []).filter(t => g >= t.g1 && g <= t.g2 && t.re.test(title) && t.lv >= 2) };
})();

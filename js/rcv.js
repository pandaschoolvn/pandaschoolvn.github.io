/* PandaSchool – RUNG CHUÔNG VÀNG: 20 câu hỏi khó dần, trộn Toán, Tiếng Việt, Tiếng Anh và kiến thức chung.
   Sai một câu (hoặc hết giờ) là rời sàn thi; có 1 phao 50:50 và 1 lần Gấu cứu trợ. Vượt cả 20 câu là rung chuông vàng.
   Kho kiến thức chung do PandaSchool tự soạn. Nạp sau luyenthi.js, levels.js. */
'use strict';
(() => {
  const N_Q = 20;
  /* kiến thức chung: [lớp từ, câu hỏi, đúng, [sai]] */
  const KC = [
    [1, 'Một tuần có mấy ngày?', '7 ngày', ['5 ngày', '6 ngày', '10 ngày']],
    [1, 'Con vật nào đẻ trứng?', 'Con gà', ['Con chó', 'Con mèo', 'Con bò']],
    [1, 'Đèn giao thông màu nào báo hiệu phải dừng lại?', 'Màu đỏ', ['Màu xanh', 'Màu vàng', 'Màu tím']],
    [1, 'Bộ phận nào giúp chúng ta nhìn thấy mọi vật?', 'Đôi mắt', ['Đôi tai', 'Cái mũi', 'Cái lưỡi']],
    [1, 'Quả nào có vị chua?', 'Quả chanh', ['Quả chuối', 'Quả đu đủ', 'Quả na']],
    [1, 'Cờ Tổ quốc Việt Nam có màu gì?', 'Nền đỏ, sao vàng', ['Nền vàng, sao đỏ', 'Nền xanh, sao trắng', 'Nền trắng, sao đỏ']],
    [1, 'Ngày Quốc tế Thiếu nhi là ngày nào?', 'Ngày 1 tháng 6', ['Ngày 2 tháng 9', 'Ngày 20 tháng 11', 'Ngày 8 tháng 3']],
    [1, 'Mặt Trời mọc ở hướng nào?', 'Hướng đông', ['Hướng tây', 'Hướng nam', 'Hướng bắc']],
    [2, 'Con vật nào được gọi là “chúa sơn lâm”?', 'Con hổ', ['Con voi', 'Con gấu', 'Con khỉ']],
    [2, 'Nước để trong ngăn đá tủ lạnh sẽ biến thành gì?', 'Nước đá', ['Hơi nước', 'Mây', 'Muối']],
    [2, 'Ta nên làm gì trước khi ăn cơm?', 'Rửa tay sạch bằng xà phòng', ['Chơi điện thoại', 'Chạy nhảy thật nhiều', 'Đi ngủ']],
    [2, 'Khi ngồi sau xe máy, em phải làm gì?', 'Đội mũ bảo hiểm', ['Đứng lên yên xe', 'Buông tay ra', 'Quay ngang quay ngửa']],
    [2, 'Cầu vồng thường xuất hiện khi nào?', 'Sau cơn mưa, khi có nắng', ['Lúc nửa đêm', 'Khi có tuyết rơi', 'Khi trời nhiều mây đen']],
    [3, 'Thủ đô của nước Việt Nam là thành phố nào?', 'Hà Nội', ['Huế', 'Đà Nẵng', 'Thành phố Hồ Chí Minh']],
    [3, 'Một năm có bao nhiêu tháng?', '12 tháng', ['10 tháng', '11 tháng', '13 tháng']],
    [3, 'Ngày Nhà giáo Việt Nam là ngày nào?', 'Ngày 20 tháng 11', ['Ngày 1 tháng 6', 'Ngày 2 tháng 9', 'Ngày 26 tháng 3']],
    [3, 'Ngày Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam là ngày nào?', 'Ngày 2 tháng 9', ['Ngày 30 tháng 4', 'Ngày 1 tháng 5', 'Ngày 19 tháng 5']],
    [3, 'Cơ quan nào giúp cơ thể thở?', 'Phổi', ['Dạ dày', 'Thận', 'Ruột']],
    [3, 'Tim có nhiệm vụ gì?', 'Bơm máu đi khắp cơ thể', ['Tiêu hóa thức ăn', 'Lọc không khí', 'Giúp ta nghe']],
    [3, 'Trái Đất quay quanh thiên thể nào?', 'Mặt Trời', ['Mặt Trăng', 'Sao Hỏa', 'Sao Mộc']],
    [3, 'Mặt Trăng là gì của Trái Đất?', 'Vệ tinh', ['Hành tinh', 'Ngôi sao', 'Sao chổi']],
    [3, 'Số điện thoại gọi cứu hỏa ở Việt Nam là số nào?', '114', ['113', '115', '116']],
    [3, 'Số điện thoại gọi cấp cứu y tế ở Việt Nam là số nào?', '115', ['113', '114', '119']],
    [3, 'Ngọn núi cao nhất Việt Nam là núi nào?', 'Phan Xi Păng', ['Bà Đen', 'Ngọc Linh', 'Tam Đảo']],
    [3, 'Bác Hồ sinh ngày tháng nào?', 'Ngày 19 tháng 5', ['Ngày 2 tháng 9', 'Ngày 3 tháng 2', 'Ngày 1 tháng 6']],
    [4, 'Đại dương lớn nhất thế giới là đại dương nào?', 'Thái Bình Dương', ['Đại Tây Dương', 'Ấn Độ Dương', 'Bắc Băng Dương']],
    [4, 'Hành tinh lớn nhất trong hệ Mặt Trời là hành tinh nào?', 'Sao Mộc', ['Trái Đất', 'Sao Hỏa', 'Sao Kim']],
    [4, 'Hành tinh nào ở gần Mặt Trời nhất?', 'Sao Thủy', ['Sao Kim', 'Trái Đất', 'Sao Thổ']],
    [4, 'Ở điều kiện bình thường, nước sôi ở bao nhiêu độ C?', '100 °C', ['50 °C', '80 °C', '200 °C']],
    [4, 'Lá cây có màu xanh là nhờ chất gì?', 'Chất diệp lục', ['Chất béo', 'Chất đạm', 'Chất sắt']],
    [4, 'Khí nào cần cho sự cháy và sự thở của con người?', 'Khí ô-xi', ['Khí các-bô-níc', 'Khí ni-tơ', 'Hơi nước']],
    [4, 'Âm thanh KHÔNG truyền được trong môi trường nào?', 'Chân không', ['Không khí', 'Nước', 'Thép']],
    [4, 'Đền Hùng, nơi thờ các Vua Hùng, ở tỉnh nào?', 'Phú Thọ', ['Ninh Bình', 'Thanh Hóa', 'Nghệ An']],
    [4, 'Giỗ Tổ Hùng Vương vào ngày nào?', 'Mùng 10 tháng 3 âm lịch', ['Mùng 1 tháng 1 âm lịch', 'Rằm tháng 8 âm lịch', 'Mùng 5 tháng 5 âm lịch']],
    [4, 'Văn Miếu – Quốc Tử Giám ở thành phố nào?', 'Hà Nội', ['Huế', 'Hải Phòng', 'Cần Thơ']],
    [4, 'Vùng Tây Nguyên nổi tiếng trồng nhiều cây gì?', 'Cà phê', ['Lúa nước', 'Cói', 'Dừa nước']],
    [4, 'Đồng bằng lớn nhất nước ta là đồng bằng nào?', 'Đồng bằng sông Cửu Long', ['Đồng bằng sông Hồng', 'Đồng bằng Thanh Hóa', 'Đồng bằng Nghệ An']],
    [4, 'Chợ nổi trên sông là nét đặc trưng của vùng nào?', 'Nam Bộ', ['Tây Nguyên', 'Trung du Bắc Bộ', 'Đồng bằng Bắc Bộ']],
    [4, 'Không gian văn hóa Cồng chiêng là di sản của vùng nào?', 'Tây Nguyên', ['Nam Bộ', 'Đồng bằng Bắc Bộ', 'Duyên hải miền Trung']],
    [4, 'Kinh thành Huế nằm bên dòng sông nào?', 'Sông Hương', ['Sông Hồng', 'Sông Hàn', 'Sông Đà']],
    [4, 'Năm 1010, vua nào dời đô từ Hoa Lư ra Thăng Long?', 'Lý Thái Tổ', ['Lê Lợi', 'Đinh Bộ Lĩnh', 'Trần Thái Tông']],
    [4, 'Ruộng bậc thang thường thấy ở vùng nào?', 'Vùng núi', ['Ven biển', 'Đồng bằng', 'Hải đảo']],
    [5, 'Ai lãnh đạo quân dân ta đánh tan quân Nam Hán trên sông Bạch Đằng năm 938?', 'Ngô Quyền', ['Lê Hoàn', 'Trần Hưng Đạo', 'Lý Thường Kiệt']],
    [5, 'Hai Bà Trưng khởi nghĩa chống lại ách đô hộ của quân nào?', 'Quân Hán', ['Quân Minh', 'Quân Thanh', 'Quân Nguyên']],
    [5, 'Nhà Trần ba lần đánh thắng quân xâm lược nào?', 'Quân Mông – Nguyên', ['Quân Tống', 'Quân Minh', 'Quân Thanh']],
    [5, 'Lê Lợi lãnh đạo khởi nghĩa Lam Sơn chống quân nào?', 'Quân Minh', ['Quân Thanh', 'Quân Hán', 'Quân Tống']],
    [5, 'Vua Quang Trung đại phá quân Thanh vào năm nào?', 'Năm 1789', ['Năm 938', 'Năm 1288', 'Năm 1945']],
    [5, 'Năm 1911, Bác Hồ ra đi tìm đường cứu nước từ bến cảng nào?', 'Bến Nhà Rồng', ['Bến Ninh Kiều', 'Cảng Hải Phòng', 'Bến Bạch Đằng']],
    [5, 'Chiến thắng Điện Biên Phủ diễn ra vào năm nào?', 'Năm 1954', ['Năm 1945', 'Năm 1975', 'Năm 1930']],
    [5, 'Ngày Giải phóng miền Nam, thống nhất đất nước là ngày nào?', 'Ngày 30 tháng 4 năm 1975', ['Ngày 2 tháng 9 năm 1945', 'Ngày 7 tháng 5 năm 1954', 'Ngày 19 tháng 8 năm 1945']],
    [5, 'Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại đâu?', 'Quảng trường Ba Đình', ['Hồ Hoàn Kiếm', 'Văn Miếu', 'Cố đô Huế']],
    [5, 'Châu lục rộng lớn nhất thế giới là châu lục nào?', 'Châu Á', ['Châu Âu', 'Châu Phi', 'Châu Mỹ']],
    [5, 'Thủ đô của nước Lào là thành phố nào?', 'Viêng Chăn', ['Phnôm Pênh', 'Băng Cốc', 'Gia-các-ta']],
    [5, 'Thủ đô của nước Cam-pu-chia là thành phố nào?', 'Phnôm Pênh', ['Viêng Chăn', 'Băng Cốc', 'Ma-ni-la']],
    [5, 'Việt Nam gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN) vào năm nào?', 'Năm 1995', ['Năm 1975', 'Năm 1986', 'Năm 2000']],
    [5, 'Ếch lớn lên theo thứ tự nào?', 'Trứng → nòng nọc → ếch con → ếch trưởng thành', ['Nòng nọc → trứng → ếch con → ếch trưởng thành', 'Trứng → ếch con → nòng nọc → ếch trưởng thành', 'Ếch con → trứng → nòng nọc → ếch trưởng thành']],
    [5, 'Vật nào dưới đây dẫn điện tốt?', 'Dây đồng', ['Thước nhựa', 'Đũa gỗ', 'Dây cao su']],
    [5, 'Năng lượng nào dưới đây là năng lượng sạch, không gây ô nhiễm?', 'Năng lượng mặt trời', ['Năng lượng từ than đá', 'Năng lượng từ dầu mỏ', 'Năng lượng từ củi đốt']],
    [5, 'Bộ phận nào là cơ quan sinh sản của thực vật có hoa?', 'Hoa', ['Rễ', 'Thân', 'Lá']],
    [5, 'Nước muối (muối hòa tan trong nước) được gọi là gì?', 'Dung dịch', ['Chất rắn', 'Chất khí', 'Kim loại']],
    [5, 'Lãnh thổ phần đất liền nước ta có hình dạng giống chữ cái nào?', 'Chữ S', ['Chữ C', 'Chữ U', 'Chữ L']],
    [5, 'Muỗi thường đẻ trứng ở đâu?', 'Ở nơi có nước đọng', ['Trên cành cây cao', 'Trong cát khô', 'Trong lòng đất sâu']],
  ].concat(window.KHO ? KHO.KC : []).map(([g, q, c, w]) => ({ g, q, c, w }));

  const kcGen = (g, tier) => () => {
    const L = KC.filter(x => x.g <= g), hard = L.filter(x => x.g >= g - (tier ? 0 : 1));
    const x = pick(tier >= 1 && hard.length ? hard : L);
    return Q('🌏 ' + x.q, x.c, x.w);
  };
  function genFor(g, s, tier) {
    if (s === 'kc') return kcGen(g, tier);
    const tops = topicsOf(g, s);
    let gens = gensInRange(g, s, 0, tier === 0 ? Math.max(1, Math.ceil(tops.length / 2)) : tops.length);
    if (tier === 2) { const adv = advTopics(g, s).filter(t => t.mang !== 'kho' && t.id !== 'vn_thongdiep').map(t => () => t.gen(g)); if (adv.length) gens = adv; }
    if (s === 'tv' && g >= 3 && tier >= 1 && window.TNTV) {
      const L = TNTV.QUIZ.filter(x => x.g <= g); if (L.length) gens = gens.concat(Array(gens.length || 1).fill(() => { const x = pick(L); return Q(x.q, x.c, x.w, x.ex); }));
    }
    return gens.length ? () => pick(gens)() : kcGen(g, tier);
  }
  function makeQs(g) {
    const subs = ['toan', g <= 5 ? 'tv' : 'van', 'en', 'kc'], out = [], seen = new Set();
    for (let i = 0; i < N_Q; i++) {
      const tier = i < 7 ? 0 : i < 14 ? 1 : 2, s = subs[i % 4], gen = genFor(g, s, tier);
      let q = i % 5 === 4 ? boardQ(g, s, seen) : null;             // câu 5, 10, 15, 20: ghi bảng
      for (let k = 0; k < 30 && !q; k++) {
        let t; try { t = gen(); } catch (e) { continue; }
        if (!t || seen.has(t.q)) continue;
        if (t.type !== 'mc' && k < 20) continue;            // ưu tiên câu chọn đáp án
        if (t.type === 'mc' && !(t.ch && t.ch.length >= 2)) continue;
        q = t; break;
      }
      if (!q) { const f = kcGen(g, tier); for (let k = 0; k < 30 && (!q || seen.has(q.q)); k++) q = f(); }
      seen.add(q.q); q.subj = s; out.push(q);
    }
    return out;
  }
  /* ---------- câu GHI BẢNG: gõ đáp án, không có lựa chọn (câu 5, 10, 15, 20) ----------
     [lớp từ, môn, câu hỏi, 'đáp án|cách viết khác', giải thích]; gõ không dấu, không phân biệt hoa thường vẫn tính đúng */
  const BANG = [
    [1, 'tv', 'Điền tiếng còn thiếu: “Ăn quả nhớ kẻ trồng …”', 'cây', 'Nhắc ta nhớ ơn người đã làm ra thành quả.'],
    [1, 'tv', 'Từ trái nghĩa với “cao” là từ nào? (gợi ý: bắt đầu bằng chữ th)', 'thấp', ''],
    [1, 'tv', 'Điền tiếng còn thiếu: “Con hơn cha là nhà có …”', 'phúc', ''],
    [1, 'tv', 'Điền tiếng còn thiếu: “Chị ngã em …”', 'nâng', 'Anh chị em yêu thương, giúp đỡ nhau.'],
    [1, 'kc', 'Đèn giao thông màu gì thì phải dừng lại?', 'đỏ|màu đỏ|đèn đỏ', ''],
    [1, 'kc', 'Con vật nào kêu “ò ó o” gọi mọi người dậy?', 'gà|gà trống|con gà|con gà trống', ''],
    [1, 'kc', 'Tết Trung thu trẻ em rước đèn, ăn bánh gì? (bánh …)', 'trung thu|bánh trung thu|nướng|dẻo|bánh nướng|bánh dẻo', ''],
    [2, 'tv', 'Điền tiếng còn thiếu: “Có công mài sắt, có ngày nên …”', 'kim', 'Kiên trì thì việc khó cũng thành công.'],
    [2, 'tv', 'Điền tiếng còn thiếu: “Gần mực thì đen, gần đèn thì …”', 'sáng|rạng', 'Cả hai cách nói “sáng” và “rạng” đều quen dùng.'],
    [2, 'tv', 'Điền tiếng còn thiếu: “Một con ngựa đau, cả tàu bỏ …”', 'cỏ', 'Nói về tình đồng loại, biết chia sẻ với nhau.'],
    [2, 'kc', 'Mùa nào trong năm lạnh nhất ở miền Bắc nước ta?', 'đông|mùa đông', ''],
    [2, 'kc', 'Một năm có bao nhiêu tháng? (ghi số)', '12|mười hai|12 tháng|mười hai tháng', ''],
    [3, 'tv', 'Điền tiếng còn thiếu: “Lá lành đùm lá …”', 'rách', 'Người đủ đầy giúp đỡ người khó khăn.'],
    [3, 'tv', 'Trong câu “Mặt trăng tròn như cái đĩa.”, từ nào là từ dùng để so sánh?', 'như', ''],
    [3, 'tv', 'Điền tiếng còn thiếu: “Học thầy không tày học …”', 'bạn', 'Khuyên ta biết học hỏi bạn bè.'],
    [3, 'tv', 'Dấu câu nào đặt ở cuối câu hỏi?', 'chấm hỏi|dấu chấm hỏi|dấu hỏi chấm|hỏi chấm|?', ''],
    [3, 'kc', 'Thủ đô của nước ta là thành phố nào?', 'hà nội|thành phố hà nội|thủ đô hà nội', ''],
    [3, 'kc', 'Cơ quan nào bơm máu đi khắp cơ thể?', 'tim|quả tim|trái tim', ''],
    [3, 'kc', 'Trái Đất quay quanh thiên thể nào?', 'mặt trời', ''],
    [3, 'kc', 'Ở Việt Nam, gọi cứu hỏa thì bấm số nào?', '114|số 114', '113: công an; 114: chữa cháy, cứu nạn; 115: cấp cứu.'],
    [4, 'tv', 'Những từ chỉ sự vật (người, vật, cây cối, hiện tượng…) gọi là gì?', 'danh từ', ''],
    [4, 'tv', 'Trong câu “Đàn chim bay về tổ.”, từ nào là động từ?', 'bay|bay về', ''],
    [4, 'tv', 'Điền tiếng còn thiếu: “Đi một ngày đàng, học một sàng …”', 'khôn', 'Đi nhiều, trải nghiệm nhiều thì hiểu biết nhiều.'],
    [4, 'tv', 'Biện pháp gọi, tả đồ vật, con vật như con người tên là gì?', 'nhân hóa|nhân hoá|biện pháp nhân hóa', ''],
    [4, 'kc', 'Đại dương lớn nhất thế giới là đại dương nào?', 'thái bình dương', ''],
    [4, 'kc', 'Dãy núi nào có đỉnh Phan Xi Păng?', 'hoàng liên sơn|dãy hoàng liên sơn|dãy núi hoàng liên sơn', ''],
    [4, 'kc', 'Kinh thành Huế nằm bên dòng sông nào?', 'sông hương|hương|hương giang', ''],
    [4, 'kc', 'Nước ở thể rắn gọi là nước gì? (nước …)', 'đá|nước đá|băng', ''],
    [5, 'tv', 'Hai từ “to” và “lớn” có quan hệ gì với nhau: đồng nghĩa hay trái nghĩa?', 'đồng nghĩa|từ đồng nghĩa', ''],
    [5, 'tv', 'Lặp lại một từ ngữ nhiều lần để nhấn mạnh là biện pháp gì?', 'điệp từ|điệp ngữ|điệp từ điệp ngữ|điệp từ, điệp ngữ|biện pháp điệp từ|biện pháp điệp ngữ', ''],
    [5, 'tv', 'Câu có từ hai cụm chủ ngữ – vị ngữ trở lên ghép lại gọi là câu gì?', 'câu ghép|ghép', ''],
    [5, 'tv', 'Từ có nhiều nghĩa, các nghĩa có liên hệ với nhau, gọi là từ gì?', 'từ đa nghĩa|đa nghĩa|từ nhiều nghĩa|nhiều nghĩa', ''],
    [5, 'kc', 'Năm 938, ai lãnh đạo quân dân ta đánh tan quân Nam Hán trên sông Bạch Đằng?', 'ngô quyền', ''],
    [5, 'kc', 'Chiến thắng Điện Biên Phủ diễn ra vào năm nào?', '1954|năm 1954', ''],
    [5, 'kc', 'Vua Lý Thái Tổ dời đô về đâu vào năm 1010? (tên kinh thành)', 'thăng long|đại la|thành đại la|thành thăng long', 'Dời từ Hoa Lư về thành Đại La, đổi tên là Thăng Long, nay là Hà Nội.'],
    [5, 'kc', 'Thủ đô của nước Lào là thành phố nào?', 'viêng chăn|viên chăn|vientiane', ''],
    [6, 'van', 'Thể thơ gồm các cặp một dòng sáu tiếng, một dòng tám tiếng tên là gì?', 'lục bát|thơ lục bát|thể lục bát', ''],
    [6, 'van', 'Người anh hùng nào nhổ tre đánh giặc Ân rồi bay về trời?', 'thánh gióng|gióng|phù đổng thiên vương', ''],
    [6, 'kc', 'Hành tinh nào gần Mặt Trời nhất?', 'sao thủy|sao thuỷ|thủy tinh', ''],
    [7, 'van', 'Truyện ngắn gọn, mượn chuyện loài vật, đồ vật để nêu bài học gọi là truyện gì?', 'ngụ ngôn|truyện ngụ ngôn', ''],
    [7, 'van', 'Tả sự vật quá mức độ thật để nhấn mạnh là biện pháp tu từ gì?', 'nói quá|phóng đại|khoa trương', ''],
    [7, 'kc', 'Khí nào chiếm tỉ lệ lớn nhất trong không khí?', 'ni-tơ|nitơ|nitrogen|khí nitơ|khí nitrogen|n2', 'Nitrogen (ni-tơ) chiếm khoảng 78% thể tích không khí.'],
    [8, 'van', 'Bài thơ bốn dòng, mỗi dòng bảy tiếng theo luật Đường gọi là thơ thất ngôn gì?', 'tứ tuyệt|thất ngôn tứ tuyệt', ''],
    [8, 'kc', 'Quần đảo Hoàng Sa của nước ta thuộc thành phố nào quản lí?', 'đà nẵng|thành phố đà nẵng', ''],
    [9, 'van', 'Ai là tác giả của “Truyện Kiều”?', 'nguyễn du', ''],
    [9, 'kc', 'Đồng bằng lớn nhất nước ta là đồng bằng sông nào?', 'cửu long|sông cửu long|đồng bằng sông cửu long|mê kông|sông mê kông', ''],
  ].map(([g, s, q, a, ex]) => ({ g, s, q, a: a.split('|'), ex }));
  const bare = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[\s.,!“”"'–-]+/g, '');
  const sameWord = (u, list) => !!bare(u) && list.some(a => bare(a) === bare(u));
  function boardQ(g, s, seen) {
    if (s === 'toan') {
      const gens = gensInRange(g, 'toan', 0, topicsOf(g, 'toan').length);
      for (let k = 0; k < 120 && gens.length; k++) { let q; try { q = pick(gens)(); } catch (e) { continue; } if (q && q.type === 'input' && !seen.has(q.q)) return Object.assign(q, { board: 1 }); }
      return null;
    }
    if (s === 'en') {
      const L = wordsForGrade(g).filter(w => /^[a-z]{3,8}$/.test(w[0])); if (!L.length) return null;
      const w = pick(L); return { type: 'board', board: 1, q: `Viết từ tiếng Anh có nghĩa là <b>“${w[1]}”</b> ${w[2] || ''}<br><small>Từ có ${w[0].length} chữ cái: <b>${w[0][0]}${' _'.repeat(w[0].length - 1)}</b></small>`, ans: L.filter(x => x[1] === w[1]).map(x => x[0]).sort((a, b) => (b === w[0]) - (a === w[0])), ex: '' };
    }
    const all = BANG.filter(x => x.s === s && x.g <= g && !seen.has(x.q)), near = all.filter(x => x.g >= g - 1), x = pick(near.length ? near : all.length ? all : BANG.filter(x => x.s === 'kc' && x.g <= g));
    return { type: 'board', board: 1, q: x.q, ans: x.a, ex: x.ex };
  }
  const SUBJ_IC = { toan: '🔢 Toán', tv: '📖 Tiếng Việt', van: '📖 Ngữ văn', en: '🔤 Tiếng Anh', kc: '🌏 Hiểu biết chung' };

  function startRCV(g) { go('rcv', { g, qs: makeQs(g) }); }

  SCREENS.rcv = (v, A) => {
    const g = A.g, qs = A.qs, Z = { i: 0, fifty: true, rescue: true, over: false };
    const secFor = q => (g <= 2 ? 30 : 20) + (q.type === 'input' ? 20 : q.type === 'board' ? 25 : 0) + (q.q.length > 160 ? 10 : 0);
    const show = () => {
      const q = qs[Z.i]; let done = false, input = '', left = secFor(q);
      v.innerHTML = `<div class="rcv-top"><button class="round" onclick="if(confirm('Rời sàn thi?'))go('luyenthi',{s:'tv'})">✕</button>
        <div class="rcv-ladder">${qs.map((_, k) => `<i class="${k < Z.i ? 'ok' : k === Z.i ? 'cur' : ''}">${k + 1}</i>`).join('')}</div>
        <div class="rcv-time" id="rcvT">${left}</div></div>
        <div class="rcv-head"><span>🔔 Câu <b>${Z.i + 1}</b>/${N_Q}</span><span class="rcv-subj">${SUBJ_IC[q.subj]}${q.board ? ' · ✍️ Ghi bảng' : ''}</span>
          <span class="rcv-life"><button class="btn sm ghost" id="r50" ${Z.fifty && q.type === 'mc' && q.ch.length > 2 ? '' : 'disabled'}>✂️ 50:50</button><span class="rcv-buoy ${Z.rescue ? '' : 'used'}" title="Gấu cứu trợ">🛟</span></span></div>
        <div class="card">${qBody(q)}</div>${q.type === 'board' ? '<input class="rcv-board" id="rBd" maxlength="40" placeholder="Ghi đáp án vào bảng" autocomplete="off" autocapitalize="off" spellcheck="false"><p class="muted rcv-note">Gõ không dấu cũng được.</p>' : answerView(q)}
        ${q.type === 'input' || q.type === 'board' ? '<div class="nav-bottom"><button class="btn big" id="rOk" disabled>Chốt đáp án</button></div>' : ''}<div id="rRes"></div>`;
      const ans = q.type === 'input' ? fmt(+q.ans) + (q.unit ? ' ' + q.unit : '') : q.type === 'board' ? q.ans[0] : q.ch[q.a];
      const tick = every(() => { if (done) return; left--; const t = $('#rcvT'); if (t) { t.textContent = left; t.classList.toggle('low', left <= 5); } if (left <= 0) judge(false, true); }, 1000);
      const judge = (good, timeout) => {
        if (done) return; done = true; clearInterval(tick);
        if (good) {
          SND.ok(); $('#rRes').innerHTML = `<div class="lt-ans good">✅ Chính xác!</div>`;
          after(() => { Z.i++; if (Z.i >= N_Q) end(); else show(); }, 900);
          return;
        }
        SND.no();
        $('#rRes').innerHTML = `<div class="lt-ans">${timeout ? '⏰ Hết giờ! ' : ''}Đáp án đúng: <b>${ans}</b>${q.ex ? `<div class="ex">${q.ex}</div>` : ''}</div>
          <div class="actions">${Z.rescue ? '<button class="btn" id="rSave">🛟 Gấu cứu trợ: quay lại sàn thi</button>' : ''}<button class="btn ${Z.rescue ? 'ghost' : ''}" id="rEnd">Rời sàn thi</button></div>`;
        const sv = $('#rSave'); if (sv) sv.onclick = () => { Z.rescue = false; SND.win(); toast('🛟 Gấu đã cứu trợ, tiếp tục nào!'); Z.i++; if (Z.i >= N_Q) end(); else show(); };
        $('#rEnd').onclick = () => end();
      };
      v.querySelectorAll('.ch').forEach(b => b.onclick = () => {
        if (done) return; const k = +b.dataset.i;
        v.querySelectorAll('.ch').forEach((x, j) => { x.disabled = true; x.classList.add(j === q.a ? 'ok' : j === k ? 'no' : 'dim'); });
        judge(k === q.a);
      });
      v.querySelectorAll('.key').forEach(b => b.onclick = () => {
        if (done) return; SND.tap(); const k = b.dataset.k;
        if (k === '⌫') input = input.slice(0, -1); else if (k === '−') input = input.startsWith('−') ? input.slice(1) : '−' + input; else if (input.length < 12) input += k;
        $('#inpVal').textContent = input; $('#rOk').disabled = !input;
      });
      const bd = $('#rBd'); if (bd) { bd.oninput = () => { $('#rOk').disabled = !bd.value.trim(); }; bd.onkeydown = e => { if (e.key === 'Enter' && bd.value.trim()) $('#rOk').click(); }; bd.focus(); }
      const ok = $('#rOk'); if (ok) ok.onclick = () => { if (done) return; if (bd) { const good = sameWord(bd.value, q.ans); bd.disabled = ok.disabled = true; bd.classList.add(good ? 'ok' : 'no'); judge(good); return; } const good = sameAnswer(input, q.ans); $('#inpBox').classList.add(good ? 'ok' : 'no'); ok.disabled = true; judge(good); };
      const f = $('#r50'); if (f) f.onclick = () => {
        if (done || !Z.fifty) return; Z.fifty = false; f.disabled = true; SND.tap();
        const wrong = shuf(q.ch.map((_, j) => j).filter(j => j !== q.a)).slice(0, q.ch.length - 2);
        v.querySelectorAll('.ch').forEach((x, j) => { if (wrong.includes(j)) { x.disabled = true; x.classList.add('dim'); } });
      };
    };
    const end = () => {
      if (Z.over) return; Z.over = true; stopTimers();
      const p = me(), passed = Z.i, win = passed >= N_Q;
      p.rcv = p.rcv || {}; const best = p.rcv[g] || 0; if (passed > best) p.rcv[g] = passed;
      if (window.NK) NK.add(p, { s: null, g, n: 'Rung chuông vàng', k: 'rcv', r: passed, m: N_Q, d: Math.round(passed / N_Q * 100) / 10 });
      ROUTE.args = { g, s: null };
      const rw = passed ? giveRewards(p, passed, N_Q, 'exam') : []; save();
      if (win) { confetti(140); SND.win(); setTimeout(() => SND.win(), 700); }
      v.innerHTML = `<div class="result">${win ? '<div class="rcv-bell">🔔</div>' : panda(120, passed >= 10 ? 'hop' : 'shake')}
        <h2>${win ? 'RUNG CHUÔNG VÀNG! 🎉' : passed >= 15 ? 'Suýt nữa là rung chuông rồi!' : passed >= 8 ? 'Giỏi lắm, trụ được lâu đấy!' : 'Lần sau mình trụ lâu hơn nhé!'}</h2>
        <div class="score10">${passed}<small>/${N_Q} câu</small></div>
        <div class="score">Rung chuông vàng · Lớp ${g}${passed > best ? ' · 🎉 Kỉ lục mới!' : ` · Kỉ lục: ${best} câu`}</div>
        <div class="rewards">${rw.map(r => `<span class="rw">${r}</span>`).join('')}</div>
        <div class="actions"><button class="btn" id="rAgain">🔁 Thi lại</button><button class="btn ghost" data-go="luyenthi">🏅 Về Luyện thi</button><button class="btn ghost" data-go="home">🏡 Về làng</button></div></div>`;
      $('#rAgain').onclick = () => startRCV(g);
    };
    show();
  };

  /* lối vào: trang Luyện thi */
  const oldLT = SCREENS.luyenthi;
  SCREENS.luyenthi = (v, A) => {
    oldLT(v, A);
    const p = me(), g = Math.min(9, Math.max(1, (A && A.g) || p.grade)), best = (p.rcv || {})[g];
    v.querySelector('.lt-sum')?.insertAdjacentHTML('beforebegin', `<button class="rcv-entry" id="rcvGo"><span>🔔</span><b>Rung chuông vàng · Lớp ${g}</b><small>20 câu khó dần (câu 5, 10, 15, 20 ghi bảng): Toán, ${g <= 5 ? 'Tiếng Việt' : 'Ngữ văn'}, Tiếng Anh, hiểu biết chung. Sai một câu là rời sàn thi!${best ? ` · Kỉ lục ${best}/20` : ''}</small></button>`);
    $('#rcvGo').onclick = () => startRCV(g);
  };
  window.RCV = { makeQs, KC, BANG, sameWord };
})();

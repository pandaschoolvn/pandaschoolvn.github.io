/* PandaSchool – CẨM NANG: công thức Toán, kiến thức Tiếng Việt, ngữ pháp Tiếng Anh lớp 3–5 (theo chương trình KNTT / Global Success).
   Nội dung tự soạn. Mỗi mục: [lớp, tiêu đề, HTML]. */
'use strict';
(() => {
  const T = (rows, head) => `<table class="hb-t">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const F = s => `<div class="hb-f">${s}</div>`;
  const EX = s => `<div class="hb-ex">Ví dụ: ${s}</div>`;

  const HB = {
    toan: [
      [3, '📏 Đơn vị đo độ dài', T([['1 cm = 10 mm'], ['1 dm = 10 cm = 100 mm'], ['1 m = 10 dm = 100 cm = 1000 mm'], ['1 km = 1000 m']]) + 'Hai đơn vị liền nhau gấp, kém nhau 10 lần (trừ km và m).'],
      [3, '⚖️ Khối lượng, dung tích, nhiệt độ', T([['1 kg = 1000 g'], ['1 l = 1000 ml'], ['Nhiệt độ đo bằng độ C (°C): nước đá tan ở 0 °C, nước sôi ở 100 °C.']])],
      [3, '🔍 Tìm thành phần chưa biết', T([['Số hạng = Tổng − Số hạng kia'], ['Số bị trừ = Hiệu + Số trừ'], ['Số trừ = Số bị trừ − Hiệu'], ['Thừa số = Tích : Thừa số kia'], ['Số bị chia = Thương × Số chia'], ['Số chia = Số bị chia : Thương']]) + EX('? × 4 = 28 → ? = 28 : 4 = 7')],
      [3, '🧮 Thứ tự thực hiện phép tính', '<ol><li>Có ngoặc: tính trong ngoặc trước.</li><li>Có nhân, chia và cộng, trừ: nhân, chia trước; cộng, trừ sau.</li><li>Chỉ có cộng, trừ (hoặc chỉ nhân, chia): tính từ trái sang phải.</li></ol>' + EX('20 + 4 × 5 = 20 + 20 = 40')],
      [3, '✖️ Gấp, giảm, so sánh số lần', T([['Gấp a lên n lần', 'a × n'], ['Giảm a đi n lần', 'a : n'], ['Số lớn gấp mấy lần số bé', 'Số lớn : Số bé'], ['Tìm 1/n của a', 'a : n']]) + EX('1/4 của 20 kg là 20 : 4 = 5 kg')],
      [3, '⬛ Chu vi, diện tích (lớp 3)', T([['Chu vi hình tam giác, tứ giác', 'Tổng độ dài các cạnh'], ['Chu vi hình chữ nhật', '(dài + rộng) × 2'], ['Chu vi hình vuông', 'cạnh × 4'], ['Diện tích hình chữ nhật', 'dài × rộng'], ['Diện tích hình vuông', 'cạnh × cạnh']]) + 'Đơn vị diện tích: cm² (xăng-ti-mét vuông). Hai cạnh phải cùng đơn vị đo.'],
      [3, '🕐 Thời gian, lịch', T([['1 giờ = 60 phút', '1 ngày = 24 giờ'], ['1 tuần = 7 ngày', '1 năm = 12 tháng'], ['Tháng có 31 ngày', '1, 3, 5, 7, 8, 10, 12'], ['Tháng có 30 ngày', '4, 6, 9, 11'], ['Tháng 2', '28 ngày (năm nhuận 29 ngày)']]) + 'Mẹo: nắm tay, đếm các khớp xương: khớp nhô lên là tháng 31 ngày.'],
      [3, '🏛️ Chữ số La Mã', T([['I = 1', 'V = 5', 'X = 10', 'L = 50', 'C = 100']]) + 'Viết chữ nhỏ bên phải: cộng thêm (VI = 6). Viết chữ nhỏ bên trái: trừ bớt (IV = 4, IX = 9).'],

      [4, '🔢 Số có nhiều chữ số', T([['Lớp đơn vị', 'hàng đơn vị, chục, trăm'], ['Lớp nghìn', 'hàng nghìn, chục nghìn, trăm nghìn'], ['Lớp triệu', 'hàng triệu, chục triệu, trăm triệu']]) + 'Đọc, viết từ lớp cao đến lớp thấp. Làm tròn: chữ số bên phải từ 5 trở lên thì làm tròn lên.'],
      [4, '📐 Góc', T([['Góc nhọn', 'bé hơn góc vuông (bé hơn 90°)'], ['Góc vuông', 'bằng 90°'], ['Góc tù', 'lớn hơn 90°, bé hơn 180°'], ['Góc bẹt', 'bằng 180° (hai góc vuông)']]) + 'Đo góc bằng thước đo góc, đơn vị là độ (°).'],
      [4, '⚖️ Đơn vị đo khối lượng, thời gian, diện tích', T([['1 yến = 10 kg', '1 tạ = 100 kg', '1 tấn = 1000 kg'], ['1 phút = 60 giây', '1 thế kỉ = 100 năm', ''], ['1 dm² = 100 cm²', '1 m² = 100 dm²', '1 cm² = 100 mm²']]) + 'Đơn vị diện tích liền nhau gấp, kém nhau 100 lần.'],
      [4, '🔁 Tính chất phép tính', T([['Giao hoán', 'a + b = b + a; a × b = b × a'], ['Kết hợp', '(a + b) + c = a + (b + c); (a × b) × c = a × (b × c)'], ['Nhân một số với một tổng', 'a × (b + c) = a × b + a × c'], ['Nhân một số với một hiệu', 'a × (b − c) = a × b − a × c']]) + EX('25 × 37 × 4 = (25 × 4) × 37 = 3700')],
      [4, '📊 Trung bình cộng', F('Trung bình cộng = Tổng các số : Số các số') + EX('TBC của 12, 15, 18 là (12 + 15 + 18) : 3 = 15')],
      [4, '➕➖ Tổng – hiệu', F('Số lớn = (Tổng + Hiệu) : 2<br>Số bé = (Tổng − Hiệu) : 2') + 'Vẽ sơ đồ đoạn thẳng để thấy rõ. Thử lại: số lớn + số bé = tổng.'],
      [4, '🍕 Phân số', T([['Tính chất cơ bản', 'Nhân (hoặc chia) cả tử và mẫu với cùng một số khác 0 thì được phân số bằng nó'], ['Rút gọn', 'Chia cả tử và mẫu cho cùng một số'], ['Quy đồng mẫu số', 'Đưa các phân số về cùng mẫu'], ['Cộng, trừ cùng mẫu', 'Cộng (trừ) tử, giữ nguyên mẫu'], ['Nhân', 'tử × tử, mẫu × mẫu'], ['Chia', 'Nhân với phân số đảo ngược']]) + EX('2/3 : 4/5 = 2/3 × 5/4 = 10/12 = 5/6')],
      [4, '▱ Hình bình hành, hình thoi', 'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau. Hình thoi là hình bình hành có bốn cạnh bằng nhau.'],
      [4, '➗ Dấu hiệu chia hết (nâng cao)', T([['Chia hết cho 2', 'tận cùng 0, 2, 4, 6, 8'], ['Chia hết cho 5', 'tận cùng 0 hoặc 5'], ['Chia hết cho 3', 'tổng các chữ số chia hết cho 3'], ['Chia hết cho 9', 'tổng các chữ số chia hết cho 9']])],

      [5, '🔟 Số thập phân', 'Phần nguyên ở bên trái dấu phẩy, phần thập phân ở bên phải.' + T([['Nhân với 10, 100, 1000', 'dời dấu phẩy sang phải 1, 2, 3 chữ số'], ['Chia cho 10, 100, 1000', 'dời dấu phẩy sang trái 1, 2, 3 chữ số'], ['Nhân với 0,1; 0,01', 'dời dấu phẩy sang trái 1, 2 chữ số']]) + EX('3,45 × 100 = 345')],
      [5, '🗺️ Đơn vị diện tích lớn', T([['1 ha = 10 000 m²'], ['1 km² = 100 ha = 1 000 000 m²']])],
      [5, '📈 Tỉ số, tỉ số phần trăm', T([['Tỉ số của a và b', 'a : b hoặc a/b'], ['Tỉ số phần trăm của a và b', 'a : b × 100 (rồi viết thêm %)'], ['Tìm p% của một số', 'Số đó × p : 100'], ['Tìm một số khi biết p% của nó là A', 'A : p × 100'], ['Tỉ lệ bản đồ 1 : 1000', '1 cm trên bản đồ ứng với 1000 cm ngoài thực tế']]) + EX('20% của 150 là 150 × 20 : 100 = 30')],
      [5, '🧩 Tổng – tỉ, hiệu – tỉ', F('Tổng – tỉ: Số bé = Tổng : (tổng số phần) × số phần của số bé<br>Hiệu – tỉ: Số bé = Hiệu : (hiệu số phần) × số phần của số bé') + 'Luôn vẽ sơ đồ: mỗi phần là một đoạn bằng nhau.'],
      [5, '🔺 Diện tích hình tam giác, hình thang', T([['Hình tam giác', 'S = đáy × chiều cao : 2'], ['Hình thang', 'S = (đáy lớn + đáy bé) × chiều cao : 2']]) + 'Đáy và chiều cao phải cùng đơn vị đo.'],
      [5, '⭕ Hình tròn', T([['Chu vi', 'C = d × 3,14 = r × 2 × 3,14'], ['Diện tích', 'S = r × r × 3,14']]) + 'd: đường kính, r: bán kính (d = r × 2).'],
      [5, '📦 Thể tích, hình hộp, hình lập phương', T([['1 dm³ = 1000 cm³', '1 m³ = 1000 dm³', '1 dm³ = 1 lít']]) + T([['Hình hộp chữ nhật', 'S xung quanh = (dài + rộng) × 2 × cao', 'S toàn phần = S xq + 2 × dài × rộng', 'V = dài × rộng × cao'], ['Hình lập phương', 'S xq = cạnh × cạnh × 4', 'S tp = cạnh × cạnh × 6', 'V = cạnh × cạnh × cạnh']], ['Hình', 'Diện tích xung quanh', 'Diện tích toàn phần', 'Thể tích'])],
      [5, '🚗 Chuyển động đều', T([['Vận tốc', 'v = s : t'], ['Quãng đường', 's = v × t'], ['Thời gian', 't = s : v'], ['Hai xe ngược chiều gặp nhau', 't = s : (v₁ + v₂)'], ['Xe sau đuổi kịp xe trước', 't = khoảng cách : (v₁ − v₂)']]) + 'Đơn vị phải khớp nhau: km/giờ đi với km và giờ.'],
      [5, '⏱️ Số đo thời gian', T([['1 giờ = 60 phút', '0,5 giờ = 30 phút', '1/4 giờ = 15 phút'], ['1 năm = 365 ngày', 'năm nhuận 366 ngày', '1 thế kỉ = 100 năm']])],
    ],
    tv: [
      [3, '✍️ Quy tắc chính tả c/k, g/gh, ng/ngh', T([['k, gh, ngh', 'đứng trước i, e, ê', 'kì, ghế, nghỉ'], ['c, g, ng', 'đứng trước các âm còn lại', 'cá, gà, ngô']])],
      [3, '🏷️ Từ loại (từ chỉ…)', T([['Sự vật', 'người, con vật, đồ vật, cây cối', 'cô giáo, mèo, bàn'], ['Hoạt động', 'việc làm, trạng thái', 'chạy, đọc, ngủ'], ['Đặc điểm', 'màu sắc, hình dáng, tính nết', 'xanh, cao, chăm chỉ']])],
      [3, '❓ Các kiểu câu', T([['Câu kể', 'kể, tả, giới thiệu', 'dấu chấm'], ['Câu hỏi', 'hỏi điều chưa biết', 'dấu chấm hỏi'], ['Câu khiến', 'yêu cầu, đề nghị (hãy, đừng, nhé)', 'dấu chấm than hoặc chấm'], ['Câu cảm', 'bộc lộ cảm xúc (ôi, quá, thật)', 'dấu chấm than']])],
      [3, '⚖️ So sánh', F('Sự vật A + (đặc điểm) + từ so sánh + sự vật B') + T([['Ngang bằng', 'như, giống, tựa, bằng, là'], ['Hơn kém', 'hơn, kém, chẳng bằng, không bằng']]) + EX('Mặt trăng tròn <b>như</b> cái đĩa.')],
      [4, '📚 Danh từ, động từ, tính từ', T([['Danh từ', 'chỉ người, vật, hiện tượng, khái niệm', 'học sinh, mưa, tình bạn'], ['Động từ', 'chỉ hoạt động, trạng thái', 'chạy, vui, yêu'], ['Tính từ', 'chỉ đặc điểm, tính chất', 'đỏ, to, hiền']]) + 'Danh từ riêng phải viết hoa.'],
      [4, '🧱 Chủ ngữ, vị ngữ, trạng ngữ', T([['Chủ ngữ', 'Ai? Cái gì? Con gì?'], ['Vị ngữ', 'Làm gì? Thế nào? Là gì?'], ['Trạng ngữ', 'Khi nào? Ở đâu? Vì sao? Để làm gì? Bằng gì?']]) + EX('<u>Sáng nay</u> (TN), <u>bạn Lan</u> (CN) <u>đi học sớm</u> (VN).')],
      [4, '🌞 Nhân hóa', 'Ba cách nhân hóa: gọi vật bằng từ gọi người (chị gió); tả vật bằng từ tả người (cây mỉm cười); trò chuyện với vật như với người (Trăng ơi…).'],
      [5, '🪞 Từ đồng nghĩa, trái nghĩa, đa nghĩa, đồng âm', T([['Đồng nghĩa', 'nghĩa giống hoặc gần giống', 'to – lớn'], ['Trái nghĩa', 'nghĩa trái ngược', 'cao – thấp'], ['Đa nghĩa', 'một từ nhiều nghĩa có liên quan', 'chân người, chân bàn'], ['Đồng âm', 'âm giống, nghĩa khác hẳn', 'hòn đá – đá bóng']])],
      [5, '🙋 Đại từ, kết từ', 'Đại từ xưng hô: tôi, tớ, chúng ta (ngôi 1); bạn, cậu (ngôi 2); nó, họ (ngôi 3). Kết từ nối từ, câu: và, với, nhưng, của, vì, nên, nếu, thì…'],
      [5, '🔗 Câu ghép, liên kết câu', T([['Câu ghép', 'có từ hai cụm chủ ngữ – vị ngữ trở lên'], ['Vì … nên …', 'nguyên nhân – kết quả'], ['Tuy … nhưng …', 'tương phản'], ['Nếu … thì …', 'điều kiện – kết quả'], ['Không những … mà còn …', 'tăng tiến']]) + 'Liên kết câu: lặp từ ngữ, thay thế từ ngữ, dùng từ ngữ nối (vì vậy, tuy nhiên, sau đó…).'],
      [5, '➖ Dấu gạch ngang, ngoặc kép, hai chấm', T([['Gạch ngang', 'đầu lời thoại; đánh dấu phần chú thích; nối các từ trong liên danh (Hà Nội – Huế)'], ['Ngoặc kép', 'lời nói trực tiếp; tên tác phẩm; từ dùng với nghĩa đặc biệt'], ['Hai chấm', 'báo hiệu lời nói, phần liệt kê hoặc giải thích']])],
    ],
    en: [
      [3, '👋 Động từ to be (am / is / are)', T([['I', 'am', 'I am Nam.'], ['He / She / It', 'is', 'She is my friend.'], ['We / You / They', 'are', 'They are pupils.']]) + 'Phủ định: thêm <b>not</b> (isn’t, aren’t). Câu hỏi: đưa am/is/are lên đầu: <i>Is he your brother? – Yes, he is.</i>'],
      [3, '👉 This / That / These / Those', T([['This is…', 'một vật ở gần'], ['That is…', 'một vật ở xa'], ['These are…', 'nhiều vật ở gần'], ['Those are…', 'nhiều vật ở xa']]) + EX('<i>Is this your pen? – Yes, it is.</i>')],
      [3, '❓ Từ để hỏi thường gặp', T([['What', 'cái gì', 'What’s your name?'], ['How old', 'bao nhiêu tuổi', 'How old are you? – I’m eight.'], ['Where', 'ở đâu', 'Where’s the ball? – It’s under the bed.'], ['How many', 'bao nhiêu (đếm được)', 'How many books are there?'], ['Who', 'ai', 'Who’s that? – It’s my mother.']])],
      [3, '🏠 There is / There are', T([['There is + 1 vật', 'There’s a bed in my room.'], ['There are + nhiều vật', 'There are two chairs.']]) + 'Hỏi: <i>Is there a…? / Are there any…?</i>'],
      [3, '📍 Giới từ nơi chốn', T([['in', 'ở trong'], ['on', 'ở trên (chạm mặt)'], ['under', 'ở dưới'], ['next to', 'bên cạnh'], ['behind', 'phía sau'], ['in front of', 'phía trước']])],
      [3, '💪 Can / Can’t; câu mệnh lệnh', 'Can + động từ nguyên mẫu: <i>I can swim. She can’t dance. Can you sing? – Yes, I can.</i><br>Mệnh lệnh: <i>Stand up! Open your book. Don’t talk, please.</i>'],
      [3, '🏃 Thì hiện tại tiếp diễn', F('S + am / is / are + V-ing') + 'Dùng cho việc <b>đang</b> xảy ra. <i>What are you doing? – I’m reading.</i>'],
      [3, '👪 Tính từ sở hữu', T([['I → my', 'you → your', 'he → his'], ['she → her', 'we → our', 'they → their']]) + EX('<i>This is my sister. Her name is Mai.</i>')],

      [4, '☀️ Thì hiện tại đơn', F('I / You / We / They + V<br>He / She / It + V-s / V-es') + 'Dùng cho thói quen, việc thường ngày. Dấu hiệu: <i>every day, always, usually, often, sometimes, never</i>.' + T([['Phủ định', 'don’t / doesn’t + V', 'He doesn’t play chess.'], ['Câu hỏi', 'Do / Does + S + V?', 'Does she get up at six?']]) + 'Thêm -es sau: o, s, x, ch, sh (goes, watches).'],
      [4, '🕐 Hỏi giờ, ngày, tháng', '<i>What time is it? – It’s seven o’clock / half past seven.</i><br><i>What time do you get up? – At 6 a.m.</i><br><i>What day is it today? – It’s Monday.</i><br><i>When’s your birthday? – It’s in May / on 5th May.</i>'],
      [4, '📅 Giới từ chỉ thời gian', T([['at', 'giờ', 'at 7 o’clock'], ['on', 'thứ, ngày', 'on Monday, on 2nd May'], ['in', 'tháng, mùa, năm, buổi', 'in June, in summer, in the morning']])],
      [4, '⏪ Thì quá khứ đơn', F('S + V-ed / V cột 2') + 'Dùng cho việc <b>đã</b> xảy ra. Dấu hiệu: <i>yesterday, last week, ago</i>.' + T([['Phủ định', 'didn’t + V', 'I didn’t go to school.'], ['Câu hỏi', 'Did + S + V?', 'Did you visit Ha Long Bay?'], ['to be', 'was / were', 'Where were you yesterday? – I was at home.']])],
      [4, '🌦️ Hỏi thời tiết, nghề nghiệp, ngoại hình', '<i>What’s the weather like today? – It’s sunny.</i><br><i>What does your father do? – He’s a doctor.</i><br><i>What does she look like? – She’s tall and slim.</i>'],
      [4, '🛍️ Hỏi giá, lời mời', '<i>How much is the T-shirt? – It’s 90,000 dong.</i><br><i>How much are the shoes? – They’re…</i><br><i>Would you like some milk? – Yes, please. / No, thanks.</i>'],

      [5, '🔮 Thì tương lai: will và be going to', T([['will + V', 'dự đoán, quyết định ngay', 'I think it will rain.'], ['be going to + V', 'dự định đã có', 'I’m going to visit my grandparents.']]) + '<i>What would you like to be in the future? – I’d like to be a teacher.</i>'],
      [5, '⏪ Quá khứ đơn: động từ bất quy tắc thường gặp', T([['go – went', 'have – had', 'see – saw', 'eat – ate'], ['do – did', 'get – got', 'take – took', 'buy – bought'], ['come – came', 'make – made', 'swim – swam', 'read – read'], ['write – wrote', 'give – gave', 'fly – flew', 'sing – sang']])],
      [5, '📏 So sánh hơn, so sánh nhất', T([['Tính từ ngắn', 'adj-er + than', 'the + adj-est', 'taller than / the tallest'], ['Tính từ dài', 'more + adj + than', 'the most + adj', 'more beautiful / the most beautiful'], ['Bất quy tắc', 'good → better', 'bad → worse', 'best / worst']], ['Loại', 'So sánh hơn', 'So sánh nhất', 'Ví dụ'])],
      [5, '🩺 Should / shouldn’t; lời khuyên', F('S + should / shouldn’t + V') + '<i>You should brush your teeth twice a day. You shouldn’t eat too many sweets.</i><br><i>What’s the matter? – I have a headache.</i>'],
      [5, '🔁 Hỏi tần suất, phương tiện, địa điểm', '<i>How often do you go swimming? – Twice a week.</i><br><i>How do you get to school? – By bike / On foot.</i><br><i>Where did you go last summer? – I went to Hoi An.</i>'],
      [5, '🧭 Hiện tại đơn hay hiện tại tiếp diễn?', T([['Hiện tại đơn', 'thói quen, sự thật', 'every day, usually', 'She walks to school every day.'], ['Hiện tại tiếp diễn', 'đang xảy ra lúc nói', 'now, at the moment, Look!', 'Look! She is walking to school.']], ['Thì', 'Dùng khi', 'Dấu hiệu', 'Ví dụ'])],
    ],
  };

  SCREENS.handbook = (v, A = {}) => {
    const p = me(), s = HB[A.s] ? A.s : 'toan', g = A.g || Math.min(5, Math.max(3, p.grade)), all = !!A.all;
    const items = HB[s].filter(x => all ? x[0] <= g : x[0] === g);
    v.innerHTML = `<div class="no-print">${topbar('📒 Cẩm nang')}
    <div class="seg">${[['toan', '🔢 Công thức Toán'], ['tv', '📖 Tiếng Việt'], ['en', '🔤 Ngữ pháp Tiếng Anh']].map(([k, n]) => `<button class="${k === s ? 'on' : ''}" data-s="${k}">${n}</button>`).join('')}</div>
    <div class="grade-row">${[3, 4, 5].map(x => `<button class="gchip ${x === g ? 'on' : ''}" data-g="${x}">Lớp ${x}</button>`).join('')}<label class="hb-all"><input type="checkbox" id="hbAll" ${all ? 'checked' : ''}> Xem cả lớp dưới</label></div>
    <p class="muted">Tóm tắt kiến thức trọng tâm theo sách Kết nối tri thức${s === 'en' ? ' (Global Success)' : ''}. Bấm vào từng mục để mở. Có thể in ra dán góc học tập.</p></div>
    <div class="hb-list">${items.map(([gr, t, h], i) => `<details class="hb-item" ${i < 2 ? 'open' : ''}><summary><span class="hb-g">Lớp ${gr}</span>${t}</summary><div class="hb-body">${h}</div></details>`).join('') || '<p>Chưa có mục cho lớp này.</p>'}</div>
    <div class="actions no-print"><button class="btn ghost" id="hbOpen">📂 Mở tất cả</button><button class="btn" id="hbPrint">🖨️ In cẩm nang</button></div>`;
    v.querySelectorAll('.seg button').forEach(b => b.onclick = () => go('handbook', { s: b.dataset.s, g, all }));
    v.querySelectorAll('.gchip').forEach(b => b.onclick = () => go('handbook', { s, g: +b.dataset.g, all }));
    $('#hbAll').onchange = e => go('handbook', { s, g, all: e.target.checked });
    $('#hbOpen').onclick = () => v.querySelectorAll('.hb-item').forEach(d => d.open = true);
    $('#hbPrint').onclick = () => { v.querySelectorAll('.hb-item').forEach(d => d.open = true); setTimeout(() => window.print(), 100); };
  };
  window.HANDBOOK = HB;
})();

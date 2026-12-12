/* PandaSchool – Tiếng Việt / Ngữ văn và Tiếng Anh.
   Câu hỏi do PandaSchool tự soạn, bám theo nội dung chương trình (không chép đề từ nguồn khác). */
'use strict';
const B = (q, c, w, ex = '', pass = '') => ({ q, c, w, ex, pass });
const bankQ = x => Object.assign(Q(x.q, x.c, x.w, x.ex), x.pass ? { pass: x.pass } : {});

/* ================= TIẾNG VIỆT ================= */
const PASS = {
  vuon: 'Sáng chủ nhật, Bin cùng bố ra vườn tưới rau. Những luống cải xanh mướt còn đọng đầy sương sớm. Bin xách bình nước nhỏ, tưới từng gốc thật cẩn thận. Tưới xong, bố xoa đầu Bin: “Con trai bố chăm quá!”. Bin cười tít mắt.',
  meo: 'Nhà em có chú mèo mướp tên là Mun. Bộ lông Mun mềm như nhung, đôi mắt tròn xanh biếc. Ban ngày, Mun thích nằm sưởi nắng bên bậu cửa. Đêm đến, chú rón rén đi tuần quanh bếp, lũ chuột chẳng dám bén mảng.',
  truong: 'Con đường đến trường của Na men theo bờ sông. Hai bên đường, hàng phượng già xòe tán rộng. Mùa hè, hoa phượng đỏ rực như những đốm lửa. Mỗi sáng, Na cùng các bạn vừa đi vừa ríu rít kể chuyện, tiếng cười vang cả một khúc sông.',
  bang: 'Giữa sân trường em có một cây bàng cổ thụ. Mùa xuân, cây bật ra những chồi non xanh mơn mởn. Mùa hè, tán lá xanh um che mát cả góc sân. Sang thu, lá bàng chuyển sang màu đỏ đồng. Đến mùa đông, cây trụi lá, giơ những cành khẳng khiu như đang chờ mùa xuân trở lại.',
  hat: 'Hạt đậu nhỏ nằm im trong lòng đất ấm. Mưa xuân lất phất rơi, hạt đậu cựa mình, nứt vỏ. Một chiếc mầm trắng nhú lên, rồi hai chiếc lá non xanh xòe ra như đôi bàn tay bé xíu vẫy chào ông mặt trời. Hạt đậu thầm nghĩ: “Mình đã lớn rồi!”.',
  bien: 'Biển buổi sáng thật đẹp. Mặt trời đỏ ối từ từ nhô lên khỏi mặt nước. Sóng biển rì rào vỗ nhẹ vào bờ cát. Những con thuyền đánh cá giương buồm trở về, khoang đầy ắp cá tôm. Bãi biển dần đông vui, tiếng gọi nhau í ới khắp nơi.',
};
const TV = {};
TV.doc12 = [
  B('Bin cùng bố ra vườn làm gì?', 'Tưới rau', ['Hái hoa', 'Bắt sâu', 'Đá bóng'], 'Câu đầu: “Bin cùng bố ra vườn tưới rau.”', PASS.vuon),
  B('Những luống cải như thế nào?', 'Xanh mướt, đọng đầy sương sớm', ['Vàng úa, khô héo', 'Đỏ rực như lửa', 'Trắng như bông'], '', PASS.vuon),
  B('Bố khen Bin thế nào?', 'Con trai bố chăm quá!', ['Con giỏi quá!', 'Con ngoan quá!', 'Con khỏe quá!'], '', PASS.vuon),
  B('Chú mèo trong bài tên là gì?', 'Mun', ['Mướp', 'Miu', 'Bông'], '', PASS.meo),
  B('Bộ lông của Mun được so sánh với gì?', 'Nhung', ['Bông', 'Mây', 'Tuyết'], '“Bộ lông Mun mềm như nhung.”', PASS.meo),
  B('Ban đêm Mun làm gì?', 'Đi tuần quanh bếp', ['Ngủ say', 'Sưởi nắng', 'Chơi với bóng'], '', PASS.meo),
];
TV.van12 = [
  B('Chọn chữ đúng: “…on cá”', 'c', ['k', 'q'], 'Viết “k” trước e, ê, i; viết “c” trước các vần còn lại: con cá.'),
  B('Chọn chữ đúng: “…ể chuyện”', 'k', ['c', 'q'], '“k” đứng trước e, ê, i: kể chuyện.'),
  B('Chọn chữ đúng: “…à gô”', 'g', ['gh'], '“gh” chỉ đứng trước e, ê, i: gà gô.'),
  B('Chọn chữ đúng: “…ế gỗ”', 'gh', ['g'], '“gh” đứng trước e, ê, i: ghế gỗ.'),
  B('Chọn chữ đúng: “…ỉ hè”', 'ngh', ['ng'], '“ngh” đứng trước e, ê, i: nghỉ hè.'),
  B('Chọn chữ đúng: “…ôi nhà”', 'ng', ['ngh'], '“ng” đứng trước a, o, ô, ơ, u, ư: ngôi nhà.'),
  B('Từ nào viết đúng?', 'quả cam', ['qủa cam', 'kuả cam'], '“qu” luôn đi cùng nhau.'),
  B('Từ nào viết đúng?', 'cái ghế', ['cái gế', 'cái ghé'], ''),
  B('Tiếng “mèo” có vần gì?', 'eo', ['ao', 'êu', 'iu'], 'm + eo + dấu huyền = mèo'),
  B('Tiếng “hoa” có vần gì?', 'oa', ['oe', 'ao', 'a'], 'h + oa = hoa'),
  B('Tiếng “trăng” có vần gì?', 'ăng', ['ang', 'âng', 'ăn'], 'tr + ăng = trăng'),
  B('Ghép “b” với vần “ông” và dấu sắc được tiếng nào?', 'bống', ['bông', 'bồng', 'bóng'], 'b + ông + dấu sắc = bống'),
];
TV.tu3 = [
  B('Từ trái nghĩa với “chăm chỉ” là?', 'lười biếng', ['siêng năng', 'cần cù', 'chịu khó'], 'Chăm chỉ ↔ lười biếng'),
  B('Từ trái nghĩa với “cao” là?', 'thấp', ['to', 'dài', 'rộng'], ''), B('Từ trái nghĩa với “sáng” là?', 'tối', ['nắng', 'đẹp', 'trắng'], ''),
  B('Từ trái nghĩa với “vui” là?', 'buồn', ['cười', 'mừng', 'thích'], ''), B('Từ trái nghĩa với “nóng” là?', 'lạnh', ['ấm', 'bỏng', 'ngọt'], ''),
  B('Từ trái nghĩa với “nhanh” là?', 'chậm', ['mau', 'vội', 'lẹ'], ''), B('Từ trái nghĩa với “mới” là?', 'cũ', ['tươi', 'đẹp', 'sạch'], ''),
  B('Từ có nghĩa giống “xinh” là?', 'đẹp', ['xấu', 'to', 'thấp'], ''), B('Từ có nghĩa giống “to” là?', 'lớn', ['nhỏ', 'bé', 'thấp'], ''),
  B('Từ có nghĩa giống “chăm chỉ” là?', 'siêng năng', ['lười biếng', 'nhanh nhẹn', 'vui vẻ'], ''),
  B('Từ có nghĩa giống “bố” là?', 'ba', ['mẹ', 'ông', 'anh'], 'Bố = ba = cha'),
  B('Cặp từ nào trái nghĩa?', 'dài – ngắn', ['xinh – đẹp', 'to – lớn', 'bố – ba'], ''),
  B('Cặp từ nào có nghĩa giống nhau?', 'bé – nhỏ', ['lên – xuống', 'đi – đứng', 'trắng – đen'], ''),
  B('Từ nào chỉ sự vật?', 'cái bàn', ['chạy', 'đỏ', 'nhảy'], '“Cái bàn” là đồ vật.'),
  B('Từ nào chỉ hoạt động?', 'chạy', ['bàn', 'xanh', 'đẹp'], ''), B('Từ nào chỉ đặc điểm?', 'tròn', ['ăn', 'bút', 'ngủ'], 'Tròn nói về hình dáng.'),
  B('Trong câu “Bé hát rất hay”, từ chỉ hoạt động là?', 'hát', ['bé', 'rất', 'hay'], ''),
  B('Trong câu “Bông hoa này rất đẹp”, từ chỉ đặc điểm là?', 'đẹp', ['hoa', 'này', 'bông'], ''),
  B('Nhóm từ nào đều chỉ hoạt động?', 'đọc, viết, chạy', ['bàn, ghế, tủ', 'đỏ, vàng, xanh', 'mẹ, bố, ông'], ''),
  B('Nhóm từ nào đều chỉ đặc điểm?', 'đỏ, vàng, xanh', ['ăn, uống, ngủ', 'sách, vở, bút', 'bà, mẹ, chị'], ''),
  B('Từ nào chỉ tình cảm gia đình?', 'yêu thương', ['chạy nhảy', 'xanh tươi', 'cao lớn'], ''),
  B('Từ nào chỉ nghề nghiệp?', 'bác sĩ', ['bệnh viện', 'chăm sóc', 'khỏe mạnh'], ''),
];
TV.chinhta3 = [
  B('Từ nào viết đúng chính tả?', 'chăm chỉ', ['trăm chỉ', 'chăm trỉ'], 'Chăm chỉ viết với “ch”.'),
  B('Từ nào viết đúng chính tả?', 'con trâu', ['con châu', 'con trấu'], ''), B('Từ nào viết đúng chính tả?', 'xinh xắn', ['sinh sắn', 'xinh sắn'], ''),
  B('Từ nào viết đúng chính tả?', 'sáng sủa', ['xáng xủa', 'sáng xủa'], ''), B('Từ nào viết đúng chính tả?', 'giọt sương', ['giọt xương', 'dọt sương'], ''),
  B('Từ nào viết đúng chính tả?', 'rực rỡ', ['dực dỡ', 'rực giỡ'], ''), B('Từ nào viết đúng chính tả?', 'dịu dàng', ['rịu ràng', 'dịu ràng'], ''),
  B('Từ nào viết đúng chính tả?', 'nghỉ ngơi', ['nghĩ ngơi', 'ngỉ ngơi'], '“Nghỉ ngơi” viết dấu hỏi.'),
  B('Từ nào viết đúng chính tả?', 'cuộc sống', ['cuộc xống', 'cuộc sổng'], ''), B('Từ nào viết đúng chính tả?', 'kể chuyện', ['cể chuyện', 'kể chuện'], ''),
  B('Điền l hay n: “…o lắng”', 'l', ['n'], 'lo lắng'), B('Điền l hay n: “…ắng nghe”', 'l', ['n'], 'lắng nghe'),
  B('Điền l hay n: “…ước non”', 'n', ['l'], 'nước non'), B('Điền ch hay tr: “…ăm sóc”', 'ch', ['tr'], 'chăm sóc'),
  B('Điền ch hay tr: “…ường học”', 'tr', ['ch'], 'trường học'), B('Điền s hay x: “…ây dựng”', 'x', ['s'], 'xây dựng'),
  B('Điền s hay x: “…ân trường”', 's', ['x'], 'sân trường'), B('Điền r, d hay gi: “…ản dị”', 'gi', ['r', 'd'], 'giản dị'),
  B('Điền r, d hay gi: “…ừng cây”', 'r', ['d', 'gi'], 'rừng cây'), B('Điền dấu hỏi hay ngã: “nghi… ngợi”', 'ngã (nghĩ ngợi)', ['hỏi (nghỉ ngợi)'], '“nghĩ ngợi” là suy nghĩ.'),
];
TV.cau3 = [
  B('Câu nào là câu hỏi?', 'Bạn tên là gì?', ['Mình tên là Nam.', 'Hôm nay trời đẹp quá!', 'Hãy giữ gìn sách vở.'], 'Câu hỏi dùng để hỏi, cuối câu có dấu chấm hỏi.'),
  B('Câu nào là câu cảm?', 'Ôi, bông hoa đẹp quá!', ['Bông hoa màu đỏ.', 'Bông hoa này tên là gì?', 'Hãy tưới hoa đi.'], 'Câu cảm bộc lộ cảm xúc, thường có dấu chấm than.'),
  B('Câu nào là câu khiến?', 'Em hãy mở sách ra.', ['Em mở sách ra rồi.', 'Em đã mở sách chưa?', 'Sách của em đẹp quá!'], 'Câu khiến dùng để yêu cầu, đề nghị (hãy, đừng, chớ, đi, nào…).'),
  B('Cuối câu hỏi ta dùng dấu gì?', 'dấu chấm hỏi (?)', ['dấu chấm (.)', 'dấu phẩy (,)', 'dấu hai chấm (:)'], ''),
  B('Cuối câu kể ta thường dùng dấu gì?', 'dấu chấm (.)', ['dấu chấm hỏi (?)', 'dấu chấm than (!)', 'dấu phẩy (,)'], ''),
  B('Trong câu “Mẹ em là cô giáo.”, bộ phận trả lời câu hỏi “Ai?” là?', 'Mẹ em', ['là cô giáo', 'cô giáo', 'em'], ''),
  B('Từ so sánh trong câu “Trăng tròn như cái đĩa.” là?', 'như', ['trăng', 'tròn', 'đĩa'], ''),
  B('Điền từ so sánh: “Đôi mắt bé tròn … hạt nhãn.”', 'như', ['và', 'của', 'với'], ''),
  B('Câu nào có hình ảnh so sánh?', 'Tóc bà trắng như mây.', ['Bà em đang nấu cơm.', 'Trời hôm nay nắng.', 'Em đi học về.'], ''),
  B('Trong câu “Chị gió đang đưa võng cho các em cây.”, gió được gọi bằng từ chỉ người nào?', 'chị', ['đưa', 'võng', 'cây'], 'Gọi sự vật bằng từ ngữ chỉ người là nhân hóa.'),
  B('Dấu phẩy trong câu “Em thích táo, cam, xoài.” dùng để?', 'ngăn cách các từ cùng loại', ['kết thúc câu', 'đánh dấu câu hỏi', 'báo hiệu lời nói'], ''),
  B('Dấu hai chấm trong câu “Mẹ dặn: “Con nhớ học bài nhé!”” dùng để?', 'báo hiệu lời nói của nhân vật', ['kết thúc câu', 'ngăn cách từ', 'đặt câu hỏi'], ''),
  B('Câu “Bố em là bác sĩ.” thuộc kiểu câu nào?', 'Ai là gì?', ['Ai làm gì?', 'Ai thế nào?', 'Câu hỏi'], ''),
  B('Câu “Đàn chim bay lượn trên bầu trời.” thuộc kiểu câu nào?', 'Ai làm gì?', ['Ai là gì?', 'Ai thế nào?', 'Câu cảm'], ''),
  B('Câu “Bông hồng rất thơm.” thuộc kiểu câu nào?', 'Ai thế nào?', ['Ai là gì?', 'Ai làm gì?', 'Câu khiến'], ''),
];
TV.doc3 = [
  B('Hàng cây hai bên đường đến trường của Na là cây gì?', 'Cây phượng', ['Cây bàng', 'Cây tre', 'Cây xà cừ'], '', PASS.truong),
  B('Hoa phượng được so sánh với hình ảnh nào?', 'Những đốm lửa', ['Những ngôi sao', 'Những chiếc ô', 'Những con bướm'], '', PASS.truong),
  B('Từ “ríu rít” gợi tả điều gì?', 'Tiếng nói cười vui vẻ, liên tục', ['Tiếng mưa rơi', 'Tiếng xe cộ', 'Sự im lặng'], '', PASS.truong),
  B('Hạt đậu nảy mầm khi nào?', 'Khi mưa xuân lất phất rơi', ['Khi trời nắng gắt', 'Khi mùa đông giá rét', 'Khi có gió bão'], '', PASS.hat),
  B('Hai chiếc lá non được so sánh với gì?', 'Đôi bàn tay bé xíu', ['Đôi cánh bướm', 'Hai chiếc thuyền', 'Đôi mắt'], '', PASS.hat),
  B('Câu “Hạt đậu thầm nghĩ” cho thấy hạt đậu được tả như thế nào?', 'Như một con người (nhân hóa)', ['Như một con vật', 'Rất to lớn', 'Rất buồn'], '', PASS.hat),
];
TV.tv4 = [
  B('Từ nào là danh từ?', 'dòng sông', ['chảy', 'trong xanh', 'rất'], 'Danh từ chỉ người, vật, hiện tượng, khái niệm.'),
  B('Từ nào là động từ?', 'học tập', ['quyển sách', 'chăm chỉ', 'xinh đẹp'], 'Động từ chỉ hoạt động, trạng thái.'),
  B('Từ nào là tính từ?', 'thông minh', ['học sinh', 'suy nghĩ', 'trường học'], 'Tính từ chỉ đặc điểm, tính chất.'),
  B('Danh từ riêng nào viết đúng?', 'Hà Nội', ['hà Nội', 'Hà nội', 'hà nội'], 'Tên riêng địa lí Việt Nam: viết hoa chữ cái đầu mỗi tiếng.'),
  B('Từ nào là danh từ riêng?', 'Võ Thị Sáu', ['cô giáo', 'học sinh', 'thành phố'], ''),
  B('Chủ ngữ của câu “Những chú chim sẻ ríu rít trên cành.” là?', 'Những chú chim sẻ', ['ríu rít', 'trên cành', 'chim sẻ ríu rít'], 'Chủ ngữ trả lời câu hỏi Ai? Cái gì? Con gì?'),
  B('Vị ngữ của câu “Mẹ em đang nấu cơm.” là?', 'đang nấu cơm', ['Mẹ em', 'Mẹ', 'nấu'], 'Vị ngữ trả lời câu hỏi Làm gì? Thế nào? Là gì?'),
  B('Trạng ngữ trong câu “Sáng nay, lớp em đi tham quan.” là?', 'Sáng nay', ['lớp em', 'đi tham quan', 'tham quan'], 'Trạng ngữ chỉ thời gian, nơi chốn, nguyên nhân, mục đích…'),
  B('Trạng ngữ “Nhờ chăm chỉ” bổ sung ý nghĩa gì?', 'Nguyên nhân', ['Thời gian', 'Nơi chốn', 'Mục đích'], ''),
  B('Dấu gạch ngang trong câu “Nam – lớp trưởng lớp em – rất vui tính.” dùng để?', 'Đánh dấu phần chú thích', ['Nối các từ trong liên danh', 'Bắt đầu lời nói', 'Kết thúc câu'], ''),
  B('Câu nào dùng biện pháp nhân hóa?', 'Ông mặt trời thức dậy, vươn vai.', ['Mặt trời mọc ở đằng đông.', 'Mặt trời đỏ như quả cầu lửa.', 'Trời hôm nay nắng to.'], 'Gán hoạt động của người (thức dậy, vươn vai) cho mặt trời.'),
  B('Từ nào viết đúng chính tả?', 'giải thưởng', ['dải thưởng', 'giãi thưởng'], ''),
  B('“Thành ngữ “Uống nước nhớ nguồn” khuyên chúng ta điều gì?', 'Biết ơn người đã giúp mình, nhớ về cội nguồn', ['Phải uống nhiều nước', 'Đi xa phải nhớ nhà', 'Tiết kiệm nước'], ''),
  B('Tục ngữ “Có công mài sắt, có ngày nên kim” khuyên điều gì?', 'Kiên trì thì sẽ thành công', ['Phải làm nghề rèn', 'Làm việc nhanh', 'Tiết kiệm'], ''),
];
TV.tv5 = [
  B('Từ đồng nghĩa với “Tổ quốc” là?', 'đất nước', ['quê nhà', 'làng xóm', 'thành phố'], ''),
  B('Từ đồng nghĩa với “siêng năng” là?', 'chuyên cần', ['lười nhác', 'thông minh', 'nhanh nhẹn'], ''),
  B('Trong câu “Em bé có đôi mắt sáng.”, từ “sáng” mang nghĩa nào?', 'Tinh, nhìn rõ (nghĩa chuyển)', ['Có ánh sáng mặt trời', 'Buổi sáng', 'Màu trắng'], 'Từ đa nghĩa: “sáng” có nghĩa gốc và nghĩa chuyển.'),
  B('Từ “chân” trong “chân bàn” được dùng theo nghĩa nào?', 'Nghĩa chuyển', ['Nghĩa gốc', 'Từ đồng âm', 'Từ trái nghĩa'], 'Nghĩa gốc của “chân” là bộ phận cơ thể người, động vật.'),
  B('Đại từ trong câu “Nam rất giỏi, ai cũng quý cậu ấy.” là?', 'cậu ấy', ['Nam', 'giỏi', 'quý'], 'Đại từ dùng để xưng hô hoặc thay thế cho danh từ, động từ, tính từ.'),
  B('Kết từ trong câu “Trời mưa nên đường trơn.” là?', 'nên', ['Trời', 'mưa', 'đường'], 'Kết từ nối các từ ngữ hoặc các câu: và, với, nhưng, nên, vì…'),
  B('Câu nào là câu ghép?', 'Trời nắng, chim hót líu lo.', ['Trời hôm nay rất nắng.', 'Những chú chim hót líu lo.', 'Sáng nay em đi học.'], 'Câu ghép có từ hai vế câu trở lên, mỗi vế có chủ ngữ – vị ngữ.'),
  B('Cặp kết từ nào biểu thị quan hệ nguyên nhân – kết quả?', 'Vì … nên …', ['Tuy … nhưng …', 'Nếu … thì …', 'Không những … mà còn …'], ''),
  B('Cặp kết từ nào biểu thị quan hệ tương phản?', 'Tuy … nhưng …', ['Vì … nên …', 'Nếu … thì …', 'Hễ … thì …'], ''),
  B('Hai câu “Mai rất chăm học. Bạn ấy luôn đạt điểm cao.” liên kết bằng cách nào?', 'Thay thế từ ngữ (Mai → Bạn ấy)', ['Lặp từ ngữ', 'Dùng từ nối', 'Không liên kết'], ''),
  B('Biện pháp điệp từ là gì?', 'Lặp lại một từ ngữ để nhấn mạnh', ['So sánh hai sự vật', 'Gọi vật như người', 'Nói giảm nói tránh'], ''),
  B('Từ nào viết đúng chính tả?', 'nghiêng ngả', ['ngiêng ngả', 'nghiên ngả'], ''),
  B('Thành ngữ nào nói về tinh thần đoàn kết?', 'Lá lành đùm lá rách', ['Ăn cháo đá bát', 'Đứng núi này trông núi nọ', 'Nước đổ đầu vịt'], ''),
];
TV.doc45 = [
  B('Cây bàng trong bài có màu lá đỏ đồng vào mùa nào?', 'Mùa thu', ['Mùa xuân', 'Mùa hè', 'Mùa đông'], '', PASS.bang),
  B('Bài văn tả cây bàng theo trình tự nào?', 'Theo thời gian (các mùa trong năm)', ['Từ gốc đến ngọn', 'Từ xa đến gần', 'Từ trong ra ngoài'], '', PASS.bang),
  B('Hình ảnh “cành khẳng khiu như đang chờ mùa xuân” dùng biện pháp gì?', 'Nhân hóa', ['Điệp từ', 'Liệt kê', 'Nói quá'], '', PASS.bang),
  B('Mặt trời buổi sáng trên biển được tả bằng từ nào?', 'đỏ ối', ['vàng nhạt', 'trắng xóa', 'xanh biếc'], '', PASS.bien),
  B('Từ “rì rào” là loại từ gì?', 'Từ tượng thanh (gợi âm thanh)', ['Từ chỉ màu sắc', 'Danh từ riêng', 'Đại từ'], '', PASS.bien),
  B('Chi tiết nào cho thấy chuyến đánh cá bội thu?', 'Khoang thuyền đầy ắp cá tôm', ['Mặt trời nhô lên', 'Sóng vỗ vào bờ', 'Bãi biển đông vui'], '', PASS.bien),
];
TV.van6 = [
  B('Từ “học sinh” là từ đơn hay từ phức?', 'Từ phức (từ ghép)', ['Từ đơn', 'Từ láy', 'Thành ngữ'], 'Từ có hai tiếng trở lên là từ phức.'),
  B('Từ nào là từ láy?', 'lấp lánh', ['bàn ghế', 'quần áo', 'sách vở'], 'Từ láy có sự hòa phối âm thanh giữa các tiếng.'),
  B('Câu “Thân em như trái bần trôi” sử dụng biện pháp tu từ nào?', 'So sánh', ['Nhân hóa', 'Ẩn dụ', 'Hoán dụ'], 'Có từ so sánh “như”.'),
  B('“Áo chàm đưa buổi phân li” – “áo chàm” chỉ người Việt Bắc. Đây là biện pháp?', 'Hoán dụ', ['Ẩn dụ', 'So sánh', 'Nhân hóa'], 'Lấy dấu hiệu (trang phục) để chỉ người.'),
  B('Truyện “Thánh Gióng” thuộc thể loại nào?', 'Truyền thuyết', ['Cổ tích', 'Ngụ ngôn', 'Truyện cười'], ''),
  B('Thể thơ có câu sáu chữ và câu tám chữ xen kẽ là?', 'Lục bát', ['Thất ngôn', 'Tự do', 'Năm chữ'], ''),
  B('Người kể chuyện xưng “tôi” là ngôi kể thứ mấy?', 'Ngôi thứ nhất', ['Ngôi thứ hai', 'Ngôi thứ ba', 'Không có ngôi'], ''),
  B('Từ Hán Việt “thiên” trong “thiên nhiên” có nghĩa là?', 'trời', ['nghìn', 'dời đi', 'lệch'], ''),
  B('Dấu chấm phẩy dùng để?', 'Ngăn cách các vế của câu ghép phức tạp hoặc các bộ phận liệt kê phức tạp', ['Kết thúc câu hỏi', 'Bắt đầu lời dẫn trực tiếp', 'Biểu thị cảm xúc'], ''),
  B('Văn bản kể lại một sự việc có thật liên quan đến nhân vật lịch sử thuộc kiểu văn bản?', 'Tự sự (kể chuyện)', ['Biểu cảm', 'Nghị luận', 'Thuyết minh'], ''),
];
TV.van7 = [
  B('Câu “Học ăn, học nói, học gói, học mở” là?', 'Tục ngữ', ['Ca dao', 'Thành ngữ', 'Câu đố'], ''),
  B('Trạng ngữ trong câu “Trên cành cây, chim hót líu lo.” là?', 'Trên cành cây', ['chim', 'hót líu lo', 'líu lo'], ''),
  B('Số từ trong cụm “ba quyển sách” là?', 'ba', ['quyển', 'sách', 'quyển sách'], ''),
  B('Phó từ trong câu “Em đang học bài.” là?', 'đang', ['Em', 'học', 'bài'], 'Phó từ đi kèm động từ, tính từ để bổ sung ý nghĩa.'),
  B('Biện pháp nói quá trong câu nào?', 'Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm', ['Mặt trời mọc ở đằng đông', 'Trăng tròn như cái đĩa', 'Ông trăng soi sáng'], 'Nói quá phóng đại mức độ để nhấn mạnh.'),
  B('Văn bản nghị luận chủ yếu dùng để?', 'Trình bày ý kiến, thuyết phục người đọc bằng lí lẽ và dẫn chứng', ['Kể lại câu chuyện', 'Miêu tả cảnh vật', 'Bộc lộ cảm xúc'], ''),
  B('Thể thơ bốn chữ có mỗi dòng mấy chữ?', '4 chữ', ['5 chữ', '6 chữ', '7 chữ'], ''),
  B('Ngụ ngôn thường mượn chuyện loài vật để?', 'Rút ra bài học về cách sống', ['Giải thích nguồn gốc sự vật', 'Ca ngợi anh hùng', 'Gây cười'], ''),
];
TV.van8 = [
  B('Từ tượng hình là từ?', 'Gợi tả hình ảnh, dáng vẻ, trạng thái', ['Mô phỏng âm thanh', 'Chỉ số lượng', 'Nối các câu'], ''),
  B('Từ nào là từ tượng thanh?', 'róc rách', ['lom khom', 'lênh khênh', 'mấp mô'], ''),
  B('Câu “Bạn có thể giúp mình không?” thuộc kiểu câu nào?', 'Câu nghi vấn', ['Câu cầu khiến', 'Câu cảm thán', 'Câu trần thuật'], ''),
  B('Trợ từ trong câu “Chính bạn ấy đã giúp tôi.” là?', 'Chính', ['bạn', 'đã', 'giúp'], 'Trợ từ nhấn mạnh hoặc biểu thị thái độ.'),
  B('Thơ Đường luật thất ngôn bát cú có bao nhiêu câu?', '8 câu', ['4 câu', '6 câu', '7 câu'], ''),
  B('Biện pháp đảo ngữ là?', 'Thay đổi trật tự cú pháp thông thường để nhấn mạnh', ['Lặp lại từ ngữ', 'So sánh ngầm', 'Nói giảm'], ''),
  B('Nghĩa của từ “nhân ái” là?', 'Yêu thương con người', ['Người tài giỏi', 'Sự ích kỉ', 'Người lớn tuổi'], ''),
];
TV.van9 = [
  B('Thành phần biệt lập trong câu “Có lẽ, trời sắp mưa.” là?', 'Có lẽ (thành phần tình thái)', ['trời', 'sắp mưa', 'mưa'], ''),
  B('Lời dẫn trực tiếp được đặt trong dấu gì?', 'Dấu ngoặc kép, sau dấu hai chấm', ['Dấu ngoặc đơn', 'Dấu gạch ngang', 'Không cần dấu'], ''),
  B('Phép liên kết câu bằng từ “nhưng” ở đầu câu là phép?', 'Phép nối', ['Phép lặp', 'Phép thế', 'Phép liên tưởng'], ''),
  B('Truyện thơ “Truyện Kiều” là tác phẩm của?', 'Nguyễn Du', ['Nguyễn Trãi', 'Hồ Xuân Hương', 'Nguyễn Đình Chiểu'], ''),
  B('Biện pháp chơi chữ thường dựa vào?', 'Đặc sắc về âm, về nghĩa của từ', ['Phóng đại sự việc', 'Nhân hóa đồ vật', 'Liệt kê'], ''),
  B('Văn bản nghị luận xã hội bàn về?', 'Một hiện tượng đời sống hoặc vấn đề tư tưởng, đạo lí', ['Một bài thơ', 'Một câu chuyện cổ tích', 'Thời tiết'], ''),
];
/** bộ câu hỏi Tiếng Việt / Ngữ văn theo lớp */
function tvBankFor(grade, title) {
  if (grade <= 2) return [...TV.van12, ...TV.doc12, ...(grade === 2 ? TV.tu3.slice(13) : [])];
  if (grade === 3) return [...TV.tu3, ...TV.chinhta3, ...TV.cau3, ...TV.doc3];
  if (grade === 4) return [...TV.tv4, ...TV.doc45, ...TV.cau3.slice(0, 5)];
  if (grade === 5) return [...TV.tv5, ...TV.doc45, ...TV.tv4.slice(0, 6)];
  return [...(TV['van' + grade] || []), ...TV.van6.slice(0, 4)];
}

/* ================= TIẾNG ANH ================= */
// [tiếng Anh, nghĩa, emoji]
const W = s => s.split('|').map(x => x.split('=').map(t => t.trim()));
const THEMES = {
  greet: W('hello=xin chào=👋|goodbye=tạm biệt=🙋|thank you=cảm ơn=🙏|sorry=xin lỗi=🙇|good morning=chào buổi sáng=🌅|good night=chúc ngủ ngon=🌙|friend=bạn bè=🧑‍🤝‍🧑|name=tên=🏷️'),
  numbers: W('one=một=1️⃣|two=hai=2️⃣|three=ba=3️⃣|four=bốn=4️⃣|five=năm=5️⃣|six=sáu=6️⃣|seven=bảy=7️⃣|eight=tám=8️⃣|nine=chín=9️⃣|ten=mười=🔟'),
  body: W('eye=mắt=👁️|ear=tai=👂|nose=mũi=👃|mouth=miệng=👄|hand=bàn tay=✋|foot=bàn chân=🦶|hair=tóc=💇|face=khuôn mặt=🙂|head=đầu=🧠'),
  hobby: W('dancing=nhảy múa=💃|singing=ca hát=🎤|drawing=vẽ=✏️|painting=tô màu, vẽ tranh=🎨|swimming=bơi lội=🏊|running=chạy=🏃|cooking=nấu ăn=🍳|reading=đọc sách=📖'),
  school: W('school=trường học=🏫|classroom=lớp học=🧑‍🏫|library=thư viện=📚|computer room=phòng máy tính=💻|gym=phòng thể dục=🤸|playground=sân chơi=🛝|art room=phòng mĩ thuật=🎨|music room=phòng âm nhạc=🎵'),
  instr: W('stand up=đứng lên=🧍|sit down=ngồi xuống=🪑|open your book=mở sách ra=📖|close your book=gấp sách lại=📕|come here=lại đây=👉|raise your hand=giơ tay lên=✋|be quiet=giữ trật tự=🤫|go out=đi ra ngoài=🚪'),
  things: W('book=quyển sách=📘|pen=bút mực=🖊️|pencil=bút chì=✏️|ruler=thước kẻ=📏|eraser=cục tẩy=🧽|school bag=cặp sách=🎒|pencil case=hộp bút=👝|notebook=quyển vở=📓'),
  colour: W('red=màu đỏ=🔴|blue=màu xanh dương=🔵|green=màu xanh lá=🟢|yellow=màu vàng=🟡|black=màu đen=⚫|white=màu trắng=⚪|orange=màu cam=🟠|pink=màu hồng=🩷|brown=màu nâu=🟤|purple=màu tím=🟣'),
  break: W('play football=chơi bóng đá=⚽|play basketball=chơi bóng rổ=🏀|play chess=chơi cờ=♟️|play volleyball=chơi bóng chuyền=🏐|play badminton=chơi cầu lông=🏸|skipping=nhảy dây=🪢|chat=trò chuyện=💬|play hide-and-seek=chơi trốn tìm=🙈'),
  family: W('father=bố=👨|mother=mẹ=👩|brother=anh/em trai=👦|sister=chị/em gái=👧|grandfather=ông=👴|grandmother=bà=👵|baby=em bé=👶|family=gia đình=👪'),
  jobs: W('teacher=giáo viên=🧑‍🏫|doctor=bác sĩ=🧑‍⚕️|nurse=y tá=👩‍⚕️|farmer=nông dân=🧑‍🌾|driver=tài xế=🚕|worker=công nhân=👷|singer=ca sĩ=🎤|cook=đầu bếp=🧑‍🍳|pilot=phi công=🧑‍✈️|firefighter=lính cứu hỏa=🧑‍🚒|police officer=cảnh sát=👮|engineer=kĩ sư=🧑‍🔧'),
  house: W('house=ngôi nhà=🏠|living room=phòng khách=🛋️|kitchen=nhà bếp=🍳|bedroom=phòng ngủ=🛏️|bathroom=phòng tắm=🛁|garden=khu vườn=🌷|gate=cổng=🚪|yard=sân=🏡'),
  room: W('bed=cái giường=🛏️|chair=cái ghế=🪑|desk=bàn học=🗄️|lamp=đèn bàn=💡|window=cửa sổ=🪟|door=cửa ra vào=🚪|picture=bức tranh=🖼️|clock=đồng hồ=🕰️'),
  food: W('rice=cơm=🍚|bread=bánh mì=🍞|egg=quả trứng=🥚|fish=cá=🐟|meat=thịt=🥩|milk=sữa=🥛|water=nước=💧|juice=nước ép=🧃|noodles=mì, phở=🍜|chicken=thịt gà=🍗'),
  fruit: W('apple=quả táo=🍎|banana=quả chuối=🍌|orange=quả cam=🍊|grapes=quả nho=🍇|mango=quả xoài=🥭|watermelon=dưa hấu=🍉|lemon=quả chanh=🍋|pear=quả lê=🍐'),
  pets: W('cat=con mèo=🐱|dog=con chó=🐶|rabbit=con thỏ=🐰|parrot=con vẹt=🦜|goldfish=cá vàng=🐠|mouse=con chuột=🐭|hamster=chuột hamster=🐹|turtle=con rùa=🐢'),
  toys: W('doll=búp bê=🪆|car=ô tô=🚗|ball=quả bóng=⚽|kite=con diều=🪁|robot=rô-bốt=🤖|teddy bear=gấu bông=🧸|ship=con tàu=🚢|plane=máy bay=✈️'),
  actions: W('reading=đang đọc=📖|writing=đang viết=✍️|drawing=đang vẽ=🖍️|singing=đang hát=🎤|dancing=đang nhảy=💃|cooking=đang nấu ăn=🍳|listening to music=đang nghe nhạc=🎧|watching TV=đang xem TV=📺'),
  outdoor: W('cycling=đạp xe=🚴|flying a kite=thả diều=🪁|skating=trượt pa-tanh=⛸️|skipping=nhảy dây=🪢|walking=đi dạo=🚶|camping=cắm trại=🏕️|fishing=câu cá=🎣|climbing=leo trèo=🧗'),
  zoo: W('monkey=con khỉ=🐒|elephant=con voi=🐘|tiger=con hổ=🐯|lion=sư tử=🦁|giraffe=hươu cao cổ=🦒|peacock=con công=🦚|bear=con gấu=🐻|zebra=ngựa vằn=🦓|crocodile=cá sấu=🐊|hippo=hà mã=🦛'),
  farm: W('cow=con bò=🐄|pig=con lợn=🐖|duck=con vịt=🦆|chicken=con gà=🐔|horse=con ngựa=🐴|goat=con dê=🐐|sheep=con cừu=🐑|buffalo=con trâu=🐃'),
  days: W('Monday=thứ Hai=1️⃣|Tuesday=thứ Ba=2️⃣|Wednesday=thứ Tư=3️⃣|Thursday=thứ Năm=4️⃣|Friday=thứ Sáu=5️⃣|Saturday=thứ Bảy=6️⃣|Sunday=Chủ nhật=☀️|weekend=cuối tuần=🎉'),
  months: W('January=tháng Một=❄️|February=tháng Hai=🧧|March=tháng Ba=🌸|April=tháng Tư=🌦️|May=tháng Năm=🌼|June=tháng Sáu=☀️|July=tháng Bảy=🏖️|August=tháng Tám=🌻|September=tháng Chín=🏫|October=tháng Mười=🎃|November=tháng Mười Một=🍂|December=tháng Mười Hai=🎄'),
  routine: W('get up=thức dậy=⏰|have breakfast=ăn sáng=🍳|go to school=đi học=🏫|have lunch=ăn trưa=🍱|go home=về nhà=🏠|do homework=làm bài tập=📝|have dinner=ăn tối=🍲|go to bed=đi ngủ=🛌'),
  subjects: W('Maths=môn Toán=➗|English=môn Tiếng Anh=🔤|Vietnamese=môn Tiếng Việt=📖|Science=môn Khoa học=🔬|Art=môn Mĩ thuật=🎨|Music=môn Âm nhạc=🎵|PE=môn Thể dục=🤸|IT=môn Tin học=💻'),
  can: W('ride a bike=đi xe đạp=🚲|swim=bơi=🏊|cook=nấu ăn=🍳|play the piano=chơi đàn piano=🎹|play the guitar=chơi đàn ghi-ta=🎸|skate=trượt pa-tanh=⛸️|draw=vẽ=✏️|sing=hát=🎤'),
  appearance: W('tall=cao=🦒|short=thấp=🐭|big=to=🐘|slim=mảnh khảnh=🧍|young=trẻ=👶|old=già=👴|long hair=tóc dài=👱‍♀️|short hair=tóc ngắn=👦'),
  chores: W('wash the clothes=giặt quần áo=👕|cook dinner=nấu bữa tối=🍲|clean the floor=lau nhà=🧹|water the plants=tưới cây=🪴|wash the dishes=rửa bát=🍽️|make the bed=dọn giường=🛏️|feed the cat=cho mèo ăn=🐱|tidy the room=dọn phòng=🧺'),
  weather: W('sunny=nắng=☀️|rainy=mưa=🌧️|cloudy=nhiều mây=☁️|windy=có gió=🌬️|snowy=có tuyết=❄️|stormy=có bão=⛈️|hot=nóng=🥵|cold=lạnh=🥶|warm=ấm áp=🌤️|cool=mát mẻ=🍃'),
  seasons: W('spring=mùa xuân=🌸|summer=mùa hè=☀️|autumn=mùa thu=🍂|winter=mùa đông=⛄|hot=nóng=🥵|cold=lạnh=🥶|warm=ấm áp=🌤️|cool=mát mẻ=🍃'),
  city: W('post office=bưu điện=🏤|hospital=bệnh viện=🏥|supermarket=siêu thị=🛒|bus stop=trạm xe buýt=🚏|cinema=rạp chiếu phim=🎬|bookshop=hiệu sách=📚|go straight=đi thẳng=⬆️|turn left=rẽ trái=⬅️|turn right=rẽ phải=➡️'),
  clothes: W('T-shirt=áo phông=👕|jeans=quần bò=👖|dress=váy liền=👗|skirt=chân váy=👗|shoes=giày=👟|hat=cái mũ=👒|jacket=áo khoác=🧥|socks=tất=🧦'),
  camp: W('tent=cái lều=⛺|campfire=lửa trại=🔥|put up a tent=dựng lều=⛺|play games=chơi trò chơi=🎲|sing songs=hát=🎶|go hiking=đi bộ đường dài=🥾|torch=đèn pin=🔦|map=bản đồ=🗺️'),
  country: W('Viet Nam=Việt Nam=🇻🇳|Vietnamese=người Việt Nam=🇻🇳|Japan=Nhật Bản=🇯🇵|Japanese=người Nhật=🇯🇵|America=nước Mỹ=🇺🇸|American=người Mỹ=🇺🇸|Australia=nước Úc=🇦🇺|Australian=người Úc=🇦🇺|Britain=nước Anh=🇬🇧|British=người Anh=🇬🇧|Malaysia=Ma-lai-xi-a=🇲🇾|Malaysian=người Ma-lai-xi-a=🇲🇾'),
  places: W('city=thành phố=🏙️|village=ngôi làng=🏘️|town=thị trấn=🏘️|street=đường phố=🛣️|flat=căn hộ=🏢|tower=tòa tháp=🗼|countryside=nông thôn=🌾|address=địa chỉ=📮'),
  free: W('surf the Internet=lướt mạng=💻|water the flowers=tưới hoa=🌷|go shopping=đi mua sắm=🛍️|go camping=đi cắm trại=🏕️|watch cartoons=xem phim hoạt hình=📺|read books=đọc sách=📚|play the piano=chơi đàn piano=🎹|ride a bike=đi xe đạp=🚲'),
  floors: W('first floor=tầng một=1️⃣|second floor=tầng hai=2️⃣|third floor=tầng ba=3️⃣|fourth floor=tầng bốn=4️⃣|computer room=phòng máy tính=💻|music room=phòng âm nhạc=🎵|art room=phòng mĩ thuật=🎨|library=thư viện=📚'),
  activity: W('do projects=làm dự án=🗂️|solve maths problems=giải toán=➗|read books=đọc sách=📚|play games=chơi trò chơi=🎲|sing songs=hát=🎶|act out stories=đóng kịch=🎭|paint pictures=vẽ tranh=🎨|do experiments=làm thí nghiệm=🧪'),
  prep: W('on=ở trên=⬆️|in=ở trong=📥|under=ở dưới=⬇️|next to=bên cạnh=↔️|behind=phía sau=🔙|in front of=phía trước=🔜|between=ở giữa=↕️|near=gần=📍'),
  past: W('played=đã chơi=⚽|watched=đã xem=📺|visited=đã thăm=🏛️|cleaned=đã lau dọn=🧹|went=đã đi=🚶|had=đã có/đã ăn=🍽️|did=đã làm=📝|saw=đã nhìn thấy=👀'),
  trip: W('zoo=sở thú=🦁|museum=bảo tàng=🏛️|farm=nông trại=🚜|park=công viên=🌳|beach=bãi biển=🏖️|took photos=đã chụp ảnh=📸|picnic=dã ngoại=🧺|bus=xe buýt=🚌'),
  tet: W('lucky money=tiền mừng tuổi=🧧|banh chung=bánh chưng=🟩|fireworks=pháo hoa=🎆|peach blossom=hoa đào=🌸|apricot blossom=hoa mai=🌼|decorate=trang trí=🎀|visit relatives=thăm họ hàng=👪|new clothes=quần áo mới=👗'),
  special: W("Teachers' Day=Ngày Nhà giáo=🧑‍🏫|Children's Day=Ngày Thiếu nhi=🧒|Sports Day=Ngày hội thể thao=🏅|Christmas=Lễ Giáng sinh=🎄|birthday=sinh nhật=🎂|Mid-Autumn Festival=Tết Trung thu=🥮|New Year=Năm mới=🎉|party=bữa tiệc=🥳"),
  healthy: W('do exercise=tập thể dục=🤸|eat fruit=ăn hoa quả=🍎|drink water=uống nước=💧|go to bed early=đi ngủ sớm=🛌|brush teeth=đánh răng=🪥|wash hands=rửa tay=🧼|eat vegetables=ăn rau=🥦|play sports=chơi thể thao=⚽'),
  health: W('headache=đau đầu=🤕|toothache=đau răng=🦷|earache=đau tai=👂|stomachache=đau bụng=🤢|fever=sốt=🤒|cold=cảm lạnh=🤧|sore throat=đau họng=😷|doctor=bác sĩ=🧑‍⚕️'),
  character: W('kind=tốt bụng=😊|clever=thông minh=🧠|brave=dũng cảm=🦸|hard-working=chăm chỉ=💪|generous=hào phóng=🎁|greedy=tham lam=🤑|lazy=lười biếng=😴|honest=trung thực=🤝'),
  transport: W('bus=xe buýt=🚌|train=tàu hỏa=🚆|plane=máy bay=✈️|motorbike=xe máy=🏍️|bicycle=xe đạp=🚲|taxi=xe taxi=🚕|boat=con thuyền=⛵|underground=tàu điện ngầm=🚇'),
  interest: W('museum=bảo tàng=🏛️|pagoda=chùa=🛕|bridge=cây cầu=🌉|bay=vịnh=🏝️|temple=đền=⛩️|theatre=nhà hát=🎭|island=hòn đảo=🏝️|mountain=ngọn núi=⛰️'),
  holiday: W('beach=bãi biển=🏖️|mountains=vùng núi=🏔️|island=hòn đảo=🏝️|countryside=nông thôn=🌾|swim in the sea=bơi ở biển=🏊|build sandcastles=xây lâu đài cát=🏰|take photos=chụp ảnh=📸|visit grandparents=thăm ông bà=👴'),
  sports: W('football=bóng đá=⚽|basketball=bóng rổ=🏀|volleyball=bóng chuyền=🏐|badminton=cầu lông=🏸|table tennis=bóng bàn=🏓|tug of war=kéo co=🪢|running race=chạy đua=🏃|swimming=bơi lội=🏊'),
  music: W('song=bài hát=🎶|singer=ca sĩ=🎤|concert=buổi hòa nhạc=🎼|painting=bức tranh=🖼️|artist=họa sĩ=🎨|instrument=nhạc cụ=🎻|piano=đàn piano=🎹|guitar=đàn ghi-ta=🎸'),
  traffic: W('traffic light=đèn giao thông=🚦|pavement=vỉa hè=🚶|helmet=mũ bảo hiểm=⛑️|seat belt=dây an toàn=💺|zebra crossing=vạch kẻ đường=🦓|traffic jam=tắc đường=🚗|obey=tuân thủ=✅|cycle=đạp xe=🚴'),
  films: W('cartoon=phim hoạt hình=📺|comedy=phim hài=😂|horror film=phim kinh dị=👻|science fiction=phim khoa học viễn tưởng=🚀|actor=nam diễn viên=🎬|actress=nữ diễn viên=🎬|funny=buồn cười=😆|boring=nhàm chán=🥱'),
  festival: W('festival=lễ hội=🎊|celebrate=kỉ niệm, tổ chức=🥳|costume=trang phục=👘|parade=cuộc diễu hành=🎺|lantern=đèn lồng=🏮|firework=pháo hoa=🎆|culture=văn hóa=🌏|tradition=truyền thống=📜'),
  energy: W('solar energy=năng lượng mặt trời=☀️|wind energy=năng lượng gió=🌬️|electricity=điện=⚡|save=tiết kiệm=💡|coal=than đá=⛏️|renewable=có thể tái tạo=♻️|pollution=sự ô nhiễm=🏭|recycle=tái chế=♻️'),
  future: W('flying car=ô tô bay=🚗|robot=rô-bốt=🤖|driverless=không người lái=🚘|eco-friendly=thân thiện môi trường=🌱|spaceship=tàu vũ trụ=🚀|fast=nhanh=⚡|safe=an toàn=🛡️|future=tương lai=🔮'),
  englishC: W('the UK=Vương quốc Anh=🇬🇧|the USA=Hoa Kỳ=🇺🇸|Canada=Ca-na-đa=🇨🇦|Australia=Úc=🇦🇺|New Zealand=Niu Di-lân=🇳🇿|capital=thủ đô=🏛️|native speaker=người bản ngữ=🗣️|landmark=địa danh nổi tiếng=🗽'),
  health7: W('healthy=khỏe mạnh=💪|diet=chế độ ăn=🥗|sleep=giấc ngủ=😴|exercise=tập thể dục=🏋️|sunburn=cháy nắng=🌞|vegetables=rau củ=🥦|habit=thói quen=🔁|calorie=ca-lo=🔥'),
  community: W('volunteer=tình nguyện viên=🙋|donate=quyên góp=🎁|clean up=dọn dẹp=🧹|plant trees=trồng cây=🌳|help=giúp đỡ=🤝|homeless=vô gia cư=🏚️|community=cộng đồng=🏘️|elderly=người già=👵'),
};
// từ khóa trong tên Unit → chủ đề từ vựng
const EN_KEYS = [
  [/hello|starter/i, ['greet', 'numbers']], [/names?|friends?$|my friends/i, ['greet', 'numbers', 'country']], [/bodies|body/i, ['body']], [/hobbies|hobby/i, ['hobby']],
  [/school facilities|our school$|school rooms/i, ['school', 'floors']], [/instruction/i, ['instr']], [/school things|classroom$|in our classroom/i, ['things', 'prep']], [/colou?rs/i, ['colour']],
  [/break time/i, ['break']], [/family time/i, ['past', 'family']], [/family's weekend|weekends/i, ['free', 'family']], [/family/i, ['family']], [/jobs?/i, ['jobs']], [/house|home|homes/i, ['house', 'places']],
  [/bedroom/i, ['room']], [/dining|canteen|café|kitchen|food|fish and chip/i, ['food']], [/market|grocery|shop$|in the shop/i, ['fruit', 'food']], [/pets/i, ['pets']], [/toy/i, ['toys']],
  [/playing and doing|daily activities/i, ['actions', 'chores']], [/outdoor/i, ['outdoor', 'past']], [/zoo|animal world/i, ['zoo']], [/farm|countryside|village/i, ['farm', 'places']],
  [/playground|park|backyard|garden|lake|seaside/i, ['outdoor', 'toys']], [/birthday/i, ['months', 'special']], [/time and daily|daily routine/i, ['routine']], [/my week/i, ['days']],
  [/things we can do/i, ['can']], [/timetable|subjects|maths class/i, ['subjects', 'days']], [/sports day|football match/i, ['sports']], [/summer holidays?/i, ['holiday', 'past']],
  [/appearance/i, ['appearance']], [/weather|seasons/i, ['weather', 'seasons']], [/city|bus stop/i, ['city', 'transport']], [/shopping centre|clothes/i, ['clothes']], [/summer camp|campsite/i, ['camp']],
  [/all about me/i, ['places', 'greet']], [/foreign friends/i, ['country']], [/free-time/i, ['free']], [/future job/i, ['jobs']], [/school activities/i, ['activity']], [/school trip/i, ['trip', 'past']],
  [/tet/i, ['tet']], [/special days/i, ['special']], [/staying healthy/i, ['healthy']], [/our health/i, ['health']], [/stories/i, ['character']], [/transport/i, ['transport']], [/places of interest/i, ['interest']],
  [/healthy living/i, ['health7']], [/community/i, ['community']], [/music|arts/i, ['music']], [/drink/i, ['food']], [/traffic/i, ['traffic']], [/films/i, ['films']], [/festivals?/i, ['festival']],
  [/energy/i, ['energy']], [/travelling|future/i, ['future', 'transport']], [/english-speaking/i, ['englishC']], [/new school|school/i, ['school', 'things']], [/neighbourhood/i, ['city', 'places']], [/house/i, ['house']],
];
// mẫu câu theo chủ đề: [câu hỏi/câu cần điền, đáp án, sai]
const SENT = {
  greet: [['How are you?', "I'm fine, thank you.", ['My name is Mai.', "I'm nine.", "It's red."]], ["What's your name?", 'My name is Nam.', ["I'm eight.", "I'm fine.", "It's a cat."]], ['Goodbye!', 'Bye. See you later!', ['Hello!', 'Thank you.', "I'm fine."]]],
  numbers: [['How old are you?', "I'm eight years old.", ["I'm fine.", 'My name is Lan.', "It's a pen."]], ['three + four = ?', 'seven', ['six', 'eight', 'nine']], ['ten − two = ?', 'eight', ['seven', 'nine', 'six']]],
  body: [['Touch your ___. (mũi)', 'nose', ['ear', 'hand', 'eye']], ['I have two ___. (tai)', 'ears', ['ear', 'nose', 'mouths']]],
  hobby: [["What's your hobby?", "It's swimming.", ["It's a ruler.", "I'm fine.", 'Yes, I do.']], ['I like ___. (vẽ tranh)', 'painting', ['swimming', 'cooking', 'running']]],
  school: [['Is that our library?', 'Yes, it is.', ['Yes, I do.', "I'm fine.", "It's blue."]], ["Let's go to the ___. (phòng thể dục)", 'gym', ['library', 'art room', 'classroom']]],
  instr: [['May I come in?', 'Yes, you can.', ['Yes, it is.', "I'm fine.", 'Thank you.']], ['___ your book, please. (mở)', 'Open', ['Close', 'Sit', 'Stand']]],
  things: [['Do you have a ruler?', 'Yes, I do.', ['Yes, it is.', 'Yes, I am.', "It's red."]], ['I have two ___. (bút chì)', 'pencils', ['pencil', 'a pencil', 'pencils case']]],
  colour: [['What colour is it?', "It's green.", ["It's a dog.", "I'm fine.", 'Yes, I am.']], ['What colour are they?', "They're blue.", ["It's blue.", 'They are pens.', 'Yes, they are.']]],
  break: [['What do you do at break time?', 'I play football.', ['I have a pen.', "It's my school.", "I'm eight."]]],
  family: [["Who's this?", "It's my father.", ["It's a book.", "I'm fine.", 'Yes, it is.']], ['How old is your brother?', "He's ten.", ["She's ten.", "I'm ten.", "It's ten."]], ['This is my ___. (bà)', 'grandmother', ['grandfather', 'mother', 'sister']]],
  jobs: [["What's his job?", "He's a doctor.", ["She's a doctor.", "It's a doctor.", "I'm a doctor."]], ['What would you like to be in the future?', "I'd like to be a pilot.", ["I'm a pilot.", 'I like pilots.', 'Yes, I would.']]],
  house: [["Where's the ball?", "It's in the living room.", ["It's a ball.", "It's big.", 'Yes, it is.']]],
  room: [['There ___ two chairs in my bedroom.', 'are', ['is', 'am', 'be']], ['There ___ a bed in my bedroom.', 'is', ['are', 'am', 'be']]],
  food: [['Would you like some milk?', 'Yes, please.', ['Yes, I do.', "I'm fine.", 'Yes, it is.']], ["What's your favourite food?", "It's chicken.", ['I like milk.', "It's red.", 'Yes, please.']]],
  fruit: [['Do you like apples?', 'Yes, I do.', ['Yes, it is.', 'Yes, I am.', 'Yes, please.']]],
  pets: [['Do you have any cats?', 'Yes, I do.', ['Yes, it is.', 'Yes, I am.', "It's a cat."]], ['How many dogs do you have?', 'I have two dogs.', ["It's a dog.", 'Yes, I do.', 'I like dogs.']]],
  toys: [['What toys do you like?', 'I like robots.', ["It's a robot.", 'Yes, I do.', 'I have a pen.']]],
  actions: [['What are you doing?', "I'm drawing.", ['I draw.', "It's drawing.", 'Yes, I am.']], ["What's she doing?", "She's reading.", ["He's reading.", "I'm reading.", 'She reads books.']]],
  outdoor: [["What's he doing?", "He's cycling.", ["She's cycling.", "I'm cycling.", "It's a bike."]]],
  zoo: [["What's that?", "It's a tiger.", ["They're tigers.", "I'm a tiger.", 'Yes, it is.']], ['What are the monkeys doing?', "They're climbing.", ["It's climbing.", "He's climbing.", 'They climb trees.']]],
  farm: [['What animals are there on the farm?', 'There are cows and pigs.', ["It's a farm.", 'I like farm.', 'Yes, there is.']]],
  days: [['What day is it today?', "It's Monday.", ["It's May.", "It's sunny.", "It's ten o'clock."]], ['What do you do on Saturdays?', 'I play football.', ["It's Saturday.", 'Yes, I do.', "I'm fine."]]],
  months: [['When is your birthday?', "It's in May.", ["It's Monday.", "I'm nine.", "It's a cake."]]],
  routine: [['What time do you get up?', "I get up at six o'clock.", ["It's six o'clock.", 'I get up.', 'Yes, I do.']]],
  subjects: [['What subjects do you have today?', 'I have Maths and English.', ["It's Monday.", 'I like Maths.', 'Yes, I do.']], ['Why do you like English?', 'Because I want to be an English teacher.', ['I like English.', "It's English.", 'Yes, I do.']]],
  can: [['Can you swim?', 'Yes, I can.', ['Yes, I do.', 'Yes, I am.', 'Yes, it is.']], ['What can you do?', 'I can ride a bike.', ["I'm riding a bike.", 'I like bikes.', 'Yes, I can.']]],
  appearance: [['What does he look like?', "He's tall.", ['He likes tall.', "He's a teacher.", 'Yes, he is.']]],
  chores: [['What does your mother do in the evening?', 'She cooks dinner.', ['She is a cook.', 'She likes dinner.', "It's dinner."]]],
  weather: [["What's the weather like today?", "It's sunny.", ["It's Monday.", "It's hot dog.", 'I like sunny.']]],
  seasons: [["What's the weather like in summer?", "It's hot and sunny.", ["It's summer.", 'I like summer.', "It's cold and snowy in summer."]]],
  city: [['Excuse me, where is the post office?', 'Go straight and turn left.', ["It's a post office.", 'Yes, it is.', 'I like it.']]],
  clothes: [['How much is the T-shirt?', "It's 90,000 dong.", ["It's red.", "It's a T-shirt.", 'Yes, it is.']]],
  camp: [['What did you do at the camp?', 'We put up a tent.', ['We put up a tent tomorrow.', "It's a tent.", 'Yes, we did.']]],
  country: [['Where are you from?', "I'm from Japan.", ["I'm Japanese.", "It's Japan.", 'I like Japan.']], ['What nationality is she?', "She's Australian.", ["She's from Australia.", "It's Australia.", "He's Australian."]]],
  places: [['Where do you live?', 'I live in Ha Noi.', ["I'm from Ha Noi.", "It's big.", 'Yes, I do.']]],
  free: [['What do you do in your free time?', 'I go camping.', ['I went camping.', "It's camping.", 'Yes, I do.']]],
  floors: [["Where's the art room?", "It's on the second floor.", ["It's an art room.", 'Yes, it is.', 'I like art.']]],
  activity: [["What's your favourite school activity?", 'I like doing projects.', ["It's a project.", 'Yes, I do.', 'I did a project.']]],
  prep: [['Where is my book? (trên bàn)', "It's on the desk.", ["It's under the desk.", "It's in the desk.", "It's a desk."]]],
  past: [['What did you do last weekend?', 'I visited my grandparents.', ['I visit my grandparents.', "I'm visiting my grandparents.", 'Yes, I did.']], ['Yesterday I ___ football. (play)', 'played', ['play', 'plays', 'playing']]],
  trip: [['Where did you go on your school trip?', 'We went to the museum.', ['We go to the museum.', "It's a museum.", 'Yes, we did.']]],
  tet: [['What do you do at Tet?', 'I get lucky money.', ["It's Tet.", 'I like Tet.', 'Yes, I do.']]],
  special: [["What will you do on Children's Day?", "I'll go to the cinema.", ['I went to the cinema.', "It's in June.", 'Yes, I will.']]],
  healthy: [['What do you do to stay healthy?', 'I do exercise every morning.', ["I'm healthy.", 'Yes, I do.', 'I did exercise.']]],
  health: [["What's the matter with you?", 'I have a headache.', ["I'm fine, thank you.", "It's a doctor.", 'Yes, I have.']], ['I have a toothache. – You should ___.', 'go to the dentist', ['eat more sweets', 'go to bed late', 'play football']]],
  character: [['What do you think of the main character?', "I think he's kind.", ['He is a main character.', 'I like it.', 'Yes, I think.']]],
  transport: [['How can I get to the museum?', 'You can go by bus.', ['You can go to bus.', "It's a bus.", 'Yes, you can.']]],
  interest: [['Which place would you like to visit?', "I'd like to visit Ha Long Bay.", ['I visited Ha Long Bay.', "It's Ha Long Bay.", 'Yes, I would.']]],
  holiday: [['Where will you go this summer?', "I'll go to the beach.", ['I went to the beach.', "It's a beach.", 'Yes, I will.']]],
  sports: [['When is Sports Day?', "It's in October.", ["It's football.", 'I like Sports Day.', 'Yes, it is.']]],
};
function enGenFor(grade, title) {
  const hit = EN_KEYS.find(([re]) => re.test(title));
  const themes = hit ? hit[1] : (grade <= 2 ? ['colour', 'numbers', 'fruit', 'pets'] : ['greet', 'things', 'family', 'food']);
  return () => {
    const th = pick(themes), words = THEMES[th] || THEMES.greet, t = ri(0, 5), [en, vi, emo] = pick(words);
    const others = words.filter(x => x[0] !== en);
    if (t === 0) return Q(`“${vi}” trong tiếng Anh là?`, en, sample(others, 3).map(x => x[0]), `${vi} = ${en}`);
    if (t === 1) return Q(`“${en}” nghĩa là gì?`, vi, sample(others, 3).map(x => x[1]), `${en} = ${vi}`);
    if (t === 2) return Object.assign(Q(`<span class="big-emo">${emo}</span><br>Đây là gì?`, en, sample(others, 3).map(x => x[0]), `${emo} = ${en} (${vi})`), {});
    if (t === 3) return Object.assign(Q('🔊 Nghe và chọn từ đúng:', en, sample(others, 3).map(x => x[0]), `Từ vừa đọc là “${en}” – ${vi}.`), { say: en });
    if (t === 4 && SENT[th]) { const [q, c, w] = pick(SENT[th]); return Object.assign(Q(q, c, w, `Đáp án đúng: ${c}`), { say: q }); }
    const word = en.replace(/[^a-zA-Z]/g, '');
    if (word.length >= 3 && word.length <= 9 && !/\s/.test(en)) { const i = ri(0, word.length - 1), letters = 'aeioubcdgklmnprst'.split('').filter(l => l !== word[i].toLowerCase()); return Q(`Điền chữ cái còn thiếu: <b>${word.slice(0, i)}_${word.slice(i + 1)}</b> (${vi})`, word[i].toLowerCase(), sample(letters, 3), `${en}`); }
    return Q(`“${vi}” trong tiếng Anh là?`, en, sample(others, 3).map(x => x[0]), `${vi} = ${en}`);
  };
}
/** ngân hàng từ cho trò chơi (lật thẻ, ô chữ) theo lớp */
function wordsForGrade(g) {
  const ks = g <= 2 ? ['colour', 'fruit', 'pets', 'numbers', 'body'] : g === 3 ? ['things', 'colour', 'family', 'pets', 'toys', 'zoo', 'body'] : g <= 5 ? ['jobs', 'weather', 'transport', 'subjects', 'zoo', 'food', 'clothes'] : ['jobs', 'weather', 'transport', 'traffic', 'energy', 'festival', 'films'];
  return ks.flatMap(k => THEMES[k]);
}

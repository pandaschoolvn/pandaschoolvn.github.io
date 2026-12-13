/* PandaSchool – kho câu kiểu đề Trạng Nguyên Tiếng Việt (lớp 3–5), DO PANDASCHOOL TỰ SOẠN.
   Chỉ học theo các DẠNG BÀI của đề thi cấp trường (trắc nghiệm, chọn đáp án trong ngoặc, xếp từ vào nhóm,
   ghép câu với kiểu câu / trạng ngữ / biện pháp tu từ), không chép câu hỏi của tài liệu nào.
   Dùng trong luyenthi.js (nạp trước luyenthi.js). */
'use strict';
window.TNTV = (() => {
  /* ---------- 1. Trắc nghiệm: [lớp từ, câu hỏi, đáp án đúng, [đáp án sai], giải thích] ---------- */
  const B = s => `<b>${s}</b>`;
  const P = s => `<div class="tn-pass">${s}</div>`;
  const QUIZ = [
    // đồng nghĩa, trái nghĩa
    [3, 'Từ nào đồng nghĩa với từ “chăm chỉ”?', 'siêng năng', ['lười nhác', 'nhanh nhẹn', 'thông minh'], 'Chăm chỉ = siêng năng: chịu khó làm việc đều đặn.'],
    [3, 'Từ nào trái nghĩa với từ “nhút nhát”?', 'mạnh dạn', ['rụt rè', 'e thẹn', 'hiền lành'], 'Nhút nhát (sợ sệt) trái nghĩa với mạnh dạn.'],
    [4, 'Từ nào đồng nghĩa với từ “trung thực”?', 'thật thà', ['khiêm tốn', 'dũng cảm', 'cần cù'], 'Trung thực = thật thà, ngay thẳng.'],
    [4, 'Từ nào trái nghĩa với từ “cẩn thận”?', 'cẩu thả', ['chu đáo', 'kĩ lưỡng', 'tỉ mỉ'], 'Cẩn thận trái nghĩa với cẩu thả (làm qua loa, không chú ý).'],
    [5, `Từ nào có thể thay cho từ in đậm mà nghĩa câu không đổi?<br>“Cánh đồng lúa quê em ${B('bao la')} bát ngát.”`, 'mênh mông', ['chật hẹp', 'xanh tươi', 'thăm thẳm'], 'Bao la = mênh mông: rộng lớn không có giới hạn.'],
    [5, `Từ nào đồng nghĩa với từ in đậm?<br>“Ngọn tháp cổ ${B('sừng sững')} giữa trời xanh.”`, 'chót vót', ['lấp ló', 'thấp thoáng', 'lè tè'], 'Sừng sững, chót vót đều gợi dáng cao, nổi bật.'],
    [5, 'Từ nào đồng nghĩa với “đoàn kết”?', 'đồng lòng', ['chia rẽ', 'bất hòa', 'riêng rẽ'], 'Đoàn kết = đồng lòng, cùng chung sức.'],
    [5, 'Cặp từ nào là cặp từ trái nghĩa?', 'gian khổ – sung sướng', ['gian khổ – vất vả', 'sung sướng – hạnh phúc', 'vất vả – cực nhọc'], 'Gian khổ (khó khăn, cực nhọc) trái nghĩa với sung sướng.'],
    [5, 'Từ nào đồng nghĩa với “quê hương”?', 'quê quán', ['quê mùa', 'thành phố', 'quê kệch'], 'Quê hương, quê quán, quê cha đất tổ: nơi mình sinh ra.'],
    // khác nhóm
    [3, 'Từ nào KHÔNG cùng nhóm với các từ còn lại?', 'cái bàn', ['chạy', 'nhảy', 'bơi'], 'Chạy, nhảy, bơi là từ chỉ hoạt động; cái bàn là từ chỉ sự vật.'],
    [4, 'Từ nào KHÔNG cùng nhóm với các từ còn lại?', 'đi học', ['xanh biếc', 'đỏ thắm', 'vàng óng'], 'Xanh biếc, đỏ thắm, vàng óng là từ chỉ màu sắc (đặc điểm).'],
    [4, 'Từ nào KHÔNG phải là từ láy?', 'mặt mũi', ['lung linh', 'rì rào', 'long lanh'], 'Mặt mũi là từ ghép (hai tiếng đều có nghĩa).'],
    [5, 'Từ nào KHÔNG cùng nhóm nghĩa với các từ còn lại?', 'mạnh mẽ', ['dịu dàng', 'thùy mị', 'nết na'], 'Dịu dàng, thùy mị, nết na nói về vẻ nữ tính, hiền hậu.'],
    [5, 'Từ nào KHÔNG cùng nhóm với các từ còn lại?', 'nhân dân', ['bác sĩ', 'kĩ sư', 'giáo viên'], 'Bác sĩ, kĩ sư, giáo viên là từ chỉ nghề nghiệp.'],
    [5, 'Từ nào KHÔNG phải là đại từ?', 'bạn bè', ['tôi', 'chúng tôi', 'họ'], 'Tôi, chúng tôi, họ là đại từ xưng hô; “bạn bè” là danh từ.'],
    // chính tả
    [3, 'Từ nào viết ĐÚNG chính tả?', 'sạch sẽ', ['xạch sẽ', 'sạch xẽ', 'xạch xẽ'], ''],
    [3, 'Từ nào viết SAI chính tả?', 'trăm chỉ', ['trăm năm', 'chăm sóc', 'chăm chú'], 'Viết đúng: chăm chỉ.'],
    [4, 'Từ nào viết SAI chính tả?', 'dèn luyện', ['rèn luyện', 'dịu dàng', 'giản dị'], 'Viết đúng: rèn luyện.'],
    [4, 'Từ nào viết ĐÚNG chính tả?', 'rực rỡ', ['rực rở', 'dực rỡ', 'rực dỡ'], ''],
    [5, 'Từ nào viết SAI chính tả?', 'gian nang', ['gian nan', 'lan man', 'mênh mang'], 'Viết đúng: gian nan.'],
    [5, 'Dòng nào gồm các từ viết ĐÚNG chính tả?', 'sẵn sàng, sửa chữa, xôn xao', ['sẳn sàng, sửa chữa, xôn xao', 'sẵn sàng, sữa chữa, xôn xao', 'sẵn sàng, sửa chữa, sôn sao'], ''],
    [5, 'Từ nào viết SAI chính tả?', 'chân trọng', ['trân trọng', 'chân thành', 'trong trẻo'], 'Viết đúng: trân trọng.'],
    // thành ngữ, tục ngữ
    [3, 'Câu tục ngữ nào khuyên ta biết ơn người đi trước?', 'Uống nước nhớ nguồn.', ['Học một biết mười.', 'Nước chảy đá mòn.', 'Ăn chắc mặc bền.'], ''],
    [4, 'Thành ngữ nào nói về lòng dũng cảm?', 'Gan vàng dạ sắt.', ['Chậm như rùa.', 'Hiền như bụt.', 'Nhanh như cắt.'], 'Gan vàng dạ sắt: gan dạ, kiên cường.'],
    [4, 'Câu tục ngữ nào nói về ý chí, nghị lực?', 'Có chí thì nên.', ['Ăn quả nhớ kẻ trồng cây.', 'Thương người như thể thương thân.', 'Tốt gỗ hơn tốt nước sơn.'], ''],
    [5, 'Câu tục ngữ nào nói về tinh thần đoàn kết?', 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.', ['Đi một ngày đàng, học một sàng khôn.', 'Tấc đất tấc vàng.', 'Gần mực thì đen, gần đèn thì rạng.'], ''],
    [5, 'Thành ngữ “Chân cứng đá mềm” ý nói gì?', 'Có ý chí thì vượt qua mọi khó khăn.', ['Đá rất cứng, chân rất mềm.', 'Đi nhiều sẽ mỏi chân.', 'Người khỏe mạnh, ít ốm.'], ''],
    [5, 'Câu tục ngữ nào nói về truyền thống tôn sư trọng đạo?', 'Không thầy đố mày làm nên.', ['Ở hiền gặp lành.', 'Lá lành đùm lá rách.', 'Cái nết đánh chết cái đẹp.'], ''],
    [5, 'Thành ngữ nào nói về quê hương?', 'Quê cha đất tổ.', ['Kề vai sát cánh.', 'Chịu thương chịu khó.', 'Tre già măng mọc.'], ''],
    // từ đa nghĩa, đồng âm
    [5, 'Trong câu nào, từ “chân” mang nghĩa gốc?', 'Bé bị vấp ngã đau cả chân.', ['Chân núi phủ một màu xanh.', 'Chân bàn bị gãy mất rồi.', 'Mây trôi lững lờ dưới chân trời.'], 'Nghĩa gốc của “chân”: bộ phận của cơ thể người, động vật.'],
    [5, 'Trong câu nào, từ “ăn” được dùng với nghĩa chuyển?', 'Tàu đang ăn hàng ở cảng.', ['Em ăn cơm cùng gia đình.', 'Mèo con ăn hết bát cá.', 'Cả nhà ăn tối lúc bảy giờ.'], '“Ăn hàng”: nhận hàng lên tàu, là nghĩa chuyển.'],
    [5, 'Câu nào có từ “đầu” mang nghĩa chuyển?', 'Đầu làng có cây đa cổ thụ.', ['Bạn Nam đội mũ lên đầu.', 'Con gà gật gù cái đầu.', 'Em gội đầu bằng nước bồ kết.'], ''],
    [5, 'Từ “đá” trong hai câu sau có quan hệ gì?<br>“Hòn đá nằm bên đường.” – “Em đá quả bóng vào lưới.”', 'Từ đồng âm', ['Từ nhiều nghĩa', 'Từ đồng nghĩa', 'Từ trái nghĩa'], 'Hai từ giống âm nhưng nghĩa khác hẳn nhau.'],
    // biện pháp tu từ
    [3, 'Câu nào có hình ảnh so sánh?', 'Mặt trăng tròn như cái đĩa bạc.', ['Mặt trăng lên cao.', 'Em ngắm trăng cùng bà.', 'Đêm nay trăng sáng.'], 'Từ so sánh: như.'],
    [4, 'Câu nào dùng biện pháp nhân hóa?', 'Chị gió đang hát ru cho hàng cây ngủ.', ['Gió thổi mạnh làm cây đổ.', 'Hôm nay trời nhiều gió.', 'Gió mát như quạt nan.'], 'Gió được gọi là “chị”, biết “hát ru” như người.'],
    [5, 'Câu thơ nào dùng biện pháp điệp từ, điệp ngữ?', 'Quê em có dòng sông xanh / Quê em có mái tranh hiền hòa', ['Dòng sông xanh như dải lụa.', 'Mái tranh nghiêng nghiêng bên đồi.', 'Cánh cò chao liệng trên đồng.'], 'Lặp lại cụm từ “Quê em có” để nhấn mạnh.'],
    [5, 'Câu nào dùng cả so sánh và nhân hóa?', 'Ông mặt trời đỏ như quả cầu lửa đang mỉm cười.', ['Mặt trời mọc ở đằng đông.', 'Mặt trời đỏ rực.', 'Trời nắng chang chang.'], '“Ông … mỉm cười” là nhân hóa, “đỏ như quả cầu lửa” là so sánh.'],
    // từ loại, câu
    [3, 'Câu nào là câu hỏi?', 'Bạn đã làm bài tập chưa?', ['Bạn hãy làm bài tập đi!', 'Bạn làm bài tập rồi.', 'Ôi, bài tập khó quá!'], ''],
    [3, 'Câu “Bông hoa này đẹp quá!” là kiểu câu gì?', 'Câu cảm', ['Câu kể', 'Câu hỏi', 'Câu khiến'], 'Câu bộc lộ cảm xúc, có từ “quá” và dấu chấm than.'],
    [4, 'Trong câu “Những con chim sẻ ríu rít trên cành.”, chủ ngữ là:', 'Những con chim sẻ', ['ríu rít', 'trên cành', 'ríu rít trên cành'], 'Chủ ngữ trả lời câu hỏi “Con gì?”.'],
    [4, 'Bộ phận in đậm trả lời câu hỏi nào?<br>“' + B('Để có sức khỏe tốt,') + ' chúng em tập thể dục mỗi sáng.”', 'Để làm gì?', ['Khi nào?', 'Ở đâu?', 'Vì sao?'], 'Đây là trạng ngữ chỉ mục đích.'],
    [4, 'Từ nào là tính từ?', 'thông minh', ['học sinh', 'học tập', 'quyển vở'], 'Tính từ chỉ đặc điểm, tính chất.'],
    [5, 'Câu nào là câu ghép?', 'Trời mưa to nên đường rất trơn.', ['Trên cành cây, chim hót líu lo.', 'Bạn Lan học giỏi và hát hay.', 'Sáng nay, em đi học sớm.'], 'Câu ghép có hai vế câu: “Trời mưa to” và “đường rất trơn”.'],
    [5, 'Chọn cặp kết từ thích hợp: “___ em chăm học ___ em sẽ tiến bộ.”', 'Nếu … thì …', ['Tuy … nhưng …', 'Vì … nhưng …', 'Mặc dù … nên …'], 'Quan hệ điều kiện – kết quả.'],
    [5, 'Từ in đậm thay thế cho từ ngữ nào?<br>“Bạn Minh rất chăm chỉ. ' + B('Cậu ấy') + ' luôn làm bài trước khi đi chơi.”', 'Bạn Minh', ['bài', 'chăm chỉ', 'đi chơi'], 'Đây là phép thế để liên kết câu.'],
    [5, 'Dấu gạch ngang trong câu sau dùng để làm gì?<br>“Hà Nội – Thủ đô của nước ta – có nhiều cảnh đẹp.”', 'Đánh dấu bộ phận chú thích', ['Đánh dấu lời nói nhân vật', 'Nối các từ trong liên danh', 'Liệt kê các ý'], ''],
    [5, 'Câu nào dùng dấu phẩy để ngăn cách trạng ngữ với chủ ngữ, vị ngữ?', 'Sáng sớm, sương phủ trắng cánh đồng.', ['Lan, Mai và Hoa là bạn thân.', 'Bé hát, bé múa, bé cười.', 'Em mua bút, thước và vở.'], ''],
    // đọc đoạn – khung cảnh, nội dung (đoạn văn tự viết)
    [3, 'Đọc đoạn văn và cho biết đoạn văn tả cảnh gì?' + P('Tiếng trống vừa dứt, sân trường bỗng ồn ào hẳn lên. Các bạn ùa ra như đàn ong vỡ tổ. Góc này nhảy dây, góc kia đá cầu, tiếng cười giòn tan vang khắp nơi.'), 'Giờ ra chơi ở sân trường', ['Buổi chào cờ đầu tuần', 'Một giờ học trong lớp', 'Buổi sáng ở chợ quê'], ''],
    [4, 'Đọc đoạn văn và cho biết đoạn văn tả cảnh gì?' + P('Mặt trời vừa nhô lên khỏi rặng tre. Những giọt sương long lanh còn đọng trên ngọn cỏ. Đàn sáo chí chóe gọi nhau, khói bếp nhà ai bay lơ lửng trên mái rạ.'), 'Buổi sáng ở làng quê', ['Buổi trưa hè ở thành phố', 'Một đêm trăng trên biển', 'Buổi chiều ở công viên'], ''],
    [5, 'Đọc đoạn văn và cho biết đoạn văn tả cảnh gì?' + P('Những thửa ruộng bậc thang uốn lượn quanh sườn đồi như những nấc thang lên trời. Mây trắng sà xuống tận mái nhà sàn. Xa xa, mấy cô gái gùi ngô đi trên con đường mòn dốc đứng.'), 'Cảnh vùng núi cao', ['Cảnh đồng bằng ven sông', 'Cảnh làng chài ven biển', 'Cảnh phố phường đông vui'], ''],
    [5, 'Đọc đoạn văn và cho biết đoạn văn tả cảnh gì?' + P('Sóng nhẹ nhàng vỗ vào bờ cát. Những con thuyền nối đuôi nhau trở về, khoang đầy cá bạc. Trên bãi, các bà, các mẹ tất bật chọn cá, tiếng nói cười rộn rã cả một vùng.'), 'Cảnh thuyền đánh cá trở về bến', ['Cảnh chợ phiên vùng cao', 'Cảnh mùa gặt trên đồng', 'Cảnh bão biển dữ dội'], ''],
    [5, 'Đoạn văn sau nói lên điều gì?' + P('Năm ấy, lũ về rất to. Cả xóm phải lên đồi tránh nước. Không ai bảo ai, mỗi nhà góp một ít gạo, một ít mắm muối. Đêm đến, mọi người quây quần bên đống lửa, chia nhau từng bát cháo nóng.'), 'Tình làng nghĩa xóm đùm bọc nhau lúc khó khăn', ['Cảnh đẹp của ngọn đồi', 'Món cháo ngon của quê hương', 'Sự đáng sợ của cơn lũ'], ''],
    [4, 'Trong đoạn văn sau, sự vật nào được nhân hóa?' + P('Bác chổi rơm chăm chỉ quét sân mỗi sáng. Cái nồi đất đặt trên bếp, còn chú mèo mướp nằm khoanh tròn ngủ say.'), 'bác chổi rơm', ['cái nồi đất', 'chú mèo mướp', 'cái sân'], 'Chổi được gọi là “bác” và “chăm chỉ quét sân” như người.'],
  ].map(([g, q, c, w, ex]) => ({ g, q, c, w, ex }));

  /* ---------- 2. Chọn đáp án trong ngoặc: [lớp từ, câu có [đúng|sai|sai]] ---------- */
  const CHOOSE = [
    [3, 'Đàn cò trắng bay về đậu kín bãi sông. [Chúng|Nó|Ai] rỉa lông dưới nắng chiều.'],
    [3, 'Mẹ đi chợ về, em chạy ra [đón|đi|chạy] mẹ.'],
    [3, 'Bầu trời mùa thu [xanh ngắt|xanh xao|xanh rờn], cao vời vợi.'],
    [3, 'Câu “Hãy giữ gìn sách vở cẩn thận!” là câu [khiến|kể|hỏi].'],
    [3, 'Mặt hồ phẳng lặng [như|nhưng|vì] một tấm gương khổng lồ.'],
    [4, 'Trong câu “Bà em hiền hậu.”, từ “hiền hậu” là [tính từ|danh từ|động từ].'],
    [4, 'Trong câu “Chú mèo đang vờn cuộn len.”, từ “vờn” là [động từ|tính từ|danh từ].'],
    [4, 'Hằng ngày, Lan dậy sớm [để|vì|nhưng] ôn bài trước khi đến lớp.'],
    [4, '[Nhờ|Tại|Nếu] bác lao công chăm chỉ, đường phố lúc nào cũng sạch đẹp.'],
    [4, 'Bạn Hùng là người rất [dũng cảm|dũng mãnh|dũng sĩ]: bạn đã lao xuống ao cứu em bé.'],
    [4, 'Gió [thổi|bơi|lặn] lồng lộng trên cánh đồng, làm sóng lúa [nhấp nhô|nhấp nháy|nhỏ nhẹ] như mặt biển.'],
    [5, 'Ngọn núi trước mặt [cao vút|cao cả|cao thượng], mây bay lưng chừng.'],
    [5, 'Từ “vàng” trong “lúa chín vàng” là từ chỉ [màu sắc|kim loại|giá trị].'],
    [5, '[Tuy|Vì|Nếu] trời rét buốt [nhưng|nên|thì] các bác nông dân vẫn ra đồng cấy lúa.'],
    [5, '[Không những|Nếu|Vì] Lan học giỏi [mà còn|thì|nên] hát rất hay.'],
    [5, 'Câu “Con sông như dải lụa mềm vắt ngang làng.” dùng biện pháp [so sánh|nhân hóa|điệp ngữ].'],
    [5, 'Hai câu “Ông em là bộ đội. Ông rất hiền.” liên kết với nhau bằng cách [lặp từ ngữ|thay thế từ ngữ|dùng từ nối].'],
    [5, 'Bình minh lên, mặt trời [từ từ|ào ào|ầm ầm] nhô lên, ánh nắng [vàng hoe|vàng vọt|vàng khè] trải khắp cánh đồng.'],
    [5, 'Từ “hay” trong câu “Bà kể chuyện rất hay.” là [tính từ|danh từ|đại từ].'],
    [5, 'Các bạn trong lớp em luôn [đoàn kết|đoàn tụ|đoàn viên], giúp đỡ nhau cùng tiến bộ.'],
    [5, 'Trên đỉnh đồi, cây thông già đứng [sừng sững|lủng lẳng|lấp ló] như người lính gác.'],
    [5, 'Thầy giáo dạy em [chữ|chứ|trữ] và dạy em cách làm người.'],
    [5, 'Câu “Mùa xuân đến, cây cối đâm chồi nảy lộc.” có trạng ngữ chỉ [thời gian|nơi chốn|mục đích].'],
    [5, 'Hoa phượng nở đỏ rực, [báo hiệu|báo cáo|báo chí] mùa hè đã về.'],
  ].map(([g, s]) => ({ g, s }));

  /* ---------- 3. Xếp từ vào nhóm: [lớp từ, đề, [[tên nhóm, 'từ, từ, …'], …]] ---------- */
  const GROUP = [
    [3, 'Xếp các từ vào nhóm thích hợp', [['Từ chỉ sự vật', 'cặp sách, cây bàng, dòng sông, quyển vở, mặt trời'], ['Từ chỉ hoạt động', 'chạy nhảy, đọc sách, quét nhà, ca hát, tập bơi'], ['Từ chỉ đặc điểm', 'xanh tươi, cao lớn, chăm chỉ, thơm ngát, ngọt lịm']]],
    [3, 'Xếp các từ chỉ âm thanh, màu sắc vào nhóm', [['Âm thanh', 'líu lo, rì rào, ầm ầm, róc rách, lách tách'], ['Màu sắc', 'đỏ thắm, xanh biếc, vàng óng, trắng muốt, tím biếc']]],
    [4, 'Xếp các danh từ vào nhóm thích hợp', [['Danh từ chỉ người', 'bác sĩ, nông dân, kĩ sư, học sinh, thợ may'], ['Danh từ chỉ vật', 'máy tính, xe đạp, tủ lạnh, quạt điện, cái ô'], ['Danh từ chỉ hiện tượng', 'bão, mưa phùn, sấm sét, lũ lụt, cầu vồng']]],
    [4, 'Xếp các từ vào nhóm: từ ghép, từ láy', [['Từ ghép', 'nhà cửa, cây cối, sách vở, đường sá, quần áo'], ['Từ láy', 'lung linh, xinh xắn, rì rào, lấp lánh, thăm thẳm']]],
    [4, 'Xếp các từ vào nhóm: đúng, sai chính tả', [['Viết đúng chính tả', 'rèn luyện, giục giã, duyên dáng, xào xạc, sạch sẽ'], ['Viết sai chính tả', 'dèn luyện, giục dã, xào sạc, xạch sẽ, dì dào']]],
    [4, 'Xếp các từ vào nhóm thích hợp', [['Danh từ', 'mây trời, ngọn núi, giọt sương, cánh diều'], ['Động từ', 'bay lượn, thổi, reo hò, nhảy múa'], ['Tính từ', 'trong veo, mát rượi, rực rỡ, hiền hòa']]],
    [5, 'Xếp các từ miêu tả vào nhóm', [['Tả chiều cao', 'chót vót, vời vợi, sừng sững, cao vút'], ['Tả chiều rộng', 'bao la, mênh mông, bát ngát, thênh thang'], ['Tả chiều sâu', 'hun hút, thăm thẳm, hoăm hoắm, sâu thẳm']]],
    [5, 'Xếp các từ vào nhóm nghĩa', [['Nói về lòng nhân hậu', 'nhân ái, nhân từ, nhân đức, thương người'], ['Nói về sự trung thực', 'thật thà, ngay thẳng, chân thật, thẳng thắn'], ['Nói về sự dũng cảm', 'gan dạ, can đảm, anh dũng, quả cảm']]],
    [5, 'Xếp các từ vào nhóm: đồng nghĩa với “đẹp”, đồng nghĩa với “to lớn”', [['Đồng nghĩa với “đẹp”', 'xinh đẹp, mĩ lệ, tươi đẹp, xinh tươi'], ['Đồng nghĩa với “to lớn”', 'khổng lồ, vĩ đại, to tướng, đồ sộ']]],
    [5, 'Xếp các từ vào nhóm: đại từ, kết từ', [['Đại từ', 'tôi, chúng ta, họ, nó, mình'], ['Kết từ', 'và, nhưng, của, vì, nên']]],
    [5, 'Xếp các thành ngữ, tục ngữ vào nhóm chủ đề', [['Quê hương', 'Quê cha đất tổ, Chôn rau cắt rốn, Lá rụng về cội'], ['Ý chí, nghị lực', 'Có chí thì nên, Nước chảy đá mòn, Thua keo này bày keo khác'], ['Đoàn kết', 'Đồng cam cộng khổ, Kề vai sát cánh, Chung lưng đấu cật']]],
    [5, 'Xếp các từ vào nhóm: từ chỉ mùi vị, từ chỉ hình dáng', [['Mùi vị', 'thơm phức, ngọt lịm, chua loét, đắng ngắt, mặn chát'], ['Hình dáng', 'tròn xoe, méo mó, thon thả, vuông vức, lênh khênh']]],
  ].map(([g, t, gs]) => ({ g, t, gs: gs.map(([n, ws]) => [n, ws.split(',').map(x => x.trim())]) }));

  /* ---------- 4. Ghép câu với loại: [lớp từ, đề, {loại: [câu, …]}] ---------- */
  const MATCH = [
    [3, 'Ghép câu với kiểu câu', { 'Câu kể': ['Em đang tưới cây ngoài vườn.', 'Ông em năm nay đã bảy mươi tuổi.', 'Lớp em có ba mươi hai bạn.'], 'Câu hỏi': ['Bao giờ lớp mình đi tham quan?', 'Bạn thích đọc truyện gì nhất?', 'Vì sao lá cây lại xanh?'], 'Câu cảm': ['Ôi, cánh đồng hoa đẹp quá!', 'Chà, bạn vẽ giỏi thật!', 'Bánh này thơm quá!'], 'Câu khiến': ['Các em hãy giữ trật tự!', 'Con mang giúp mẹ cái rổ nhé!', 'Đừng hái hoa trong công viên!'] }],
    [4, 'Ghép câu với loại trạng ngữ', { 'Trạng ngữ chỉ thời gian': ['Sáng thứ Hai, cả trường chào cờ.', 'Mùa hè năm ngoái, em được về quê.', 'Đúng tám giờ, buổi lễ bắt đầu.'], 'Trạng ngữ chỉ nơi chốn': ['Trên cành cây, đàn chim hót líu lo.', 'Ở sân trường, các bạn chơi đá cầu.', 'Dưới gốc đa, các cụ ngồi hóng mát.'], 'Trạng ngữ chỉ mục đích': ['Để học giỏi, em chăm chỉ ôn bài.', 'Để giữ gìn vệ sinh, lớp em trực nhật hằng ngày.', 'Để cây mau lớn, ông bón phân cho cây.'], 'Trạng ngữ chỉ nguyên nhân': ['Vì trời mưa, buổi cắm trại phải hoãn lại.', 'Nhờ chăm luyện tập, Nam đã đạt giải.', 'Tại lười học, Tí bị điểm kém.'], 'Trạng ngữ chỉ phương tiện': ['Bằng đôi bàn tay khéo léo, chị đan chiếc khăn len.', 'Bằng xe đạp, em đến trường mỗi ngày.', 'Với chiếc cần câu nhỏ, ông câu được con cá to.'] }],
    [4, 'Ghép câu với biện pháp tu từ', { 'So sánh': ['Lá cờ đỏ thắm như ngọn lửa.', 'Hai má bé tròn như quả táo.', 'Đôi mắt em sáng như sao.'], 'Nhân hóa': ['Cô mây khoác áo trắng dạo chơi.', 'Chú gà trống gọi mặt trời thức dậy.', 'Bác kim đồng hồ nhắc em đi học.'], 'Điệp ngữ': ['Học, học nữa, học mãi.', 'Nhớ con sông, nhớ bến đò, nhớ cây đa đầu làng.', 'Thương bà, thương mẹ, thương em nhỏ.'] }],
    [5, 'Ghép câu ghép với quan hệ giữa các vế', { 'Nguyên nhân – kết quả': ['Vì trời rét đậm nên học sinh được nghỉ học.', 'Do mưa lớn nên nước sông dâng cao.', 'Nhờ chăm bón tốt nên vườn cây sai quả.'], 'Điều kiện – kết quả': ['Nếu ngày mai trời đẹp thì lớp em đi cắm trại.', 'Hễ gió nổi lên thì cánh diều bay cao.', 'Giá em chăm hơn thì em đã đạt điểm tốt.'], 'Tương phản': ['Tuy nhà xa nhưng bạn Lan chưa đi học muộn.', 'Mặc dù trời mưa nhưng mọi người vẫn đến dự.', 'Dù trời đã khuya nhưng bố vẫn miệt mài làm việc.'], 'Tăng tiến': ['Không những Minh học giỏi mà bạn còn chơi thể thao hay.', 'Chẳng những cây cho bóng mát mà cây còn cho quả ngọt.', 'Trời không chỉ mưa to mà gió còn thổi rất mạnh.'] }],
    [5, 'Ghép từ với từ trái nghĩa', { 'cẩu thả': ['cẩn thận'], 'thất bại': ['thành công'], 'hèn nhát': ['dũng cảm'], 'chia rẽ': ['đoàn kết'], 'vội vàng': ['thong thả'], 'thuận lợi': ['khó khăn'], 'hiện đại': ['cổ xưa'], 'giữ gìn': ['phá hoại'] }],
    [5, 'Ghép từ với từ đồng nghĩa', { 'siêng năng': ['cần cù'], 'tổ quốc': ['đất nước'], 'thông minh': ['sáng dạ'], 'mênh mông': ['bao la'], 'yên tĩnh': ['tĩnh lặng'], 'chăm sóc': ['săn sóc'], 'kiên trì': ['bền bỉ'], 'ngăn nắp': ['gọn gàng'] }],
  ].map(([g, t, m]) => ({ g, t, m }));

  return { QUIZ, CHOOSE, GROUP, MATCH };
})();

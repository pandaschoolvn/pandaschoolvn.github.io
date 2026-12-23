/* PandaSchool – BÀI ĐỌC HIỂU THÊM cho Tiếng Việt lớp 1, 2, 4 (23/12/2026). Đoạn văn, câu hỏi, lời giải do PandaSchool tự viết.
   Lớp 2, 4 nối vào RD của tiengviet.js; lớp 1 nối vào TV1.RD (tiengviet1.js).
   Cú pháp: dòng đầu là đoạn văn; mỗi dòng sau: câu hỏi = đáp án | sai | sai | sai >> lời giải (lớp 1 không cần lời giải: DOC.exOf tự trích câu trong bài). */
'use strict';
(() => {
  const parse = src => src.trim().split(/\n\s*\n/).map(b => {
    const [t, ...ls] = b.trim().split('\n').map(x => x.trim());
    return { t, qs: ls.map(l => { const [a, ex] = l.split(' >> '), i = a.indexOf(' = '), [c, ...w] = a.slice(i + 3).split(' | '); return [a.slice(0, i), c, w, ex]; }) };
  });
  const ADD = (g, th, src) => window.TV_DEBUG.RD[g][th].push(...parse(src));
  const ADD1 = (re, src) => TV1.RD.find(([r]) => String(r).includes(re))[1].push(...parse(src).map(p => ({ t: p.t, qs: p.qs.map(q => [q[0], q[1], ...q[2]]) })));

  /* ================= LỚP 1 ================= */
  ADD1('BẠN', `
Hôm nay lớp Mai có bạn mới. Bạn tên là Tú. Mai rủ Tú ngồi cùng bàn. Hai bạn cùng đọc sách.
Bạn mới tên là gì? = Tú | Mai | Nam | Hà
Mai rủ Tú làm gì? = Ngồi cùng bàn | Đi chợ | Đá bóng | Ăn kem
Hai bạn cùng làm gì? = Đọc sách | Vẽ tranh | Tập hát | Nhảy dây

Hà bị ngã ở sân. Minh chạy lại đỡ bạn dậy. Minh phủi bụi trên áo cho Hà. Hà cười: “Mình hết đau rồi!”.
Ai bị ngã? = Hà | Minh | Cô giáo | Mẹ
Minh đã làm gì? = Đỡ bạn dậy | Cười bạn | Bỏ đi | Gọi bố
Hà nói gì với Minh? = Mình hết đau rồi! | Mình đau lắm! | Mình đi về nhé! | Mình đói rồi!

Nga có hộp bút màu mới. Bi không có bút màu đỏ. Nga cho Bi mượn bút. Bi tô bông hoa đỏ tươi.
Nga có gì mới? = Hộp bút màu | Cặp sách | Cái mũ | Đôi giày
Bi cần bút màu gì? = Màu đỏ | Màu xanh | Màu vàng | Màu tím
Bi tô gì? = Bông hoa | Con cá | Ngôi nhà | Quả bóng`);
  ADD1('GIA ĐÌNH', `
Bố của An là thợ mộc. Bố đóng cho An cái bàn nhỏ. An ngồi học ở bàn mới. An thích lắm.
Bố của An làm nghề gì? = Thợ mộc | Bác sĩ | Lái xe | Thợ xây
Bố đóng cho An cái gì? = Cái bàn | Cái tủ | Cái giường | Cái ghế
An làm gì ở bàn mới? = Ngồi học | Ngủ | Ăn cơm | Xếp hình

Em bé của Lan mới ba tháng tuổi. Bé có má hồng. Khi bé khóc, Lan hát ru cho bé nghe. Bé nín và ngủ ngon.
Em bé mấy tháng tuổi? = Ba tháng | Một tháng | Năm tháng | Mười tháng
Má của bé thế nào? = Hồng | Đen | Tím | Xanh
Khi bé khóc, Lan làm gì? = Hát ru | Bật ti vi | Đi chơi | Gọi bạn

Chủ nhật, cả nhà dọn dẹp. Bố lau cửa sổ. Mẹ giặt rèm. Sơn xếp lại đồ chơi. Nhà cửa sạch bong.
Cả nhà dọn dẹp vào ngày nào? = Chủ nhật | Thứ hai | Thứ tư | Thứ sáu
Ai lau cửa sổ? = Bố | Mẹ | Sơn | Bà
Sơn làm gì? = Xếp lại đồ chơi | Giặt rèm | Lau cửa sổ | Nấu cơm`);
  ADD1('TRƯỜNG', `
Giờ vẽ, cả lớp vẽ ngôi trường. Hoa vẽ lá cờ trên nóc. Kiên vẽ hàng cây xanh. Cô treo tranh lên tường.
Cả lớp vẽ gì? = Ngôi trường | Con mèo | Mặt trăng | Bó hoa
Hoa vẽ gì trên nóc? = Lá cờ | Con chim | Cái cây | Đám mây
Cô treo tranh ở đâu? = Trên tường | Trên cây | Ngoài cổng | Dưới bàn

Thư viện của trường có nhiều sách. Các bạn vào đọc rất trật tự. Đọc xong, ai cũng cất sách về chỗ cũ.
Thư viện có nhiều gì? = Sách | Bánh | Đồ chơi | Hoa
Các bạn đọc sách thế nào? = Rất trật tự | Rất ồn ào | Vừa đọc vừa chạy | Vừa đọc vừa ăn
Đọc xong, các bạn làm gì? = Cất sách về chỗ cũ | Mang sách về nhà | Để sách dưới đất | Xé sách

Lớp Bảo trồng một luống rau. Sáng nào các bạn cũng tưới nước. Rau lên xanh tốt. Cô nấu canh cho cả lớp ăn.
Lớp Bảo trồng gì? = Rau | Hoa hồng | Lúa | Dừa
Các bạn tưới nước khi nào? = Buổi sáng | Buổi trưa | Buổi tối | Nửa đêm
Cô nấu món gì? = Canh | Cháo | Phở | Chè`);
  ADD1('CẦN BIẾT', `
Sáng và tối, bé đánh răng thật kĩ. Bé đánh cả mặt trong và mặt ngoài. Răng bé trắng và chắc.
Bé đánh răng khi nào? = Sáng và tối | Chỉ buổi trưa | Khi đi học | Khi trời mưa
Răng bé thế nào? = Trắng và chắc | Đen và sâu | Vàng | Lung lay
Bé đánh răng thế nào? = Thật kĩ | Thật nhanh | Qua loa | Thật ồn

Ra nắng, em nhớ đội mũ. Trời mưa, em nhớ mặc áo mưa. Như thế em sẽ không bị ốm.
Ra nắng, em cần làm gì? = Đội mũ | Đi chân đất | Mặc áo mưa | Cởi áo
Khi nào em mặc áo mưa? = Trời mưa | Trời nắng | Buổi tối | Khi ngủ
Làm như thế để làm gì? = Không bị ốm | Đi nhanh hơn | Cao hơn | Vui hơn

Ở siêu thị, Tí bị lạc mẹ. Tí không chạy lung tung. Tí nhờ cô bán hàng gọi mẹ giúp. Mẹ đến ngay.
Tí bị lạc ở đâu? = Ở siêu thị | Ở trường | Ở công viên | Ở bến xe
Tí nhờ ai giúp? = Cô bán hàng | Chú lái xe | Bạn nhỏ | Bà cụ
Tí đã <b>không</b> làm gì? = Chạy lung tung | Nhờ người giúp | Chờ mẹ | Gọi mẹ`);
  ADD1('CUỘC SỐNG', `
Quạ khát nước. Bình có ít nước ở đáy. Quạ thả sỏi vào bình. Nước dâng lên, quạ uống được.
Quạ bị làm sao? = Khát nước | Đói | Buồn ngủ | Đau cánh
Quạ thả gì vào bình? = Sỏi | Lá | Cát | Hoa
Vì sao quạ uống được nước? = Vì nước dâng lên | Vì trời mưa | Vì bình vỡ | Vì có bạn giúp

Gà con và vịt con đi chơi. Gà con rơi xuống ao. Vịt con bơi ra, cõng bạn vào bờ. Từ đó hai bạn càng thân nhau.
Ai rơi xuống ao? = Gà con | Vịt con | Mèo con | Cả hai bạn
Vịt con làm gì? = Cõng bạn vào bờ | Đứng khóc | Chạy về nhà | Gọi mẹ
Từ đó hai bạn thế nào? = Càng thân nhau | Giận nhau | Không chơi nữa | Xa nhau

Gấu con làm vỡ lọ hoa. Gấu nói thật với mẹ và xin lỗi. Mẹ không mắng. Mẹ khen gấu dũng cảm.
Gấu con làm vỡ gì? = Lọ hoa | Cái bát | Cái cốc | Cái gương
Gấu nói gì với mẹ? = Nói thật và xin lỗi | Nói là mèo làm vỡ | Không nói gì | Đòi quà
Mẹ khen gấu thế nào? = Dũng cảm | Xinh đẹp | Khỏe mạnh | Nhanh nhẹn`);
  ADD1('THIÊN NHIÊN', `
Đêm hè, đom đóm bay ra. Chúng mang những chiếc đèn nhỏ. Cả khu vườn lấp lánh như có sao.
Đom đóm bay ra khi nào? = Đêm hè | Buổi trưa | Sáng sớm | Mùa đông
Đom đóm mang gì? = Những chiếc đèn nhỏ | Những bông hoa | Những chiếc lá | Những hạt mưa
Khu vườn thế nào? = Lấp lánh | Tối om | Vắng vẻ | Ngập nước

Ong bay từ hoa này sang hoa khác. Ong lấy mật mang về tổ. Mật ong ngọt và thơm.
Ong bay đi đâu? = Từ hoa này sang hoa khác | Lên mây | Xuống ao | Vào nhà
Ong lấy gì? = Mật | Lá | Nước | Quả
Mật ong thế nào? = Ngọt và thơm | Chua | Đắng | Mặn

Con sóc có cái đuôi xù. Sóc leo cây rất nhanh. Mùa thu, sóc nhặt hạt dẻ để dành cho mùa đông.
Đuôi sóc thế nào? = Xù | Cụt | Trơn | Ngắn tũn
Sóc leo cây thế nào? = Rất nhanh | Rất chậm | Không leo được | Hay ngã
Sóc để dành gì? = Hạt dẻ | Cà rốt | Cá | Mật ong`);
  ADD1('TRONG MẮT EM', `
Bà mặt trăng tròn vành vạnh. Bé ngồi bên thềm ngắm trăng. Gió mát thổi qua. Bé ước được lên cung trăng chơi.
Trăng có hình gì? = Tròn vành vạnh | Vuông | Dài | Hình ngôi sao
Bé ngồi ở đâu ngắm trăng? = Bên thềm | Trên mái nhà | Trong bếp | Dưới ao
Bé ước điều gì? = Lên cung trăng chơi | Được đi biển | Có búp bê | Được ăn kem

Ngoài đồng, lúa chín vàng. Các bác nông dân gặt lúa. Đàn cò trắng bay trên cao. Bé vẽ tất cả vào tranh.
Lúa chín có màu gì? = Vàng | Xanh | Đỏ | Trắng
Ai gặt lúa? = Các bác nông dân | Các bạn nhỏ | Các chú công an | Đàn cò
Đàn cò có màu gì? = Trắng | Đen | Nâu | Vàng

Cún con của bé tên là Mực. Mực có bộ lông đen. Bé đi học về, Mực chạy ra vẫy đuôi mừng.
Cún con tên là gì? = Mực | Vàng | Bông | Đốm
Lông của Mực màu gì? = Đen | Trắng | Vàng | Nâu
Bé về, Mực làm gì? = Vẫy đuôi mừng | Nằm ngủ | Trốn đi | Ăn cơm`);
  ADD1('ĐẤT NƯỚC', `
Quê nội của Vân ở gần biển. Ông làm nghề đánh cá. Sáng sớm, thuyền của ông về bến đầy tôm cá.
Quê nội của Vân ở đâu? = Gần biển | Trên núi | Giữa phố | Trong rừng
Ông làm nghề gì? = Đánh cá | Trồng lúa | Dạy học | Lái tàu
Thuyền về bến lúc nào? = Sáng sớm | Giữa trưa | Buổi tối | Nửa đêm

Ngày Tết, phố treo cờ đỏ. Mẹ gói bánh chưng. Bé mặc áo dài đi chúc Tết ông bà.
Ngày Tết, phố treo gì? = Cờ đỏ | Rèm xanh | Bóng bay | Áo mưa
Mẹ gói bánh gì? = Bánh chưng | Bánh mì | Bánh rán | Bánh kem
Bé đi đâu? = Chúc Tết ông bà | Đi bơi | Đi học | Đi câu cá

Lá cờ Tổ quốc có nền đỏ, ở giữa có ngôi sao vàng. Sáng thứ hai, em đứng nghiêm chào cờ.
Nền lá cờ màu gì? = Đỏ | Vàng | Xanh | Trắng
Ở giữa lá cờ có gì? = Ngôi sao vàng | Mặt trăng | Bông hoa | Con chim
Khi chào cờ, em đứng thế nào? = Đứng nghiêm | Vừa đứng vừa nói | Chạy nhảy | Ngồi xuống`);

  /* ================= LỚP 2 ================= */
  ADD(2, 'lonlen', `
Tối nay, Na tự soạn sách vở cho ngày mai. Na xem thời khóa biểu rồi xếp từng quyển vào cặp. Xếp xong, Na kiểm tra lại một lần nữa. Suýt nữa thì Na quên hộp bút! Mẹ đứng ngoài cửa mỉm cười. Mẹ biết con gái mình đã lớn thật rồi.
Na làm gì vào buổi tối? = Tự soạn sách vở | Xem ti vi | Chơi xếp hình | Giúp mẹ nấu cơm >> Câu đầu bài cho biết: “Tối nay, Na tự soạn sách vở cho ngày mai.”
Na xem gì để biết cần mang sách nào? = Thời khóa biểu | Quyển lịch | Đồng hồ | Sổ của mẹ >> Trong bài có câu: “Na xem thời khóa biểu rồi xếp từng quyển vào cặp.”
Nhờ đâu Na không quên hộp bút? = Nhờ kiểm tra lại một lần nữa | Nhờ mẹ nhắc | Nhờ bạn gọi | Nhờ bố xếp giúp >> Xếp xong Na kiểm tra lại nên mới thấy thiếu hộp bút.
Từ nào chỉ hoạt động? = xếp | cặp | hộp bút | lớn >> “xếp” là việc Na làm. “cặp”, “hộp bút” chỉ sự vật; “lớn” chỉ đặc điểm.

Sáng thứ bảy, bố dạy Tuấn đi xe đạp hai bánh. Lúc đầu, xe cứ nghiêng bên này, ngả bên kia. Tuấn ngã một cái, đầu gối hơi rát. Tuấn phủi quần, đứng dậy đạp tiếp. Đến trưa, Tuấn đã đi được một vòng quanh sân mà không cần bố giữ. Bố giơ ngón tay cái lên khen con.
Bố dạy Tuấn làm gì? = Đi xe đạp | Bơi | Đá bóng | Thả diều >> Câu đầu bài: “bố dạy Tuấn đi xe đạp hai bánh”.
Bị ngã, Tuấn làm gì? = Đứng dậy đạp tiếp | Khóc và bỏ về | Gọi mẹ | Đổi xe khác >> Trong bài có câu: “Tuấn phủi quần, đứng dậy đạp tiếp.”
Đến trưa, Tuấn làm được gì? = Đi một vòng quanh sân, không cần bố giữ | Đi ra tận chợ | Đi xe chở bố | Vẫn chưa đi được >> Bài viết Tuấn “đã đi được một vòng quanh sân mà không cần bố giữ”.
Tuấn là bạn nhỏ thế nào? = Kiên trì | Nhút nhát | Lười biếng | Hay quên >> Ngã đau mà Tuấn vẫn tập tiếp, đó là kiên trì.

Hồi lớp Một, Hiền rất ngại nói trước lớp. Mỗi lần cô gọi, giọng Hiền bé như tiếng muỗi. Mùa hè, tối nào Hiền cũng đọc truyện cho bà nghe. Bà bảo: “Cháu đọc to lên, bà mới nghe rõ.”. Hôm nay, cô mời Hiền đọc bài. Hiền đọc to, rõ ràng. Cả lớp vỗ tay thật giòn.
Hồi lớp Một, Hiền thế nào? = Ngại nói trước lớp | Hay nói chuyện riêng | Đọc rất to | Hay đi muộn >> Câu đầu bài: “Hồi lớp Một, Hiền rất ngại nói trước lớp.”
Giọng Hiền được so sánh với gì? = Tiếng muỗi | Tiếng chuông | Tiếng chim | Tiếng trống >> Trong bài có câu: “giọng Hiền bé như tiếng muỗi”.
Mùa hè, Hiền làm gì mỗi tối? = Đọc truyện cho bà nghe | Hát cho bà nghe | Xem phim với bà | Tập viết chữ >> Trong bài có câu: “tối nào Hiền cũng đọc truyện cho bà nghe”.
Vì sao cả lớp vỗ tay? = Vì Hiền đọc to, rõ ràng | Vì Hiền hát hay | Vì sắp nghỉ hè | Vì cô kể chuyện >> Các bạn khen Hiền đã đọc “to, rõ ràng”, tiến bộ hơn trước.`);

  ADD(2, 'dihoc', `
Trên giá sách của lớp có một cuốn truyện bị rách bìa. Các bạn ít khi mượn nó. Giờ ra chơi, Thư lấy băng dính dán lại từng trang. Thư còn vẽ một chiếc bìa mới có hình chú thỏ. Từ hôm đó, cuốn truyện được mượn suốt. Thư thấy vui như vừa giúp được một người bạn.
Cuốn truyện bị làm sao? = Rách bìa | Ướt nước | Mất chữ | Bị vẽ bẩn >> Câu đầu bài: “Trên giá sách của lớp có một cuốn truyện bị rách bìa.”
Thư vẽ gì trên bìa mới? = Hình chú thỏ | Hình bông hoa | Hình ngôi nhà | Hình chú mèo >> Trong bài có câu: “Thư còn vẽ một chiếc bìa mới có hình chú thỏ.”
Từ hôm đó, cuốn truyện thế nào? = Được mượn suốt | Bị bỏ quên | Bị rách thêm | Được cất vào tủ >> Bài viết: “Từ hôm đó, cuốn truyện được mượn suốt.”
Việc làm của Thư cho thấy điều gì? = Thư biết giữ gìn sách | Thư thích xé giấy | Thư không thích đọc sách | Thư muốn mang sách về >> Thư dán lại sách, làm bìa mới để các bạn cùng đọc.

Lớp em có góc thiên nhiên nhỏ bên cửa sổ. Mỗi tổ trồng một chậu cây. Tổ Một trồng hành, tổ Hai trồng hoa mười giờ, tổ Ba trồng đậu xanh. Hằng ngày, chúng em thay nhau tưới nước. Sáng nay, hạt đậu của tổ Ba nảy hai chiếc lá non bé xíu. Cả lớp xúm lại xem, ai cũng reo lên thích thú.
Góc thiên nhiên của lớp ở đâu? = Bên cửa sổ | Ngoài sân | Trên bàn cô giáo | Ở hành lang >> Câu đầu bài: “Lớp em có góc thiên nhiên nhỏ bên cửa sổ.”
Tổ Hai trồng cây gì? = Hoa mười giờ | Hành | Đậu xanh | Hoa hồng >> Bài kể: tổ Một trồng hành, tổ Hai trồng hoa mười giờ, tổ Ba trồng đậu xanh.
Vì sao cả lớp reo lên? = Vì hạt đậu nảy lá non | Vì hoa nở | Vì được nghỉ học | Vì cây bị héo >> Hạt đậu của tổ Ba vừa “nảy hai chiếc lá non bé xíu”.
Từ nào chỉ đặc điểm? = bé xíu | tưới | chậu cây | reo >> “bé xíu” tả chiếc lá non. “tưới”, “reo” chỉ hoạt động; “chậu cây” chỉ sự vật.

Bác Tâm là bác bảo vệ của trường em. Sáng nào bác cũng mở cổng từ rất sớm. Bác nhớ tên gần hết học sinh trong trường. Hôm trời mưa to, bác cầm ô che cho từng bạn từ cổng vào lớp. Áo bác ướt hết một bên vai. Chúng em khoanh tay nói: “Chúng cháu cảm ơn bác ạ!”.
Bác Tâm làm công việc gì? = Bảo vệ của trường | Dạy học | Nấu ăn | Lái xe >> Câu đầu bài: “Bác Tâm là bác bảo vệ của trường em.”
Hôm trời mưa, bác làm gì? = Che ô cho từng bạn vào lớp | Ngồi trong phòng | Đóng cổng trường | Gọi bố mẹ đến đón >> Trong bài có câu: “bác cầm ô che cho từng bạn từ cổng vào lớp”.
Vì sao áo bác ướt một bên vai? = Vì bác nhường ô che cho các bạn | Vì bác quên mang ô | Vì ô bị rách | Vì bác đi tưới cây >> Bác nghiêng ô che cho các bạn nên vai bác bị ướt.
Các bạn nói lời gì với bác? = Lời cảm ơn | Lời xin lỗi | Lời chúc mừng | Lời tạm biệt >> Các bạn nói: “Chúng cháu cảm ơn bác ạ!”.`);

  ADD(2, 'tuoitho', `
Chiều mưa, không ra sân được, ba chị em chơi trò bán hàng. Chị Thu làm người bán. Lá mít là tiền, còn sỏi là kẹo. Bé Bo mua một lúc năm cái kẹo mà chỉ trả một chiếc lá. Chị Thu bật cười: “Khách ơi, thiếu tiền rồi!”. Bé Bo chạy đi tìm thêm lá. Ngoài trời mưa vẫn rơi, trong nhà rộn tiếng cười.
Ba chị em chơi trò gì? = Trò bán hàng | Trò trốn tìm | Trò kéo co | Trò cô giáo >> Câu đầu bài: “ba chị em chơi trò bán hàng”.
Trong trò chơi, vật gì dùng làm tiền? = Lá mít | Sỏi | Giấy | Kẹo >> Trong bài có câu: “Lá mít là tiền, còn sỏi là kẹo.”
Vì sao chị Thu bật cười? = Vì bé Bo trả thiếu tiền | Vì bé Bo bị ngã | Vì trời tạnh mưa | Vì hết kẹo >> Bé Bo mua năm cái kẹo mà “chỉ trả một chiếc lá”.
Không khí trong nhà thế nào? = Rất vui | Buồn | Im lặng | Lạnh lẽo >> Câu cuối bài: “trong nhà rộn tiếng cười”.

Ông nội vót tre làm cho Đức một con diều. Đức dán giấy đỏ, gắn thêm cái đuôi thật dài. Chiều đến, hai ông cháu mang diều ra đê. Gió thổi mạnh, diều bay vút lên cao, chỉ còn bé như chiếc lá. Đức giữ chặt cuộn dây, mắt không rời con diều. Đức nói: “Ông ơi, diều chạm vào mây rồi!”.
Ai làm con diều cho Đức? = Ông nội | Bố | Anh trai | Bà ngoại >> Câu đầu bài: “Ông nội vót tre làm cho Đức một con diều.”
Hai ông cháu thả diều ở đâu? = Ở ngoài đê | Ở sân trường | Ở bãi biển | Trên mái nhà >> Trong bài có câu: “hai ông cháu mang diều ra đê”.
Khi bay cao, con diều được so sánh với gì? = Chiếc lá | Đám mây | Con chim | Bông hoa >> Bài viết: diều “chỉ còn bé như chiếc lá”.
Câu nói của Đức cho thấy bạn cảm thấy thế nào? = Rất thích thú | Rất lo lắng | Mệt mỏi | Buồn chán >> Đức reo với ông rằng diều đã “chạm vào mây”, bạn đang rất vui.

Búp bê của Yến bị đứt một cánh tay. Yến buồn, để búp bê vào hộp. Chị Hạnh lấy kim chỉ, khâu lại cánh tay cho búp bê. Chị còn may thêm một chiếc váy hoa. Yến ôm búp bê, thơm chị một cái thật kêu. Tối đó, Yến cho búp bê nằm giữa, hai chị em nằm hai bên.
Búp bê của Yến bị làm sao? = Đứt một cánh tay | Rách váy | Mất tóc | Bị ướt >> Câu đầu bài: “Búp bê của Yến bị đứt một cánh tay.”
Ai sửa búp bê cho Yến? = Chị Hạnh | Mẹ | Bà | Cô giáo >> Trong bài có câu: “Chị Hạnh lấy kim chỉ, khâu lại cánh tay cho búp bê.”
Chị còn làm gì cho búp bê? = May một chiếc váy hoa | Tết tóc | Mua đôi giày | Làm một chiếc giường >> Bài viết: “Chị còn may thêm một chiếc váy hoa.”
Yến làm gì để tỏ lòng biết ơn chị? = Thơm chị một cái | Cho chị cái kẹo | Vẽ tranh tặng chị | Hát cho chị nghe >> Trong bài có câu: “Yến ôm búp bê, thơm chị một cái thật kêu.”`);

  ADD(2, 'giadinh', `
Bố đi công tác xa đã một tuần. Tối nào bé Ngân cũng gọi điện kể chuyện ở lớp cho bố nghe. Hôm nay, Ngân vẽ một bức tranh cả nhà đứng dưới gốc cây. Ngân vẽ bố to nhất. Mẹ hỏi: “Sao con vẽ bố to thế?”. Ngân đáp: “Vì con nhớ bố nhất ạ!”.
Bố của Ngân đi đâu? = Đi công tác xa | Đi chợ | Đi thăm ông bà | Đi câu cá >> Câu đầu bài: “Bố đi công tác xa đã một tuần.”
Tối nào Ngân cũng làm gì? = Gọi điện kể chuyện cho bố | Viết thư cho bố | Xem ti vi | Ngủ sớm >> Trong bài có câu: “Tối nào bé Ngân cũng gọi điện kể chuyện ở lớp cho bố nghe.”
Vì sao Ngân vẽ bố to nhất? = Vì Ngân nhớ bố nhất | Vì bố cao nhất | Vì giấy còn thừa | Vì mẹ bảo thế >> Ngân trả lời mẹ: “Vì con nhớ bố nhất ạ!”.
Câu “Sao con vẽ bố to thế?” là câu dùng để làm gì? = Để hỏi | Để kể | Để chào | Để cảm ơn >> Cuối câu có dấu chấm hỏi, mẹ muốn biết lí do.

Hai anh em Quân và Quyên có một quả cam. Quân bóc vỏ rồi chia đôi. Một nửa to, một nửa nhỏ. Quân đưa nửa to cho em. Quyên lắc đầu: “Anh học bài mệt, anh ăn nửa to đi!”. Cuối cùng, hai anh em tách ra từng múi, mỗi người một múi cho đến hết. Mẹ nhìn hai con, lòng ấm áp lạ thường.
Hai anh em có quả gì? = Quả cam | Quả táo | Quả chuối | Quả ổi >> Câu đầu bài: “Hai anh em Quân và Quyên có một quả cam.”
Quân đưa cho em phần nào? = Nửa to | Nửa nhỏ | Cả quả | Vỏ cam >> Trong bài có câu: “Quân đưa nửa to cho em.”
Cuối cùng, hai anh em ăn cam thế nào? = Mỗi người một múi cho đến hết | Em ăn hết | Anh ăn hết | Để phần mẹ cả quả >> Bài viết: “hai anh em tách ra từng múi, mỗi người một múi cho đến hết”.
Câu chuyện khen điều gì? = Anh em biết nhường nhịn nhau | Quả cam rất ngon | Quân học giỏi | Mẹ khéo tay >> Anh nhường em, em lại nhường anh.

Bà nội trồng một giàn mướp sau nhà. Mùa hè, hoa mướp nở vàng rực, ong bướm bay rộn ràng. Sáng sáng, Trang theo bà ra hái mướp. Bà nấu canh mướp với tép, cả nhà ai cũng khen ngọt mát. Trang bảo: “Bao giờ lớn, cháu cũng trồng giàn mướp như bà.”. Bà cười móm mém.
Bà nội trồng gì sau nhà? = Giàn mướp | Luống rau cải | Cây ổi | Vườn hoa hồng >> Câu đầu bài: “Bà nội trồng một giàn mướp sau nhà.”
Hoa mướp có màu gì? = Vàng rực | Trắng tinh | Tím biếc | Đỏ tươi >> Trong bài có câu: “hoa mướp nở vàng rực”.
Bà nấu mướp với gì? = Tép | Thịt gà | Cá | Trứng >> Trong bài có câu: “Bà nấu canh mướp với tép”.
Trang mong ước điều gì khi lớn lên? = Trồng giàn mướp như bà | Nấu ăn ở nhà hàng | Đi học xa | Nuôi ong lấy mật >> Trang nói: “cháu cũng trồng giàn mướp như bà”.`);

  ADD(2, 'vedep', `
Mùa hè đến rồi! Tiếng ve gọi nhau râm ran trên những cành phượng. Hoa phượng nở đỏ rực một góc trời. Buổi trưa, nắng vàng như mật. Buổi chiều, gió nồm thổi mát rượi, trẻ con ùa ra bãi cỏ thả diều. Em thích mùa hè vì được về quê tắm sông với các anh chị.
Bài văn tả mùa nào? = Mùa hè | Mùa xuân | Mùa thu | Mùa đông >> Câu đầu bài báo ngay: “Mùa hè đến rồi!”.
Nắng buổi trưa được so sánh với gì? = Mật | Lửa | Hoa phượng | Gió >> Trong bài có câu: “nắng vàng như mật”.
Buổi chiều, trẻ con làm gì? = Thả diều | Bắt ve | Tắm biển | Trồng cây >> Trong bài có câu: “trẻ con ùa ra bãi cỏ thả diều”.
Vì sao bạn nhỏ thích mùa hè? = Vì được về quê tắm sông | Vì được ăn kem | Vì được đi học | Vì có hoa đào >> Câu cuối bài nêu lí do: “vì được về quê tắm sông với các anh chị”.

Sau cơn mưa rào, chiếc lá sen giữ lại một giọt nước tròn xoe. Giọt nước trong veo như viên ngọc. Khi gió thổi, nó lăn qua lăn lại mà không làm ướt lá. Một chú ếch con nhảy lên. Lá sen nghiêng đi, giọt nước lăn tõm xuống hồ. Những vòng sóng nhỏ lan ra, lan ra mãi.
Giọt nước đọng ở đâu? = Trên lá sen | Trên bông hoa | Trên mái nhà | Trên lá tre >> Câu đầu bài: “chiếc lá sen giữ lại một giọt nước tròn xoe”.
Giọt nước được so sánh với gì? = Viên ngọc | Quả bóng | Ngôi sao | Hạt đậu >> Trong bài có câu: “Giọt nước trong veo như viên ngọc.”
Vì sao giọt nước rơi xuống hồ? = Vì ếch nhảy lên làm lá nghiêng | Vì trời nắng to | Vì lá bị rách | Vì gió ngừng thổi >> Ếch con nhảy lên, “lá sen nghiêng đi” nên giọt nước lăn xuống.
Từ nào chỉ đặc điểm của giọt nước? = tròn xoe | nhảy | hồ | lăn >> “tròn xoe” tả hình dáng giọt nước. “nhảy”, “lăn” chỉ hoạt động; “hồ” chỉ sự vật.

Đêm xuống, cánh đồng như một dàn nhạc. Dế kéo đàn ri ri. Ếch đánh trống ộp ộp. Lá lúa rì rào hát theo. Trăng ngồi trên ngọn tre lắng nghe. Bé Lam nằm trong nhà, mở cửa sổ để nghe cho rõ. Bản nhạc của đồng quê ru bé ngủ lúc nào không hay.
Cánh đồng ban đêm được so sánh với gì? = Một dàn nhạc | Một tấm thảm | Một dòng sông | Một bầu trời >> Câu đầu bài: “cánh đồng như một dàn nhạc”.
Trong bài, ai đánh trống? = Ếch | Dế | Trăng | Lá lúa >> Trong bài có câu: “Ếch đánh trống ộp ộp.”
Bé Lam làm gì để nghe rõ? = Mở cửa sổ | Ra đồng | Bật đèn | Trèo lên cây >> Trong bài có câu: “Bé Lam nằm trong nhà, mở cửa sổ để nghe cho rõ.”
Từ nào chỉ âm thanh? = ri ri | ngọn tre | cửa sổ | nằm >> “ri ri” là tiếng của dế.`);

  ADD(2, 'hanhtinh', `
Đi biển, Khôi thấy một chú rùa con bị mắc trong túi ni lông. Khôi gọi bố. Hai bố con nhẹ nhàng gỡ chiếc túi ra rồi thả rùa về biển. Rùa con bơi một vòng như chào tạm biệt. Chiều hôm ấy, Khôi đi dọc bãi cát, nhặt được cả một bao rác. Khôi nói: “Biển sạch thì rùa mới vui.”.
Chú rùa con bị làm sao? = Mắc trong túi ni lông | Bị thương ở chân | Bị sóng đánh | Lạc trong rừng >> Câu đầu bài: “Khôi thấy một chú rùa con bị mắc trong túi ni lông.”
Hai bố con làm gì? = Gỡ túi rồi thả rùa về biển | Mang rùa về nuôi | Chụp ảnh rùa | Bỏ đi >> Trong bài có câu: “Hai bố con nhẹ nhàng gỡ chiếc túi ra rồi thả rùa về biển.”
Vì sao Khôi nhặt rác trên bãi biển? = Để biển sạch, rùa được vui | Để lấy tiền | Vì bố bắt làm | Để tìm vỏ sò >> Khôi nói: “Biển sạch thì rùa mới vui.”.
Bài đọc nhắc em điều gì? = Không vứt rác ra biển | Không đi tắm biển | Không chơi với rùa | Nên nuôi rùa ở nhà >> Rác làm hại các con vật ở biển.

Hạt bưởi nằm im dưới lòng đất. Mưa xuân gõ nhẹ: “Dậy đi, bạn ơi!”. Hạt bưởi cựa mình rồi nhú lên một mầm xanh. Nắng sưởi ấm cho mầm. Gió kể chuyện cho mầm nghe. Ngày qua ngày, mầm lớn thành cây. Mấy năm sau, cây bưởi nở hoa trắng, thơm cả khu vườn.
Ai gọi hạt bưởi dậy? = Mưa xuân | Nắng | Gió | Ong >> Trong bài có câu: “Mưa xuân gõ nhẹ: “Dậy đi, bạn ơi!”.”
Nắng làm gì cho mầm cây? = Sưởi ấm | Kể chuyện | Tưới nước | Hát ru >> Trong bài có câu: “Nắng sưởi ấm cho mầm.”
Hoa bưởi có màu gì? = Trắng | Vàng | Đỏ | Tím >> Câu cuối bài: “cây bưởi nở hoa trắng”.
Cây bưởi lớn lên nhờ những gì? = Đất, mưa, nắng, gió | Chỉ nhờ mưa | Chỉ nhờ người trồng | Nhờ ong bướm >> Hạt nằm trong đất, được mưa gọi, nắng sưởi, gió kể chuyện.

Trên cành ổi có một tổ chim sâu. Trong tổ, ba chú chim non há mỏ đòi ăn. Chim mẹ bay đi bay về suốt cả buổi sáng. Mỗi lần về, chim mẹ mang theo một con sâu nhỏ. Bé Phương muốn trèo lên xem. Ông bảo: “Cháu đứng xa thôi kẻo chim mẹ sợ, bỏ tổ đấy.”. Phương gật đầu, đứng dưới gốc cây nhìn lên.
Tổ chim ở đâu? = Trên cành ổi | Trên mái nhà | Trong bụi tre | Trên cây bàng >> Câu đầu bài: “Trên cành ổi có một tổ chim sâu.”
Trong tổ có mấy chú chim non? = Ba | Hai | Bốn | Năm >> Trong bài có câu: “ba chú chim non há mỏ đòi ăn”.
Chim mẹ mang gì về cho con? = Sâu nhỏ | Hạt thóc | Quả ổi | Cỏ khô >> Trong bài có câu: “chim mẹ mang theo một con sâu nhỏ”.
Vì sao ông bảo Phương đứng xa? = Vì sợ chim mẹ bỏ tổ | Vì sợ Phương bị ướt | Vì cây ổi có sâu | Vì đến giờ ăn cơm >> Ông dặn: “kẻo chim mẹ sợ, bỏ tổ đấy”.`);

  ADD(2, 'giaotiep', `
Ông ngoại ở quê không biết dùng điện thoại mới. Cuối tuần, My về dạy ông gọi hình. My chỉ từng nút thật chậm. Ông bấm nhầm mấy lần, hai ông cháu cười vang. Tối chủ nhật, chuông điện thoại nhà My reo. Trên màn hình là gương mặt tươi cười của ông: “Ông gọi được rồi này!”.
My dạy ông làm gì? = Gọi hình bằng điện thoại | Đi xe máy | Đánh máy tính | Chụp ảnh >> Trong bài có câu: “My về dạy ông gọi hình.”
My dạy ông thế nào? = Chỉ từng nút thật chậm | Nói thật nhanh | Cáu gắt | Làm hộ ông >> Trong bài có câu: “My chỉ từng nút thật chậm.”
Tối chủ nhật, ai gọi cho nhà My? = Ông ngoại | Bà nội | Cô giáo | Bạn My >> Trên màn hình “là gương mặt tươi cười của ông”.
Câu “Ông gọi được rồi này!” cho thấy ông thế nào? = Rất vui | Rất buồn | Lo lắng | Mệt mỏi >> Ông khoe với cháu vì đã tự làm được.

Trên xe buýt, một bà cụ bước lên tay xách túi nặng. Bin đứng dậy, khoanh tay: “Cháu mời bà ngồi ạ!”. Bà cụ mỉm cười: “Cảm ơn cháu, cháu ngoan quá!”. Chú lái xe nhìn qua gương, gật đầu khen. Bin đứng bám vào tay vịn, thấy đoạn đường về nhà hôm nay sao mà ngắn thế.
Bà cụ lên xe mang theo gì? = Túi nặng | Con gà | Chiếc ô | Bó hoa >> Câu đầu bài: “một bà cụ bước lên tay xách túi nặng”.
Bin làm gì? = Nhường ghế cho bà cụ | Xách túi xuống xe | Giả vờ ngủ | Đổi chỗ với bạn >> Bin đứng dậy và nói: “Cháu mời bà ngồi ạ!”.
Bà cụ nói lời gì với Bin? = Lời cảm ơn | Lời xin lỗi | Lời chào | Lời mời >> Bà nói: “Cảm ơn cháu, cháu ngoan quá!”.
Vì sao Bin thấy đường về ngắn lại? = Vì Bin vui khi làm việc tốt | Vì xe chạy rất nhanh | Vì Bin ngủ quên | Vì nhà Bin rất gần >> Lòng vui nên Bin không thấy đường dài.

Ngày xưa, muốn gửi thư đi xa, người ta phải nhờ ngựa chạy nhiều ngày. Sau này có tàu hỏa, máy bay, thư đi nhanh hơn. Bây giờ, chỉ cần bấm nút, thư điện tử đến nơi trong nháy mắt. Dù vậy, bà nội vẫn thích những lá thư viết tay của Mai. Bà bảo đọc nét chữ của cháu, bà thấy như cháu đang ở bên.
Ngày xưa, người ta gửi thư bằng cách nào? = Nhờ ngựa chạy | Bằng máy bay | Bằng máy tính | Bằng điện thoại >> Câu đầu bài: “người ta phải nhờ ngựa chạy nhiều ngày”.
Loại thư nào đến nơi trong nháy mắt? = Thư điện tử | Thư tay | Thư gửi tàu hỏa | Thư gửi máy bay >> Trong bài có câu: “thư điện tử đến nơi trong nháy mắt”.
“Trong nháy mắt” nghĩa là thế nào? = Rất nhanh | Rất chậm | Rất xa | Rất vui >> Chớp mắt chỉ mất một chút thời gian.
Vì sao bà thích thư viết tay? = Vì bà thấy như cháu ở bên | Vì thư đến nhanh | Vì giấy rất đẹp | Vì bà không có nhà >> Đọc nét chữ của cháu, bà “thấy như cháu đang ở bên”.`);

  ADD(2, 'connguoi', `
Ông Sáu làm nghề đan rổ tre đã năm mươi năm. Đôi tay ông thoăn thoắt, những nan tre mỏng ngoan ngoãn đan vào nhau. Rổ của ông chắc và đẹp, ai mua cũng khen. Có người trả nhiều tiền để ông làm vội, ông lắc đầu. Ông bảo: “Làm vội thì rổ mau hỏng, mang tiếng làng mình.”.
Ông Sáu làm nghề gì? = Đan rổ tre | Làm gốm | Dệt vải | Đóng thuyền >> Câu đầu bài: “Ông Sáu làm nghề đan rổ tre đã năm mươi năm.”
Rổ của ông Sáu thế nào? = Chắc và đẹp | To và nặng | Mỏng và mau hỏng | Rẻ nhất chợ >> Trong bài có câu: “Rổ của ông chắc và đẹp, ai mua cũng khen.”
Vì sao ông không làm vội? = Vì làm vội thì rổ mau hỏng | Vì ông hết tre | Vì ông bị ốm | Vì trả ít tiền >> Ông nói: “Làm vội thì rổ mau hỏng, mang tiếng làng mình.”.
Ông Sáu là người thế nào? = Làm việc cẩn thận | Làm việc qua loa | Thích nhiều tiền | Hay cáu gắt >> Ông luôn giữ cho chiếc rổ chắc và đẹp.

Đêm mưa bão, điện cả khu phố tắt phụt. Các chú thợ điện khoác áo mưa, trèo lên cột cao để nối lại dây. Gió quật rát mặt nhưng các chú vẫn làm. Gần nửa đêm, đèn bật sáng. Cả phố reo lên. Bé Hân áp mặt vào cửa kính, vẫy tay chào các chú đang lên xe đi sang phố khác.
Chuyện gì xảy ra trong đêm mưa bão? = Cả khu phố mất điện | Nước ngập nhà | Cây đổ | Xe bị hỏng >> Câu đầu bài: “điện cả khu phố tắt phụt”.
Các chú thợ điện làm gì? = Nối lại dây điện | Quét đường | Chữa cháy | Đưa thư >> Trong bài có câu: “trèo lên cột cao để nối lại dây”.
Đèn sáng lại lúc nào? = Gần nửa đêm | Buổi trưa | Sáng hôm sau | Chập tối >> Trong bài có câu: “Gần nửa đêm, đèn bật sáng.”
Các chú thợ điện là người thế nào? = Dũng cảm, tận tụy | Lười biếng | Nhút nhát | Nóng tính >> Mưa gió, trời đêm mà các chú vẫn làm việc giúp mọi người.

Ngày xưa, có cậu bé nhà nghèo tên là Hiển. Hiển phải chăn trâu, không được đến lớp. Ngày nào Hiển cũng đứng ngoài cửa nghe thầy giảng. Tối về, cậu mượn vở của bạn để học. Không có giấy, cậu viết chữ lên lá chuối. Nhờ chăm chỉ như vậy, về sau Hiển đỗ đạt và giúp ích cho đất nước.
Vì sao Hiển không được đến lớp? = Vì nhà nghèo, phải chăn trâu | Vì bị ốm | Vì nhà quá xa | Vì không thích học >> Bài viết Hiển nhà nghèo, “phải chăn trâu, không được đến lớp”.
Hiển học bằng cách nào? = Đứng ngoài cửa nghe thầy giảng | Nhờ mẹ dạy | Học trên đài | Mua sách về đọc >> Trong bài có câu: “Ngày nào Hiển cũng đứng ngoài cửa nghe thầy giảng.”
Hiển viết chữ lên đâu? = Lá chuối | Tường nhà | Lưng trâu | Mặt đất >> Trong bài có câu: “Không có giấy, cậu viết chữ lên lá chuối.”
Em học được điều gì ở Hiển? = Chăm chỉ, ham học | Chăn trâu giỏi | Viết chữ to | Hay giúp bạn >> Thiếu thốn đủ thứ mà Hiển vẫn cố gắng học.`);

  ADD(2, 'quehuong', `
Hè này, gia đình Dũng đi thăm Vịnh Hạ Long. Tàu chạy giữa hàng nghìn hòn đảo đá. Có hòn giống con gà, có hòn lại giống chiếc ấm trà. Nước biển xanh biếc. Dũng được vào hang, nhìn nhũ đá rủ xuống lấp lánh. Dũng bảo bố: “Nước mình đẹp quá bố ạ!”.
Gia đình Dũng đi thăm nơi nào? = Vịnh Hạ Long | Hồ Gươm | Đà Lạt | Sa Pa >> Câu đầu bài: “gia đình Dũng đi thăm Vịnh Hạ Long”.
Những hòn đảo có hình giống gì? = Con gà, chiếc ấm trà | Con voi, cái bút | Ngôi nhà, cái cây | Con cá, cái mũ >> Trong bài có câu: “Có hòn giống con gà, có hòn lại giống chiếc ấm trà.”
Nước biển có màu gì? = Xanh biếc | Đỏ ngầu | Trắng đục | Đen sẫm >> Trong bài có câu: “Nước biển xanh biếc.”
Câu nói của Dũng thể hiện điều gì? = Yêu và tự hào về đất nước | Muốn về nhà | Sợ đi tàu | Thích ăn hải sản >> Dũng khen: “Nước mình đẹp quá bố ạ!”.

Quê ngoại của Thúy ở miền Tây. Buổi sáng, bà cho Thúy đi chợ nổi trên sông. Thuyền chở đầy dưa hấu, khóm, bưởi. Mỗi thuyền treo thứ mình bán lên một cây sào cao để người mua dễ thấy. Thúy ngồi trên thuyền ăn tô bún nóng, nghe tiếng máy nổ và tiếng cười nói rộn ràng khắp mặt sông.
Quê ngoại của Thúy ở đâu? = Miền Tây | Miền núi phía Bắc | Hà Nội | Miền Trung >> Câu đầu bài: “Quê ngoại của Thúy ở miền Tây.”
Chợ nổi họp ở đâu? = Trên sông | Trên núi | Ở sân đình | Ở ven đường >> Trong bài có câu: “bà cho Thúy đi chợ nổi trên sông”.
Người bán treo hàng lên cây sào để làm gì? = Để người mua dễ thấy | Để phơi khô | Để khỏi ướt | Để trang trí >> Trong bài có câu: “treo thứ mình bán lên một cây sào cao để người mua dễ thấy”.
Không khí ở chợ nổi thế nào? = Rộn ràng | Vắng vẻ | Buồn tẻ | Yên lặng >> Câu cuối bài tả tiếng máy, tiếng cười nói “rộn ràng khắp mặt sông”.

Làng em có một giếng nước cổ bên gốc đa. Bà kể giếng có từ khi bà còn bé. Ngày trước, cả làng ra đây gánh nước. Giờ nhà nào cũng có nước máy, nhưng mọi người vẫn giữ giếng thật sạch. Rằm Trung thu, trẻ em rước đèn quanh giếng. Mặt trăng rơi xuống nước, tròn như chiếc đĩa bạc.
Giếng nước của làng ở đâu? = Bên gốc đa | Trước cổng trường | Giữa cánh đồng | Trong vườn nhà bà >> Câu đầu bài: “Làng em có một giếng nước cổ bên gốc đa.”
Ngày trước, mọi người ra giếng để làm gì? = Gánh nước | Câu cá | Tắm mát | Họp chợ >> Trong bài có câu: “Ngày trước, cả làng ra đây gánh nước.”
Mặt trăng dưới nước được so sánh với gì? = Chiếc đĩa bạc | Quả bóng | Chiếc đèn | Bông hoa >> Câu cuối bài: mặt trăng “tròn như chiếc đĩa bạc”.
Vì sao mọi người vẫn giữ giếng thật sạch? = Vì yêu quý kỉ niệm của làng | Vì vẫn thiếu nước | Vì để bán nước | Vì trẻ em hay tắm >> Đã có nước máy, nhưng giếng gắn bó với làng từ rất lâu.`);

  /* ================= LỚP 4 ================= */
  ADD(4, 'moinguoi', `
Tổ của Nhi có bốn bạn, chẳng ai giống ai. Lâm tính toán nhanh như máy nhưng chữ thì nguệch ngoạc. Diệp viết chữ đẹp, có điều hay quên đồ. Phú ít nói, song hỏi gì về cây cỏ bạn cũng biết. Còn Nhi thì thích kể chuyện. Khi làm tờ báo về vườn trường, Phú lo tìm hiểu cây, Lâm đo vẽ, Diệp viết chữ, Nhi đứng lên giới thiệu. Tờ báo của tổ được cô treo ngay cửa lớp. Cả tổ nhận ra: khác nhau hóa ra lại hay.
Bạn nào biết nhiều về cây cỏ? = Phú | Lâm | Diệp | Nhi >> Bài viết: “Phú ít nói, song hỏi gì về cây cỏ bạn cũng biết.”
Diệp được phân công việc gì? = Viết chữ | Đo vẽ | Tìm hiểu cây | Giới thiệu tờ báo >> Diệp viết chữ đẹp nên trong tờ báo, “Diệp viết chữ”.
Cách phân công của tổ có gì hay? = Mỗi bạn làm đúng việc mình giỏi | Mỗi bạn làm việc mình kém nhất | Một bạn làm hết | Bốc thăm chia việc >> Phú hiểu cây, Lâm giỏi tính, Diệp viết đẹp, Nhi thích kể chuyện: việc nào hợp người ấy.
Câu “khác nhau hóa ra lại hay” muốn nói điều gì? = Khác nhau nên bổ sung được cho nhau | Ai cũng nên giống nhau | Khác nhau thì khó chơi chung | Chỉ người giỏi mới có ích >> Điểm mạnh của bạn này bù cho điểm yếu của bạn kia.
Từ nào là danh từ riêng? = Diệp | tờ báo | cây cỏ | cửa lớp >> “Diệp” là tên người, viết hoa. Các từ còn lại là danh từ chung.

Hoàng có chất giọng khàn khàn nên không bao giờ dám hát. Hôm lớp tập kịch “Chú gà trống thông minh”, chẳng ai đóng được vai bác gấu già. Bạn nào nói giọng trầm cũng bị cười. Cô bảo Hoàng thử đọc một câu. Cả lớp im phăng phắc: đúng là giọng của bác gấu! Đêm diễn, bác gấu Hoàng được vỗ tay nhiều nhất. Về nhà, Hoàng đứng trước gương, lần đầu tiên thấy yêu giọng nói của mình.
Vì sao Hoàng không dám hát? = Vì có chất giọng khàn khàn | Vì không thuộc lời | Vì bị đau họng | Vì sợ sân khấu >> Câu đầu bài: “Hoàng có chất giọng khàn khàn nên không bao giờ dám hát.”
Hoàng đóng vai gì trong vở kịch? = Bác gấu già | Chú gà trống | Con cáo | Người dẫn chuyện >> Giọng của Hoàng hợp với vai bác gấu già mà không ai đóng được.
“Im phăng phắc” cho thấy cả lớp thế nào? = Ngạc nhiên, chăm chú nghe | Buồn ngủ | Tức giận | Không quan tâm >> Cả lớp bất ngờ vì giọng của Hoàng đúng là giọng bác gấu.
Vì sao cuối bài Hoàng thấy yêu giọng nói của mình? = Vì giọng khàn đã giúp bạn thành công | Vì giọng bạn đã hết khàn | Vì bạn được làm ca sĩ | Vì mẹ khen bạn >> Điều Hoàng từng xấu hổ lại là nét riêng đáng quý.
Dấu ngoặc kép trong bài dùng để làm gì? = Đánh dấu tên vở kịch | Đánh dấu lời nói của Hoàng | Đánh dấu phần chú thích | Đánh dấu ý liệt kê >> “Chú gà trống thông minh” là tên vở kịch.

Hai chị em sinh đôi Hồng và Hà giống nhau như hai giọt nước. Cô giáo thường gọi nhầm tên. Thế nhưng chỉ cần chơi với hai bạn một buổi là phân biệt được ngay. Hồng nói cười ríu rít, thấy ai cũng bắt chuyện. Hà thì lặng lẽ, hay ngồi gấp giấy. Hôm bạn Tâm khóc vì mất bút, Hồng chạy khắp lớp tìm giúp, còn Hà ngồi xuống bên cạnh, đặt vào tay bạn một con hạc giấy. Tâm nín khóc, chẳng biết nên cảm ơn ai trước.
Hai chị em Hồng và Hà giống nhau ở điểm nào? = Ngoại hình | Tính cách | Sở thích | Giọng cười >> Bài so sánh hai bạn “giống nhau như hai giọt nước”, cô giáo còn gọi nhầm tên.
Hà là người thế nào? = Lặng lẽ, ít nói | Nói cười ríu rít | Nóng tính | Hay trêu bạn >> Trong bài có câu: “Hà thì lặng lẽ, hay ngồi gấp giấy.”
Hồng giúp Tâm bằng cách nào? = Chạy khắp lớp tìm bút | Tặng hạc giấy | Cho mượn bút | Mách cô giáo >> Trong bài có câu: “Hồng chạy khắp lớp tìm giúp”.
Hai chị em khác nhau về cách giúp bạn nhưng giống nhau ở điều gì? = Đều quan tâm đến bạn | Đều tìm được bút | Đều hay nói | Đều thích gấp giấy >> Mỗi người một cách, nhưng ai cũng muốn Tâm bớt buồn.
Từ nào là danh từ chỉ người? = cô giáo | hạc giấy | bút | giọt nước >> “cô giáo” chỉ người; các từ còn lại chỉ vật.`);

  ADD(4, 'trainghiem', `
Lần đầu ngủ trong lều giữa rừng, Kiệt trằn trọc mãi. Tiếng côn trùng rả rích, tiếng lá xào xạc khiến cậu tưởng có con thú nào đang đến gần. Chú hướng dẫn rủ Kiệt ra ngoài, tắt đèn pin và ngước lên. Kiệt sững người: bầu trời dày đặc những sao, nhiều hơn tất cả các đêm ở thành phố cộng lại. Chú chỉ cho cậu chòm sao Gấu Lớn. Đêm ấy, Kiệt không còn sợ bóng tối. Cậu hiểu ra rằng có những vẻ đẹp chỉ hiện lên khi ta chịu tắt đèn đi.
Vì sao lúc đầu Kiệt không ngủ được? = Vì sợ những tiếng động lạ | Vì lều quá nóng | Vì đói bụng | Vì nhớ nhà >> Tiếng côn trùng, tiếng lá “khiến cậu tưởng có con thú nào đang đến gần”.
Chú hướng dẫn rủ Kiệt làm gì? = Ra ngoài tắt đèn ngắm sao | Đi bắt côn trùng | Nhóm lửa | Kể chuyện ma >> Chú rủ Kiệt “ra ngoài, tắt đèn pin và ngước lên”.
Kiệt nhìn thấy điều gì khiến cậu sững người? = Bầu trời dày đặc sao | Một con gấu | Mặt trăng tròn | Đàn đom đóm >> Trong bài có câu: “bầu trời dày đặc những sao”.
Kiệt rút ra được điều gì? = Có vẻ đẹp chỉ thấy được trong bóng tối | Rừng rất nguy hiểm | Không nên ngủ lều | Đèn pin rất có ích >> Câu cuối: “có những vẻ đẹp chỉ hiện lên khi ta chịu tắt đèn đi”.
Từ nào là động từ? = rủ | dày đặc | bầu trời | đèn pin >> “rủ” chỉ hoạt động của chú hướng dẫn. “dày đặc” là tính từ; “bầu trời”, “đèn pin” là danh từ.

Gia đình Ánh trồng thử một thùng rau muống trên sân thượng. Tuần đầu, rau vàng úa cả. Ánh tưởng cây thiếu nước nên càng tưới nhiều hơn. Đến khi nhổ một cây lên xem, cô bé mới thấy rễ đã thối vì úng nước. Ánh đục thêm lỗ dưới đáy thùng, trộn thêm trấu cho đất tơi. Cô ghi vào sổ từng ngày: tưới bao nhiêu, nắng thế nào. Một tháng sau, cả nhà được ăn đĩa rau xanh mướt. Quyển sổ ấy, Ánh còn đưa cho cả xóm mượn.
Vì sao tuần đầu rau bị vàng úa? = Vì rễ bị úng nước | Vì thiếu nước | Vì bị sâu ăn | Vì trời lạnh >> Nhổ cây lên, Ánh thấy “rễ đã thối vì úng nước”.
Ánh đã phát hiện nguyên nhân bằng cách nào? = Nhổ một cây lên xem | Hỏi hàng xóm | Đọc báo | Đoán mò >> Trong bài có câu: “Đến khi nhổ một cây lên xem, cô bé mới thấy rễ đã thối”.
Ánh đục lỗ dưới đáy thùng để làm gì? = Để nước thoát bớt | Để rễ mọc ra ngoài | Để thùng nhẹ hơn | Để bón phân >> Cây bị úng nên cần có chỗ cho nước chảy ra.
Việc ghi sổ từng ngày cho thấy Ánh thế nào? = Cẩn thận, ham tìm hiểu | Hay quên | Thích vẽ | Thích khoe >> Ánh theo dõi để biết cách chăm cây cho đúng.
Từ “xanh mướt” trong bài là: = tính từ | danh từ | động từ | danh từ riêng >> “xanh mướt” chỉ đặc điểm của đĩa rau.

Mình tên là Sóc Nâu, một chiếc ba lô cũ. Mình đã theo cô chủ Uyên leo ba ngọn núi, lội không biết bao nhiêu con suối. Có lần cô chủ trượt chân, mình lót dưới lưng cô, êm như một chiếc gối. Trong bụng mình lúc nào cũng có chai nước, tấm bản đồ và cuộn băng gạc. Quai mình đã sờn, màu cũng bạc rồi. Vậy mà hôm qua, trước tủ kính đầy ba lô mới, cô Uyên lắc đầu: “Cháu chỉ cần khâu lại chiếc này thôi ạ.”.
Người kể chuyện trong bài là ai? = Chiếc ba lô cũ | Cô chủ Uyên | Con sóc | Bác bán hàng >> Câu đầu bài: “Mình tên là Sóc Nâu, một chiếc ba lô cũ.”
Khi cô chủ trượt chân, ba lô đã làm gì? = Lót dưới lưng cô | Rơi xuống suối | Gọi người đến giúp | Bị rách quai >> Trong bài có câu: “mình lót dưới lưng cô, êm như một chiếc gối”.
Trong bụng ba lô luôn có gì? = Chai nước, bản đồ, băng gạc | Sách, vở, bút | Bánh, kẹo, sữa | Quần áo, giày dép >> Bài kể ba vật: “chai nước, tấm bản đồ và cuộn băng gạc”.
Vì sao cô Uyên không mua ba lô mới? = Vì cô gắn bó, quý chiếc ba lô cũ | Vì cô không có tiền | Vì ba lô mới quá xấu | Vì cô không đi chơi nữa >> Chiếc ba lô đã cùng cô đi qua nhiều chuyến đi.
Bài văn dùng biện pháp nào để tả chiếc ba lô? = Nhân hóa | Chỉ liệt kê số liệu | Đặt câu hỏi | Lặp lại câu đầu >> Chiếc ba lô có tên, biết xưng “mình” và kể chuyện như người.`);

  ADD(4, 'sangtao', `
Xóm Khe Nước chỉ có một vòi nước chung ở lưng đồi. Ngày nào Páo cũng phải xách nước về nhà bốn lượt, mỏi rã cả tay. Páo để ý thấy bánh xe cút kít lăn rất nhẹ. Cậu xin bác thợ mộc hai chiếc bánh gỗ cũ, đóng thêm một cái giá để vừa hai thùng nước. Lần thử đầu, xe đổ kềnh vì giá cao quá. Páo hạ thấp giá xuống, buộc thêm dây. Chiếc xe chạy êm ru. Giờ thì cả xóm đều có “xe nước của Páo”.
Páo gặp khó khăn gì? = Phải xách nước nhiều lượt rất mỏi | Không có nước uống | Không biết đi xe | Nhà ở quá cao >> Trong bài có câu: “Ngày nào Páo cũng phải xách nước về nhà bốn lượt, mỏi rã cả tay.”
Páo nảy ra ý tưởng từ đâu? = Từ bánh xe cút kít lăn rất nhẹ | Từ một cuốn sách | Từ lời thầy giáo | Từ chiếc xe đạp >> Trong bài có câu: “Páo để ý thấy bánh xe cút kít lăn rất nhẹ.”
Vì sao lần thử đầu xe bị đổ? = Vì giá cao quá | Vì bánh xe vỡ | Vì đường trơn | Vì thùng quá đầy >> Trong bài có câu: “xe đổ kềnh vì giá cao quá”.
Điều gì cho thấy phát minh của Páo rất có ích? = Cả xóm đều làm theo | Páo được đi chơi | Bác thợ mộc cho thêm gỗ | Xe rất đẹp >> Câu cuối: “cả xóm đều có “xe nước của Páo””.
Từ “êm ru” là: = tính từ | danh từ | động từ | danh từ riêng >> “êm ru” chỉ đặc điểm của việc xe chạy: rất nhẹ, không gây tiếng ồn.

Cô giáo dạy vẽ phát cho mỗi bạn một tờ giấy đã bị dính sẵn một vệt mực. Nhiều bạn kêu lên: “Hỏng giấy rồi cô ơi!”. Cô chỉ cười, bảo cả lớp hãy nhìn vệt mực thật lâu. Hân xoay ngang tờ giấy, thêm vài nét, vệt mực thành con cá voi đang phun nước. Bảo thêm hai cánh, vệt mực hóa ra chú ong. Cuối giờ, ba mươi vệt mực thành ba mươi bức tranh. Không ai còn tiếc tờ giấy trắng nữa.
Tờ giấy cô phát có gì đặc biệt? = Dính sẵn một vệt mực | Có vẽ sẵn con cá | Có nhiều màu | Bị rách góc >> Câu đầu bài: tờ giấy “đã bị dính sẵn một vệt mực”.
Lúc đầu, các bạn nghĩ gì? = Giấy đã bị hỏng | Giấy rất đẹp | Cô phát nhầm bài | Vệt mực giống con cá >> Các bạn kêu: “Hỏng giấy rồi cô ơi!”.
Hân biến vệt mực thành gì? = Con cá voi | Chú ong | Ngôi nhà | Đám mây >> Trong bài có câu: “vệt mực thành con cá voi đang phun nước”.
Cô giáo muốn dạy các bạn điều gì? = Nhìn khác đi thì chỗ hỏng cũng thành cái hay | Phải giữ giấy thật sạch | Phải vẽ thật nhanh | Vẽ giống nhau mới đẹp >> Từ vệt mực tưởng là hỏng, mỗi bạn có một bức tranh riêng.
Trong câu “Hỏng giấy rồi cô ơi!”, dấu câu nào ở cuối? = Dấu chấm than | Dấu chấm hỏi | Dấu hai chấm | Dấu phẩy >> Câu bộc lộ cảm xúc tiếc, lo nên cuối câu có dấu chấm than.

Đêm nhạc của trường mất điện đúng lúc nhóm Giang sắp biểu diễn. Loa im bặt, đàn điện cũng tắt tiếng. Khán giả bắt đầu xôn xao. Giang nhìn quanh rồi cầm hai chiếc thìa gõ vào nhau. Vinh úp chậu nhựa xuống làm trống. Hạnh thổi vào miệng chai, tiếng trầm nghe như sáo. Bài hát quen thuộc vang lên mộc mạc giữa ánh đèn điện thoại lung linh. Khi có điện trở lại, khán giả vẫn hô: “Tắt đèn đi, chơi tiếp đi!”.
Sự cố gì xảy ra trong đêm nhạc? = Mất điện | Trời mưa | Đàn bị gãy | Ca sĩ bị ốm >> Câu đầu bài: “Đêm nhạc của trường mất điện đúng lúc nhóm Giang sắp biểu diễn.”
Vinh dùng vật gì làm trống? = Chậu nhựa | Hai chiếc thìa | Miệng chai | Thùng gỗ >> Trong bài có câu: “Vinh úp chậu nhựa xuống làm trống.”
Ánh sáng trong lúc biểu diễn từ đâu mà có? = Từ đèn điện thoại | Từ nến | Từ trăng | Từ đèn pin >> Bài viết: “giữa ánh đèn điện thoại lung linh”.
Lời hô của khán giả cho thấy điều gì? = Họ rất thích màn biểu diễn | Họ muốn về nhà | Họ sợ ánh sáng | Họ chê bài hát >> Có điện rồi mà khán giả vẫn muốn nghe tiếp kiểu biểu diễn mộc mạc ấy.
Nhóm Giang là những người thế nào? = Nhanh trí, sáng tạo | Nóng vội | Nhút nhát | Bi quan >> Mất điện, các bạn dùng ngay thìa, chậu, chai để làm nhạc cụ.`);

  ADD(4, 'uocmo', `
Trên tường phòng Tuệ dán đầy hình các cây cầu. Quê Tuệ ở bên kia sông, mùa lũ học sinh phải nghỉ học cả tuần vì đò không chạy được. Tuệ mơ sẽ xây một cây cầu bắc qua khúc sông ấy. Cậu tập làm cầu bằng que kem, đặt từng viên sỏi lên để thử sức nặng. Cây cầu thứ nhất chịu được năm viên, cây thứ bảy đã chịu được sáu mươi viên. Bố hỏi bao giờ thì xong cầu thật. Tuệ đáp: “Con đang làm móng rồi mà bố!”.
Vì sao mùa lũ học sinh quê Tuệ phải nghỉ học? = Vì đò không chạy được | Vì trường bị đóng cửa | Vì cầu bị gãy | Vì trời lạnh >> Trong bài có câu: “mùa lũ học sinh phải nghỉ học cả tuần vì đò không chạy được”.
Ước mơ của Tuệ là gì? = Xây cây cầu qua khúc sông quê | Lái đò giỏi | Vẽ thật nhiều cầu | Đi học ở thành phố >> Trong bài có câu: “Tuệ mơ sẽ xây một cây cầu bắc qua khúc sông ấy.”
Tuệ đặt sỏi lên cầu que kem để làm gì? = Thử xem cầu chịu được bao nhiêu | Trang trí cho đẹp | Chơi ô ăn quan | Giữ cầu khỏi bay >> Bài viết: “đặt từng viên sỏi lên để thử sức nặng”.
Câu “Con đang làm móng rồi mà bố!” có ý gì? = Tuệ đang học và luyện tập từng bước cho ước mơ | Tuệ đang đào móng ngoài sông | Tuệ đã xây xong cầu | Tuệ không muốn trả lời >> Móng là phần đầu tiên của cây cầu, cũng như việc học hôm nay là bước đầu của ước mơ.
Từ nào là danh từ? = que kem | mơ | xây | nặng >> “que kem” chỉ vật. “mơ”, “xây” là động từ; “nặng” là tính từ.

Bà ngoại của Thơ năm nay sáu mươi tám tuổi mới đi học chữ. Hồi nhỏ nhà nghèo, bà phải nhường cho các em đến trường. Mỗi tối, hai bà cháu cùng ngồi một bàn: cháu làm Toán, bà tập viết. Tay bà quen cầm cuốc nên nét chữ cứ run run. Ba tháng sau, bà tự viết được lá thư đầu tiên gửi cho người bạn cũ. Bà gấp thư lại, mắt rưng rưng: “Bà ước điều này sáu mươi năm rồi đấy.”.
Vì sao hồi nhỏ bà không được đi học? = Vì nhà nghèo, bà nhường các em đi học | Vì trường quá xa | Vì bà không thích học | Vì bà bị ốm >> Trong bài có câu: “Hồi nhỏ nhà nghèo, bà phải nhường cho các em đến trường.”
Vì sao nét chữ của bà run run? = Vì tay bà quen cầm cuốc | Vì bà bị lạnh | Vì bút bị hỏng | Vì bà vội >> Trong bài có câu: “Tay bà quen cầm cuốc nên nét chữ cứ run run.”
Ba tháng sau, bà làm được gì? = Tự viết lá thư đầu tiên | Đọc hết một quyển truyện | Dạy chữ cho cháu | Viết một cuốn sách >> Trong bài có câu: “bà tự viết được lá thư đầu tiên gửi cho người bạn cũ”.
Vì sao mắt bà rưng rưng? = Vì xúc động khi ước mơ thành sự thật | Vì bụi bay vào mắt | Vì buồn nhớ các em | Vì viết sai thư >> Bà nói: “Bà ước điều này sáu mươi năm rồi đấy.”.
Bài đọc cho em hiểu điều gì? = Học không bao giờ là muộn | Người già không nên học | Viết thư rất khó | Chỉ trẻ em mới đi học >> Bà sáu mươi tám tuổi vẫn học được chữ nhờ kiên trì.

Nếu có một chiếc đũa thần, em sẽ làm gì? Bạn Khải ước biến tất cả súng đạn thành bút chì màu. Bạn Châu ước có một bệnh viện bay, đi đến những hòn đảo xa để chữa bệnh. Riêng Lộc nghĩ mãi rồi nói: “Mình không ước có đũa thần đâu. Mình ước mỗi người đều thấy mình làm được một việc nho nhỏ. Bảy tỉ việc nho nhỏ cộng lại còn mạnh hơn đũa thần.”. Cả lớp im lặng một lát, rồi tiếng vỗ tay vang lên.
Khải ước biến súng đạn thành gì? = Bút chì màu | Bệnh viện | Bánh kẹo | Hoa >> Trong bài có câu: “Bạn Khải ước biến tất cả súng đạn thành bút chì màu.”
Bệnh viện bay của Châu dùng để làm gì? = Chữa bệnh ở những hòn đảo xa | Đưa trẻ em đi chơi | Chở hàng hóa | Bay quanh Trái Đất >> Châu ước bệnh viện bay “đi đến những hòn đảo xa để chữa bệnh”.
Vì sao Lộc không ước có đũa thần? = Vì tin mỗi người góp một việc nhỏ thì mạnh hơn | Vì không tin có phép lạ | Vì sợ bị mất đũa | Vì chưa nghĩ ra điều ước >> Lộc nói: “Bảy tỉ việc nho nhỏ cộng lại còn mạnh hơn đũa thần.”.
Tiếng vỗ tay cho thấy cả lớp thế nào? = Tán thành ý kiến của Lộc | Muốn ra chơi | Chê Lộc | Không hiểu Lộc >> Cả lớp suy nghĩ một lát rồi vỗ tay vì thấy bạn nói hay.
Câu đầu tiên của bài thuộc kiểu câu nào? = Câu hỏi | Câu kể | Câu cảm | Câu khiến >> Câu “Nếu có một chiếc đũa thần, em sẽ làm gì?” có dấu chấm hỏi.`);

  ADD(4, 'yeuthuong', `
Trước cổng bệnh viện có một thùng xốp ghi dòng chữ: “Nước miễn phí, mời cô bác dùng.”. Người đặt thùng nước ấy là chú Lực, một người chạy xe ôm. Sáng sáng, chú chở nước đến, tối lại rửa bình sạch sẽ mang về. Có người hỏi chú lấy tiền đâu mà làm việc này. Chú cười: “Mỗi ngày tôi bớt một cốc cà phê là đủ mà.”. Mấy hôm sau, bên cạnh thùng nước bỗng có thêm một giỏ bánh mì, chẳng ai biết của người nào.
Chú Lực làm nghề gì? = Chạy xe ôm | Bác sĩ | Bán bánh mì | Bảo vệ bệnh viện >> Trong bài có câu: “Người đặt thùng nước ấy là chú Lực, một người chạy xe ôm.”
Chú có tiền mua nước nhờ đâu? = Bớt một cốc cà phê mỗi ngày | Bệnh viện trả | Người bệnh góp | Bán bánh mì >> Chú nói: “Mỗi ngày tôi bớt một cốc cà phê là đủ mà.”.
Giỏ bánh mì xuất hiện cho thấy điều gì? = Việc tốt lan sang người khác | Chú Lực mở cửa hàng | Có người để quên bánh | Bệnh viện phát bánh >> Thấy việc làm của chú, người khác cũng lặng lẽ góp thêm.
Chủ ngữ của câu “Sáng sáng, chú chở nước đến.” là: = chú | Sáng sáng | chở nước đến | nước >> Hỏi “Ai chở nước đến?” – trả lời: “chú”.
Bài đọc ca ngợi điều gì? = Tấm lòng sẻ chia của người bình thường | Sự giàu có | Tài lái xe | Nước uống ngon >> Chú Lực không giàu nhưng vẫn nghĩ đến người khác.

Đêm giao thừa, xe rác của cô Nguyệt vẫn chạy đều trên phố. Tiếng pháo hoa nổ đì đùng phía hồ, còn cô cặm cụi hốt từng đống giấy, vỏ chai. Từ một ngôi nhà nhỏ, bé Su chạy ra, hai tay nâng chiếc bánh chưng còn ấm: “Mẹ cháu mời cô ăn Tết ạ!”. Cô Nguyệt tháo găng tay, đón lấy chiếc bánh. Đêm ấy trời rét mười độ, vậy mà cô thấy ấm suốt đoạn đường về.
Cô Nguyệt làm công việc gì? = Thu dọn rác trên phố | Bán bánh chưng | Bắn pháo hoa | Lái xe buýt >> Cô đi với xe rác, “cặm cụi hốt từng đống giấy, vỏ chai”.
Câu chuyện xảy ra khi nào? = Đêm giao thừa | Đêm Trung thu | Sáng mùng Một | Chiều Chủ nhật >> Câu đầu bài: “Đêm giao thừa, xe rác của cô Nguyệt vẫn chạy đều trên phố.”
Bé Su tặng cô món quà gì? = Chiếc bánh chưng | Đôi găng tay | Bông hoa | Chiếc áo ấm >> Trong bài có câu: “hai tay nâng chiếc bánh chưng còn ấm”.
Vì sao trời rét mà cô thấy ấm? = Vì cảm động trước tấm lòng của mẹ con Su | Vì cô mặc nhiều áo | Vì cô đi rất nhanh | Vì bánh rất to >> Cái ấm ở đây là niềm vui trong lòng cô.
“Đêm ấy” trong câu cuối là thành phần gì? = Trạng ngữ chỉ thời gian | Chủ ngữ | Vị ngữ | Trạng ngữ chỉ nơi chốn >> Trả lời câu hỏi “Khi nào?”.

Con chó Vện bị bỏ rơi trong một thùng giấy trước cổng chợ. Nó gầy trơ xương, thấy ai cũng lùi lại. Bình mang cơm đến, đặt cách nó một quãng rồi ngồi im. Ngày thứ nhất, Vện chờ Bình đi khuất mới dám ăn. Ngày thứ tư, nó ăn khi Bình vẫn còn ngồi đó. Đến ngày thứ mười, Vện bước tới, gối đầu lên bàn chân cậu. Bình không reo lên, chỉ khẽ đặt tay lên lưng nó. Cậu biết niềm tin cũng cần được nuôi từng ngày.
Vì sao thấy ai Vện cũng lùi lại? = Vì sợ, không tin con người | Vì đã no | Vì bị đau chân | Vì muốn chơi đuổi bắt >> Vện từng bị bỏ rơi nên không dám lại gần ai.
Bình làm quen với Vện bằng cách nào? = Mang cơm đến rồi ngồi im chờ | Bế nó về ngay | Huýt sáo gọi | Buộc dây dắt đi >> Trong bài có câu: “Bình mang cơm đến, đặt cách nó một quãng rồi ngồi im.”
Ngày thứ mười, Vện làm gì? = Gối đầu lên bàn chân Bình | Bỏ chạy | Sủa Bình | Trốn vào thùng giấy >> Trong bài có câu: “Vện bước tới, gối đầu lên bàn chân cậu”.
Câu “niềm tin cũng cần được nuôi từng ngày” nghĩa là gì? = Muốn được tin yêu phải kiên nhẫn | Phải cho chó ăn mỗi ngày | Chó lớn rất nhanh | Không nên tin ai >> Sau mười ngày kiên nhẫn, Bình mới được Vện tin.
Vị ngữ của câu “Vện bước tới.” là: = bước tới | Vện | tới | cả câu >> Hỏi “Vện làm gì?” – trả lời: “bước tới”.`);

  ADD(4, 'nhonguon', `
Ngày 27 tháng 7, lớp Thành đến thăm nghĩa trang liệt sĩ của xã. Các bạn nhổ cỏ, lau từng tấm bia. Nhiều tấm bia chỉ ghi: “Liệt sĩ chưa biết tên”. Thành hỏi vì sao các chú không có tên. Thầy giáo lặng đi một lát rồi nói: “Các chú có tên chứ. Chỉ là chúng ta chưa tìm được thôi.”. Thành thắp một nén hương, thì thầm: “Cháu tên là Thành ạ. Cháu cảm ơn chú.”. Gió thổi nhẹ, khói hương bay vòng quanh hàng cây.
Lớp Thành đến nghĩa trang vào ngày nào? = Ngày 27 tháng 7 | Ngày 2 tháng 9 | Ngày 20 tháng 11 | Ngày 30 tháng 4 >> Câu đầu bài: “Ngày 27 tháng 7”. Đây là Ngày Thương binh – Liệt sĩ.
Các bạn làm gì ở nghĩa trang? = Nhổ cỏ, lau bia | Trồng hoa | Múa hát | Chụp ảnh >> Trong bài có câu: “Các bạn nhổ cỏ, lau từng tấm bia.”
Vì sao thầy giáo lặng đi một lát? = Vì xúc động, thương các liệt sĩ | Vì không nghe rõ | Vì giận Thành | Vì thầy mệt >> Câu hỏi của Thành chạm đến nỗi đau còn lại sau chiến tranh.
Lời thì thầm của Thành thể hiện điều gì? = Lòng biết ơn | Sự sợ hãi | Sự tò mò | Niềm tiếc nuối vì phải về >> Thành nói: “Cháu cảm ơn chú.”.
Trong bài, dấu ngoặc kép dùng để làm gì? = Đánh dấu lời nói và dòng chữ trên bia | Đánh dấu tên sách | Đánh dấu phần chú thích | Đánh dấu ý liệt kê >> Ngoặc kép đặt ở lời của thầy, của Thành và dòng chữ ghi trên bia.

Nhà ông Khiêm còn giữ một chiếc cối đá cũ. Ngày xưa, bà cố dùng nó xay bột nuôi bảy người con ăn học. Nay cả nhà đều dùng máy xay, chiếc cối nằm im ở góc sân. Có người hỏi mua về trang trí, trả giá cao, ông Khiêm lắc đầu. Mỗi năm, vào ngày giỗ bà cố, ông lại rửa cối, cho các cháu thay nhau xay một mẻ bột làm bánh. Bánh hơi thô nhưng đứa nào cũng ăn thật chậm, nghe ông kể chuyện xưa.
Ngày xưa, bà cố dùng cối đá để làm gì? = Xay bột nuôi các con | Trang trí sân | Giã gạo cho làng | Đựng nước >> Trong bài có câu: “bà cố dùng nó xay bột nuôi bảy người con ăn học”.
Vì sao ông Khiêm không bán chiếc cối? = Vì nó gắn với công lao của bà cố | Vì giá quá rẻ | Vì cối bị vỡ | Vì ông cần dùng hằng ngày >> Chiếc cối là kỉ vật nhắc nhớ người đã nuôi cả gia đình.
Các cháu xay bột vào dịp nào? = Ngày giỗ bà cố | Tết Trung thu | Mùng Một Tết | Đầu năm học >> Trong bài có câu: “vào ngày giỗ bà cố, ông lại rửa cối, cho các cháu thay nhau xay một mẻ bột”.
Vì sao bánh hơi thô mà các cháu ăn thật chậm? = Vì vừa ăn vừa nghe, nghĩ về chuyện xưa | Vì bánh quá nóng | Vì bánh dở | Vì đã no >> Các cháu ăn và “nghe ông kể chuyện xưa”.
Câu tục ngữ nào hợp với bài đọc? = Uống nước nhớ nguồn | Có công mài sắt, có ngày nên kim | Đói cho sạch, rách cho thơm | Học thầy không tày học bạn >> Ông Khiêm dạy các cháu nhớ ơn người đi trước.

Bản đồ cổ trong bảo tàng khiến Nguyên chú ý. Trên tờ giấy ố vàng, người xưa đã vẽ những chấm nhỏ ngoài khơi, đề tên các quần đảo của nước ta. Cô thuyết minh kể rằng mấy trăm năm trước, những đội thuyền nhỏ vượt sóng ra đảo đo đạc, cắm mốc. Nhiều người ra đi mang theo sẵn đôi chiếu và nẹp tre, phòng khi không trở về. Nguyên đứng rất lâu trước tủ kính. Những chấm nhỏ kia bỗng trở nên lớn lao vô cùng.
Nguyên xem tấm bản đồ ở đâu? = Trong bảo tàng | Ở lớp học | Trên tàu | Ở nhà ông >> Câu đầu bài: “Bản đồ cổ trong bảo tàng khiến Nguyên chú ý.”
Những chấm nhỏ trên bản đồ là gì? = Các quần đảo của nước ta | Các con tàu | Vết mực rơi | Các thành phố >> Bài viết: “những chấm nhỏ ngoài khơi, đề tên các quần đảo của nước ta”.
Người xưa mang theo chiếu và nẹp tre cho thấy điều gì? = Họ biết chuyến đi nguy hiểm mà vẫn đi | Họ thích ngủ trên đảo | Họ đi buôn bán | Họ định làm nhà >> Họ chuẩn bị cả “phòng khi không trở về”.
Vì sao những chấm nhỏ trở nên “lớn lao vô cùng”? = Vì chứa công lao, sự hi sinh của cha ông | Vì được phóng to | Vì cô chỉ vào đó | Vì tủ kính rất dày >> Nghe kể chuyện, Nguyên hiểu ý nghĩa của mỗi hòn đảo.
“Trên tờ giấy ố vàng” là trạng ngữ chỉ gì? = Nơi chốn | Thời gian | Nguyên nhân | Mục đích >> Trả lời câu hỏi “Ở đâu?”.`);

  ADD(4, 'quetoi', `
Quê nội tôi nằm bên một con sông đục phù sa. Mùa nước lên, bến sông thơm mùi bùn non. Bọn trẻ chúng tôi ngâm mình cả buổi, da đứa nào cũng đen nhẻm. Chiều chiều, tiếng mái chèo khua lách cách, tiếng gọi đò ơi ới. Nay đã có cầu, đò không còn nữa. Mỗi lần đi qua cầu, bố tôi đều cho xe chạy thật chậm. Bố bảo để nghe xem con sông có còn gọi mình không.
Con sông quê nội có đặc điểm gì? = Đục phù sa | Trong vắt | Cạn khô | Đầy đá >> Câu đầu bài: “Quê nội tôi nằm bên một con sông đục phù sa.”
Vì sao da các bạn nhỏ đen nhẻm? = Vì ngâm mình dưới sông cả buổi | Vì đi chăn trâu | Vì dính bùn | Vì phơi lúa >> Trong bài có câu: “Bọn trẻ chúng tôi ngâm mình cả buổi, da đứa nào cũng đen nhẻm.”
Vì sao bến sông không còn đò? = Vì đã có cầu | Vì sông cạn | Vì người lái đò già | Vì đò bị trôi >> Trong bài có câu: “Nay đã có cầu, đò không còn nữa.”
Vì sao bố cho xe chạy chậm khi qua cầu? = Vì bố nhớ con sông tuổi thơ | Vì cầu hẹp | Vì sợ xe hỏng | Vì đường đông >> Bố muốn “nghe xem con sông có còn gọi mình không”.
Câu nào có dùng biện pháp nhân hóa? = Con sông gọi bố | Da đứa nào cũng đen nhẻm | Nay đã có cầu | Bến sông thơm mùi bùn non >> Con sông biết “gọi” như người.

Phiên chợ vùng cao họp từ lúc sương còn chưa tan. Người Mông, người Dao, người Tày từ các bản đổ về, váy áo rực rỡ như vườn hoa di động. Người dắt con lợn cắp nách, người gùi măng, mật ong, thổ cẩm. Bên chảo thắng cố nghi ngút khói, các cụ già nâng chén hỏi thăm nhau. Đến chợ không chỉ để mua bán. Có người đi bộ nửa ngày đường, chẳng mua gì, chỉ để gặp một người bạn cũ.
Phiên chợ bắt đầu khi nào? = Từ lúc sương chưa tan | Giữa trưa | Chập tối | Nửa đêm >> Câu đầu bài: “Phiên chợ vùng cao họp từ lúc sương còn chưa tan.”
Váy áo của mọi người được so sánh với gì? = Vườn hoa di động | Cầu vồng | Đàn bướm | Ruộng bậc thang >> Trong bài có câu: “váy áo rực rỡ như vườn hoa di động”.
Ngoài mua bán, người ta đến chợ để làm gì? = Gặp gỡ, thăm hỏi nhau | Thi chạy | Học chữ | Trồng rừng >> Có người đi nửa ngày đường “chỉ để gặp một người bạn cũ”.
Hàng hóa nào có trong phiên chợ? = Măng, mật ong, thổ cẩm | Tôm, cua, cá biển | Dừa, khóm, mít | Muối, nước mắm >> Trong bài có câu: “người gùi măng, mật ong, thổ cẩm”.
Trạng ngữ của câu “Bên chảo thắng cố, các cụ già hỏi thăm nhau.” là: = Bên chảo thắng cố | các cụ già | hỏi thăm nhau | nhau >> Trả lời câu hỏi “Ở đâu?”.

Khách đến làng gốm quê Diễm thường ngạc nhiên: đi đâu cũng thấy tiếng bàn xoay rì rì. Cục đất sét xám xịt qua tay ông Diễm từ từ lớn lên, thon lại rồi thành chiếc bình. Diễm được giao việc vẽ hoa lên bình. Chiếc đầu tiên cô vẽ bị lem hết men. Ông không trách, chỉ đặt nó lên kệ cao nhất: “Để sau này cháu nhìn lại, biết mình bắt đầu từ đâu.”. Bây giờ, bình của Diễm đã theo tàu đi khắp nơi, riêng chiếc bình lem vẫn nằm trên kệ.
Quê Diễm có nghề gì? = Làm gốm | Dệt lụa | Đúc đồng | Làm nón >> Câu đầu bài nhắc đến “làng gốm quê Diễm”.
Công việc của Diễm là gì? = Vẽ hoa lên bình | Xoay bàn đất | Nung gốm | Bán hàng >> Trong bài có câu: “Diễm được giao việc vẽ hoa lên bình.”
Ông làm gì với chiếc bình bị lem? = Đặt lên kệ cao nhất | Đập đi | Bán rẻ | Vẽ lại >> Ông “chỉ đặt nó lên kệ cao nhất”.
Ông giữ chiếc bình lem để làm gì? = Để cháu nhớ bước khởi đầu của mình | Để khoe khách | Để đựng hoa | Để phạt cháu >> Ông nói: “Để sau này cháu nhìn lại, biết mình bắt đầu từ đâu.”.
Từ nào là tính từ? = xám xịt | bàn xoay | đặt | làng gốm >> “xám xịt” chỉ màu của đất sét. “đặt” là động từ; “bàn xoay”, “làng gốm” là danh từ.`);

  ADD(4, 'binhyen', `
Ở làng nọ có hai cậu bé hay cãi nhau vì một gốc me nằm giữa ranh giới hai nhà. Me chín, ai cũng giành phần nhiều. Một hôm bão lớn, cành me gãy đè sập cả hai chuồng gà. Hai cậu phải cùng nhau dựng lại chuồng, cùng chống cho cây khỏi đổ. Xong việc, cả hai ngồi phịch dưới gốc me, chia nhau quả me chua cuối cùng, nhăn mặt rồi phá lên cười. Từ đó, hàng rào giữa hai nhà có thêm một cánh cửa nhỏ.
Hai cậu bé cãi nhau vì điều gì? = Vì giành quả me | Vì con gà | Vì quả bóng | Vì hàng rào >> Trong bài có câu: “Me chín, ai cũng giành phần nhiều.”
Cơn bão gây ra chuyện gì? = Cành me gãy đè sập chuồng gà | Hai nhà bị ngập | Cây me bật gốc | Gà chạy mất >> Trong bài có câu: “cành me gãy đè sập cả hai chuồng gà”.
Điều gì giúp hai cậu làm hòa? = Cùng nhau dựng chuồng, chống cây | Bố mẹ bắt xin lỗi | Me hết quả | Một cậu chuyển nhà >> Cùng làm việc, hai cậu hiểu và gần nhau hơn.
Cánh cửa nhỏ trên hàng rào có ý nghĩa gì? = Hai nhà đã thân thiết, qua lại với nhau | Hàng rào bị hỏng | Gà cần lối đi | Hai nhà vẫn giận nhau >> Có cửa thì hai bên sang chơi với nhau dễ dàng.
Chủ ngữ trong câu “Hai cậu phải cùng nhau dựng lại chuồng.” là: = Hai cậu | phải cùng nhau | dựng lại chuồng | chuồng >> Hỏi “Ai phải cùng nhau dựng lại chuồng?”.

Trạm cứu hộ gấu nằm dưới chân núi. Gấu Miu từng bị nhốt mười hai năm trong chiếc lồng sắt chật hẹp. Ngày đầu được thả ra bãi cỏ, Miu chỉ dám đi vòng quanh một khoảng bằng đúng chiếc lồng cũ. Các cô chú đặt mật ong mỗi ngày xa thêm một chút. Một tháng sau, Miu đã trèo lên cây cao nhất, nằm vắt vẻo đón nắng. Cô chăm sóc đứng dưới nhìn lên, vừa cười vừa lau nước mắt.
Trước khi về trạm, gấu Miu sống thế nào? = Bị nhốt trong lồng sắt chật hẹp | Sống tự do trong rừng | Làm xiếc | Sống ở vườn quốc gia >> Trong bài có câu: “Gấu Miu từng bị nhốt mười hai năm trong chiếc lồng sắt chật hẹp.”
Vì sao ngày đầu Miu chỉ đi vòng quanh một khoảng nhỏ? = Vì đã quen với chiếc lồng cũ | Vì bãi cỏ nhỏ | Vì bị xích | Vì đau chân >> Miu đi trong “một khoảng bằng đúng chiếc lồng cũ”.
Các cô chú đặt mật ong xa dần để làm gì? = Giúp Miu mạnh dạn đi xa hơn | Để Miu nhịn đói | Để trêu Miu | Để ong đến ăn >> Mỗi ngày xa thêm một chút, Miu tập quen dần với tự do.
Vì sao cô chăm sóc vừa cười vừa lau nước mắt? = Vì vui mừng, xúc động | Vì nắng chói | Vì sợ Miu ngã | Vì phải chia tay >> Miu đã thật sự được sống tự do.
Bài đọc muốn nhắn nhủ điều gì? = Hãy để động vật hoang dã được sống tự do | Nên nuôi gấu ở nhà | Gấu rất thích lồng | Mật ong rất tốt >> Nhốt gấu trong lồng là làm khổ chúng.

Lớp học trực tuyến hôm nay có mười hai ô hình, mười hai đất nước. Bạn A-min ở vùng sa mạc giơ lên một nắm cát vàng. Bạn Yu-ki khoe cành anh đào. Đến lượt Thảo, bạn cho cả lớp xem chiếc nón lá. Mỗi người nói một thứ tiếng, vậy mà khi cô bật bài hát, ai cũng vẫy tay theo nhịp. Trước khi tắt máy, A-min viết: “Hẹn gặp ở nhà bạn nhé!”. Thảo nhìn quả địa cầu trên bàn, thấy Trái Đất bỗng nhỏ như một ngôi làng.
Lớp học có các bạn đến từ mấy đất nước? = Mười hai | Hai | Mười | Hai mươi >> Câu đầu bài: “mười hai ô hình, mười hai đất nước”.
Thảo giới thiệu vật gì của Việt Nam? = Chiếc nón lá | Cành anh đào | Nắm cát | Áo dài >> Trong bài có câu: “bạn cho cả lớp xem chiếc nón lá”.
Điều gì giúp các bạn hòa chung dù khác tiếng nói? = Âm nhạc | Tranh vẽ | Trò chơi điện tử | Món ăn >> Khi cô bật bài hát, “ai cũng vẫy tay theo nhịp”.
Vì sao Thảo thấy Trái Đất nhỏ như một ngôi làng? = Vì các bạn ở xa mà gần gũi, thân thiết | Vì quả địa cầu nhỏ | Vì Thảo đã đi khắp nơi | Vì máy tính nhỏ >> Bạn bè khắp nơi gặp nhau, thân như người cùng làng.
Dấu gạch nối trong tên “A-min”, “Yu-ki” dùng để làm gì? = Nối các tiếng trong tên nước ngoài | Đánh dấu lời nói | Đánh dấu ý liệt kê | Kết thúc câu >> Tên riêng nước ngoài phiên âm được nối các tiếng bằng dấu gạch nối.`);

  /* ================= ĐÁP ÁN SAI DÀI TƯƠNG ĐƯƠNG (để câu đúng không lộ vì dài hơn) ================= */
  `
2 Nhờ đâu Na không quên hộp bút? = Nhờ mẹ đứng cửa nhắc | Nhờ bạn gọi điện báo | Nhờ bố xếp cặp giúp
2 Đến trưa, Tuấn làm được gì? = Đi ra tận chợ cùng với bố | Đi một vòng, bố giữ xe phía sau | Vẫn chưa đi được chút nào
2 Vì sao áo bác ướt một bên vai? = Vì bác quên mang ô ở nhà | Vì chiếc ô bị rách một góc | Vì bác vừa đi tưới cây về
2 Việc làm của Mi thể hiện điều gì? = Thích được bà khen ngoan | Muốn bà cho đi chơi | Sợ bị bà nhắc nhở
2 Tối nào Ngân cũng làm gì? = Ngồi viết thư cho bố | Vẽ tranh tặng bố | Xem ti vi cùng mẹ
2 Cuối cùng, hai anh em ăn cam thế nào? = Em ăn nửa to, anh ăn nửa nhỏ | Để dành cả quả cho mẹ | Anh ăn hết vì học bài mệt
2 Câu chuyện khen điều gì? = Mẹ mua được cam rất ngon | Quân học bài rất chăm chỉ | Quyên biết bóc cam khéo
2 Chim sâu làm gì? = Ngủ say ở trong tổ | Bay đi tránh rét | Tranh nhau quả quất vàng
2 Vì sao giọt nước rơi xuống hồ? = Vì trời nắng to làm khô lá | Vì chiếc lá bị rách | Vì cơn mưa lại đổ xuống
2 Hai bố con làm gì? = Mang rùa về nhà nuôi | Chụp ảnh rùa rồi đi tiếp | Gọi người đến bắt rùa
2 Vì sao Khôi nhặt rác trên bãi biển? = Để đổi lấy tiền mua quà | Vì bố bắt Khôi phải làm | Để tìm những vỏ sò đẹp
2 Vì sao ông không làm vội? = Vì trong nhà đã hết tre | Vì ông đang bị đau tay | Vì khách trả ít tiền quá
2 Hiển học bằng cách nào? = Nhờ mẹ dạy vào buổi tối | Mua sách về nhà tự đọc | Vào lớp ngồi cùng các bạn
4 “Im phăng phắc” cho thấy cả lớp thế nào? = Buồn ngủ, không muốn nghe | Tức giận vì bạn đọc sai | Lo lắng vì sắp đến giờ diễn
4 Vì sao lúc đầu Kiệt không ngủ được? = Vì chiếc lều quá nóng | Vì bụng đói cồn cào | Vì nhớ bố mẹ ở nhà
4 Kiệt rút ra được điều gì? = Rừng ban đêm rất nguy hiểm | Đi rừng phải có đèn thật sáng | Ở thành phố nhìn sao rõ hơn
4 Chi tiết nào cho thấy An rất cẩn thận, kiên trì? = Muốn tặng bà mà không có tiền | Dán giấy màu bên ngoài hộp | Tặng quà cho bà ngắm mãi
4 Vì sao bà cho là chiếc hộp đẹp nhất? = Vì chiếc hộp được mua rất đắt tiền | Vì hộp được mang từ nơi xa về | Vì trong hộp đựng nhiều bánh ngon
4 Páo gặp khó khăn gì? = Cả xóm không có nước để dùng | Đường xuống chợ quá xa và dốc | Không biết đóng xe bằng gỗ
4 Páo nảy ra ý tưởng từ đâu? = Từ một cuốn sách ở thư viện | Từ lời gợi ý của thầy giáo | Từ chiếc xe đạp cũ của bố
4 Cô giáo muốn dạy các bạn điều gì? = Vẽ tranh thì phải giữ giấy thật sạch | Giấy hỏng thì nên bỏ đi, lấy tờ khác | Cả lớp vẽ giống nhau thì mới đẹp
4 Lời hô của khán giả cho thấy điều gì? = Họ muốn được về nhà ngay | Họ khó chịu vì đèn quá sáng | Họ chưa nghe rõ bài hát
4 Vân ghi gì vào sổ tay? = Số điểm đạt được mỗi ngày | Tên các bạn trong lớp | Những món ăn mình thích
4 Bài đọc muốn nói điều gì? = Không nên có ước mơ quá xa vời | Chỉ cần mơ ước là sẽ thành công | Ước mơ của mình phải giống bạn bè
4 Ước mơ của Tuệ là gì? = Trở thành người lái đò giỏi | Vẽ thật nhiều cây cầu đẹp | Được lên thành phố học
4 Tuệ đặt sỏi lên cầu que kem để làm gì? = Trang trí cho cây cầu thật đẹp | Giữ cho cầu khỏi bị gió bay | Đếm xem mình có bao nhiêu viên
4 Câu “Con đang làm móng rồi mà bố!” có ý gì? = Tuệ đang cùng mọi người đào móng ngoài sông | Tuệ muốn bố đừng hỏi về cây cầu nữa | Tuệ đã làm xong cầu thật rồi
4 Vì sao hồi nhỏ bà không được đi học? = Vì trường quá xa, đường khó đi | Vì bà hay ốm, phải ở nhà | Vì bà thích làm ruộng hơn đi học
4 Vì sao mắt bà rưng rưng? = Vì buồn khi nhớ lại các em | Vì tiếc lá thư viết chưa đẹp | Vì ngồi viết lâu nên mỏi mắt
4 Vì sao Lộc không ước có đũa thần? = Vì sợ đũa thần rơi vào tay kẻ xấu | Vì các bạn đã ước hết điều hay rồi | Vì Lộc chưa nghĩ ra điều ước nào
4 Vì sao cụ Bảy rơm rớm nước mắt? = Vì nhớ lại ngôi nhà cũ của mình | Vì đau chân không đi lại được | Vì giận bọn trẻ làm ồn trước cửa
4 Chú có tiền mua nước nhờ đâu? = Người bệnh góp mỗi ngày | Bệnh viện trả tiền cho chú | Bán bánh mì trước cổng
4 Bài đọc ca ngợi điều gì? = Cuộc sống giàu có ở thành phố | Tài lái xe giỏi của chú Lực | Bệnh viện có nhiều bác sĩ giỏi
4 Vì sao trời rét mà cô thấy ấm? = Vì cô mặc thêm áo ấm và đi găng tay | Vì cô vừa đi vừa hốt rác rất nhanh | Vì pháo hoa sáng rực cả bầu trời
4 Bình làm quen với Vện bằng cách nào? = Bế ngay nó về nhà nuôi | Huýt sáo gọi nó lại gần | Buộc dây rồi dắt nó đi chơi
4 Vì sao cả đoàn đứng lặng? = Vì mệt sau một đoạn đường dài | Vì trời nắng gắt quá | Vì sợ cô giáo nhắc nhở
4 Vì sao thầy giáo lặng đi một lát? = Vì thầy không nghe rõ câu hỏi | Vì thầy giận Thành hỏi nhiều | Vì thầy mệt sau buổi lao động
4 Trong bài, dấu ngoặc kép dùng để làm gì? = Đánh dấu tên các cuốn sách được nhắc đến | Đánh dấu phần chú thích thêm | Đánh dấu các ý trong một đoạn liệt kê
4 Vì sao bánh hơi thô mà các cháu ăn thật chậm? = Vì bánh vừa chín, còn nóng quá | Vì bánh không ngon như bánh mua | Vì trước đó các cháu đã ăn no
4 Người xưa mang theo chiếu và nẹp tre cho thấy điều gì? = Họ định dựng nhà để ở lại đảo | Họ mang hàng ra đảo để bán | Họ quen ngủ trên thuyền nhiều ngày
4 Vì sao những chấm nhỏ trở nên “lớn lao vô cùng”? = Vì tấm bản đồ được phóng to lên | Vì Nguyên đứng sát tủ kính hơn | Vì cô thuyết minh chỉ tay vào đó
4 Đi xa, tác giả nhớ điều gì? = Vị mặn của gió biển quê nhà | Tiếng còi xe trên phố đông | Ánh đèn sáng rực mỗi đêm
4 Vì sao da các bạn nhỏ đen nhẻm? = Vì phơi lúa giữa trưa nắng | Vì chăn trâu ngoài đồng cả ngày | Vì nghịch bùn mà không chịu tắm
4 Vì sao bố cho xe chạy chậm khi qua cầu? = Vì cầu hẹp và rất đông xe | Vì bố sợ xe bị hỏng | Vì muốn cả nhà chụp ảnh
4 Ông giữ chiếc bình lem để làm gì? = Để khoe với khách đến thăm làng | Để phạt cháu vì làm hỏng | Để dành cắm hoa ngày Tết
4 Bài học rút ra là gì? = Ai nói to hơn thì người đó đúng | Không nên làm việc chung với ai cả | Khi tranh cãi phải giành phần hơn
4 Cơn bão gây ra chuyện gì? = Nước ngập vào sân cả hai nhà | Cây me bật gốc đổ ra đường | Đàn gà của hai nhà chạy mất
4 Điều gì giúp hai cậu làm hòa? = Bố mẹ bắt hai cậu xin lỗi nhau | Cây me không còn quả nữa | Một nhà chuyển đi nơi khác
4 Cánh cửa nhỏ trên hàng rào có ý nghĩa gì? = Hàng rào bị bão làm hỏng, chưa sửa xong | Đàn gà có lối đi lại giữa hai nhà | Hai nhà vẫn muốn ngăn cách nhau
4 Vì sao ngày đầu Miu chỉ đi vòng quanh một khoảng nhỏ? = Vì bãi cỏ của trạm quá chật | Vì chân bị đau không đi xa được | Vì vẫn còn bị xích vào gốc cây
4 Các cô chú đặt mật ong xa dần để làm gì? = Để Miu ăn ít đi cho đỡ béo | Để dụ đàn ong rừng bay đến | Để đưa Miu quay lại chiếc lồng
4 Bài đọc muốn nhắn nhủ điều gì? = Nên nuôi gấu ở nhà để chăm sóc tốt hơn | Gấu quen ở lồng thì không nên thả ra | Mật ong là thức ăn tốt nhất cho gấu
4 Vì sao Thảo thấy Trái Đất nhỏ như một ngôi làng? = Vì quả địa cầu trên bàn rất nhỏ | Vì Thảo đã được đi thăm nhiều nước | Vì các bạn đều nói chung một thứ tiếng
4 Dấu gạch nối trong tên “A-min”, “Yu-ki” dùng để làm gì? = Đánh dấu lời nói của nhân vật | Đánh dấu các ý được liệt kê | Đánh dấu phần giải thích thêm`.trim().split('\n').forEach(l => {
    const g = +l[0], i = l.indexOf(' = '), q = l.slice(2, i), w = l.slice(i + 3).split(' | ');
    const hit = Object.values(TV_DEBUG.RD[g]).flat().flatMap(P => P.qs).filter(x => x[0] === q);
    if (hit.length !== 1) { (window.LURE_ERR = window.LURE_ERR || []).push(g + ' ' + hit.length + ' ' + q); return; }
    hit[0][2] = w;
  });
})();

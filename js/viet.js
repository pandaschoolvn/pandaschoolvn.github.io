/* PandaSchool – Luyện viết Tiếng Việt lớp 2–5 (viết đoạn văn, bài văn, thư, đơn, báo cáo…) theo tuần. Đề, gợi ý và bài mẫu tự soạn.
   Cú pháp kho: “@ tuần đầu-tuần cuối | số câu tối thiểu | đề bài”, rồi:
     ? câu hỏi tìm ý   * từ ngữ gợi ý (cách nhau dấu ;)   ! điều cần nhớ   M mở bài/mở đoạn   T thân   K kết */
'use strict';
(() => {
  const RAW = {
    2: `
@ 1-3 | 4 | Viết 4–5 câu giới thiệu về bản thân em.
? Em tên là gì? Em học lớp nào, trường nào?
? Em thích làm gì? Em học tốt môn nào?
? Lớn lên, em muốn làm nghề gì?
* tên là; học sinh lớp 2; thích nhất; ước mơ; chăm chỉ; vui vẻ
! Mỗi ý viết thành một câu. Đầu câu viết hoa, cuối câu có dấu chấm.
M Mình tên là Ngọc Mai, học sinh lớp 2A.
T Mình thích vẽ tranh và chơi nhảy dây. Ở lớp, mình học tốt nhất môn Tiếng Việt. Cuối tuần, mình thường giúp mẹ tưới cây.
K Lớn lên, mình muốn trở thành cô giáo.
@ 3-5 | 4 | Viết 3–5 câu kể về một việc em đã làm ở nhà.
? Em đã làm việc gì? Vào lúc nào?
? Em làm việc đó như thế nào?
? Làm xong, em cảm thấy ra sao?
* quét nhà; nhặt rau; gấp quần áo; sạch bong; cẩn thận; vui sướng
! Kể theo thứ tự: việc làm trước kể trước, việc làm sau kể sau.
M Sáng Chủ nhật, em giúp mẹ quét nhà.
T Đầu tiên, em xếp gọn ghế vào một góc. Sau đó, em quét từ trong nhà ra ngoài hiên. Em hót rác rồi đổ vào thùng.
K Nhìn nhà sạch bong, em rất vui.
@ 5-7 | 4 | Viết 4–5 câu kể về thầy giáo hoặc cô giáo của em.
? Thầy (cô) tên là gì? Dạy em lớp mấy?
? Thầy (cô) có điểm gì em nhớ nhất: giọng nói, nụ cười, cách dạy…?
? Tình cảm của em với thầy (cô) thế nào?
* hiền; dịu dàng; giọng nói ấm áp; ân cần; yêu quý; kính trọng
! Dùng từ chỉ đặc điểm để người đọc hình dung được thầy cô.
M Cô giáo chủ nhiệm lớp em tên là Lan.
T Cô có mái tóc dài và nụ cười rất tươi. Giọng cô giảng bài ấm áp, dễ hiểu. Khi bạn nào viết chưa đẹp, cô ân cần cầm tay hướng dẫn.
K Em rất yêu quý cô.
@ 7-8 | 4 | Viết 3–4 câu giới thiệu một đồ dùng học tập của em.
? Đồ dùng đó là gì? Em có từ khi nào?
? Nó có hình dáng, màu sắc thế nào?
? Nó giúp gì cho em? Em giữ gìn nó ra sao?
* hộp bút; màu xanh; nhỏ xinh; bền; giữ gìn; người bạn
! Nên tả từ bao quát (hình dáng) đến chi tiết (màu sắc, bộ phận).
M Em có một chiếc hộp bút màu xanh da trời.
T Hộp bút hình chữ nhật, dài hơn gang tay của em. Mặt trên in hình chú gấu trúc đang đọc sách. Nhờ có nó, bút thước của em luôn gọn gàng.
K Em luôn giữ hộp bút sạch sẽ.
@ 10-13 | 4 | Viết 4–5 câu tả một đồ chơi em yêu thích.
? Đồ chơi đó là gì? Ai tặng em?
? Đồ chơi có hình dáng, màu sắc, điểm gì đặc biệt?
? Em thường chơi với nó khi nào?
* gấu bông; mềm mại; đôi mắt tròn; xinh xắn; bộ lắp ghép; thích thú
! Câu tả hay thường có từ chỉ màu sắc, hình dáng.
M Sinh nhật em, bà tặng em một chú gấu bông.
T Chú có bộ lông màu nâu, mềm mại. Đôi mắt chú tròn và đen như hai hạt nhãn. Buổi tối, em thường ôm chú và kể chuyện ở lớp cho chú nghe.
K Em coi gấu bông như một người bạn thân.
@ 14-17 | 4 | Viết 3–5 câu kể về một việc người thân đã làm cho em.
? Người thân đó là ai?
? Người đó đã làm gì cho em?
? Em có suy nghĩ, tình cảm gì về việc đó?
* chăm sóc; đan khăn; nấu cháo; đưa đón; ấm áp; biết ơn; thương yêu
! Câu cuối nên nói tình cảm của em với người thân.
M Hôm em bị ốm, mẹ đã thức suốt đêm chăm em.
T Mẹ lau mặt cho em bằng khăn ấm. Mẹ nấu bát cháo hành thơm phức rồi bón cho em từng thìa. Thỉnh thoảng, mẹ lại đặt tay lên trán em xem còn nóng không.
K Em thương mẹ nhiều lắm!
@ 19-22 | 4 | Viết 3–5 câu tả một đồ vật giúp em tránh nắng hoặc tránh mưa.
? Đồ vật đó là gì (nón, mũ, ô, áo mưa)?
? Nó có hình dáng, màu sắc, chất liệu thế nào?
? Nó có ích gì cho em?
* chiếc ô; mái vòm; cán ô; chống thấm; rực rỡ; che nắng; che mưa
! Đừng quên nói ích lợi của đồ vật.
M Em có một chiếc ô nhỏ màu vàng.
T Khi mở ra, chiếc ô tròn như một cây nấm. Trên ô in những bông hoa cúc trắng. Cán ô cong cong, cầm rất vừa tay em.
K Nhờ có ô, em đi học không sợ nắng, sợ mưa.
@ 23-26 | 4 | Viết 3–5 câu kể về việc em đã làm để bảo vệ môi trường (hoặc chăm sóc cây, con vật).
? Em đã làm việc gì? Cùng với ai?
? Em làm như thế nào?
? Việc đó có ích lợi gì?
* nhặt rác; tưới cây; trồng hoa; xanh tươi; sạch đẹp; góp phần
! Kể rõ từng bước, dùng từ “đầu tiên”, “sau đó”, “cuối cùng”.
M Chiều thứ Bảy, em cùng bố trồng một cây hoa giấy trước cổng.
T Đầu tiên, bố đào một cái hố nhỏ. Em đặt cây xuống hố rồi vun đất quanh gốc. Cuối cùng, em tưới nước cho cây thật nhẹ tay.
K Em mong cây mau lớn để ngõ nhà em thêm đẹp.
@ 28-34 | 4 | Viết 4–5 câu kể về một buổi đi chơi hoặc một cảnh đẹp em đã được xem.
? Em đi đâu, đi cùng ai, vào dịp nào?
? Ở đó có những cảnh gì đẹp?
? Em đã làm gì? Em cảm thấy thế nào?
* bãi biển; mênh mông; cát vàng; mát rượi; thích thú; nhớ mãi
! Chọn 2–3 cảnh em nhớ nhất để kể, không kể lan man.
M Hè vừa rồi, cả nhà em đi biển Sầm Sơn.
T Biển rộng mênh mông, nước xanh biếc. Từng đợt sóng nối nhau chạy vào bờ. Em cùng chị xây lâu đài cát và nhặt vỏ sò.
K Em mong hè năm sau lại được đi biển.`,
    3: `
@ 1-2 | 5 | Viết đoạn văn (5–7 câu) kể lại một hoạt động em đã cùng làm với người thân.
? Hoạt động đó là gì? Em làm cùng ai, vào lúc nào, ở đâu?
? Mọi người đã làm những gì? Việc nào trước, việc nào sau?
? Em cảm thấy thế nào khi làm việc cùng người thân?
* cùng nhau; đầu tiên; tiếp theo; cuối cùng; hì hục; rộn rã tiếng cười; ấm áp
! Câu đầu giới thiệu hoạt động. Các câu sau kể theo thứ tự. Câu cuối nêu cảm xúc.
M Tối thứ Bảy tuần trước, cả nhà em cùng nhau gói sủi cảo.
T Mẹ nhào bột và trộn nhân thịt với rau. Bố cán bột thành những miếng tròn, mỏng. Em và chị xúc nhân, gập đôi miếng bột rồi nặn mép cho kín. Mấy chiếc đầu tiên của em méo mó khiến cả nhà bật cười. Làm mãi, tay em khéo dần, sủi cảo cũng đẹp hơn.
K Em thích nhất những buổi tối cả nhà cùng vào bếp như thế.
@ 2-3 | 5 | Viết đoạn văn (5–7 câu) giới thiệu về bản thân em với các bạn mới.
? Em tên gì, học lớp nào? Nhà em ở đâu (chỉ cần nói tên xã, phường)?
? Em có sở thích, năng khiếu gì?
? Em có điểm nào muốn cố gắng hơn? Em mong gì ở bạn mới?
* rất vui được làm quen; sở thích; năng khiếu; say mê; cố gắng; tình bạn
! Giới thiệu những điều riêng của em để các bạn nhớ. Không cần nói số nhà, số điện thoại.
M Chào các bạn, mình là Gia Hân, học sinh lớp 3B.
T Mình rất thích bơi và đọc truyện tranh. Mùa hè năm nay, mình đã bơi được hết chiều ngang bể. Mình học khá môn Toán nhưng chữ viết còn chưa đẹp nên đang tập viết mỗi tối. Ở nhà, mình có một em trai rất hay cười.
K Mình mong được làm bạn với tất cả các bạn.
@ 3-4 | 5 | Viết đoạn văn (5–7 câu) nêu các bước làm một món ăn đơn giản mà em biết.
? Món ăn đó là gì? Cần những nguyên liệu nào?
? Làm lần lượt những bước nào?
? Món ăn làm xong trông thế nào, ăn ra sao?
* nguyên liệu; đầu tiên; sau đó; tiếp đến; đảo đều; vàng ruộm; thơm phức
! Mỗi bước viết một câu, theo đúng thứ tự. Việc dùng dao, bếp cần có người lớn giúp.
M Em biết làm món trứng đúc thịt cùng mẹ.
T Nguyên liệu gồm hai quả trứng, một ít thịt băm và hành lá. Đầu tiên, em đập trứng vào bát, cho thịt, hành và chút nước mắm rồi đánh đều. Sau đó, mẹ đun nóng dầu trong chảo và đổ trứng vào. Khi mặt dưới vàng, mẹ lật trứng để chín cả hai mặt.
K Món trứng vàng ruộm, thơm phức, cả nhà ai cũng khen.
@ 4-4 | 5 | Viết đoạn văn (5–7 câu) nêu cảm nghĩ của em về một người bạn.
? Bạn tên gì? Em quen bạn khi nào?
? Bạn có điểm gì đáng quý (tính tình, việc làm)?
? Kỉ niệm nào làm em nhớ nhất? Em nghĩ gì về bạn?
* thân thiết; tốt bụng; vui tính; chia sẻ; giúp đỡ; quý mến
! Nêu một việc bạn đã làm thật cụ thể, đừng chỉ viết “bạn rất tốt”.
M Minh Khôi là người bạn em quý nhất ở lớp.
T Khôi vui tính, lúc nào cũng có chuyện cười để kể. Bạn còn rất tốt bụng. Hôm em quên áo mưa, Khôi đã che chung ô và đưa em về tận nhà dù phải đi vòng. Vai áo bạn ướt sũng mà bạn vẫn cười.
K Em thầm hứa sẽ luôn là người bạn tốt của Khôi.
@ 5-5 | 5 | Viết đoạn văn (5–7 câu) nêu tình cảm, cảm xúc của em với một người mà em yêu quý.
? Người đó là ai? Có quan hệ thế nào với em?
? Điều gì ở người đó làm em yêu quý?
? Em thể hiện tình cảm của mình bằng cách nào?
* yêu quý; kính trọng; ân cần; trìu mến; nhớ mãi; biết ơn
! Dùng từ chỉ tình cảm: yêu, thương, nhớ, quý, biết ơn…
M Người em yêu quý nhất ở trường là cô Hạnh thủ thư.
T Cô luôn đón chúng em bằng nụ cười hiền hậu. Cô nhớ từng bạn thích đọc loại sách nào. Có lần em buồn vì bị điểm kém, cô đưa em một cuốn truyện vui và ngồi trò chuyện với em. Nghe cô nói, em thấy lòng nhẹ hẳn.
K Em rất biết ơn và luôn mong được gặp cô mỗi ngày.
@ 6-8 | 6 | Viết đơn xin phép nghỉ học (ghi đủ: tên nước – tiêu ngữ, ngày tháng, tên đơn, kính gửi, giới thiệu, lí do, lời hứa, kí tên).
? Đơn gửi cho ai? Em tên gì, học lớp nào?
? Em xin nghỉ ngày nào? Vì lí do gì?
? Em hứa điều gì? Cuối đơn cần có chữ kí của ai?
* Cộng hòa xã hội chủ nghĩa Việt Nam; Độc lập – Tự do – Hạnh phúc; Kính gửi; Em xin phép; Em xin hứa; trân trọng cảm ơn
! Đơn viết ngắn gọn, đúng sự thật, xưng “em”, lời lẽ lễ phép.
M CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập – Tự do – Hạnh phúc<br>…, ngày … tháng … năm …<br><b>ĐƠN XIN PHÉP NGHỈ HỌC</b><br>Kính gửi: Cô giáo chủ nhiệm lớp 3A.
T Em tên là Nguyễn Hà My, học sinh lớp 3A. Em viết đơn này xin phép cô cho em nghỉ học ngày thứ Năm. Lí do: em bị sốt, bác sĩ dặn phải nghỉ ở nhà. Em xin hứa sẽ chép bài và làm bài tập đầy đủ.
K Em trân trọng cảm ơn cô!<br>Ý kiến của phụ huynh … &nbsp; Người viết đơn: Hà My
@ 7-8 | 4 | Viết thông báo về một buổi sinh hoạt của lớp (hoặc của câu lạc bộ).
? Thông báo về việc gì? Ai cần biết?
? Buổi sinh hoạt diễn ra lúc nào, ở đâu?
? Mọi người cần chuẩn bị gì?
* THÔNG BÁO; thời gian; địa điểm; nội dung; chuẩn bị; mời các bạn
! Thông báo phải đủ: việc gì, khi nào, ở đâu, ai tham gia, ai thông báo.
M <b>THÔNG BÁO</b><br>Về việc tổ chức buổi giới thiệu sách của lớp 3A
T Thời gian: 14 giờ, thứ Sáu tuần này. Địa điểm: thư viện trường. Nội dung: mỗi tổ giới thiệu một cuốn sách hay. Các bạn chuẩn bị sách và tập nói trước ở nhà.
K Mời các bạn có mặt đúng giờ!<br>Lớp trưởng: Bảo An
@ 10-10 | 5 | Viết đoạn văn (5–7 câu) tả ngôi nhà của em.
? Nhà em ở đâu? Nhìn từ xa, ngôi nhà thế nào?
? Tường, cửa, sân, phòng… có gì đáng nhớ?
? Em thích nhất góc nào? Vì sao?
* nằm nép mình; mái ngói đỏ tươi; khung cửa sổ; giàn hoa; ấm cúng; góc học tập
! Tả từ ngoài vào trong hoặc từ dưới lên trên cho có thứ tự.
M Nhà em nằm nép mình cuối một con ngõ nhỏ.
T Ngôi nhà hai tầng quét vôi màu vàng nhạt. Trước cửa, giàn hoa giấy nở đỏ rực như một tấm rèm. Bước vào trong là phòng khách nhỏ có bộ bàn ghế gỗ của ông để lại. Em thích nhất góc học tập bên cửa sổ, nơi sáng nào cũng có nắng ghé vào.
K Đi đâu xa, em cũng mong được trở về ngôi nhà ấm cúng ấy.
@ 11-11 | 5 | Viết đoạn văn (5–7 câu) thể hiện tình cảm của em với một người thân trong gia đình.
? Người thân đó là ai?
? Người đó chăm sóc, yêu thương em như thế nào?
? Em nghĩ gì, làm gì để người đó vui?
* yêu thương; vất vả; dịu dàng; bàn tay chai sạn; ngọt ngào; hiếu thảo
! Nhớ lại một việc nhỏ người thân làm cho em rồi kể ra, tình cảm sẽ thật hơn.
M Trong gia đình, em gần gũi với bà nội nhất.
T Bà năm nay đã ngoài bảy mươi tuổi, tóc bạc trắng như cước. Tối nào bà cũng kể chuyện cổ tích cho em nghe. Tay bà gầy và nhăn nheo nhưng xoa lưng cho em thì ấm lắm. Mỗi lần em đi học về, bà đã đứng đợi sẵn ở cổng.
K Em thương bà nhiều và luôn mong bà sống thật lâu bên em.
@ 12-13 | 5 | Viết đoạn văn (5–7 câu) tả một đồ vật em yêu thích trong nhà hoặc ở lớp.
? Đồ vật đó là gì? Em có nó khi nào?
? Hình dáng, kích thước, màu sắc, chất liệu ra sao?
? Đồ vật có ích gì? Em giữ gìn nó thế nào?
* xinh xắn; bóng loáng; nhẵn mịn; tí hon; tích tắc; người bạn nhỏ
! Thử dùng một hình ảnh so sánh có từ “như”.
M Trên bàn học của em có một chiếc đồng hồ báo thức nhỏ xinh.
T Đồng hồ hình tròn, vỏ nhựa màu xanh lá, trông như một quả táo non. Bên trong, ba chiếc kim chạy đuổi nhau kêu tích tắc. Hai chiếc chuông trên đỉnh giống đôi tai ngộ nghĩnh. Đúng sáu giờ, chuông reo vang gọi em dậy.
K Nhờ có người bạn nhỏ này, em chưa bao giờ đi học muộn.
@ 14-15 | 4 | Viết đoạn văn (4–6 câu) nêu lí do em thích một câu chuyện đã đọc hoặc đã nghe.
? Câu chuyện tên là gì? Em đọc hoặc nghe ở đâu?
? Em thích nhân vật, chi tiết nào nhất?
? Câu chuyện cho em bài học gì?
* câu chuyện; nhân vật; hấp dẫn; cảm động; ý nghĩa; bài học
! Sau ý “em thích…” phải có lí do bắt đầu bằng “vì…”.
M Em rất thích câu chuyện “Cây khế”.
T Em thích vì người em trong truyện hiền lành, chăm chỉ và không tham lam. Chi tiết chim thần chở người em bay qua biển lấy vàng làm em hồi hộp nhất. Còn người anh vì quá tham nên đã gặp nạn.
K Câu chuyện khuyên em sống thật thà, không tham lam.
@ 16-17 | 7 | Viết thư cho một người bạn ở xa.
? Thư viết ở đâu, ngày nào? Gửi cho ai?
? Em hỏi thăm bạn điều gì? Kể gì về mình?
? Em chúc và hẹn bạn điều gì?
* thân mến; dạo này; có khỏe không; mình kể cho bạn nghe; chúc bạn; mong thư bạn
! Thư có 3 phần: đầu thư (nơi, ngày viết, lời chào); nội dung (hỏi thăm, kể chuyện); cuối thư (lời chúc, hẹn, kí tên).
M Hải Phòng, ngày 10 tháng 12 năm …<br>Bảo Ngọc thân mến!
T Lâu rồi chúng mình chưa gặp nhau, bạn có khỏe không? Trong đó trời đã bớt nóng chưa? Ngoài này đang là mùa đông, sáng nào mình cũng phải quàng khăn. Tháng trước, lớp mình thi kéo co và về nhất khối đấy! Mình vẫn giữ chiếc vòng tay bạn tặng hôm chia tay.
K Chúc bạn luôn vui và học giỏi. Hè này bạn ra chơi với mình nhé!<br>Bạn của Ngọc: Thu Trang
@ 19-19 | 5 | Viết đoạn văn (5–7 câu) kể lại diễn biến một hoạt động ngoài trời của trường hoặc lớp em.
? Hoạt động gì? Tổ chức ở đâu, khi nào?
? Lúc đầu, lúc giữa và lúc kết thúc diễn ra thế nào?
? Em và các bạn cảm thấy ra sao?
* sân trường; tiếng còi; hò reo; cổ vũ; sôi nổi; gay cấn; vỡ òa
! Dùng từ nối thời gian: lúc đầu, một lát sau, cuối cùng.
M Thứ Sáu tuần trước, lớp em thi kéo co với lớp 3C trên sân trường.
T Tiếng còi vừa vang lên, hai đội ngả người ra sau, nắm chặt dây. Lúc đầu, sợi dây nhích dần về phía lớp bạn. Chúng em cắn răng, vừa kéo vừa hô “Hai, ba!”. Một lát sau, chiếc khăn đỏ giữa dây từ từ trở lại. Tiếng cổ vũ vang cả sân.
K Khi trọng tài thổi còi báo thắng, chúng em ôm nhau reo hò sung sướng.
@ 20-21 | 5 | Viết đoạn văn (5–7 câu) kể về một lần em trồng cây hoặc chăm sóc cây.
? Em trồng (chăm) cây gì? Cùng ai? Ở đâu?
? Các bước em làm là gì?
? Cây bây giờ thế nào? Em cảm thấy ra sao?
* xới đất; gieo hạt; nảy mầm; tưới nước; mơn mởn; vươn mình; nâng niu
! Tả thêm sự thay đổi của cây để đoạn văn sinh động.
M Đầu năm học, em cùng ông gieo một chậu đỗ xanh ngoài ban công.
T Em xới đất cho tơi rồi thả từng hạt đỗ xuống. Ông dặn em phủ một lớp đất mỏng và tưới thật nhẹ. Ba ngày sau, những mầm non đội đất nhú lên, cong cong như dấu hỏi. Sáng nào em cũng chạy ra xem cây đã cao thêm chưa.
K Nhìn những chiếc lá mơn mởn, em thấy vui vì mình đã chăm cây khéo.
@ 22-22 | 5 | Viết đoạn văn (5–7 câu) nêu tình cảm, cảm xúc của em về một cảnh vật em yêu thích.
? Đó là cảnh gì? Ở đâu? Em ngắm lúc nào?
? Cảnh có màu sắc, âm thanh, mùi hương gì đặc biệt?
? Ngắm cảnh, em thấy thế nào?
* mênh mông; rì rào; thoang thoảng; dịu mát; ngây ngất; bình yên
! Mỗi khi tả một nét của cảnh, thử thêm cảm xúc của em về nét đó.
M Em yêu nhất cánh đồng lúa sau nhà bà ngoại lúc sáng sớm.
T Lúa xanh mướt trải dài đến tận chân đê. Gió thổi, những ngọn lúa rì rào như đang thì thầm trò chuyện. Mùi lúa non thoang thoảng làm em chỉ muốn hít thật sâu. Đứng giữa cánh đồng, em thấy lòng mình thật bình yên.
K Dù ở thành phố, em vẫn luôn nhớ cánh đồng ấy.
@ 23-24 | 5 | Viết đoạn văn (5–7 câu) nêu lí do em thích (hoặc không thích) một nhân vật trong câu chuyện đã đọc.
? Nhân vật nào? Trong câu chuyện nào?
? Nhân vật có lời nói, việc làm gì làm em thích (không thích)?
? Em học được điều gì từ nhân vật đó?
* dũng cảm; thông minh; hiền lành; tham lam; khâm phục; đáng trách; bài học
! Nêu việc làm cụ thể của nhân vật để giải thích lí do.
M Trong truyện “Thạch Sanh”, em thích nhất nhân vật Thạch Sanh.
T Em thích chàng vì chàng rất dũng cảm, dám một mình đánh chằn tinh và đại bàng để cứu người. Chàng còn hiền lành, thật thà, luôn tin tưởng người khác. Bị Lý Thông hãm hại nhưng chàng vẫn tha tội cho hắn. Em rất khâm phục lòng tốt ấy.
K Em muốn học ở Thạch Sanh sự dũng cảm và lòng nhân hậu.
@ 25-26 | 5 | Viết đoạn văn (5–7 câu) nói về ước mơ của em.
? Lớn lên em muốn làm nghề gì (hoặc làm được điều gì)?
? Vì sao em có ước mơ đó?
? Em sẽ làm gì ngay từ bây giờ để đạt ước mơ?
* mơ ước; trở thành; cứu chữa; khám phá; cố gắng; quyết tâm; một ngày không xa
! Đừng chỉ nêu tên nghề, hãy nói rõ lí do và việc em sẽ làm.
M Em ước mơ sau này trở thành bác sĩ thú y.
T Ước mơ ấy bắt đầu từ ngày chú chó Mực nhà em bị ốm nặng. Nhìn cô bác sĩ nhẹ nhàng tiêm thuốc rồi vuốt ve Mực, em thấy cô thật tuyệt vời. Mấy hôm sau, Mực lại chạy nhảy khắp sân. Từ đó, em chăm đọc sách về động vật và học tốt môn Tự nhiên và Xã hội.
K Em tin nếu cố gắng, ước mơ của em sẽ thành sự thật.
@ 28-28 | 5 | Viết đoạn văn (5–7 câu) nêu tình cảm, cảm xúc của em với quê hương hoặc nơi em sống.
? Quê hương (nơi em sống) ở đâu?
? Nơi đó có cảnh vật, con người, món ăn nào đáng nhớ?
? Tình cảm của em thế nào?
* mảnh đất; con đường làng; dòng sông; thân thuộc; mến khách; tự hào; gắn bó
! Chọn 2–3 hình ảnh gần gũi nhất rồi nói cảm xúc của em.
M Quê em là một làng nhỏ bên bờ sông Đáy.
T Em yêu con đường làng rợp bóng tre, chiều nào cũng vang tiếng trẻ con nô đùa. Em yêu dòng sông hiền hòa, nơi bố dạy em tập bơi. Người quê em mộc mạc, gặp ai cũng cười chào. Mỗi lần về quê, em lại được ăn bánh đúc nóng của bà.
K Em rất tự hào và mong quê mình ngày càng giàu đẹp.
@ 29-29 | 5 | Viết đoạn văn (5–7 câu) nêu cảm xúc về một cảnh đẹp của quê hương, đất nước.
? Cảnh đẹp nào? Em đến đó hoặc xem qua tranh ảnh?
? Điều gì ở cảnh đó làm em ấn tượng nhất?
? Em có mong muốn gì?
* hùng vĩ; thơ mộng; trong xanh; kì diệu; ngỡ ngàng; tự hào; gìn giữ
! Câu cuối có thể nêu mong muốn giữ gìn cảnh đẹp.
M Hè năm ngoái, em được đến thăm vịnh Hạ Long.
T Em ngỡ ngàng khi thấy hàng nghìn hòn đảo nhấp nhô trên mặt nước xanh biếc. Có hòn giống con gà, có hòn lại giống ông lão ngồi câu cá. Thuyền đi vào hang, những khối nhũ đá lấp lánh như trong truyện cổ tích. Em cứ xuýt xoa mãi không thôi.
K Em tự hào vì đất nước mình có cảnh đẹp tuyệt vời như thế.
@ 30-31 | 5 | Viết đoạn văn (5–7 câu) về một nhân vật lịch sử hoặc nhân vật em yêu thích trong câu chuyện đã đọc.
? Nhân vật là ai? Em biết qua câu chuyện nào?
? Nhân vật đã làm được việc gì lớn lao?
? Em có suy nghĩ, tình cảm gì?
* anh hùng; đánh giặc; mưu trí; dũng cảm; lẫm liệt; khâm phục; biết ơn
! Nêu đúng tên nhân vật và viết hoa tên riêng.
M Em rất khâm phục người anh hùng nhỏ tuổi Trần Quốc Toản.
T Vì còn nhỏ, chàng không được dự họp bàn việc đánh giặc. Căm giận quân giặc, chàng đã bóp nát quả cam trong tay lúc nào không biết. Trở về, chàng tập hợp mọi người, rèn vũ khí, may lá cờ thêu sáu chữ vàng rồi lên đường đánh giặc. Tuổi nhỏ mà chí lớn, chàng làm quân giặc khiếp sợ.
K Đọc truyện về chàng, em thấy mình cần sống có ích hơn cho đất nước.
@ 32-32 | 5 | Viết bản tin ngắn (5–6 câu) về một hoạt động của lớp hoặc trường em.
? Tên bản tin là gì?
? Hoạt động gì, ở đâu, khi nào, ai tham gia?
? Hoạt động diễn ra thế nào? Kết quả ra sao?
* bản tin; vừa qua; tham gia; hưởng ứng; thu được; thành công; ý nghĩa
! Bản tin phải trả lời đủ: Ai? Việc gì? Ở đâu? Khi nào? Kết quả?
M <b>Ngày hội “Đổi giấy lấy cây” của trường em</b><br>Sáng thứ Hai vừa qua, trường em tổ chức ngày hội “Đổi giấy lấy cây” tại sân trường.
T Hơn năm trăm học sinh các khối đã tham gia. Mỗi bạn mang giấy vụn đến đổi lấy một chậu cây nhỏ. Sau hai giờ, cả trường thu được gần một tấn giấy.
K Số tiền bán giấy sẽ được dùng mua sách tặng các bạn vùng cao.
@ 33-33 | 5 | Viết đoạn văn (5–7 câu) kể lại một việc làm góp phần bảo vệ môi trường.
? Em (hoặc mọi người) đã làm việc gì? Khi nào, ở đâu?
? Việc đó diễn ra thế nào?
? Kết quả ra sao? Em có suy nghĩ gì?
* thu gom; phân loại rác; chai nhựa; tái chế; sạch bong; góp phần; hành tinh xanh
! Kể cả khung cảnh trước và sau khi làm để thấy ý nghĩa của việc đó.
M Chủ nhật vừa rồi, em cùng các bạn trong xóm dọn sạch bờ mương.
T Trước đó, bờ mương đầy túi ni lông và vỏ hộp. Chúng em đeo găng tay, chia nhau nhặt rác rồi phân loại vào từng bao. Các bác lớn tuổi phát cỏ và trồng thêm hoa mười giờ. Ai cũng mồ hôi nhễ nhại nhưng tiếng cười không ngớt.
K Nhìn bờ mương sạch bong, em hiểu việc nhỏ cũng làm môi trường đẹp hơn.
@ 34-34 | 5 | Viết đoạn văn (5–7 câu) tả bức tranh em vẽ hoặc em thích về Trái Đất.
? Bức tranh vẽ gì? Ai vẽ?
? Trong tranh có những hình ảnh, màu sắc nào?
? Bức tranh muốn nói điều gì? Em nghĩ gì?
* nổi bật; ở giữa; xung quanh; tươi sáng; nắm tay nhau; thông điệp; ngôi nhà chung
! Tả hình ảnh chính ở giữa trước, rồi đến các hình ảnh xung quanh.
M Em rất thích bức tranh “Trái Đất mỉm cười” do bạn Hà An vẽ.
T Nổi bật ở giữa tranh là Trái Đất tròn xoe, có đôi mắt long lanh và nụ cười tươi. Xung quanh, các bạn nhỏ nhiều màu da nắm tay nhau thành một vòng tròn. Phía dưới là cánh rừng xanh và đàn cá bơi trong biển biếc. Màu sắc trong tranh rất tươi sáng.
K Bức tranh nhắc em hãy cùng mọi người giữ gìn ngôi nhà chung.`,
    4: `
@ 1-3 | 6 | Viết đoạn văn nêu ý kiến của em về một câu chuyện đã đọc hoặc đã nghe (vì sao em thích).
? Câu chuyện nào? Của ai hoặc em đọc ở đâu?
? Em thích nội dung, nhân vật hay chi tiết nào? Vì sao?
? Câu chuyện để lại cho em điều gì?
* thú vị; hấp dẫn; nhân vật chính; chi tiết; thông điệp; ấn tượng
! Mở đoạn nêu ý kiến chung; thân đoạn đưa lí do kèm dẫn chứng; kết đoạn khẳng định lại.
M “Rùa và Thỏ” là câu chuyện em đọc nhiều lần mà không chán.
T Em thích câu chuyện trước hết vì kết thúc thật bất ngờ: Rùa chậm chạp lại thắng Thỏ nhanh nhẹn. Em cũng thích nhân vật Rùa. Biết mình chậm, Rùa không nản mà bước từng bước không nghỉ. Còn Thỏ, vì coi thường đối thủ nên ngủ quên giữa đường. Chi tiết Thỏ giật mình tỉnh dậy, chạy cuống cuồng khiến em vừa buồn cười vừa thấy tiếc.
K Câu chuyện nhắc em rằng kiên trì quan trọng hơn tài năng mà chủ quan.
@ 4-6 | 10 | Viết bài văn thuật lại một sự việc em đã chứng kiến hoặc tham gia (ví dụ: một ngày hội, một buổi lao động).
? Sự việc gì? Xảy ra ở đâu, khi nào, có ai tham gia?
? Diễn biến: mở đầu, tiếp theo, kết thúc ra sao?
? Em có cảm nghĩ gì về sự việc đó?
* mở đầu; tiếp đó; sau khi; náo nức; nhộn nhịp; khép lại; đáng nhớ
! Bài văn đủ 3 phần. Thân bài thuật theo thứ tự thời gian, mỗi việc chính một ý.
M Tuần trước, trường em tổ chức Hội chợ sách cũ. Đó là một ngày thật đáng nhớ.
T Từ sáng sớm, sân trường đã nhộn nhịp như ngày hội. Mỗi lớp dựng một gian hàng nhỏ, trang trí bằng dây cờ và hoa giấy. Lớp em bày gần một trăm cuốn sách, cuốn nào cũng được bọc lại cẩn thận.<br>Đúng tám giờ, tiếng trống khai mạc vang lên. Các bạn ùa vào các gian hàng, tiếng mời chào, trả giá ríu rít. Em được phân công giới thiệu sách. Lúc đầu em còn ngượng, sau thấy các em lớp Một chăm chú nghe, em nói mỗi lúc một tự tin hơn. Đến trưa, gian hàng đã vơi quá nửa.<br>Cuối buổi, cô hiệu trưởng thông báo số tiền thu được sẽ dùng xây tủ sách cho một trường miền núi. Cả sân trường vỗ tay vang dội.
K Hội chợ khép lại nhưng em vẫn nhớ mãi niềm vui khi trao đi những cuốn sách. Em mong năm sau lại được tham gia.
@ 7-8 | 6 | Viết báo cáo ngắn về một hoạt động của tổ hoặc nhóm em (ghi: tiêu đề, người gửi – nhận, nội dung, kết quả).
? Báo cáo về việc gì? Gửi ai?
? Tổ em có bao nhiêu bạn, phân công thế nào?
? Kết quả đạt được là gì? Có đề nghị gì không?
* báo cáo; phân công; thực hiện; hoàn thành; kết quả; đề nghị
! Viết đúng sự thật, có số liệu cụ thể, câu ngắn gọn.
M <b>BÁO CÁO KẾT QUẢ CHĂM SÓC BỒN CÂY</b><br>Kính gửi: Cô giáo chủ nhiệm lớp 4B
T Tổ 2 xin báo cáo kết quả chăm sóc bồn cây tháng Mười. Tổ có 9 bạn, chia thành 3 nhóm: tưới nước, nhổ cỏ và nhặt lá. Mỗi tuần tổ chăm cây 3 lần. Đến nay, 12 khóm hoa đều xanh tốt, 5 khóm đã có nụ.
K Tổ đề nghị lớp mua thêm một bình tưới.<br>Tổ trưởng: Đức Anh
@ 10-12 | 6 | Viết đoạn văn tưởng tượng dựa vào một câu chuyện đã đọc (thêm chi tiết hoặc viết tiếp kết thúc).
? Em chọn câu chuyện nào? Đoạn nào?
? Em thêm chi tiết gì, hoặc chuyện gì sẽ xảy ra tiếp?
? Nhân vật nói gì, nghĩ gì, làm gì?
* thế rồi; bỗng nhiên; ngạc nhiên; thì thầm; từ đó; ân hận
! Chi tiết tưởng tượng phải hợp với tính cách nhân vật và câu chuyện gốc.
M (Viết tiếp truyện “Rùa và Thỏ”) Thua cuộc, Thỏ xấu hổ trốn vào hang suốt ba ngày.
T Sang ngày thứ tư, Rùa chậm rãi đến gõ cửa. “Bạn ra đây, tớ có việc nhờ!” – Rùa gọi. Thì ra bên kia suối có chú sóc con bị ốm mà Rùa đi lấy thuốc thì quá chậm. Không nghĩ ngợi, Thỏ phóng vút đi, lần này không dừng lại ngắm hoa hay bắt bướm. Khi Thỏ mang thuốc về, sóc con đã được Rùa ủ ấm. Hai bạn nhìn nhau mỉm cười.
K Từ đó, việc cần nhanh thì có Thỏ, việc cần bền bỉ đã có Rùa, và chẳng ai nhắc chuyện thắng thua nữa.
@ 12-17 | 12 | Viết bài văn miêu tả một con vật em yêu thích.
? Con vật gì? Nhà ai nuôi hoặc em gặp ở đâu?
? Hình dáng: thân hình, bộ lông, đầu, mắt, chân, đuôi…
? Hoạt động, thói quen của nó?
? Tình cảm của em với con vật?
* mượt như nhung; long lanh; thon thả; rón rén; tinh nghịch; quấn quýt; oai vệ
! Tả hình dáng rồi tả hoạt động. Dùng so sánh, nhân hóa để con vật sinh động.
M Nhà em có một chú mèo tam thể tên là Mướp. Chú về ở với gia đình em đã được hai năm.
T Mướp có thân hình thon thả, bộ lông ba màu mượt như nhung. Đầu chú tròn như quả bóng nhỏ, hai tai luôn vểnh lên nghe ngóng. Đôi mắt xanh trong veo, đêm đến lại sáng như hai hòn bi ve. Bốn bàn chân có đệm thịt hồng hồng nên chú đi êm ru, chẳng ai hay.<br>Ban ngày, Mướp thích nằm cuộn tròn bên cửa sổ sưởi nắng. Thỉnh thoảng, chú lim dim mắt, đưa chân lên rửa mặt trông rất điệu. Nhưng khi đêm xuống, chú trở thành một “chiến sĩ” thật sự. Có lần em thấy chú nấp sau chum nước, mình thu lại, rồi phóng vút như tên bắn, tóm gọn một con chuột nhắt. Từ ngày có Mướp, thóc của bà không còn bị chuột phá.<br>Mỗi khi em ngồi học, Mướp lại dụi đầu vào chân em kêu “meo meo” đòi vuốt ve.
K Em rất yêu Mướp. Với em, chú không chỉ là con vật nuôi mà còn là người bạn nhỏ trong nhà.
@ 19-21 | 6 | Viết đoạn văn nêu tình cảm, cảm xúc của em về một người gần gũi, thân thiết.
? Người đó là ai? Vì sao gần gũi với em?
? Người đó có tính cách, việc làm gì làm em xúc động?
? Tình cảm của em ra sao?
* gắn bó; tần tảo; hi sinh; nghẹn ngào; biết ơn; kính yêu
! Tình cảm phải đi kèm việc làm, kỉ niệm cụ thể.
M Người em thương nhất nhà là bố.
T Bố em làm nghề lái xe tải nên thường xuyên vắng nhà. Mỗi lần về, dù mệt, bố vẫn hỏi han chuyện học của em và sửa giúp em chiếc xe đạp. Em nhớ nhất đêm mưa năm ngoái, bố vượt gần trăm cây số về kịp dự sinh nhật em, áo ướt sũng mà hộp bánh trong tay vẫn khô nguyên. Lúc ấy, em ôm chầm lấy bố, nghẹn ngào không nói nên lời.
K Em chỉ mong bố luôn khỏe mạnh và mọi chuyến đi đều bình an.
@ 22-26 | 12 | Viết bài văn miêu tả một cây em yêu thích (cây bóng mát, cây ăn quả hoặc cây hoa).
? Cây gì? Trồng ở đâu? Ai trồng?
? Tả bao quát: cao, to, tán lá. Tả từng bộ phận: gốc, thân, cành, lá, hoa, quả?
? Cây thay đổi theo mùa thế nào? Có ích gì?
? Tình cảm của em với cây?
* sừng sững; xù xì; xum xuê; tỏa bóng; chi chít; đung đưa; thơm ngát
! Có thể tả từng bộ phận của cây hoặc tả từng thời kì phát triển của cây.
M Giữa sân trường em có một cây phượng già. Các thầy cô kể rằng cây được trồng từ ngày trường mới thành lập.
T Nhìn từ xa, cây như một chiếc ô khổng lồ che mát cả góc sân. Gốc cây to, hai bạn ôm mới xuể. Rễ nổi lên mặt đất, ngoằn ngoèo như những con rắn. Thân cây màu nâu, xù xì, có vài cái bướu lớn.<br>Lá phượng nhỏ li ti, xếp đều hai bên cuống trông như chiếc đuôi chim. Mùa đông, cây trụi lá, đứng trầm ngâm trong gió lạnh. Xuân về, những chồi non bật ra xanh mướt. Rồi khi tiếng ve đầu tiên cất lên, cả cây bỗng bừng cháy một màu đỏ rực. Chúng em nhặt cánh hoa rơi ép thành những chú bướm xinh xắn.<br>Giờ ra chơi, dưới gốc phượng lúc nào cũng rộn tiếng đọc truyện, chơi ô ăn quan.
K Em rất yêu cây phượng. Mai này xa trường, chắc em sẽ nhớ mãi bóng mát của người bạn già ấy.
@ 28-30 | 6 | Viết đoạn văn tưởng tượng về một nơi hoặc một người bạn đặc biệt mà em mong được gặp.
? Đó là nơi nào (ai)?
? Em nhìn thấy, nghe thấy gì?
? Em sẽ làm gì? Em cảm thấy thế nào?
* kì lạ; lấp lánh; bay bổng; thì thầm; ngỡ ngàng; ước gì
! Tưởng tượng thoải mái nhưng câu văn phải rõ ràng, có thứ tự.
M Ước gì một ngày em được ghé thăm thành phố trên mây!
T Ở đó, nhà nào cũng tròn như cây kẹo bông, bước đi thấy mặt đường nhún nhảy. Các bạn nhỏ đến trường bằng thuyền giấy, mái chèo là những chiếc lông chim. Em sẽ được học môn “Vẽ cầu vồng”, mỗi bạn tô một màu rồi cùng ghép lại. Đến chiều, chúng em ngồi bên cửa sổ, tưới mưa xuống những cánh đồng khô hạn phía dưới.
K Chỉ nghĩ thôi mà em đã thấy lòng mình nhẹ bẫng như mây.
@ 31-34 | 8 | Viết thư cho bạn bè hoặc người thân ở xa (hỏi thăm và kể về một điều mới của em).
? Thư gửi cho ai? Vì sao em viết thư?
? Em hỏi thăm những gì? Kể chuyện gì?
? Em chúc, hứa hẹn điều gì?
* kính nhớ; dạo này; cháu kể cho ông bà nghe; mong; hứa; kính thư
! Thư gửi người lớn phải xưng hô lễ phép; cuối thư có lời chúc và kí tên.
M Hà Nội, ngày 5 tháng 5 năm …<br>Ông bà kính yêu của cháu!
T Lâu rồi cháu chưa về quê, cháu nhớ ông bà lắm. Dạo này ông còn đau lưng không ạ? Đàn gà của bà đã lớn chưa ạ? Cháu kể ông bà nghe một tin vui: cháu vừa đoạt giải Nhì cuộc thi kể chuyện của trường. Hôm ấy, cháu đã kể lại chuyện ngày xưa ông vượt sông đi học. Các bạn vỗ tay nhiều lắm! Lúc ấy, cháu chỉ ước có ông bà ngồi ở hàng ghế đầu.
K Cháu chúc ông bà luôn mạnh khỏe. Cháu hứa sẽ học thật tốt để hè này được về quê sớm.<br>Cháu của ông bà: Tuấn Minh`,
    5: `
@ 1-3 | 12 | Viết bài văn kể chuyện sáng tạo: kể lại một câu chuyện em đã đọc, có thêm chi tiết (lời nói, suy nghĩ, tả cảnh…).
? Em chọn câu chuyện nào? Nhân vật chính là ai?
? Các sự việc chính theo thứ tự là gì?
? Em sẽ thêm chi tiết nào: lời thoại, tả ngoại hình, tả cảnh, suy nghĩ của nhân vật?
? Kết thúc thế nào? Em có cảm nghĩ gì?
* ngày xửa ngày xưa; bỗng nhiên; nghẹn ngào; thầm nghĩ; hối hận; kể từ đó
! Giữ đúng cốt truyện, chỉ thêm chi tiết làm câu chuyện sinh động. Lời thoại đặt sau dấu hai chấm và gạch ngang.
M Ngày xưa, ở bìa rừng nọ, có một chú Thỏ nổi tiếng chạy nhanh. Thỏ tự hào về đôi chân của mình đến mức gặp ai cũng khoe.
T Một buổi sáng, sương còn đọng trên lá, Thỏ gặp Rùa đang chậm chạp tập đi bên bờ suối. Thỏ cười phá lên:<br>– Cậu tập cả đời cũng không nhanh bằng tớ nhảy một bước!<br>Rùa ngẩng đầu, bình thản đáp:<br>– Vậy chúng mình thử chạy thi nhé.<br>Tin cuộc thi lan khắp khu rừng. Bác Gấu làm trọng tài, đàn chim sẻ ríu rít đậu kín cành sồi. Hiệu lệnh vừa vang lên, Thỏ vút đi như mũi tên. Chạy được nửa đường, ngoái lại chẳng thấy Rùa đâu, Thỏ nghĩ bụng: “Mình chợp mắt một lát rồi chạy cũng thừa sức thắng”. Gió mát rượi, Thỏ ngủ lúc nào không biết.<br>Trong khi đó, mồ hôi Rùa nhỏ giọt xuống mai, bốn chân mỏi rã rời. “Mỗi bước là gần hơn một chút” – Rùa tự nhủ và không dừng lại. Khi Thỏ giật mình tỉnh giấc thì tiếng reo hò đã vang lên ở vạch đích. Rùa đã thắng!
K Thỏ đỏ mặt bước đến, lí nhí xin lỗi Rùa. Kể từ hôm ấy, không ai còn nghe Thỏ khoe khoang nữa. Mỗi lần đọc lại câu chuyện, em lại nhắc mình: đừng bao giờ chủ quan và coi thường người khác.
@ 2-4 | 10 | Viết bài văn kể chuyện sáng tạo: đóng vai một nhân vật để kể lại câu chuyện em yêu thích.
? Em đóng vai nhân vật nào? Xưng hô là gì (tôi, ta, mình)?
? Nhân vật ấy nhìn thấy, nghĩ và cảm thấy gì trong từng sự việc?
? Kết thúc, nhân vật rút ra điều gì?
* tôi vốn là; lúc ấy; trong lòng tôi; run rẩy; sung sướng; đến giờ tôi vẫn
! Dùng một cách xưng hô từ đầu đến cuối. Chỉ kể những điều nhân vật đó có thể biết.
M Tôi là cây khế già trong vườn nhà người em. Suốt bao năm, tôi đã chứng kiến một câu chuyện không thể nào quên.
T Ngày hai anh em chia gia tài, người anh giành hết ruộng tốt, chỉ để lại cho người em gian nhà nhỏ và tôi. Tôi thương người em lắm nên cố ra thật nhiều quả ngọt. Sáng sáng, anh tưới nước, bắt sâu cho tôi, chẳng một lời than thở.<br>Một hôm, có con chim lạ to lớn đậu xuống khiến cành lá tôi rung lên bần bật. Chim ăn khế liền một tháng. Người em mếu máo: “Chim ăn hết thì tôi biết trông vào đâu!”. Chim đáp: “Ăn một quả, trả cục vàng, may túi ba gang, mang đi mà đựng”. Tôi nín thở lo cho anh. Nhưng chỉ ít ngày sau, anh trở về với chiếc túi nhỏ vừa đủ, nụ cười vẫn hiền như trước.<br>Người anh nghe tin, nằng nặc đòi đổi nhà. Ông ta chẳng tưới cho tôi giọt nước nào, chỉ ngồi chờ chim. Khi chim chở ông ta đi với chiếc túi to gấp mấy lần, tôi biết chuyện chẳng lành. Quả nhiên, ông ta không bao giờ trở lại.
K Bây giờ tôi vẫn đứng đây, ra hoa tím mỗi mùa. Tôi chỉ muốn nhắn mọi người rằng: lòng tham làm ta mất tất cả, còn sự tử tế sẽ luôn được đáp đền.
@ 4-5 | 8 | Viết báo cáo công việc (ví dụ: kết quả hoạt động tháng của tổ, của lớp).
? Báo cáo gửi cho ai? Ai viết? Ngày nào?
? Tổ đã làm được những việc gì (học tập, kỉ luật, hoạt động khác)? Số liệu?
? Còn điều gì chưa tốt? Đề nghị gì?
* Kính gửi; kết quả; đạt; hoàn thành; hạn chế; đề xuất; người báo cáo
! Có đủ: quốc hiệu – tiêu ngữ (hoặc tên tổ chức), tiêu đề, nơi nhận, nội dung chia thành mục, chữ kí.
M CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập – Tự do – Hạnh phúc<br><b>BÁO CÁO KẾT QUẢ HOẠT ĐỘNG THÁNG 9 CỦA TỔ 3</b><br>Kính gửi: Cô giáo chủ nhiệm lớp 5A
T 1. Học tập: Tổ có 10 bạn. Trong tháng, cả tổ đạt 24 lượt điểm 9, 10. Hai bạn Nam và Hoa tiến bộ rõ ở môn Toán.<br>2. Kỉ luật: Không có bạn nào nghỉ học không phép. Còn 2 lượt đi học muộn.<br>3. Hoạt động khác: Tổ hoàn thành việc trang trí góc đọc sách, quyên góp được 15 cuốn truyện.
K Đề xuất: Tổ xin cô đổi lịch trực nhật để các bạn nhà xa đỡ vất vả.<br>Tổ trưởng: Phạm Khánh Linh
@ 5-8 | 12 | Viết bài văn tả phong cảnh một vùng biển, dòng sông hoặc hồ nước mà em biết.
? Cảnh đó ở đâu? Em ngắm vào lúc nào?
? Nhìn bao quát, cảnh thế nào?
? Tả theo thời gian (sáng – trưa – chiều) hay theo không gian (xa – gần)?
? Con người, con vật, thuyền bè ở đó ra sao?
? Tình cảm của em?
* mênh mông; phẳng lặng; gợn sóng; lấp lánh; óng ánh; đỏ rực; thấp thoáng; hiền hòa
! Chọn một trình tự tả và theo đến cuối. Phối hợp mắt nhìn, tai nghe, mũi ngửi.
M Quê ngoại em có dòng sông Trà Lý hiền hòa chảy qua. Với em, đó là nơi đẹp nhất mỗi độ hè về.
T Sáng sớm, mặt sông phủ một lớp sương mỏng như tấm khăn voan. Tiếng mái chèo khua nước lóc bóc từ xa vọng lại, rồi một chiếc thuyền câu hiện ra, chậm rãi. Khi mặt trời lên khỏi rặng tre, sương tan, dòng sông bừng tỉnh, khoác lên mình tấm áo lấp lánh ánh vàng.<br>Buổi trưa, nước sông xanh trong, soi rõ những đám mây trắng xốp. Hai bên bờ, bãi ngô xanh mướt rì rào trong gió. Đàn trâu đầm mình dưới nước, chỉ hở cặp sừng cong và đôi mắt lim dim.<br>Em thích nhất lúc chiều xuống. Mặt trời như quả cầu lửa từ từ lặn, nhuộm đỏ cả khúc sông. Trẻ con trong xóm ùa ra tắm, tiếng cười vang khắp bến. Các bác nông dân dừng chân rửa cuốc, nói chuyện mùa màng. Gió từ sông thổi lên mang theo mùi phù sa ngai ngái, thân thuộc.
K Mỗi lần xa quê, em lại nhớ tiếng mái chèo và mùi phù sa ấy. Em mong dòng sông mãi trong xanh để tuổi thơ của các em nhỏ sau này cũng có một nơi để nhớ.
@ 6-11 | 12 | Viết bài văn tả phong cảnh một nơi em yêu thích (cánh đồng, ngọn núi, công viên, ngôi trường…).
? Đó là nơi nào? Vì sao em yêu thích?
? Bao quát cảnh có gì nổi bật?
? Từng phần của cảnh có hình ảnh, màu sắc, âm thanh gì?
? Cảnh gợi cho em cảm xúc gì?
* trải dài; ngút ngàn; rực rỡ; thoang thoảng; líu lo; dập dờn; thanh bình
! Mỗi đoạn thân bài tả một phần của cảnh, có câu mở đoạn nêu ý chính.
M Mùa lúa chín, cánh đồng làng em đẹp như một bức tranh. Chiều nào được nghỉ học, em cũng ra đầu làng ngồi ngắm.
T Từ trên đê nhìn xuống, cánh đồng như tấm thảm vàng khổng lồ trải đến tận chân trời. Con mương nhỏ chạy giữa đồng, long lanh như dải lụa bạc. Xa xa, lũy tre xanh ôm lấy những mái ngói đỏ thấp thoáng.<br>Lại gần, những bông lúa trĩu hạt cúi đầu, uốn cong như lưỡi câu. Gió thổi qua, sóng lúa dập dờn, mang theo mùi thơm nồng nàn của rơm mới. Mấy chú châu chấu giật mình búng tanh tách. Trên cao, đàn cò trắng nghiêng cánh chao liệng.<br>Dưới ruộng, tiếng máy gặt rì rầm hòa với tiếng nói cười. Bác Tư lau mồ hôi, nâng bông lúa trên tay, đôi mắt ánh lên niềm vui. Phía bờ ruộng, lũ trẻ thả diều, tiếng sáo vi vu bay bổng giữa bầu trời trong vắt.
K Ngắm cánh đồng, em càng thấm thía công sức của người nông dân trong từng hạt gạo. Dù sau này đi đâu, em cũng không quên màu vàng ấm áp của quê hương.
@ 12-13 | 7 | Viết đoạn văn giới thiệu một nhân vật trong cuốn sách em đã đọc.
? Nhân vật tên gì, trong cuốn sách nào, của tác giả nào?
? Nhân vật có ngoại hình, tính cách, việc làm gì nổi bật?
? Vì sao em muốn giới thiệu nhân vật này?
* nhân vật; tác giả; ngoại hình; tính cách; phiêu lưu; hối hận; trưởng thành
! Nêu rõ tên sách, tác giả. Đưa chi tiết trong sách làm dẫn chứng.
M Nếu được giới thiệu một nhân vật, em sẽ chọn Dế Mèn trong cuốn “Dế Mèn phiêu lưu kí” của nhà văn Tô Hoài.
T Dế Mèn là một chàng dế thanh niên cường tráng, có đôi càng mẫm bóng và cặp râu dài rất oai. Lúc đầu, chú kiêu căng, hay bắt nạt kẻ yếu. Trò nghịch dại của chú đã khiến anh bạn hàng xóm Dế Choắt phải chết oan. Chuyện đau lòng ấy làm chú tỉnh ngộ và ân hận mãi. Từ đó, Dế Mèn lên đường đi khắp nơi, biết bênh vực kẻ yếu và kết nghĩa anh em với Dế Trũi. Chú còn mong muốn muôn loài cùng sống hòa bình.
K Em thích Dế Mèn vì chú biết nhận lỗi và thay đổi, điều không phải ai cũng làm được.
@ 14-15 | 7 | Viết đoạn văn thể hiện tình cảm, cảm xúc của em về một câu chuyện đã đọc, đã nghe.
? Tên câu chuyện, tác giả (nếu có)?
? Chi tiết, nhân vật nào làm em xúc động nhất? Em có cảm xúc gì?
? Câu chuyện thay đổi suy nghĩ của em thế nào?
* xúc động; nghẹn ngào; thương cảm; khâm phục; day dứt; thấm thía; lay động
! Cần có từ ngữ trực tiếp bộc lộ cảm xúc. Không kể lại toàn bộ câu chuyện.
M Khép trang truyện “Sự tích cây vú sữa”, lòng em nghẹn lại.
T Em thương người mẹ đêm ngày ngồi ngóng con đến kiệt sức. Em giận cậu bé ham chơi, chỉ vì bị mắng mà bỏ nhà đi biệt. Nhưng khi đọc đến đoạn cậu đói lả, trở về gọi mẹ mà chỉ thấy cây xanh trong vườn, sống mũi em cay cay. Dòng sữa trắng thơm từ quả chín rơi vào miệng cậu như vòng tay mẹ vẫn dang ra che chở. Em chợt nhớ những lần mình cãi lời khiến mẹ buồn.
K Câu chuyện giúp em thấm thía rằng tình mẹ bao la lắm, và lời xin lỗi thì đừng để quá muộn.
@ 15-16 | 7 | Viết đoạn văn thể hiện tình cảm, cảm xúc của em về một bài thơ.
? Bài thơ tên gì, của ai? Viết về điều gì?
? Hình ảnh, từ ngữ nào làm em thích, xúc động? Vì sao?
? Bài thơ gợi cho em suy nghĩ gì?
* nhịp thơ; hình ảnh; trong trẻo; mộc mạc; thấm đượm; bồi hồi; trân trọng
! Nêu tên bài thơ, tên tác giả ở câu mở đoạn. Khi nhắc đến từ ngữ trong thơ, đặt trong dấu ngoặc kép.
M Bài thơ “Hạt gạo làng ta” của nhà thơ Trần Đăng Khoa để lại trong em nhiều cảm xúc.
T Trước đây, em cứ nghĩ hạt gạo thật bình thường. Đọc bài thơ, em mới biết trong hạt gạo có vị phù sa, có hương sen, có cả lời hát của mẹ. Em xúc động nhất khi hình dung người mẹ vẫn xuống đồng cấy lúa giữa trưa hè nóng như đun. Em cũng khâm phục các bạn nhỏ ngày ấy đã góp công chống hạn, bắt sâu dù còn bé như em. Nhịp thơ ngắn, nhanh như một bài đồng dao khiến em đọc mãi không chán.
K Từ hôm học bài thơ, em không còn để thừa cơm trong bát nữa.
@ 17-17 | 7 | Viết đoạn văn giới thiệu một nhân vật trong bộ phim hoạt hình em yêu thích.
? Nhân vật nào, trong phim nào?
? Ngoại hình, tính cách, tài năng của nhân vật?
? Em ấn tượng nhất với hành động nào? Vì sao thích?
* ngộ nghĩnh; dễ thương; lém lỉnh; dũng cảm; phép màu; bật cười; khán giả
! Tả ngoại hình ngắn gọn, dành nhiều câu cho tính cách và hành động.
M Trong các phim hoạt hình đã xem, em thích nhất chú mèo máy Đô-rê-mon trong bộ phim cùng tên.
T Chú có thân hình tròn xoe màu xanh, cái đầu to và chiếc chuông vàng đeo ở cổ. Trước bụng chú là chiếc túi thần kì chứa đủ loại bảo bối. Đô-rê-mon tốt bụng, lúc nào cũng sẵn sàng giúp Nô-bi-ta hậu đậu. Tuy vậy, chú không chiều bạn quá mức mà thường khuyên bạn phải tự cố gắng. Em buồn cười nhất là một chú mèo máy tài giỏi như thế lại sợ… chuột.
K Đô-rê-mon cho em hiểu rằng một người bạn tốt quý hơn mọi bảo bối.
@ 19-22 | 12 | Viết bài văn tả một người thân trong gia đình em.
? Em tả ai? Người đó bao nhiêu tuổi, làm nghề gì?
? Ngoại hình: dáng người, khuôn mặt, mái tóc, đôi mắt, bàn tay… nét nào nổi bật?
? Tính tình, hoạt động: người đó thường làm gì, đối xử với mọi người thế nào?
? Kỉ niệm và tình cảm của em?
* dáng người dong dỏng; đôi mắt hiền từ; mái tóc điểm bạc; thoăn thoắt; tần tảo; ân cần; đôn hậu
! Chọn 2–3 nét ngoại hình riêng nhất. Tả hoạt động để làm rõ tính cách.
M “Con về rồi à? Rửa tay rồi ăn bánh nhé!” – đó là câu em nghe mỗi buổi chiều từ bà ngoại, người em yêu quý nhất.
T Bà em năm nay sáu mươi tám tuổi. Dáng bà nhỏ nhắn, lưng hơi còng vì những năm gánh hàng rong. Mái tóc bà bạc quá nửa, lúc nào cũng búi gọn sau gáy. Em thích nhất đôi mắt bà: mỗi khi cười, những nếp nhăn nơi khóe mắt xòe ra như hai chiếc quạt nhỏ, hiền từ lạ lùng. Bàn tay bà gầy, nổi gân xanh nhưng ấm và rất khéo.<br>Bà là người chăm chỉ. Trời chưa sáng, em đã nghe tiếng chổi tre xào xạc ngoài sân. Buổi trưa, bà ngồi bên hiên khâu lại chiếc cúc áo, tay đưa kim thoăn thoắt. Bà sống giản dị nhưng rộng lòng: nồi chè nào bà nấu cũng múc sẵn vài bát mang sang hàng xóm.<br>Em nhớ mãi lần bị sốt cao, bà thức trắng đêm chườm khăn và khe khẽ hát ru như hồi em còn bé. Sáng ra, em khỏe lại, còn mắt bà thì trũng sâu.
K Em thương bà nhiều lắm. Em sẽ học thật giỏi và năng về trò chuyện để bà luôn vui, luôn cười với hai “chiếc quạt nhỏ” nơi khóe mắt.
@ 20-24 | 12 | Viết bài văn tả một người bạn hoặc một người em yêu quý đang làm việc (cô giáo, bác bảo vệ, chú thợ…).
? Người đó là ai? Em gặp ở đâu?
? Ngoại hình có nét gì gắn với công việc?
? Các động tác khi làm việc diễn ra thế nào?
? Em có cảm nghĩ gì?
* chăm chú; nhanh nhẹn; dứt khoát; lấm tấm mồ hôi; tỉ mỉ; tận tụy; khâm phục
! Dùng nhiều động từ và từ láy để tả hoạt động. Tả theo trình tự công việc.
M Đầu ngõ nhà em có quán sửa xe nhỏ của chú Bảy. Chiều nay chờ vá xe, em được ngắm chú làm việc.
T Chú Bảy ngoài bốn mươi tuổi, người đậm, nước da sạm nắng. Chú mặc bộ quần áo xanh công nhân đã bạc màu, lấm lem dầu mỡ. Nổi bật trên khuôn mặt chữ điền là nụ cười rất tươi.<br>Vừa nghe em kể xe bị xịt lốp, chú đã dựng xe lên, dùng hai chiếc móc sắt tách lốp ra khỏi vành. Chú bơm căng chiếc săm rồi nhúng từng đoạn vào chậu nước, mắt chăm chú dõi theo. “Đây rồi!” – chú reo lên khi thấy một chuỗi bọt li ti nổi lên. Chú lau khô, mài nhẹ chỗ thủng, phết keo rồi thổi phù phù cho keo se mặt. Miếng vá được đặt vào, chú dùng búa gõ cộc cộc thật đều tay. Những giọt mồ hôi lấm tấm trên trán, chú chỉ quệt vội bằng cánh tay áo.<br>Lắp xong lốp, chú quay thử bánh xe, còn tiện tay tra dầu vào xích cho em. Em gửi tiền, chú xua tay: “Để dành mà mua vở!”.
K Đạp xe về, em cứ nghĩ mãi về đôi bàn tay đen nhẻm mà khéo léo ấy. Nhờ những người lao động thầm lặng như chú, cuộc sống quanh em thêm ấm áp.
@ 23-24 | 7 | Viết đoạn văn thể hiện tình cảm, cảm xúc của em về một sự việc.
? Sự việc gì? Xảy ra khi nào, ở đâu?
? Lúc đó em nhìn thấy gì, cảm thấy thế nào?
? Sau sự việc, em suy nghĩ gì?
* hồi hộp; xao xuyến; bồi hồi; vỡ òa; xúc động; tự hào; lưu luyến
! Kể sự việc thật ngắn, tập trung tả cảm xúc thay đổi của em.
M Buổi lễ chia tay các anh chị lớp Năm năm ngoái để lại trong em nhiều xao xuyến.
T Khi tiếng trống cuối cùng vang lên, cả sân trường bỗng lặng đi. Em thấy chị Hà, người thường dạy em nhảy dây, đang lau nước mắt. Lòng em cũng se lại. Em chạy đến ôm chị, muốn nói thật nhiều mà cổ họng cứ nghẹn cứng. Chị cài lên áo em chiếc huy hiệu chị vẫn đeo và dặn em cố gắng. Lúc ấy, em vừa buồn vì phải xa chị, vừa vui vì được chị tin tưởng.
K Đến lượt mình sắp rời mái trường, em mới hiểu hết những giọt nước mắt hôm đó.
@ 25-26 | 8 | Viết chương trình hoạt động (ví dụ: ngày hội đọc sách, buổi quyên góp, chuyến tham quan của lớp).
? Hoạt động tên gì? Mục đích là gì?
? Thời gian, địa điểm, người tham gia?
? Chuẩn bị những gì? Ai làm việc gì?
? Chương trình diễn ra theo thứ tự nào?
* mục đích; thời gian và địa điểm; chuẩn bị; phân công; kế hoạch thực hiện; tổng kết
! Chia thành các mục rõ ràng, ghi giờ và người phụ trách từng việc.
M <b>CHƯƠNG TRÌNH “NGÀY HỘI ĐỌC SÁCH” CỦA LỚP 5A</b><br>1. Mục đích: giúp các bạn yêu thích đọc sách, trao đổi sách hay.
T 2. Thời gian, địa điểm: 14 giờ – 16 giờ, thứ Sáu; tại lớp 5A.<br>3. Chuẩn bị: Tổ 1 trang trí lớp. Tổ 2 mượn sách ở thư viện. Tổ 3 chuẩn bị câu đố. Tổ 4 tập tiểu phẩm.<br>4. Kế hoạch thực hiện:<br>– 14 giờ: Lớp trưởng tuyên bố lí do.<br>– 14 giờ 10 phút: Mỗi tổ giới thiệu một cuốn sách.<br>– 15 giờ: Diễn tiểu phẩm “Dế Mèn và Dế Choắt”.<br>– 15 giờ 30 phút: Đố vui, trao quà.
K 5. Tổng kết: Cô giáo nhận xét, cả lớp dọn vệ sinh.<br>Lớp trưởng: Ngô Bảo Châu
@ 28-30 | 7 | Viết đoạn văn nêu ý kiến tán thành một sự việc, hiện tượng trong đời sống (ví dụ: trồng cây ở sân trường, đọc sách mỗi ngày).
? Em tán thành việc gì?
? Lí do thứ nhất, thứ hai là gì? Dẫn chứng nào?
? Em mong mọi người làm gì?
* tán thành; trước hết; bên cạnh đó; hơn nữa; chẳng hạn; vì vậy; ủng hộ
! Mỗi lí do cần có dẫn chứng. Dùng từ nối để các ý liền mạch.
M Em hoàn toàn tán thành việc mỗi học sinh dành ít nhất hai mươi phút đọc sách mỗi ngày.
T Trước hết, đọc sách giúp chúng em có thêm hiểu biết. Nhờ cuốn sách về đại dương, em biết bạch tuộc có đến ba trái tim. Bên cạnh đó, đọc nhiều giúp vốn từ phong phú, viết văn trôi chảy hơn. Bạn Vy lớp em vốn ngại viết, sau một học kì chăm đọc truyện, bài văn nào của bạn cũng được cô khen. Hơn nữa, khi cầm sách, chúng em rời mắt khỏi màn hình điện thoại, đầu óc thư thái hơn.
K Vì vậy, em mong lớp nào cũng có một góc sách nhỏ để giờ ra chơi các bạn cùng đọc.
@ 31-32 | 7 | Viết đoạn văn nêu ý kiến phản đối một sự việc, hiện tượng trong đời sống (ví dụ: xả rác bừa bãi, trêu chọc bạn, dùng điện thoại quá nhiều).
? Em phản đối việc gì?
? Việc đó có hại thế nào? Dẫn chứng?
? Nên thay đổi ra sao?
* phản đối; trước hết; không những … mà còn; hậu quả; tổn thương; cần; thay vì
! Phản đối việc làm chứ không chê bai người. Lời lẽ lịch sự, có lí lẽ.
M Em không đồng tình với việc đặt biệt danh xấu để trêu chọc bạn bè.
T Trước hết, việc đó làm bạn bị trêu buồn và xấu hổ. Lớp em từng có bạn bị gọi là “Còi”, suốt cả tuần bạn không dám ra sân chơi. Không những thế, trêu chọc còn làm mất đoàn kết, từ một câu đùa có thể thành cãi nhau. Có bạn nói “đùa cho vui thôi”, nhưng niềm vui của mình không thể đổi bằng nỗi buồn của người khác. Thay vì trêu chọc, chúng ta có thể gọi nhau bằng tên hoặc khen một điểm tốt của bạn.
K Em mong mọi người hãy nghĩ đến cảm xúc của bạn trước khi nói.
@ 33-34 | 12 | Viết bài văn tả một cảnh đẹp gắn với con người và cuộc sống quanh em (khu phố, chợ quê, sân trường giờ ra chơi…).
? Em tả cảnh gì, lúc nào?
? Bao quát: không khí, âm thanh thế nào?
? Những hoạt động nổi bật của con người?
? Cảnh gợi cho em tình cảm gì?
* nhộn nhịp; tấp nập; ríu rít; rộn ràng; đủ màu sắc; thân quen; gắn bó
! Xen kẽ tả cảnh và tả người. Tả theo trình tự trước – trong – sau.
M “Tùng! Tùng! Tùng!” – tiếng trống báo giờ ra chơi vừa dứt, sân trường đang yên ắng bỗng òa lên náo nhiệt.
T Từ các cửa lớp, học sinh ùa ra như đàn chim sổ lồng. Màu áo trắng, khăn quàng đỏ phủ kín khoảng sân rợp bóng bàng. Nắng tháng Tư lọt qua kẽ lá, vẽ những đốm vàng nhảy nhót trên vai chúng em.<br>Giữa sân, các bạn nam đá cầu, quả cầu lông xanh bay qua bay lại vun vút. Dưới gốc phượng, tốp bạn nữ nhảy dây, tóc đuôi gà tung lên theo nhịp đếm. Bên ghế đá, hai bạn chụm đầu vào cuốn truyện, thỉnh thoảng lại rúc rích cười. Mấy em lớp Một đuổi nhau, vấp ngã, lập tức có anh chị chạy đến đỡ dậy. Trên cành cao, lũ chim sâu cũng ríu rít như muốn góp vui.<br>Rồi tiếng trống lại vang lên. Các trò chơi dừng lại, ai nấy mặt đỏ bừng, vội vã xếp hàng. Chỉ ít phút sau, sân trường trở về yên tĩnh, chỉ còn tiếng lá xào xạc.
K Mười lăm phút ra chơi ngắn ngủi mà đong đầy tiếng cười. Mai này lên cấp hai, em sẽ nhớ lắm khoảng sân thân thương này.`,
  };
  /* ---------- đọc kho ---------- */
  const T = {};
  Object.keys(RAW).forEach(g => {
    T[g] = []; let c = null;
    RAW[g].split('\n').map(x => x.trim()).filter(Boolean).forEach(ln => {
      const h = ln[0], b = ln.slice(2).trim();
      if (h === '@') { const [w, n, de] = b.split(' | '), [a, z] = w.split('-').map(Number); T[g].push(c = { id: g + '-' + T[g].length, g: +g, a, z, min: +n, de, y: [], tu: [], nho: '', M: '', T: '', K: '' }); }
      else if (h === '?') c.y.push(b); else if (h === '*') c.tu = b.split(';').map(x => x.trim()); else if (h === '!') c.nho = b; else c[h] = b;
    });
  });
  const weekOf = topic => +(/Tuần\s*(\d+)/i.exec(topic || '') || [])[1] || 0;
  /** các đề của một tuần; tuần ôn tập (9, 18, 27, 35) lấy các đề đã học trong nửa kì */
  const forWeek = (g, w) => {
    const L = T[g] || []; if (!w) return [];
    const own = L.filter(t => w >= t.a && w <= t.z); if (own.length) return own.slice().sort((x, y) => y.a - x.a);
    const from = w <= 9 ? 1 : w <= 18 ? 10 : w <= 27 ? 19 : 28; return L.filter(t => t.z >= from && t.a <= w);
  };
  const byId = id => (T[id.split('-')[0]] || []).find(t => t.id === id);
  const last = (p, id) => (p.viet || []).find(x => x.id === id);

  /* ---------- soát bài tự động ---------- */
  const plain = t => t.replace(/<[^>]+>/g, ' ');
  const sentsOf = t => (plain(t).replace(/\s+/g, ' ').match(/[^.!?…]+[.!?…]*["”’)]*/g) || []).map(s => s.trim()).filter(s => /[\p{L}]/u.test(s));
  const wordsOf = t => plain(t).match(/[\p{L}\d]+/gu) || [];
  const MARK = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  /** trả về [{ok, t}] – những điều máy soát được; ok = null là lời khuyên */
  function review(task, text) {
    const s = sentsOf(text), w = wordsOf(text), out = [];
    out.push({ ok: s.length >= task.min, t: s.length >= task.min ? `Bài có ${s.length} câu, đủ độ dài.` : `Bài mới có ${s.length} câu. Đề cần khoảng ${task.min} câu trở lên, con viết thêm ý nữa nhé.` });
    if (w.length >= 8) {
      const bare = w.filter(x => MARK.test(x)).length / w.length; if (bare < .3) out.push({ ok: false, t: 'Nhiều chữ chưa có dấu. Con gõ đủ dấu tiếng Việt nhé.' });
      const low = s.filter((x, i) => !(i && /(…|\.\.\.|["”’)])$/.test(s[i - 1])) && /^["“'‘(–\-\s]*\p{Ll}/u.test(x)); out.push({ ok: !low.length, t: low.length ? `Chữ cái đầu câu phải viết hoa. Xem lại câu: “${esc(low[0].slice(0, 45))}…”` : 'Đầu câu nào cũng đã viết hoa.' });
      const end = /[.!?…:]["”’)]*\s*$/.test(text.trim()) || /kí tên|người viết|tổ trưởng|lớp trưởng|bạn của|cháu của/i.test(text.trim().split('\n').pop()); out.push({ ok: end, t: end ? 'Cuối bài có dấu câu.' : 'Câu cuối chưa có dấu chấm.' });
      const long = s.filter(x => wordsOf(x).length > 40); if (long.length) out.push({ ok: false, t: `Có câu quá dài, nên tách ra: “${esc(long[0].slice(0, 45))}…”` });
      const dup = /(?:^|[^\p{L}])(\p{L}{2,})\s+\1(?=[^\p{L}]|$)/iu.exec(plain(text)), LAY = /^(xa|xanh|ngày|người|nhà|dần|mãi|luôn|chiều|sáng|đêm|tối|cười|đời|vàng|đỏ|hồng|trăng|nho|nhè|khe|cong|tròn|ngồ|ào|rì|hai|cây|ai|đâu|từ|mau|gần|lâu|thường|năm|tháng|chuồn|đu|phù|cộc|tùng|cay|sớm|rung|hiu|meo)$/i;
      if (dup && !LAY.test(dup[1])) out.push({ ok: null, t: `Chữ “${esc(dup[1])}” viết hai lần liền nhau, con xem có bị thừa không.` });
      const first = s.map(x => { const k = wordsOf(x); return k.length > 2 ? k[0].toLowerCase() : ''; }); for (let i = 2; i < first.length; i++) if (first[i] && first[i] === first[i - 1] && first[i] === first[i - 2]) { out.push({ ok: null, t: `Ba câu liền nhau đều bắt đầu bằng “${esc(first[i])}”. Con thử đổi cách mở đầu một câu cho đỡ lặp.` }); break; }
    }
    return out;
  }

  /* ---------- màn hình ---------- */
  const CHECK = ['Bài đúng với yêu cầu của đề.', 'Có câu mở đầu và câu kết thúc.', 'Các ý sắp xếp theo thứ tự hợp lí.', 'Có từ ngữ gợi tả hoặc nói lên cảm xúc.', 'Con đã đọc lại cả bài và sửa lỗi chính tả.'];
  const mauHTML = t => `<div class="passage vt-mau"><p><span class="vt-k">${t.min >= 10 ? 'Mở bài' : 'Mở đầu'}</span>${t.M}</p><p><span class="vt-k">${t.min >= 10 ? 'Thân bài' : 'Nội dung'}</span>${t.T}</p><p><span class="vt-k">${t.min >= 10 ? 'Kết bài' : 'Kết thúc'}</span>${t.K}</p></div>`;
  SCREENS.viet = (v, A) => {
    const p = me(), L = forWeek(A.g, A.w), t = L[(A.i || 0) % L.length];
    if (!t) { v.innerHTML = `${topbar('✍️ Luyện viết')}<div class="card">Tuần này chưa có đề viết.</div>`; return; }
    const old = last(p, t.id); p.vdraft = p.vdraft || {};
    v.innerHTML = `${topbar(`✍️ Luyện viết${A.w ? ' · Tuần ' + A.w : ''}`)}
    <div class="card vt"><div class="tag">Đề bài</div><h2>${t.de}</h2>
      ${L.length > 1 ? `<button class="btn ghost sm" id="vtOther">🔄 Đề khác (${(A.i || 0) % L.length + 1}/${L.length})</button>` : ''}
      <div class="tips"><h4>💡 Bước 1. Tìm ý</h4><ul>${t.y.map(x => `<li>${x}</li>`).join('')}</ul><div class="oops"><b>📌 Cần nhớ:</b> ${t.nho}</div></div>
      <h4>🧺 Từ ngữ có thể dùng <small class="muted">(chạm để chép vào bài)</small></h4><div class="vt-tu">${t.tu.map(x => `<button class="pill g" data-tu="${esc(x)}">${x}</button>`).join(' ')}</div>
      <h4>✏️ Bước 2. Viết bài</h4>
      <textarea id="vtText" class="txt vt-text" rows="${t.min >= 10 ? 14 : 8}" maxlength="6000" placeholder="Con viết ở đây… (hoặc viết vào vở rồi bấm nút “Con đã viết vào vở”)"></textarea>
      <div class="muted" id="vtCount"></div>
      <h4>🔍 Bước 3. Tự soát bài</h4><div class="vt-ck">${CHECK.map((x, i) => `<label class="row"><input type="checkbox" data-c="${i}"> ${x}</label>`).join('')}</div>
      <div id="vtRev"></div>
      <div class="actions"><button class="btn" id="vtDone">✅ Soát và nộp bài</button><button class="btn ghost" id="vtPaper">📒 Con đã viết vào vở</button></div>
      <div id="vtMau">${old ? mauBox() : '<p class="muted">Nộp bài xong, con sẽ được xem bài mẫu để so sánh.</p>'}</div>
      ${old ? `<p class="muted">Lần nộp gần nhất: ${old.d}${old.pt != null ? ` · Bố mẹ chấm: <b>${fmt(old.pt)}/10</b>` : ''}</p>` : ''}</div>`;
    function mauBox() { return `<h4>📖 Bài mẫu để tham khảo</h4><p class="muted">Đọc để học cách sắp xếp ý và dùng từ. Con không chép nguyên bài mẫu nhé!</p>${mauHTML(t)}`; }
    const bk = v.querySelector('.bar-top .round'); bk.dataset.go = 'map'; bk.dataset.args = JSON.stringify({ s: 'tv', g: A.g });
    const ta = $('#vtText'); ta.value = p.vdraft[t.id] || '';
    let tries = 0; const count = () => { const s = sentsOf(ta.value).length, w = wordsOf(ta.value).length; $('#vtCount').innerHTML = `${s} câu · ${w} chữ <span class="${s >= t.min ? 'vt-ok' : ''}">(cần khoảng ${t.min} câu trở lên)</span>`; };
    count(); let tm = null;
    ta.oninput = () => { count(); clearTimeout(tm); tm = setTimeout(() => { p.vdraft[t.id] = ta.value.slice(0, 6000); const k = Object.keys(p.vdraft); if (k.length > 12) delete p.vdraft[k[0]]; save(); }, 600); };
    v.querySelectorAll('[data-tu]').forEach(b => b.onclick = () => { SND.tap(); const a = ta.selectionStart ?? ta.value.length, pre = ta.value.slice(0, a); ta.value = pre + (pre && !/\s$/.test(pre) ? ' ' : '') + b.dataset.tu + ta.value.slice(a); ta.focus(); ta.oninput(); });
    if ($('#vtOther')) $('#vtOther').onclick = () => { if (tm) { clearTimeout(tm); p.vdraft[t.id] = ta.value; save(); } go('viet', Object.assign({}, A, { i: (A.i || 0) + 1 })); };
    const ticked = () => v.querySelectorAll('.vt-ck input:checked').length;
    function push(e) { const first = !last(p, t.id); if (window.NK && !(p.viet || []).some(x => x.id === t.id && x.d === todayStr())) NK.add(p, { s: 'tv', g: A.g || p.grade, n: t.de, k: 'viet' }); p.viet = (p.viet || []).filter(x => x.id !== t.id || x.d !== todayStr()); p.viet.unshift(Object.assign({ id: t.id, d: todayStr() }, e)); p.viet.length = Math.min(p.viet.length, 40); return first; }
    $('#vtDone').onclick = () => {
      const text = ta.value.trim(); if (wordsOf(text).length < 8) return toast('✏️ Con viết bài đã nhé!');
      const R = review(t, text), bad = R.filter(x => x.ok === false), box = $('#vtRev');
      box.innerHTML = `<div class="tips"><h4>🐼 Gấu soát giúp con</h4><ul class="vt-rev">${R.map(x => `<li>${x.ok === false ? '🔸' : x.ok ? '✅' : '💬'} ${x.t}</li>`).join('')}</ul></div>`;
      if (bad.length && (R[0].ok === false || ++tries < 3)) { SND.no(); toast('Còn vài chỗ cần sửa, con xem bên trên nút nhé!'); return; }
      if (ticked() < CHECK.length) return toast('Con đọc lại bài và đánh dấu đủ 5 ô tự soát nhé!');
      clearTimeout(tm); p.vdraft[t.id] = text;
      if (push({ tx: text })) { p.bamboo += 5; toast('🎋 Nộp bài rồi! Thưởng +5 lá tre'); confetti(); } else toast('Đã nộp bài mới!');
      SND.win(); save(); $('#vtMau').innerHTML = mauBox();
    };
    $('#vtPaper').onclick = () => {
      if (ticked() < CHECK.length) return toast('Con đọc lại bài trong vở và đánh dấu đủ 5 ô tự soát nhé!');
      push({ paper: 1 }); save(); SND.ok(); toast('Đã ghi lại. Bố mẹ xem vở và chấm ở Góc phụ huynh, con sẽ được thưởng lá tre!'); $('#vtMau').innerHTML = mauBox();
    };
  };

  /* ---------- nối vào các trang khác ---------- */
  const rowHTML = (p, g, topic) => {
    const w = weekOf(topic), L = g >= 2 && g <= 5 ? forWeek(g, w) : []; if (!L.length) return '';
    return `<button class="lrow vt-row" data-viet="${g}|${w}"><span class="lic">✍️</span><span class="lt">Luyện viết<small>${L[0].de}</small></span>${L.some(t => last(p, t.id)) ? '<span class="vt-ok">✔</span>' : ''}</button>`;
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-viet]'); if (b) { const [g, w] = b.dataset.viet.split('|').map(Number); $('#sheet')?.classList.remove('show'); go('viet', { g, w }); } });
  /** thẻ mời luyện viết ở cuối bài học theo tuần */
  const card = (g, topic) => { const h = rowHTML(me(), g, topic); return h ? `<div class="vt-card">${h}</div>` : ''; };
  const parentScr = SCREENS.parent;
  SCREENS.parent = (v, A) => {
    parentScr(v, A); if (!A.ok) return; const p = me(), L = (p.viet || []).slice(0, 12); if (!L.length) return;
    const d = document.createElement('div'); d.className = 'card';
    d.innerHTML = `<h3>✍️ Bài viết của con</h3><p class="muted">Bố mẹ đọc rồi chọn điểm. Bài viết vào vở được chấm lần đầu sẽ thưởng con 5 lá tre.</p>${L.map((x, i) => { const t = byId(x.id); return t ? `<details class="vt-item"><summary>${x.d} · ${t.de} ${x.pt != null ? `<b>${fmt(x.pt)}/10</b>` : '<span class="pill r">chưa chấm</span>'}</summary>${x.paper ? '<p><i>Con viết vào vở.</i></p>' : `<div class="passage">${esc(x.tx || '').replace(/\n/g, '<br>')}</div>`}<label class="row">Điểm: <select data-pt="${i}"><option value="">—</option>${Array.from({ length: 10 }, (_, k) => `<option ${x.pt === 10 - k ? 'selected' : ''}>${10 - k}</option>`).join('')}</select></label></details>` : ''; }).join('')}`;
    v.appendChild(d);
    d.querySelectorAll('[data-pt]').forEach(s => s.onchange = () => { const x = L[+s.dataset.pt]; if (!s.value) return; const was = x.pt != null || x.gift; x.pt = +s.value; if (x.paper && !was) { x.gift = 1; p.bamboo += 5; toast('Đã lưu điểm · Con được +5 lá tre'); } else toast('Đã lưu điểm: ' + s.value); save(); });
  };
  /** câu hỏi về bố cục (chọn câu mở đầu / kết thúc), rút từ các bài mẫu ngắn của tuần */
  function layoutQ(g, topic) {
    const L = forWeek(g, weekOf(topic)).filter(t => t.min < 10 && !/<|\n/.test(t.M + t.T + t.K) && !/^(Viết (thư|đơn|báo cáo|thông báo|bản tin|chương trình))/.test(t.de)); if (!L.length) return null;
    const t = pick(L), body = sample(sentsOf(t.T).filter(x => wordsOf(x).length > 5 && !/["“”]/.test(x)), 2), M = sentsOf(t.M), K = sentsOf(t.K); if (body.length < 2 || M.length > 1 || K.length > 1) return null;
    return pick([0, 1]) ? Q(`Đề bài: “${t.de}”<br>Câu nào hợp nhất để <b>mở đầu</b> đoạn văn?`, t.M, [...body, t.K], 'Câu mở đầu giới thiệu người, vật hoặc việc sẽ viết. Các câu còn lại kể, tả chi tiết hoặc kết thúc đoạn văn.')
      : Q(`Đề bài: “${t.de}”<br>Câu nào hợp nhất để <b>kết thúc</b> đoạn văn?`, t.K, [...body, t.M], 'Câu kết thúc nêu cảm xúc, suy nghĩ hoặc mong muốn của người viết. Các câu còn lại mở đầu hoặc kể, tả chi tiết.');
  }
  window.VIET = { layoutQ, T, forWeek, review, card, rowHTML, sentsOf, wordsOf };
})();

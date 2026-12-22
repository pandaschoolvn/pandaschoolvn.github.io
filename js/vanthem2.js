/* PandaSchool – Ngữ văn 6–9: thêm câu hỏi thể loại (GEN), tiếng Việt (GR), viết – nói (WR) và ngữ liệu đọc hiểu (PASS). Tự soạn.
   Cú pháp dòng: câu hỏi|đúng|sai|sai|sai # lời giải */
'use strict';
(() => {
  const D = window.VAN_DATA;
  const put = (o, x) => Object.keys(x).forEach(k => { o[k] = (o[k] ? o[k].trim() + '\n' : '') + x[k].trim(); });

  /* ================= THỂ LOẠI ================= */
  put(D.GEN, {
    truyen: `
Người kể chuyện giấu mình, gọi tên các nhân vật là ngôi kể thứ mấy?|Ngôi thứ ba|Ngôi thứ nhất|Ngôi thứ hai|Không có ngôi kể # Ngôi thứ ba giúp kể linh hoạt nhiều nhân vật, nhiều nơi.
Kể theo ngôi thứ nhất có ưu điểm gì?|Bộc lộ trực tiếp suy nghĩ, cảm xúc của người kể|Biết hết ý nghĩ mọi nhân vật|Không cần nhân vật|Luôn khách quan # Bù lại, người kể chỉ biết điều mình chứng kiến.
“Nó đứng lặng, hai tay vò mãi vạt áo.” Chi tiết này khắc họa nhân vật qua đâu?|Hành động, cử chỉ|Lời nói|Ngoại hình|Lời nhận xét của người khác # Cử chỉ vò áo gợi sự lúng túng, lo lắng.
Lời của nhân vật nói với chính mình trong đầu gọi là gì?|Độc thoại nội tâm|Đối thoại|Lời đề từ|Lời dẫn # Độc thoại nội tâm giúp hiểu sâu tâm trạng nhân vật.
Chi tiết tiêu biểu trong truyện có tác dụng gì?|Làm nổi bật nhân vật và chủ đề|Làm truyện dài hơn|Chỉ để trang trí|Thay cho cốt truyện # Ví dụ cái bóng trong “Chuyện người con gái Nam Xương”.
Tình huống truyện là gì?|Hoàn cảnh đặc biệt làm bộc lộ tính cách nhân vật|Lời kết nêu bài học của câu chuyện cho người đọc|Danh sách các nhân vật xuất hiện trong truyện|Lời giới thiệu sách # Tình huống càng éo le, tính cách càng rõ.
Trong truyện, “bối cảnh” chỉ điều gì?|Thời gian, không gian diễn ra câu chuyện|Lời nhận xét của người kể về nhân vật|Quan hệ họ hàng giữa các nhân vật|Kiểu chữ # Bối cảnh có thể là lịch sử, xã hội hoặc một nơi cụ thể.
Khi thay đổi ngôi kể từ “tôi” sang người giấu mình, điều gì thay đổi?|Cách nhìn và giọng kể|Tên tác phẩm|Số nhân vật|Sự việc chính bắt buộc phải khác # Cùng sự việc nhưng điểm nhìn khác sẽ cho cảm nhận khác.`,
    tho: `
“Khổ thơ” là gì?|Một nhóm dòng thơ được tách bằng khoảng trống|Một câu văn dài|Tên của bài thơ|Một chữ được gieo vần # Mỗi khổ thường diễn đạt một ý.
Vần chân là vần gieo ở đâu?|Cuối dòng thơ|Đầu dòng thơ|Giữa dòng thơ|Ở nhan đề # Còn vần lưng gieo ở giữa dòng.
“Dòng sông mới điệu làm sao / Nắng lên mặc áo lụa đào thướt tha” – cặp tiếng nào hiệp vần?|sao – đào|sông – nắng|điệu – lên|mới – mặc # Tiếng thứ sáu dòng lục vần với tiếng thứ sáu dòng bát.
Thơ có yếu tố tự sự nghĩa là gì?|Có kể lại sự việc, câu chuyện|Chỉ có tả cảnh|Không có cảm xúc|Viết thành văn xuôi # Sự việc là cái cớ để bộc lộ cảm xúc.
Hình ảnh thơ là gì?|Sự vật, cảnh vật được gợi lên bằng ngôn từ giàu cảm xúc|Bức tranh minh họa được in bên cạnh bài thơ|Các con số, tên riêng được nhắc đến trong bài thơ|Số dòng thơ # Hình ảnh tác động đến giác quan và tình cảm người đọc.
Mạch cảm xúc của bài thơ là gì?|Sự vận động, tiếp nối của cảm xúc trong bài|Độ dài của bài|Cách in bài thơ|Thứ tự các bài trong sách # Theo mạch cảm xúc ta hiểu được bố cục bài thơ.
Khi đọc thơ, để tìm cảm hứng chủ đạo em nên chú ý gì?|Từ ngữ, hình ảnh lặp lại và giọng điệu|Số dòng và số chữ trong mỗi khổ|Tiểu sử và tên thật của nhà thơ|Độ dài nhan đề # Những yếu tố ấy cho biết tình cảm bao trùm bài thơ.
Thơ bốn chữ thường gần gũi với thể loại dân gian nào?|Đồng dao, vè|Truyền thuyết|Truyện cười|Hịch # Nhịp ngắn, nhanh, dễ đọc, dễ nhớ.`,
    duongluat: `
“Niêm” trong thơ Đường luật là gì?|Sự kết dính giữa các câu về bằng trắc|Sự lặp lại một từ ở nhiều câu|Cách ngắt mỗi câu thành ba nhịp|Lời chú thích # Tiếng thứ hai của câu 1 và 8, 2 và 3, 4 và 5, 6 và 7 cùng thanh.
Thơ thất ngôn bát cú thường gieo vần ở cuối các câu nào?|1, 2, 4, 6, 8|1, 3, 5, 7|2, 3, 5, 7|Tất cả các câu # Thường là vần bằng, chỉ dùng một vần cho cả bài.
Bố cục bài thất ngôn tứ tuyệt thường là gì?|Khai – thừa – chuyển – hợp|Đề – thực – luận – kết|Mở – thân – kết|Hồi – cảnh – lớp # Mỗi câu đảm nhận một nhiệm vụ.
Phép đối trong hai câu thực, hai câu luận có tác dụng gì?|Tạo sự cân xứng, làm nổi bật ý|Làm bài dài ra|Phá vỡ nhịp điệu|Gây khó hiểu # Đối về từ loại, thanh điệu và ý nghĩa.
Thơ trào phúng dùng tiếng cười để làm gì?|Phê phán, châm biếm cái xấu, cái lố bịch|Ca ngợi thiên nhiên|Kể lại lịch sử|Giới thiệu sản phẩm # Tiếng cười có nhiều cung bậc: hài hước, mỉa mai, đả kích.
Hai câu đề của bài bát cú có nhiệm vụ gì?|Mở ra vấn đề, giới thiệu cảnh hoặc việc|Bàn luận, mở rộng ý đã nêu ở trên|Khép lại bài thơ bằng một cảm xúc|Tả thực chi tiết # Đề mở ý, thực triển khai, luận mở rộng, kết khép lại.
Luật bằng trắc dựa vào đâu?|Thanh điệu của tiếng|Số nét chữ|Nghĩa của từ|Độ dài câu # Thanh ngang, huyền là bằng; sắc, nặng, hỏi, ngã là trắc.
Ngôn ngữ thơ Đường luật thường thế nào?|Cô đọng, hàm súc|Dài dòng|Nhiều số liệu|Giống lời thoại kịch # Ít chữ nhưng gợi nhiều ý.`,
    truyenthuyet: `
Truyền thuyết khác cổ tích ở điểm nào?|Gắn với nhân vật, sự kiện lịch sử|Không có yếu tố kì ảo|Luôn có kết thúc buồn|Do một nhà văn viết # Truyền thuyết thể hiện thái độ của nhân dân với lịch sử.
Nhân vật Thạch Sanh, Sọ Dừa, Tấm thuộc thể loại truyện nào?|Cổ tích|Truyền thuyết|Ngụ ngôn|Trinh thám # Đó là những kiểu nhân vật quen thuộc của cổ tích.
“Ngày xửa ngày xưa, ở một làng nọ…” cho thấy đặc điểm gì của cổ tích?|Thời gian, không gian không xác định|Thời gian chính xác|Có số liệu|Có địa chỉ cụ thể # Cách mở đầu này đưa ta vào thế giới tưởng tượng.
Mô típ “người bất hạnh được giúp đỡ và hưởng hạnh phúc” thể hiện điều gì?|Ước mơ công bằng của nhân dân|Sự thật lịch sử|Kinh nghiệm sản xuất|Lời dạy của vua # “Ở hiền gặp lành” là niềm tin trong cổ tích.
Dấu tích để lại cuối truyền thuyết có tác dụng gì?|Tăng tính xác thực, giải thích tên gọi, phong tục|Báo trước những sự việc sẽ xảy ra trong tương lai|Làm cho câu chuyện trở nên hài hước hơn|Kết thúc truyện nhanh # Ví dụ làng Cháy, tre đằng ngà trong “Thánh Gióng”.
Nhân vật chính trong truyền thuyết thường là ai?|Người anh hùng có công với cộng đồng|Con vật biết nói|Người bình thường thời nay|Thám tử # Họ có nguồn gốc, tài năng khác thường.
Vì sao một truyện dân gian có nhiều bản kể khác nhau?|Vì được truyền miệng qua nhiều người, nhiều vùng|Vì tác giả viết lại truyện nhiều lần trong đời|Vì mỗi nhà xuất bản tự đổi tên nhân vật|Vì dịch từ tiếng Anh # Đó là tính dị bản của văn học dân gian.`,
    ngungon: `
Ê-dốp, La Phông-ten nổi tiếng với thể loại nào?|Truyện ngụ ngôn|Truyện trinh thám|Kịch|Kí # Ê-dốp ở Hi Lạp cổ đại, La Phông-ten ở Pháp.
Nhân vật con cáo trong ngụ ngôn thường tượng trưng cho kiểu người nào?|Ranh mãnh|Thật thà|Chậm chạp|Hiền lành # Mỗi con vật gắn với một nét tính cách.
Muốn rút ra bài học từ truyện ngụ ngôn, cần làm gì?|Xem hành động nhân vật dẫn đến kết quả gì|Đếm số nhân vật|Học thuộc tên truyện|Chỉ đọc câu đầu # Từ hậu quả hoặc kết quả ta hiểu lời khuyên.
Tục ngữ khác thành ngữ ở điểm nào?|Tục ngữ diễn đạt trọn một ý như một câu|Tục ngữ dài hơn mười dòng|Tục ngữ không có vần|Tục ngữ do nhà vua viết # Thành ngữ chỉ là cụm từ, dùng như một bộ phận của câu.
“Gần mực thì đen, gần đèn thì sáng” khuyên điều gì?|Chọn môi trường, bạn bè tốt|Tiết kiệm mực|Thắp đèn khi học|Mặc áo màu sáng # “Mực”, “đèn” là hình ảnh ẩn dụ cho cái xấu, cái tốt.
“Có công mài sắt, có ngày nên kim” đề cao đức tính nào?|Kiên trì|Thông minh|Dũng cảm|Khiêm tốn # Bền bỉ thì việc khó cũng thành.
“Chớ thấy sóng cả mà ngã tay chèo” khuyên điều gì?|Không nản lòng trước khó khăn|Không đi thuyền|Biết bơi|Tránh xa biển # “Sóng cả” chỉ khó khăn lớn.
Truyện ngụ ngôn có thể viết bằng hình thức nào?|Văn xuôi hoặc văn vần|Chỉ văn xuôi|Chỉ văn vần|Chỉ bằng tranh # Ví dụ “Con mối và con kiến” viết bằng thơ.`,
    ki: `
Người kể trong bài du kí thường xưng là gì?|Tôi|Hắn|Nó|Các bạn # Người viết kể điều chính mình trải qua.
Hồi kí khác du kí ở điểm nào?|Hồi kí kể chuyện đã qua trong đời tác giả, du kí ghi lại chuyến đi|Hồi kí viết bằng thơ lục bát, du kí viết bằng văn xuôi có đối thoại|Hồi kí kể chuyện tưởng tượng, du kí kể chuyện các vị anh hùng|Không khác gì # Cả hai đều ghi chép người thật, việc thật.
Khi đọc kí, cần chú ý kết hợp điều gì?|Sự việc được ghi chép và cảm xúc người viết|Phép thần và nhân vật ác|Luật thơ và vần|Lời thoại và cảnh diễn # Cảnh thật được nhìn qua cái tôi của tác giả.
Ngôn ngữ tùy bút có đặc điểm gì?|Giàu hình ảnh, giàu chất thơ|Khô khan như báo cáo|Toàn thuật ngữ|Chỉ có đối thoại # Tùy bút gần với thơ ở cảm xúc.
“Hôm qua, tôi leo tới đỉnh khi mặt trời vừa ló.” Câu này hợp với thể loại nào?|Du kí|Ngụ ngôn|Truyền thuyết|Hài kịch # Có người thật, việc thật, thời gian cụ thể của chuyến đi.
Vì sao bài kí hấp dẫn?|Vừa cho hiểu biết vừa cho cảm xúc riêng|Vì có nhiều phép lạ|Vì có kết thúc bất ngờ|Vì có vần điệu # Người đọc như được đi cùng tác giả.
Tản văn thường viết về điều gì?|Những chuyện, cảnh gần gũi gợi suy nghĩ|Vụ án bí ẩn|Trận chiến giữa các vị thần|Công thức khoa học # Tản văn ngắn gọn, tự do, giàu suy ngẫm.`,
    nghiluan: `
Trong bài nghị luận, luận điểm là gì?|Ý kiến cụ thể làm sáng tỏ luận đề|Tên bài viết|Số liệu cuối bài|Lời chào người đọc # Một luận đề thường có nhiều luận điểm.
Đâu là lí lẽ?|Vì đọc sách mở rộng hiểu biết nên giúp ta tự tin hơn|Thư viện có 500 cuốn sách|Bạn An đọc 20 cuốn một năm|Sách ra đời năm 2020 # Lí lẽ là lời giải thích, phân tích; các câu còn lại là thông tin, bằng chứng.
Bằng chứng khách quan là gì?|Số liệu, sự kiện có thể kiểm chứng|Cảm nghĩ riêng của người viết|Lời đoán|Ước mơ # Còn ý kiến, đánh giá của người viết mang tính chủ quan.
“Bài thơ thật tuyệt vời!” là thông tin loại gì?|Ý kiến đánh giá chủ quan|Thông tin khách quan|Số liệu|Trích dẫn # Người khác có thể đánh giá khác.
Nghị luận xã hội bàn về điều gì?|Vấn đề trong đời sống|Riêng các bài thơ|Cách giải toán|Chuyện cổ tích # Nghị luận văn học thì bàn về tác phẩm, vấn đề văn học.
Để phản bác ý kiến khác một cách thuyết phục, người viết nên làm gì?|Chỉ ra điểm chưa hợp lí bằng lí lẽ, bằng chứng|Nhắc lại ý kiến của mình nhiều lần bằng giọng gay gắt|Chê trách người có ý kiến khác là thiếu hiểu biết|Bỏ qua, không nhắc # Phản bác ý kiến, không công kích cá nhân.
Trong bài nghị luận, câu hỏi tu từ thường để làm gì?|Lôi cuốn, nhấn mạnh ý kiến|Hỏi đường|Xin số liệu|Kết thúc văn bản # Người viết hỏi nhưng đã ngầm có câu trả lời.
Từ ngữ nào thường mở đầu một lí do tiếp theo?|Hơn nữa|Ngày xưa|Than ôi|Kính gửi # Từ nối giúp các luận điểm mạch lạc.`,
    thongtin: `
Nhan đề và đề mục in đậm giúp người đọc điều gì?|Nắm nhanh nội dung chính từng phần|Biết cảm xúc của tác giả khi viết|Hiểu hết mà không cần đọc bài|Biết giá sách # Đọc lướt đề mục trước khi đọc kĩ là cách đọc hiệu quả.
Văn bản hướng dẫn trò chơi thường trình bày theo trật tự nào?|Các bước thực hiện|Quan hệ tình cảm|Từ xấu đến đẹp|Ngẫu nhiên # Trình bày theo bước giúp người đọc làm theo được.
Bảng số liệu trong văn bản có ưu điểm gì?|So sánh thông tin nhanh, rõ|Làm bài có vần|Kể chuyện hay hơn|Bộc lộ cảm xúc # Đây là phương tiện phi ngôn ngữ.
Muốn biết thông tin có đáng tin không, cần xem điều gì?|Nguồn, thời gian và số liệu kiểm chứng được|Số người yêu thích và chia sẻ bài viết đó|Hình ảnh đẹp và nhan đề thật hấp dẫn|Số lượt thích # Kĩ năng này rất cần khi đọc trên mạng.
Văn bản thông tin thuật lại một sự kiện cần trả lời các câu hỏi nào?|Việc gì, ở đâu, khi nào, ai tham gia, diễn ra thế nào|Ai kể chuyện, kể theo ngôi nào, có mấy nhân vật|Vì sao em thích, em học được gì, em buồn hay vui|Vì sao em buồn # Những yếu tố này làm sự kiện rõ ràng.
Trình bày thông tin theo “mức độ quan trọng” nghĩa là gì?|Ý quan trọng nêu trước, ý phụ nêu sau|Ý ngắn trước ý dài sau|Theo bảng chữ cái|Theo sở thích # Bản tin thường viết theo cách này.
Từ ngữ trong văn bản thông tin nên thế nào?|Rõ ràng, chính xác, đơn nghĩa|Mơ hồ, bay bổng|Nhiều tiếng lóng|Nhiều phép nói quá # Mục đích là để người đọc hiểu đúng.
Cước chú, chú thích trong văn bản để làm gì?|Giải thích từ khó hoặc bổ sung nguồn|Nêu cảm nghĩ riêng của người viết|Tóm tắt lại toàn bộ nội dung bài|Tăng số trang # Thường đặt ở cuối trang.`,
    vientuong: `
Nhân vật thường gặp trong truyện khoa học viễn tưởng là ai?|Nhà khoa học, nhà thám hiểm, rô-bốt|Ông Bụt, bà Tiên|Vua Hùng|Thầy đồ # Họ gắn với khám phá, phát minh.
Truyện khoa học viễn tưởng khác cổ tích ở điểm nào?|Điều kì lạ được giải thích bằng khoa học|Không có nhân vật|Không có tưởng tượng|Chỉ kể chuyện quá khứ # Cổ tích thì nhờ phép màu.
Chi tiết nào phù hợp với truyện khoa học viễn tưởng?|Con tàu chạy bằng năng lượng ánh sáng tới sao Hỏa|Cây đa bay lên trời nhờ phép|Con cáo nói đạo lí|Vua thử tài kén rể # Có cơ sở công nghệ, khoa học.
Giuyn Véc-nơ được coi là gì của thể loại này?|Một trong những người mở đường|Người phản đối|Nhà phê bình duy nhất|Người dịch # Ông viết “Hai vạn dặm dưới đáy biển”, “Từ Trái Đất đến Mặt Trăng”.
Thời gian trong truyện khoa học viễn tưởng thường là gì?|Tương lai|Thời vua Hùng|Ngày xửa ngày xưa|Không thể có # Cũng có truyện đặt ở hiện tại hoặc quá khứ giả định.
Bên cạnh ca ngợi khoa học, truyện viễn tưởng còn hay cảnh báo điều gì?|Mặt trái của công nghệ khi dùng sai|Thiên nhiên ngày càng tươi đẹp hơn|Con người không nên học khoa học|Lỗi chính tả # Ví dụ rô-bốt mất kiểm soát, môi trường bị hủy hoại.
Đọc truyện viễn tưởng, nên chú ý những yếu tố nào?|Tình huống giả định, không gian, thời gian, nhân vật|Vần, nhịp, số tiếng trong dòng và số khổ|Luận đề, luận điểm, lí lẽ, bằng chứng|Số khổ thơ # Đó là các yếu tố đặc trưng.`,
    truyenky: `
Truyện truyền kì Việt Nam thời trung đại thường viết bằng chữ gì?|Chữ Hán|Chữ Quốc ngữ|Chữ Pháp|Chữ Thái # Ví dụ “Truyền kì mạn lục” của Nguyễn Dữ.
“Truyền kì mạn lục” có nghĩa là gì?|Ghi chép tản mạn những chuyện kì lạ được lưu truyền|Tuyển tập những bài thơ hay của các vị vua|Bộ sử ghi chép việc triều đình theo từng năm|Truyện cười dân gian # “Mạn lục” là ghi chép tản mạn.
Truyện thơ Nôm thường có mô hình cốt truyện nào?|Gặp gỡ – tai biến – đoàn tụ|Mở – thân – kết|Đề – thực – luận – kết|Bí ẩn – điều tra – phá án # “Truyện Kiều”, “Lục Vân Tiên” đều theo mô hình này.
Đa số truyện thơ Nôm viết theo thể thơ nào?|Lục bát|Đường luật|Tự do|Tám chữ # Lục bát dễ kể, dễ thuộc.
Trong truyện truyền kì, yếu tố kì ảo thường đan xen với gì?|Yếu tố hiện thực: địa danh, thời gian, con người|Yếu tố khoa học: máy móc, phát minh, vũ trụ|Yếu tố gây cười: nói quá, nói ngược, nói lái|Lời bài hát # Nhờ đó câu chuyện gần gũi mà vẫn huyền ảo.
Nhân vật truyện thơ Nôm thường được chia thành mấy tuyến?|Hai tuyến: chính diện và phản diện|Năm tuyến|Một tuyến|Không có nhân vật # Vân Tiên – Trịnh Hâm là ví dụ.
“Tả cảnh ngụ tình” là gì?|Mượn cảnh để gửi gắm tâm trạng|Tả cảnh thật chính xác|Kể chuyện cười|Đối thoại hai người # Ví dụ tám câu cuối “Kiều ở lầu Ngưng Bích”.`,
    kich: `
Hành động kịch là gì?|Chuỗi hành động, sự kiện do xung đột tạo nên|Phần giới thiệu nhân vật ở đầu vở kịch|Việc thay đổi phông màn, ánh sáng trên sân khấu|Việc bán vé # Xung đột càng căng, hành động càng dồn dập.
Lời nhân vật nói riêng với khán giả, coi như các nhân vật khác không nghe thấy gọi là gì?|Bàng thoại|Đối thoại|Độc thoại nội tâm|Dẫn truyện # Hài kịch hay dùng bàng thoại để gây cười.
Các đơn vị nhỏ dần trong một vở kịch là gì?|Hồi – cảnh – lớp|Chương – khổ – dòng|Đề – thực – luận|Quyển – trang – chữ # Một hồi gồm nhiều cảnh, cảnh gồm nhiều lớp.
Nhân vật hài kịch thường có đặc điểm gì?|Không tự biết mình lố bịch|Luôn hoàn hảo|Chịu nỗi đau lớn lao|Không nói gì # Sự không tự biết ấy làm bật ra tiếng cười.
Nhân vật bi kịch thường là người thế nào?|Có phẩm chất tốt đẹp nhưng gặp xung đột không lối thoát|Có nhiều thói xấu đáng cười nhưng tự cho là mình hay|Gặp nhiều may mắn nên đạt được mọi điều mong muốn|Vô danh # Sự mất mát của họ gợi thương cảm, suy ngẫm.
Thủ pháp trào phúng thường gặp là gì?|Phóng đại, tạo tình huống trái ngược|Tả cảnh thiên nhiên để gợi tâm trạng|Dùng số liệu để chứng minh ý kiến|Liệt kê số liệu # Phóng đại làm thói xấu hiện rõ.
Truyện cười thường kết thúc thế nào?|Bất ngờ, bật ra tiếng cười|Buồn bã|Kéo dài nhiều tập|Bằng một lời ru # Câu nói cuối hay làm lộ cái đáng cười.`,
    trinhtham: `
Ba kiểu nhân vật quen thuộc của truyện trinh thám là ai?|Người điều tra, nghi phạm, nạn nhân|Vua, hoàng hậu, hoàng tử|Thầy, trò, phụ huynh|Bụt, Tấm, Cám # Ngoài ra còn có nhân chứng, trợ thủ.
“Manh mối” là gì?|Dấu vết giúp lần ra sự thật|Người giúp việc|Tên vụ án|Kết quả cuối cùng # Người đọc cũng có thể suy luận từ manh mối.
Vì sao truyện trinh thám hay có chi tiết đánh lạc hướng?|Để tăng bất ngờ, hấp dẫn|Do tác giả quên|Để truyện ngắn lại|Để gây cười # Người đọc phải tự phân biệt thật – giả.
Trình tự thường gặp của truyện trinh thám là gì?|Vụ án – điều tra – sáng tỏ sự thật|Gặp gỡ – tai biến – đoàn tụ|Khai – thừa – chuyển – hợp|Đề – thực – luận – kết # Sự thật thường được hé lộ ở cuối.
Người kể chuyện là bạn của thám tử có lợi gì?|Giữ được bí mật suy luận tới phút cuối|Biết hết ngay từ đầu|Không cần kể|Làm truyện mất hay # Bác sĩ Oát-xơn là ví dụ quen thuộc.
Phẩm chất nổi bật của người điều tra là gì?|Quan sát tinh, suy luận chặt chẽ|Nóng nảy, quyết định thật nhanh|Dũng cảm, giỏi võ, khỏe mạnh|Sợ khó # Nhờ thế họ thấy điều người khác bỏ qua.
Truyện trinh thám rèn cho người đọc điều gì?|Óc quan sát và tư duy lôgic|Trí nhớ về vần thơ|Kĩ năng nấu ăn|Khả năng vẽ # Đọc truyện như cùng tham gia phá án.`,
  });

  /* ================= THỰC HÀNH TIẾNG VIỆT ================= */
  put(D.GR, {
    tudon: `
Trong câu “Những bông hoa cúc nở vàng rực.”, từ nào là từ láy?|Không có từ láy|vàng rực|hoa cúc|những bông # “Vàng rực”, “hoa cúc” là từ ghép vì các tiếng có quan hệ về nghĩa.
Từ nào là từ ghép dù có âm giống nhau?|tươi tốt|long lanh|xôn xao|rì rào # “Tươi” và “tốt” đều có nghĩa nên đây là từ ghép.
Từ láy “thoang thoảng” gợi mùi hương thế nào?|Nhẹ, thoáng qua|Nồng nặc|Khó chịu|Rất gắt # Từ láy thường làm giảm nhẹ hoặc tăng mạnh nghĩa của tiếng gốc.
Từ ghép “bánh chưng” thuộc loại nào?|Ghép chính phụ|Ghép đẳng lập|Láy vần|Từ đơn # “Chưng” làm rõ loại bánh.
Từ nào là từ ghép đẳng lập?|sông núi|xe máy|hoa hồng|máy bay # Hai tiếng ngang hàng về nghĩa.
Trong các từ sau, từ nào có nhiều tiếng nhất?|vô tuyến truyền hình|học sinh|xe đạp|nhà cửa # Từ này có bốn tiếng.
Từ láy nào láy phần vần?|lác đác|nhanh nhẹn|mênh mông|xinh xắn # “Lác – đác” giống phần vần “ac”; các từ còn lại láy âm đầu.
Tiếng dùng để làm gì?|Cấu tạo nên từ|Kết thúc câu|Đặt tên tác phẩm|Đánh dấu lời thoại # Từ có thể gồm một hoặc nhiều tiếng.`,
    tutu: `
“Những ngôi sao thức ngoài kia / Chẳng bằng mẹ đã thức vì chúng con” là kiểu so sánh nào?|So sánh không ngang bằng|So sánh ngang bằng|Không phải so sánh|Hoán dụ # Từ so sánh “chẳng bằng”.
“Bàn tay ta làm nên tất cả” – “bàn tay” chỉ điều gì?|Người lao động (hoán dụ)|Đôi găng tay|Cái bàn (chơi chữ)|Người lười (ẩn dụ) # Lấy bộ phận để gọi toàn thể.
“Trâu ơi, ta bảo trâu này” là kiểu nhân hóa nào?|Trò chuyện, xưng hô với vật như với người|Tả ngoại hình như người|Gọi vật bằng từ gọi người|Không có nhân hóa # Người nông dân tâm sự với trâu.
Điệp ngữ có tác dụng gì?|Nhấn mạnh ý, tạo nhịp điệu|Làm câu ngắn đi|Giấu ý|Giải nghĩa từ # Từ ngữ được lặp lại có chủ ý.
“Người cha mái tóc bạc / Đốt lửa cho anh nằm” – “Người cha” là biện pháp gì?|Ẩn dụ|Hoán dụ|Nói quá|Liệt kê # Bác Hồ chăm sóc chiến sĩ như người cha: nét tương đồng.
“Cả làng ra đồng” – “cả làng” dùng để chỉ ai?|Những người dân trong làng|Các ngôi nhà trong làng|Những thửa ruộng của làng|Con đường # Hoán dụ: lấy vật chứa để gọi vật được chứa.
Phân biệt lỗi lặp từ với điệp ngữ dựa vào đâu?|Lặp có chủ ý và có hiệu quả hay không|Số lần lặp chẵn hay lẻ|Vị trí cuối câu|Kiểu chữ # Lỗi lặp làm câu nặng nề, điệp ngữ làm câu hay hơn.
“Giấy đỏ buồn không thắm / Mực đọng trong nghiên sầu” dùng biện pháp gì?|Nhân hóa|Nói quá|Chơi chữ|So sánh # Giấy, mực biết “buồn”, “sầu” như người.`,
    cumtu: `
Cụm danh từ “tất cả những học sinh chăm chỉ ấy” có phần phụ sau là gì?|chăm chỉ ấy|tất cả những|học sinh|tất cả # Phần phụ sau nêu đặc điểm và vị trí của sự vật.
Phần phụ trước của cụm động từ thường bổ sung ý gì?|Thời gian, sự phủ định, sự tiếp diễn|Màu sắc, hình dáng, kích thước|Số lượng, thứ tự của sự vật|Nơi chốn cụ thể # Ví dụ: đã, đang, sẽ, chưa, vẫn.
“đang rất chăm chú đọc sách” là cụm từ nào?|Cụm động từ|Cụm danh từ|Cụm tính từ|Câu ghép # Trung tâm là động từ “đọc”.
Câu “Gió thổi.” mở rộng vị ngữ thế nào cho đúng?|Gió thổi rì rào qua rặng tre.|Cơn gió thổi.|Gió.|Gió mùa đông bắc thổi. # Hai câu “Cơn gió…”, “Gió mùa…” là mở rộng chủ ngữ.
Câu nào có chủ ngữ là một cụm danh từ?|Những chú chim nhỏ hót vang.|Chim đang hót vang ngoài vườn.|Hót vang cả một góc vườn.|Em cười. # “Những chú chim nhỏ” là cụm danh từ.
“xanh ngắt một màu” có từ trung tâm là gì?|xanh ngắt|một|màu|một màu # Đây là cụm tính từ.
Cụm từ khác từ ở điểm nào?|Gồm hai từ trở lên kết hợp với nhau|Luôn có dấu phẩy|Chỉ có một tiếng|Không có nghĩa # Cụm từ có từ trung tâm và các phần phụ.
Chọn cụm từ hợp để mở rộng: “… nở rộ trong vườn.”|Những khóm cúc vàng tươi|Đang rất nhanh|Vô cùng đẹp|Đã về # Vị trí chủ ngữ cần cụm danh từ.`,
    tudongam: `
“Con ngựa đá con ngựa đá” – hai từ “đá” có quan hệ gì?|Đồng âm|Đồng nghĩa|Trái nghĩa|Nhiều nghĩa # “Đá” (động từ) và “đá” (chất liệu) không liên quan về nghĩa.
Từ “mắt” trong “mắt na” mang nghĩa gì?|Nghĩa chuyển|Nghĩa gốc|Không có nghĩa|Nghĩa trái ngược # Dựa vào hình dạng giống con mắt.
Từ “ăn” nào được dùng với nghĩa gốc?|Bé ăn cơm.|Xe ăn xăng.|Tàu ăn hàng.|Da ăn nắng. # Nghĩa gốc: đưa thức ăn vào miệng, nhai và nuốt.
Từ “quả” trong “quả bóng” và “quả cam” có quan hệ gì?|Nhiều nghĩa|Đồng âm|Trái nghĩa|Đồng nghĩa # Quả bóng gọi theo hình dạng giống quả cây.
“Hoa” trong “hoa hồng” và “hoa tay” là hiện tượng gì?|Từ nhiều nghĩa|Đồng âm khác nghĩa hoàn toàn|Từ láy|Trái nghĩa # “Hoa tay” là hình xoáy tròn như bông hoa, phát triển từ nghĩa gốc.
“Ruồi đậu mâm xôi đậu” có cặp từ đồng âm nào?|đậu – đậu|ruồi – xôi|mâm – xôi|ruồi – đậu # Một từ là động từ, một từ chỉ loại hạt.
Từ mượn tiếng Hán trong các từ sau là từ nào?|giang sơn|ti vi|xà phòng|đất nước # “Giang sơn” nghĩa là sông núi, đất nước; “xà phòng” gốc Pháp, “ti vi” gốc Anh.
Khi nào nên dùng từ mượn?|Khi tiếng Việt chưa có từ thích hợp|Càng nhiều càng tốt|Khi muốn người khác khó hiểu|Trong mọi câu # Lạm dụng từ mượn làm mất sự trong sáng của tiếng Việt.`,
    daucau: `
Chọn dấu đúng: “Mẹ hỏi( ) – Con ăn cơm chưa?”|Dấu hai chấm|Dấu chấm phẩy|Dấu chấm lửng|Dấu ngoặc đơn # Dấu hai chấm báo trước lời nói trực tiếp.
“Lớp ta học chăm, ngoan và rất… nghịch.” Dấu chấm lửng dùng để làm gì?|Làm giãn nhịp câu, chuẩn bị cho ý bất ngờ, hài hước|Cho biết còn nhiều đức tính tốt chưa được kể ra|Thể hiện lời nói bị đứt quãng vì quá xúc động|Thay dấu phẩy # Người đọc dừng lại rồi bật cười.
Dấu ngoặc kép trong câu: Những “chiến sĩ” tí hon đang dọn vườn. có tác dụng gì?|Đánh dấu từ dùng theo nghĩa đặc biệt|Đánh dấu tên một tác phẩm văn học|Dẫn lại lời nói của nhân vật|Liệt kê # “Chiến sĩ” ở đây chỉ các bạn nhỏ.
Câu nào dùng dấu gạch ngang đánh dấu lời thoại?|– Cháu chào bà ạ!|Tàu Hà Nội – Vinh đã đến.|Ra-đi-ô rất cũ.|Lan – bạn tôi – hát hay. # Gạch ngang đặt ở đầu dòng.
Dấu gạch nối khác dấu gạch ngang thế nào?|Ngắn hơn, nối các tiếng trong từ mượn|Dài hơn, dùng để mở đầu lời thoại|Đặt ở cuối câu để kết thúc ý|Luôn đi đôi # Ví dụ: ra-đi-ô, Mát-xcơ-va.
“Ôi, cảnh đẹp quá( )” cần dấu gì ở cuối?|Dấu chấm than|Dấu chấm hỏi|Dấu phẩy|Dấu hai chấm # Câu cảm bộc lộ cảm xúc.
Câu nào đặt dấu phẩy đúng?|Hôm qua, em về quê.|Hôm, qua em về quê.|Hôm qua em, về quê.|Hôm qua em về, quê. # Dấu phẩy ngăn trạng ngữ với chủ ngữ – vị ngữ.`,
    trangngu: `
“Bằng đôi tay khéo léo, bà đan chiếc áo ấm.” Trạng ngữ chỉ gì?|Phương tiện, cách thức|Thời gian|Mục đích|Nguyên nhân # Trả lời câu hỏi “bằng gì?”.
“Trên cánh đồng, lúa chín vàng.” Trạng ngữ chỉ gì?|Nơi chốn|Thời gian|Nguyên nhân|Mục đích # Trả lời câu hỏi “ở đâu?”.
Câu nào có trạng ngữ chỉ thời gian?|Khi hoàng hôn buông xuống, đàn chim về tổ.|Vì mưa, sân trơn.|Để khỏe, em tập bơi.|Bằng xe đạp, em đi học. # “Khi…” nêu thời điểm.
Đảo trạng ngữ lên đầu câu thường có tác dụng gì?|Nhấn mạnh hoàn cảnh, liên kết với câu trước|Làm cho câu trở thành câu ghép|Biến trạng ngữ thành chủ ngữ của câu|Biến thành câu hỏi # Ví dụ: “Từ đó, em chăm đọc sách hơn.”
Trạng ngữ là một cụm từ: câu nào đúng?|Vào một buổi sáng mùa thu trong trẻo, em đến trường.|Hôm nay, em đi học cùng bạn bè ở xóm.|Em đến trường và gặp lại các bạn cũ.|Em vui. # “Vào một buổi sáng mùa thu trong trẻo” là cụm từ nhiều thông tin.
“Nhờ thầy cô giúp đỡ, em tiến bộ.” Trạng ngữ chỉ gì?|Nguyên nhân (theo hướng tốt)|Mục đích của hành động|Phương tiện, cách thức|Phương tiện # “Nhờ” dùng cho nguyên nhân có kết quả tốt.
Chọn từ hợp nhất: “Mẹ … chiếc khăn lên vai con.”|choàng|ném|đóng|gõ # Lựa chọn từ phù hợp với hành động dịu dàng của mẹ.
Trong câu “Chiều chiều, trên bến sông, trẻ con nô đùa.” có mấy trạng ngữ?|2|1|3|0 # “Chiều chiều” (thời gian) và “trên bến sông” (nơi chốn).`,
    photu: `
Phó từ “đã” trong “Em đã làm bài” bổ sung ý gì?|Thời gian|Mức độ|Khả năng|Kết quả # “Đã” chỉ việc xảy ra rồi.
Phó từ “đừng” trong “Đừng nói chuyện” bổ sung ý gì?|Cầu khiến, ngăn cản|Thời gian|Mức độ|Số lượng # Tương tự: hãy, chớ.
“Đẹp lắm” – “lắm” là loại từ gì?|Phó từ chỉ mức độ|Danh từ|Số từ|Động từ # “Lắm” đứng sau tính từ.
Số từ trong “bạn đứng thứ nhì” chỉ gì?|Thứ tự|Số lượng|Khoảng cách|Màu sắc # Số từ chỉ thứ tự thường có “thứ” phía trước.
Từ “một đôi” trong “một đôi giày”: “đôi” là gì?|Danh từ chỉ đơn vị|Phó từ|Tính từ|Động từ # “Đôi” ở đây không phải số từ vì đứng ở vị trí danh từ đơn vị.
Câu nào có phó từ chỉ sự tiếp diễn?|Mưa vẫn rơi.|Mưa rất to.|Mưa sẽ rơi.|Mưa chưa rơi. # “Vẫn” cho biết việc còn tiếp tục.
Chọn phó từ hợp: “Trời … sáng, gà đã gáy.”|chưa|rất|hãy|quá # “Chưa… đã” tạo quan hệ trước – sau.
Từ nào KHÔNG phải phó từ?|sách|sẽ|cũng|không # “Sách” là danh từ.`,
    noiqua: `
“Mệt đứt hơi” là cách nói gì?|Nói quá|Nói giảm|So sánh|Chơi chữ # Phóng đại mức độ mệt.
“Ông cụ đã đi xa rồi” thay cho “đã chết” để làm gì?|Giảm cảm giác đau buồn|Gây cười|Phóng đại|Đổi chủ ngữ # Đó là nói giảm nói tránh.
Thay vì “Bài của bạn dở lắm”, nên nói thế nào?|Bài của bạn cần sửa thêm một chút|Bài dở kinh khủng|Bài không ai đọc nổi|Bạn đừng viết nữa # Nói giảm để góp ý lịch sự.
“Nở từng khúc ruột” diễn tả điều gì?|Rất vui sướng|Rất đau|Rất đói|Rất sợ # Thành ngữ dùng nói quá.
“Lên thác xuống ghềnh” nói về điều gì?|Trải qua nhiều gian nan|Đi du lịch|Chèo thuyền thi|Tắm suối # Nghĩa bóng của thành ngữ.
“Nước đến chân mới nhảy” phê phán điều gì?|Để sát nút mới làm|Nhảy xa|Sợ nước|Bơi kém # Cần chuẩn bị sớm.
Nói quá khác nói khoác ở điểm nào?|Nói quá để nhấn mạnh, gợi cảm chứ không lừa người nghe|Nói quá là nói dối|Không khác gì|Nói quá chỉ dùng khi viết # Người nghe hiểu ngay đó là cách nói phóng đại.
“Đẹp nghiêng nước nghiêng thành” là gì?|Thành ngữ có nói quá|Tục ngữ về xây dựng|Câu so sánh ngang bằng|Nói giảm # Phóng đại sắc đẹp.`,
    lienket: `
“Mưa. Mưa mãi. Mưa trắng trời.” liên kết bằng phép nào?|Phép lặp|Phép thế|Phép nối|Phép liên tưởng # Từ “mưa” được nhắc lại.
“Sân trường vắng. Hàng phượng, ghế đá, trống trường im lìm.” dùng phép nào?|Phép liên tưởng|Phép thế|Phép nối|Không liên kết # Các từ cùng gợi về trường học.
Từ ngữ nào là phương tiện của phép nối?|Tuy nhiên|Bạn ấy|Cái bàn|Rất đẹp # Từ ngữ nối đặt đầu câu, chỉ quan hệ giữa các câu.
Đoạn văn thiếu mạch lạc là đoạn thế nào?|Các câu lạc sang chuyện khác, không theo trình tự|Các câu ngắn, cùng nói về một chủ đề|Các câu có dùng từ ngữ lặp lại, từ nối|Có nhiều dẫn chứng # Mạch lạc là liên kết về ý.
Chọn từ nối hợp: “Lan ốm. …, bạn vẫn cố làm xong bài.”|Tuy vậy|Vì thế|Ví dụ|Đầu tiên # Quan hệ tương phản.
Thuật ngữ có đặc điểm gì?|Mỗi thuật ngữ chỉ một khái niệm trong một lĩnh vực|Có sắc thái biểu cảm mạnh|Nhiều nghĩa bóng|Chỉ dùng ở một vùng # Tính chính xác, không biểu cảm.
“Khúc xạ” là thuật ngữ của môn nào?|Vật lí|Lịch sử|Ngữ văn|Âm nhạc # Hiện tượng ánh sáng đổi hướng khi qua hai môi trường.
Muốn tra nghĩa của thuật ngữ, nên dùng gì?|Từ điển hoặc sách chuyên ngành|Lời đồn|Truyện cười|Thời khóa biểu # Nguồn tin cậy cho nghĩa chính xác.`,
    diaphuong: `
“Mô” trong tiếng miền Trung có nghĩa là gì?|Đâu, nào|Mẹ|Kia|Tôi # “Đi mô?” là “Đi đâu?”.
“Răng” trong “Răng rứa?” nghĩa là gì?|Sao|Đâu|Ai|Bao giờ # “Răng rứa?” là “Sao thế?”.
“Chén” ở miền Nam thường gọi vật gì ở miền Bắc?|Bát|Đĩa|Nồi|Thìa # “Ăn ba chén cơm” là “ba bát cơm”.
“Tủ” trong “học tủ” là loại từ gì?|Biệt ngữ của học sinh|Từ địa phương|Thuật ngữ|Từ Hán Việt # “Học tủ” là chỉ học phần đoán sẽ thi.
Từ toàn dân tương ứng với “thơm” (miền Nam) là gì?|Quả dứa|Quả ổi|Quả na|Quả mít # Miền Nam gọi dứa là thơm hoặc khóm.
Trong đơn xin nghỉ học, nên dùng từ nào?|mẹ|má|u|bầm # Văn bản hành chính dùng từ toàn dân.
Người xem không hiểu biệt ngữ, người viết nên làm gì?|Giải thích hoặc thay bằng từ toàn dân|Viết nhiều biệt ngữ hơn cho quen|Viết in hoa để gây chú ý hơn|Bỏ mặc # Giao tiếp cần người nghe hiểu được.`,
    tuonghinh: `
“Gập ghềnh” gợi tả điều gì?|Mặt đường không bằng phẳng|Tiếng bước chân đi trên đường|Con đường rộng và rất thẳng|Vị ngọt # Đây là từ tượng hình.
“Tí tách” mô phỏng âm thanh của gì?|Giọt nước rơi|Gió bão|Tiếng trống|Tiếng cười # Từ tượng thanh.
Dòng nào gồm toàn từ tượng thanh?|ầm ầm, ríu rít, xào xạc|lom khom, liêu xiêu, chót vót|đỏ rực, cao vút, ầm ầm|xinh xắn, ríu rít, mênh mông # Tất cả đều gợi âm thanh.
“Liêu xiêu” gợi tả dáng thế nào?|Nghiêng ngả, không vững|Thẳng tắp|To lớn|Nhanh nhẹn # Từ tượng hình thường gợi dáng người, dáng vật.
“Lom khom dưới núi, tiều vài chú” – phép đảo ngữ có tác dụng gì?|Đưa đặc điểm lên trước để nhấn mạnh|Làm câu thơ dài hơn bình thường|Giấu đi hình ảnh con người|Biến câu thơ thành câu hỏi # Trật tự thường: “Vài chú tiều lom khom dưới núi”.
Câu “Đã tan tác những bóng thù hắc ám” viết theo trật tự thường là gì?|Những bóng thù hắc ám đã tan tác|Bóng hắc ám thù đã tan|Tan tác đã những bóng thù|Hắc ám tan tác bóng thù # Vị ngữ được đảo lên trước chủ ngữ.
Dùng từ tượng hình, tượng thanh giúp đoạn văn thế nào?|Sinh động, cụ thể|Dài dòng|Trang trọng như đơn từ|Khó hiểu # Người đọc như nhìn thấy, nghe thấy.`,
    doanvan: `
Câu chủ đề đứng đầu, các câu sau giải thích, chứng minh là đoạn gì?|Diễn dịch|Quy nạp|Song song|Phối hợp # Đi từ khái quát đến cụ thể.
“Lan chăm học. Bạn còn hay giúp đỡ mọi người. Lan đúng là tấm gương tốt.” Đoạn này viết theo kiểu nào?|Quy nạp|Diễn dịch|Song song|Phối hợp # Câu cuối chốt lại ý chung.
Đoạn phối hợp khác đoạn diễn dịch ở điểm nào?|Có thêm câu khái quát nâng cao ở cuối|Không có câu chủ đề|Chỉ có hai câu|Toàn câu hỏi # Tổng – phân – hợp.
Đoạn tả “Sáng… Trưa… Chiều…” mà không có câu khái quát thường là đoạn gì?|Song song|Diễn dịch|Quy nạp|Phối hợp # Các câu ngang hàng, cùng làm rõ một chủ đề ngầm.
Muốn kiểm tra đâu là câu chủ đề, em làm thế nào?|Xem câu nào bao quát ý các câu còn lại|Chọn câu dài nhất|Chọn câu có dấu phẩy|Chọn câu có số liệu # Câu chủ đề thường ngắn gọn, đủ ý.
Một đoạn văn thường nên triển khai mấy ý chính?|Một ý|Ba ý|Năm ý|Không cần ý nào # Sang ý mới thì chuyển sang đoạn mới.
Viết đoạn diễn dịch về lợi ích của thể thao, câu mở đoạn nào hợp nhất?|Chơi thể thao đem lại nhiều lợi ích.|Hôm qua tôi đá bóng.|Quả bóng màu trắng.|Sân bóng ở gần nhà. # Câu này nêu ý khái quát để triển khai.`,
    sacthai: `
Tiếng “thủy” trong “thủy lợi” nghĩa là gì?|Nước|Lửa|Đất|Gió # Thủy lợi: khai thác nguồn nước có ích.
“Bất” trong “bất tử” nghĩa là gì?|Không|Rất|Sau|Trước # Bất tử là không chết.
“Vĩ nhân” là người thế nào?|Người vĩ đại|Người cao lớn|Người ở biển|Người xa lạ # “Vĩ” là lớn lao.
Trên bia mộ liệt sĩ, nên dùng từ nào?|hi sinh|chết|toi|mất mạng # Sắc thái trân trọng, biết ơn.
“Tân” trong “tân binh” nghĩa là gì?|Mới|Khách|Cũ|Xa # Tân binh là lính mới.
Từ nào mang sắc thái thân mật?|bố, mẹ|phụ thân|thân mẫu|phụ huynh # Từ Hán Việt “phụ thân, thân mẫu” thì trang trọng.
Nói “Phu nhân của em trồng rau” trong bữa cơm gia đình thì thế nào?|Không hợp hoàn cảnh, quá trang trọng|Rất hợp vì thể hiện sự lễ phép|Rất hợp vì từ này gần gũi, dễ hiểu|Sai chính tả # Dùng từ cần đúng hoàn cảnh giao tiếp.`,
    hamngon: `
Khách nói: “Phòng này nóng nhỉ!” hàm ý thường là gì?|Muốn bật quạt hoặc mở cửa|Khen phòng đẹp|Hỏi nhiệt độ|Muốn ở lâu # Người nghe suy ra từ hoàn cảnh.
“Bạn hát thì chim cũng phải bay hết” có hàm ý gì?|Chê hát dở|Khen hát hay|Nói về chim|Hỏi bài hát # Nói gián tiếp để đùa, chê.
Câu nào vừa hỏi vừa có mục đích nhờ?|Cậu lấy giúp mình quyển sách được không?|Quyển sách này giá bao nhiêu?|Ai viết sách này?|Sách in năm nào? # Hình thức câu hỏi nhưng mục đích là đề nghị.
Vì sao người ta hay dùng hàm ý?|Để tế nhị, sâu sắc hoặc hài hước|Vì không biết nói|Vì muốn nói sai|Để câu dài ra # Nói gián tiếp giữ thể diện cho người nghe.
“Người ta là hoa đất” – muốn hiểu nghĩa hàm ẩn cần biết gì?|Hình ảnh so sánh con người với hoa quý|Loại đất trồng hoa|Giá của hoa|Mùa hoa nở # Ý nói con người là tinh hoa của trời đất.
“Sao mày không về chơi với bà?” trong câu hỏi trách yêu thể hiện điều gì?|Mong nhớ, trách nhẹ|Đuổi đi|Hỏi đường|Đe dọa # Mục đích nói không phải là hỏi.`,
    troTu: `
“Những” trong “Nó mua những năm quyển vở.” là loại từ gì?|Trợ từ|Số từ|Danh từ|Thán từ # Nhấn mạnh số lượng nhiều.
“Ngay” trong “Ngay cả bạn Nam cũng khóc” có tác dụng gì?|Nhấn mạnh đối tượng|Chỉ thời gian|Gọi đáp|Nối câu # Trợ từ đi kèm để nhấn mạnh.
Từ “này” trong “Này, cậu nghe tôi nói!” là gì?|Thán từ gọi đáp|Trợ từ|Chỉ từ|Đại từ # Dùng để gọi người nghe.
Câu nào có thán từ bộc lộ cảm xúc?|Chao ôi, biển đẹp quá!|Biển rất đẹp.|Vâng ạ.|Biển ở xa. # “Chao ôi” bộc lộ sự ngạc nhiên, thích thú.
“À, thì ra là vậy.” – “À” thể hiện điều gì?|Sự vỡ lẽ, nhận ra|Sự giận dữ|Sự sợ hãi|Lời gọi # Thán từ cho biết thái độ người nói.
Tình thái từ “ạ” ở cuối câu thể hiện điều gì?|Sự lễ phép|Sự tức giận|Câu phủ định|Sự nghi ngờ # “Em chào cô ạ!”
Phân biệt “chính” trợ từ: câu nào đúng?|Chính tôi làm việc đó.|Nhân vật chính là Lan.|Cửa chính đã khóa.|Đây là ý chính. # Ba câu còn lại “chính” là tính từ.
Bỏ trợ từ đi, câu thay đổi thế nào?|Mất sắc thái nhấn mạnh, nghĩa cơ bản vẫn còn|Câu trở thành câu hỏi, cần được trả lời|Câu mất vị ngữ và không còn hiểu được|Mất chủ ngữ # Trợ từ không làm thành phần chính của câu.`,
    bietlap: `
“Chắc chắn, đội mình sẽ thắng.” thể hiện độ tin cậy thế nào?|Cao|Thấp|Không có|Trung bình # So với “có lẽ”, “hình như”.
“Thưa cô, em làm xong rồi ạ.” – “Thưa cô” là thành phần gì?|Gọi đáp|Cảm thán|Phụ chú|Tình thái # Dùng để tạo lập cuộc thoại.
“Hình như thu đã về.” – “Hình như” cho biết điều gì?|Người nói chưa chắc chắn|Người nói rất vui|Người nói ra lệnh|Người nói gọi ai # Đây là thành phần tình thái.
Thành phần phụ chú thường đặt giữa các dấu nào?|Hai dấu gạch ngang, hai dấu phẩy hoặc ngoặc đơn|Dấu hai chấm và dấu chấm phẩy đặt liền nhau|Dấu ngoặc kép ở đầu và dấu chấm ở cuối câu|Hai dấu chấm phẩy # Phụ chú bổ sung chi tiết cho nội dung chính.
“Trời ơi, chỉ còn năm phút!” – thành phần cảm thán là gì?|Trời ơi|chỉ còn|năm phút|còn năm phút # Bộc lộ sự tiếc nuối.
“Ông – theo tôi biết – chưa đến đây.” phần giữa hai gạch thể hiện gì?|Căn cứ, mức độ tin cậy của lời nói|Lời gọi để người nghe chú ý|Thời gian xảy ra sự việc trong câu|Tên người # Người nói dè dặt về thông tin.
Bỏ thành phần biệt lập đi thì câu thế nào?|Vẫn giữ nghĩa sự việc|Mất chủ ngữ|Sai ngữ pháp|Thành câu phủ định # Vì nó không nằm trong cấu trúc cú pháp của câu.`,
    phudinh: `
“Hãy giữ trật tự!” là kiểu câu gì?|Câu khiến|Câu kể|Câu hỏi|Câu phủ định # Có từ “hãy”.
Câu nào phủ định để miêu tả (thông báo không có sự việc)?|Hôm nay lớp không có ai vắng.|Không phải, tôi đâu có nói thế!|Làm gì có chuyện đó!|Đâu nào! # Các câu còn lại dùng để bác bỏ.
“Chẳng ai là không yêu quê hương.” có nghĩa gì?|Ai cũng yêu quê hương|Không ai yêu quê hương|Vài người yêu|Không rõ # Hai lần phủ định thành khẳng định.
Câu hỏi dùng để làm gì là chính?|Hỏi điều chưa biết|Ra lệnh|Kể chuyện|Phủ định # Cuối câu có dấu chấm hỏi.
“Đẹp biết bao quê hương ta!” là câu gì?|Câu cảm|Câu hỏi|Câu khiến|Câu phủ định # Có “biết bao” và dấu chấm than.
“Bạn có thể đóng cửa giúp tôi không?” có mục đích gì?|Đề nghị|Hỏi khả năng thật|Phủ định|Than thở # Câu hỏi được dùng với mục đích cầu khiến.
Từ “đâu” trong “Tôi đâu biết!” dùng để làm gì?|Phủ định|Hỏi nơi chốn|Cảm thán|Cầu khiến # Nghĩa là “Tôi không biết”.`,
    dientich: `
“Gót chân A-sin” chỉ điều gì?|Điểm yếu chết người|Bàn chân đẹp|Đôi giày quý|Sức mạnh # A-sin là dũng tướng Hi Lạp chỉ có gót chân là điểm yếu.
“Tái ông thất mã” khuyên ta điều gì?|Trong rủi có may, bình tĩnh trước được mất|Chăm chỉ nuôi ngựa thì sẽ giàu có|Không nên cho người khác mượn ngựa quý|Phải giàu có # Ông lão mất ngựa hóa ra lại gặp may.
“Nước mắt cá sấu” chỉ điều gì?|Sự thương xót giả dối|Sự đau khổ thật|Nước sông|Trò chơi # Cách nói quen thuộc về kẻ giả nhân nghĩa.
Trong thơ văn cổ, “liễu yếu đào tơ” dùng để chỉ ai?|Người con gái trẻ, yếu đuối|Người mẹ già yếu, tần tảo|Người lính trẻ ra trận|Nhà vua # Hình ảnh ước lệ về người phụ nữ.
Vì sao điển tích khó hiểu với người đọc ngày nay?|Gắn với câu chuyện, sách vở xưa ít người biết|Có quá nhiều từ láy và từ tượng hình|Được viết theo lối văn quá dài dòng|Vì viết bằng số # Cần tra chú thích.
Chữ Quốc ngữ được tạo ra dựa trên chữ nào?|Chữ Latinh|Chữ Hán|Chữ Phạn|Chữ Nôm # Có sự tham gia của giáo sĩ phương Tây và người Việt, thế kỉ XVII.
“Kết cỏ ngậm vành” nói về điều gì?|Trả ơn người đã giúp mình|Yêu quý cây cỏ, muông thú|Giữ lời hứa với bạn bè|Làm nhẫn # Điển tích về lòng biết ơn.`,
    choichu: `
“Khi đi cưa ngọn, khi về cũng cưa ngọn.” (con ngựa) chơi chữ bằng cách nào?|Nói lái, đồng âm: cưa ngọn – con ngựa|Dùng hai từ trái nghĩa đặt cạnh nhau|Dùng nhiều từ cùng chỉ một sự vật|Điệp ngữ # “Cưa ngọn” nói lái thành “con ngựa”.
Điệp thanh trắc liên tiếp thường gợi điều gì?|Trúc trắc, gập ghềnh, căng thẳng|Êm đềm, nhẹ nhàng, lan tỏa|Vui tươi, trong sáng, hồn nhiên|Buồn ngủ # Ví dụ: “Dốc lên khúc khuỷu dốc thăm thẳm”.
“Nhà ai Pha Luông mưa xa khơi” (Quang Dũng) giàu nhạc tính nhờ gì?|Toàn thanh bằng|Toàn thanh trắc|Nhiều số từ|Dấu ngoặc # Thanh bằng tạo âm điệu nhẹ, lan tỏa.
Lặp lại phụ âm đầu trong thơ gọi là gì?|Điệp phụ âm đầu|Điệp vần|Điệp ngữ|Chơi chữ # Ví dụ: “Làn ao lóng lánh bóng trăng loe” (lặp âm “l”).
“Trùng trục như con bò thui…” là kiểu chơi chữ hay gặp ở đâu?|Câu đố|Đơn từ|Bản tin|Hịch # Câu đố hay chơi chữ để đánh lạc hướng.
Biện pháp chơi chữ nào có trong “Nửa đêm giờ Tý canh ba / Vợ tôi con gái đàn bà nữ nhi”?|Dùng từ đồng nghĩa|Nói lái|Trái nghĩa|Đồng âm # Nửa đêm = giờ Tý = canh ba; vợ, con gái, đàn bà, nữ nhi gần nghĩa.
Phân tích biện pháp tu từ cần nêu gì?|Tên biện pháp, từ ngữ thể hiện và tác dụng|Tên tác giả, năm sáng tác và nơi xuất bản|Số câu, số chữ và cách gieo vần|Tiểu sử tác giả # Tác dụng là phần quan trọng nhất.`,
    dantt: `
Chuyển sang gián tiếp: Nam nói: “Mình thích đọc truyện.”|Nam nói rằng cậu ấy thích đọc truyện.|Nam nói rằng: “Mình thích đọc truyện.”|Nam nói mình thích đọc truyện không?|Nam nói: thích đọc truyện. # Bỏ ngoặc kép, đổi “mình” thành “cậu ấy”.
Khi trích nguyên văn một câu thơ vào bài, cần làm gì?|Đặt trong ngoặc kép và ghi rõ nguồn|Viết lại cho khác|Không cần dấu|Viết hoa toàn bộ # Tôn trọng tác giả, tránh đạo văn.
Đạo văn là gì?|Dùng ý, lời của người khác như của mình|Viết văn hay|Đọc nhiều sách|Trích có ghi nguồn # Trích dẫn đúng cách giúp tránh đạo văn.
“– Ai làm vỡ bình? – Em ạ.” Câu “Em ạ.” rút gọn thành phần nào?|Vị ngữ|Chủ ngữ|Trạng ngữ|Không rút gọn # Đầy đủ: “Em làm vỡ bình ạ.”
“Học ăn, học nói, học gói, học mở.” rút gọn thành phần nào?|Chủ ngữ|Vị ngữ|Cả hai|Trạng ngữ # Lời khuyên cho tất cả mọi người nên lược chủ ngữ.
“Một buổi chiều cuối thu.” đứng một mình là câu gì?|Câu đặc biệt nêu thời gian|Câu rút gọn chủ ngữ|Câu ghép có hai vế|Câu hỏi # Không có chủ ngữ – vị ngữ.
Câu ghép là câu thế nào?|Có từ hai cụm chủ – vị không bao chứa nhau|Chỉ có một cụm chủ – vị và nhiều trạng ngữ|Có một cụm chủ – vị nằm trong cụm khác|Rất dài # Mỗi cụm chủ – vị là một vế câu.
“Trời mưa nên đường trơn.” có quan hệ gì giữa hai vế?|Nguyên nhân – kết quả|Tương phản|Lựa chọn|Tăng tiến # Nối bằng quan hệ từ “nên”.`,
    hanviet: `
“Đồng” trong “đồng hương” nghĩa là gì?|Cùng|Trẻ con|Kim loại|Ruộng # Đồng hương là cùng quê.
“Đồng” trong “nhi đồng” nghĩa là gì?|Trẻ em|Cùng|Kim loại|Cánh đồng # Tiếng Hán Việt đồng âm khác nghĩa với “đồng hương”.
“Hậu” trong “hậu duệ” nghĩa là gì?|Sau|Dày|Trước|Vua # Hậu duệ là con cháu đời sau.
“Minh” trong “bình minh” nghĩa là gì?|Sáng|Tối|Thề|Ngủ # Bình minh là lúc trời sáng.
Cặp nào phân biệt đúng nghĩa?|“Yếu điểm” là điểm quan trọng, “điểm yếu” là chỗ kém|“Yếu điểm” là chỗ kém|Hai từ như nhau|“Điểm yếu” là điểm quan trọng # “Yếu” Hán Việt nghĩa là quan trọng.
“FAO”, “UNICEF”, “WHO” là gì?|Tên viết tắt các tổ chức quốc tế|Tên các bài thơ|Tên thành phố|Tên nhân vật kịch # UNICEF: Quỹ Nhi đồng Liên hợp quốc.
“Bàng quan” có nghĩa là gì?|Đứng ngoài, thờ ơ|Lo lắng|Làm quan|Tham gia hăng hái # Phân biệt với “bàng quang” (bộ phận cơ thể).
Từ nào viết đúng?|tham quan|thăm quan|tham quang|thăm quang # “Tham quan”: xem tận nơi để hiểu biết.`,
  });

  /* ================= VIẾT – NÓI VÀ NGHE ================= */
  const wr = [
    `Dòng nào hợp nhất để mở bài kể một trải nghiệm?|Mùa hè năm ngoái, tôi đã có một chuyến đi không thể quên.|Kết luận lại, đi chơi rất vui.|Biển là vùng nước mặn rộng lớn.|Thứ ba, chúng ta cần đoàn kết. # Mở bài giới thiệu trải nghiệm và gợi cảm xúc.
Yếu tố nào làm bài văn kể sinh động hơn?|Miêu tả và biểu cảm|Bảng số liệu|Quốc hiệu|Công thức # Tả cảnh, tả người và nêu cảm xúc giúp người đọc hình dung.
Khi kể chuyến tham quan di tích, cần có thông tin gì?|Tên di tích, vị trí, nét nổi bật và ấn tượng của em|Danh sách học sinh trong lớp cùng đi hôm đó|Giá vé vào cửa và số tiền đã tiêu|Bài toán trong ngày # Vừa kể hành trình vừa giới thiệu di tích.
Vì sao nên chọn một trải nghiệm có ý nghĩa để kể?|Để rút ra bài học, cảm xúc thật|Vì phải thật dài|Vì thầy cô bắt buộc|Để có nhiều nhân vật # Trải nghiệm nhỏ mà thật vẫn cảm động.`,
    `Câu nào bộc lộ cảm xúc rõ nhất?|Đọc bài thơ, lòng tôi cứ bâng khuâng thương mẹ.|Bài thơ gồm bốn khổ, mỗi khổ có bốn dòng.|Tác giả viết bài thơ này vào năm 1980.|Tác giả sinh ở Huế. # “Bâng khuâng thương mẹ” là từ ngữ chỉ cảm xúc.
Khi nêu cảm nghĩ về bài thơ, nên trích thơ thế nào?|Trích từ ngữ, dòng thơ tiêu biểu trong ngoặc kép|Chép lại toàn bộ bài thơ vào đoạn văn của mình|Kể ý thơ mà không cần nhắc từ ngữ nào|Sửa lời thơ # Trích vừa đủ rồi nêu cảm nhận.
Câu kết đoạn nên viết gì?|Khái quát cảm xúc, ý nghĩa của bài thơ với em|Giới thiệu tác giả lần đầu|Nêu một ý chưa giải thích|Chép lại câu đầu # Kết đoạn khép lại mạch cảm xúc.
Biểu cảm về con người nên dựa vào điều gì?|Kỉ niệm, nét riêng của người đó|Lời khen chung chung|Số đo chiều cao|Tin đồn # Chi tiết cụ thể làm cảm xúc chân thật.`,
    `Thơ lục bát thường ngắt nhịp thế nào?|Nhịp chẵn 2/2/2, 4/4|Nhịp 3/4|Nhịp 1/7|Không ngắt nhịp # Nhịp chẵn tạo sự nhịp nhàng, êm ái.
Dòng nào hợp để nối tiếp: “Quê em có dải sông dài”?|Chiều chiều cánh võng ru hoài tiếng ca|Em rất thích đi chơi|Hôm nay trời mưa to|Sông có nhiều cá # Dòng bát 8 tiếng; “dài – hoài” hiệp vần.
Làm thơ, nên bắt đầu từ đâu?|Cảm xúc, hình ảnh gợi hứng thú cho em|Đếm số trang|Tra tên nhà thơ|Chép thơ người khác # Có cảm xúc rồi mới chọn thể thơ, từ ngữ.
Thơ tự do vẫn cần có gì?|Cảm xúc, hình ảnh và nhịp điệu|Đúng 8 câu|Vần bằng ở mọi dòng|Lời chú thích # Tự do về số chữ nhưng không phải văn xuôi ngắt dòng.`,
    `Câu nào tả cảnh sinh hoạt?|Các bác nông dân thoăn thoắt cắt lúa, tiếng cười rộn cả cánh đồng.|Cánh đồng làng em rộng hai héc-ta, nằm ngay cạnh con đê lớn.|Lúa là cây lương thực chính, được trồng ở nhiều vùng nước ta.|Em nên yêu lao động. # Có người, có hoạt động, có âm thanh.
Muốn tả tốt cảnh sinh hoạt, trước hết em cần làm gì?|Quan sát kĩ và ghi lại chi tiết nổi bật|Đọc thuộc một bài văn mẫu có sẵn|Viết ngay để không quên cảm xúc|Học thuộc bài mẫu # Quan sát bằng nhiều giác quan.
Từ nào hợp để tả không khí phiên chợ?|Tấp nập|Tĩnh mịch|Vắng tanh|Im lìm # Chợ đông người, nhiều âm thanh.`,
    `Mở bài đóng vai nhân vật kể chuyện cổ tích cần làm gì?|Nhân vật tự giới thiệu và gợi chuyện|Nêu tên tác giả bài văn|Kết luận bài học|Liệt kê từ khó # Ví dụ: “Tôi là cây khế trong vườn nhà người em…”.
Khi kể lại truyện dân gian, có được sáng tạo không?|Được thêm chi tiết nhưng không làm sai nội dung chính|Không được thêm gì|Được đổi hết kết thúc và nhân vật|Chỉ được đọc nguyên văn # Có thể thêm lời thoại, suy nghĩ, miêu tả.
Để kể chuyện hấp dẫn người nghe, nên làm gì?|Nhìn người nghe, đổi giọng theo nhân vật|Đọc đều đều|Cúi xuống giấy suốt|Kể thật nhanh cho xong # Kết hợp giọng, nét mặt, cử chỉ.
Khi viết truyện kể sáng tạo, cần chuẩn bị gì trước?|Nhân vật, bối cảnh và chuỗi sự việc chính|Trang bìa, tranh minh họa và mục lục|Lời giới thiệu của một nhà phê bình|Tên người đọc # Có dàn ý thì câu chuyện mạch lạc.`,
    `Bài thuyết minh về danh lam thắng cảnh cần có gì?|Vị trí, lịch sử, vẻ đẹp, giá trị|Truyện cười|Lời thoại kịch|Cảm xúc là chính # Thông tin phải chính xác, có nguồn.
Câu nào thuộc văn thuyết minh?|Kéo co có hai đội, mỗi đội số người bằng nhau.|Ôi, kéo co mới vui làm sao!|Ngày xưa có một chàng kéo co.|Tôi nhớ mãi trận kéo co ấy. # Câu cung cấp thông tin khách quan.
Thuật lại một sự kiện nên theo trình tự nào?|Mở đầu – diễn biến – kết thúc|Kết thúc – mở đầu|Ngẫu nhiên|Theo sở thích # Trình tự thời gian giúp người đọc dễ theo dõi.
Giải thích hiện tượng tự nhiên cần nêu rõ điều gì?|Nguyên nhân và quá trình diễn ra|Người phát hiện đẹp hay xấu|Bài hát liên quan|Lời cầu nguyện # Dùng hiểu biết khoa học.`,
    `Trong biên bản, phần nào không thể thiếu?|Thời gian, địa điểm, thành phần, nội dung, chữ kí|Lời bình luận, cảm xúc riêng của người ghi chép|Tranh minh họa, câu thơ mở đầu, lời đề tặng|Câu thơ mở đầu # Chữ kí xác nhận tính trung thực.
Trường hợp nào cần viết bản tường trình?|Em chứng kiến việc làm hỏng thiết bị của lớp|Em muốn khen bạn hát hay|Em kể chuyện cổ tích|Em mời bạn dự sinh nhật # Tường trình để người có trách nhiệm hiểu đúng sự việc.
Lời văn của văn bản hành chính cần thế nào?|Ngắn gọn, rõ ràng, trang trọng|Bay bổng|Hài hước|Nhiều tiếng lóng # Không dùng từ ngữ biểu cảm thừa.
Khi phỏng vấn, câu hỏi nào khai thác được nhiều thông tin?|Điều gì khiến bạn yêu thích cuốn sách này?|Bạn có đọc sách không?|Sách này hay nhỉ?|Bạn tên là An à? # Câu hỏi mở để người trả lời chia sẻ.`,
    `Câu nào nêu nhận xét về nhân vật?|Dế Mèn lúc đầu kiêu căng nhưng biết ân hận.|Dế Mèn ở trong hang.|Truyện có mười chương.|Tô Hoài viết truyện năm 1941. # Nhận xét khái quát tính cách, sau đó cần dẫn chứng.
Khi phân tích nghệ thuật thơ, cách viết nào tốt?|Chỉ ra từ láy, phép đảo rồi nêu tác dụng|Chỉ viết “bài thơ rất hay”|Đếm số dấu phẩy|Kể chuyện nhà thơ # Nghệ thuật phải gắn với hiệu quả biểu đạt.
Thân bài phân tích tác phẩm nên sắp xếp thế nào?|Mỗi luận điểm một đoạn, có dẫn chứng|Viết liền một đoạn dài|Chỉ trích thơ|Mỗi câu một dòng # Bố cục rõ giúp người đọc theo dõi lập luận.
Kết bài phân tích tác phẩm nên làm gì?|Khẳng định lại giá trị tác phẩm, nêu ý nghĩa|Nêu thêm một luận điểm mới chưa phân tích|Kể lại cốt truyện từ đầu đến cuối|Chép mở bài # Có thể liên hệ với bản thân.`,
    `Bước đầu tiên khi tóm tắt văn bản là gì?|Đọc kĩ và xác định nội dung chính|Viết ngay|Đếm chữ|Chép câu đầu mỗi đoạn # Hiểu đúng rồi mới tóm tắt.
Tóm tắt truyện cần giữ lại điều gì?|Nhân vật và sự việc chính|Mọi lời thoại|Các câu tả cảnh|Tên nhà xuất bản # Bỏ bớt chi tiết phụ.
Trong sơ đồ tóm tắt, mũi tên thường dùng để làm gì?|Chỉ quan hệ, trình tự giữa các ý|Đánh dấu những từ khó cần tra nghĩa|Trang trí cho sơ đồ đẹp mắt hơn|Thay nhan đề # Nhìn mũi tên ta biết ý nào dẫn đến ý nào.
Khi giới thiệu sách trước lớp, nên tránh điều gì?|Kể hết kết thúc bất ngờ của truyện|Nêu tên tác giả|Đọc một đoạn hay|Nêu lí do yêu thích # Để người nghe còn tò mò tìm đọc.`,
    `Câu nào nêu rõ ý kiến tán thành?|Tôi đồng ý rằng học sinh nên làm việc nhà.|Làm việc nhà là gì?|Hôm qua tôi rửa bát.|Có người làm, có người không. # Thái độ phải rõ ngay từ đầu.
Bài nghị luận về vấn đề cần giải quyết phải có phần nào?|Giải pháp khả thi|Bài thơ|Lời thoại|Truyện cười # Nêu thực trạng, nguyên nhân, hậu quả rồi đề xuất giải pháp.
Khi thảo luận nhóm, nên làm gì?|Lắng nghe, ghi chép, lần lượt nêu ý kiến|Giành nói|Ngồi im suốt buổi|Chỉ bảo vệ bạn thân # Thảo luận để cùng tìm ra cách giải quyết.
Bằng chứng nào thuyết phục cho ý “Cần giảm rác nhựa”?|Số liệu về lượng rác nhựa thải ra biển mỗi năm|Cảm nhận riêng rằng đồ nhựa trông không đẹp|Lời kể của một người bạn thích dùng túi vải|Ai cũng biết thế # Số liệu đáng tin làm lí lẽ vững hơn.
Khi trình bày trước lớp, mở đầu nên làm gì?|Chào và giới thiệu vấn đề sẽ nói|Nói ngay phần kết|Xin lỗi thật lâu|Đọc hết bài viết # Người nghe cần biết em sắp nói về điều gì.`,
  ];
  wr.forEach((s, i) => { if (D.WR[i]) D.WR[i][1] = D.WR[i][1].trim() + '\n' + s; });
  D.COMMON.push(...D.L(`
Câu “Bạn ấy vừa học giỏi vừa đá bóng.” nên sửa thế nào cho rõ ý?|Bạn ấy vừa học giỏi vừa đá bóng hay.|Bạn ấy học giỏi đá bóng.|Vừa học vừa đá bóng giỏi bạn ấy.|Bạn ấy bóng đá học giỏi. # Hai vế sau “vừa… vừa…” cần cùng kiểu: học giỏi – đá bóng hay.
Câu nào mắc lỗi thiếu chủ ngữ?|Qua bài thơ cho thấy tình mẹ bao la.|Bài thơ cho thấy tình mẹ bao la.|Qua bài thơ, ta thấy tình mẹ bao la.|Tình mẹ trong bài thơ thật bao la. # Bỏ từ “Qua” hoặc thêm “ta” để có chủ ngữ.
Từ ngữ nào hợp để chuyển sang ý tiếp theo trong thân bài?|Bên cạnh đó|Kính thưa|Hết|Ngày xửa ngày xưa # Từ nối làm bài mạch lạc.
Khi đọc lại bài, cần soát những lỗi nào?|Chính tả, dùng từ, đặt câu, sắp xếp ý|Màu mực, khổ giấy, cách kẻ lề|Độ dài của câu, số dấu phẩy|Chỉ tên trường # Soát lần lượt từng loại lỗi sẽ không bỏ sót.
Câu nào dùng từ đúng?|Cảnh vật nơi đây thật yên tĩnh.|Cảnh vật nơi đây thật yên lặng lẽ.|Cảnh vật nơi đây thật bàng quang.|Cảnh vật nơi đây thật cứu cánh. # Dùng từ phải đúng âm và đúng nghĩa.`));

  /* ================= ĐỌC HIỂU ================= */
  const P = (g, t, s) => D.PASS.push({ g, t, qs: D.L(s) });
  P('truyen', 'Tôi ghét cái Thảo ngay từ hôm nó chuyển đến ngồi cạnh. Nó ít nói, áo lại sờn vai. Giờ kiểm tra, bút tôi hết mực. Tôi cuống quýt lắc mãi. Một cây bút lặng lẽ được đẩy sang. Thảo cúi xuống, lấy mẩu bút chì ngắn ngủn viết tiếp bài của mình. Hôm ấy tôi được chín điểm. Còn Thảo bị trừ một điểm vì “làm bài bằng bút chì”. Tôi nhìn sang, nó chỉ cười. Tự nhiên, tôi thấy mặt mình nóng ran.', `
Câu chuyện được kể theo ngôi nào?|Ngôi thứ nhất|Ngôi thứ ba|Ngôi thứ hai|Không có người kể # Người kể xưng “tôi” và tham gia câu chuyện.
Vì sao Thảo phải viết bằng bút chì?|Vì nhường bút cho bạn|Vì thích bút chì|Vì quên bút ở nhà|Vì cô giáo yêu cầu # Thảo đẩy cây bút sang cho “tôi” rồi dùng mẩu bút chì.
“Tôi thấy mặt mình nóng ran” thể hiện tâm trạng gì?|Xấu hổ, ân hận|Tức giận|Bị sốt|Vui sướng # “Tôi” từng ghét người đã giúp mình.
Thảo là người thế nào?|Tốt bụng, thầm lặng|Lạnh lùng|Khoe khoang|Hay giận # Bạn giúp mà không kể công.
Bài học rút ra từ câu chuyện là gì?|Đừng đánh giá người khác qua vẻ ngoài|Nên mang nhiều bút|Không nên ngồi cạnh bạn mới|Bút chì viết không đẹp # Ấn tượng ban đầu có thể sai.`);
  P('truyen', 'Ông nội đóng cho Bin một chiếc ghế gỗ. Ghế hơi khập khiễng, mặt ghế còn hằn vết đục. Bin chê xấu, đem cất xuống kho. Mùa đông năm sau, ông đi xa mãi mãi. Dọn kho, Bin lật chiếc ghế lên và thấy dưới mặt ghế có dòng chữ khắc nguệch ngoạc: “Để Bin ngồi học cho đỡ mỏi lưng”. Từ đó, chiếc ghế khập khiễng luôn ở bên bàn học, chẳng ai được phép vứt đi.', `
Lúc đầu, vì sao Bin cất chiếc ghế xuống kho?|Vì chê ghế xấu|Vì ghế quá đẹp, sợ hỏng|Vì ông bảo cất|Vì nhà chật # “Bin chê xấu, đem cất xuống kho.”
Cụm “đi xa mãi mãi” dùng biện pháp nào?|Nói giảm nói tránh|Nói quá|So sánh|Chơi chữ # Giảm bớt đau buồn khi nói về cái chết.
Dòng chữ khắc dưới ghế cho thấy điều gì ở ông?|Tình thương thầm lặng dành cho cháu|Ông viết chữ đẹp|Ông thích khắc gỗ|Ông giận Bin # Ông quan tâm từ việc nhỏ của cháu.
Từ “nguệch ngoạc” là loại từ gì?|Từ láy tượng hình|Từ tượng thanh|Từ ghép|Từ Hán Việt # Gợi nét chữ không ngay ngắn.
Chi tiết nào thể hiện sự thay đổi của Bin?|Đặt ghế bên bàn học, không cho ai vứt|Đem ghế đi sửa cho hết khập khiễng|Nhờ ông đóng thêm một chiếc ghế mới|Dọn kho # Bin đã hiểu tình cảm của ông.`);
  P('truyenthuyet', 'Thuở ấy, làng ven sông năm nào cũng bị thủy quái dâng nước cuốn trôi mùa màng. Có chàng trai đánh cá tên Vực, sinh ra đã biết lặn suốt một ngày. Chàng xin dân làng góp sắt rèn một chiếc lao lớn rồi nhảy xuống vực sâu. Ba ngày ba đêm, nước sôi sùng sục, đỏ ngầu. Sáng thứ tư, sông lặng. Chàng không trở lại, chỉ có một dải đất nổi lên giữa dòng hình chiếc lao. Dân lập đền thờ, gọi đó là bãi Lao, đến nay vẫn còn.', `
Văn bản có đặc điểm của thể loại nào?|Truyền thuyết|Truyện cười|Truyện trinh thám|Du kí # Có người anh hùng, yếu tố kì ảo và dấu tích địa danh.
Chi tiết nào mang tính kì ảo?|Chàng Vực lặn được suốt một ngày|Dân làng góp sắt|Làng ở ven sông|Dân lập đền thờ # Người thường không thể làm được điều đó.
Dân làng góp sắt rèn lao thể hiện điều gì?|Sức mạnh của người anh hùng gắn với cộng đồng|Dân làng giàu có và có rất nhiều sắt thép|Dân làng bị ép buộc phải nộp sắt cho chàng Vực|Dân làng sợ chàng # Giống việc bà con góp gạo nuôi Gióng.
Đoạn kết giải thích điều gì?|Nguồn gốc tên gọi bãi Lao|Vì sao sông có cá|Cách rèn sắt|Nghề chài lưới # Truyền thuyết thường giải thích địa danh.
Dân lập đền thờ chàng Vực để làm gì?|Tưởng nhớ, biết ơn|Cầu cho nước dâng|Bán cá|Trừng phạt # Thể hiện truyền thống uống nước nhớ nguồn.`);
  P('truyenthuyet', 'Ngày xưa có cô bé mồ côi tên Lụa ở với bà dì. Dì bắt Lụa phải đan xong một trăm chiếc giỏ mới được đi hội. Lụa vừa đan vừa khóc. Bầy sẻ hay được cô chia cơm bèn bay đến, mỏ thoăn thoắt đan giúp. Trăng chưa lên, giỏ đã xong. Đi hội, tiếng hát của Lụa làm hoàng tử dừng ngựa. Còn bà dì, vì tranh giỏ với bầy sẻ, ngã xuống ao, từ đó chẳng dám cay nghiệt nữa.', `
Lụa thuộc kiểu nhân vật nào trong cổ tích?|Người mồ côi, bất hạnh|Dũng sĩ|Người ngốc nghếch|Người đội lốt vật # Kiểu nhân vật quen thuộc như cô Tấm.
Vì sao bầy sẻ giúp Lụa?|Vì cô từng chia cơm cho chúng|Vì bà dì sai|Vì hoàng tử nhờ|Vì chúng thích đan # Lòng tốt được đền đáp.
Bầy sẻ biết đan giỏ là chi tiết gì?|Kì ảo|Lịch sử|Khoa học|Hiện thực # Đóng vai trò lực lượng giúp đỡ nhân vật thiện.
Kết thúc truyện thể hiện niềm tin nào?|Ở hiền gặp lành, ác phải trả giá|Người giàu luôn thắng|Hát hay sẽ giàu|Không nên đi hội # Ước mơ công bằng của nhân dân.
Từ “cay nghiệt” gần nghĩa với từ nào?|độc ác, khắt khe|nhân hậu|vui tính|nóng nực # Chỉ sự đối xử tàn nhẫn.`);
  P('tho', 'Hạt mưa rơi rất khẽ<br>Đánh thức mầm ngủ quên<br>Mầm vươn vai, mở mắt<br>Gọi mùa xuân bước lên.<br>Hạt mưa không nói gì<br>Tan vào lòng đất ấm<br>Để một ngày cây lớn<br>Xanh cả khoảng trời im.', `
Bài thơ viết theo thể thơ nào?|Năm chữ|Bốn chữ|Lục bát|Tám chữ # Mỗi dòng năm tiếng.
“Mầm vươn vai, mở mắt” dùng biện pháp gì?|Nhân hóa|So sánh|Nói quá|Hoán dụ # Mầm cây có hành động như một em bé thức dậy.
Hạt mưa tượng trưng cho điều gì?|Sự cho đi thầm lặng|Sự ồn ào|Nỗi giận dữ|Sự lười biếng # “Không nói gì / Tan vào lòng đất ấm”.
Những tiếng nào hiệp vần ở bốn dòng đầu?|quên – lên|khẽ – mắt|rơi – vai|mầm – mùa # Vần chân, gieo cách một dòng.
Thông điệp em nhận được là gì?|Hãy sống có ích dù không ai biết đến|Hãy trồng cây vào mùa mưa cho nhanh lớn|Hãy tránh xa những cơn mưa đầu mùa|Hãy chặt cây # Hạt mưa nhỏ làm nên màu xanh lớn.`);
  P('tho', 'Tôi mang cả con đường làng<br>Vào thành phố<br>Trong tiếng guốc của mẹ<br>Và mùi khói bếp chiều đông<br>Đêm nằm nghe còi xe<br>Tưởng tiếng tàu cau rụng<br>Giật mình<br>Quê ở ngay trong ngực mình.', `
Bài thơ viết theo thể thơ nào?|Tự do|Lục bát|Năm chữ|Đường luật # Các dòng dài ngắn khác nhau.
Nhân vật trữ tình đang ở đâu?|Trong thành phố, xa quê|Ở làng|Trên biển|Trong rừng # “Vào thành phố”, “nghe còi xe”.
“Tưởng tiếng tàu cau rụng” cho thấy điều gì?|Nỗi nhớ quê luôn thường trực|Người viết nghe kém|Thành phố có nhiều cau|Người viết sợ tiếng động # Nghe âm thanh phố mà nghĩ tới âm thanh quê.
Hình ảnh nào gợi quê hương qua khứu giác?|Mùi khói bếp chiều đông|Tiếng guốc|Còi xe|Con đường # “Mùi” được cảm nhận bằng mũi.
Câu cuối khẳng định điều gì?|Quê hương sống mãi trong lòng người|Quê ở rất gần thành phố|Người viết đau ngực|Người viết đã về quê # Tình yêu quê đã thành một phần con người.`);
  P('duongluat', 'Ao làng thu lặng nước trong veo<br>Một chiếc thuyền nan khẽ mái chèo<br>Gió thoảng vàng rơi ba bốn lá<br>Trăng non lơ lửng ngọn tre treo.', `
Bài thơ được viết theo thể thơ nào?|Thất ngôn tứ tuyệt|Thất ngôn bát cú|Lục bát|Năm chữ # Bốn câu, mỗi câu bảy chữ.
Những tiếng nào hiệp vần với nhau?|veo – chèo – treo|trong – vàng – trăng|nước – lá – tre|thu – khẽ – thoảng # Gieo ở cuối câu 1, 2, 4.
Bức tranh thu hiện lên thế nào?|Tĩnh lặng, trong trẻo|Ồn ào|Dữ dội|Khô cằn # Từ “lặng”, “khẽ”, “thoảng” gợi sự yên ắng.
“Vàng rơi ba bốn lá” có gì đặc biệt?|Đảo ngữ, đưa màu sắc và động tác lên trước|So sánh, ví chiếc lá với vàng quý|Nói quá, làm cho số lá rơi nhiều hơn thật|Chơi chữ # Trật tự thường: “ba bốn lá vàng rơi”.
Tình cảm của người viết là gì?|Yêu cảnh thanh bình của làng quê|Nỗi sợ khi phải chèo thuyền đêm|Buồn vì mùa thu làng quê quá vắng|Giận dữ # Cảnh được ngắm bằng ánh nhìn trìu mến.`);
  P('traophung', 'Áo mũ xênh xang bước giữa đường<br>Khoe rằng chữ nghĩa thuộc văn chương<br>Có ai hỏi nhỏ câu ca cũ<br>Ấp úng quay đi, bảo… “khó lường”!', `
Bài thơ thuộc loại thơ nào?|Thơ trào phúng|Thơ tình|Thơ tả cảnh|Đồng dao # Tiếng cười nhằm vào thói khoe khoang.
Đối tượng bị cười là ai?|Kẻ dốt mà khoe hay chữ|Người bán áo|Người qua đường|Nhà thơ cổ # Khoe thuộc văn chương nhưng hỏi câu ca đơn giản đã ấp úng.
Tiếng cười bật ra từ đâu?|Mâu thuẫn giữa lời khoe và thực tế|Sự đối lập giữa người giàu và người nghèo|Lời chế giễu áo quần của người qua đường|Câu ca cũ # Hình thức và bản chất trái ngược.
Từ “xênh xang” gợi điều gì?|Vẻ diêm dúa, ra oai|Sự nghèo khổ|Tiếng nhạc|Sự vội vàng # Từ láy tượng hình mang ý mỉa mai.
Bài học rút ra là gì?|Sống khiêm tốn, học thật|Nên mặc áo đẹp|Không nên đi bộ|Đừng hỏi ai # Hiểu biết thật mới đáng quý.`);
  P('songthat', 'Đêm thanh vắng, đèn khuya một bóng<br>Tiếng dế kêu buồn vọng bên song<br>Người đi cách mấy non sông<br>Thư trao chẳng tới, nỗi lòng ai hay.', `
Đoạn thơ viết theo thể thơ nào?|Song thất lục bát|Lục bát|Thất ngôn tứ tuyệt|Tự do # Hai câu bảy tiếng, một câu sáu, một câu tám.
Người trong đoạn thơ mang tâm trạng gì?|Cô đơn, thương nhớ|Vui mừng|Giận dữ|Háo hức # “Một bóng”, “nỗi lòng ai hay”.
“Đèn khuya một bóng” gợi điều gì?|Sự lẻ loi trong đêm|Ánh sáng rực rỡ|Bữa tiệc đông vui|Trò chơi bóng # Chỉ có người và bóng đèn.
Tiếng dế trong đoạn thơ có tác dụng gì?|Lấy động tả tĩnh, làm đêm thêm vắng|Gây cười|Báo trời sáng|Tạo không khí hội # Có tiếng dế nhỏ mà càng thấy im lặng.
Tiếng “song” cuối câu hai vần với tiếng nào ở câu ba?|sông|đi|mấy|cách # Câu bảy thứ hai vần với tiếng cuối câu sáu.`);
  P('ngungon', 'Cây sồi chê cây sậy: “Mày yếu ớt, gió nhẹ cũng cúi đầu.”. Sậy chỉ mỉm cười. Đêm ấy bão lớn. Sồi gồng mình chống lại, bật cả gốc. Sậy rạp mình theo gió. Sáng ra, trời trong veo, sậy lại vươn thẳng, còn sồi đã nằm ngang bờ suối.', `
Vì sao cây sồi bị bật gốc?|Vì cứng nhắc chống lại bão|Vì quá nhỏ|Vì bị chặt|Vì thiếu nước # Sồi “gồng mình chống lại”.
Sậy đã vượt qua bão bằng cách nào?|Mềm dẻo, thuận theo gió|Trốn đi|Nhờ sồi che|Bám vào đá # “Rạp mình theo gió” rồi vươn thẳng lại.
Cây sồi tượng trưng cho kiểu người nào?|Kiêu ngạo, cứng nhắc|Khiêm tốn|Nhút nhát|Tốt bụng # Sồi còn chê bai người khác.
Bài học của truyện là gì?|Biết linh hoạt và không coi thường người khác|Phải thật to lớn|Không trồng cây ven suối|Bão rất đẹp # Mềm mỏng đôi khi là sức mạnh.
Biện pháp nghệ thuật chính là gì?|Nhân hóa|Nói giảm|Hoán dụ|Chơi chữ # Cây cối biết nói, biết cười như người.`);
  P('nghiluan', 'Có người bảo thất bại là dấu chấm hết. Tôi lại nghĩ đó chỉ là dấu phẩy. Ê-đi-xơn đã thử hàng nghìn vật liệu trước khi có được dây tóc bóng đèn sáng lâu. Nếu dừng ở lần thử thứ một trăm, ông đã không để lại ánh sáng cho đời. Thất bại chỉ ra chỗ ta làm chưa đúng. Người bỏ cuộc nhìn thấy bức tường, người kiên trì nhìn thấy bài học. Vậy lần tới vấp ngã, bạn sẽ đặt dấu chấm hay dấu phẩy?', `
Luận đề của văn bản là gì?|Cần nhìn thất bại như một bài học để đi tiếp|Ê-đi-xơn là nhà bác học|Cách dùng dấu câu|Bóng đèn rất có ích # Mọi câu trong đoạn đều hướng về ý này.
Chuyện Ê-đi-xơn được dùng làm gì?|Bằng chứng|Luận đề|Nhan đề|Lời phản bác # Người thật, việc thật giúp thuyết phục.
“Dấu phẩy” trong bài là hình ảnh ẩn dụ cho điều gì?|Sự tạm dừng rồi tiếp tục|Sự kết thúc|Lỗi chính tả|Sự bỏ cuộc # Dấu phẩy: câu chưa hết, đường chưa dừng.
Câu cuối là câu gì?|Câu hỏi tu từ gợi suy nghĩ|Câu hỏi đường|Câu cầu khiến|Câu phủ định # Người viết muốn người đọc tự chọn thái độ.
Câu “Người bỏ cuộc nhìn thấy bức tường, người kiên trì nhìn thấy bài học.” dùng cách nói nào?|Đối lập hai kiểu người|Liệt kê số liệu|Nói giảm|Chơi chữ # Sự tương phản làm nổi bật ý kiến.`);
  P('thongtin', '<b>Ngày hội “Đổi pin lấy cây”</b><br>Sáng 5/6, trường THCS Hoa Sen thu gom pin cũ tại sân trường. Cứ 10 viên pin đổi được một chậu cây nhỏ. Sau ba giờ, ban tổ chức nhận 1 240 viên pin và trao 118 chậu cây. Theo cô Tổng phụ trách, một viên pin vứt bừa bãi có thể làm bẩn đất và nước trong nhiều năm. Số pin được chuyển tới điểm xử lí của thành phố.', `
Văn bản thuộc kiểu nào?|Bản tin (văn bản thông tin)|Truyện ngắn|Thơ|Truyền thuyết # Nêu sự việc, thời gian, địa điểm, số liệu.
Sự kiện diễn ra vào ngày nào?|5/6|1/6|20/11|22/4 # Ngày 5/6 cũng là Ngày Môi trường thế giới.
Theo quy định, đổi một chậu cây cần bao nhiêu viên pin?|10|3|118|100 # “Cứ 10 viên pin đổi được một chậu cây nhỏ.”
Mục đích của ngày hội là gì?|Thu gom pin cũ, bảo vệ môi trường|Bán cây cảnh lấy tiền sửa sân trường|Tổ chức cuộc thi trồng cây giữa các lớp|Quyên góp tiền # Pin được chuyển tới nơi xử lí.
Các con số trong bài có tác dụng gì?|Tăng độ chính xác, tin cậy|Gây cười|Tạo vần|Làm bài dài ra # Số liệu là đặc điểm của văn bản thông tin.`);
  P('ki', 'Bà tôi có một chiếc radio cũ, tiếng rè như người khàn giọng. Chiều nào bà cũng vặn nghe cải lương, tay vẫn nhặt rau. Sau này, ở phố, tôi mua chiếc loa đắt tiền, âm thanh trong vắt. Vậy mà mỗi lần nghe vọng cổ, tôi lại thèm cái tiếng rè rè ngày ấy. Hóa ra, có những âm thanh chỉ hay khi có bà ngồi bên.', `
Đoạn văn thuộc thể loại nào?|Tản văn|Truyện trinh thám|Kịch|Truyền thuyết # Kể chuyện thật, bộc lộ suy ngẫm riêng.
Tiếng radio được so sánh với gì?|Người khàn giọng|Tiếng suối|Tiếng chim|Tiếng sấm # “Tiếng rè như người khàn giọng.”
Vì sao “tôi” thèm tiếng rè ngày ấy?|Vì nó gắn với kỉ niệm về bà|Vì loa mới bị hỏng|Vì thích nghe tiếng ồn|Vì radio đắt hơn # Câu cuối nói rõ điều đó.
Cái “tôi” trong đoạn văn là người thế nào?|Giàu tình cảm, trân trọng kỉ niệm|Thực tế, chỉ thích đồ đắt tiền|Khó tính, hay chê đồ cũ kĩ|Hay cáu # Nhớ bà qua âm thanh nhỏ bé.
“Hóa ra” thể hiện điều gì?|Sự vỡ lẽ, nhận ra|Sự nghi ngờ|Sự tức giận|Lời mời # Người viết rút ra suy ngẫm sau trải nghiệm.`);
  P('vientuong', 'Chiếc máy dịch tiếng cây của Vy kêu “bíp”. Dòng chữ hiện lên: “Rễ tôi khát. Đất nén chặt quá.”. Vy hốt hoảng chạy ra góc phố, nơi người ta vừa đổ bê tông quanh gốc cây cổ thụ. Bộ cảm biến đo dòng điện trong lá đang chuyển sang đỏ. “Nếu có mười chiếc máy như thế này, chắc người lớn sẽ nghe cây nói” – Vy nghĩ.', `
Chi tiết viễn tưởng của truyện là gì?|Máy dịch tiếng cây|Cây cổ thụ|Góc phố|Bê tông # Thiết bị này chưa có thật nhưng dựa trên cảm biến đo điện trong lá.
Cây đang gặp vấn đề gì?|Thiếu nước vì đất bị nén chặt|Quá nhiều nước|Bị sâu|Trời quá lạnh # “Rễ tôi khát. Đất nén chặt quá.”
Vì sao điều kì lạ này khác phép màu cổ tích?|Được giải thích bằng công nghệ|Do ông Bụt ban|Không cần giải thích|Do giấc mơ # Đó là đặc trưng khoa học viễn tưởng.
Truyện muốn nhắc nhở điều gì?|Hãy lắng nghe, bảo vệ cây xanh|Hãy đổ bê tông|Hãy mua máy mới|Cây rất ồn ào # Phê phán việc làm hại cây trong đô thị.
Vy là người thế nào?|Yêu thiên nhiên, ham sáng tạo|Tò mò, thích nghe chuyện người lớn|Nhút nhát, ngại ra ngoài phố|Hay sợ # Em làm ra máy và lo cho cây.`);
  P('truyenky', 'Học trò họ Lê trọ học trong ngôi chùa hoang. Đêm nào cũng có người con gái áo xanh đến hỏi chữ, gà gáy lại đi. Một hôm chàng thấy vạt áo nàng dính nhựa cây. Sáng ra, chàng lần theo, đến gốc trúc già sau chùa bị ai chém dở. Chàng lấy rơm bó lại, ngày ngày tưới nước. Từ đó không thấy nàng đến, chỉ có trong hộp bút của chàng, cây bút trúc viết mãi không mòn. Năm ấy chàng đỗ, làm quan nổi tiếng thương dân.', `
Yếu tố kì ảo của truyện là gì?|Hồn cây trúc hiện thành cô gái|Chàng trai đi học|Ngôi chùa hoang|Chàng đỗ làm quan # Đặc trưng của truyện truyền kì.
Chi tiết nào hé lộ thân phận cô gái?|Vạt áo dính nhựa cây|Cô thích hỏi chữ|Cô mặc đẹp|Cô đến ban ngày # Nhờ đó chàng tìm ra gốc trúc bị thương.
Hành động bó rơm, tưới nước cho thấy chàng là người thế nào?|Nhân hậu|Tò mò|Tham lam|Nhút nhát # Chàng cứu giúp mà không đòi hỏi gì.
Cây bút viết mãi không mòn có ý nghĩa gì?|Sự đền đáp cho lòng tốt|Bút rất đắt|Chàng ít viết|Bút bị hỏng # Quan niệm ở hiền gặp lành.
Yếu tố hiện thực trong truyện là gì?|Chuyện học hành, thi cử, làm quan|Hồn trúc hiện hình|Bút không mòn|Cô gái biến mất # Thực và ảo đan xen.`);
  P('nom', 'Có nàng Hạnh ở ven sông<br>Dệt tơ nuôi mẹ, má hồng nết na<br>Mẹ đau, bán khúc lụa là<br>Đổi thang thuốc quý về nhà mẹ xơi.', `
Đoạn thơ viết theo thể thơ nào?|Lục bát|Song thất lục bát|Đường luật|Tự do # Dòng sáu, dòng tám xen kẽ.
Đoạn thơ có đặc điểm gì của truyện thơ?|Có nhân vật, sự việc được kể bằng thơ|Chỉ tả cảnh|Có chỉ dẫn sân khấu|Có số liệu # Kết hợp tự sự và trữ tình.
Nàng Hạnh làm nghề gì?|Dệt tơ|Bán thuốc|Chèo đò|Cấy lúa # “Dệt tơ nuôi mẹ”.
Phẩm chất nổi bật của nàng là gì?|Hiếu thảo|Dũng cảm|Hài hước|Kiêu kì # Bán lụa lấy tiền mua thuốc cho mẹ.
“Má hồng” dùng để chỉ ai?|Người con gái trẻ đẹp|Người mẹ|Quả chín|Hoa sen # Cách nói ước lệ quen thuộc trong thơ xưa.`);
  P('trinhtham', 'Chiếc cúp của lớp biến mất. Cửa vẫn khóa, cửa sổ hé mở. Trên bệ cửa có vài vụn bánh mì và một sợi lông xám. Cả lớp nghi Hoàng vì cậu ra về cuối cùng. Linh không vội. Cô nhìn dãy mái tôn bên ngoài, rồi bật cười: “Thủ phạm thích đồ lấp lánh và biết trèo rất giỏi.”. Năm phút sau, chiếc cúp được tìm thấy trên ban công nhà bên, cạnh con mèo xám đang ngủ.', `
Vụ việc bí ẩn trong truyện là gì?|Chiếc cúp biến mất|Con mèo bị lạc|Cửa bị hỏng|Hoàng nghỉ học # Truyện trinh thám mở đầu bằng một bí ẩn.
Manh mối quan trọng nhất là gì?|Sợi lông xám trên bệ cửa|Cánh cửa khóa|Mái tôn|Giờ ra về # Sợi lông chỉ ra thủ phạm là con mèo xám.
Vì sao cả lớp nghi oan cho Hoàng?|Vì cậu về cuối cùng|Vì cậu nuôi mèo|Vì cậu thích cúp|Vì cậu bỏ chạy # Suy đoán vội vàng dễ gây oan.
Linh có phẩm chất gì của người điều tra?|Bình tĩnh, quan sát, suy luận|Dũng cảm, khỏe mạnh, giỏi võ|Nhanh miệng, quyết đoán, nóng nảy|Sợ hãi # “Linh không vội.”
Bài học ngoài việc phá án là gì?|Đừng kết tội ai khi chưa có bằng chứng|Đừng bao giờ là người ra về cuối cùng|Đừng để đồ quý giá ở trong lớp học|Đừng ăn bánh mì # Hoàng suýt bị oan.`);
  P('kich', '<b>CON</b> (<i>đứng giữa cửa, tay cầm lá thư</i>): Nếu con đi, ai chăm mẹ? Nếu con ở lại, cả đoàn tàu sẽ không có người dẫn đường…<br><b>MẸ</b> (<i>ho, gượng cười</i>): Trăm người trên tàu cũng có mẹ đang đợi, con ạ.<br><b>CON</b> (<i>quỳ xuống</i>): Mẹ…<br>(<i>Tiếng còi tàu. Ánh đèn tắt dần.</i>)', `
Xung đột trong đoạn kịch là gì?|Giữa tình mẹ con và trách nhiệm với mọi người|Giữa hai người lạ|Giữa mẹ và người lái tàu|Giữa giàu và nghèo # Người con phải chọn đi hay ở.
Phần in nghiêng trong ngoặc là gì?|Chỉ dẫn sân khấu|Lời người kể chuyện|Cước chú|Lời độc giả # Cho biết cử chỉ, âm thanh, ánh sáng.
Lời của mẹ cho thấy bà là người thế nào?|Yêu con và biết nghĩ cho người khác|Ích kỉ|Giận con|Không hiểu chuyện # Bà động viên con đi.
“Ho, gượng cười” giúp người đọc hiểu điều gì?|Mẹ đang yếu nhưng cố giấu|Mẹ rất vui|Mẹ đóng kịch cười|Mẹ khỏe mạnh # Chi tiết sân khấu bộc lộ tâm trạng.
Không khí đoạn kịch thế nào?|Căng thẳng, xúc động|Hài hước|Vui nhộn|Thờ ơ # Tiếng còi thúc giục, ánh đèn tắt dần.`);
  P('cuoi', 'Một ông keo kiệt đi đò, chẳng may rơi xuống sông. Người trên đò vội chìa tay: “Đưa tay cho tôi!”. Ông vẫn ngụp lặn, không chịu đưa. Một người quen bèn kêu: “Cầm lấy tay tôi này!”. Lập tức ông chộp ngay. Lên bờ, người quen giải thích: “Ông ấy chỉ quen cầm, chứ có quen đưa cho ai cái gì bao giờ!”.', `
Truyện thuộc thể loại nào?|Truyện cười|Truyền thuyết|Truyện trinh thám|Du kí # Truyện ngắn, kết thúc bất ngờ làm bật tiếng cười.
Truyện phê phán thói xấu nào?|Keo kiệt|Khoe khoang|Lười biếng|Nói dối # Ông tiếc đến mức không chịu “đưa” cả bàn tay.
Tiếng cười bật ra chủ yếu nhờ đâu?|Hai từ “đưa” và “cầm” cùng chỉ một việc mà ông phản ứng khác hẳn|Cảnh sông nước được miêu tả rất đẹp và sinh động|Người quen nói quá to|Con đò bị lật # Chỉ đổi cách nói mà ông chịu nắm tay ngay.
Câu nói của người quen ở cuối truyện có vai trò gì?|Làm lộ rõ điều đáng cười của nhân vật|Giới thiệu nhân vật mới xuất hiện|Tả lại khung cảnh bến đò|Mở đầu câu chuyện # Truyện cười thường “gói” tiếng cười ở câu cuối.
Chi tiết ông keo kiệt thà chìm chứ không “đưa tay” dùng biện pháp nào?|Nói quá|Nói giảm|So sánh|Điệp ngữ # Phóng đại để thói xấu hiện rõ.`);
})();

/* PandaSchool – Ngữ văn 6–9: câu hỏi thêm theo từng văn bản (có lời giải). Tự soạn, nối vào kho của nguvan.js.
   Cú pháp: “@ lớp:khóa tên bài | thể loại” rồi mỗi dòng: câu hỏi|đúng|sai|sai|sai # lời giải */
'use strict';
(() => {
  const D = window.VAN_DATA;
  const add = s => {
    let k = null; s.split('\n').map(x => x.trim()).filter(Boolean).forEach(ln => {
      if (ln[0] === '@') { const [a, b] = ln.slice(1).split('|').map(x => x.trim()); k = a; D.W[k] = D.W[k] || []; if (b) D.WG[k] = b; } else D.W[k].push(...D.L(ln));
    });
  };

  /* ================= LỚP 6 ================= */
  add(`
@ 6:Bài học đường đời đầu tiên | truyen
Dế Mèn tự giới thiệu mình có đôi càng thế nào?|Mẫm bóng|Gầy gò|Ngắn ngủn|Mềm oặt # Mèn tả mình cường tráng: đôi càng mẫm bóng, vuốt nhọn hoắt, cánh dài.
Dế Mèn đặt tên cho bạn hàng xóm là “Dế Choắt” vì sao?|Vì bạn gầy gò, ốm yếu|Vì bạn rất to khỏe|Vì bạn hát rất hay|Vì bạn sống trên cây # Choắt người gầy gò, dài lêu nghêu nên bị Mèn gọi tên chế giễu.
Dế Mèn trêu chọc nhân vật nào?|Chị Cốc|Anh Gọng Vó|Bác Xiến Tóc|Dế Trũi # Mèn hát trêu chị Cốc rồi chui tọt vào hang.
Trước khi mất, Dế Choắt có thái độ thế nào với Dế Mèn?|Không trách mà còn khuyên bạn bỏ thói hung hăng|Trách bạn hèn nhát và đòi bạn phải xin lỗi chị Cốc|Dặn bạn đi tìm chị Cốc để trả thù cho mình|Im lặng quay đi # Lời khuyên của Choắt làm Mèn càng thêm ân hận.
Thái độ của Dế Mèn ở cuối đoạn trích là gì?|Ân hận, tự trách mình|Vui vẻ vì thoát nạn|Giận Dế Choắt|Tiếp tục khoe khoang # Mèn đắp mộ cho Choắt, đứng lặng nghĩ về bài học đường đời đầu tiên.
Truyện viết cho thiếu nhi, có nhân vật là loài vật được nhân hóa gọi là gì?|Truyện đồng thoại|Truyền thuyết|Truyện trinh thám|Truyện cười # Nhân vật vừa có đặc tính loài vật, vừa có suy nghĩ như con người.
@ 6:người bạn | truyen
Ai là tác giả của “Hoàng tử bé”?|Xanh-tơ Ê-xu-pe-ri|An-đéc-xen|Giuyn Véc-nơ|Mác Tuên # Ông là nhà văn Pháp, từng làm phi công.
Khi mới gặp, vì sao cáo chưa chơi với hoàng tử bé?|Vì cáo chưa được cảm hóa|Vì cáo đang bị ốm|Vì hoàng tử bé có súng|Vì trời đã tối # Cáo nói: “Mình không thể chơi với bạn được, mình chưa được cảm hóa”.
Khi có bạn, màu vàng của đồng lúa mì gợi cáo nhớ đến điều gì?|Mái tóc của hoàng tử bé|Ánh trăng|Bông hoa hồng|Chiếc khăn của người đi săn # Trước đó lúa mì chẳng gợi gì cho cáo; tình bạn làm cảnh vật có ý nghĩa.
Theo cáo, muốn thấy rõ điều cốt lõi thì phải nhìn bằng gì?|Trái tim|Kính lúp|Đôi mắt|Tấm gương # “Người ta chỉ thấy rõ với trái tim. Điều cốt lõi vô hình trong mắt trần.”
Bài học mà cáo dặn hoàng tử bé về bông hồng là gì?|Có trách nhiệm với những gì mình đã cảm hóa|Hãy tìm bông hồng đẹp hơn|Quên bông hồng đi|Trồng thêm thật nhiều hoa # Tình cảm gắn bó đi kèm với trách nhiệm.
@ 6:Bắt nạt | tho
Bài thơ “Bắt nạt” viết theo thể thơ nào?|Năm chữ|Lục bát|Bảy chữ|Bốn chữ # Mỗi dòng thơ có năm tiếng.
Từ ngữ nào được lặp lại nhiều lần trong bài thơ?|Bắt nạt|Mù tạt|Yêu thương|Trường học # Điệp từ “bắt nạt” nhấn mạnh việc xấu cần tránh.
Nhân vật “tớ” trong bài có thái độ thế nào với các bạn nhỏ yếu?|Bênh vực, chia sẻ|Lạnh lùng|Coi thường|Trêu đùa # “Tớ” đứng về phía người bị bắt nạt.
Với các bạn hay bắt nạt, “tớ” chọn cách nào?|Trò chuyện, khuyên nhủ|Đánh lại|Dọa dẫm|Lánh xa mãi mãi # Giọng thơ thân thiện, hồn nhiên như lời tâm tình.
Nếu chứng kiến bạn bị bắt nạt, em nên làm gì?|Báo thầy cô và ở bên bạn|Đứng xem cho vui|Quay phim đăng lên mạng|Cùng trêu bạn # Im lặng hay cổ vũ đều làm việc bắt nạt nặng nề hơn.
@ 6:Chuyện cổ tích về loài người | tho
“Chuyện cổ tích về loài người” viết theo thể thơ nào?|Năm chữ|Bốn chữ|Lục bát|Tám chữ # Mỗi dòng có năm tiếng, nhịp nhanh, dễ kể.
Bà được sinh ra để làm gì cho trẻ?|Kể chuyện ngày xưa|Dạy chữ|Nấu cơm|Xây nhà # Bà mang đến những câu chuyện cổ, nuôi dưỡng tâm hồn trẻ.
Bố giúp trẻ điều gì?|Biết ngoan, biết nghĩ|Biết hát ru|Biết bơi|Biết trồng hoa # Bố dạy trẻ hiểu biết về thế giới.
Trước khi có trẻ con, Trái Đất được miêu tả thế nào?|Trụi trần, không dáng cây ngọn cỏ|Đông đúc xe cộ|Đầy hoa thơm|Có nhiều trường học # Mặt trời, cây cỏ, chim muông… xuất hiện sau, vì trẻ.
Cách kể ngược “trẻ con sinh ra trước nhất” nhằm nhấn mạnh điều gì?|Trẻ em là trung tâm của tình yêu thương|Trẻ em biết nhiều nhất|Người lớn không quan trọng|Trái Đất rất già # Mọi vật, mọi người sinh ra đều vì trẻ em.
@ 6:Mây và sóng | tho
Ta-go là nhà thơ của nước nào?|Ấn Độ|Nhật Bản|Nga|Pháp # Ông là nhà văn châu Á đầu tiên nhận giải Nô-ben Văn học (1913).
Bài thơ là lời của ai nói với ai?|Em bé nói với mẹ|Mẹ nói với em bé|Mây nói với sóng|Nhà thơ nói với bạn # Em kể cho mẹ nghe lời rủ của mây, của sóng.
Trong trò chơi thứ nhất, em bé làm mây thì mẹ làm gì?|Mặt trăng|Mặt trời|Ngôi sao|Ngọn gió # “Con là mây và mẹ sẽ là trăng”.
Trong trò chơi thứ hai, em bé là sóng thì mẹ là gì?|Bến bờ|Con thuyền|Cánh buồm|Hải đảo # Sóng lăn mãi rồi vỡ tan vào lòng mẹ.
Bài thơ “Mây và sóng” viết theo thể nào?|Thơ văn xuôi|Lục bát|Năm chữ|Đường luật # Câu thơ dài ngắn tự do, không vần nhưng giàu nhạc điệu.
@ 6:Bức tranh của em gái tôi | truyen
Người anh đặt cho em gái biệt danh gì?|Mèo|Chuột|Thỏ|Sóc # Vì mặt em hay bị bôi bẩn nên người anh gọi là Mèo.
Ai phát hiện ra tài năng hội họa của Kiều Phương?|Chú Tiến Lê|Bà ngoại|Cô giáo|Người anh # Chú Tiến Lê là họa sĩ, bạn của bố.
Khi tài năng của em được phát hiện, người anh có tâm trạng thế nào?|Buồn, ghen tị, thấy mình bất tài|Hãnh diện khoe khắp nơi|Không để ý|Sung sướng nhảy múa # Từ đó người anh hay gắt gỏng với em.
Bức tranh được giải của Kiều Phương vẽ ai?|Người anh trai|Bố mẹ|Chú Tiến Lê|Con mèo # Bức tranh có tên “Anh trai tôi”.
Cuối truyện, người anh muốn nói với mẹ rằng bức tranh đó là gì?|Tâm hồn và lòng nhân hậu của em gái|Một bức ảnh chụp|Bài tập về nhà|Trò đùa của em # Lòng nhân hậu của em giúp người anh nhận ra phần hạn chế của mình.
@ 6:Cô bé bán diêm | truyen
An-đéc-xen là nhà văn của nước nào?|Đan Mạch|Đức|Pháp|Anh # Ông nổi tiếng với truyện viết cho trẻ em.
Vì sao cô bé không dám về nhà?|Sợ cha đánh vì chưa bán được diêm|Vì quên đường|Vì nhà ở quá xa|Vì muốn đi chơi # Không bán được bao diêm nào, về nhà em sẽ bị cha đánh, mà nhà cũng rét.
Lần quẹt diêm thứ nhất, cô bé tưởng mình đang ở đâu?|Trước một lò sưởi|Trong lớp học|Trên cánh đồng|Bên bờ biển # Em đang rét nên mơ tới lò sưởi.
Vì sao em quẹt hết những que diêm còn lại?|Để níu giữ hình ảnh bà|Để sưởi ấm đôi chân|Để tìm đường về|Để gọi người mua # Em muốn bà ở lại và mang em đi cùng.
Cách kể đan xen giữa cảnh nào làm nổi bật số phận cô bé?|Hiện thực và mộng tưởng|Quá khứ và tương lai|Thành phố và nông thôn|Ban ngày và ban đêm # Diêm cháy là mộng đẹp, diêm tắt là hiện thực lạnh lẽo.
@ 6:Gió lạnh đầu mùa | truyen
Chiếc áo bông cũ Sơn định cho Hiên vốn là của ai?|Em Duyên, em gái đã mất của Sơn|Lan, chị gái lớn hơn Sơn vài tuổi|Sơn, khi còn học lớp vỡ lòng|Bà vú già # Đó là kỉ vật quý của gia đình, càng cho thấy lòng tốt của hai chị em.
Chị của Sơn tên là gì?|Lan|Hiên|Duyên|Cúc # Lan hăm hở chạy về lấy áo cho Hiên.
Mẹ của Hiên đã làm gì khi biết chuyện chiếc áo?|Đem áo sang trả|Bán chiếc áo|Giấu chiếc áo đi|Mắng mẹ Sơn # Bà tuy nghèo nhưng tự trọng.
Mẹ của Sơn cư xử thế nào với mẹ Hiên?|Cho vay tiền để may áo ấm cho con|Trách mẹ Hiên không lo cho con|Tặng luôn chiếc áo và mời ăn cơm|Không nói gì # Hành động tế nhị thể hiện lòng nhân hậu.
Truyện ngắn của Thạch Lam thường có đặc điểm nào?|Nhẹ nhàng, giàu cảm xúc, tinh tế|Nhiều pha đánh nhau|Nhiều phép thần|Gây cười liên tục # Truyện của ông thường ít sự kiện, thiên về cảm xúc.
@ 6:Con chào mào | tho
Trong bài thơ, con chào mào hót ở đâu?|Trên cây cao chót vót|Trong lồng son|Dưới mái nhà|Trên bờ ruộng # Con chim gắn với không gian cao rộng, tự do.
Nhân vật “tôi” lúc đầu định làm gì với con chim?|Vẽ chiếc lồng trong ý nghĩ để giữ chim|Làm một chiếc tổ để chim về ở|Bắt chước tiếng hót để gọi bạn chim|Đuổi chim đi # Vì yêu tiếng hót, “tôi” sợ chim bay đi.
Dòng thơ mô phỏng tiếng chim hót tạo hiệu quả gì?|Làm tiếng hót như vang lên sống động|Làm bài thơ khó hiểu|Thay cho nhan đề|Kết thúc bài thơ # Từ mô phỏng âm thanh giúp người đọc “nghe” được tiếng chim.
Bài thơ gợi thái độ đúng đắn nào với thiên nhiên?|Tôn trọng tự do của muôn loài|Bắt giữ những gì mình thích|Tránh xa thiên nhiên|Khai thác thật nhiều # Yêu cái đẹp không có nghĩa là chiếm giữ.
@ 6:ca dao về quê hương | tho
“Gió đưa cành trúc la đà / Tiếng chuông Trấn Vũ, canh gà Thọ Xương” tả cảnh ở đâu?|Thăng Long – Hà Nội|Huế|Lạng Sơn|Sài Gòn # Trấn Vũ, Thọ Xương, Yên Thái, Tây Hồ đều ở Hà Nội.
“Đồng Đăng có phố Kỳ Lừa, / Có nàng Tô Thị, có chùa Tam Thanh” nói về tỉnh nào?|Lạng Sơn|Cao Bằng|Nghệ An|Ninh Bình # Đây đều là cảnh đẹp ở Lạng Sơn.
Trong cặp câu lục bát, dòng nào dài hơn?|Dòng bát|Dòng lục|Hai dòng bằng nhau|Tùy ý # Dòng lục có 6 tiếng, dòng bát có 8 tiếng.
Lục bát biến thể khác lục bát thường ở điểm nào?|Thay đổi số tiếng, cách gieo vần hoặc phối thanh|Bắt buộc mỗi bài chỉ có đúng bốn dòng thơ|Không gieo vần và không ngắt nhịp|Viết bằng chữ Hán # Có dòng nhiều hơn hoặc ít hơn 6, 8 tiếng.
Liệt kê các địa danh trong ca dao quê hương thường để làm gì?|Bày tỏ niềm tự hào về cảnh đẹp|Chỉ đường cho khách|Dạy cách buôn bán|Kể chuyện cổ tích # Mỗi tên đất gắn với tình yêu, niềm tự hào.
@ 6:Chuyện cổ nước mình | tho
Câu “Thị thơm thì giấu người thơm” gợi nhắc truyện cổ nào?|Tấm Cám|Thạch Sanh|Cây khế|Sọ Dừa # Cô Tấm bước ra từ quả thị.
Câu “Đẽo cày theo ý người ta” gợi nhắc truyện nào?|Đẽo cày giữa đường|Cây tre trăm đốt|Thánh Gióng|Sự tích trầu cau # Truyện khuyên phải có chủ kiến.
Nhà thơ mang theo “chuyện cổ” đi khắp nơi để làm gì?|Nghe tiếng cha ông dạy bảo|Bán lấy tiền|Học ngoại ngữ|Quên quê hương # Chuyện cổ là hành trang tinh thần.
“Chỉ còn chuyện cổ thiết tha / Cho tôi nhận mặt ông cha của mình” nghĩa là gì?|Qua chuyện cổ, hiểu tâm hồn, lối sống của cha ông|Chuyện cổ có ảnh ông cha|Ông cha viết tên trong chuyện|Chuyện cổ kể về gia đình tác giả # “Nhận mặt” ở đây là thấu hiểu.
Bài thơ thể hiện tình cảm nào?|Yêu mến, tự hào về truyền thống dân tộc|Nuối tiếc tuổi thơ đã trôi qua|Mong muốn được đi khắp thế giới|Thích đi du lịch # Truyện cổ chứa lòng nhân hậu, lối sống nghĩa tình.
@ 6:Cây tre Việt Nam | ki
Bài “Cây tre Việt Nam” vốn được viết để làm gì?|Thuyết minh cho một bộ phim|Làm lời bài hát|Mở đầu tiểu thuyết|Giới thiệu sản phẩm # Bài là lời bình cho bộ phim cùng tên của các nhà điện ảnh Ba Lan.
Trong đời sống hằng ngày, tre được gọi là gì của người nông dân?|Bạn thân|Kẻ thù|Người thầy|Vị khách # “Cây tre là người bạn thân của nông dân Việt Nam”.
Trong kháng chiến, tre đã làm gì?|Làm vũ khí, cùng người đánh giặc|Làm lương thực|Làm thuốc nổ|Làm giấy viết thư # Gậy tre, chông tre chống lại sắt thép quân thù.
Khi tre già, thế hệ nào nối tiếp?|Măng mọc|Lá rụng|Hoa nở|Rễ khô # “Tre già măng mọc” gợi sự tiếp nối các thế hệ.
Tác giả tin rằng trong tương lai cây tre sẽ thế nào?|Vẫn còn mãi với dân tộc Việt Nam|Biến mất hoàn toàn|Chỉ còn trong bảo tàng|Bị thay bằng sắt thép # Tre vẫn là bóng mát, là khúc nhạc tâm tình.
@ 6:Cô Tô | ki
Sau cơn bão, vùng biển Cô Tô hiện lên thế nào?|Trong trẻo, sáng sủa|Âm u, xơ xác|Đục ngầu|Vắng lặng, buồn bã # Bầu trời trong sáng, cây xanh mượt, nước lam biếc.
Mặt trời mọc được so sánh với gì?|Lòng đỏ quả trứng thiên nhiên đầy đặn|Quả cầu lửa khổng lồ treo trên biển|Chiếc mâm đồng đặt giữa trời xanh|Cái mâm đồng # Hình ảnh so sánh độc đáo của Nguyễn Tuân.
Cảnh sinh hoạt trên đảo diễn ra quanh địa điểm nào?|Giếng nước ngọt|Ngôi chợ lớn|Trường học|Sân vận động # Cái giếng nước ngọt ở rìa đảo vui như một cái bến.
Để ngắm toàn cảnh Cô Tô, tác giả đứng ở đâu?|Nóc đồn Cô Tô|Trên thuyền|Dưới bãi cát|Trong hang đá # Từ nóc đồn, tác giả nhìn bao quát cả quần đảo.
Bài kí cho thấy Nguyễn Tuân là người thế nào?|Yêu thiên nhiên, quan sát tinh tế|Ngại đi xa|Sợ biển|Thờ ơ với cảnh vật # Ông dậy từ canh tư để “rình” mặt trời lên.
@ 6:Hang Én | ki
Vì sao hang có tên là hang Én?|Vì có rất nhiều chim én sinh sống|Vì hang nhỏ như tổ én|Vì người tìm ra tên Én|Vì hang hình con én # Én làm tổ dày đặc trên vách và trần hang.
Khi con người đến gần, chim én trong hang thế nào?|Vẫn thân thiện, không sợ hãi|Tấn công người|Bay đi hết|Kêu báo động # Con người và tự nhiên ở đây sống gần gũi.
Người kể trong bài du kí này là ai?|Người trực tiếp tham gia chuyến đi|Một con chim én|Người dân thời xưa|Người không đi bao giờ # Du kí kể những điều tác giả tự mình thấy.
Qua văn bản, tác giả bộc lộ thái độ gì với thiên nhiên?|Trân trọng, ngỡ ngàng trước vẻ đẹp nguyên sơ|Sợ hãi, muốn về ngay|Thất vọng|Muốn cải tạo hang # Cảnh hang kì vĩ, còn giữ vẻ hoang sơ.
@ 6:Cửu Long Giang | tho
“Cửu Long” có nghĩa là gì?|Chín con rồng|Chín ngọn núi|Chín cánh đồng|Con rồng lớn # Sông đổ ra biển qua chín cửa như chín con rồng.
Lúc nhỏ, “tôi” biết tới dòng sông qua đâu?|Tấm bản đồ trong giờ học của thầy|Những câu hát ru của mẹ ở quê|Chuyến đi thuyền cùng với cha|Chuyến đi câu # Hình ảnh thầy giáo và tấm bản đồ rực rỡ mở đầu bài thơ.
Bên cạnh vẻ đẹp dòng sông, bài thơ còn ca ngợi ai?|Người nông dân Nam Bộ cần cù|Các vị vua|Thương nhân nước ngoài|Nhà thám hiểm # Họ khai phá, dựng xây đất nước qua nhiều đời.
Bài thơ được viết theo thể nào?|Thơ tự do|Lục bát|Bốn chữ|Đường luật # Các dòng dài ngắn khác nhau, nhịp phóng khoáng.
@ 6:Thánh Gióng | truyenthuyet
Câu nói đầu tiên của Gióng là gì?|Đòi đi đánh giặc|Đòi ăn cơm|Gọi mẹ|Xin đi học # Tiếng nói đầu tiên là tiếng nói yêu nước.
Gióng xin sứ giả những gì?|Ngựa sắt, roi sắt, áo giáp sắt|Vàng bạc|Voi chiến|Cung tên bằng gỗ # Chi tiết cho thấy người xưa đã biết dùng vũ khí bằng sắt.
Bà con góp gạo nuôi Gióng có ý nghĩa gì?|Sức mạnh của Gióng là sức mạnh của nhân dân|Người dân mong Gióng sẽ trả ơn sau khi thắng|Nhà Gióng quá nghèo nên phải đi xin gạo|Gióng thích ăn # Người anh hùng lớn lên từ sự đùm bọc của cộng đồng.
Dấu tích nào được cho là do ngựa Gióng phun lửa?|Tre đằng ngà màu vàng óng|Dòng sông Hồng đỏ nặng phù sa|Núi Tản Viên cao ba tầng|Sông Hồng # Truyền thuyết thường gắn với dấu tích có thật ngoài đời.
Gióng bay về trời thể hiện điều gì?|Không màng danh lợi, sống mãi cùng đất nước|Gióng giận vua vì không được ban thưởng|Gióng nhớ cha mẹ trên trời nên phải về|Gióng quên nhà # Gióng đánh giặc vì dân, không đợi ban thưởng.
@ 6:Sơn Tinh | truyenthuyet
Sính lễ vua Hùng đòi gồm voi chín ngà, gà chín cựa và gì nữa?|Ngựa chín hồng mao|Trâu chín sừng|Rồng chín đuôi|Hổ chín vằn # Các lễ vật đều là sản vật trên cạn, có lợi cho Sơn Tinh.
Vì sao Sơn Tinh cưới được Mị Nương?|Đem sính lễ đến trước|Khỏe hơn|Được vua yêu quý từ trước|Bốc thăm trúng # Vua hẹn ai mang lễ vật đến sớm thì gả con.
Thủy Tinh có tài gì?|Hô mưa gọi gió|Dời núi|Bắn cung|Chữa bệnh # Thủy Tinh là thần Nước.
Nhân vật Sơn Tinh tượng trưng cho điều gì?|Sức mạnh chống lũ của người Việt cổ|Sức mạnh tàn phá của mưa bão, lũ lụt|Quyền lực của vua Hùng với các bộ lạc|Lòng ghen tuông # Còn Thủy Tinh tượng trưng cho mưa bão, lũ lụt.
Núi mà Sơn Tinh ngự là núi nào?|Tản Viên|Hồng Lĩnh|Bà Đen|Ngũ Hành # Sơn Tinh là thần núi Tản Viên (Ba Vì).
@ 6:mồng 9 tháng 4 | thongtin
Hội Gióng tưởng nhớ nhân vật nào?|Thánh Gióng|Sơn Tinh|Lê Lợi|Hai Bà Trưng # Lễ hội tổ chức ở nơi Gióng sinh ra và lớn lên.
Hội Gióng ở đền Phù Đổng thuộc địa phương nào?|Hà Nội|Bắc Ninh|Phú Thọ|Nam Định # Đền Phù Đổng ở Gia Lâm, Hà Nội.
Năm 2010, UNESCO ghi danh Hội Gióng là gì?|Di sản văn hóa phi vật thể của nhân loại|Di sản thiên nhiên thế giới|Khu dự trữ sinh quyển|Kì quan thế giới # Lễ hội là di sản phi vật thể.
Nhan đề “Ai ơi mồng 9 tháng 4” gợi nhớ thể loại nào?|Ca dao|Truyện cười|Hịch|Kịch # “Ai ơi mồng 9 tháng 4 / Không đi hội Gióng cũng hư mất đời.”
@ 6:Thạch Sanh | truyenthuyet
Thạch Sanh sống bằng nghề gì?|Đốn củi|Đánh cá|Làm ruộng|Buôn bán # Chàng mồ côi, sống dưới gốc đa, làm nghề đốn củi.
Tiếng đàn giúp công chúa điều gì?|Khỏi câm|Biết bay|Hết sợ|Ngủ ngon # Tiếng đàn cũng giúp Thạch Sanh được giải oan.
Niêu cơm thần có ý nghĩa gì?|Lòng yêu hòa bình, nhân đạo|Sự giàu có của vua|Phép thuật gây hại|Tính tham ăn # Niêu cơm ăn mãi không hết đãi quân sĩ đã thua trận.
Cuối truyện, mẹ con Lí Thông thế nào?|Được tha nhưng bị sét đánh hóa bọ hung|Bị vua bắt giam suốt đời trong ngục|Hối lỗi và được ở lại kinh thành|Đi tu # Kẻ ác bị trừng trị dù Thạch Sanh đã tha.
Thạch Sanh thuộc kiểu nhân vật nào của cổ tích?|Dũng sĩ có tài năng kì lạ|Người ngốc nghếch|Loài vật thông minh|Người mang lốt vật # Chàng diệt chằn tinh, giết đại bàng, cứu người.
@ 6:Cây khế | truyenthuyet
Chim thần trả gì cho người em sau khi ăn khế?|Vàng|Gạo|Quần áo|Trâu bò # “Ăn một quả, trả cục vàng.”
Người anh đã làm gì với chiếc túi?|May túi to gấp nhiều lần lời chim dặn|May đúng ba gang như lời chim dặn|Quên mang theo túi nên phải bọc áo|Cho người em # Lòng tham khiến người anh không nghe lời dặn.
Người em có tính cách nào?|Hiền lành, chăm chỉ, biết đủ|Thông minh, lắm mưu nhiều kế|Nhút nhát, hay than thân trách phận|Lười biếng # Người em chỉ lấy vàng vừa đủ túi.
Chi tiết chim biết nói thuộc loại chi tiết gì?|Kì ảo|Hiện thực|Lịch sử|Khoa học # Chi tiết khác thường, không có trong đời thật.
@ 6:Vua chích chòe | truyenthuyet
Vì sao có tên “Vua chích chòe”?|Công chúa chê cằm vua cong như mỏ chim|Vua nuôi chim chích chòe|Vua hát hay|Vua mặc áo lông chim # Đó là lời chế nhạo của công chúa trong buổi kén rể.
Vua cha phạt công chúa bằng cách nào?|Gả cho người ăn mày đến trước cửa|Nhốt vào tháp|Bắt đi học|Tịch thu váy áo # Người ấy thật ra là Vua chích chòe cải trang.
Vua chích chòe giả làm người hát rong để làm gì?|Uốn nắn tính kiêu ngạo của công chúa|Trốn tránh kẻ thù đang truy lùng mình|Kiếm tiền xây dựng lại lâu đài|Tìm người hầu # Qua gian khổ, công chúa biết sống khiêm tốn.
Bài học của truyện là gì?|Không nên kiêu ngạo, coi thường người khác|Không nên kết hôn với người ở xa|Phải biết đàn hát để kiếm sống|Phải biết nuôi chim # Tôn trọng người khác cũng là tôn trọng mình.
@ 6:Xem người ta kìa | nghiluan
“Xem người ta kìa!” là câu nói thường của ai trong văn bản?|Người mẹ|Thầy giáo|Bạn cùng lớp|Người bà # Câu nói của mẹ khi muốn con bằng người khác.
Vì sao cha mẹ hay nói câu ấy?|Mong con hoàn hảo, giỏi giang|Ghét con|Thích so đo giàu nghèo|Muốn con buồn # Tác giả hiểu và cảm thông với mong muốn đó.
Tác giả lấy ví dụ gần gũi nào về sự khác nhau?|Các bạn trong lớp mỗi người một vẻ|Các loài cây trong khu rừng nhiệt đới|Những đứa con trong cùng một gia đình|Các con số # Có bạn thích vẽ, có bạn ưa hoạt động… chính sự khác nhau làm lớp sinh động.
Tác giả xưng “tôi” và kể chuyện mình có tác dụng gì?|Làm lời bàn luận gần gũi, chân thành|Làm bài khó hiểu|Biến bài thành cổ tích|Thay cho bằng chứng khoa học # Nghị luận có thể kết hợp với kể chuyện.
@ 6:Hai loại khác biệt | nghiluan
Bài tập cô giáo giao cho học sinh là gì?|Trong 24 giờ, cố gắng trở nên khác biệt|Trong 24 giờ, không được nói chuyện với ai|Viết một bài văn về người bạn khác biệt|Im lặng cả ngày # Cả lớp nghĩ ra nhiều cách để khác đi.
Đa số học sinh đã chọn cách khác biệt nào?|Mặc quần áo, làm tóc kì lạ|Chăm học hơn|Giúp đỡ bạn|Đọc sách # Đó là loại khác biệt vô nghĩa, bề ngoài.
Bạn J gây ấn tượng nhờ điều gì?|Giơ tay phát biểu lễ độ, chân thành|Mặc bộ quần áo sặc sỡ nhất lớp|Nhảy lên bàn và hát thật to|Nói thật to # Cả lớp dần dần nể phục J vì sự khác biệt có ý nghĩa.
Bài học rút ra là gì?|Tạo giá trị riêng bằng trí tuệ, thái độ sống|Càng kì quặc càng tốt|Đừng khác ai|Chỉ cần ăn mặc đẹp # Khác biệt có ý nghĩa mới được nể trọng.
@ 6:Bài tập làm văn | truyen
Đề văn của Ni-cô-la yêu cầu viết về ai?|Người bạn thân nhất|Người bố|Thầy giáo|Con vật nuôi # Đó là đề “Hãy miêu tả tình bạn, người bạn thân nhất”.
Người hàng xóm tham gia làm bài tên là gì?|Ông Blê-đúc|Ông Giuốc-đanh|Cụ Bơ-men|Ông Bụt # Ông Blê-đúc và bố Ni-cô-la cãi nhau vì bài văn.
Cuối cùng, Ni-cô-la làm bài thế nào?|Tự viết và được điểm cao|Chép bài của bố|Không nộp bài|Nhờ cô giáo # Khi tự viết, bài của em được khen là độc đáo.
Người kể chuyện là ai?|Ni-cô-la, xưng “tôi”|Bố Ni-cô-la|Ông Blê-đúc|Người giấu mặt # Giọng kể trẻ thơ tạo nên sự hài hước.
@ 6:cái nôi của sự sống | thongtin
Điều gì được xem là “vị thần hộ mệnh” của sự sống trên Trái Đất?|Nước|Lửa|Đá|Gió # Nhờ có nước, sự sống phát triển phong phú.
Ai được coi là “đỉnh cao kì diệu” của sự sống trên Trái Đất?|Con người|Cây cối|Cá voi|Chim ưng # Con người có ý thức, có thể cải tạo thế giới.
Cuối bài, tác giả đặt ra câu hỏi về điều gì?|Trái Đất có thể chịu đựng đến bao giờ|Trái Đất nặng bao nhiêu|Ai tìm ra Trái Đất|Mặt trăng ở đâu # Câu hỏi thức tỉnh ý thức bảo vệ hành tinh.
Hình ảnh đi kèm văn bản có tác dụng gì?|Giúp người đọc hình dung rõ hơn|Làm trang giấy kín chỗ|Thay hoàn toàn cho chữ|Gây cười # Đây là phương tiện phi ngôn ngữ.
@ 6:chung sống với nhau | thongtin
Các loài trong một quần xã sinh vật có quan hệ thế nào?|Gắn bó, phụ thuộc lẫn nhau|Không liên quan|Luôn là kẻ thù|Giống hệt nhau # Mỗi loài giữ một vai trò riêng.
Khi con người can thiệp thô bạo vào tự nhiên thì sao?|Trật tự của sự sống bị phá vỡ|Muôn loài phát triển mạnh|Không có gì thay đổi|Thời tiết đẹp hơn # Sự cân bằng rất dễ bị tổn thương.
Mở đầu văn bản nhắc đến bộ phim hoạt hình nào?|Vua sư tử|Tấm Cám|Nàng tiên cá|Công chúa ngủ trong rừng # Cách vào đề bằng phim khiến bài viết hấp dẫn.
“Đa dạng” nghĩa là gì?|Nhiều vẻ, nhiều dạng khác nhau|Chỉ có một loại|Rất to lớn|Rất hiếm # Đa dạng sinh học là sự phong phú của các loài.
@ 6:Trái Đất | tho
Trong bài thơ, có kẻ xem Trái Đất như gì?|Quả dưa để bổ, cắn|Viên ngọc quý|Người mẹ|Ngôi nhà ấm # Hình ảnh ẩn dụ lên án kẻ tàn phá hành tinh.
Có kẻ khác lại coi Trái Đất như vật gì để giành giật?|Quả bóng|Cuốn sách|Chiếc bánh kem|Cái ô # Chúng lao vào giằng giật, đá đi đá lại.
Nhà thơ gọi Trái Đất bằng giọng thế nào?|Trìu mến, xót thương|Ra lệnh|Mỉa mai|Lạnh nhạt # Nhà thơ muốn lau nước mắt, rửa sạch máu cho Trái Đất.
Thông điệp của bài thơ là gì?|Hãy yêu thương, bảo vệ Trái Đất|Hãy tìm một hành tinh khác để ở|Hãy khai thác Trái Đất nhiều hơn|Hãy đi du lịch # Trái Đất đang bị tổn thương bởi chiến tranh và lòng tham.`);

  /* ================= LỚP 7 ================= */
  add(`
@ 7:Bầy chim chìa vôi | truyen
Câu chuyện bắt đầu vào thời điểm nào?|Hai giờ sáng, trời mưa to|Giữa trưa hè|Chiều tối|Sáng Chủ nhật nắng đẹp # Mon thức giấc giữa đêm mưa, lo cho bầy chim.
Hai anh em đi ra sông bằng gì?|Đò của ông Hảo|Xe đạp|Bè chuối|Thuyền máy # Hai anh em lấy đò của ông Hảo để ra bãi cát.
Nhân vật Mon là cậu bé thế nào?|Hồn nhiên, giàu tình yêu với loài vật|Nghịch ác|Lười biếng|Nhút nhát, vô tâm # Mon còn từng thả con cá bống xuống sông.
Cuối truyện, vì sao hai anh em khóc?|Xúc động trước cảnh bầy chim bay lên|Bị bố mắng|Bị ngã đau|Bầy chim chết hết # Đó là giọt nước mắt của niềm vui và xúc động.
Truyện được kể theo ngôi nào?|Ngôi thứ ba|Ngôi thứ nhất|Ngôi thứ hai|Nhiều ngôi # Người kể giấu mình, gọi tên nhân vật Mên, Mon.
@ 7:Đi lấy mật | truyen
Cò là người thế nào?|Thành thạo chuyện rừng, nhanh nhẹn|Mới vào rừng nên cái gì cũng lạ lẫm|Hiểu biết nhiều nhờ chăm đọc sách|Lười đi bộ # Cò lớn lên ở rừng U Minh nên rất sành sỏi.
Người dân vùng U Minh lấy mật bằng cách nào?|Gác kèo cho ong về làm tổ|Nuôi ong trong tổ đất|Dùng thùng nhựa|Mua lại của thương lái # “Ăn ong”, gác kèo là nét văn hóa riêng của vùng.
Tía nuôi của An hiện lên là người thế nào?|Từng trải, yêu thương con, yêu rừng|Nóng nảy, độc đoán|Xa cách|Vụng về # Ông để ý thấy An mệt dù đi phía trước.
“Tía” trong phương ngữ Nam Bộ nghĩa là gì?|Cha|Chú|Ông|Anh # Từ địa phương tạo màu sắc Nam Bộ cho truyện.
@ 7:Ngàn sao làm việc | tho
Bài thơ “Ngàn sao làm việc” viết theo thể thơ nào?|Năm chữ|Bốn chữ|Lục bát|Tự do # Mỗi dòng có năm tiếng.
Nhân vật “tôi” trong bài đang làm gì khi trời tối?|Dắt trâu về nhà|Học bài|Đi chợ|Chơi thả diều # Cậu bé đi giữa đồng quê, dắt trâu về trong bóng chiều.
Dải Ngân Hà trong bài được hình dung như gì?|Dòng sông chảy giữa trời|Con đường đất|Sợi tóc|Bức tường # Trí tưởng tượng gắn vũ trụ với cảnh đồng quê.
Không khí trong bài thơ thế nào?|Rộn ràng, vui tươi|U ám|Căng thẳng|Buồn bã # Các vì sao đều “làm việc” như con người.
@ 7:Đồng dao mùa xuân | tho
Người lính trong bài thơ mãi mãi ở tuổi nào?|Tuổi trẻ|Tuổi già|Tuổi trung niên|Tuổi thơ # Anh hi sinh khi còn rất trẻ: “chưa một lần yêu”, “còn mê thả diều”.
Chi tiết “còn mê thả diều” cho thấy người lính thế nào?|Rất trẻ, hồn nhiên|Lười chiến đấu|Giỏi làm đồ chơi|Nhớ nghề cũ # Sự hồn nhiên làm nỗi mất mát thêm xót xa.
Bài thơ có khổ chỉ gồm mấy dòng khác thường so với các khổ 4 dòng?|Hai dòng|Tám dòng|Năm dòng|Bảy dòng # Khổ hai dòng tạo khoảng lặng nói về sự hi sinh.
Mùa xuân trong nhan đề có thể hiểu là gì?|Mùa xuân đất nước và tuổi xuân người lính|Mùa xuân đầu tiên người lính về thăm nhà|Mùa trẻ con hát đồng dao ngoài sân|Mùa trồng lúa # Các anh hiến tuổi xuân cho mùa xuân đất nước.
@ 7:Gặp lá cơm nếp | tho
Người con trong bài thơ đang làm gì?|Hành quân ra trận|Đi học xa|Gặt lúa|Đi buôn # Trên đường hành quân, anh bắt gặp mùi lá cơm nếp.
Trong tâm trí người con, tình yêu mẹ gắn với tình cảm nào?|Tình yêu đất nước|Tình yêu ca hát|Tình bạn học|Tình yêu nấu ăn # “Mẹ già và đất nước / Chia đều nỗi nhớ thương”.
Lá cơm nếp là gì?|Lá một loài cây có mùi thơm như cơm nếp|Lá lúa nếp|Lá gói bánh chưng|Lá mẹ dùng gói xôi # Mùi lá khiến người con nhớ bát xôi của mẹ.
Hình ảnh người mẹ hiện lên thế nào?|Tảo tần bên bếp lửa|Nghiêm khắc|Giàu sang|Xa lạ # Mẹ nhặt lá về đun bếp, thổi nồi cơm nếp.
@ 7:Trở gió | ki
Khi gió chướng về, tâm trạng nhân vật “tôi” thế nào?|Bồi hồi, vừa vui vừa lo âu|Tức giận|Hoàn toàn dửng dưng|Sợ hãi # Gió về báo hiệu Tết đến và một năm sắp hết.
Gió chướng gắn với dịp nào trong năm?|Gần Tết|Mùa tựu trường|Giữa hè|Tết Trung thu # Mùa gió chướng cũng là mùa thu hoạch, chuẩn bị Tết ở Nam Bộ.
Thể loại của “Trở gió” là gì?|Tản văn|Truyện cổ tích|Kịch|Thơ lục bát # Tản văn ngắn, bộc lộ cảm xúc riêng của người viết.
Gió trong bài được miêu tả như con người nhờ biện pháp nào?|Nhân hóa|Nói quá|Chơi chữ|Liệt kê # Gió biết “ngần ngại”, “e dè”, “hừng hực” đến gần.
@ 7:mở cửa sổ | truyen
Món quà đặc biệt mà bố dạy con nhận ra là gì?|Những bông hoa trong vườn qua mùi hương|Những cuốn sách quý trong tủ của bố|Chiếc xe đạp bố tự tay sửa lại|Chiếc xe đạp # Nhắm mắt lại, con “thấy” khu vườn bằng tay và mũi.
Bạn thân của nhân vật “tôi”, người được bố cứu, tên gì?|Tí|Mon|Cò|Hiên # Nhờ đôi tai tinh, bố biết hướng tiếng kêu và cứu Tí khỏi đuối nước.
Theo bố, vì sao một món quà luôn đẹp?|Vì chứa tấm lòng của người tặng|Vì đắt tiền|Vì mới tinh|Vì gói giấy đẹp # “Khi ta nhận hay cho một món quà, ta cũng đẹp lây vì món quà đó.”
“Vừa nhắm mắt vừa mở cửa sổ” có thể hiểu là gì?|Cảm nhận thế giới bằng tâm hồn và các giác quan khác|Vừa ngủ vừa mơ thấy một khu vườn đầy hoa|Cố làm hai việc cùng một lúc cho nhanh xong|Mở cửa trong bóng tối # “Cửa sổ” ở đây là cửa sổ tâm hồn.
@ 7:Người thầy đầu tiên | truyen
Ai-tơ-ma-tốp là nhà văn nước nào?|Cư-rơ-gư-xtan|Pháp|Trung Quốc|Mĩ # Cư-rơ-gư-xtan là một nước ở Trung Á.
Thầy Đuy-sen giúp học trò qua suối bằng cách nào?|Bế, cõng các em qua dòng nước buốt|Mua thuyền|Bắt các em tự lội|Cho nghỉ học # Thầy đi chân không giữa dòng nước lạnh.
An-tư-nai về sau trở thành người thế nào?|Một nữ viện sĩ|Một người lái buôn|Một nông dân|Một ca sĩ # Nhờ thầy, cô bé mồ côi được học hành và thành đạt.
Tình cảm của An-tư-nai với thầy là gì?|Yêu quý, biết ơn sâu sắc|Sợ hãi|Trách móc|Thờ ơ # Cô ước thầy là anh ruột của mình.
@ 7:Quê hương | tho
Bài thơ “Quê hương” viết theo thể thơ nào?|Tám chữ|Lục bát|Năm chữ|Bảy chữ # Mỗi dòng có tám tiếng.
Con thuyền ra khơi được so sánh với gì?|Con tuấn mã|Con chim|Mũi tên|Đám mây # “Chiếc thuyền nhẹ hăng như con tuấn mã.”
Người dân chài trở về có nét đẹp nào?|Làn da ngăm rám nắng, thân hình nồng thở vị xa xăm|Khuôn mặt mệt mỏi, dáng đi nặng nề vì chuyến biển dài|Quần áo tươm tất, nụ cười rạng rỡ trên bến đông|Dáng vẻ yếu ớt # Vẻ đẹp khỏe khoắn của người lao động biển.
“Chiếc thuyền im bến mỏi trở về nằm” dùng biện pháp nào?|Nhân hóa|Nói quá|Chơi chữ|Nói giảm # Con thuyền biết “mỏi”, biết “nằm” như người lao động.
@ 7:Mùa xuân nho nhỏ | tho
Mở đầu bài thơ là bức tranh mùa xuân của xứ nào?|Huế|Hà Nội|Tây Bắc|Nam Bộ # Dòng sông xanh, bông hoa tím biếc, tiếng chim chiền chiện.
“Từng giọt long lanh rơi / Tôi đưa tay tôi hứng” – hình ảnh “giọt” gắn với điều gì?|Tiếng chim|Nước mắt|Mưa đá|Dầu đèn # Tiếng chim chuyển thành “giọt” nhìn thấy được, chạm được.
“Mùa xuân người cầm súng”, “mùa xuân người ra đồng” nói về ai?|Người chiến sĩ và người nông dân|Học sinh và giáo viên|Nhà thơ và ca sĩ|Vua và quan # Hai lực lượng bảo vệ và xây dựng đất nước.
Nhà thơ ước làm “một nốt trầm” để thể hiện điều gì?|Cống hiến lặng lẽ, khiêm nhường|Muốn nổi tiếng|Thích âm nhạc buồn|Muốn nghỉ ngơi # Ước nguyện góp phần nhỏ bé cho đời.
Bài thơ ra đời khi tác giả ở hoàn cảnh nào?|Đang nằm trên giường bệnh|Đang đi du lịch|Đang ra trận|Vừa vào đại học # Thanh Hải viết không lâu trước khi qua đời (11/1980).
@ 7:Gò me | tho
Nhà thơ viết về Gò Me khi đang ở đâu?|Xa quê, tập kết ra Bắc|Ngay tại Gò Me|Ở nước Pháp|Trên biển # Nỗi nhớ quê da diết từ nơi xa.
Câu hò trong bài thơ gắn với hình ảnh nào?|Những cô gái Gò Me trên đồng|Người lính trên biển|Thầy đồ|Trẻ em đi học # Tiếng hò, chiếc nón, bàn tay cấy làm nên hồn quê.
Gò Công, quê tác giả, thuộc vùng nào?|Đồng bằng sông Cửu Long|Tây Nguyên|Đồng bằng Bắc Bộ|Duyên hải Bắc Trung Bộ # Gò Me thuộc vùng Gò Công (Tiền Giang trước đây).
Chi tiết ngọn hải đăng, bãi biển, ruộng đồng cho thấy quê tác giả thế nào?|Vừa có biển vừa có ruộng lúa|Chỉ có núi|Toàn nhà cao tầng|Khô cằn # Khung cảnh thoáng đãng, tươi đẹp.
@ 7:Đường núi | nghiluan
Bài viết “Bài thơ Đường núi của Nguyễn Đình Thi” là của ai?|Vũ Quần Phương|Xuân Diệu|Hoài Thanh|Huỳnh Như Phương # Vũ Quần Phương vừa là nhà thơ vừa viết bình thơ.
Khi bình thơ, người viết thường làm gì?|Chỉ ra cái hay của từ ngữ, hình ảnh, nhịp điệu|Tóm tắt tiểu sử nhà thơ và năm xuất bản tập thơ|Viết lại bài thơ thành một câu chuyện đầy đủ|Sửa lại bài thơ # Dẫn chứng lấy ngay từ câu chữ của bài.
Người bình thơ thể hiện thái độ gì với bài “Đường núi”?|Yêu mến, đồng cảm|Chê bai|Dửng dưng|Nghi ngờ # Người viết rung động cùng cảnh chiều vùng núi.
@ 7:Tháng Giêng | ki
“Rét ngọt” gợi cảm giác thế nào?|Rét nhẹ, dễ chịu|Rét buốt hại cây|Nóng nực|Mưa tuyết # Cái rét còn sót lại sau Tết, không căm căm nữa.
Theo Vũ Bằng, việc con người yêu mùa xuân là điều thế nào?|Tự nhiên, không có gì lạ|Kì quặc|Đáng cười|Chỉ người trẻ mới có # “Tự nhiên như thế: ai cũng chuộng mùa xuân.”
Tác giả viết những dòng này khi ở đâu?|Miền Nam, xa quê Hà Nội|Ngay tại Hà Nội|Nước ngoài|Trên núi # Nỗi nhớ quê thấm trong từng trang “Thương nhớ mười hai”.
Lời văn của bài có đặc điểm gì?|Giàu hình ảnh, cảm xúc, nhịp điệu|Ngắn gọn, khách quan như bản tin|Nhiều thuật ngữ, số liệu chính xác|Đầy mệnh lệnh # Đó là đặc trưng của tùy bút trữ tình.
@ 7:cơm hến | ki
Cơm hến là món ăn của tầng lớp nào?|Người bình dân|Vua chúa|Khách nước ngoài|Quan lại # Món ăn đạm bạc, rẻ tiền mà nhiều hương vị.
Người Huế nổi tiếng với khẩu vị nào trong bài?|Ăn cay|Ăn ngọt|Ăn nhạt|Ăn chua # Tác giả nói vui về thói quen ăn cay của người Huế.
Chị bán cơm hến không chịu đổi cách nấu vì sao?|Muốn giữ đúng hương vị truyền thống|Sợ tốn thêm tiền mua nguyên liệu|Không biết cách nấu kiểu mới|Lười # Giữ món ăn cũng là giữ gìn di sản.
Với tác giả, món ăn đặc sản có thể coi là gì?|Một di tích văn hóa|Món hàng đắt tiền|Thứ xa xỉ|Bài thuốc # Vì vậy không nên tùy tiện cải tiến.
@ 7:Hội lồng tồng | thongtin
Phần lễ trong hội lồng tồng nhằm cầu điều gì?|Mùa màng tốt tươi|Thắng trận|Thi đỗ|Buôn bán lời # Lễ cúng thần nông cầu mùa.
Trò chơi nào thường có trong hội?|Ném còn|Đua ô tô|Bóng bầu dục|Trượt tuyết # Ném còn là trò chơi tiêu biểu của người Tày, Nùng.
Hội thường tổ chức ở đâu?|Ngoài đồng ruộng|Trong hang|Trên thuyền|Trong lớp học # Đúng như tên gọi “xuống đồng”.
@ 7:Đẽo cày giữa đường | ngungon
Người thợ mộc dùng số gỗ để làm gì?|Đẽo cày đem bán|Đóng thuyền|Làm nhà|Đóng bàn ghế # Anh dốc hết vốn mua gỗ để đẽo cày.
Người đầu tiên khuyên anh thế nào?|Đẽo cày cho cao, cho to|Đẽo cày bằng sắt|Đừng đẽo cày nữa|Bán gỗ đi # Mỗi người qua đường lại góp một ý khác nhau.
Lời khuyên cuối cùng khiến anh hỏng hết gỗ là đẽo cày cho con gì kéo?|Voi|Trâu|Bò|Ngựa # Anh đẽo cày thật to để voi cày, không ai mua.
Thành ngữ này dùng để phê phán người thế nào?|Thiếu chủ kiến|Lười biếng|Keo kiệt|Dối trá # Biết lắng nghe nhưng phải suy xét.
@ 7:Ếch ngồi đáy giếng | ngungon
Vì sao ếch ra được khỏi giếng?|Trời mưa to, nước giếng dềnh lên|Ếch tập nhảy mỗi ngày một cao hơn|Có người múc nước vớt ếch lên|Giếng bị lấp # Nước tràn bờ đưa ếch ra ngoài.
Vì sao ếch nghĩ mình oai như chúa tể?|Xung quanh chỉ có vài con vật nhỏ sợ tiếng nó|Các con vật trong rừng đều bầu nó làm vua|Nó từng thắng con trâu ở bên bờ giếng|Nó được bầu # Môi trường nhỏ hẹp khiến ếch ảo tưởng.
Thành ngữ “ếch ngồi đáy giếng” chỉ người thế nào?|Hiểu biết hạn hẹp mà hay huênh hoang|Sống khép kín, không thích giao tiếp|Chăm chỉ nhưng không gặp may mắn|Chăm chỉ # Cần mở rộng tầm nhìn và khiêm tốn.
“Cái giếng” trong truyện ẩn dụ cho điều gì?|Môi trường sống nhỏ hẹp, hạn chế|Ngôi nhà đẹp|Sự giàu có|Nguồn nước sạch # Truyện ngụ ngôn mượn chuyện vật để nói chuyện người.
@ 7:Con mối và con kiến | ngungon
Tác giả bài “Con mối và con kiến” là ai?|Nam Hương|Tố Hữu|La Phông-ten|Võ Quảng # Nam Hương nổi tiếng với thơ ngụ ngôn.
Mối nhìn kiến với thái độ nào?|Chê kiến vất vả mà gầy gò|Ngưỡng mộ vì kiến chăm chỉ|Thương kiến nên muốn giúp đỡ|Sợ hãi # Mối béo trục béo tròn, khoe ăn no ngủ kĩ.
Kiến cảnh báo mối điều gì?|Cứ đục khoét, nhà đổ thì mối cũng chết|Mùa đông tới, mối sẽ không có gì để ăn|Đàn kiến sẽ kéo tới giành lấy tủ gỗ|Kiến sẽ đuổi mối # Sống ích kỉ hại chung thì cuối cùng hại mình.
@ 7:tục ngữ | ngungon
“Tấc đất tấc vàng” đề cao điều gì?|Giá trị của đất đai|Giá vàng|Nghề kim hoàn|Việc đi buôn # Đất quý như vàng vì nuôi sống con người.
“Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao” khuyên điều gì?|Đoàn kết|Trồng rừng|Leo núi|Tiết kiệm # “Ba cây chụm lại” là hình ảnh ẩn dụ cho sự hợp sức.
“Không thầy đố mày làm nên” đề cao vai trò của ai?|Người thầy|Bạn bè|Cha mẹ|Hàng xóm # Muốn nên người cần có thầy dạy.
“Đêm tháng Năm chưa nằm đã sáng” nói về hiện tượng nào?|Đêm mùa hè ngắn|Đêm mùa đông dài|Trăng sáng|Trời mưa # Tháng Năm âm lịch ngày dài, đêm ngắn.
“Ăn quả nhớ kẻ trồng cây” nhắc nhở điều gì?|Lòng biết ơn|Ăn nhiều hoa quả|Trồng cây ăn quả|Tiết kiệm # Hưởng thành quả phải nhớ người tạo ra.
@ 7:Con hổ nghĩa tình | truyen
Truyện về con hổ có nghĩa thuộc giai đoạn văn học nào?|Trung đại|Hiện đại|Dân gian truyền miệng|Đương đại # Truyện viết bằng chữ Hán, thường kể chuyện để giáo huấn.
Con hổ trong truyện mời bà đỡ đi đâu?|Đỡ đẻ cho hổ cái|Ra chợ|Về kinh đô|Sang sông chơi # Hổ đực cõng bà vào rừng rồi cầm tay bà nhìn hổ cái.
Hổ trả ơn bà đỡ bằng gì?|Một cục bạc|Một con nai|Tấm da hổ|Củi khô # Nhờ cục bạc, bà sống qua năm mất mùa.
Mượn chuyện con hổ, truyện muốn đề cao điều gì ở con người?|Lòng biết ơn, sống có nghĩa|Sức mạnh|Tính thật thà khi buôn bán|Lòng ham học # Con vật còn biết trả ơn, huống chi con người.
@ 7:chạm trán trên đại dương | vientuong
Con tàu ngầm trong truyện tên là gì?|Nau-ti-lơtx|A-bra-ham Lin-côn|Ti-ta-níc|Hải Âu # Còn A-bra-ham Lin-côn là tàu chiến đi săn “con cá”.
Người kể chuyện, giáo sư A-rôn-nắc, xưng là gì?|Tôi|Ông ta|Chúng nó|Bạn # Truyện kể theo ngôi thứ nhất.
Ai là người dùng lao đánh “con cá”?|Nét Len|Công-xây|Nê-mô|A-rôn-nắc # Nét Len là tay săn cá voi cừ khôi.
Khi tác phẩm ra đời (thế kỉ XIX), tàu ngầm chạy điện hiện đại như vậy đã có chưa?|Chưa, đó là tưởng tượng đi trước thời đại|Có, đã được sử dụng rộng rãi trên biển|Có, nhưng chỉ dùng để chở hàng hóa|Đã bị cấm # Giuyn Véc-nơ dự đoán bằng hiểu biết khoa học.
@ 7:trung tâm vũ trụ | vientuong
“Đường vào trung tâm vũ trụ” là sáng tác của tác giả nào?|Hà Thủy Nguyên|Giuyn Véc-nơ|Tô Hoài|Đoàn Giỏi # Đoạn trích thuộc tiểu thuyết khoa học viễn tưởng của Việt Nam.
Chi tiết nào thường làm nên chất viễn tưởng?|Phương tiện, sinh vật, công nghệ chưa có thật|Phong tục, lễ hội của một vùng quê|Lời đối đáp dí dỏm giữa các nhân vật|Lời ru # Dựa trên giả thuyết khoa học rồi tưởng tượng thêm.
Đọc truyện khoa học viễn tưởng giúp ta điều gì?|Kích thích tưởng tượng và lòng ham hiểu biết|Ghi nhớ chính xác các sự kiện lịch sử|Biết cách chế tạo ngay một con tàu|Biết làm thơ Đường # Nhiều phát minh bắt đầu từ trí tưởng tượng.
@ 7:Dấu ấn Hồ Khanh | thongtin
Hồ Khanh nổi tiếng vì điều gì?|Tìm ra nhiều hang động ở Phong Nha – Kẻ Bàng|Viết nhiều sách về lịch sử tỉnh Quảng Bình|Xây dựng khu du lịch đầu tiên ở Phong Nha|Chế tạo tàu ngầm # Ông là người dân địa phương am hiểu rừng.
Hang động nổi tiếng thế giới gắn với tên ông là hang nào?|Sơn Đoòng|Hang Én|Động Hương Tích|Hang Đầu Gỗ # Sơn Đoòng là hang động tự nhiên lớn nhất thế giới.
Văn bản thuộc kiểu nào?|Văn bản thông tin|Truyện cổ tích|Thơ trữ tình|Hài kịch # Văn bản giới thiệu người thật, việc thật.
Qua Hồ Khanh, văn bản gợi suy nghĩ gì?|Người bình thường cũng có thể góp công lớn|Chỉ nhà khoa học mới khám phá|Rừng không còn gì|Không nên vào rừng # Sự hiểu biết và tình yêu quê hương đem lại thành quả.
@ 7:Bản đồ dẫn đường | nghiluan
Văn bản viết dưới hình thức gì?|Bức thư ông gửi cháu|Nhật kí|Bài báo|Lời thoại kịch # Ông Đa-ni-en viết cho cháu Xam.
Câu chuyện mở đầu nói người đàn ông tìm chìa khóa ở đâu?|Dưới ánh đèn, dù đánh rơi chỗ khác|Trong nhà, đúng nơi đã đánh rơi|Ngoài vườn, nhờ cháu soi đèn giúp|Trong túi áo # Bài học: phải tìm cả trong bóng tối, trong chính mình.
“Tấm bản đồ” của mỗi người gồm cách nhìn về điều gì?|Cuộc đời và bản thân|Đường phố|Tiền bạc|Thời tiết # Từ đó ta chọn cách sống, cách đi của mình.
Ông khuyên cháu điều gì?|Tự vẽ tấm bản đồ của chính mình|Chép bản đồ của ông|Đi theo số đông|Đừng đi xa # Mỗi người có hành trình riêng.
@ 7:Hãy cầm lấy và đọc | nghiluan
Theo tác giả, tình trạng đáng lo hiện nay là gì?|Nhiều người ít đọc sách|Có quá nhiều thư viện|Sách quá đắt|Trẻ em đọc quá nhiều # Phương tiện nghe nhìn lấn át việc đọc.
Đọc sách giấy khác lướt mạng ở điểm nào?|Đòi hỏi tập trung, suy ngẫm|Nhanh hơn|Có tiếng động|Không cần nghĩ # Đọc sâu giúp nuôi dưỡng tư duy.
Nhan đề là câu có mục đích gì?|Kêu gọi, thúc giục|Hỏi giờ|Than thở|Miêu tả # Đó là câu cầu khiến.
@ 7:Nói với con | tho
Hình ảnh “chân phải bước tới cha / chân trái bước tới mẹ” gợi điều gì?|Con lớn lên trong tình yêu của cha mẹ|Con phải chọn sống với cha hoặc với mẹ|Con sắp rời nhà để đi học xa|Con tập múa # Từng bước chập chững đều có cha mẹ chờ đón.
“Đan lờ cài nan hoa / Vách nhà ken câu hát” cho thấy người đồng mình thế nào?|Khéo léo, yêu đời|Giàu có|Buồn chán|Lười biếng # Cuộc sống lao động gắn với niềm vui, tiếng hát.
“Người đồng mình thô sơ da thịt / Chẳng mấy ai nhỏ bé đâu con” khẳng định điều gì?|Giản dị nhưng giàu ý chí, tâm hồn lớn|Người miền núi rất cao|Ai cũng khỏe|Cần tập thể thao # “Nhỏ bé” ở đây nói về tâm hồn, ý chí.
Bài thơ là lời của ai?|Người cha nói với con|Người mẹ ru con|Thầy dạy trò|Ông kể cháu nghe # Giọng thơ thiết tha, trìu mến.
@ 7:Thủy tiên | thongtin
Tác giả “Thủy tiên tháng Một” là ai?|Thô-mát L. Phrít-man|Vũ Bằng|Giuyn Véc-nơ|Hà Ánh Minh # Ông là nhà báo người Mĩ viết nhiều về môi trường.
Khái niệm “sự bất thường của Trái Đất” nói về điều gì?|Thời tiết thay đổi cực đoan, trái quy luật|Trái Đất ngừng quay|Xuất hiện sinh vật lạ|Ngày dài hơn # Nơi hạn nặng, nơi mưa lũ, nơi nóng, nơi lạnh hơn.
Nhan đề “Thủy tiên tháng Một” gây chú ý vì sao?|Hoa vốn nở tháng Ba lại nở tháng Một|Hoa thủy tiên chỉ nở một lần duy nhất|Tháng Một là tháng sinh của tác giả|Hoa màu xanh # Một chi tiết nhỏ báo hiệu biến đổi lớn.
@ 7:Lễ rửa làng | thongtin
Người Lô Lô sống chủ yếu ở đâu?|Vùng núi phía Bắc (Hà Giang, Cao Bằng, Lào Cai)|Đồng bằng sông Cửu Long|Ven biển miền Trung|Đảo Phú Quốc # Họ là một dân tộc thiểu số ở vùng cao phía Bắc.
Sau lễ, người lạ có được vào làng ngay không?|Không, phải kiêng một số ngày|Được vào ngay|Chỉ trẻ em được vào|Phải trả tiền # Theo tục lệ, sau lễ phải kiêng người lạ để giữ điều lành.
Thầy cúng dùng nhạc cụ gì trong lễ?|Trống đồng, chiêng|Đàn pi-a-nô|Kèn tây|Đàn vi-ô-lông # Đoàn người đi khắp làng trong tiếng trống, tiếng chiêng.
@ 7:Ngôi nhà trên cây | truyen
“Ngôi nhà trên cây” trích từ tác phẩm nào?|Tốt-tô-chan bên cửa sổ|Hoàng tử bé|Đất rừng phương Nam|Không gia đình # Tác giả là Cư-rô-y-a-na-gi Tê-sư-cô (Nhật Bản).
Tốt-tô-chan mời bạn Ya-su-a-ki-chan làm gì?|Trèo lên cái cây của mình|Đến nhà mình ăn cơm cùng|Cùng đi xe đạp ra công viên|Nấu ăn # Mỗi học sinh ở trường Tô-mô-e có một cái cây riêng.
Vì sao việc trèo cây của Ya-su-a-ki-chan rất khó?|Bạn bị bại liệt|Bạn sợ độ cao|Bạn còn quá nhỏ|Cây có gai # Chân tay bạn yếu vì bệnh bại liệt.
Câu chuyện ca ngợi điều gì?|Tình bạn chân thành, sẻ chia|Tài leo trèo|Sự giàu có|Tính tiết kiệm # Tốt-tô-chan kiên trì giúp bạn dù rất mệt.
@ 7:Chiều sông Thương | tho
Tác giả bài thơ “Chiều sông Thương” là ai?|Hữu Thỉnh|Tế Hanh|Y Phương|Thanh Thảo # Bài thơ viết về một miền quê quan họ.
Bài thơ viết theo thể thơ nào?|Năm chữ|Lục bát|Tám chữ|Bốn chữ # Nhịp thơ nhẹ nhàng như dòng sông.
Bức tranh chiều sông hiện lên thế nào?|Yên bình, thơ mộng, no ấm|Nhộn nhịp, đông vui, ồn ã|Tiêu điều, vắng lặng, buồn bã|Ồn ào # Có lúa, phù sa, câu quan họ.
@ 7:Trong lòng mẹ | ki
“Trong lòng mẹ” trích từ tác phẩm nào?|Những ngày thơ ấu|Tắt đèn|Quê nội|Dế Mèn phiêu lưu kí # Đây là tập hồi kí của Nguyên Hồng.
Người cô nói chuyện với bé Hồng nhằm mục đích gì?|Khiến bé khinh ghét mẹ|Báo tin vui|Cho bé tiền|Đưa bé đi chơi # Nhưng bé Hồng vẫn một lòng thương mẹ.
Khi gặp lại mẹ, bé Hồng cảm thấy thế nào?|Sung sướng, hạnh phúc vô bờ|Ngại ngùng vì đã lâu không gặp|Giận dỗi vì mẹ bỏ đi lâu|Xấu hổ # Được nằm trong lòng mẹ, bé quên hết lời người cô.
Hồi kí là thể loại ghi lại điều gì?|Những chuyện có thật trong quá khứ của tác giả|Những điều tác giả mơ ước sẽ xảy ra trong tương lai|Những chuyện nghe kể về các vị thần thời xưa|Lời thoại kịch # Người kể xưng “tôi” chính là tác giả.
@ 7:Chiều biên giới | tho
Tác giả bài “Chiều biên giới” là ai?|Lò Ngân Sủn|Tế Hanh|Nguyễn Khuyến|Tố Hữu # Ông là nhà thơ dân tộc Giáy, quê Lào Cai.
Cảm hứng chính của bài thơ là gì?|Yêu mến, tự hào về vùng đất biên cương|Nỗi nhớ nhà của người lính trẻ|Nỗi lo mùa màng ở vùng núi cao|Kể chuyện cổ # Cảnh biên giới tươi đẹp, đầy sức sống.
@ 7:Thiên nga, cá măng | ngungon
Tác giả của truyện thơ này là ai?|Krư-lốp|La Phông-ten|Ê-dốp|An-đéc-xen # Krư-lốp là nhà thơ ngụ ngôn người Nga.
Vì sao cỗ xe không nhúc nhích?|Mỗi con kéo về một hướng|Xe quá nặng|Xe bị hỏng|Trời mưa # Thiên nga kéo lên trời, tôm hùm giật lùi, cá măng kéo xuống nước.
Bài học là gì?|Làm việc chung cần đồng lòng|Không nên kéo xe|Phải có xe mới|Nên làm một mình # Không cùng mục tiêu thì cố gắng cũng vô ích.
@ 7:Chiếc đũa thần | vientuong
“Chiếc đũa thần” trong bài thuộc thể loại nào?|Truyện khoa học viễn tưởng|Truyện cổ tích|Thơ|Tục ngữ # Tên gọi giống cổ tích nhưng nội dung nói về khoa học tương lai.
Không gian trong truyện mở ra ở đâu?|Vũ trụ, các vì sao|Làng quê xưa|Dưới đáy giếng|Chợ phiên # Con người tương lai khám phá, liên lạc trong vũ trụ.`);

  /* ================= LỚP 8 ================= */
  add(`
@ 8:sáu chữ vàng | truyen
Vì sao Trần Quốc Toản không được dự họp ở bến Bình Than?|Vì còn nhỏ tuổi|Vì đến muộn|Vì bị ốm|Vì mắc lỗi # Chàng mới mười sáu tuổi nên chỉ đứng ngoài.
Vua ban cho Hoài Văn thứ gì?|Một quả cam|Một thanh gươm|Con ngựa|Tấm áo # Chính quả cam ấy bị chàng bóp nát lúc nào không biết.
Trần Quốc Toản xô lính gác xuống bến để làm gì?|Xin vua cho đánh|Xin về quê|Tìm chú|Lấy thuyền # Chàng muốn tâu với vua: “Xin quan gia cho đánh! Cho giặc mượn đường là mất nước”.
Truyện viết về cuộc kháng chiến chống quân nào?|Nguyên – Mông|Thanh|Minh|Pháp # Bối cảnh là nhà Trần, thế kỉ XIII.
Truyện lịch sử có đặc điểm gì?|Tái hiện con người, sự kiện của một giai đoạn lịch sử|Kể những chuyện hoàn toàn tưởng tượng về tương lai|Chép lại nguyên văn các bộ sử, không thêm chi tiết nào|Chỉ viết về hiện tại # Nhà văn dựa vào sử liệu rồi hư cấu thêm chi tiết.
@ 8:Quang Trung đại phá | truyen
“Hoàng Lê nhất thống chí” viết theo thể nào?|Tiểu thuyết chương hồi|Thơ lục bát|Kịch|Tùy bút # Mỗi hồi có hai câu đề ở đầu.
Trước khi ra Bắc, Nguyễn Huệ làm lễ lên ngôi ở đâu?|Núi Bân (Phú Xuân – Huế)|Thăng Long|Thanh Hóa|Gia Định # Lên ngôi ngày 25 tháng Chạp năm Mậu Thân (1788) để chính danh vị.
Để đánh đồn Ngọc Hồi, quân Tây Sơn dùng gì che đạn?|Ván ghép phủ rơm dấp nước|Khiên sắt lớn|Bao cát|Xe bọc thép # Cứ mười người khênh một tấm tiến lên.
Vua Lê Chiêu Thống hiện lên thế nào?|Hèn nhát, bán nước cầu vinh|Dũng cảm, hết lòng vì dân chúng|Mưu trí, biết nhìn xa trông rộng|Mưu lược # Ông chạy theo quân Thanh, số phận bi thảm.
Quân Thanh do ai chỉ huy?|Tôn Sĩ Nghị|Thoát Hoan|Liễu Thăng|Ô Mã Nhi # Tôn Sĩ Nghị sợ mất mật, bỏ chạy trước.
@ 8:Ta đi tới | tho
Bài thơ được viết theo thể nào?|Thơ tự do|Lục bát|Đường luật|Bốn chữ # Câu dài ngắn linh hoạt, giọng hào sảng.
Bài thơ nhắc nhiều địa danh để thể hiện điều gì?|Đất nước trải dài, tự do, thống nhất trong lòng người|Kinh nghiệm chọn đường đi ngắn và an toàn nhất|Nỗi vất vả của người lính khi hành quân đường dài|Nỗi sợ đi xa # Tây Bắc, Điện Biên, Việt Trì… đều là của ta.
Hình ảnh “đường ta rộng thênh thang” gợi điều gì?|Tương lai rộng mở của đất nước|Đường mới làm|Con đường vắng|Một lối nhỏ # Vừa là đường thật vừa là đường cách mạng.
Giọng điệu bài thơ là gì?|Hào hùng, phấn khởi|Mỉa mai|Bi quan|Thì thầm # Đất nước vừa giành thắng lợi ở Điện Biên Phủ.
@ 8:Thu điếu | duongluat
Nguyễn Khuyến được gọi là gì?|Tam Nguyên Yên Đổ|Tú Xương|Bà chúa thơ Nôm|Ức Trai # Ông đỗ đầu cả ba kì thi, quê ở làng Yên Đổ.
Vần nào được gieo độc đáo trong bài?|Vần “eo”|Vần “ông”|Vần “ương”|Vần “anh” # Veo, teo, vèo, bèo gợi không gian thu nhỏ, khép kín.
Chiếc thuyền câu trong bài được tả thế nào?|Bé tẻo teo|To lớn|Chở đầy cá|Sơn đỏ # Cái gì cũng nhỏ, vừa hợp với ao thu.
Đằng sau cảnh thu là tâm trạng gì?|Cô quạnh, uẩn khúc trước thời thế|Vui vì câu được cá|Lo mùa màng|Giận dữ # Câu cá mà lòng để ở việc nước, việc đời.
@ 8:Thiên Trường | duongluat
Trần Nhân Tông là ai?|Vị vua anh minh, thiền sư đời Trần|Nhà thơ trào phúng cuối thế kỉ XIX|Vị tướng giúp Lê Lợi đánh quân Minh|Nhà thơ mới # Ông lãnh đạo hai lần kháng chiến chống Nguyên – Mông.
“Vãn vọng” có nghĩa là gì?|Ngắm cảnh buổi chiều|Ngắm trăng khuya|Đón bình minh|Nhớ người xa # “Vãn” là chiều muộn, “vọng” là trông ra.
Âm thanh nào xuất hiện trong bức tranh chiều?|Tiếng sáo mục đồng|Tiếng chuông chùa|Tiếng trống trận|Tiếng mưa # Trẻ chăn trâu thổi sáo dẫn trâu về.
Cò trắng trong bài xuất hiện thế nào?|Từng đôi liệng xuống đồng|Đứng một mình|Bay về núi|Đậu trên thuyền # Cảnh yên ả, thanh bình.
@ 8:Ca Huế | thongtin
Ca Huế bắt nguồn từ đâu?|Nhạc dân gian và nhạc cung đình|Nhạc phương Tây|Nhạc phim|Hát bội Nam Bộ # Vì vậy vừa sôi nổi, vui tươi vừa trang trọng, uy nghi.
Đêm ca Huế trên sông gợi cảm giác gì?|Thơ mộng, sâu lắng|Ồn ào|Vội vã|Nhàm chán # Trăng, sóng nước, tiếng đàn hòa quyện.
Nhạc cụ nào thường dùng trong ca Huế?|Đàn tranh, đàn nguyệt, tì bà|Trống jazz|Đàn ghi-ta điện|Kèn đồng # Đây là các nhạc cụ dân tộc.
Muốn gìn giữ ca Huế, ta nên làm gì?|Tìm hiểu, giới thiệu, truyền dạy cho lớp trẻ|Đổi hết lời ca và nhạc cụ cho hợp thời|Chỉ biểu diễn cho khách nước ngoài xem|Chỉ bán cho khách # Di sản sống nhờ người biết trân trọng.
@ 8:Hịch tướng sĩ | nghiluan
Mở đầu bài hịch, tác giả nêu gương những ai?|Các trung thần nghĩa sĩ trong sử sách|Các vị vua nổi tiếng giàu có|Những người nông dân cần cù|Bạn học cũ # Để khích lệ lòng trung nghĩa.
Trần Quốc Tuấn khuyên tướng sĩ học cuốn sách nào?|Binh thư yếu lược|Truyền kì mạn lục|Đại Việt sử kí|Tứ thư # Học binh thư để rèn quân đánh giặc.
Tác giả gọi sứ giặc là gì để tỏ lòng căm thù?|Cú diều, dê chó, hổ đói|Hoa thơm|Chim ưng|Rồng thiêng # Ẩn dụ vật hóa lột tả bản chất kẻ thù.
Tác giả phê phán tướng sĩ điều gì?|Ham vui, quên trách nhiệm với nước|Ăn mặc xấu|Đọc sách nhiều|Tập luyện quá sức # Chọi gà, đánh bạc, vui thú vườn ruộng.
Câu “Ta thường tới bữa quên ăn, nửa đêm vỗ gối” bộc lộ gì?|Nỗi lo nước, căm thù giặc|Bệnh mất ngủ|Nhớ nhà|Lo việc riêng # Đây là đoạn văn giàu cảm xúc nhất bài hịch.
@ 8:Tinh thần yêu nước | nghiluan
Văn bản trích từ báo cáo tại sự kiện nào?|Đại hội Đảng lần thứ II (1951)|Lễ khai giảng 1945|Hội nghị Pa-ri|Ngày 30/4/1975 # Trích Báo cáo chính trị của Chủ tịch Hồ Chí Minh.
Dẫn chứng trong bài được sắp xếp theo trình tự nào?|Từ quá khứ đến hiện tại|Theo bảng chữ cái|Ngẫu nhiên|Từ nhỏ đến lớn # Bà Trưng, Bà Triệu, Trần Hưng Đạo… rồi đến đồng bào ngày nay.
“Làn sóng vô cùng mạnh mẽ” là hình ảnh nói về gì?|Sức mạnh tinh thần yêu nước|Sự hung dữ của quân xâm lược|Thiên tai ở vùng ven biển nước ta|Quân địch # Nó “nhấn chìm tất cả lũ bán nước và lũ cướp nước”.
Nhiệm vụ được nêu ra cuối bài là gì?|Làm cho lòng yêu nước được thể hiện ra bằng hành động|Viết thật nhiều sách ca ngợi các vị anh hùng xưa|Cất giữ cẩn thận các hiện vật quý của dân tộc|Xây tượng đài # Yêu nước phải thể hiện trong công việc yêu nước.
@ 8:Nam quốc sơn hà | duongluat
Bài thơ được viết bằng chữ gì?|Chữ Hán|Chữ Nôm|Chữ Quốc ngữ|Chữ Pháp # Ta thường đọc bản phiên âm và bản dịch.
Bài thơ gắn với cuộc kháng chiến chống quân nào?|Quân Tống|Quân Thanh|Quân Minh|Quân Nguyên # Tương truyền vang lên bên sông Như Nguyệt thời Lý.
“Nam đế cư” có nghĩa là gì?|Vua nước Nam ở|Người Nam đi|Đất phương Bắc|Sông núi đẹp # Dùng “đế” để đặt vua Nam ngang hàng vua phương Bắc.
Hai câu cuối nêu điều gì?|Cảnh cáo quân xâm lược sẽ thất bại|Mời quân giặc cùng giảng hòa|Ca ngợi vẻ đẹp của sông núi|Nhớ người thân # “Chúng bay sẽ bị đánh tơi bời.”
@ 8:khoa Đinh Dậu | duongluat
Trần Tế Xương thường được gọi là gì?|Tú Xương|Tam Nguyên Yên Đổ|Cống Quỳnh|Ba Giai # Ông chỉ đỗ tú tài nên có tên Tú Xương.
“Lôi thôi sĩ tử vai đeo lọ” dùng biện pháp nào?|Đảo ngữ|Nói giảm|Hoán dụ|Chơi chữ # “Lôi thôi” đưa lên đầu nhấn mạnh vẻ nhếch nhác.
“Ậm ọe quan trường miệng thét loa” tả quan trường thế nào?|Ra oai giả tạo|Trang nghiêm|Hiền từ|Khiêm tốn # Từ tượng thanh “ậm ọe” gây cười.
Hai câu cuối bộc lộ tâm sự gì?|Đau xót, nhục nhã trước cảnh nước nhà|Vui mừng vì kì thi đã kết thúc|Tự hào về truyền thống khoa bảng|Chúc mừng quan # “Ngoảnh cổ mà trông cảnh nước nhà.”
@ 8:Lai Tân | duongluat
Ban trưởng nhà giam trong bài làm gì?|Chuyên đánh bạc|Dạy học|Đọc sách|Trồng rau # Người giữ pháp luật lại phạm pháp.
Câu “Trời đất Lai Tân vẫn thái bình” có giọng gì?|Mỉa mai|Ca ngợi thật lòng|Buồn thương|Thân mật # Bề ngoài khen, bên trong đả kích sự thối nát.
Bài thơ viết theo thể nào?|Thất ngôn tứ tuyệt|Thất ngôn bát cú|Lục bát|Năm chữ # Bốn câu, mỗi câu bảy chữ.
@ 8:giọng điệu của tiếng cười | nghiluan
Văn bản này bàn về vấn đề gì?|Các giọng điệu tiếng cười trong thơ trào phúng|Nguồn gốc của các truyện cười dân gian|Cách gieo vần trong thơ thất ngôn|Cách kể chuyện cười # Hài hước, mỉa mai – châm biếm, đả kích.
Giọng nào nhẹ nhàng, chủ yếu mua vui, tự cười mình?|Hài hước|Đả kích|Bi thương|Hùng tráng # Đả kích là mức độ gay gắt nhất.
Giọng đả kích thường nhằm vào ai?|Đối tượng xấu xa cần lên án|Người lao động nghèo gặp khó khăn|Bạn bè thân thiết của nhà thơ|Thiên nhiên # Tiếng cười lúc này trở thành vũ khí.
@ 8:Trưởng giả học làm sang | kich
Ông Giuốc-đanh xuất thân từ tầng lớp nào?|Thương nhân giàu có|Quý tộc lâu đời|Nông dân nghèo|Thầy giáo # Có tiền nên ông muốn được xem là quý tộc.
Bộ lễ phục của ông may hoa thế nào?|Hoa ngược|Không có hoa|Hoa bằng vàng|Hoa quá nhỏ # Phó may nói người quý phái đều mặc hoa ngược.
Ông thưởng tiền cho đám thợ phụ vì sao?|Họ gọi ông là “ông lớn”, “cụ lớn”, “đức ông”|Họ may bộ lễ phục vừa vặn và đẹp nhất|Họ kể cho ông nghe cảnh nhà nghèo khó|Họ hát hay # Càng được tôn xưng, ông càng cho nhiều tiền.
Mô-li-e là nhà soạn kịch nước nào?|Pháp|Anh|Đức|Nga # Ông sống ở thế kỉ XVII, nổi tiếng với hài kịch.
@ 8:truyền cười | kich
Trong “Lợn cưới, áo mới”, anh khoe áo trả lời bằng câu nào mới thừa?|Từ lúc tôi mặc cái áo mới này|Tôi không thấy con lợn|Lợn chạy lối kia|Anh hỏi ai khác đi # Người ta chỉ hỏi lợn, anh lại cố khoe áo.
Yếu tố nào hay tạo ra tiếng cười?|Tình huống trái lẽ thường, kết thúc bất ngờ|Cảnh thiên nhiên đẹp|Lời ru|Số liệu # Lời nói, hành động ngược đời làm bật tiếng cười.
Nhân vật trong truyện cười thường được gọi bằng gì?|Đặc điểm hoặc danh xưng chung|Họ tên và quê quán đầy đủ|Tên các nhân vật lịch sử có thật|Số hiệu # Ví dụ: anh khoe của, thầy đồ, chủ nhà.
Truyện cười “Treo biển” có bài học gần với truyện nào?|Đẽo cày giữa đường|Thánh Gióng|Cây khế|Thạch Sanh # Cả hai đều nói về người thiếu chủ kiến.
@ 8:ca dao trào phúng | tho
Bài ca dao có thầy bói gieo quẻ “Chập chập thôi lại cheng cheng” chê cười ai?|Thầy cúng tham ăn|Người nông dân|Trẻ chăn trâu|Người lính # Thầy cúng chỉ quan tâm con gà, đĩa xôi.
Bài ca dao mèo “hỏi thăm chú chuột đi đâu vắng nhà” gây cười vì sao?|Kẻ giả nhân giả nghĩa bị lật tẩy|Chuột trả lời sai câu hỏi của mèo|Mèo leo cau bị ngã xuống đất|Mèo sợ chuột # Mèo là kẻ thù của chuột mà làm ra vẻ thân thiết.
Ca dao trào phúng thường viết theo thể nào?|Lục bát|Đường luật|Tự do|Tám chữ # Giống phần lớn ca dao Việt Nam.
@ 8:Mắt sói | truyen
Vì sao Sói Lam nhắm một mắt?|Bị thương và không còn tin con người|Muốn dọa cậu bé để cậu bỏ đi|Đang ngủ và chỉ mở một mắt canh chừng|Bẩm sinh # Con mắt khép lại là vết thương trong quá khứ.
Cậu bé Phi Châu làm gì để tôn trọng con sói?|Cũng nhắm một mắt lại|Bỏ đi|Ném đá|Cho ăn thịt # Hai bên nhìn nhau bằng một mắt, rất bình đẳng.
Truyện có cách kể đặc biệt nào?|Kể lồng: chuyện quá khứ hiện ra qua con mắt|Kể ngược: từ lúc sói già đến lúc sói mới sinh|Kể bằng thư: sói và cậu bé viết thư cho nhau|Chỉ có lời thoại # Mỗi người đọc được cả cuộc đời người kia trong mắt.
Tác giả Đa-ni-en Pen-nắc là người nước nào?|Pháp|Mĩ|Nga|Nhật Bản # Ông là nhà văn Pháp hiện đại.
@ 8:Lặng lẽ | truyen
Các nhân vật trong truyện có điểm gì đặc biệt?|Không có tên riêng, gọi theo nghề, tuổi|Đều là người nổi tiếng|Đều là trẻ em|Đều là họ hàng # Bác lái xe, ông họa sĩ, cô kĩ sư… ngợi ca những người vô danh.
Vì sao anh thanh niên được gọi là “cô độc nhất thế gian”?|Sống một mình trên đỉnh núi cao|Không thích nói chuyện với bất kì ai|Mất hết người thân trong chiến tranh|Đi lạc # Đỉnh Yên Sơn cao 2600 mét.
Khi ông họa sĩ muốn vẽ, anh thanh niên làm gì?|Giới thiệu người khác đáng vẽ hơn|Đòi vẽ thật đẹp|Từ chối gay gắt|Xin tiền # Anh khiêm tốn giới thiệu ông kĩ sư vườn rau, người nghiên cứu sét.
Điều gì giúp anh vượt qua nỗi cô đơn?|Yêu công việc, đọc sách, tổ chức cuộc sống|Được mọi người thường xuyên lên thăm|Được nghỉ phép về nhà mỗi cuối tuần|Bỏ về xuôi # “Khi ta làm việc, ta với công việc là đôi.”
@ 8:Bếp lửa | tho
“Bếp lửa ấp iu nồng đượm” – từ “ấp iu” gợi điều gì?|Bàn tay khéo léo, tình yêu thương của bà|Ngọn lửa cháy to không thể dập tắt|Căn bếp chật hẹp, đầy khói bụi|Tiếng nổ # Từ ghép sáng tạo của nhà thơ, gợi sự nâng niu.
Năm đói kém mà bài thơ nhắc đến là năm nào?|1945|1954|1968|1975 # “Lên bốn tuổi cháu đã quen mùi khói / Năm ấy là năm đói mòn đói mỏi.”
Loài chim nào kêu trong kỉ niệm tuổi thơ?|Tu hú|Chào mào|Chiền chiện|Cú mèo # Tiếng tu hú gợi nỗi nhớ mong, vắng vẻ.
Bà dặn cháu viết thư cho bố thế nào?|Cứ bảo nhà vẫn được bình yên|Kể nhà bị cháy|Xin tiền|Giục bố về # Bà giấu khó khăn để con yên tâm công tác.
@ 8:Đồng chí | tho
Dòng thơ nào chỉ có hai tiếng, là bản lề của bài?|Đồng chí!|Quê hương!|Anh ơi!|Súng bên súng # Dòng thơ khép lại cơ sở và mở ra biểu hiện của tình đồng chí.
Những người lính trong bài xuất thân từ đâu?|Nông dân nghèo|Thương nhân|Trí thức thành thị|Quý tộc # “Quê hương anh nước mặn, đồng chua / Làng tôi nghèo đất cày lên sỏi đá.”
“Thương nhau tay nắm lấy bàn tay” thể hiện điều gì?|Tình thương, truyền hơi ấm và sức mạnh cho nhau|Người lính chào tạm biệt để trở về quê nhà|Cách ra hiệu bí mật trong đêm phục kích giặc|Chia tay # Cử chỉ giản dị mà sâu sắc giữa gian khổ.
Căn bệnh người lính phải chịu trong bài là gì?|Sốt rét rừng|Đau răng|Cận thị|Cảm nắng # “Sốt run người vầng trán ướt mồ hôi.”
@ 8:Lá đỏ | tho
Người con gái trong bài được so sánh với gì?|Quê hương|Ngôi sao|Bông hoa|Ngọn lửa # “Em đứng bên đường như quê hương.”
Câu hẹn cuối bài là gặp nhau ở đâu?|Sài Gòn|Hà Nội|Huế|Điện Biên # Lời hẹn thể hiện niềm tin chiến thắng.
Màu đỏ của lá gợi điều gì?|Không khí rực lửa, khẩn trương|Vẻ đẹp dịu dàng, yên tĩnh|Nỗi buồn khi mùa thu tàn|Mùa hè # Rừng lạ ào ào lá đỏ trong những ngày hành quân.
@ 8:ngôi sao xa xôi | truyen
Ba cô gái sống ở đâu?|Trong hang dưới chân cao điểm|Trong thành phố|Trên tàu|Trong trường học # Cao điểm nằm trên tuyến đường Trường Sơn.
Phương Định trước khi vào chiến trường là ai?|Nữ sinh Hà Nội|Cô giáo làng|Diễn viên|Người buôn bán # Cô hay hát, mơ mộng, hay nhớ về Hà Nội.
Người chị cả của tổ là ai?|Chị Thao|Nho|Phương Định|Lan # Chị Thao bình tĩnh trong chiến đấu nhưng sợ máu và vắt.
Cơn mưa đá cuối truyện gợi điều gì?|Niềm vui trẻ thơ, nỗi nhớ quê nhà|Sự sợ hãi|Tin chiến thắng|Cái chết # Giữa bom đạn, họ vẫn hồn nhiên.
@ 8:làng cảnh | nghiluan
Theo Xuân Diệu, bài nào “điển hình hơn cả cho mùa thu của làng cảnh Việt Nam”?|Thu điếu|Thu vịnh|Thu ẩm|Tiếng thu # Thu vịnh mang hồn thu nhất, Thu điếu điển hình nhất.
Bài nghị luận lấy bằng chứng từ đâu?|Ba bài thơ thu của Nguyễn Khuyến|Những bài ca dao về làng quê|Thơ của các tác giả nước ngoài|Thơ Tú Xương # Gồm Thu vịnh, Thu ẩm, Thu điếu.
Tình cảm của người viết với Nguyễn Khuyến là gì?|Trân trọng, ngưỡng mộ|Chê trách|Thờ ơ|Nghi ngờ # Lời văn vừa phân tích vừa say mê.
@ 8:cuộc chơi tìm ý nghĩa | nghiluan
Tác giả ví việc đọc văn với điều gì?|Một cuộc chơi, cuộc phiêu lưu đi tìm ý nghĩa|Một cuộc thi xem ai đọc được nhiều sách nhất|Một công việc ghi chép cẩn thận, tỉ mỉ|Việc ghi sổ # Vì thế người đọc phải chủ động.
Đọc văn có một đáp án duy nhất không?|Không, ý nghĩa luôn được mở rộng qua từng người đọc|Có, chỉ một|Có, do người bán sách định|Không cần tìm hiểu # Nhưng cách hiểu phải dựa vào văn bản.
@ 8:Xe đêm | truyen
Pau-xtốp-xki là nhà văn nước nào?|Nga|Pháp|Đan Mạch|Ý # Truyện in trong tập “Bông hồng vàng”.
Câu chuyện diễn ra ở đâu?|Trên chuyến xe đêm ở nước Ý|Trên tàu hỏa ở Nga|Trong nhà hát|Trên đảo # An-đéc-xen trò chuyện, tưởng tượng về các cô gái cùng xe.
@ 8:Cửu Long | thongtin
Vì sao phải thay đổi cách ứng xử với lũ?|Lũ mang lại lợi ích lớn cho đồng bằng|Lũ về sớm hơn và gây hại mỗi năm|Người dân không còn biết chèo thuyền|Vì dân thích bơi # Lũ đem phù sa, cá tôm, rửa phèn, rửa mặn.
Tác nhân nào làm giảm phù sa về đồng bằng?|Đập thủy điện ở thượng nguồn|Người dân đánh bắt quá nhiều cá|Rừng tràm phát triển quá nhanh|Du lịch # Đập giữ lại nước và phù sa.
Thái độ người viết là gì?|Lo lắng và đề xuất giải pháp|Bình thản, chỉ kể lại sự việc|Vui mừng vì lũ không còn về|Tuyệt vọng # Văn bản kết hợp thông tin với quan điểm.
@ 8:Hành tinh của chúng ta | thongtin
Văn bản giới thiệu điều gì?|Một loạt phim tài liệu về thiên nhiên|Một cuốn tiểu thuyết|Một trò chơi|Một bài hát # Loạt phim gồm nhiều tập về các môi trường sống.
Theo văn bản, vì sao tự nhiên suy thoái?|Do hoạt động của con người|Do động vật|Do mặt trăng|Do thực vật # Khai thác quá mức, biến đổi khí hậu.
Thông điệp của loạt phim là gì?|Còn kịp để hành động bảo vệ Trái Đất|Đã quá muộn, không thể cứu vãn gì|Thiên nhiên sẽ tự phục hồi, ta không cần lo|Hãy đi săn # Thiên nhiên có thể hồi phục nếu ta thay đổi.
@ 8:Xi-át-tơn | nghiluan
Bài diễn từ trả lời đề nghị nào của chính phủ Mĩ?|Mua đất của người da đỏ|Xây trường học|Tổ chức lễ hội|Kết bạn # Lời đáp là bài văn nổi tiếng về đất đai, môi trường.
Dòng nước trong sông được coi là gì?|Máu của tổ tiên|Nước uống thông thường|Nguồn điện|Đường đi # Thiên nhiên với họ là ruột thịt.
Câu nói cốt lõi về quan hệ con người và đất là gì?|Đất không thuộc về con người, con người thuộc về đất|Đất đai chỉ có giá trị khi được mua bán|Con người có quyền làm mọi điều với đất đai|Người làm chủ mọi thứ # Con người chỉ là một sợi tơ trong tấm mạng sự sống.
@ 8:Qua Đèo Ngang | duongluat
Tác giả bài “Qua Đèo Ngang” là ai?|Bà Huyện Thanh Quan|Hồ Xuân Hương|Đoàn Thị Điểm|Nguyễn Khuyến # Thơ bà trang nhã, hay hoài cổ.
Cảnh Đèo Ngang được tả vào lúc nào?|Xế tà|Bình minh|Giữa trưa|Nửa đêm # “Bước tới Đèo Ngang, bóng xế tà.”
“Lác đác bên sông, chợ mấy nhà” dùng biện pháp nào?|Đảo ngữ|So sánh|Nói quá|Hoán dụ # “Lác đác” đưa lên trước nhấn mạnh sự thưa thớt.
Cụm “ta với ta” cuối bài thể hiện điều gì?|Nỗi cô đơn một mình đối diện với mình|Tình bạn thắm thiết|Niềm vui|Lời chào # Khác với “ta với ta” trong bài “Bạn đến chơi nhà”.
@ 8:Chiếu rời đô | nghiluan
“Chiếu dời đô” là của ai?|Lý Công Uẩn|Trần Quốc Tuấn|Nguyễn Trãi|Quang Trung # Vua Lý Thái Tổ viết năm 1010.
Kinh đô được dời từ đâu về đâu?|Hoa Lư về Đại La|Huế về Hà Nội|Đại La về Hoa Lư|Phong Châu về Cổ Loa # Đại La sau đổi tên là Thăng Long.
Chiếu là thể văn do ai ban bố?|Nhà vua|Học trò|Nhà buôn|Người lính # Dùng để ban mệnh lệnh cho thần dân.
Vì sao chọn Đại La?|Ở trung tâm, đất rộng bằng, muôn vật phong phú|Ở nơi núi non hiểm trở, giặc khó tiến vào đánh|Ở gần quê hương của nhà vua và các quan|Ít người # “Thế đất rồng cuộn hổ ngồi.”
@ 8:Vịnh cây vông | duongluat
Tác giả bài “Vịnh cây vông” là ai?|Nguyễn Công Trứ|Tú Xương|Nguyễn Khuyến|Hồ Xuân Hương # Bài thơ mượn cây vông để châm biếm người.
Cây vông trong bài ám chỉ kẻ thế nào?|To xác mà vô dụng|Nhỏ mà tài|Hiền lành|Chăm chỉ # Cây to mà không dùng làm được việc gì.
@ 8:Giá không có ruồi | truyen
A-dít Nê-xin là nhà văn nước nào?|Thổ Nhĩ Kỳ|Pháp|Nga|Ấn Độ # Ông nổi tiếng với truyện ngắn trào phúng.
Truyện cười kiểu người nào?|Luôn đổ lỗi hoàn cảnh để không làm việc|Làm việc quá nhiều nên hay cáu gắt|Quá sạch sẽ, sợ mọi loại côn trùng|Quá im lặng # Hết lí do này đến lí do khác, cuối cùng đổ cho ruồi.
@ 8:Chiếc lá cuối cùng | truyen
Tác giả “Chiếc lá cuối cùng” là ai?|O. Hen-ri|An-đéc-xen|Mô-li-e|Mác Tuên # Ông là nhà văn Mĩ, nổi tiếng với kết thúc bất ngờ.
Giôn-xi tin điều gì khi bị ốm?|Khi chiếc lá cuối cùng rụng, cô sẽ chết|Khi mùa xuân đến, cô sẽ khỏi bệnh|Nếu cây thường xuân đổ, cụ Bơ-men sẽ mất|Xiu bỏ đi # Cô đếm từng chiếc lá thường xuân.
Ai đã vẽ chiếc lá trên tường?|Cụ Bơ-men|Xiu|Giôn-xi|Bác sĩ # Cụ vẽ trong đêm mưa tuyết rồi mất vì viêm phổi.
Vì sao chiếc lá được gọi là kiệt tác?|Nó cứu sống một con người|Nó bán được nhiều tiền|Nó rất to|Nó được treo ở bảo tàng # Vẽ bằng cả tình thương và sự hi sinh.
@ 8:tiểu đội xe không kính | tho
Tác giả bài thơ là ai?|Phạm Tiến Duật|Chính Hữu|Tố Hữu|Nguyễn Đình Thi # Ông là nhà thơ của Trường Sơn.
Vì sao những chiếc xe không có kính?|Bom giật, bom rung làm vỡ|Xe mới mua chưa lắp|Lính tháo ra bán|Xe đời cũ # “Không có kính không phải vì xe không có kính.”
“Bụi phun tóc trắng như người già” cho thấy thái độ gì của người lính?|Lạc quan, tếu táo|Chán nản|Sợ hãi|Giận dữ # “Nhìn nhau mặt lấm cười ha ha.”
“Chỉ cần trong xe có một trái tim” – “trái tim” là hình ảnh gì?|Hoán dụ chỉ người lính yêu nước|Bộ phận của xe|Bức tranh treo xe|Tên đồng đội # Ý chí, tình yêu miền Nam làm nên sức mạnh.
@ 8:Nắng mới | nghiluan
Bài thơ “Nắng mới” được phân tích là của ai?|Lưu Trọng Lư|Xuân Diệu|Huy Cận|Nguyễn Bính # Ông là nhà thơ của phong trào Thơ mới.
“Nắng mới” gợi nhà thơ nhớ về ai?|Người mẹ đã khuất|Người yêu|Thầy giáo|Bạn học # Mẹ hay đem áo đỏ ra phơi trước giậu.
@ 8:Dấu chân sinh thái | thongtin
“Dấu chân sinh thái” dùng để đo điều gì?|Nhu cầu của con người với tài nguyên thiên nhiên|Số bước chân của con người đi trong một ngày|Diện tích các khu rừng còn lại trên Trái Đất|Độ sâu biển # Dấu chân càng lớn, sức ép lên Trái Đất càng nặng.
Việc nào giúp giảm “dấu chân sinh thái”?|Tiết kiệm điện, nước, dùng lại đồ|Mua thật nhiều đồ mới|Bỏ phí thức ăn|Đi ô tô một mình # Tiêu dùng ít và hợp lí hơn.
@ 8:Minh sư | truyen
“Minh sư” kể về nhân vật lịch sử nào?|Nguyễn Hoàng|Quang Trung|Trần Quốc Toản|Lê Lợi # Đoạn trích kể chuyện chúa Nguyễn Hoàng ở phương Nam.
Truyện “Minh sư” thuộc thể loại nào?|Truyện lịch sử|Truyện cười|Truyện đồng thoại|Truyện viễn tưởng # Dựa trên nhân vật và sự kiện có thật.`);

  /* ================= LỚP 9 ================= */
  add(`
@ 9:Chuyện người con gái Nam Xương | truyenky
Vũ Nương được giới thiệu là người thế nào?|Thùy mị nết na, tư dung tốt đẹp|Thông minh, giỏi buôn bán|Mạnh mẽ, tính tình nóng nảy|Học rộng # Đó là câu mở đầu giới thiệu nhân vật.
Khi chồng ra trận, Vũ Nương mong điều gì?|Chồng mang về hai chữ bình yên|Chồng làm quan to|Chồng đem vàng về|Chồng nổi tiếng # Nàng không mong đeo ấn phong hầu.
Vì sao bé Đản nói cha “đêm nào cũng đến”?|Mẹ chỉ bóng mình trên vách, bảo là cha|Có người đàn ông lạ đến nhà ban đêm|Bé nằm mơ thấy cha về thăm nhà|Bé nằm mơ # Lời đùa thương con lại thành nỗi oan.
Nguyên nhân sâu xa của bi kịch là gì?|Tính đa nghi, gia trưởng và chiến tranh phong kiến|Sự nghèo đói khiến hai vợ chồng bất hòa|Mẹ chồng ghét bỏ và tìm cách hại nàng dâu|Mẹ chồng ghét # Xã hội trọng nam khinh nữ không cho nàng quyền minh oan.
Vũ Nương tự vẫn ở con sông nào?|Hoàng Giang|Sông Hồng|Sông Đà|Sông Hương # Sau đó nàng được Linh Phi cứu, sống dưới thủy cung.
Ai gặp Vũ Nương dưới thủy cung?|Phan Lang|Trương Sinh|Bé Đản|Nguyễn Dữ # Phan Lang là người cùng làng, từng thả rùa mai xanh.
@ 9:Dế chọi | truyenky
“Liêu trai chí dị” là tác phẩm của nền văn học nào?|Trung Quốc|Nhật Bản|Việt Nam|Hàn Quốc # Bồ Tùng Linh sống ở thời nhà Thanh.
Nhân vật Thành Danh khổ vì chuyện gì?|Phải nộp dế chọi cho quan|Phải đi lính xa nhà nhiều năm|Bị mất hết ruộng vườn vì lụt|Nhà cháy # Trong cung thích chọi dế nên dân phải tiến dế.
Điều kì ảo trong truyện là gì?|Hồn con trai hóa thành con dế chọi giỏi|Vua biến thành dế để thử lòng dân|Dế nói được tiếng người và báo mộng|Dế có cánh vàng # Yếu tố kì ảo làm nổi bật nỗi khổ của dân.
Con dế nhỏ được dâng vua nổi bật ở điểm nào?|Nhỏ mà thắng cả gà trống|Rất to|Biết bay xa|Màu trắng tinh # Từ đó gia đình Thành Danh được đổi đời.
@ 9:Sơn Tinh - Thủy Tinh | tho
Nguyễn Nhược Pháp có tập thơ nổi tiếng nào?|Ngày xưa|Lửa thiêng|Thơ thơ|Từ ấy # Tập “Ngày xưa” (1935) lấy cảm hứng từ lịch sử, truyền thuyết.
Trong bài thơ, chi tiết Sơn Tinh “có một mắt ở trán” tạo cảm giác gì?|Vui, hóm hỉnh, lạ mắt|Ghê sợ|Buồn|Nghiêm trang # Tác giả tả thần bằng nét ngộ nghĩnh.
Thủy Tinh trong bài hay ghen và đánh nhau vì ai?|Mỵ Nương|Âu Cơ|Tấm|Tiên Dung # Vẫn giữ cốt truyện kén rể của vua Hùng.
@ 9:chinh phụ | tho
Bản diễn Nôm hiện hành tương truyền là của ai?|Đoàn Thị Điểm (hoặc Phan Huy Ích)|Hồ Xuân Hương|Nguyễn Du|Bà Huyện Thanh Quan # Giới nghiên cứu còn có ý kiến khác nhau.
Song thất lục bát gồm hai câu bảy tiếng và gì?|Một câu sáu, một câu tám|Hai câu năm|Một câu mười|Hai câu bốn # “Song thất” là hai câu bảy, tiếp đến cặp lục bát.
“Cùng trông lại mà cùng chẳng thấy” – tâm trạng của người chinh phụ là gì?|Trống vắng, xót xa khi li biệt|Vui mừng|Giận dữ|Hồi hộp chờ thi # Khoảng cách mỗi lúc một xa.
Qua nỗi lòng chinh phụ, tác phẩm lên tiếng về điều gì?|Oán ghét chiến tranh phi nghĩa|Ca ngợi vua|Khuyên đi buôn|Cổ vũ đánh trận # Khát vọng hạnh phúc lứa đôi bị chiến tranh chia cắt.
@ 9:Tiếng đàn mưa | tho
Mưa trong bài gợi cảm xúc gì?|Buồn, bâng khuâng|Hân hoan|Căm giận|Hài hước # Âm hưởng mưa hòa với lòng người khách xa quê.
Từ “mưa” lặp lại nhiều lần tạo hiệu quả gì?|Nhạc điệu triền miên như mưa rơi mãi|Làm câu ngắn lại|Gây cười|Giải thích hiện tượng # Điệp từ làm mưa giăng khắp không gian bài thơ.
@ 9:thể thơ độc đáo | nghiluan
Vần nào làm nên nét riêng của song thất lục bát?|Có cả vần lưng và vần chân, cả vần trắc và vần bằng|Chỉ có vần chân gieo ở cuối câu bát trong mỗi khổ|Mỗi khổ dùng một vần duy nhất và luôn là vần trắc|Chỉ có vần trắc # Cách gieo vần phong phú tạo nhạc điệu.
Thể thơ này hợp để diễn tả điều gì?|Tâm trạng buồn thương, day dứt kéo dài|Không khí vui nhộn của ngày hội|Khí thế hào hùng khi ra trận|Mệnh lệnh # Vì thế các khúc ngâm hay dùng.
@ 9:Kim - Kiều | truyenky
“Truyện Kiều” còn có tên gọi nào?|Đoạn trường tân thanh|Lục Vân Tiên|Cung oán ngâm|Bích Câu kì ngộ # Nghĩa là “tiếng kêu mới đứt ruột”.
Truyện Kiều có bao nhiêu câu thơ?|3254|1000|2082|500 # Toàn tác phẩm là 3254 câu lục bát.
Cuộc gặp gỡ Kim – Kiều diễn ra vào dịp nào?|Tiết Thanh minh|Tết Nguyên đán|Tết Trung thu|Lễ Vu lan # Chị em Kiều đi tảo mộ, chơi xuân.
Tình cảm Kim – Kiều lúc mới gặp thế nào?|“Tình trong như đã, mặt ngoài còn e”|“Buồn trông cửa bể chiều hôm”|“Trăm năm trong cõi người ta”|Cãi vã # Câu thơ tả tình yêu chớm nở kín đáo, e lệ.
@ 9:Lục Vân Tiên | truyenky
Nguyễn Đình Chiểu thường được gọi là gì?|Đồ Chiểu|Tú Xương|Cống Quỳnh|Tố Như # Ông mù vẫn dạy học, bốc thuốc, viết thơ yêu nước.
Vân Tiên đánh cướp bằng vũ khí gì?|Cành cây bẻ bên đường|Gươm báu|Cung tên|Súng # “Bẻ cây làm gậy nhằm làng xông vô.”
Vân Tiên được ví với dũng tướng nào?|Triệu Tử Long|Quan Vũ|Trương Phi|Lưu Bị # “Khác nào Triệu Tử phá vòng Đương Dang.”
Câu thơ nào nêu lí tưởng của Vân Tiên?|“Nhớ câu kiến nghĩa bất vi / Làm người thế ấy cũng phi anh hùng”|“Đầu súng trăng treo”|“Buồn trông cửa bể chiều hôm”|“Ao thu lạnh lẽo nước trong veo” # Thấy việc nghĩa mà không làm thì không phải anh hùng.
Ngôn ngữ của truyện có đặc điểm gì?|Mộc mạc, đậm chất Nam Bộ|Toàn chữ Hán|Cầu kì, khó hiểu|Toàn lời thoại kịch # Tác phẩm dễ kể, dễ hát trong dân gian.
@ 9:Tự tình | duongluat
Bài thơ mở ra vào lúc nào?|Đêm khuya|Buổi sáng|Giữa trưa|Hoàng hôn # “Đêm khuya văng vẳng trống canh dồn.”
“Vầng trăng bóng xế khuyết chưa tròn” gợi điều gì?|Tuổi xuân qua mà hạnh phúc chưa trọn|Trời sắp sáng, một ngày mới bắt đầu|Đêm trăng đẹp để uống rượu, làm thơ|Đêm hội # Cảnh trăng cũng là cảnh ngộ người.
“Xiên ngang mặt đất, rêu từng đám” thể hiện tính cách nào?|Mạnh mẽ, không cam chịu|Yếu đuối|Thờ ơ|Hiền lành # Động từ mạnh và đảo ngữ gợi sức phản kháng.
“Mảnh tình san sẻ tí con con” nói về nỗi niềm gì?|Tình duyên ít ỏi, chia sẻ|Tình bạn lâu ngày xa cách|Nỗi nhớ cha mẹ ở quê|Tình quê # Thân phận làm lẽ, hạnh phúc không trọn.
@ 9:lầu Ngưng Bích | truyenky
“Ngưng Bích” là gì trong đoạn trích?|Tên cái lầu Kiều bị giam|Tên người|Tên con sông|Tên bản đàn # Tú Bà giam lỏng Kiều ở đó.
Kiều nhớ ai trước?|Kim Trọng|Cha mẹ|Thúy Vân|Tú Bà # Nàng nhớ người yêu rồi nhớ cha mẹ, hợp với tâm lí lúc đó.
“Hoa trôi man mác biết là về đâu” gợi điều gì?|Thân phận trôi dạt vô định|Mùa hoa nở|Lễ hội|Cảnh chợ hoa # Cảnh nào cũng nhuốm tâm trạng.
Điển cố “sân Lai”, “gốc tử” nói về tình cảm nào?|Lòng hiếu thảo với cha mẹ|Nỗi nhớ người yêu ở xa|Tình chị em gắn bó|Tình chị em # Kiều lo cha mẹ già không ai chăm sóc.
@ 9:một bi kịch | nghiluan
Theo hướng phân tích của bài, vì sao Vũ Nương đáng thương?|Có mọi phẩm chất tốt mà không được hạnh phúc|Nàng sinh ra trong một gia đình quá nghèo khó|Nàng đã phạm lỗi và không được tha thứ|Nàng ít học # Nghịch lí ấy làm nên bi kịch.
Để bài phân tích truyện thuyết phục, cần gì?|Dẫn chi tiết của truyện rồi lí giải|Kể lại thật đầy đủ từng sự việc|Khen tác phẩm bằng nhiều từ hoa mĩ|Đoán ý tác giả # Bằng chứng lấy từ văn bản.
@ 9:Thằng quỷ nhỏ | nghiluan
Phẩm chất nào cần có ở tác phẩm viết cho thiếu nhi?|Hiểu và tôn trọng thế giới của trẻ|Nhiều chữ khó|Chỉ răn dạy khô khan|Thật dài # Nhà văn đối thoại với trẻ em như người bạn.
Tác giả bài viết lấy bằng chứng chủ yếu từ đâu?|Truyện “Thằng quỷ nhỏ”|Truyện Kiều|Báo chí|Thơ Đường # Đi từ một tác phẩm để bàn vấn đề rộng hơn.
@ 9:Rô-mê-ô | kich
Hai dòng họ thù nhau là gì?|Môn-ta-ghiu và Ca-piu-lét|Kim và Vương|Lê và Trịnh|Oát-xơn và Hôm # Rô-mê-ô họ Môn-ta-ghiu, Giu-li-ét họ Ca-piu-lét.
Câu chuyện diễn ra ở thành phố nào?|Vê-rô-na (Ý)|Luân Đôn|Pa-ri|Rô-ma # Vê-rô-na ngày nay vẫn có “ban công Giu-li-ét”.
Trong cảnh đêm trăng, Rô-mê-ô ví Giu-li-ét với gì?|Mặt trời|Ngọn nến|Đám mây|Dòng sông # “Nàng Giu-li-ét là mặt trời!”
Kết cục của hai người yêu nhau có ý nghĩa gì?|Cái chết của họ xóa bỏ hận thù|Cổ vũ trả thù|Khuyên đừng yêu|Gây cười # Tình yêu chiến thắng thù hận dù phải trả giá.
@ 9:Lơ Xít | kich
Rô-đri-gơ phải lựa chọn giữa điều gì?|Trả thù cho cha và tình yêu với Si-men|Tiền và quyền|Ở và đi|Sống giàu hay nghèo # Đây là xung đột của bi kịch cổ điển.
Coóc-nây là nhà viết kịch nước nào?|Pháp|Tây Ban Nha|Anh|Đức # Truyện lấy bối cảnh Tây Ban Nha nhưng tác giả là người Pháp.
Xung đột trong bi kịch là gì?|Mâu thuẫn gay gắt, khó hòa giải|Lời khuyên nhủ nhẹ nhàng, chân tình|Cảnh nhân vật gặp lại người thân|Tên các hồi # Xung đột đẩy nhân vật vào lựa chọn đau đớn.
@ 9:làn nước | truyen
Người kể chuyện trong “Bí ẩn của làn nước” xưng là gì?|Tôi|Ông ấy|Chúng ta|Anh # Ngôi thứ nhất giúp bộc lộ nỗi đau thầm kín.
Khi vợ sinh con thì chuyện gì xảy ra?|Đê vỡ, lũ tràn về|Trời hạn|Nhà cháy|Chiến tranh kết thúc # Trong đêm lũ, anh mất cả vợ và con ruột.
Đứa bé anh cứu và nuôi thật ra là ai?|Con của người khác|Con ruột anh|Em gái anh|Cháu anh # Anh giữ bí mật ấy với con, chỉ dòng nước biết.
@ 9:Ba chàng sinh viên | trinhtham
Vụ việc cần điều tra trong truyện là gì?|Đề thi bị xem trộm trước giờ thi|Một sinh viên mất tích trong đêm|Bức tranh quý trong trường bị mất|Nhà cháy # Ba sinh viên sống cùng tòa nhà bị nghi ngờ.
Bạn đồng hành của Sơ-lốc Hôm là ai?|Bác sĩ Oát-xơn|Giáo sư A-rôn-nắc|Thám tử Poa-rô|Nét Len # Oát-xơn thường là người kể chuyện.
Hôm tìm ra thủ phạm nhờ đâu?|Dấu vết tại phòng và suy luận|Lời khai nhận của người gác cổng|Giấc mơ báo trước của bác sĩ|Tra tấn # Mẩu đất sét, vết xước… trở thành manh mối.
@ 9:đồng sáu xu | trinhtham
A-ga-tha Crít-xti được mệnh danh là gì?|Nữ hoàng truyện trinh thám|Bà chúa thơ Nôm|Vua hài kịch|Ông tổ khoa học viễn tưởng # Bà là nhà văn Anh, tác giả của thám tử Poa-rô.
Bài đồng dao trong nhan đề đóng vai trò gì?|Gợi ý giúp phá án|Trang trí|Ru trẻ ngủ|Mở đầu lễ hội # Một câu hát quen thuộc gợi mở manh mối.
@ 9:Phạm Xuân Ẩn | thongtin
Tính chính xác của văn bản viết về Phạm Xuân Ẩn thể hiện ở đâu?|Nhân vật, sự kiện, mốc thời gian có thật|Lời khen của người viết với nhân vật|Những đoạn tả cảnh giàu cảm xúc|Lời thoại bịa # Đây là văn bản viết về người thật.
Nhan đề “tên người như cuộc đời” gợi ý từ chữ nào?|Chữ “Ẩn” – kín đáo, giấu mình|Chữ “Xuân” – trẻ trung, tươi mới|Chữ “Phạm” – họ của nhân vật|Chữ “người” # Cái tên hợp với cuộc đời tình báo thầm lặng.
@ 9:Tiếng Việt | tho
Trong bài, tiếng Việt gắn với hình ảnh nào?|Tiếng mẹ gọi, tiếng ru, cánh đồng|Tiếng còi tàu, phố đông, đèn màu|Tiếng máy cày, công trường, nhà cao|Trận bóng # Tiếng nói hiện lên từ những điều thân thuộc nhất.
“Ôi tiếng Việt như đất cày, như lụa” dùng biện pháp nào?|So sánh|Nói giảm|Hoán dụ|Chơi chữ # Tiếng Việt vừa mộc mạc vừa mềm mại, óng ả.
Lưu Quang Vũ còn nổi tiếng ở lĩnh vực nào?|Viết kịch|Hội họa|Điêu khắc|Thể thao # Ông là nhà thơ và nhà viết kịch.
@ 9:Mưa xuân | tho
Bài thơ là lời kể của ai?|Cô gái dệt vải|Người mẹ|Chàng trai|Ông lái đò # “Em là con gái trong khung cửi.”
Mưa xuân cuối bài mang tâm trạng gì?|Buồn, lỡ làng|Rộn ràng|Giận dữ|Tự hào # Người hẹn không tới, mưa cũng ngại bay.
Chất “chân quê” thể hiện qua những gì?|Khung cửi, hội chèo, con đê|Nhà cao tầng|Tàu điện|Rạp chiếu phim # Hình ảnh, lời thơ gần với ca dao.
@ 9:Vội vàng | nghiluan
Mở đầu “Vội vàng”, nhà thơ muốn làm gì?|Tắt nắng đi, buộc gió lại|Đi thật xa|Ngủ một giấc|Trồng cây # Ước muốn táo bạo để giữ hương sắc cuộc đời.
“Tháng giêng ngon như một cặp môi gần” dùng biện pháp nào?|So sánh|Nói giảm|Hoán dụ|Liệt kê # Lấy vẻ đẹp con người làm chuẩn mực cho thiên nhiên.
“Luận đề” của bài thơ, theo người viết, được hiểu là gì?|Tư tưởng chính bài thơ muốn khẳng định|Bố cục và số câu của từng đoạn thơ|Hoàn cảnh nhà thơ viết bài thơ|Tên tập thơ # Xuân Diệu dùng thơ để bày tỏ một quan niệm sống.
@ 9:thế giới hòa bình | nghiluan
Mác-két là nhà văn nước nào?|Cô-lôm-bi-a|Tây Ban Nha|Pháp|Mê-hi-cô # Ông nhận giải Nô-ben Văn học năm 1982.
Hình ảnh “thanh gươm Đa-mô-clét” chỉ điều gì?|Mối nguy hiểm treo sẵn trên đầu|Báu vật được nhiều người tìm kiếm|Sức mạnh của người chiến thắng|Lòng dũng cảm # Vũ khí hạt nhân đe dọa cả loài người.
Tác giả so sánh chi phí vũ khí với chi phí cho y tế, giáo dục để làm gì?|Làm rõ sự phi lí, tốn kém của chạy đua vũ trang|Cho thấy vũ khí hiện đại ngày càng rẻ hơn trước|Giúp người đọc tập tính toán với các số lớn|Ca ngợi vũ khí # So sánh bằng số liệu tạo sức thuyết phục.
@ 9:Biến đổi khí hậu | nghiluan
Bài phát biểu này của ai?|An-tô-ni-ô Gu-tê-rét|Mác-két|Xi-át-tơn|Phan Bội Châu # Ông là Tổng thư ký Liên hợp quốc.
Bài phát biểu hướng tới ai?|Các nhà lãnh đạo và mọi người trên thế giới|Riêng những người dân sống ở vùng ven biển|Các bạn học sinh trong một buổi chào cờ|Các cầu thủ # Vấn đề toàn cầu cần hành động chung.
Việc nào góp phần giảm khí thải nhà kính?|Dùng năng lượng sạch, trồng cây|Đốt rác|Phá rừng|Dùng nhiều than đá # Cần cắt giảm nhiên liệu hóa thạch.
@ 9:chúc tết thanh niên | tho
Nhà thơ mượn dịp nào để kêu gọi thanh niên?|Tết Nguyên đán|Tết Trung thu|Ngày khai trường|Ngày cưới # Lời chúc Tết trở thành lời thức tỉnh.
Phan Bội Châu là ai?|Nhà yêu nước, nhà cách mạng đầu thế kỉ XX|Nhà viết kịch nổi tiếng sau năm 1945|Vị tướng nhà Trần đánh quân Nguyên|Nhà địa lí # Ông khởi xướng phong trào Đông Du.
Giọng điệu bài thơ là gì?|Thiết tha, sôi sục|Hài hước|Lạnh nhạt|Ru êm # “Dậy! Dậy! Dậy!” là lời gọi dồn dập.
@ 9:Yên Tử | ki
Trần Nhân Tông sáng lập thiền phái nào?|Trúc Lâm Yên Tử|Tào Động|Tì-ni-đa-lưu-chi|Lâm Tế # Thiền phái mang đậm bản sắc Việt Nam.
Trong bài, cảnh Yên Tử hiện lên thế nào?|Hùng vĩ, linh thiêng|Hoang vắng, buồn tẻ|Ồn ào, chật chội|Hiện đại # Núi non gắn với lịch sử và tâm linh.
@ 9:cây cảnh | thongtin
Hoa mai là hoa Tết đặc trưng của vùng nào?|Miền Nam|Tây Bắc|Đồng bằng Bắc Bộ|Hà Nội # Miền Bắc chuộng hoa đào.
Chơi hoa, cây cảnh thể hiện điều gì ở con người?|Yêu cái đẹp, gửi gắm nhân cách|Thích khoe giàu|Lười làm|Ghét thiên nhiên # Cây uốn thế, hoa theo mùa đều mang ý nghĩa riêng.
Bộ “tứ quý” trong tranh, cây cảnh thường chỉ gì?|Bốn mùa: tùng, cúc, trúc, mai|Bốn con vật: long, lân, quy, phụng|Bốn phương: đông, tây, nam, bắc|Bốn vị vua # Mỗi loài tượng trưng cho một mùa.
@ 9:Tình sông núi | tho
Trong bài thơ, tình yêu đất nước gắn với gì?|Những địa danh, sản vật, con người lao động|Những trận đánh lớn và tên các vị tướng|Những đô thị sầm uất, hiện đại|Máy móc # Tình yêu nước bắt đầu từ những điều cụ thể.
Bài thơ được viết theo thể nào?|Tự do|Lục bát|Đường luật|Song thất lục bát # Câu thơ dài ngắn phóng khoáng.
@ 9:Ngọc nữ về tay chân chủ | truyenky
Truyện “Ngọc nữ về tay chân chủ” thuộc thể loại nào?|Truyện truyền kì|Truyện trinh thám|Hài kịch|Thơ Nôm # Truyện có nhân vật, chi tiết kì ảo.
@ 9:người cung nữ | tho
“Cung oán ngâm” là tác phẩm của ai?|Nguyễn Gia Thiều|Nguyễn Du|Đặng Trần Côn|Nguyễn Đình Chiểu # Khúc ngâm viết bằng chữ Nôm.
“Cung oán ngâm” viết theo thể thơ nào?|Song thất lục bát|Lục bát|Đường luật|Tự do # Cùng thể với bản diễn Nôm Chinh phụ ngâm.
Tác phẩm nói về nỗi khổ của ai?|Người cung nữ bị vua bỏ quên|Người lính|Người nông dân|Học trò thi trượt # Khát vọng hạnh phúc bị chế độ cung tần vùi dập.
@ 9:Hoàng Hạc lâu | nghiluan
Bài thơ tiễn Mạnh Hạo Nhiên là của ai?|Lý Bạch|Đỗ Phủ|Thôi Hiệu|Bạch Cư Dị # Lý Bạch là “thi tiên” đời Đường.
Hình ảnh cuối bài thơ là gì?|Cánh buồm khuất dần, chỉ còn dòng sông|Ngôi lầu cao phủ đầy tuyết trắng|Hai người bạn nâng chén rượu tiễn|Đám cưới # Người tiễn đứng nhìn mãi, tình bạn sâu nặng không nói thành lời.
@ 9:Âm mưu và tình yêu | kich
Tác giả “Âm mưu và tình yêu” là ai?|Si-le|Sếch-xpia|Coóc-nây|Mô-li-e # Si-le là nhà thơ, nhà viết kịch lớn của Đức.
Vở kịch thuộc thể loại nào?|Bi kịch|Hài kịch|Truyện cười|Du kí # Tình yêu trong sáng bị âm mưu, đẳng cấp hủy hoại.
@ 9:Chuẩn bị hành trang | nghiluan
Theo Vũ Khoan, hành trang quan trọng nhất khi bước vào thời đại mới là gì?|Bản thân con người|Tiền bạc|Máy móc|Quần áo # Con người là động lực phát triển của lịch sử.
Điểm mạnh của người Việt được nêu là gì?|Thông minh, nhạy bén với cái mới|Giàu tài nguyên|Đông dân|Thích du lịch # Điểm yếu là kiến thức cơ bản, thực hành và thói quen tỉ mỉ.
@ 9:Hoàng thành Thăng Long | thongtin
Khu Trung tâm Hoàng thành Thăng Long được UNESCO công nhận là Di sản Văn hóa Thế giới năm nào?|2010|1993|2003|2020 # Đúng dịp kỉ niệm 1000 năm Thăng Long – Hà Nội.
Di tích nào thuộc Hoàng thành Thăng Long?|Đoan Môn, điện Kính Thiên|Ngọ Môn|Tháp Chàm|Địa đạo Củ Chi # Ngọ Môn ở Kinh thành Huế.`);
})();

/* PandaSchool – BÀI ĐỌC HIỂU THÊM cho Tiếng Việt lớp 3, 5 (22/12/2026). Đoạn văn, câu hỏi, lời giải do PandaSchool tự viết.
   Nối vào RD của tiengviet.js: 1 đoạn = {t, qs: [[câu hỏi, đáp án, [3 đáp án sai], lời giải]]}.
   Cú pháp ADD: dòng đầu là đoạn văn; mỗi dòng sau: câu hỏi = đáp án | sai | sai | sai >> lời giải.
   Cuối file: lời giải cho các đoạn có sẵn (EX), và exOf() tự trích câu trong bài làm lời giải cho lớp 2, 4. */
'use strict';
(() => {
  const RD = window.TV_DEBUG.RD;
  const OLD = {}; for (const g of [3, 5]) for (const th in RD[g]) OLD[g + th] = RD[g][th].slice();
  const ADD = (g, th, src) => src.trim().split(/\n\s*\n/).forEach(b => {
    const [t, ...ls] = b.trim().split('\n').map(x => x.trim());
    RD[g][th].push({ t, qs: ls.map(l => { const [a, ex] = l.split(' >> '), i = a.indexOf(' = '), [c, ...w] = a.slice(i + 3).split(' | '); return [a.slice(0, i), c, w, ex]; }) });
  });

  /* ================= LỚP 3 ================= */
  ADD(3, 'traiNghiem', `
Hè năm ngoái, Vy được về quê đúng mùa gặt. Sáng sớm, bác Hai cho Vy ra đồng cùng. Vy đội chiếc nón rộng, đi sau bác nhặt những bông lúa rơi. Nắng lên cao, mồ hôi ướt cả lưng áo, Vy mới biết làm ra hạt gạo vất vả thế nào. Trưa về, cả nhà ăn cơm gạo mới thơm phức. Vy ăn hết sạch bát cơm, không để rơi một hạt nào.
Vy về quê vào dịp nào? = Đúng mùa gặt | Dịp Tết | Mùa trồng khoai | Ngày hội làng >> Câu đầu bài cho biết: “Vy được về quê đúng mùa gặt.”
Ra đồng, Vy làm việc gì? = Nhặt những bông lúa rơi | Gặt lúa cùng bác | Thả diều | Bắt cua >> Bài viết: Vy “đi sau bác nhặt những bông lúa rơi”. Người gặt lúa là bác Hai chứ không phải Vy.
Vì sao Vy ăn hết sạch bát cơm, không để rơi hạt nào? = Vì Vy hiểu làm ra hạt gạo rất vất vả | Vì Vy sợ bị bác mắng | Vì bát cơm rất ít | Vì Vy vội đi chơi >> Khi mồ hôi ướt lưng áo, Vy “mới biết làm ra hạt gạo vất vả thế nào”, nên Vy quý từng hạt cơm.
Từ nào chỉ hoạt động? = nhặt | nón | bông lúa | thơm phức >> “nhặt” là việc Vy làm. “nón”, “bông lúa” chỉ sự vật; “thơm phức” chỉ đặc điểm.
Bữa cơm trưa được nấu bằng gì? = Gạo mới | Gạo nếp | Ngô non | Khoai lang >> Trong bài có câu: “Trưa về, cả nhà ăn cơm gạo mới thơm phức.”

Chủ nhật, mẹ cho Khang tự nấu cơm. Khang vo gạo, đổ nước rồi bấm nút nồi cơm điện. Cậu ngồi chờ mãi mà không thấy hơi nước bốc lên. Thì ra Khang quên cắm điện! Khang cắm lại, nửa giờ sau, nồi cơm chín. Cơm hơi nhão vì nhiều nước nhưng bố vẫn khen: “Bữa cơm đầu tay của con trai bố ngon lắm!”. Khang cười tít mắt, tự nhủ lần sau sẽ đong nước cẩn thận hơn.
Khang tự làm món gì? = Nấu cơm | Rán trứng | Luộc rau | Làm bánh >> Câu đầu viết: “mẹ cho Khang tự nấu cơm”.
Vì sao chờ mãi mà nồi cơm không bốc hơi? = Vì Khang quên cắm điện | Vì nồi cơm bị hỏng | Vì Khang quên cho gạo | Vì nhà mất điện >> Bài viết: “Thì ra Khang quên cắm điện!”. Cắm lại thì cơm chín nên nồi không hỏng, nhà không mất điện.
Cơm hơi nhão là do đâu? = Do cho nhiều nước | Do ít gạo quá | Do nấu quá lâu | Do quên đậy nắp >> Trong bài có câu: “Cơm hơi nhão vì nhiều nước”. Từ “vì” báo cho em biết nguyên nhân.
Câu nói của bố cho thấy điều gì? = Bố vui và động viên Khang | Bố chê cơm nhão | Bố muốn tự nấu lại | Bố không thích ăn cơm >> Cơm nhão mà bố vẫn khen ngon, vì bố vui khi con biết làm việc nhà và muốn động viên con.
Khang rút ra điều gì cho lần sau? = Đong nước cẩn thận hơn | Không nấu cơm nữa | Nhờ mẹ nấu giúp | Nấu thật nhiều cơm >> Câu cuối: Khang “tự nhủ lần sau sẽ đong nước cẩn thận hơn”.

Tớ là Bình. Hôm qua, tớ được đi tàu hỏa lần đầu tiên. Tàu dài lắm, có tới mười hai toa. Tớ ngồi cạnh cửa sổ, nhìn cây cối và nhà cửa chạy lùi về phía sau. Đến một đoạn, trong toa bỗng tối om, tớ giật mình nắm chặt tay chị. Chị bảo tàu đang chui qua hầm. Một lát sau, trời lại sáng bừng, trước mắt tớ là biển xanh lấp lánh. Tớ reo lên thật to. Tớ sẽ kể chuyến đi này cho cả lớp nghe.
Người kể chuyện trong bài là ai? = Bình | Chị của Bình | Bác lái tàu | Cô giáo >> Câu đầu tiên bạn nhỏ tự giới thiệu: “Tớ là Bình.”
Vì sao trong toa bỗng tối om? = Vì tàu chui qua hầm | Vì trời đã tối | Vì đèn bị hỏng | Vì trời sắp mưa >> Chị giải thích cho Bình: “tàu đang chui qua hầm”.
Ra khỏi hầm, Bình nhìn thấy gì? = Biển xanh lấp lánh | Cánh đồng lúa | Thành phố đông vui | Rừng cây rậm >> Trong bài có câu: “trước mắt tớ là biển xanh lấp lánh”.
Khi toa tàu tối om, Bình cảm thấy thế nào? = Hơi sợ | Buồn ngủ | Tức giận | Chán nản >> Bình “giật mình nắm chặt tay chị”: đó là việc làm của người đang sợ.
Từ nào chỉ sự vật? = cửa sổ | sáng bừng | reo | lấp lánh >> “cửa sổ” là tên một vật. “reo” chỉ hoạt động; “sáng bừng”, “lấp lánh” chỉ đặc điểm.`);

  ADD(3, 'truong', `
Giờ kiểm tra Toán, Hải mở hộp bút ra thì thấy bút đã hết mực. Hải lo lắng nhìn quanh. Bạn Thảo ngồi bên cạnh khẽ đặt sang bàn Hải một chiếc bút xanh. Hết giờ, Hải trả bút và nói lời cảm ơn. Thảo cười: “Có gì đâu, hôm trước cậu cũng che ô cho tớ mà!”. Từ hôm đó, trong hộp bút của Hải lúc nào cũng có hai chiếc bút. Một chiếc để dùng, một chiếc để cho bạn mượn khi cần.
Chuyện gì xảy ra với Hải trong giờ kiểm tra? = Bút hết mực | Quên mang vở | Đến lớp muộn | Bị đau bụng >> Câu đầu cho biết Hải mở hộp bút ra “thì thấy bút đã hết mực”.
Ai cho Hải mượn bút? = Bạn Thảo | Cô giáo | Bạn lớp trưởng | Bạn ngồi bàn trên >> Bài viết: “Bạn Thảo ngồi bên cạnh khẽ đặt sang bàn Hải một chiếc bút xanh.”
Trước đó Hải đã giúp Thảo việc gì? = Che ô cho Thảo | Cho Thảo mượn bút | Giảng bài cho Thảo | Xách cặp cho Thảo >> Thảo nói: “hôm trước cậu cũng che ô cho tớ mà!”.
Vì sao hộp bút của Hải lúc nào cũng có hai chiếc bút? = Để có thêm một chiếc cho bạn mượn khi cần | Để khoe với các bạn | Vì mẹ mua thừa một chiếc | Vì bút của Hải hay bị mất >> Câu cuối giải thích: “Một chiếc để dùng, một chiếc để cho bạn mượn khi cần.”
Câu chuyện khen ngợi điều gì? = Bạn bè biết giúp đỡ nhau | Học sinh giữ bút đẹp | Bạn nhỏ học giỏi Toán | Bạn nhỏ biết tiết kiệm tiền >> Hải che ô cho Thảo, Thảo cho Hải mượn bút: hai bạn đều biết quan tâm, giúp đỡ nhau.

Nhà Pao ở lưng chừng núi. Muốn đến trường, Pao phải đi qua một rừng trúc, lội một con suối nhỏ rồi leo một con dốc dài. Mùa đông, sương phủ dày đến nỗi đi gần nhau mới thấy mặt. Các bạn trong bản nắm tay nhau thành một hàng, vừa đi vừa hát cho đỡ lạnh. Đến cổng trường, thầy giáo đã nhóm sẵn một bếp lửa hồng. Pao hơ đôi tay lạnh cóng, thấy ấm cả trong lòng. Đường xa thật đấy, nhưng Pao chưa nghỉ học một buổi nào.
Nhà Pao ở đâu? = Lưng chừng núi | Ven biển | Giữa cánh đồng | Cạnh cổng trường >> Câu đầu tiên của bài: “Nhà Pao ở lưng chừng núi.”
Trên đường đến trường, Pao <b>không</b> đi qua nơi nào? = Một cây cầu dài | Một rừng trúc | Một con suối nhỏ | Một con dốc >> Bài kể ba nơi: rừng trúc, con suối nhỏ, con dốc dài. Không có cây cầu nào.
Các bạn làm gì cho đỡ lạnh? = Nắm tay nhau, vừa đi vừa hát | Chạy thật nhanh về nhà | Đốt lửa giữa đường | Trùm chăn kín người >> Trong bài có câu: “nắm tay nhau thành một hàng, vừa đi vừa hát cho đỡ lạnh”.
Thầy giáo làm gì để đón các bạn? = Nhóm sẵn một bếp lửa hồng | Nấu một nồi cháo | Đánh trống thật to | Mang ô ra suối >> Bài viết: “thầy giáo đã nhóm sẵn một bếp lửa hồng”.
Câu cuối bài cho thấy Pao là người thế nào? = Chăm chỉ, ham học | Nhút nhát | Hay quên | Thích đi chơi xa >> Đường xa, trời lạnh mà Pao “chưa nghỉ học một buổi nào”, chứng tỏ bạn rất chăm và ham học.

Giữa sân trường em có một cây bàng già. Thân cây to đến mức ba bạn ôm mới xuể. Mùa hè, tán lá xòe rộng, che mát cả một góc sân. Mùa đông, lá chuyển sang màu đỏ rồi rụng đầy gốc. Chúng em nhặt những chiếc lá đẹp nhất, ép vào vở làm kỉ niệm. Hôm bão về, một cành bàng bị gãy, cả lớp ai cũng xót. Thầy hiệu trưởng lấy gỗ chống cho cây đứng vững. Mùa xuân năm sau, từ chỗ gãy lại bật ra những mầm xanh bé xíu.
Thân cây bàng to thế nào? = Ba bạn ôm mới xuể | Một bạn ôm vừa đủ | Bằng cột cờ | Bằng cái bàn học >> Trong bài có câu: “Thân cây to đến mức ba bạn ôm mới xuể.”
Mùa đông, lá bàng có màu gì? = Đỏ | Xanh | Trắng | Tím >> Bài viết: “Mùa đông, lá chuyển sang màu đỏ rồi rụng đầy gốc.”
Thầy hiệu trưởng làm gì sau cơn bão? = Lấy gỗ chống cho cây đứng vững | Chặt bỏ cây bàng | Trồng một cây khác | Quét lá rụng >> Sau khi cành bàng gãy, thầy “lấy gỗ chống cho cây đứng vững”.
Từ “xót” trong câu “cả lớp ai cũng xót” cho thấy điều gì? = Các bạn thương cây bàng | Các bạn sợ cây đổ | Các bạn bị đau tay | Các bạn muốn về nhà >> “Xót” là thương, thấy đau lòng. Các bạn yêu cây nên thấy cành gãy thì xót.
Từ nào chỉ đặc điểm? = già | ôm | nhặt | cành bàng >> “già” là đặc điểm của cây bàng. “ôm”, “nhặt” chỉ hoạt động; “cành bàng” chỉ sự vật.`);

  ADD(3, 'giadinh', `
Sắp đến sinh nhật mẹ, hai anh em Tùng bàn nhau tặng mẹ một món quà. Anh Tùng muốn mua một bông hoa, nhưng tiền tiết kiệm không đủ. Em Ly nghĩ ra cách làm một “phiếu giúp mẹ”. Hai anh em cắt giấy màu, viết lên từng tờ: “Rửa bát”, “Quét nhà”, “Đấm lưng cho mẹ”. Tối hôm ấy, mẹ mở hộp quà, đọc từng tờ phiếu rồi ôm hai con vào lòng. Mẹ nói đây là món quà mẹ thích nhất. Ngay lập tức, mẹ dùng tờ phiếu “Đấm lưng cho mẹ”.
Hai anh em chuẩn bị quà nhân dịp gì? = Sinh nhật mẹ | Ngày Tết | Sinh nhật Ly | Ngày khai giảng >> Câu đầu cho biết: “Sắp đến sinh nhật mẹ, hai anh em Tùng bàn nhau tặng mẹ một món quà.”
Vì sao hai anh em không mua hoa? = Vì tiền tiết kiệm không đủ | Vì mẹ không thích hoa | Vì cửa hàng đóng cửa | Vì hoa đã héo >> Bài viết: “tiền tiết kiệm không đủ”.
Ai nghĩ ra cách làm “phiếu giúp mẹ”? = Em Ly | Anh Tùng | Bố | Mẹ >> Trong bài có câu: “Em Ly nghĩ ra cách làm một “phiếu giúp mẹ”.”
Mẹ dùng tờ phiếu nào đầu tiên? = Đấm lưng cho mẹ | Rửa bát | Quét nhà | Nấu cơm >> Câu cuối: “Ngay lập tức, mẹ dùng tờ phiếu “Đấm lưng cho mẹ”.”
Vì sao mẹ nói đây là món quà mẹ thích nhất? = Vì quà thể hiện tình yêu thương của các con | Vì quà rất đắt tiền | Vì hộp quà to nhất | Vì mẹ thích giấy màu >> Món quà không mất nhiều tiền nhưng cho thấy hai con biết thương và muốn giúp mẹ.

Bé Bông nhà em mới mười một tháng tuổi. Hôm nay, Bông bắt đầu tập đi. Bố ngồi một đầu chiếu, mẹ ngồi đầu kia. Bông buông tay mẹ, chập chững bước một bước, hai bước rồi ngồi phịch xuống. Cả nhà nín thở. Bông không khóc mà chống tay đứng dậy, bước tiếp về phía bố. Khi Bông ngã vào lòng bố, cả nhà vỗ tay reo hò. Bông cũng vỗ tay theo, cười khoe hai chiếc răng sữa. Em vội lấy sổ ghi lại: “Ngày Bông biết đi”.
Bé Bông bao nhiêu tháng tuổi? = Mười một tháng | Chín tháng | Mười tháng | Mười hai tháng >> Câu đầu bài viết: “Bé Bông nhà em mới mười một tháng tuổi.”
Khi ngồi phịch xuống, Bông làm gì? = Chống tay đứng dậy, bước tiếp | Khóc òa lên | Bò về phía mẹ | Ngồi yên một chỗ >> Bài viết: “Bông không khóc mà chống tay đứng dậy, bước tiếp về phía bố.”
Từ “chập chững” tả dáng đi thế nào? = Chưa vững, dễ ngã | Nhanh và khỏe | Nhẹ và êm | Chậm vì mệt >> “Chập chững” dùng cho em bé mới tập đi, bước còn chưa vững.
“Cả nhà nín thở” vì sao? = Vì hồi hộp dõi theo Bông | Vì trong nhà có khói | Vì sợ Bông thức giấc | Vì đang chơi trốn tìm >> Mọi người chăm chú, hồi hộp chờ xem Bông có đứng dậy bước tiếp được không.
Bạn nhỏ ghi gì vào sổ? = Ngày Bông biết đi | Ngày Bông mọc răng | Ngày Bông biết nói | Sinh nhật Bông >> Câu cuối: “Em vội lấy sổ ghi lại: “Ngày Bông biết đi”.”

Mùa đông đến, bà nội lấy len ra đan áo cho Quân. Mắt bà đã kém nên bà đan rất chậm. Tối nào Quân cũng ngồi bên cạnh, xâu kim và nhặt cuộn len giúp bà. Hai bà cháu vừa làm vừa trò chuyện. Khi chiếc áo xong, Quân mặc thử thì thấy một bên tay áo dài hơn bên kia. Bà định tháo ra đan lại. Quân giữ chặt áo: “Cháu thích thế này, bà ạ. Tay dài để cháu ủ ấm tay bà!”. Bà cười, nếp nhăn nơi khóe mắt như những tia nắng nhỏ.
Bà nội đan gì cho Quân? = Áo len | Khăn len | Mũ len | Găng tay >> Câu đầu bài: “bà nội lấy len ra đan áo cho Quân”.
Vì sao bà đan rất chậm? = Vì mắt bà đã kém | Vì bà không thích đan | Vì Quân làm rối len | Vì thiếu len >> Trong bài có câu: “Mắt bà đã kém nên bà đan rất chậm.”
Chiếc áo có điểm gì đặc biệt? = Một bên tay áo dài hơn | Có hai màu len | Rộng quá | Thiếu một chiếc cúc >> Quân mặc thử “thì thấy một bên tay áo dài hơn bên kia”.
Vì sao Quân không để bà tháo áo ra đan lại? = Vì Quân thương bà, không muốn bà vất vả | Vì Quân đang vội đi học | Vì Quân không thích áo mới | Vì bà hết len >> Mắt bà kém, đan lại sẽ rất mệt. Quân nói vui để bà yên lòng, đó là cách Quân thương bà.
Nếp nhăn nơi khóe mắt bà được so sánh với gì? = Những tia nắng nhỏ | Những sợi len | Những cánh hoa | Những vì sao >> Câu cuối có từ “như”: “nếp nhăn nơi khóe mắt như những tia nắng nhỏ”.`);

  ADD(3, 'congdong', `
Con ngõ nhà Nhi tối nào cũng tối om vì bóng đèn đầu ngõ bị cháy. Bác Lâm thợ điện liền mang thang ra thay bóng mới. Anh Phúc giữ thang, Nhi soi đèn pin giúp bác. Bóng đèn bật sáng, cả ngõ reo vui. Bác Lâm không lấy tiền công. Bác bảo: “Ngõ sáng thì ai đi về cũng an toàn, bác vui rồi!”. Hôm sau, mẹ Nhi mang biếu bác mấy quả bưởi chín trong vườn.
Vì sao con ngõ tối om? = Vì bóng đèn bị cháy | Vì cây che kín | Vì cả phố mất điện | Vì ngõ quá dài >> Câu đầu giải thích: “vì bóng đèn đầu ngõ bị cháy”.
Nhi giúp bác Lâm việc gì? = Soi đèn pin | Giữ thang | Mua bóng đèn | Thay bóng đèn >> Bài viết: “Anh Phúc giữ thang, Nhi soi đèn pin giúp bác.” Giữ thang là việc của anh Phúc.
Vì sao bác Lâm vui? = Vì mọi người đi về an toàn | Vì bác được trả nhiều tiền | Vì bác được ăn bưởi | Vì bác được nghỉ sớm >> Bác nói: “Ngõ sáng thì ai đi về cũng an toàn, bác vui rồi!”.
Mẹ Nhi biếu bưởi để làm gì? = Để cảm ơn bác Lâm | Để nhờ bác bán giúp | Để đổi lấy bóng đèn | Để mời bác thay thêm đèn >> Bác Lâm giúp cả ngõ mà không lấy tiền công, nên mẹ Nhi biếu bưởi thay lời cảm ơn.
Từ trái nghĩa với “tối” trong câu “Con ngõ tối om” là: = sáng | đen | muộn | vắng >> “tối” là không có ánh sáng, trái nghĩa với “sáng”.

Mùa đông, trường của Dũng phát động phong trào “Áo ấm tặng bạn”. Dũng mở tủ, chọn chiếc áo khoác xanh còn mới. Em trai Dũng hỏi: “Sao anh không tặng chiếc áo cũ bị sờn kia?”. Dũng đáp: “Mình tặng bạn thứ mình thích thì bạn mới vui chứ!”. Dũng còn viết một tấm thiệp nhỏ bỏ vào túi áo. Hai tuần sau, Dũng nhận được bức thư của một bạn ở vùng cao. Trong thư, bạn viết: “Áo của cậu ấm lắm. Tớ mặc đi học mỗi ngày.”.
Trường của Dũng phát động phong trào gì? = Áo ấm tặng bạn | Nuôi heo đất | Đọc sách mỗi ngày | Trồng cây xanh >> Tên phong trào nằm trong dấu ngoặc kép ở câu đầu: “Áo ấm tặng bạn”.
Dũng chọn chiếc áo nào để tặng? = Chiếc áo khoác xanh còn mới | Chiếc áo cũ bị sờn | Chiếc áo len đỏ | Chiếc áo của em trai >> Bài viết: Dũng “chọn chiếc áo khoác xanh còn mới”. Áo cũ bị sờn là chiếc em trai nhắc tới.
Vì sao Dũng không tặng chiếc áo cũ? = Vì muốn bạn nhận quà được vui | Vì áo cũ đã mất | Vì em trai muốn mặc | Vì mẹ không cho >> Dũng nói: “Mình tặng bạn thứ mình thích thì bạn mới vui chứ!”.
Dũng bỏ gì vào túi áo? = Một tấm thiệp nhỏ | Một chiếc kẹo | Một ít tiền | Một đôi tất >> Trong bài có câu: “Dũng còn viết một tấm thiệp nhỏ bỏ vào túi áo.”
Bức thư của bạn vùng cao cho biết điều gì? = Bạn rất thích chiếc áo | Áo bị chật | Bạn muốn đổi áo khác | Bạn chưa nhận được áo >> Bạn viết “Áo của cậu ấm lắm” và ngày nào cũng mặc đi học, tức là bạn rất thích áo.

Ở đầu làng có một bác thợ rèn tên là Mạnh. Cả ngày, tiếng búa của bác vang lên chan chát. Lửa trong lò đỏ rực như mặt trời nhỏ. Từ những thanh sắt đen sì, bác rèn thành con dao, cái cuốc, cái liềm cho bà con đi làm đồng. Bác bảo: “Con dao phải sắc, cái cuốc phải bền, làm dối là có lỗi với người dùng.”. Vì thế, người ở làng xa cũng tìm đến lò rèn của bác. Bọn trẻ chúng em rất thích đứng ngoài cửa xem những tia lửa bắn ra như pháo hoa.
Bác Mạnh làm nghề gì? = Thợ rèn | Thợ mộc | Thợ xây | Thợ gốm >> Câu đầu giới thiệu: “một bác thợ rèn tên là Mạnh”.
Lửa trong lò được so sánh với gì? = Mặt trời nhỏ | Pháo hoa | Thanh sắt | Ngôi sao >> Bài viết: “Lửa trong lò đỏ rực như mặt trời nhỏ.” Còn pháo hoa là hình ảnh so sánh với những tia lửa.
Bác rèn những đồ vật nào? = Dao, cuốc, liềm | Bàn, ghế, tủ | Nồi, bát, đĩa | Cày, bừa, xe đạp >> Trong bài có câu: “bác rèn thành con dao, cái cuốc, cái liềm”.
Vì sao người ở làng xa cũng tìm đến bác? = Vì đồ bác làm tốt và bền | Vì đồ bác bán rất rẻ | Vì bác ở gần chợ | Vì họ thích xem lửa >> Bác luôn làm dao sắc, cuốc bền, không làm dối. “Vì thế” người làng xa cũng tìm đến.
Từ nào tả âm thanh? = chan chát | đỏ rực | đen sì | sắc >> “chan chát” là tiếng búa đập vào sắt. “đỏ rực”, “đen sì” tả màu sắc.`);

  ADD(3, 'thiennhien', `
Mặt trời chưa lên, hồ sen đã thơm ngát. Những chiếc lá sen to như cái nong, xanh mượt, đọng đầy sương đêm. Gió thổi, hạt sương lăn qua lăn lại như viên bi thủy tinh. Bông thì nở xòe khoe nhị vàng, bông thì còn e ấp như búp tay em bé. Một chú ếch nhảy tõm xuống nước làm đàn cá rô giật mình lẩn mất. Bác Sáu chèo thuyền thật khẽ, hái những bông sen đầu tiên trong ngày.
Bài văn tả hồ sen vào lúc nào? = Sáng sớm, khi mặt trời chưa lên | Giữa trưa nắng | Buổi chiều tà | Đêm trăng >> Mấy chữ đầu bài cho biết thời gian: “Mặt trời chưa lên”.
Hạt sương trên lá sen được so sánh với gì? = Viên bi thủy tinh | Cái nong | Búp tay em bé | Hạt ngọc trai >> Trong bài có câu: “hạt sương lăn qua lăn lại như viên bi thủy tinh”.
Vì sao đàn cá rô giật mình lẩn mất? = Vì chú ếch nhảy tõm xuống nước | Vì bác Sáu thả lưới | Vì trời đổ mưa | Vì gió thổi mạnh >> Bài viết: “Một chú ếch nhảy tõm xuống nước làm đàn cá rô giật mình lẩn mất.”
Bác Sáu đi thuyền để làm gì? = Hái hoa sen | Câu cá | Bắt ếch | Đưa khách qua hồ >> Câu cuối: “Bác Sáu chèo thuyền thật khẽ, hái những bông sen đầu tiên trong ngày.”
Trong câu “Những chiếc lá sen to như cái nong”, hai sự vật được so sánh với nhau là: = lá sen và cái nong | lá sen và sương đêm | hồ sen và cái nong | lá sen và hoa sen >> Đứng trước từ “như” là lá sen, đứng sau là cái nong; chúng giống nhau ở chỗ đều to.

Trên cành khế sau nhà, đôi chim chào mào đang làm tổ. Chim bố tha về từng cọng cỏ khô, chim mẹ khéo léo đan thành chiếc tổ tròn như cái bát. Ít lâu sau, trong tổ có ba quả trứng lốm đốm. Chim mẹ nằm ấp suốt ngày, chim bố bay đi kiếm mồi. Một sáng nọ, em nghe tiếng chiêm chiếp yếu ớt. Ba chú chim non đã nở, há miệng đòi ăn. Em không dám đến gần vì sợ chúng hoảng sợ. Em chỉ đứng bên cửa sổ, mỉm cười chào những người hàng xóm mới.
Đôi chim chào mào làm tổ ở đâu? = Trên cành khế sau nhà | Dưới mái hiên | Trong bụi tre | Trên cột điện >> Câu đầu bài: “Trên cành khế sau nhà, đôi chim chào mào đang làm tổ.”
Chim bố làm việc gì khi làm tổ? = Tha cỏ khô về | Đan tổ | Ấp trứng | Canh cửa sổ >> Bài viết: “Chim bố tha về từng cọng cỏ khô”; đan tổ là việc của chim mẹ.
“Những người hàng xóm mới” là ai? = Ba chú chim non | Các bạn nhỏ gần nhà | Đôi ong mật | Gia đình mới chuyển đến >> Bạn nhỏ gọi những chú chim vừa nở là hàng xóm, vì chúng sống ngay sau nhà bạn.
Vì sao bạn nhỏ không đến gần tổ chim? = Vì sợ chim hoảng sợ | Vì sợ bị chim mổ | Vì cành khế cao quá | Vì mẹ không cho >> Trong bài có câu: “Em không dám đến gần vì sợ chúng hoảng sợ.”
Chiếc tổ được so sánh với gì? = Cái bát | Quả trứng | Quả khế | Cái nón >> Bài viết: “chiếc tổ tròn như cái bát”.

Cây bàng trước ngõ thay áo bốn lần trong năm. Mùa xuân, chồi non nhú lên như những ngọn nến xanh. Mùa hè, lá dày và to, che kín cả khoảng trời. Sang thu, lá ngả màu vàng rồi đỏ như đồng. Mùa đông, cây trơ trụi, cành khẳng khiu in lên nền trời xám. Có người bảo cây đã chết. Nhưng bà em nói cây chỉ đang ngủ, dành sức nuôi mầm. Quả nhiên, sau trận mưa xuân đầu tiên, cây bàng lại thắp lên hàng trăm ngọn nến.
“Cây bàng thay áo” có nghĩa là gì? = Lá cây đổi khác theo mùa | Có người phủ vải lên cây | Vỏ cây bị bóc đi | Cây được trồng lại >> Cả bài tả lá bàng mỗi mùa một khác. “Thay áo” là cách nói cây như con người.
Chồi non mùa xuân được so sánh với gì? = Những ngọn nến xanh | Đồng đỏ | Những chiếc áo | Những giọt mưa >> Trong bài có câu: “chồi non nhú lên như những ngọn nến xanh”.
Mùa nào cây bàng trơ trụi lá? = Mùa đông | Mùa xuân | Mùa hè | Mùa thu >> Bài viết: “Mùa đông, cây trơ trụi, cành khẳng khiu in lên nền trời xám.”
Theo lời bà, mùa đông cây bàng làm gì? = Ngủ, dành sức nuôi mầm | Chết khô | Uống nhiều nước | Mọc thêm rễ >> Bà nói cây “chỉ đang ngủ, dành sức nuôi mầm”.
Câu cuối “cây bàng lại thắp lên hàng trăm ngọn nến” ý nói gì? = Cây lại nảy chồi non | Có người thắp nến trên cây | Lá cây bị cháy | Đèn đường bật sáng >> Đầu bài đã ví chồi non với ngọn nến xanh, nên “thắp nến” nghĩa là cây lại nảy chồi.`);

  ADD(3, 'baihoc', `
Bút Chì và Tẩy sống trong cùng một hộp bút. Bút Chì hay khoe: “Tớ vẽ được mọi thứ, còn cậu chỉ biết xóa!”. Tẩy buồn nhưng không nói gì. Hôm ấy, Bút Chì vẽ một ngôi nhà, lỡ tay làm mái nhà méo xệch. Bút Chì cuống quýt không biết làm sao. Tẩy nhẹ nhàng xóa nét hỏng, để Bút Chì vẽ lại cho thẳng. Bức tranh được cô giáo khen. Bút Chì đỏ mặt nói: “Cảm ơn cậu. Không có cậu, tớ chẳng thể vẽ đẹp được!”.
Lúc đầu, Bút Chì đối xử với Tẩy thế nào? = Khoe mình, coi thường Tẩy | Quý mến Tẩy | Sợ Tẩy | Nhường nhịn Tẩy >> Bút Chì nói: “Tớ vẽ được mọi thứ, còn cậu chỉ biết xóa!”, tức là chê Tẩy.
Bút Chì gặp chuyện gì khi vẽ ngôi nhà? = Vẽ mái nhà bị méo | Bị gãy ngòi | Hết giấy vẽ | Vẽ thiếu cửa sổ >> Bài viết: Bút Chì “lỡ tay làm mái nhà méo xệch”.
Tẩy đã làm gì? = Xóa nét hỏng giúp Bút Chì | Cười chê Bút Chì | Bỏ đi chỗ khác | Mách cô giáo >> Trong bài có câu: “Tẩy nhẹ nhàng xóa nét hỏng, để Bút Chì vẽ lại cho thẳng.”
Vì sao Bút Chì đỏ mặt? = Vì xấu hổ đã chê bạn | Vì trời nóng | Vì tức giận | Vì bị cô mắng >> Được chính người bạn mình từng chê giúp đỡ, Bút Chì thấy xấu hổ và biết ơn.
Câu chuyện khuyên em điều gì? = Tôn trọng bạn, vì ai cũng có ích | Không nên vẽ tranh | Chỉ chơi với bạn giỏi | Phải biết khoe tài >> Nhờ có Tẩy, bức tranh mới đẹp. Ai cũng có việc mình làm tốt, không nên coi thường ai.

Gấu con thấy một tổ ong trên cây cao. Nó thèm mật quá, liền trèo lên thò tay vào tổ. Bầy ong bay ra đốt tới tấp. Gấu con chạy về nhà, mũi sưng vù. Gấu mẹ bôi thuốc cho con rồi hỏi: “Ong vất vả cả mùa mới làm được mật. Con lấy mà không hỏi thì sao ong không giận?”. Hôm sau, Gấu con mang đến gốc cây một bó hoa rừng, xin lỗi bầy ong. Đàn ong vui vẻ rót cho Gấu một chén mật vàng óng.
Vì sao Gấu con trèo lên cây? = Vì muốn lấy mật ong | Vì muốn ngắm cảnh | Vì chạy trốn | Vì muốn hái hoa >> Bài viết: Gấu con “thèm mật quá, liền trèo lên thò tay vào tổ”.
Bầy ong đã làm gì? = Bay ra đốt Gấu con | Bay đi tổ khác | Mời Gấu ăn mật ngay | Trốn trong tổ >> Trong bài có câu: “Bầy ong bay ra đốt tới tấp.”
Theo Gấu mẹ, vì sao ong giận? = Vì Gấu lấy mật mà không hỏi | Vì Gấu nói quá to | Vì Gấu làm gãy cành | Vì Gấu không mang hoa >> Gấu mẹ nói: “Con lấy mà không hỏi thì sao ong không giận?”.
Gấu con sửa lỗi bằng cách nào? = Mang hoa đến xin lỗi | Xây tổ mới cho ong | Trả lại mật | Trốn ở nhà >> Bài viết: Gấu con “mang đến gốc cây một bó hoa rừng, xin lỗi bầy ong”.
Bài học của câu chuyện là gì? = Muốn dùng đồ của người khác phải hỏi xin | Không nên ăn mật ong | Không được đến gần cây | Phải chạy thật nhanh >> Khi lấy trộm, Gấu bị đốt; khi biết xin lỗi, Gấu được mời mật. Đồ của người khác thì phải hỏi trước.

Tối nào Minh cũng bảo: “Để mai con làm!”. Quần áo để mai gấp, bài tập để mai viết, chậu cây để mai tưới. Rồi một buổi sáng, Minh không tìm thấy áo đồng phục, bài tập thì còn trắng một trang. Ngoài ban công, chậu hoa cúc đã héo rũ. Minh buồn lắm. Bố đưa cho Minh một tờ giấy nhỏ và nói: “Con viết ba việc cần làm hôm nay, xong việc nào thì gạch việc ấy.”. Một tuần sau, tờ giấy nào cũng kín dấu gạch. Chậu hoa cúc lại nhú những chiếc lá non.
Minh có thói quen gì chưa tốt? = Để việc đến ngày mai | Dậy muộn | Nói dối bố | Ăn quà vặt >> Minh luôn nói “Để mai con làm!”, việc gì cũng hoãn lại.
Điều gì <b>không</b> xảy ra vào buổi sáng hôm đó? = Minh bị ốm | Minh không thấy áo đồng phục | Bài tập còn trắng một trang | Chậu hoa cúc héo rũ >> Bài kể ba chuyện: không thấy áo, bài chưa viết, hoa héo. Không nói Minh bị ốm.
Bố giúp Minh bằng cách nào? = Bảo Minh viết ra ba việc cần làm trong ngày | Làm hết việc thay Minh | Mua chậu hoa mới | Phạt Minh đứng góc nhà >> Bố nói: “Con viết ba việc cần làm hôm nay, xong việc nào thì gạch việc ấy.”.
“Tờ giấy nào cũng kín dấu gạch” cho biết điều gì? = Minh đã làm xong các việc | Minh vẽ bậy lên giấy | Minh viết sai nhiều | Minh quên không viết >> Xong việc nào mới gạch việc ấy, nên kín dấu gạch nghĩa là việc nào Minh cũng làm xong.
Câu nào khuyên em đúng với bài học này? = Việc hôm nay chớ để ngày mai | Đi một ngày đàng, học một sàng khôn | Lá lành đùm lá rách | Uống nước nhớ nguồn >> Minh gặp rắc rối vì cứ hoãn việc lại, nên câu “Việc hôm nay chớ để ngày mai” hợp nhất.`);

  ADD(3, 'datnuoc', `
Buổi tối, phố cổ Hội An lung linh như trong truyện cổ tích. Những ngôi nhà mái ngói cũ kĩ treo đầy đèn lồng xanh, đỏ, vàng. Dưới sông Hoài, thuyền nhỏ chở khách trôi chầm chậm. Bé Su được mẹ mua cho một chiếc đèn hoa đăng bằng giấy. Su thắp nến, thả đèn xuống nước và thầm ước cả nhà luôn khỏe mạnh. Hàng trăm ngọn đèn trôi trên sông như một dải sao. Su bảo mẹ: “Đất nước mình đẹp quá, mẹ nhỉ!”.
Bài đọc tả cảnh ở đâu? = Phố cổ Hội An | Cố đô Huế | Vịnh Hạ Long | Hồ Gươm >> Câu đầu bài: “Buổi tối, phố cổ Hội An lung linh như trong truyện cổ tích.”
Những ngôi nhà trong phố treo gì? = Đèn lồng nhiều màu | Dây cờ giấy | Tranh chữ | Chuông gió >> Trong bài có câu: những ngôi nhà “treo đầy đèn lồng xanh, đỏ, vàng”.
Thả đèn hoa đăng, bé Su ước điều gì? = Cả nhà luôn khỏe mạnh | Được mua đồ chơi | Học thật giỏi | Được đi thuyền >> Bài viết: Su “thầm ước cả nhà luôn khỏe mạnh”.
Hàng trăm ngọn đèn trên sông được so sánh với gì? = Một dải sao | Những chiếc thuyền | Truyện cổ tích | Những bông hoa >> Trong bài có câu: “Hàng trăm ngọn đèn trôi trên sông như một dải sao.”
Câu “Đất nước mình đẹp quá, mẹ nhỉ!” là câu gì? = Câu cảm | Câu hỏi | Câu khiến | Câu kể >> Câu bộc lộ cảm xúc khen ngợi, có từ “quá” và kết thúc bằng dấu chấm than nên là câu cảm.

Bà nội em làm nón lá đã hơn bốn mươi năm. Lá nón phải phơi cho trắng, rồi là phẳng trên miếng sắt nóng. Bà xếp lá lên khung tre, khâu từng mũi đều tăm tắp bằng sợi cước trong suốt. Mười sáu vành nón tròn vo, vành nào cũng nhẵn bóng. Bà bảo làm nón phải kiên nhẫn, vội một chút là hỏng ngay. Khách nước ngoài đến thăm làng rất thích đội thử nón. Họ giơ ngón tay cái khen: “Đẹp lắm!”. Bà cười hiền, còn em thấy tự hào vô cùng.
Bà nội làm nghề gì? = Làm nón lá | Dệt vải | Đan giỏ tre | Làm gốm >> Câu đầu bài: “Bà nội em làm nón lá đã hơn bốn mươi năm.”
Bà khâu nón bằng gì? = Sợi cước | Sợi len | Sợi tre | Dây thép >> Trong bài có câu: “khâu từng mũi đều tăm tắp bằng sợi cước trong suốt”.
Theo bà, người làm nón cần đức tính gì? = Kiên nhẫn | Nhanh nhảu | Vui tính | Dũng cảm >> Bà bảo “làm nón phải kiên nhẫn, vội một chút là hỏng ngay”.
Từ nào có nghĩa giống với “kiên nhẫn”? = bền bỉ | vội vã | nóng nảy | lười nhác >> “Kiên nhẫn” và “bền bỉ” đều nói về người làm việc đến cùng, không nản. “vội vã”, “nóng nảy” thì ngược lại.
Vì sao bạn nhỏ thấy tự hào? = Vì khách nước ngoài khen chiếc nón bà làm | Vì bạn làm được nón | Vì nón bán rất đắt | Vì bạn được đi nước ngoài >> Khách khen “Đẹp lắm!”: nghề của bà, của quê hương được mọi người yêu quý nên bạn tự hào.

Ngày xưa, khi giặc Nguyên sắp sang xâm lược nước ta, vua Trần mở hội nghị bàn việc nước ở Bình Than. Trần Quốc Toản cũng muốn vào xin đánh giặc, nhưng vì còn nhỏ tuổi nên không được dự. Vua khen Quốc Toản biết lo cho nước và ban cho một quả cam. Quốc Toản vừa ấm ức vừa căm giặc, tay bóp chặt làm quả cam nát lúc nào không biết. Về nhà, chàng tập hợp được hơn nghìn người, rèn vũ khí, đóng thuyền. Chàng cho thêu lên lá cờ sáu chữ vàng: “Phá cường địch, báo hoàng ân”. Đội quân của chàng đã góp sức đánh tan quân giặc.
Trần Quốc Toản muốn gặp vua để làm gì? = Xin đánh giặc | Xin quả cam | Xin về nhà | Xin đi học >> Bài viết: “Trần Quốc Toản cũng muốn vào xin đánh giặc”.
Vì sao Quốc Toản không được dự hội nghị? = Vì còn nhỏ tuổi | Vì đến muộn | Vì không biết đánh giặc | Vì bị ốm >> Trong bài có câu: “vì còn nhỏ tuổi nên không được dự”.
Vì sao quả cam bị bóp nát? = Vì Quốc Toản ấm ức và căm giặc | Vì quả cam đã hỏng | Vì Quốc Toản không thích cam | Vì chàng bị ngã >> Bài viết: Quốc Toản “vừa ấm ức vừa căm giặc, tay bóp chặt làm quả cam nát lúc nào không biết”.
Lá cờ của Quốc Toản thêu mấy chữ vàng? = Sáu chữ | Bốn chữ | Năm chữ | Tám chữ >> Bài viết: “thêu lên lá cờ sáu chữ vàng”. Em đếm thử: Phá – cường – địch – báo – hoàng – ân.
Trần Quốc Toản là người thế nào? = Nhỏ tuổi mà yêu nước, dũng cảm | Hiền lành, nhút nhát | Ham chơi | Thích ăn cam >> Tuổi nhỏ mà chàng đã lo cho nước, tự lập đội quân đi đánh giặc.`);

  ADD(3, 'traidat', `
Đêm hè, trên bãi cát vắng, rùa mẹ bò lên bờ đẻ trứng. Nó đào một cái hố sâu, đẻ gần một trăm quả trứng tròn như quả bóng bàn rồi lấp cát lại. Khoảng hai tháng sau, rùa con chui lên và bò theo ánh sáng của mặt biển. Nếu trên bờ có nhiều đèn sáng, rùa con sẽ đi nhầm hướng và khó sống sót. Vì vậy, người dân ở đây tắt bớt đèn vào mùa rùa đẻ. Các anh chị tình nguyện viên còn dựng hàng rào nhỏ để bảo vệ ổ trứng.
Rùa mẹ đẻ trứng ở đâu? = Trên bãi cát | Dưới đáy biển | Trong rừng | Trên tảng đá >> Câu đầu bài: “trên bãi cát vắng, rùa mẹ bò lên bờ đẻ trứng”.
Rùa con tìm ra biển nhờ đâu? = Nhờ ánh sáng của mặt biển | Nhờ rùa mẹ dẫn đường | Nhờ tiếng sóng | Nhờ mùi cát >> Bài viết: rùa con “bò theo ánh sáng của mặt biển”.
Vì sao người dân tắt bớt đèn? = Để rùa con không đi nhầm hướng | Để tiết kiệm tiền | Để đi ngủ sớm | Để ngắm sao >> Đèn trên bờ làm rùa con “đi nhầm hướng”. Từ “Vì vậy” cho biết đó là lí do người dân tắt đèn.
Quả trứng rùa được so sánh với gì? = Quả bóng bàn | Hòn bi | Quả cam | Viên sỏi >> Trong bài có câu: “trứng tròn như quả bóng bàn”.
Hàng rào nhỏ dùng để làm gì? = Bảo vệ ổ trứng | Nhốt rùa mẹ | Chắn sóng biển | Trang trí bãi biển >> Câu cuối: “dựng hàng rào nhỏ để bảo vệ ổ trứng”.

Nhà An mới có một chú rô-bốt hút bụi. Nó tròn dẹt như chiếc bánh đa. Cứ tám giờ sáng, rô-bốt tự rời chỗ sạc, chạy khắp nhà. Gặp chân bàn, nó biết vòng tránh. Gặp chiếc tất của An, nó kêu “bíp bíp” rồi đứng im. An bật cười, vội nhặt tất lên. Từ đó, An không vứt đồ lung tung nữa. Mẹ đùa: “Rô-bốt không chỉ dọn nhà mà còn dạy con gọn gàng!”.
Rô-bốt nhà An làm việc gì? = Hút bụi | Nấu ăn | Giặt quần áo | Tưới cây >> Câu đầu bài: “Nhà An mới có một chú rô-bốt hút bụi.”
Khi nào rô-bốt kêu “bíp bíp” rồi đứng im? = Khi gặp chiếc tất của An | Khi gặp chân bàn | Khi hết giờ làm việc | Khi mẹ gọi >> Trong bài có câu: “Gặp chiếc tất của An, nó kêu “bíp bíp” rồi đứng im.” Gặp chân bàn thì nó vòng tránh.
An thay đổi thế nào từ khi có rô-bốt? = Không vứt đồ lung tung nữa | Dậy sớm hơn | Không chịu dọn nhà | Thích xem ti vi hơn >> Bài viết: “Từ đó, An không vứt đồ lung tung nữa.”
Vì sao mẹ nói rô-bốt “dạy con gọn gàng”? = Vì nhờ nó mà An biết cất đồ đúng chỗ | Vì rô-bốt biết nói | Vì rô-bốt gấp quần áo giúp An | Vì rô-bốt đọc sách cho An >> Rô-bốt không biết nói, nhưng mỗi lần nó dừng lại vì chiếc tất, An lại nhớ phải cất đồ.
Từ trái nghĩa với “gọn gàng” là: = bừa bộn | ngăn nắp | sạch sẽ | xinh xắn >> “Gọn gàng” là đồ đạc đâu vào đấy; “bừa bộn” là để lung tung. “ngăn nắp” có nghĩa giống “gọn gàng”.

Các bạn thân mến! Tớ là một chiếc túi ni lông. Người ta chỉ dùng tớ vài phút để đựng rau, rồi vứt tớ đi. Gió thổi tớ xuống sông, sông đẩy tớ ra biển. Có lần, một chú cá tưởng tớ là con sứa ngon lành nên suýt nuốt phải. Tớ buồn lắm vì tớ phải mất hàng trăm năm mới tan hết. Tớ chỉ mong các bạn mang theo túi vải khi đi chợ. Nếu lỡ dùng tớ rồi, hãy rửa sạch để dùng lại nhiều lần nhé!
Ai đang kể chuyện trong bài? = Chiếc túi ni lông | Chiếc túi vải | Chú cá | Con sứa >> Câu thứ hai: “Tớ là một chiếc túi ni lông.” Đồ vật được cho nói như người.
Chú cá nhầm chiếc túi với gì? = Con sứa | Lá rong | Con mực | Viên sỏi >> Trong bài có câu: “một chú cá tưởng tớ là con sứa ngon lành”.
Vì sao túi ni lông làm hại môi trường? = Vì rất lâu mới tan hết | Vì có nhiều màu | Vì giá rất rẻ | Vì đựng được rau >> Bài viết: “tớ phải mất hàng trăm năm mới tan hết”.
Chiếc túi mong các bạn làm gì khi đi chợ? = Mang theo túi vải | Xin thêm túi ni lông | Không mua rau | Vứt túi xuống sông >> Trong bài có câu: “Tớ chỉ mong các bạn mang theo túi vải khi đi chợ.”
Câu “Nếu lỡ dùng tớ rồi, hãy rửa sạch để dùng lại nhiều lần nhé!” dùng để làm gì? = Nêu lời đề nghị | Hỏi một điều chưa biết | Kể một sự việc | Tả một đồ vật >> Câu có từ “hãy”, “nhé” dùng để đề nghị người khác làm theo: đó là câu khiến.`);

  /* ================= LỚP 5 ================= */
  ADD(5, 'tuoitho', `
Dưới gốc đa đầu làng, chúng tôi vạch xuống nền đất một bàn ô ăn quan. Mười ô dân, hai ô quan, quân là những viên sỏi nhặt ngoài bờ suối. Cái Na chơi giỏi nhất. Nó tính nhẩm rất nhanh, rải quân xong là “ăn” liền mấy ô, khiến thằng Cò cứ há hốc miệng tiếc rẻ. Cò thua mãi, giận dỗi xóa bàn chơi. Hôm sau, Na đến sớm, vẽ lại bàn rồi chỉ cho Cò cách tính trước hai, ba nước. Cò thắng ván đầu tiên, nhảy cẫng lên. Tiếng cười của chúng tôi làm lũ chim trên tán đa bay vù lên trời.
Bàn ô ăn quan được vẽ ở đâu? = Dưới gốc đa đầu làng | Trên sân trường | Ngoài bờ suối | Trước hiên nhà Na >> Câu đầu bài nêu rõ nơi chơi: “Dưới gốc đa đầu làng”. Bờ suối là nơi nhặt sỏi.
Vì sao Na chơi giỏi nhất? = Vì Na tính nhẩm rất nhanh | Vì Na nhiều tuổi nhất | Vì Na có nhiều sỏi | Vì Na luôn được đi trước >> Trong bài có câu: “Nó tính nhẩm rất nhanh, rải quân xong là “ăn” liền mấy ô”.
Việc Na vẽ lại bàn và chỉ cách chơi cho Cò cho thấy điều gì? = Na rộng lượng, biết nghĩ cho bạn | Na muốn khoe tài | Na sợ Cò | Na chán trò chơi >> Cò đã giận dỗi xóa bàn chơi mà Na không trách, còn chỉ cách để bạn cũng thắng được.
Trong câu “Nó tính nhẩm rất nhanh”, đại từ “nó” thay cho từ ngữ nào? = Cái Na | Thằng Cò | Lũ chim | Bàn ô ăn quan >> Câu ngay trước là “Cái Na chơi giỏi nhất.”, nên “nó” thay cho “cái Na”.
Từ nào là động từ? = nhặt | gốc đa | nhanh | viên sỏi >> “nhặt” chỉ hoạt động. “gốc đa”, “viên sỏi” là danh từ; “nhanh” là tính từ.

Mùa nước nổi, con đường trước nhà ngoại biến thành một dòng sông nhỏ. Cậu Út chặt mấy thân chuối, ghép lại thành chiếc bè cho tôi và thằng Đậu. Hai đứa lấy sào tre chống bè đi khắp xóm. Bè lướt qua hàng rào dâm bụt, qua đám bông điên điển vàng rực. Đậu thò tay hái một vốc bông, bảo chiều về bà nấu canh chua. Bỗng bè mắc vào gốc tre, nghiêng hẳn sang một bên. Tôi hốt hoảng hét lên, còn Đậu bình tĩnh tì sào đẩy mạnh. Bè lại trôi êm. Đến giờ, tôi vẫn nhớ mùi nước phù sa và dáng thằng Đậu đứng vững vàng nơi mũi bè.
Chiếc bè được làm bằng gì? = Thân chuối | Thân tre | Gỗ tràm | Thùng xốp >> Trong bài có câu: “Cậu Út chặt mấy thân chuối, ghép lại thành chiếc bè”. Tre dùng làm sào.
Hai bạn hái bông điên điển để làm gì? = Để bà nấu canh chua | Để cắm vào lọ | Để đem ra chợ bán | Để trang trí bè >> Đậu “bảo chiều về bà nấu canh chua”.
Khi bè bị nghiêng, Đậu đã làm gì? = Tì sào đẩy mạnh cho bè trôi ra | Nhảy xuống nước | Hốt hoảng hét lên | Gọi cậu Út >> Bài viết: “Đậu bình tĩnh tì sào đẩy mạnh”. Người hét lên là nhân vật “tôi”.
Chi tiết bè mắc vào gốc tre cho thấy Đậu là người thế nào? = Bình tĩnh, khéo xử lí | Nhút nhát | Nóng nảy | Bất cẩn >> Trong lúc bạn hốt hoảng, Đậu vẫn bình tĩnh tìm cách đưa bè ra.
Từ nào đồng nghĩa với “hốt hoảng”? = hoảng sợ | bình tĩnh | thản nhiên | vui vẻ >> “Hốt hoảng” và “hoảng sợ” đều chỉ trạng thái sợ, mất bình tĩnh; “bình tĩnh”, “thản nhiên” trái nghĩa.

Bạn bè sưu tầm tem, sưu tầm vỏ ốc, còn Miên sưu tầm lá cây. Cuốn sổ của Miên dày cộp, mỗi trang ép một chiếc lá kèm dòng chữ nắn nót: tên cây, nơi nhặt, ngày nhặt. Có chiếc lá phong đỏ do bác họ gửi từ nước ngoài về, có chiếc lá bồ đề chỉ còn trơ những đường gân mảnh như mạng nhện. Nhưng Miên quý nhất chiếc lá khế sứt một góc. Đó là lá của cây khế ông trồng, nay đã không còn vì nhà phải nhường đất làm đường. Mỗi lần mở trang ấy, Miên như nghe lại tiếng ông gọi cháu ra hái khế. Bộ sưu tập không đáng giá bao nhiêu tiền, nhưng với Miên, đó là cả một kho báu.
Miên sưu tầm thứ gì? = Lá cây | Con tem | Vỏ ốc | Bưu thiếp >> Câu đầu: “Bạn bè sưu tầm tem, sưu tầm vỏ ốc, còn Miên sưu tầm lá cây.”
Bên cạnh mỗi chiếc lá, Miên <b>không</b> ghi điều gì? = Giá tiền | Tên cây | Nơi nhặt | Ngày nhặt >> Bài liệt kê ba điều Miên ghi: “tên cây, nơi nhặt, ngày nhặt”.
Vì sao Miên quý nhất chiếc lá khế? = Vì lá gợi nhớ ông và cây khế xưa | Vì lá rất hiếm | Vì lá đẹp, còn nguyên vẹn | Vì lá gửi từ nước ngoài về >> Lá khế “sứt một góc” nhưng là lá của cây ông trồng, nay không còn; mở ra Miên như nghe tiếng ông.
Đường gân của lá bồ đề được so sánh với gì? = Mạng nhện | Sợi chỉ | Dòng chữ | Tia nắng >> Trong bài có câu: “những đường gân mảnh như mạng nhện”.
Câu cuối bài muốn nói điều gì? = Giá trị của kỉ niệm không đo bằng tiền | Bộ sưu tập bán được nhiều tiền | Miên muốn đi tìm kho báu | Lá cây rất dễ hỏng >> “Kho báu” ở đây là những kỉ niệm gắn với từng chiếc lá, không phải tiền bạc.`);

  ADD(5, 'thiennhien', `
Chúng tôi theo bác kiểm lâm lội suối, băng rừng gần nửa ngày mới tới cửa hang. Ánh nắng chỉ rọi vào được vài chục bước, phía trong là bóng tối đặc quánh. Đèn pin bật lên, cả đoàn cùng ồ lên kinh ngạc. Từ trần hang, hàng nghìn nhũ đá rủ xuống, cái như rèm cửa, cái như bầu sữa mẹ. Từng giọt nước tí tách rơi, đều đặn như tiếng đồng hồ. Bác kiểm lâm bảo phải mất rất nhiều năm, nhũ đá mới dài thêm được một đốt ngón tay. Nghe vậy, không ai bảo ai, chúng tôi đều rụt tay lại, chỉ đứng ngắm mà không chạm vào.
Đoàn người mất bao lâu mới tới cửa hang? = Gần nửa ngày | Vài phút | Một ngày một đêm | Hai ngày >> Câu đầu bài: “lội suối, băng rừng gần nửa ngày mới tới cửa hang”.
Tiếng nước rơi trong hang được so sánh với gì? = Tiếng đồng hồ | Tiếng đàn | Tiếng mưa | Tiếng suối >> Trong bài có câu: “Từng giọt nước tí tách rơi, đều đặn như tiếng đồng hồ.”
Vì sao mọi người rụt tay lại, không chạm vào nhũ đá? = Vì hiểu nhũ đá hình thành rất lâu, cần giữ gìn | Vì nhũ đá rất nóng | Vì sợ có rắn | Vì bác kiểm lâm quát mắng >> Nghe bác nói phải mất nhiều năm nhũ đá mới dài thêm một chút, mọi người tự biết giữ gìn, không ai phải nhắc.
“Bóng tối đặc quánh” là bóng tối thế nào? = Rất dày, không nhìn thấy gì | Hơi mờ | Ẩm ướt và dính | Có lẫn ánh sáng >> “Đặc quánh” vốn tả chất lỏng rất đặc; ở đây dùng để gợi bóng tối dày đến mức không nhìn thấy gì.
Từ “rọi” trong câu “Ánh nắng chỉ rọi vào được vài chục bước” đồng nghĩa với từ nào? = chiếu | che | tắt | thổi >> “Rọi” là hắt ánh sáng thẳng vào, đồng nghĩa với “chiếu”.

Sa mạc tưởng như chỉ có cát và nắng, vậy mà sự sống vẫn len lỏi khắp nơi. Cây xương rồng biến lá thành gai để bớt mất nước, còn thân thì phình to như một chiếc bình chứa. Lạc đà tích mỡ trong bướu, có thể đi nhiều ngày không cần uống. Ban ngày, chuột nhảy trốn dưới hang mát, đợi đêm xuống mới đi kiếm ăn. Có những hạt giống nằm im trong cát suốt mấy năm trời. Chỉ cần một trận mưa rào, chúng lập tức nảy mầm, trổ hoa, biến cả vùng cát khô thành tấm thảm rực rỡ. Rồi hoa tàn, hạt lại rụng xuống, kiên nhẫn chờ trận mưa sau.
Cây xương rồng biến lá thành gai để làm gì? = Để bớt mất nước | Để đẹp hơn | Để dễ ra hoa | Để che nắng cho cát >> Bài viết: “biến lá thành gai để bớt mất nước”. Từ “để” báo hiệu mục đích.
Lạc đà tích trữ gì trong bướu? = Mỡ | Nước | Cỏ khô | Không khí >> Trong bài có câu: “Lạc đà tích mỡ trong bướu”. Nhiều người hay nhầm trong bướu là nước.
Chuột nhảy đi kiếm ăn vào lúc nào? = Ban đêm | Giữa trưa | Buổi sáng | Cả ngày >> Bài viết: chuột nhảy “đợi đêm xuống mới đi kiếm ăn”, vì ban ngày sa mạc rất nóng.
Điều gì khiến các hạt giống nảy mầm? = Một trận mưa rào | Một cơn gió lớn | Nắng nóng kéo dài | Lạc đà đi qua >> Trong bài có câu: “Chỉ cần một trận mưa rào, chúng lập tức nảy mầm, trổ hoa”.
Ý chính của bài là gì? = Sinh vật ở sa mạc có nhiều cách để thích nghi và tồn tại | Sa mạc không có sự sống | Sa mạc là nơi dễ sống nhất | Xương rồng là loài cây đẹp nhất >> Câu đầu nêu ý chính: “sự sống vẫn len lỏi khắp nơi”; các câu sau kể cách sống của từng loài.

Chiều xuống trên rừng tràm, trời như bị ai phủ một tấm lưới đen khổng lồ: chim đang bay về tổ. Cò trắng đến trước, đậu kín ngọn tràm như bông nở. Cồng cộc lông đen bóng, sà xuống sau cùng, còn kịp ngậm theo một con cá. Tiếng chim gọi nhau, tiếng chim non đòi mồi râm ran cả một vùng. Chiếc xuồng của chúng tôi nép vào đám sen, không ai dám khua mái chèo. Khi vệt nắng cuối cùng tắt hẳn, khu rừng dần lặng xuống. Chỉ còn tiếng cá quẫy và mùi hoa tràm thoang thoảng trong gió.
Cảnh trong bài diễn ra vào lúc nào? = Buổi chiều tối | Buổi sáng sớm | Giữa trưa | Nửa đêm >> Bài mở đầu bằng “Chiều xuống trên rừng tràm” và kết thúc khi “vệt nắng cuối cùng tắt hẳn”.
Loài chim nào về tổ trước? = Cò trắng | Cồng cộc | Vạc | Le le >> Trong bài có câu: “Cò trắng đến trước, đậu kín ngọn tràm như bông nở.”
Vì sao không ai dám khua mái chèo? = Vì sợ làm chim hoảng sợ | Vì mái chèo bị hỏng | Vì nước quá cạn | Vì trời tối không thấy đường >> Mọi người nép vào đám sen, giữ yên lặng để ngắm và không làm đàn chim giật mình.
“Tấm lưới đen khổng lồ” là hình ảnh của gì? = Đàn chim đông kín bầu trời | Đám mây sắp mưa | Lưới bắt cá | Bóng của rừng tràm >> Sau dấu hai chấm, bài giải thích: “chim đang bay về tổ”. Chim đông đến mức như tấm lưới phủ trời.
Từ đồng nghĩa với “thoang thoảng” trong bài là: = nhè nhẹ | nồng nặc | ngào ngạt | hăng hắc >> “Thoang thoảng” là mùi thơm nhẹ, lúc có lúc không, gần nghĩa với “nhè nhẹ”. “ngào ngạt”, “nồng nặc” chỉ mùi đậm.`);

  ADD(5, 'hoctap', `
Tương truyền, thuở nhỏ Mạc Đĩnh Chi nhà rất nghèo, ban ngày phải vào rừng kiếm củi giúp mẹ. Đi ngang qua lớp học của thầy đồ, cậu thường đứng ngoài nghe giảng rồi nhẩm theo cho thuộc. Thấy cậu bé ham học, thầy cho vào lớp. Ban đêm, không có tiền mua dầu thắp đèn, cậu bắt đom đóm bỏ vào vỏ trứng để lấy ánh sáng đọc sách. Nhờ kiên trì như vậy, về sau ông đỗ Trạng nguyên và trở thành một vị quan thanh liêm. Ông còn đi sứ nước ngoài, dùng tài ứng đối của mình khiến người ta phải nể phục. Tấm gương của ông được nhiều thế hệ học trò noi theo.
Ban ngày, cậu bé Mạc Đĩnh Chi phải làm gì? = Vào rừng kiếm củi | Đi chăn trâu | Bán hàng ngoài chợ | Dạy học >> Câu đầu bài: “ban ngày phải vào rừng kiếm củi giúp mẹ”.
Cậu lấy ánh sáng đọc sách bằng cách nào? = Bỏ đom đóm vào vỏ trứng | Thắp đèn dầu | Đốt củi | Ngồi dưới trăng >> Trong bài có câu: “cậu bắt đom đóm bỏ vào vỏ trứng để lấy ánh sáng đọc sách”, vì không có tiền mua dầu.
Vì sao thầy đồ cho cậu vào lớp? = Vì thấy cậu ham học | Vì cậu mang củi biếu thầy | Vì mẹ cậu đến xin | Vì cậu đã đỗ đạt >> Bài viết: “Thấy cậu bé ham học, thầy cho vào lớp.”
“Vị quan thanh liêm” là vị quan thế nào? = Trong sạch, không tham lam | Giàu có | Nghiêm khắc | Có giọng nói hay >> “Thanh liêm” nghĩa là sống trong sạch, không tham của dân, của công.
Câu tục ngữ nào hợp với câu chuyện? = Có chí thì nên | Ăn quả nhớ kẻ trồng cây | Lá lành đùm lá rách | Một giọt máu đào hơn ao nước lã >> Nghèo khó mà vẫn kiên trì học nên thành tài: đúng với “Có chí thì nên”.

Chiều thứ Bảy nào, chú Khải cũng đạp chiếc xe chở đầy sách vào xóm bãi. Hai bên yên xe là hai chiếc thùng gỗ sơn xanh, trên có dòng chữ: “Đọc xong nhớ trả, để bạn khác đọc nhé!”. Lũ trẻ ùa ra, đứa tìm truyện tranh, đứa tìm sách về vũ trụ. Chú không lấy tiền. Chú chỉ có một điều kiện: muốn mượn cuốn mới thì phải kể lại một điều hay trong cuốn cũ. Lúc đầu, nhiều đứa kể ấp úng. Dần dần, đứa nào cũng kể rành rọt, có khi còn tranh nhau kể. Chú Khải bảo: “Sách nằm trên giá chỉ là giấy, sách được đọc mới thành cánh cửa.”
Chú Khải mang gì đến xóm bãi? = Sách cho trẻ em mượn | Đồ chơi để bán | Quần áo cũ | Bánh kẹo >> Câu đầu bài: chú “đạp chiếc xe chở đầy sách vào xóm bãi”; chú cho mượn, không lấy tiền.
Muốn mượn cuốn mới, các bạn phải làm gì? = Kể lại một điều hay trong cuốn cũ | Trả một ít tiền | Viết một bài văn | Lau sạch chiếc xe >> Trong bài có câu: “muốn mượn cuốn mới thì phải kể lại một điều hay trong cuốn cũ”.
Điều kiện của chú Khải giúp các bạn nhỏ thế nào? = Đọc kĩ hơn và kể chuyện mạnh dạn hơn | Có thêm tiền tiêu | Đạp xe giỏi hơn | Được nghỉ học >> Muốn kể lại thì phải đọc kĩ. Lúc đầu các bạn “ấp úng”, về sau “kể rành rọt”.
Câu “sách được đọc mới thành cánh cửa” muốn nói gì? = Đọc sách mở ra cho ta nhiều hiểu biết mới | Sách dùng để làm cửa | Sách phải cất kĩ trên giá | Sách càng dày càng quý >> Cánh cửa mở ra thế giới mới; đọc sách cũng đưa ta đến những điều mới mẻ như vậy.
Dấu ngoặc kép ở câu cuối dùng để làm gì? = Đánh dấu lời nói trực tiếp của nhân vật | Đánh dấu tên tác phẩm | Đánh dấu phần chú thích | Liệt kê các sự vật >> Phần trong ngoặc kép là nguyên văn lời chú Khải, đứng sau “Chú Khải bảo:”.

Cô giáo giao cho mỗi nhóm một việc: tìm hiểu xem hạt đậu cần gì để nảy mầm. Nhóm của Duy đặt hạt vào bốn chiếc cốc: cốc thứ nhất có bông ẩm, cốc thứ hai để khô, cốc thứ ba đổ ngập nước, cốc thứ tư có bông ẩm nhưng cất trong tủ lạnh. Ngày nào các bạn cũng quan sát và ghi vào bảng. Sang ngày thứ tư, chỉ hạt ở cốc thứ nhất nhú mầm trắng muốt. Duy thắc mắc: “Hay là mình may mắn?”. Thế là cả nhóm làm lại lần nữa, kết quả vẫn y như cũ. Cô khen: “Các em không chỉ tìm ra câu trả lời mà còn biết kiểm tra lại câu trả lời của mình.”
Nhóm của Duy muốn tìm hiểu điều gì? = Hạt đậu cần gì để nảy mầm | Cách nấu chè đậu | Loại đậu nào ngon nhất | Cách làm giá để bán >> Câu đầu nêu nhiệm vụ: “tìm hiểu xem hạt đậu cần gì để nảy mầm”.
Hạt ở cốc nào nảy mầm? = Cốc có bông ẩm, không để tủ lạnh | Cốc để khô | Cốc đổ ngập nước | Cốc cất trong tủ lạnh >> Bài viết: “chỉ hạt ở cốc thứ nhất nhú mầm”, mà cốc thứ nhất là cốc có bông ẩm.
Từ thí nghiệm, em rút ra hạt đậu cần gì để nảy mầm? = Độ ẩm vừa đủ và không quá lạnh | Thật nhiều nước | Khô ráo hoàn toàn | Thật lạnh >> Khô, ngập nước hay quá lạnh thì hạt đều không nảy mầm; chỉ hạt đủ ẩm, không bị lạnh mới nảy mầm.
Vì sao cả nhóm làm lại thí nghiệm? = Để chắc chắn kết quả không phải do may mắn | Vì lần đầu làm sai | Vì cô giáo bắt làm lại | Vì làm mất bảng ghi >> Duy thắc mắc “Hay là mình may mắn?”, nên cả nhóm làm lại để kiểm tra.
Cô giáo khen các bạn điều gì? = Biết kiểm tra lại câu trả lời của mình | Làm nhanh nhất lớp | Trồng được nhiều đậu | Ghi chữ đẹp >> Lời cô ở câu cuối: “còn biết kiểm tra lại câu trả lời của mình”.`);

  ADD(5, 'nghethuat', `
Tiếng trống vang lên, tấm mành trúc khẽ lay, mặt ao bỗng trở thành sân khấu. Chú Tễu mình trần, bụng phệ, tươi cười ra chào khán giả. Rồi đôi rồng phun nước, đàn vịt bơi lội, bác nông dân dắt trâu đi cày. Các con rối cử động nhịp nhàng khiến ai cũng ngỡ chúng biết bơi thật. Hết buổi diễn, tấm mành vén lên, các nghệ nhân bước ra, nước ngập đến ngang lưng. Hóa ra suốt buổi, họ đứng ngâm mình sau mành để điều khiển con rối bằng những chiếc sào dài. Khán giả vỗ tay mãi, vừa cho những con rối gỗ vừa cho những người giấu mình phía sau.
Sân khấu của múa rối nước ở đâu? = Trên mặt nước | Trên bục gỗ | Trong lều vải | Trên bãi cỏ >> Câu đầu bài: “mặt ao bỗng trở thành sân khấu”.
Nhân vật nào ra chào khán giả đầu tiên? = Chú Tễu | Bác nông dân | Đôi rồng | Đàn vịt >> Trong bài có câu: “Chú Tễu mình trần, bụng phệ, tươi cười ra chào khán giả. Rồi đôi rồng phun nước…”
Các nghệ nhân điều khiển con rối bằng gì? = Những chiếc sào dài | Điều khiển từ xa | Sợi chỉ buộc vào ngón tay | Bàn chân >> Bài viết: “điều khiển con rối bằng những chiếc sào dài”.
“Những người giấu mình phía sau” là ai? = Các nghệ nhân múa rối | Khán giả đến muộn | Những con rối gỗ | Người bán vé >> Họ đứng sau tấm mành suốt buổi diễn, chỉ bước ra khi buổi diễn kết thúc: đó là các nghệ nhân.
Vì sao khán giả vỗ tay cho cả các nghệ nhân? = Vì khâm phục sự vất vả, thầm lặng của họ | Vì họ hát rất hay | Vì họ phát quà | Vì buổi diễn quá ngắn >> Để có buổi diễn đẹp, các nghệ nhân phải ngâm mình dưới nước, khán giả hiểu điều đó nên cảm phục.

Trước cổng đình, ông Bảy ngồi nặn tò he. Đồ nghề của ông chỉ có một chiếc hòm gỗ, mấy nắm bột nếp nhuộm màu, một con dao nhỏ và bó que tre. Ông véo một chút bột đỏ, một chút bột vàng, xoay xoay, ấn ấn. Loáng một cái, chú gà trống đã vươn cổ như sắp gáy. Lũ trẻ quây kín, đứa xin con rồng, đứa xin bông hồng. Có cậu bé xin nặn siêu nhân, ông cười khà khà rồi nặn luôn. Ông bảo: “Trẻ con thích gì thì mình nặn nấy, nhưng ông vẫn tặng thêm một con trâu để các cháu nhớ quê mình.”
Ông Bảy nặn tò he bằng gì? = Bột nếp nhuộm màu | Đất sét | Bột gạo tẻ | Sáp ong >> Trong bài có câu: đồ nghề gồm “mấy nắm bột nếp nhuộm màu”.
Từ ngữ nào cho thấy ông Bảy nặn rất nhanh? = Loáng một cái | xoay xoay | quây kín | khà khà >> “Loáng một cái” là chỉ trong chốc lát đã xong chú gà trống.
Chú gà trống được tả như thế nào? = Vươn cổ như sắp gáy | Đang mổ thóc | Đang ngủ | Xòe cánh bay >> Bài viết: “chú gà trống đã vươn cổ như sắp gáy”.
Ông Bảy tặng thêm con trâu để làm gì? = Để các cháu nhớ quê hương | Vì bột còn thừa | Để bán được nhiều hơn | Vì ông chỉ biết nặn trâu >> Ông nói: “ông vẫn tặng thêm một con trâu để các cháu nhớ quê mình”.
Trong câu “Trẻ con thích gì thì mình nặn nấy, nhưng ông vẫn tặng thêm một con trâu”, kết từ “nhưng” nối hai ý có quan hệ gì? = Tương phản | Nguyên nhân – kết quả | Lựa chọn | Mục đích >> Vế trước: nặn theo ý trẻ; vế sau: vẫn thêm con vật theo ý ông. “Nhưng” nối hai ý trái chiều nhau.

Bức tường cuối hẻm trước đây loang lổ, đầy những tờ quảng cáo rách. Nhóm bạn của Quyên xin phép tổ dân phố được vẽ lại. Ngày đầu, các bạn cạo giấy, quét vôi trắng. Ngày thứ hai, cả nhóm phác hình bằng phấn. Rồi màu xanh hiện lên, màu của lũy tre. Rồi màu xanh trải rộng, màu của dòng sông. Rồi màu xanh vút cao, màu của bầu trời có cánh diều. Các cụ già mang ghế ra ngồi xem, chỉ chỗ này, góp ý chỗ kia. Từ ngày có bức tranh, không ai dán quảng cáo hay đổ rác ở đó nữa. Con hẻm cũ bỗng thành nơi cả xóm thích dừng chân.
Trước khi được vẽ, bức tường thế nào? = Loang lổ, đầy quảng cáo rách | Trắng tinh | Có tranh cũ rất đẹp | Đã bị đổ >> Câu đầu bài: “trước đây loang lổ, đầy những tờ quảng cáo rách”.
Việc đầu tiên các bạn làm là gì? = Cạo giấy, quét vôi trắng | Phác hình bằng phấn | Tô màu xanh | Mua ghế cho các cụ >> Bài viết: “Ngày đầu, các bạn cạo giấy, quét vôi trắng.” Phác hình là việc của ngày thứ hai.
Từ ngữ “Rồi màu xanh” được lặp lại ba lần là biện pháp gì? = Điệp ngữ | So sánh | Nhân hóa | Liệt kê tên riêng >> Lặp lại một từ ngữ để nhấn mạnh, gây ấn tượng gọi là điệp ngữ.
Cách lặp “Rồi màu xanh” có tác dụng gì? = Gợi bức tranh hiện dần lên với nhiều sắc xanh tươi mát | Cho biết các bạn chỉ có một hộp màu | Làm câu văn ngắn lại | Cho thấy các bạn vẽ sai >> Mỗi lần lặp lại mở ra một hình ảnh mới: lũy tre, dòng sông, bầu trời, như bức tranh đang lớn dần.
Bức tranh đã đem lại thay đổi gì cho con hẻm? = Sạch đẹp hơn, mọi người thích dừng chân | Ồn ào hơn | Nhiều quảng cáo hơn | Không ai đi qua nữa >> Bài viết: “không ai dán quảng cáo hay đổ rác ở đó nữa”, hẻm thành “nơi cả xóm thích dừng chân”.`);

  ADD(5, 'cuocsong', `
Ba mươi năm nay, ông Thuận chèo đò đưa học trò qua sông. Mùa hè nước êm, mùa lũ nước xiết, chưa hôm nào ông để lũ trẻ lỡ buổi học. Ông bắt đứa nào cũng phải mặc áo phao, đứa nào quên ông nhất định không cho xuống đò. Có đứa phụng phịu, ông chỉ nói: “Chữ thì mai học bù được, người thì không bù được đâu cháu ạ!”. Năm nay, cây cầu mới khánh thành, con đò được kéo lên bờ. Ngày cuối, lũ trẻ xếp hàng tặng ông một bức tranh vẽ dòng sông, con đò và mái tóc bạc của ông. Ông Thuận cười mà mắt đỏ hoe.
Ông Thuận làm công việc gì? = Chèo đò đưa học trò qua sông | Xây cầu | Đánh cá | Dạy học >> Câu đầu bài: “Ba mươi năm nay, ông Thuận chèo đò đưa học trò qua sông.”
Ông Thuận nhất định không cho ai xuống đò? = Bạn nào quên mặc áo phao | Bạn nào đến muộn | Bạn nào nói chuyện | Bạn nào không có tiền >> Bài viết: phải mặc áo phao, “đứa nào quên ông nhất định không cho xuống đò”.
Câu nói của ông Thuận có ý gì? = Tính mạng con người quan trọng nhất | Không cần đi học | Phải học bù thật nhiều | Qua sông rất dễ >> Buổi học lỡ còn học bù được, tính mạng mất đi thì không lấy lại được.
Vì sao con đò được kéo lên bờ? = Vì đã có cây cầu mới | Vì đò bị hỏng | Vì ông Thuận bị ốm | Vì hết học trò >> Trong bài có câu: “cây cầu mới khánh thành, con đò được kéo lên bờ”.
Câu “Cây cầu mới khánh thành, con đò được kéo lên bờ.” là câu ghép vì: = có hai vế, mỗi vế đủ chủ ngữ và vị ngữ | có dấu phẩy | có nhiều danh từ | dài hơn mười chữ >> Vế 1: cây cầu mới / khánh thành; vế 2: con đò / được kéo lên bờ. Có dấu phẩy chưa chắc đã là câu ghép.

Tan học, trời đổ mưa như trút. Hiếu mặc áo mưa định chạy về thì thấy Vân, cô bạn mới chuyển đến, đứng nép dưới mái hiên. Hiếu ngập ngừng rồi giơ áo mưa ra: “Cậu mặc đi, nhà tớ gần lắm!”. Vân lắc đầu: “Nhà tớ xa thật, nhưng cậu ướt thì tớ cũng không vui.”. Hai đứa nhìn nhau, phì cười. Cuối cùng, chiếc áo mưa được căng ra, mỗi đứa giữ một đầu, vừa chạy vừa hét. Về đến nhà, vai Hiếu ướt một bên, vai Vân ướt một bên. Mẹ hỏi có lạnh không, Hiếu lắc đầu. Lạ thật, cậu chỉ thấy ấm.
Vân là ai? = Bạn mới chuyển đến | Em gái Hiếu | Chị lớp trên | Hàng xóm lâu năm >> Bài viết: “Vân, cô bạn mới chuyển đến”.
Vì sao lúc đầu Vân không nhận áo mưa? = Vì không muốn Hiếu bị ướt | Vì áo mưa bị rách | Vì nhà Vân rất gần | Vì Vân thích tắm mưa >> Vân nói: “cậu ướt thì tớ cũng không vui”.
Hai bạn giải quyết bằng cách nào? = Cùng căng chiếc áo mưa che chung | Đợi mưa tạnh | Gọi bố mẹ đến đón | Mượn thêm áo mưa >> Trong bài có câu: “chiếc áo mưa được căng ra, mỗi đứa giữ một đầu”.
Chi tiết “vai Hiếu ướt một bên, vai Vân ướt một bên” cho thấy điều gì? = Hai bạn chia đều áo mưa cho nhau | Áo mưa bị thủng | Hai bạn cãi nhau | Hiếu giành phần hơn >> Mỗi bạn đều được che một bên vai, chịu ướt một bên vai: không ai giành phần hơn.
Vì sao Hiếu “chỉ thấy ấm”? = Vì vui khi có tình bạn, biết sẻ chia | Vì nhà bật lò sưởi | Vì trời hết mưa | Vì mặc nhiều áo >> “Ấm” ở đây là ấm lòng: Hiếu vui vì đã giúp bạn và có thêm một người bạn.

Mẹ dạy tôi nấu cơm từ khi tôi học lớp Bốn. Mẹ xúc gạo, nhặt từng hạt thóc còn sót, rồi bảo tôi xòe tay ra. Mẹ đặt vào lòng bàn tay tôi một hạt gạo: “Con đoán xem hạt này đi qua tay bao nhiêu người?”. Tôi đếm: người cày, người cấy, người gặt, người phơi, người xay. Mẹ gật đầu, thêm vào: “Còn người đắp đê, người đào mương, người thức đêm canh nước nữa.”. Tôi nhìn hạt gạo bé xíu mà thấy nó nặng hẳn lên. Từ hôm ấy, tôi không bao giờ bỏ thừa cơm. Vì hiểu, tôi biết ơn; vì biết ơn, tôi trân trọng.
Mẹ đặt gì vào lòng bàn tay bạn nhỏ? = Một hạt gạo | Một hạt thóc | Một nắm cơm | Một đồng tiền >> Bài viết: “Mẹ đặt vào lòng bàn tay tôi một hạt gạo”. Hạt thóc là thứ mẹ nhặt bỏ ra.
Mẹ kể thêm những người nào? = Người đắp đê, đào mương, canh nước | Người cày, người cấy | Người gặt, người phơi | Người nấu cơm, người rửa bát >> Người cày, cấy, gặt, phơi, xay là bạn nhỏ kể; mẹ thêm người đắp đê, đào mương, thức đêm canh nước.
Vì sao bạn nhỏ thấy hạt gạo “nặng hẳn lên”? = Vì hiểu trong đó có công sức của rất nhiều người | Vì hạt gạo bị ướt | Vì tay bạn mỏi | Vì mẹ đặt thêm gạo >> Hạt gạo không nặng lên thật; bạn cảm thấy nó quý giá hơn khi biết bao người vất vả làm ra.
Bài đọc khuyên em điều gì? = Trân trọng hạt gạo và biết ơn người lao động | Nên ăn thật nhiều cơm | Phải học nấu cơm từ nhỏ | Nên đi làm ruộng >> Hai câu cuối nêu điều đó: không bỏ thừa cơm, biết ơn và trân trọng.
Trong câu “Vì hiểu, tôi biết ơn”, từ “vì” chỉ quan hệ gì? = Nguyên nhân | Mục đích | Tương phản | Thời gian >> “Vì hiểu” là lí do khiến bạn nhỏ biết ơn, nên “vì” chỉ nguyên nhân.

Điểm trường của cô Lụa nằm trên đỉnh dốc, chỉ có một lớp học và mười bốn học sinh. Mùa mưa, đường lầy đến mức xe máy phải quấn xích vào bánh mới đi được. Có tuần, cô ngủ lại trường vì suối dâng cao. Ban ngày cô dạy chữ, buổi chiều cô trồng rau, nuôi gà để bữa trưa của các em có thêm thịt, thêm canh. Nhiều người hỏi sao cô không xin về xuôi. Cô kể, ngày đầu tiên lên đây, một em bé dúi vào tay cô quả trứng còn ấm rồi chạy biến. “Tôi còn nợ các em quả trứng ấy.”, cô cười. Món nợ của cô đến nay đã tám năm.
Điểm trường của cô Lụa có bao nhiêu học sinh? = Mười bốn | Mười | Bốn mươi | Tám >> Câu đầu bài: “chỉ có một lớp học và mười bốn học sinh”. Tám là số năm cô ở lại.
Cô Lụa trồng rau, nuôi gà để làm gì? = Để bữa trưa của học sinh ngon hơn | Để đem bán ở chợ | Để làm quà về xuôi | Để dạy môn Khoa học >> Trong bài có câu: “để bữa trưa của các em có thêm thịt, thêm canh”.
Ngày đầu tiên, em bé tặng cô vật gì? = Một quả trứng | Một bó rau | Một con gà | Một bông hoa >> Bài viết: “một em bé dúi vào tay cô quả trứng còn ấm rồi chạy biến”.
“Món nợ” của cô Lụa thực ra là gì? = Tình cảm của cô với học trò | Số tiền cô vay | Quả trứng phải trả lại | Công việc cô chưa làm xong >> Cô nói vui là “nợ”; điều giữ cô ở lại là tình thương yêu của các em dành cho cô và của cô dành cho các em.
Từ nào nói đúng nhất về cô Lụa? = tận tụy | khắt khe | nóng tính | nhút nhát >> Cô vượt đường khó, ở lại trường, chăm cả bữa ăn cho học sinh suốt tám năm: đó là sự tận tụy.`);

  ADD(5, 'trammien', `
Tháng Ba Tây Nguyên, hoa cà phê nở trắng trời. Chỉ sau một đêm, những triền đồi xanh sẫm bỗng khoác lên mình tấm áo tinh khôi. Hoa kết thành từng chùm dày, chạy dọc theo cành như những bông tuyết. Hương hoa thơm nồng, quyến rũ ong từ khắp nơi bay về. Mùa hoa ấy ngắn lắm, chỉ độ một tuần là tàn. Nhưng người trồng cà phê không tiếc, bởi hoa rụng xuống là lúc quả non bắt đầu nhú. Họ đi giữa vườn, nâng niu từng cành, thầm mong một vụ mùa no đủ.
Hoa cà phê ở Tây Nguyên trong bài nở vào tháng nào? = Tháng Ba | Tháng Năm | Tháng Chín | Tháng Mười hai >> Câu đầu bài: “Tháng Ba Tây Nguyên, hoa cà phê nở trắng trời.”
Những chùm hoa được so sánh với gì? = Những bông tuyết | Những đám mây | Những tấm áo | Những chú ong >> Trong bài có câu: hoa “chạy dọc theo cành như những bông tuyết”.
Mùa hoa kéo dài khoảng bao lâu? = Một tuần | Một ngày | Một tháng | Ba tháng >> Bài viết: “Mùa hoa ấy ngắn lắm, chỉ độ một tuần là tàn.”
Vì sao người trồng cà phê không tiếc khi hoa rụng? = Vì lúc đó quả non bắt đầu nhú | Vì hoa có mùi khó chịu | Vì họ có nhiều loài hoa khác | Vì hoa không đẹp >> Trong bài có câu: “bởi hoa rụng xuống là lúc quả non bắt đầu nhú”.
Từ “Họ” ở câu cuối liên kết với câu trước bằng cách nào? = Thay thế cho “người trồng cà phê” | Lặp lại từ “hoa” | Dùng từ ngữ nối | Không liên kết >> “Họ” là đại từ thay cho “người trồng cà phê” ở câu trước, vừa liên kết vừa tránh lặp từ.

Mỗi năm, đến lễ hội Ok Om Bok, bà con Khmer ở Sóc Trăng lại nô nức đi xem đua ghe ngo. Chiếc ghe dài hơn hai mươi mét, đầu và đuôi cong vút, thân vẽ hoa văn sặc sỡ. Trên ghe có mấy chục tay chèo ngồi thành hai hàng. Người chỉ huy thổi còi, cả đội cùng cúi, cùng quạt, mái chèo bổ xuống nước đều tăm tắp. Ghe lao đi như một mũi tên. Trên bờ, tiếng trống, tiếng hò reo dậy cả khúc sông. Để thắng cuộc, sức khỏe thôi chưa đủ. Quan trọng hơn, mọi tay chèo phải chung một nhịp. Vì thế, người ta nói ghe ngo chạy bằng sự đồng lòng.
Lễ hội đua ghe ngo trong bài diễn ra ở đâu? = Sóc Trăng | Hà Nội | Huế | Đà Lạt >> Câu đầu bài nhắc tới “bà con Khmer ở Sóc Trăng”.
Chiếc ghe ngo có hình dáng thế nào? = Dài, đầu và đuôi cong vút | Ngắn và tròn | Vuông vức | Có mái che >> Trong bài có câu: “Chiếc ghe dài hơn hai mươi mét, đầu và đuôi cong vút”.
Điều gì quan trọng nhất để thắng cuộc? = Mọi tay chèo chung một nhịp | Ghe phải thật đẹp | Còi phải thật to | Khán giả thật đông >> Bài viết: “Quan trọng hơn, mọi tay chèo phải chung một nhịp.”
“Ghe ngo chạy bằng sự đồng lòng” có nghĩa là gì? = Cả đội đoàn kết thì ghe mới đi nhanh | Ghe chạy bằng máy | Ghe chạy nhờ gió | Ghe chỉ cần người chỉ huy >> Mái chèo phải bổ xuống cùng lúc, nên sự đoàn kết của cả đội tạo nên sức mạnh cho ghe.
Từ ngữ “Vì thế” ở câu cuối dùng để làm gì? = Nối câu cuối với các câu trước | Chỉ nơi chốn | Thay cho từ “ghe ngo” | Nêu tên lễ hội >> “Vì thế” là từ ngữ nối, cho biết câu cuối là kết quả rút ra từ điều nói ở các câu trước.

Ở làng gốm ven sông, đất cũng biết kể chuyện. Đất sét được nhào kĩ đến khi dẻo quánh, rồi đặt lên bàn xoay. Đôi tay bác Thành khum khum, vuốt nhẹ, khối đất từ từ cao lên, phình ra, thành chiếc bình. Chiếc bình ấy được phơi khô, vẽ hoa, tráng men rồi đưa vào lò. Lửa cháy suốt mấy ngày đêm, người thợ cũng thức theo lửa. Lúc mở lò là lúc hồi hộp nhất. Có mẻ men lên xanh ngọc, trong veo; có mẻ nứt gần hết. Bác Thành cầm chiếc bình nứt, không giận: “Nó nhắc tôi rằng lửa còn điều chưa nói hết.”. Bác lại nhào đất, làm lại từ đầu.
Chiếc bình được tạo hình trên dụng cụ nào? = Bàn xoay | Khuôn gỗ | Lò nung | Máy ép >> Bài viết: đất sét được nhào kĩ “rồi đặt lên bàn xoay”.
Thứ tự đúng của các việc làm gốm là: = nhào đất, tạo hình, phơi khô, vẽ và tráng men, nung | tạo hình, nung, nhào đất, phơi khô, vẽ và tráng men | nung, vẽ và tráng men, nhào đất, tạo hình, phơi khô | vẽ và tráng men, nhào đất, nung, phơi khô, tạo hình >> Đọc từ câu 2 đến câu 4: nhào đất → bàn xoay tạo hình → phơi khô → vẽ hoa, tráng men → đưa vào lò.
Lúc nào hồi hộp nhất với người thợ? = Lúc mở lò | Lúc nhào đất | Lúc vẽ hoa | Lúc phơi bình >> Trong bài có câu: “Lúc mở lò là lúc hồi hộp nhất.” Khi ấy mới biết mẻ gốm đẹp hay hỏng.
Thái độ của bác Thành trước chiếc bình nứt thế nào? = Bình tĩnh, coi đó là bài học để làm lại | Tức giận đập vỡ bình | Buồn bã bỏ nghề | Đổ lỗi cho người khác >> Bác “không giận”, nói chiếc bình nhắc mình còn điều phải học, rồi “làm lại từ đầu”.
Hai câu “… thành chiếc bình. Chiếc bình ấy được phơi khô…” liên kết với nhau bằng cách nào? = Lặp từ ngữ “chiếc bình” | Dùng từ ngữ nối “nhưng” | Dùng đại từ “họ” | Không liên kết >> Từ “chiếc bình” ở câu trước được nhắc lại ở đầu câu sau: đó là lặp từ ngữ.`);

  ADD(5, 'chaong', `
Chu Văn An là người thầy nổi tiếng đời Trần. Ông tính tình ngay thẳng, học vấn uyên bác nên học trò theo học rất đông. Nhiều người sau này làm quan to, khi về thăm thầy vẫn giữ lễ kính cẩn. Ai có điều chưa phải, thầy nghiêm khắc chỉ bảo ngay. Khi làm việc trong triều, thấy một số kẻ nịnh thần làm hại dân, ông đã dâng sớ xin vua trừng trị bảy người. Vua không nghe, ông liền từ quan, về vùng núi Chí Linh dạy học, viết sách. Ông mất, được thờ ở Văn Miếu. Đến nay, nhiều ngôi trường trên cả nước mang tên người thầy đáng kính ấy.
Chu Văn An sống ở đời nào? = Đời Trần | Đời Lý | Đời Nguyễn | Đời Lê >> Câu đầu bài: “Chu Văn An là người thầy nổi tiếng đời Trần.”
Ông dâng sớ xin vua điều gì? = Trừng trị bảy kẻ nịnh thần | Cho mình làm quan to | Xây thêm trường học | Cho học trò nghỉ học >> Bài viết: “ông đã dâng sớ xin vua trừng trị bảy người” là những kẻ nịnh thần làm hại dân.
Vì sao ông từ quan? = Vì vua không nghe lời khuyên đúng của ông | Vì ông bị ốm | Vì học trò quá ít | Vì ông muốn đi du lịch >> Trong bài có câu: “Vua không nghe, ông liền từ quan”.
Việc dâng sớ cho thấy ông là người thế nào? = Ngay thẳng, thương dân | Nhút nhát | Tham chức quyền | Nóng nảy >> Ông dám nói điều đúng với vua để bảo vệ dân, dù có thể gặp nguy hiểm.
“Người thầy đáng kính ấy” ở câu cuối thay thế cho từ ngữ nào? = Chu Văn An | Vua Trần | Bảy kẻ nịnh thần | Học trò cũ >> Cả bài nói về Chu Văn An; cụm từ này thay cho tên ông để khỏi lặp lại.

Tủ kính nhà tôi có một chiếc đèn dầu nhỏ, vỏ làm từ vỏ đạn. Đó là chiếc đèn bà ngoại mang về từ Trường Sơn. Năm mười chín tuổi, bà vào đội thanh niên xung phong mở đường. Bom vừa dứt, các cô gái đã lao ra san lấp hố bom cho xe kịp qua. Đêm tối, bà cầm chiếc đèn này đứng làm cọc tiêu, che ánh sáng chỉ đủ cho người lái xe thấy mép đường. Tôi hỏi bà có sợ không. Bà cười: “Sợ chứ, nhưng xe không qua được thì bà còn sợ hơn.”. Mỗi lần lau chiếc đèn, tôi lại thấy con đường mình đi học hôm nay thật bình yên.
Vỏ chiếc đèn dầu được làm từ gì? = Vỏ đạn | Vỏ hộp sữa | Ống tre | Thủy tinh >> Câu đầu bài: “một chiếc đèn dầu nhỏ, vỏ làm từ vỏ đạn”.
Ban đêm, bà dùng chiếc đèn để làm gì? = Đứng làm cọc tiêu chỉ đường cho xe | Đọc sách | Nấu cơm | Tìm đồ bị mất >> Bài viết: “bà cầm chiếc đèn này đứng làm cọc tiêu… cho người lái xe thấy mép đường”.
Vì sao phải che bớt ánh sáng của đèn? = Để địch khó phát hiện | Để tiết kiệm dầu | Vì đèn quá nóng | Vì trời có trăng >> Bài không nói thẳng, em suy ra: nơi đây có bom, đèn sáng quá thì máy bay địch dễ thấy.
Câu trả lời của bà cho thấy điều gì? = Bà đặt nhiệm vụ lên trên nỗi sợ của mình | Bà không biết sợ là gì | Bà không nhớ chuyện cũ | Bà sợ đi xe >> Bà nhận là có sợ, nhưng sợ xe không qua được hơn, nghĩa là bà nghĩ tới nhiệm vụ trước.
Câu cuối bài thể hiện tình cảm gì của bạn nhỏ? = Biết ơn những người đã giữ gìn hòa bình | Tiếc chiếc đèn cũ | Lo lắng khi đi học | Thích sưu tầm đồ cổ >> Nhìn chiếc đèn, bạn hiểu con đường bình yên hôm nay có được nhờ sự hi sinh của lớp người đi trước.

Cuối năm 1945, nước ta vừa giành được độc lập thì nạn đói vẫn đe dọa khắp nơi. Chủ tịch Hồ Chí Minh kêu gọi đồng bào “cứ mười ngày nhịn ăn một bữa”, lấy số gạo ấy cứu dân nghèo. Bác gương mẫu làm trước. Đến ngày nhịn ăn, Bác tự tay mang phần gạo của mình bỏ vào hũ. Từ thành phố đến làng quê, đâu đâu cũng có những “hũ gạo cứu đói”. Người có nhiều góp nhiều, người có ít góp ít. Bên cạnh đó, phong trào tăng gia sản xuất lan rộng, bờ ao, góc vườn cũng được trồng ngô, trồng khoai. Nhờ toàn dân chung sức, nạn đói dần bị đẩy lùi.
Bác Hồ kêu gọi đồng bào làm gì? = Mười ngày nhịn ăn một bữa để lấy gạo cứu đói | Mỗi ngày nhịn ăn một bữa | Bán gạo lấy tiền | Không trồng lúa nữa >> Lời kêu gọi trong ngoặc kép: “cứ mười ngày nhịn ăn một bữa”, lấy số gạo ấy cứu dân nghèo.
Chi tiết nào cho thấy Bác gương mẫu? = Tự tay mang phần gạo của mình bỏ vào hũ | Viết thư cho đồng bào | Đi thăm các làng quê | Trồng ngô bên bờ ao >> Bài viết: “Bác gương mẫu làm trước… Bác tự tay mang phần gạo của mình bỏ vào hũ.”
“Người có nhiều góp nhiều, người có ít góp ít” nói lên điều gì? = Ai cũng góp sức theo khả năng của mình | Ai cũng góp như nhau | Chỉ người giàu mới góp | Không ai muốn góp >> Mỗi người có khả năng khác nhau nhưng đều chung tay.
Ngoài góp gạo, nhân dân còn làm gì để chống đói? = Tăng gia sản xuất, trồng ngô, khoai | Mua gạo nước ngoài | Chuyển ra thành phố | Đi săn bắn >> Trong bài có câu: “phong trào tăng gia sản xuất lan rộng, bờ ao, góc vườn cũng được trồng ngô, trồng khoai”.
Thành ngữ, tục ngữ nào hợp với việc làm trong bài? = Lá lành đùm lá rách | Học thầy không tày học bạn | Có công mài sắt, có ngày nên kim | Trăm nghe không bằng một thấy >> Người no hơn nhường phần giúp người đói: đúng với “Lá lành đùm lá rách”.`);

  ADD(5, 'thegioi', `
Lớp 5B kết bạn qua thư với một lớp học ở Nhật Bản. Bức thư đầu tiên bay sang kèm theo mấy chiếc lá bàng ép khô và tấm ảnh cả lớp mặc áo dài. Ba tuần sau, thư trả lời đến. Các bạn Nhật gửi những con hạc giấy và kể về trường mình: tan học, học sinh tự lau lớp, xếp ghế gọn gàng rồi mới về. Đọc xong, bạn Quang giơ tay: “Hay lớp mình cũng thử một tuần xem sao?”. Một tuần thành một tháng, rồi thành thói quen. Trong bức thư tiếp theo, lớp 5B viết: “Cảm ơn các bạn đã tặng chúng tớ một lớp học sạch hơn!”.
Lớp 5B kết bạn với lớp học ở nước nào? = Nhật Bản | Hàn Quốc | Pháp | Lào >> Câu đầu bài: “Lớp 5B kết bạn qua thư với một lớp học ở Nhật Bản.”
Lớp 5B gửi kèm thư những gì? = Lá bàng ép khô và ảnh cả lớp | Hạc giấy | Áo dài | Bánh kẹo >> Bài viết: “kèm theo mấy chiếc lá bàng ép khô và tấm ảnh cả lớp mặc áo dài”. Hạc giấy là quà của các bạn Nhật.
Lớp 5B học được điều gì từ các bạn Nhật? = Tự dọn lớp sau giờ học | Gấp hạc giấy | Mặc áo dài | Viết thư bằng tiếng Nhật >> Các bạn Nhật tự lau lớp, xếp ghế; Quang đề nghị lớp mình làm thử và việc đó thành thói quen.
Vì sao lớp 5B viết “các bạn đã tặng chúng tớ một lớp học sạch hơn”? = Vì nhờ noi theo các bạn Nhật mà lớp sạch hơn | Vì các bạn Nhật sang dọn lớp | Vì các bạn Nhật gửi tiền | Vì lớp được xây mới >> Các bạn Nhật không sang dọn; món quà ở đây là một thói quen tốt.
Từ “bay” trong câu “Bức thư đầu tiên bay sang” được dùng với nghĩa nào? = Nghĩa chuyển: được gửi đi xa | Nghĩa gốc: vỗ cánh trên không | Bị gió cuốn mất | Bị phai màu >> Bức thư không có cánh; “bay sang” nghĩa là được gửi đến một nơi xa, đó là nghĩa chuyển.

Sáng Chủ nhật, câu lạc bộ “Biển xanh” của trường tôi ra bãi biển nhặt rác. Chưa đầy hai giờ, chúng tôi gom được hơn ba mươi bao, phần lớn là vỏ chai, ống hút và lưới đánh cá rách. Một du khách đang chụp ảnh thấy vậy liền cất máy, xắn tay áo làm cùng. Rồi thêm một gia đình, thêm một nhóm sinh viên. Đến trưa, bãi cát sạch bong. Thế nhưng, thầy phụ trách không cho chúng tôi về ngay. Thầy bảo mỗi bạn viết ra một món đồ nhựa mình sẽ thôi dùng. Tôi viết: “Ống hút.”. Thầy nói nhặt rác là chữa phần ngọn, bớt xả rác mới là chữa phần gốc.
Phần lớn rác nhặt được là gì? = Vỏ chai, ống hút, lưới rách | Lá cây khô | Quần áo cũ | Giấy báo >> Trong bài có câu: “phần lớn là vỏ chai, ống hút và lưới đánh cá rách”.
Người du khách đã làm gì khi thấy các bạn nhặt rác? = Cất máy ảnh, cùng nhặt rác | Chụp ảnh các bạn | Bỏ đi chỗ khác | Cho các bạn tiền >> Bài viết: du khách “liền cất máy, xắn tay áo làm cùng”.
Chi tiết ngày càng nhiều người tham gia cho thấy điều gì? = Việc tốt có sức lan tỏa | Bãi biển quá rộng | Mọi người được trả công | Các bạn làm quá chậm >> Không ai mời mà người này thấy người kia làm tốt nên cùng làm theo.
Theo thầy, “chữa phần gốc” là làm gì? = Bớt xả rác | Nhặt rác nhiều hơn | Trồng cây trên cát | Rửa sạch bãi biển >> Thầy nói: “bớt xả rác mới là chữa phần gốc”. Còn nhặt rác chỉ là “phần ngọn”.
Từ ngữ “Thế nhưng” nối câu với câu trước theo quan hệ gì? = Tương phản | Nguyên nhân | Thời gian | Bổ sung ví dụ >> Bãi cát đã sạch, tưởng được về; “Thế nhưng” thầy chưa cho về: hai ý trái với nhau.

Bạn đã bao giờ nghĩ một thành phố cũng biết “lắng nghe” chưa? Ở nhiều thành phố thông minh, cột đèn đường tự sáng hơn khi có người đi qua và dịu xuống khi đường vắng. Thùng rác gắn cảm biến sẽ báo về trung tâm khi sắp đầy. Đèn giao thông đếm số xe để đổi thời gian đèn xanh, nhờ đó giảm tắc đường. Những việc nhỏ ấy giúp tiết kiệm điện, xăng và thời gian của hàng triệu người. Tuy nhiên, máy móc không làm thay được tất cả. Một thành phố chỉ thật sự thông minh khi người dân biết nhường nhau trên đường, giữ vỉa hè sạch và tắt đèn khi ra khỏi phòng.
Cột đèn đường ở thành phố thông minh hoạt động thế nào? = Sáng hơn khi có người, dịu xuống khi vắng | Sáng như nhau cả đêm | Chỉ sáng khi trời mưa | Phải có người bật tắt >> Trong bài có câu: “cột đèn đường tự sáng hơn khi có người đi qua và dịu xuống khi đường vắng”.
Đèn giao thông đếm số xe để làm gì? = Đổi thời gian đèn xanh, giảm tắc đường | Phạt người đi nhanh | Thu tiền gửi xe | Báo số người trong thành phố >> Bài viết: “đếm số xe để đổi thời gian đèn xanh, nhờ đó giảm tắc đường”.
Dấu ngoặc kép ở từ “lắng nghe” cho biết điều gì? = Từ được dùng với ý nghĩa đặc biệt | Đó là lời nói trực tiếp | Đó là tên thành phố | Đó là tên một cuốn sách >> Thành phố không có tai; “lắng nghe” ở đây là nhận biết nhu cầu của người dân nhờ máy móc.
Theo bài, khi nào thành phố thật sự thông minh? = Khi người dân có ý thức trong cuộc sống | Khi có thật nhiều máy móc | Khi có nhiều cột đèn | Khi không còn xe cộ >> Câu cuối: khi người dân “biết nhường nhau trên đường, giữ vỉa hè sạch và tắt đèn khi ra khỏi phòng”.
Từ ngữ “Tuy nhiên” trong bài có tác dụng gì? = Nối câu, báo hiệu ý trái với ý trước | Nêu nguyên nhân | Chỉ thời gian | Kết thúc bài >> Trước đó kể lợi ích của máy móc; “Tuy nhiên” chuyển sang ý ngược lại: máy móc không làm thay được tất cả.`);

  /* ================= LỜI GIẢI CHO CÁC ĐOẠN CÓ SẴN ================= */
  /* mỗi đoạn một khối, mỗi dòng là lời giải của một câu, đúng thứ tự câu trong RD */
  const EX = (g, th, src) => src.trim().split(/\n\s*\n/).forEach((b, i) => {
    const P = OLD[g + th][i], ls = b.trim().split('\n').map(x => x.trim());
    if (!P || ls.length !== P.qs.length) throw Error('docthem.js: lệch lời giải ' + g + th + i);
    P.qs.forEach((q, k) => { q[3] = ls[k]; });
  });
  EX(3, 'traiNghiem', `
Câu đầu bài: “lớp 3A đi cắm trại ở bãi cỏ ven hồ”.
Trong bài có câu: “Minh được giao việc thổi bóng bay để trang trí.” Dựng lều, nhặt cành khô là việc của các bạn khác.
Bài viết: “Tối đến, cả lớp quây quần bên đống lửa trại, cùng hát những bài ca quen thuộc.” Kéo co là trò chơi buổi chiều.
Minh nghĩ “Đây là chuyến đi vui nhất của mình!”: từ “vui nhất” cho thấy bạn rất thích thú.
“dựng” là việc các bạn làm. “lều”, “các bạn” là từ chỉ sự vật.

Câu đầu bài: “bố dạy Na tập bơi ở bể bơi gần nhà”.
Trong bài có câu: “Lúc đầu, Na sợ lắm, cứ bám chặt lấy thành bể.”
Bố nói: “Con cứ thả lỏng người, bố ở ngay đây.”
Bài viết: “Đến ngày thứ ba, Na đã bơi được mấy mét.”
“Sung sướng” là rất vui, có nghĩa giống với “vui mừng”. Na “sung sướng reo lên” vì đã biết bơi.`);
  EX(3, 'truong', `
Câu đầu bài: “Góc thư viện của lớp em nằm cạnh cửa sổ.”
Trong bài có câu: “Sách do các bạn mang từ nhà đến góp.”
Bài viết: “Bạn Lan làm thủ thư, ghi chép cẩn thận ai mượn cuốn nào.”
“Đọc say sưa” là đọc rất chăm chú, thích thú, không để ý gì xung quanh nữa.
Câu cuối: “Nhờ có góc thư viện, cả lớp ai cũng thích đọc sách hơn.”

Bài viết: “giọng nói ấm áp như nắng sớm”. Sự vật đứng sau từ “như” là hình ảnh so sánh.
Trong bài có câu: “cô mang đến một chậu hoa nhỏ đặt trên bàn”.
Bài viết: “cả lớp thay nhau tưới nước, nhổ cỏ cho chậu hoa”.
Cô bảo “Mỗi ngày các con chăm một chút, hoa sẽ nở thật đẹp”: việc gì chăm chỉ mỗi ngày cũng có kết quả tốt.
Từ “như” nối hai sự vật được so sánh: giọng nói và nắng sớm.`);
  EX(3, 'giadinh', `
Trong bài có câu: “mẹ hỏi han hai chị em về bài vở”. Kể chuyện ở cơ quan là việc của bố.
Bài viết: “Em cũng gắp lại cho bà miếng trứng mềm vì bà đã yếu răng.” Từ “vì” chỉ lí do.
Bài viết: “chị rửa bát, em lau bàn, bố mẹ pha ấm trà nóng”.
Mọi người gắp thức ăn cho nhau, cùng làm việc nhà, “căn bếp nhỏ lúc nào cũng rộn tiếng cười”.
“Quây quần bên mâm cơm” là cả nhà ngồi gần bên nhau, đông đủ và vui vẻ.

Câu đầu bài: “Ông em năm nay đã bảy mươi tuổi nhưng vẫn rất khỏe.”
Trong bài có câu: “Sáng nào ông cũng dậy sớm tập thể dục rồi ra vườn chăm cây.”
Bài viết: “Những buổi chiều, hai ông cháu ngồi dưới gốc cây, ông kể chuyện ngày xưa.”
“Khỏe” là có sức lực tốt; trái nghĩa là “yếu”. “Mạnh” lại có nghĩa gần giống “khỏe”.`);
  EX(3, 'congdong', `
Câu đầu bài: “Sáng chủ nhật, cả khu phố em tổ chức trồng cây.”
Bài viết: “Người lớn đào hố, trẻ em xách nước.”
Trong bài có câu: “Bác tổ trưởng chia cho mỗi nhà một cây sấu non.”
“Mồ hôi nhễ nhại” là mệt, “miệng vẫn cười tươi” là vui: mọi người làm việc hăng hái.
Người lớn, trẻ em đều góp sức để khu phố có thêm bóng mát.

Câu đầu bài: “Trường em có bác bảo vệ tên là Tư.”
Trong bài có câu: “Trời mưa, bác cầm ô đưa các bạn nhỏ từ cổng vào lớp.”
Bài viết: “bác dắt bạn vào phòng bảo vệ, rót nước cho bạn uống rồi gọi điện cho gia đình”.
Câu cuối: “Chúng em ai cũng quý mến bác.” Từ “quý mến” chỉ tình cảm yêu quý.`);
  EX(3, 'thiennhien', `
Câu đầu bài: “Trời đang nắng chang chang bỗng tối sầm lại.”
Trong bài có câu: “Những hạt mưa trắng xóa như ai đang rắc muối khắp sân.”
“lộp độp” là tiếng mưa rơi. “ào ào” là tiếng gió; “xoay tít” tả lá cây; “chang chang” tả nắng.
Câu cuối: “cây cối tươi xanh như vừa được tắm mát”.

Câu đầu bài: “Sau nhà bà ngoại có một dòng suối nhỏ.”
Bài viết: “Nước suối trong veo, nhìn rõ cả những viên sỏi trắng dưới đáy.”
Trong bài có câu: “Tiếng suối róc rách suốt ngày đêm như tiếng đàn.”
“trong veo” cho biết nước suối thế nào nên là từ chỉ đặc điểm. “nước”, “suối” chỉ sự vật.`);
  EX(3, 'baihoc', `
Câu đầu bài: “Mùa hè, kiến cần mẫn tha từng hạt thóc về tổ.”
Kiến đáp: “Tớ phải dành dụm cho mùa đông.”
Trong bài có câu: “Châu chấu đói lả, phải tìm đến nhà kiến xin ăn.”
Kiến chăm chỉ, biết chuẩn bị trước nên no đủ; châu chấu mải chơi nên bị đói.
“Cần mẫn” là siêng năng, chịu khó, có nghĩa giống “chăm chỉ”.

Câu đầu bài: “Tí làm vỡ chiếc bình hoa của mẹ”.
Trong bài có câu: “Tí sợ quá, định giấu các mảnh vỡ dưới gầm tủ.” Từ “định” cho biết đó là ý nghĩ lúc đầu.
Mẹ nói: “Mẹ vui vì con đã dám nhận lỗi.”
Tí kể thật nên được mẹ tha lỗi và thấy “nhẹ nhõm hẳn”: trung thực luôn tốt hơn giấu lỗi.`);
  EX(3, 'datnuoc', `
Câu đầu bài: “Ở nơi địa đầu phía bắc của Tổ quốc… có cột cờ Lũng Cú.”
Trong bài có câu: “Lá cờ đỏ sao vàng trên đỉnh cột tung bay giữa trời mây.”
Bài viết: “du khách có thể ngắm những thửa ruộng bậc thang và những bản làng nhỏ xinh”.
Câu cuối: “Ai đến đây cũng thấy tự hào về đất nước mình.”

Câu đầu bài: “Quê em ở miền Tây Nam Bộ”.
Trong bài có câu: “Người dân đi lại chủ yếu bằng xuồng, ghe.” Vùng này có nhiều kênh nên đi thuyền tiện hơn.
Bài viết: “Sáng sớm, chợ nổi họp ngay trên sông”.
“Những dòng kênh xanh chằng chịt” là có rất nhiều kênh, đan xen vào nhau như mạng lưới.`);
  EX(3, 'traidat', `
Câu đầu bài: “Bống thấy nhiều chai nhựa bị vứt bừa bên đường”.
Bài viết: “Hai chị em cắt chai làm thành những chậu cây nhỏ xinh, trồng rau thơm”.
Mẹ khen: “Các con vừa làm đẹp nhà, vừa bảo vệ môi trường.”
Câu cuối: “Bống vui lắm, định rủ cả lớp cùng làm.”

Câu đầu bài: “Mỗi khi đánh răng, Bin luôn khóa vòi nước lại.”
Trong bài có câu: “Bin còn dùng nước vo gạo để tưới cây.”
Bài viết: “nước sạch không phải là vô tận”, nghĩa là dùng mãi sẽ hết.
“Tiết kiệm” là dùng vừa đủ, không bỏ phí; “lãng phí” là dùng bừa, bỏ phí.`);
  EX(5, 'tuoitho', `
Câu đầu bài: “lũ trẻ chúng tôi lại kéo nhau ra bãi đê thả diều”.
Trong bài có câu: “dán bằng hồ nấu từ cơm nguội”.
Câu có từ so sánh “như”: cánh diều được so sánh với cánh chim.
“Phơi phới” là vui tươi, hào hứng, gần nghĩa nhất với “phấn chấn”.
“Chúng tôi” là đại từ ngôi thứ nhất số nhiều: người kể và các bạn cùng thả diều (“lũ trẻ chúng tôi”).

Câu đầu bài: “cả xóm chỉ có một chiếc ti vi đen trắng ở nhà bác Hai”.
Trong bài có câu: “Bác Hai không bao giờ phàn nàn, còn mang ra rổ khoai lang luộc cho cả bọn.”
Bài viết: “Có hôm mất điện, bác thắp đèn dầu, kể cho chúng tôi nghe chuyện cổ tích.”
“Trầm ấm” chỉ đặc điểm của giọng kể nên là tính từ.`);
  EX(5, 'thiennhien', `
Câu đầu bài: “Tháng Giêng, rừng mơ phủ một màu trắng tinh khôi.”
Trong bài có câu: hoa mơ nở dày đặc “trông như ai vừa rắc tuyết”.
“Rủ nhau” là hoạt động của người, ở đây dùng cho ong bướm nên là nhân hóa.
“Khẳng khiu” tả cành cây gầy, nhỏ, trơ trụi, ít lá.
“Tinh khôi” là trắng trong, mới mẻ, chưa vương bẩn, gần nghĩa với “tinh khiết”.

Trong bài có câu: “Mặt trăng nhô lên khỏi rặng dừa”.
Bài viết: “Sóng vỗ nhẹ vào mạn thuyền, rì rầm như lời ru.”
Trong bài có câu: những ngọn đèn “lung linh như một thành phố nổi”.
“Mặn mòi” chỉ đặc điểm của vị muối, gió biển nên là tính từ.`);
  EX(5, 'hoctap', `
Hai câu đầu bài cho biết nguyên nhân: “Nhà Tâm nghèo, không có tiền mua đèn học.”
Trong bài có câu: “Có hôm gió lạnh thổi buốt, cậu vẫn chăm chú đọc từng trang sách cũ.” Khó khăn mà vẫn học là rất ham học.
Bài viết: “bác tổ trưởng tặng Tâm một chiếc đèn bàn nhỏ”.
“Chăm chú” và “chuyên chú” đều chỉ sự tập trung hết tâm trí. “Lơ đãng” trái nghĩa.
Phần sau “để” nêu điều Tâm muốn đạt được: “sau này giúp đỡ những bạn nhỏ khó khăn”.

Bài viết: “Lớp em chọn chủ đề “Khám phá thế giới””.
Trong bài có câu: “Các bạn còn hóa trang thành nhân vật để giới thiệu sách.”
“Khám phá thế giới” là tên chủ đề, không phải lời nói của ai, nên dấu ngoặc kép dùng để đánh dấu tên.
Câu cuối: “gian hàng của lớp em được bình chọn là gian hàng ấn tượng nhất”.`);
  EX(5, 'nghethuat', `
Trong bài có câu: “Đàn chỉ có một dây nhưng có thể tạo ra rất nhiều âm thanh trầm bổng.”
Bài viết: “tay kia uốn cần đàn để thay đổi cao độ”.
Trong bài có câu: “Tiếng đàn khi thì réo rắt như tiếng chim”. “Lời tâm tình” là so sánh với tiếng đàn trầm lắng.
“Trầm” là âm thanh thấp, “bổng” là âm thanh cao: hai tiếng trái nghĩa nhau.
“Nhưng” nối hai ý trái chiều: chỉ có một dây – tạo ra rất nhiều âm thanh.

Trong bài có câu: “Bức tranh mới nhất của Thu vẽ cảnh chợ quê ngày Tết”.
“Tỉ mỉ” là cẩn thận đến từng chi tiết nhỏ. “Hồi hộp”, “run run” tả Thu lúc nhận giải.
Câu cuối: “Bức tranh của Thu đã đạt giải Nhì.”
“Sạp hàng” gọi tên một sự vật (nơi bày bán hàng) nên là danh từ.`);
  EX(5, 'cuocsong', `
Trong bài có câu: “Sáng nào cô cũng dậy từ ba giờ để đồ xôi.”
Bài viết: “Xôi của cô dẻo thơm, gói trong lá chuối xanh.”
Cô tặng hàng trăm suất xôi, không lấy tiền, vì thương bà con đang gặp khó khăn.
Người nói là cô Hạnh; cô dùng từ “cô” để tự gọi mình khi nói với các bạn nhỏ.`);
  EX(5, 'trammien', `
Câu đầu bài: “hoa đào, hoa mận nở trắng hồng khắp các sườn núi”.
Bài viết: “Những bức tường rào xếp bằng đá xám bao quanh những ngôi nhà trình tường.”
Câu cuối: “các chàng trai thổi khèn, tiếng khèn vang vọng khắp núi rừng”.
Câu có nhiều vế, mỗi vế đủ chủ ngữ – vị ngữ: các cô gái / mặc váy xòe; các chàng trai / thổi khèn.
“Sặc sỡ” tả váy có nhiều màu tươi, nổi bật.

Câu đầu bài: “Quê ngoại em ở một làng chài ven biển miền Trung.”
Trong bài có câu: “Mỗi sáng, thuyền về bến, bãi cát rộn ràng tiếng mua bán.”
“Ngọt ngào” ở đây không phải vị của món cá mà là tình yêu thương của bà dành cho cháu.
Câu trước giới thiệu làng chài, câu sau tả buổi sáng ở làng: cả hai cùng nói về quê ngoại.`);
  EX(5, 'chaong', `
Câu đầu bài: “vào ngày mùng mười tháng Ba âm lịch, nhân dân cả nước hướng về Đền Hùng”.
Trong bài có câu: “dòng người đã nối nhau leo lên núi Nghĩa Lĩnh”.
Phần sau dấu gạch ngang giải thích các Vua Hùng là ai: “những người có công dựng nước”.
“Nguồn” là nơi bắt đầu dòng nước, ở đây chỉ tổ tiên, những người đã đem lại cuộc sống hôm nay.

Câu đầu bài: “các chiến sĩ hải quân ngày đêm canh giữ đảo”.
Trong bài có câu: “Nắng gió làm làn da các anh sạm đen”.
Vế trước: da sạm đen vì vất vả; vế sau: nụ cười vẫn rạng rỡ. Hai ý trái ngược nhau.
Câu có từ “như”: niềm vui trên đảo được so sánh với niềm vui ngày Tết.`);
  EX(5, 'thegioi', `
Trong bài có câu: “Bố lắp tấm pin mặt trời trên mái để dùng điện.”
Bài viết: “Minh thì phân loại rác”. Trồng rau là việc của mẹ.
Ngôi nhà không sơn màu xanh; “xanh” ở đây nghĩa là thân thiện với môi trường.
“Nhờ vậy” đứng đầu câu, nối kết quả (tiền điện giảm, rau tươi ngon) với những việc đã kể ở các câu trước.

Câu đầu bài: “con người chỉ có thể gửi thư tay và chờ nhiều ngày mới nhận được hồi âm”.
Trong bài có câu: “mắt sẽ mỏi và ta ít trò chuyện với người thân hơn”.
“Tuy vậy” là từ ngữ nối, báo hiệu câu sau nêu ý trái với câu trước.
Câu cuối: “mỗi người cần biết dùng điện thoại một cách hợp lí”.`);

  /* ================= ĐÁP ÁN SAI ĐỦ DÀI ================= */
  /* tránh việc đáp án đúng lúc nào cũng dài nhất: [đáp án đúng, đáp án sai mới thay cho đáp án sai cuối] */
  const LURE = (g, src) => src.trim().split('\n').forEach(l => {
    const [c, w] = l.trim().split(' => '), hit = Object.values(RD[g]).flat().flatMap(P => P.qs).filter(q => q[1] === c);
    if (hit.length !== 1) throw Error('docthem.js: LURE ' + g + ' ' + hit.length + ' ' + c);
    hit[0][2] = [hit[0][2][0], hit[0][2][1], w];
  });
  LURE(3, `
Thổi bóng bay để trang trí => Nhóm lửa để nấu bữa tối
Quây quần bên đống lửa trại, cùng hát => Dọn lều bạt để kịp chuyến xe về nhà
Rất vui, thích thú => Lo lắng, muốn về nhà
Nhặt những bông lúa rơi => Ngồi trên bờ trông nón cho bác
Vì Vy hiểu làm ra hạt gạo rất vất vả => Vì bác Hai hứa thưởng quà nếu ăn hết cơm
Các bạn mang từ nhà đến góp => Bác thủ thư của trường cho mượn
Tập trung, thích thú đến quên cả xung quanh => Đọc to, rõ ràng cho cả lớp cùng nghe
Thay nhau tưới nước, nhổ cỏ => Hái hoa đem tặng cô giáo cũ
Chăm chỉ mỗi ngày sẽ có kết quả tốt => Chỉ cô giáo mới biết cách chăm hoa
Để có thêm một chiếc cho bạn mượn khi cần => Để viết bằng hai màu mực khác nhau cho đẹp
Nhóm sẵn một bếp lửa hồng => Chuẩn bị áo ấm cho từng bạn
Lấy gỗ chống cho cây đứng vững => Nhờ các bạn trồng một cây bàng khác
Hỏi han hai chị em về bài vở => Gắp cho bà miếng trứng mềm
Tụ họp đông vui, gần gũi bên nhau => Ngồi thẳng hàng, giữ im lặng khi ăn
Tập thể dục rồi ra vườn chăm cây => Ngồi dưới gốc cây đọc báo, uống trà
Ngồi dưới gốc cây, ông kể chuyện ngày xưa => Cùng nhau bắt sâu cho luống rau trong vườn
Đấm lưng cho mẹ => Tưới cây giúp mẹ
Vì quà thể hiện tình yêu thương của các con => Vì mẹ đã xin hai con món quà này từ lâu
Chống tay đứng dậy, bước tiếp => Giơ tay đòi mẹ bế lên ngay
Vì Quân thương bà, không muốn bà vất vả => Vì Quân sợ bà đan lại sẽ thành áo quá chật
Mệt nhưng rất vui vẻ, hăng hái => Mệt nên chỉ muốn về nhà nghỉ
Mọi người cùng chung tay làm đẹp nơi ở => Bác tổ trưởng muốn có nhiều sấu để bán
Cầm ô đưa các bạn nhỏ vào lớp => Phát áo mưa cho từng bạn ở cổng
Dắt bạn vào phòng, rót nước và gọi điện cho gia đình => Dắt bạn đi khắp các lớp để hỏi xem ai quen bạn
Chiếc áo khoác xanh còn mới => Chiếc áo khoác mới mẹ vừa mua
Vì muốn bạn nhận quà được vui => Vì chiếc áo cũ đã tặng người khác
Ai đang rắc muối khắp sân => Những sợi chỉ bạc giăng trên trời
Tươi xanh như vừa được tắm mát => Nghiêng ngả, lá rụng đầy mặt sân
Trong veo, nhìn rõ sỏi dưới đáy => Xanh thẫm, không nhìn thấy đáy
Sáng sớm, khi mặt trời chưa lên => Buổi chiều, khi mặt trời sắp lặn
Vì chú ếch nhảy tõm xuống nước => Vì thuyền của bác Sáu va vào lá sen
Trên cành khế sau nhà => Trên cây bưởi trước ngõ
Ngủ, dành sức nuôi mầm => Rụng lá vì bị sâu ăn hết
Tha từng hạt thóc về tổ => Rủ châu chấu đi xem hội
Để dành dụm cho mùa đông => Để đổi lấy chiếc tổ mới
Đói lả, phải đi xin ăn => Chăm chỉ tha thóc cùng kiến
Chiếc bình hoa của mẹ => Khung ảnh của cả nhà
Giấu các mảnh vỡ dưới gầm tủ => Nhờ bạn sang nhận lỗi thay mình
Khoe mình, coi thường Tẩy => Khiêm tốn, hay hỏi ý kiến Tẩy
Xóa nét hỏng giúp Bút Chì => Vẽ lại ngôi nhà cho đẹp hơn
Vì xấu hổ đã chê bạn => Vì được cô giáo tô màu đỏ
Tôn trọng bạn, vì ai cũng có ích => Vẽ thật chậm để không phải dùng tẩy
Muốn dùng đồ của người khác phải hỏi xin => Muốn lấy mật ong thì phải đợi lúc ong đi vắng
Để việc đến ngày mai => Quên lời bố mẹ dặn
Bảo Minh viết ra ba việc cần làm trong ngày => Nhắc Minh từng việc một vào mỗi buổi sáng sớm
Ở nơi địa đầu phía bắc của Tổ quốc => Ở vùng đất cuối cùng phía nam của Tổ quốc
Ruộng bậc thang và bản làng nhỏ xinh => Những con tàu lớn đang vào cảng biển
Tự hào về đất nước => Tiếc vì đường xa quá
Nhiều và đan xen vào nhau => Nông, cạn, ít thuyền qua lại
Đèn lồng nhiều màu => Tranh thêu hoa sen
Vì khách nước ngoài khen chiếc nón bà làm => Vì bà làm được nhiều nón nhất trong cả làng
Nhỏ tuổi mà yêu nước, dũng cảm => Giỏi võ nhưng hay làm trái ý vua
Nhiều chai nhựa bị vứt bừa bên đường => Mấy bạn nhỏ đang nhặt rác bên bờ hồ
Làm đẹp nhà và bảo vệ môi trường => Có thêm tiền để mua chậu cây mới
Vì nước sạch không phải là vô tận => Vì nước vo gạo tưới cây tốt hơn nước sạch
Để rùa con không đi nhầm hướng => Để rùa mẹ không biết có người ở gần
Không vứt đồ lung tung nữa => Ngày nào cũng tự lau nhà giúp mẹ`);
  LURE(5, `
Lũ trẻ, trong đó có người kể chuyện => Những người lớn trong làng ra xem thả diều
Không phàn nàn, còn mang khoai cho ăn => Khó chịu vì bọn trẻ ngồi kín hiên nhà
Thắp đèn dầu, kể chuyện cổ tích => Cho lũ trẻ ăn khoai rồi bảo về nhà
Na rộng lượng, biết nghĩ cho bạn => Na muốn Cò phải xin lỗi mình trước
Tì sào đẩy mạnh cho bè trôi ra => Bám vào gốc tre để leo lên bờ
Bình tĩnh, khéo xử lí => Liều lĩnh, ham chơi
Gầy, nhỏ và trơ trụi => Cong, mềm và nhiều lá
Vì hiểu nhũ đá hình thành rất lâu, cần giữ gìn => Vì nước nhỏ từ trần hang làm nhũ đá trơn và lạnh
Rất dày, không nhìn thấy gì => Lờ mờ, còn thấy lối đi phía trước
Sinh vật ở sa mạc có nhiều cách để thích nghi và tồn tại => Sa mạc nóng ban ngày, lạnh ban đêm nên không loài nào sống được
Đàn chim đông kín bầu trời => Bóng tối đang phủ xuống rừng
Vì nhà nghèo, không có tiền mua đèn học => Vì học ở đó thì được gặp bác tổ trưởng
Gió lạnh thổi buốt, cậu vẫn chăm chú đọc sách => Tâm được bác tổ trưởng tặng một chiếc đèn bàn nhỏ
Gian hàng của lớp được bình chọn ấn tượng nhất => Lớp được tặng nhiều sách về vũ trụ và đại dương
Bỏ đom đóm vào vỏ trứng => Nhờ ánh đèn nhà thầy đồ
Trong sạch, không tham lam => Học rộng, giỏi ứng đối
Kể lại một điều hay trong cuốn cũ => Chép lại một trang trong cuốn cũ
Đọc kĩ hơn và kể chuyện mạnh dạn hơn => Giữ sách sạch hơn và trả sách đúng hẹn
Đọc sách mở ra cho ta nhiều hiểu biết mới => Sách để trên giá thì đẹp như một cánh cửa
Đánh dấu lời nói trực tiếp của nhân vật => Đánh dấu từ ngữ được hiểu theo nghĩa đặc biệt
Cốc có bông ẩm, không để tủ lạnh => Cả cốc có bông ẩm và cốc ngập nước
Độ ẩm vừa đủ và không quá lạnh => Bông khô và để ở nơi thật mát
Để chắc chắn kết quả không phải do may mắn => Để hạt ở cả bốn chiếc cốc đều nảy mầm được
Biết kiểm tra lại câu trả lời của mình => Biết đoán trước kết quả của thí nghiệm
Vì khâm phục sự vất vả, thầm lặng của họ => Vì họ mời khán giả xuống ao cùng diễn
Bột nếp nhuộm màu => Đất nặn nhiều màu
Vươn cổ như sắp gáy => Xòe cánh như sắp bay
Loang lổ, đầy quảng cáo rách => Trắng tinh vì mới được quét vôi
Gợi bức tranh hiện dần lên với nhiều sắc xanh tươi mát => Cho thấy các bạn phải tô đi tô lại vì màu bị phai nhanh
Sạch đẹp hơn, mọi người thích dừng chân => Đông hơn vì có nhiều người đến dán quảng cáo
Tấm lòng nhân hậu, biết sẻ chia => Mong muốn được nhiều người biết tên
Chèo đò đưa học trò qua sông => Bán áo phao cho khách qua sông
Tính mạng con người quan trọng nhất => Nghỉ học một hôm cũng không sao cả
có hai vế, mỗi vế đủ chủ ngữ và vị ngữ => có một chủ ngữ và hai vị ngữ nối bằng dấu phẩy
Cùng căng chiếc áo mưa che chung => Vân mặc áo mưa, Hiếu chạy theo sau
Hai bạn chia đều áo mưa cho nhau => Chiếc áo mưa chỉ vừa cho một người
Vì vui khi có tình bạn, biết sẻ chia => Vì chạy nhanh nên người nóng lên
Vì hiểu trong đó có công sức của rất nhiều người => Vì mẹ kể rằng năm nay mất mùa nên gạo rất hiếm
Trân trọng hạt gạo và biết ơn người lao động => Nhặt sạch thóc trong gạo trước khi đem nấu cơm
Để bữa trưa của học sinh ngon hơn => Để học sinh có rau mang về nhà
Có nhiều màu sắc tươi, nổi bật => Dài, rộng và có nhiều nếp gấp
Rộn ràng tiếng mua bán => Vắng vì thuyền chưa về
Tình cảm yêu thương giữa bà và cháu => Món cá của bà có vị ngọt hơn vị mặn
Cảnh làng chài nơi quê ngoại => Cách nấu món cá kho của bà
Thay thế cho “người trồng cà phê” => Thay thế cho “những triền đồi xanh sẫm”
Dài, đầu và đuôi cong vút => Rộng, thân phẳng và có mái che
Mọi tay chèo chung một nhịp => Mỗi tay chèo cố chèo nhanh nhất
Cả đội đoàn kết thì ghe mới đi nhanh => Ghe đi nhanh hay chậm là do người chỉ huy
Nối câu cuối với các câu trước => Thay cho từ “ghe ngo” ở câu trước
Bình tĩnh, coi đó là bài học để làm lại => Tiếc của, cố hàn lại vết nứt để đem bán
Mùng mười tháng Ba âm lịch => Mùng ba tháng Mười âm lịch
Đánh dấu bộ phận chú thích, giải thích => Đánh dấu chỗ bắt đầu lời nói của nhân vật
Biết ơn tổ tiên, những người đi trước => Giữ gìn nguồn nước sạch cho đời sau
Vì vua không nghe lời khuyên đúng của ông => Vì vua muốn cử ông đến Chí Linh dạy học
Ngay thẳng, thương dân => Khéo léo, biết chiều lòng vua
Đứng làm cọc tiêu chỉ đường cho xe => Soi hố bom để các cô gái san lấp
Bà đặt nhiệm vụ lên trên nỗi sợ của mình => Bà sợ bóng tối hơn là sợ tiếng bom đạn
Biết ơn những người đã giữ gìn hòa bình => Tiếc vì không được sống ở thời của bà
Mười ngày nhịn ăn một bữa để lấy gạo cứu đói => Mỗi nhà góp mười hũ gạo để giúp dân nghèo
Tự tay mang phần gạo của mình bỏ vào hũ => Đi đến từng nhà để vận động góp gạo cứu đói
Ai cũng góp sức theo khả năng của mình => Ai góp nhiều gạo hơn thì được khen thưởng
Tăng gia sản xuất, trồng ngô, khoai => Chuyển sang nghề đánh cá ven biển
Đánh dấu từ ngữ được dùng với ý nghĩa đặc biệt => Đánh dấu tên riêng của ngôi nhà gia đình Minh
Nối câu, liên kết câu => Thay thế cho một danh từ
Mắt mỏi, ít trò chuyện với người thân => Thư gửi đi phải chờ nhiều ngày mới đến
Lá bàng ép khô và ảnh cả lớp => Hạc giấy và ảnh trường học
Vì nhờ noi theo các bạn Nhật mà lớp sạch hơn => Vì các bạn Nhật gửi tặng lớp đồ dùng để lau dọn
Vỏ chai, ống hút, lưới rách => Lá khô, cành cây, vỏ ốc
Cất máy ảnh, cùng nhặt rác => Chụp ảnh các bạn rồi đăng lên mạng
Sáng hơn khi có người, dịu xuống khi vắng => Đổi màu khi có xe đi qua, tắt khi trời mưa
Đổi thời gian đèn xanh, giảm tắc đường => Báo cho cảnh sát biết xe nào chạy nhanh
Từ được dùng với ý nghĩa đặc biệt => Đó là lời nói của người dân thành phố
Khi người dân có ý thức trong cuộc sống => Khi máy móc làm thay con người mọi việc
Nối câu, báo hiệu ý trái với ý trước => Nối câu, nêu kết quả của việc nói trước đó`);

  /* ================= LỜI GIẢI CÂU SUY LUẬN LỚP 2, 4 ================= */
  const EX24 = Object.fromEntries(`
Tí có bạn mới ở lớp => Lúc đầu Tí rụt rè, nhờ Hà cho mượn bút và rủ chơi cùng, Tí đã có một người bạn.
Biết vui cùng bạn => Thuyền của Tôm nhanh hơn mà Tí không giận, còn vỗ tay khen: Tí vui với niềm vui của bạn.
Trên bờ đê => Câu đầu bài: “lũ trẻ trong xóm rủ nhau ra bờ đê thả diều”.
Biết quan tâm, chăm sóc bà => Mi lấy gối kê cho bà, rót nước ấm mời bà: đó là những việc làm chăm sóc bà.
Không vứt rác bừa bãi => Rùa con bị mắc vì chiếc túi ni lông ai đó vứt lại. Không vứt rác bừa bãi thì các con vật không bị nạn.
Bảo vệ môi trường => Nhặt rác, bỏ rác đúng thùng để tái chế giúp công viên sạch đẹp, môi trường trong lành.
Bi lễ phép, yêu quý ông => Bi chúc ông ngủ ngon và nói có từ “ạ”: bạn vừa lễ phép vừa yêu quý ông.
mưa => “Dù nắng hay mưa”: nắng và mưa chỉ hai kiểu thời tiết trái ngược nhau.
Tình yêu quê hương => Câu cuối là “Em yêu quê em biết bao!”, bộc lộ tình yêu quê hương.
Thán phục, khen ngợi => “Trầm trồ” là thốt lên lời khen vì thấy đẹp, thấy giỏi; ở đây mọi người khen bức phông của Khôi.
Mỗi người đều có điểm mạnh riêng => Cô nói “Mỗi người một vẻ”: Hằng hát hay, Khôi vẽ đẹp, ai cũng có thể tỏa sáng theo cách của mình.
tính từ => “Nhút nhát” chỉ đặc điểm tính nết của Khôi nên là tính từ.
Mỗi người một vẻ nhưng biết giúp nhau tiến bộ => Câu cuối viết: “Chúng tôi khác nhau nhưng luôn giúp nhau cùng tiến bộ.”
nói nhiều => “Ít nói” trái nghĩa với “nói nhiều” (ít – nhiều). “Im lặng”, “lặng lẽ”, “trầm tính” có nghĩa gần với “ít nói”.
Vì giật cần quá sớm => Bài viết: “cứ thấy phao động đậy là Phong giật cần ngay, nên chẳng được con nào”.
Chờ phao chìm hẳn => Trong bài, ông “bảo cậu phải chờ cho phao chìm hẳn”.
Phải biết kiên nhẫn => Câu cuối: “Phong hiểu rằng nhiều việc muốn thành công thì phải biết kiên nhẫn.”
trạng ngữ chỉ thời gian => Cụm từ này đứng đầu câu, trả lời câu hỏi “Khi nào?” nên là trạng ngữ chỉ thời gian.
Để mọi người thấy đàn đom đóm => Tắt đèn xong, “hàng trăm đốm sáng xanh lấp lánh hiện ra”. Trời tối mới thấy rõ ánh sáng của đom đóm.
Rất mong chờ, thích thú => “Háo hức” là vui và nóng lòng chờ đợi điều sắp tới.
Làm đi làm lại ba lần mới vừa ý => Chưa vừa ý thì làm lại, đến ba lần: đó là biểu hiện của cẩn thận, kiên trì.
Vì cháu tự làm với tất cả tình cảm => Chiếc hộp làm từ đồ cũ, không đắt tiền; bà quý vì đó là công sức và tình thương của cháu.
Biết nghĩ ra cách hay để giúp người thân => Minh nghĩ ra vòng đeo kính, bà không phải đi tìm kính nữa. Việc nhỏ mà giúp được người thân.
viển vông => “Xa vời” là rất khó đạt tới, gần nghĩa với “viển vông”. “Gần gũi”, “dễ dàng” có nghĩa trái lại.
Kiên trì từng bước thì sẽ đến gần ước mơ => Câu cuối: “mỗi trang sổ hôm nay là một bước nhỏ đến gần những vì sao”.
Lòng quyết tâm, tự tin => Lan biết đường còn dài “nhưng em tin mình sẽ làm được”: đó là lòng quyết tâm, tự tin.
Vì cảm động trước tình làng nghĩa xóm => Cụ sống một mình, được cả nhà Tú và các bạn sang giúp nên cụ xúc động.
Lá lành đùm lá rách => Câu tục ngữ khuyên giúp đỡ người gặp khó khăn, đúng như việc mọi người làm cho cụ Bảy.
Tấm lòng yêu thương, biết chia sẻ => Nam thấy cụ già co ro thì đem khăn len quàng cho cụ, không cần ai nhắc.
Hoa cúc vàng => Trong bài, các bạn đặt lên mộ “những bông cúc vàng”.
Vì xúc động và biết ơn các liệt sĩ => Nghe cô kể nhiều chú bộ đội hi sinh khi còn rất trẻ, mọi người xúc động nên đứng lặng.
Uống nước nhớ nguồn => Thăm viếng, chăm sóc phần mộ liệt sĩ là tỏ lòng biết ơn những người đã hi sinh cho đất nước.
ngăn cách các từ ngữ cùng loại => “Mười tám” và “đôi mươi” đều chỉ tuổi, đứng cạnh nhau nên ngăn cách bằng dấu phẩy.
Bình tĩnh bàn bạc thì mâu thuẫn được giải quyết => Cãi nhau thì không xong; khi cả nhóm bàn bạc và bỏ phiếu, ai cũng có việc hợp với mình.
Trẻ em ở đâu cũng cần được sống trong hòa bình => Cô nói: “Trẻ em ở đâu cũng cần được đến trường, được vui chơi trong hòa bình”.
Vì một thế giới bình yên => Bài nói về trẻ em vùng chiến tranh và mong ước hòa bình, thuộc chủ điểm “Vì một thế giới bình yên”.`.trim().split('\n').map(l => l.split(' => ')));

  /* ================= LỜI GIẢI TỰ TRÍCH (lớp 2, 4) ================= */
  const STOP = new Set('ai gì nào đâu là của và có cho thế bài trong từ câu việc điều khi vì sao bạn em các những một được bằng để với không đã ở'.split(' '));
  const toks = s => (String(s).toLowerCase().replace(/<[^>]+>/g, ' ').match(/[\p{L}\d]+/gu) || []).filter(w => !STOP.has(w));
  /** lời giải của câu đọc hiểu: viết sẵn, hoặc trích câu trong bài có chứa đáp án */
  function exOf(P, q) {
    if (q[3]) return q[3];
    const A = [...new Set(toks(q[1]))], B = toks(q[0]);
    if (A.length && !/có nghĩa|muốn nói|khuyên|bài học|ca ngợi|nghĩa với|truyền thống|đạo lí|tục ngữ|dấu |thể hiện|cho thấy|chủ điểm/i.test(q[0])) {
      const ss = (P.t.match(/[^.!?…]+[.!?…]+[”"]?/g) || []).map(s => s.trim()).filter(s => (s.match(/“/g) || []).length === (s.match(/”/g) || []).length);
      let best = null, bs = 0;
      ss.forEach(s => { const T = new Set(toks(s)), a = A.filter(w => T.has(w)).length / A.length, v = a + B.filter(w => T.has(w)).length / 100; if (a >= .75 && v > bs) { bs = v; best = s; } });
      if (best) return /^Từ nào/.test(q[0]) ? `Đọc lại câu: “${best}” để thấy từ “${q[1]}” được dùng thế nào.` : `Trong bài có câu: “${best}”`;
    }
    if (EX24[q[1]]) return EX24[q[1]];
    return 'Đáp án đúng: ' + q[1] + '. Đọc lại cả bài, nối các chi tiết với nhau để hiểu vì sao.';
  }

  /** đoạn đọc hiểu theo tuần: mỗi bài học của lớp 3, 5 có một đoạn riêng (5 đoạn xoay vòng trong chủ điểm) */
  const passOf = (g, th, slot) => { const L = (RD[g] || {})[th] || []; return L.length ? L[slot % L.length] : null; };
  /** n câu về đoạn đọc của bài học (chủ đề “Tuần N”, bài thứ li); [] nếu không phải lớp 3, 5 hoặc không phải bài theo tuần */
  function lessonQs(g, topic, li, n) {
    const w = +(/Tuần\s*(\d+)/i.exec(topic) || [])[1], D = window.TV_DEBUG; if ((g !== 3 && g !== 5) || !w || li < 0 || !D.specOf(g, w)) return [];
    const th = D.themeOf(g, w), P = passOf(g, th[1], (w - th[0]) * 2 + li % 2); if (!P) return [];
    return sample(P.qs, n).map(q => Object.assign(Q(q[0], q[1], q[2], exOf(P, q)), { pass: P.t }));
  }
  window.DOC = { exOf, passOf, lessonQs };
})();

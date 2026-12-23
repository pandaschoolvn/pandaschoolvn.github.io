/* PandaSchool – NÂNG CAO NGỮ VĂN lớp 6–9 (23/12), hướng học sinh giỏi: cảm thụ, tiếng Việt nâng cao, lí luận văn học, nghị luận. Câu hỏi tự soạn.
   Mỗi dòng: câu hỏi|đúng|sai|sai|sai # lời giải. Đầu dòng có "7:", "8:", "9:" = chỉ dùng từ lớp đó trở lên; không ghi = từ lớp 6.
   ADV_VAN cùng cấu trúc với ADV_TV; mảng ở ADV_VAN_MANG. Kiểm tra: node tools/advcheck.js . show */
'use strict';
(() => {
  const rows = s => s.trim().split('\n').map(x => { x = x.trim(); let m = 6; if (/^[789]: /.test(x)) { m = +x[0]; x = x.slice(3); } const [b, ex] = x.split(' # '), r = b.split('|'); return { m, q: r[0], c: r[1], w: r.slice(2), ex: ex || '' }; });
  const G = s => { const L = rows(s); return g => { const x = pick(L.filter(y => y.m <= g)); return Q(x.q, x.c, x.w, x.ex); }; };

  /* ================= CẢM THỤ ================= */
  const TUTU = `
“Mặt trời đi ngủ sớm / Để trăng lên gác đêm.” Biện pháp tu từ nổi bật là gì?|Nhân hóa|So sánh|Nói quá|Hoán dụ # Mặt trời, trăng có hành động của con người: đi ngủ, gác đêm.
“Bàn tay ta làm nên những con đường.” Từ “bàn tay” được dùng theo lối nào?|Hoán dụ|Ẩn dụ|Nhân hóa|So sánh # Lấy bộ phận (bàn tay) để chỉ người lao động.
“Mẹ là ngọn gió của con suốt đời” dùng biện pháp nào?|So sánh|Hoán dụ|Nói giảm nói tránh|Liệt kê # Có hai vế nối bằng từ “là”: mẹ – ngọn gió.
“Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khăng đợi thuyền.” Thuyền và bến là hình ảnh gì?|Ẩn dụ cho người đi và người ở lại|Hoán dụ cho nghề chài lưới|So sánh con thuyền với bến sông|Nói quá về lòng chung thủy # Thuyền – người đi xa, bến – người chờ đợi.
“Áo chàm đưa buổi phân li.” “Áo chàm” chỉ ai?|Người dân Việt Bắc (hoán dụ)|Người bán áo (ẩn dụ)|Người thợ nhuộm (so sánh)|Người lính (nhân hóa) # Lấy trang phục quen thuộc để chỉ người mặc.
“Đêm tháng Năm chưa nằm đã sáng.” Biện pháp tu từ là gì?|Nói quá|Nói giảm nói tránh|Hoán dụ|Ẩn dụ # Phóng đại để nhấn mạnh đêm mùa hè rất ngắn.
“Tre xung phong vào xe tăng, đại bác. Tre giữ làng, giữ nước.” Những biện pháp nào được kết hợp?|Nhân hóa và điệp từ|So sánh và nói quá|Hoán dụ và chơi chữ|Nói giảm và liệt kê # Tre có hành động của người lính; từ “tre”, “giữ” lặp lại.
“Giọt nắng rơi nghiêng chạm tiếng chim” có hình ảnh đặc biệt vì sao?|Nắng và tiếng chim được cảm nhận như vật có thể chạm vào|Nắng được so sánh với tiếng chim qua từ “nghiêng”|Tiếng chim được phóng đại to hơn bình thường|Hai từ trái nghĩa được đặt cạnh nhau trong câu # Ẩn dụ chuyển đổi cảm giác: thị giác, thính giác thành xúc giác.
“Trên những luống cày vàng nắng mới / Cha gieo thêm một vụ mồ hôi.” “Gieo một vụ mồ hôi” gợi điều gì?|Công sức vất vả đổ xuống ruộng đồng|Cơn mưa đầu mùa trên luống cày|Vụ mùa thất bát vì nắng hạn|Niềm vui khi hạt giống nảy mầm # Ẩn dụ: mồ hôi như hạt giống được gieo xuống đất.
“Bác đã lên đường theo tổ tiên” là cách nói gì?|Nói giảm nói tránh|Nói quá|Điệp ngữ|Nhân hóa # Tránh gây cảm giác đau buồn khi nói về cái chết.
“Còn trời, còn nước, còn non / Còn người, còn cả tiếng cười trẻ thơ.” Phép điệp có tác dụng gì?|Nhấn mạnh sự trường tồn, tạo nhịp thơ dồi dào|Làm giảm nhịp thơ cho buồn hơn|Giải thích nghĩa của từ “còn”|Tạo sự đối lập giữa trời và nước # Từ “còn” lặp lại năm lần.
7: “Trùng trục như con bò thui / Chín mắt, chín mũi, chín đuôi, chín đầu.” Câu đố dùng phép nào?|Chơi chữ|Hoán dụ|Nói giảm nói tránh|Điệp vần # “Chín” vừa là số chín vừa là đã nấu chín.
7: “Rừng xanh lên núi, núi lên mây / Mây xuống bờ sông rửa mặt mày.” Lối lặp ở đây là gì?|Điệp nối tiếp|Điệp cách quãng|Liệt kê|Đảo ngữ # Tiếng cuối câu trước lặp ở đầu vế sau: núi – núi, mây – Mây.
8: “Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà.” (Bà Huyện Thanh Quan) Biện pháp nổi bật là gì?|Đảo ngữ|Nói quá|Nhân hóa|Hoán dụ # Các từ tượng hình “lom khom”, “lác đác” được đảo lên đầu câu.
8: “Nhớ nước đau lòng, con quốc quốc / Thương nhà mỏi miệng, cái gia gia.” Câu thơ dùng phép chơi chữ dựa trên cơ sở nào?|Từ đồng âm, gần âm với “nước”, “nhà” trong tiếng Hán|Các cặp từ trái nghĩa đặt đối nhau trong câu|Cách nói lái phụ âm đầu và phần vần|Tách một từ ghép thành hai từ đơn # Quốc = nước, gia = nhà.
9: “Dưới trăng quyên đã gọi hè / Đầu tường lửa lựu lập lòe đơm bông.” (Nguyễn Du) “Lửa lựu” là phép gì?|Ẩn dụ|Hoán dụ|Nói giảm|Điệp ngữ # Hoa lựu đỏ như lửa; phụ âm “l” lặp lại còn tạo cảm giác lấp lánh.
9: “Sóng đã cài then, đêm sập cửa.” (Huy Cận) Câu thơ gợi hình dung vũ trụ như thế nào?|Như một ngôi nhà lớn đang khép cửa|Như một con thuyền sắp chìm|Như một chiến trường|Như một khu vườn # Nhân hóa, liên tưởng: sóng là then cài, đêm là cánh cửa.`;
  const TACDUNG = `
“Những ngôi sao thức ngoài kia / Chẳng bằng mẹ đã thức vì chúng con.” (Trần Quốc Minh) Tác dụng chính của phép so sánh là gì?|Ca ngợi sự hi sinh bền bỉ của mẹ|Tả bầu trời nhiều sao|Cho biết mẹ thích ngắm sao|Khuyên con ngủ sớm # So sánh không ngang bằng: mẹ thức nhiều hơn cả sao.
Vì sao nhà văn thường để nhân vật im lặng ở đoạn cao trào?|Để người đọc tự cảm nhận điều không nói thành lời|Để cho thấy nhân vật không có cảm xúc gì|Để rút ngắn phần kết của câu chuyện|Để chuyển sang giới thiệu nhân vật khác # Khoảng lặng gợi nhiều liên tưởng.
“Cánh cửa khép. Ngoài sân, chiếc xe đạp nhỏ vẫn dựng nghiêng.” Chi tiết chiếc xe đạp gợi điều gì?|Sự vắng mặt của đứa trẻ|Chiếc xe bị hỏng|Sân nhà rất rộng|Trời sắp mưa # Đồ vật còn đó gợi người vắng.
Câu văn rất ngắn “Mẹ đi rồi.” đặt sau một đoạn dài tả nhà đông vui có tác dụng gì?|Tạo sự hụt hẫng, trống trải|Làm người đọc buồn cười|Cung cấp thêm số liệu|Giới thiệu nhân vật mới # Nhịp câu gãy đột ngột diễn tả cảm giác mất mát.
Trong bài thơ, nhiều thanh bằng liên tiếp thường gợi cảm giác gì?|Êm đềm, mênh mang|Dồn dập, gấp gáp|Giận dữ|Hài hước # Ví dụ: “Sương nương theo trăng ngừng lưng trời” (Xuân Diệu).
“Ngày Huế đổ máu / Chú Hà Nội về.” (Tố Hữu) “Huế đổ máu” gợi điều gì?|Chiến tranh nổ ra ở Huế|Một tai nạn ở Huế|Huế có nhiều hoa đỏ|Mùa phượng ở Huế # Hoán dụ: lấy dấu hiệu (đổ máu) để chỉ chiến tranh.
Vì sao trong truyện đồng thoại, loài vật biết nói?|Để nói chuyện của con người một cách gần gũi, thú vị|Vì tác giả nghĩ loài vật biết nói thật|Để dạy kiến thức sinh học|Để câu chuyện khó hiểu hơn # Nhân hóa giúp gửi gắm bài học.
Kết thúc mở của truyện có tác dụng gì?|Để người đọc suy ngẫm, tự hình dung tiếp|Để báo trước truyện sẽ có phần hai|Để giấu đi chỗ vô lí của cốt truyện|Để khẳng định chỉ có một cách hiểu # Khoảng trống dành cho người đọc.
“Một dãy núi mà hai màu mây / Nơi nắng nơi mưa, khí trời cũng khác.” (Phạm Tiến Duật) Hai dòng thơ gợi điều gì?|Sự cách xa của hai người ở hai phía núi|Sự thay đổi của thời tiết theo mùa|Vẻ đẹp nhiều màu của mây trên núi|Cảnh hai dãy núi nằm cạnh nhau # Mượn cảnh để nói nỗi xa cách.
Nhà thơ tả tiếng suối, tiếng chim trong đêm vắng thường nhằm mục đích gì?|Lấy động tả tĩnh, làm nổi bật sự yên lặng|Lấy tĩnh tả động, làm nổi bật sự ồn ào|Kể tên các loài vật sống trong rừng đêm|Báo trước một sự việc nguy hiểm sắp đến # Phải rất yên tĩnh mới nghe rõ âm thanh nhỏ.
8: “Đầu súng trăng treo.” (Chính Hữu) Vẻ đẹp của hình ảnh này là gì?|Sự hòa quyện giữa hiện thực chiến đấu và chất thơ|Sự đối lập giữa người lính và thiên nhiên|Nỗi sợ hãi của người lính trong đêm trăng|Sự giàu có về vũ khí của quân đội ta # Súng – chiến tranh, trăng – hòa bình, lãng mạn.
8: Câu hỏi tu từ “Than ôi! Thời oanh liệt nay còn đâu?” (Thế Lữ) bộc lộ tâm trạng gì?|Nuối tiếc, đau xót quá khứ huy hoàng|Tò mò muốn biết chuyện ngày xưa|Tự hào vì hiện tại rất oanh liệt|Bình thản chấp nhận số phận # Câu hỏi không cần trả lời, dùng để bộc lộ cảm xúc.
8: Trong thơ trào phúng, việc đặt từ trang trọng cạnh việc tầm thường nhằm làm gì?|Tạo mâu thuẫn để bật tiếng cười phê phán|Tăng vẻ uy nghiêm cho nhân vật được tả|Giúp câu thơ đủ số tiếng, đúng luật thơ|Thể hiện sự kính trọng của nhà thơ # Càng trang trọng càng lộ sự lố bịch.
9: “Buồn trông cửa bể chiều hôm…” Điệp ngữ “buồn trông” (Nguyễn Du) có tác dụng gì?|Diễn tả nỗi buồn chồng chất, kéo dài|Cho biết Kiều nhìn được rất xa|Tả nhiều cửa bể khác nhau|Thể hiện niềm vui đang dần trở lại # Mỗi lần “buồn trông” là một nỗi buồn mới, tăng dần.
9: Chi tiết cái bóng trong “Chuyện người con gái Nam Xương” có vai trò gì?|Vừa thắt nút vừa mở nút câu chuyện|Chỉ tạo không khí cho cảnh đêm|Chỉ giới thiệu nhân vật bé Đản|Chỉ cho thấy nhà Vũ Nương nghèo # Cái bóng gây hiểu lầm, rồi cũng chính nó giải oan.`;
  const NHANTU = `
Chọn từ gợi tả hay nhất: “Con đường ______ như dải lụa vắt ngang sườn đồi.”|mềm mại|dài|có thật|bình thường # “Mềm mại” hợp với hình ảnh dải lụa.
Chọn từ gợi tả hay nhất: “Nắng ______ trên những mái ngói cũ.”|rót mật|có|ở|được thấy # “Rót mật” gợi màu vàng, độ sánh, vị ngọt.
Chọn từ gợi âm thanh tinh tế nhất: “Lá khô ______ dưới bước chân ai.”|xào xạc|kêu to|ầm ầm|im lặng # “Xào xạc” là từ tượng thanh đúng với lá khô.
Chọn từ gợi tâm trạng rõ nhất: “Bà ngồi ______ bên bậu cửa, chờ chuyến xe cuối.”|thẫn thờ|cao lớn|nhanh nhẹn|gọn gàng # “Thẫn thờ” diễn tả sự mong ngóng, buồn.
Chọn từ hợp nhất: “Hạt mầm ______ lớp đất, nhìn ngó trời xanh.”|cựa mình tách|đi qua|nằm dưới|chôn vào # Động từ có sức sống, nhân hóa hạt mầm.
Chọn từ hợp nhất: “Mưa xuân ______ như rắc phấn lên mái tóc em.”|lất phất|ào ạt|xối xả|dữ dội # Mưa xuân nhẹ, nhỏ, hợp với “rắc phấn”.
Trong “Gió đưa cành trúc la đà”, từ “la đà” gợi điều gì?|Cành trúc đung đưa nhẹ, sà xuống mềm mại|Cành trúc rung lên bần bật trong gió lớn|Cành trúc vươn thẳng, cao vút lên trời|Cành trúc khô gãy, rơi xuống mặt hồ # Từ láy gợi hình, gợi sự êm ả.
Câu nào dùng từ gợi hình nhất?|Dòng sông uốn mình ôm lấy làng quê.|Dòng sông ở gần làng quê.|Có một dòng sông và một làng quê.|Làng quê có sông. # “Uốn mình”, “ôm lấy” làm dòng sông sống động.
Câu nào diễn tả nỗi nhớ tinh tế nhất?|Ấm chè nguội từ bao giờ mà ông vẫn chưa rót.|Ông nhớ bà nhiều, nhiều đến mức không tả được.|Nỗi nhớ của ông dành cho bà thật là lớn lao.|Ông rất nhớ bà và ngày nào cũng nhớ bà. # Mượn chi tiết để người đọc tự cảm nhận.
Chọn từ hợp nhất: “Đêm hè, đom đóm ______ thắp những ngọn đèn tí hon.”|lập lòe|chói lọi|rực cháy|tối om # Ánh sáng lúc tắt lúc sáng.
Chọn từ hợp nhất: “Tiếng ru của mẹ ______ vào giấc ngủ của con.”|thấm|đập|rơi vỡ|xô # “Thấm” gợi sự nhẹ nhàng, lan tỏa dần.
Thay “đi” bằng từ nào để tả một cụ già mệt mỏi?|lê bước|tung tăng|sải bước|nhảy chân sáo # “Lê bước”: nặng nề, chậm chạp.
7: “Ao thu lạnh lẽo nước trong veo.” Từ “trong veo” gợi điều gì?|Nước rất trong, yên tĩnh, nhìn thấu đáy|Nước có màu xanh lục đậm của rêu|Nước chảy xiết, cuộn thành dòng|Nước ấm, bốc hơi nhẹ trên mặt ao # Từ gợi cả màu sắc và sự tĩnh lặng.
7: Trong câu “Quê hương là chùm khế ngọt”, vì sao từ “ngọt” giàu ý nghĩa?|Vừa chỉ vị của khế vừa gợi tình cảm êm đềm|Chỉ tả đúng vị của một loại trái cây|Cho biết quê hương trồng được nhiều khế|Cho biết nhà thơ thích ăn đồ ngọt # Một từ mang hai lớp nghĩa.
8: “Gió theo lối gió, mây đường mây.” (Hàn Mặc Tử) Cách ngắt nhịp và lặp từ gợi điều gì?|Sự chia lìa|Sự sum họp|Tốc độ của gió|Bầu trời nhiều mây # Gió và mây vốn đi cùng nhau, nay tách đôi.
9: “Vầng trăng ai xẻ làm đôi.” (Nguyễn Du) Động từ “xẻ” gợi điều gì?|Nỗi đau chia cắt khi li biệt|Trăng bị mây che|Trăng khuyết đầu tháng|Hành động chẻ củi # Từ mạnh, cụ thể hóa nỗi đau chia tay.`;
  /* thông điệp của các văn bản trong vande.js: [lớp][đợt][thứ tự] */
  const TD = {
    6: [['Sống có ích thì những gì ta cho đi sẽ còn mãi', 'Thiên nhiên và tình bà cháu làm tuổi thơ sáng đẹp', 'Mỗi người có một giá trị riêng, không cần bắt chước ai'], ['Giúp đỡ người khác bằng sự tinh tế, không kể công', 'Dù đi đâu, lòng người vẫn hướng về quê hương'], ['Đoàn kết, mỗi người góp một phần nhỏ sẽ làm nên sức mạnh', 'Lời nói tử tế nuôi dưỡng tình thân', 'Tình thương mới là thứ sưởi ấm con người'], ['Dám nhận lỗi và sửa lỗi là một sự can đảm', 'Bảo vệ những loài vật nhỏ bé cũng là bảo vệ cuộc sống của ta']],
    7: [['Thiên nhiên hồi sinh sau cơn mưa, mang theo niềm vui sống', 'Giá trị món quà nằm ở kỉ niệm và tấm lòng'], ['Con người vùng sông nước hào phóng, gắn bó với thiên nhiên', 'Lòng tốt lặng lẽ, biết giữ thể diện cho người khác', 'Biết ơn những người lao động thầm lặng bằng việc làm cụ thể'], ['Đừng trốn tránh sự thật về bản thân', 'Con người cần chuộc lỗi và chung sống hài hòa với đại dương', 'Cây xanh cũng có kí ức và sự sống cần được lắng nghe'], ['Hãy học từ thất bại thay vì sợ hãi nó', 'Tự tay làm đồ chơi truyền thống cần cẩn thận và an toàn']],
    8: [['Lòng yêu nước của người dân thường thể hiện ở sự gan dạ, mưu trí', 'Đêm mưa khơi dậy nỗi nhớ quê, nhớ người'], ['Của cải không che được sự trống rỗng về hiểu biết', 'Đừng giấu dốt bằng vẻ sành sỏi', 'Không biết thì đừng nói bừa làm khổ người khác'], ['Công việc thầm lặng có thể cứu được nhiều người', 'Tình cảm gia đình là điểm tựa để con người trở về'], ['Những thay đổi trong thiên nhiên đều có lí do khoa học', 'Đọc văn chương cần thong thả và biết đặt câu hỏi', 'Tiết kiệm nước là trách nhiệm công bằng với mọi người']],
    9: [['Kẻ tham lam sẽ phải đối diện với hậu quả từ việc làm của mình', 'Nỗi nhớ thương bền bỉ của người mẹ nơi hậu phương', 'Cứu người là lẽ tự nhiên, không cần báo đáp'], ['Danh dự quý hơn lợi ích trước mắt', 'Máy móc không thay được trách nhiệm và kinh nghiệm của con người', 'Kết nối trên mạng không thay được sự thấu hiểu ngoài đời'], ['Đừng vội kết tội khi chưa hiểu hết sự thật', 'Kỉ niệm mái trường theo ta suốt đời'], ['Thay đổi thói quen nhỏ cần đi cùng giải pháp của cả xã hội', 'Khám phá di sản đi liền với ý thức gìn giữ']],
  };
  const thongdiep = g => {
    const g0 = Math.random() < .6 ? g : ri(6, g), L = TD[g0].flatMap((a, i) => a.map((m, j) => ({ m, p: VAN_DE.V[g0][i][j][1] }))), x = pick(L);
    return Object.assign(Q('Thông điệp nào phù hợp nhất với văn bản trên?', x.m, sample(L.filter(y => y !== x), 3).map(y => y.m), `Đọc kĩ kết thúc và các chi tiết lặp lại. Văn bản hướng tới ý: ${x.m[0].toLowerCase() + x.m.slice(1)}.`), { pass: x.p });
  };

  /* ================= TIẾNG VIỆT NÂNG CAO ================= */
  const HV = `
Yếu tố “thiên” trong từ nào có nghĩa là “trời”?|thiên thanh|thiên vị|thiên niên kỉ|thiên đô # Thiên thanh: xanh da trời. Thiên vị: nghiêng lệch; thiên niên kỉ: nghìn năm; thiên đô: dời đô.
Yếu tố “đồng” trong từ nào có nghĩa là “trẻ em”?|đồng dao|đồng lòng|đồng tiền|đồng bộ # Đồng dao: bài hát của trẻ em.
Yếu tố “gia” trong từ nào có nghĩa là “thêm vào”?|gia tăng|gia đình|gia tộc|quốc gia # Gia tăng: thêm nhiều lên; các từ còn lại “gia” là nhà.
Yếu tố “hậu” trong từ nào có nghĩa là “sau”?|hậu thế|nhân hậu|hoàng hậu|đôn hậu # Hậu thế: đời sau.
Yếu tố “tử” trong từ nào có nghĩa là “con”?|phụ tử|tử trận|bất tử|cảm tử # Phụ tử: cha con; các từ kia “tử” là chết.
“Tri kỉ” nghĩa là gì?|Người hiểu rõ lòng mình|Người biết nhiều|Người ghi chép|Người thân trong họ # Tri: biết, hiểu; kỉ: mình.
“Phi thường” nghĩa là gì?|Khác hẳn mức bình thường|Bay rất cao|Không có thật|Bình thường # Phi: không; thường: bình thường.
Từ nào có yếu tố “viễn” nghĩa là “xa”?|viễn thị|viên mãn|vườn viên|viện trợ # Viễn thị: tật chỉ nhìn rõ vật ở xa.
“Nhân” trong “nhân ái” có nghĩa là gì?|Lòng thương người|Con người|Nguyên nhân|Phép nhân # Nhân ái: yêu thương con người.
Từ nào dùng yếu tố “minh” với nghĩa “sáng”?|bình minh|đồng minh|liên minh|minh ước # Bình minh: lúc trời sáng; các từ kia “minh” là thề, kết ước.
7: Thay từ nào để câu trang trọng hơn: “Hôm nay, chủ tịch nước và ______ đã đến thăm trường.”|phu nhân|vợ|bà xã|má bọn trẻ # Từ Hán Việt tạo sắc thái trang trọng.
7: Câu nào lạm dụng từ Hán Việt?|Mời phụ thân dùng cơm ạ!|Bố ơi, mời bố ăn cơm!|Quốc kì tung bay trên đỉnh cột.|Hội nghị khai mạc lúc 8 giờ. # Trong gia đình nên dùng từ thuần Việt gần gũi.
8: “Nam quốc sơn hà” dịch nghĩa là gì?|Sông núi nước Nam|Người nước Nam|Biển đảo phương Nam|Vua nước Nam # Nam quốc: nước Nam; sơn hà: núi sông.
8: “Thu điếu” có nghĩa là gì?|Mùa thu câu cá|Mùa thu uống rượu|Vịnh mùa thu|Mưa mùa thu # Điếu: câu cá. Thu ẩm: uống rượu mùa thu; Thu vịnh: vịnh mùa thu.
9: “Truyền kì” trong “Truyền kì mạn lục” nên hiểu là gì?|Những chuyện kì lạ được lưu truyền|Những bài thơ được truyền tay|Kì thi được lưu truyền|Lá cờ truyền thống # Kì: lạ.
9: “Bạc mệnh” có nghĩa là gì?|Số phận mỏng manh, bất hạnh|Cuộc sống giàu sang, nhiều tiền bạc|Tuổi thọ cao, sống lâu trăm tuổi|Tính cách lạnh nhạt, vô tình # Bạc: mỏng; mệnh: số phận.`;
  const LOI = `
Câu “Qua truyện Thạch Sanh cho thấy ước mơ công lí của nhân dân” mắc lỗi gì?|Thiếu chủ ngữ|Thiếu vị ngữ|Dùng từ láy sai|Sai dấu chấm # Bỏ “Qua” hoặc bỏ “cho”, thêm chủ ngữ “em” thì đúng.
Cách sửa nào đúng cho câu “Với tấm lòng nhân hậu của bà đã sưởi ấm cả xóm”?|Tấm lòng nhân hậu của bà đã sưởi ấm cả xóm.|Với tấm lòng nhân hậu của bà, đã sưởi ấm cả xóm.|Với tấm lòng của bà đã sưởi ấm.|Bằng với tấm lòng nhân hậu của bà. # Bỏ “Với” để cụm danh từ làm chủ ngữ.
Câu “Những bạn học sinh chăm ngoan của lớp 7A năm ấy.” mắc lỗi gì?|Thiếu vị ngữ|Thiếu chủ ngữ|Thừa trạng ngữ|Lặp từ # Mới chỉ có một cụm danh từ.
Câu “Anh ấy bị thương hai lần: một lần ở tay, một lần ở Quảng Trị” sai ở đâu?|Liệt kê không cùng loại|Thiếu dấu hai chấm|Sai chính tả|Thiếu chủ ngữ # “Ở tay” (bộ phận) và “ở Quảng Trị” (địa điểm) không cùng phạm trù.
Câu nào mắc lỗi lô-gic?|Trong sách vở nói chung và bóng đá nói riêng, Nam đều giỏi.|Trong thể thao nói chung và bóng đá nói riêng, Nam đều giỏi.|Nam giỏi cả bóng đá lẫn cờ vua.|Nam không chỉ học giỏi mà còn hát hay. # Bóng đá không thuộc “sách vở”.
Dùng từ sai ở câu nào?|Bạn ấy có một yếu điểm là hay quên.|Bạn ấy có một điểm yếu là hay quên.|Đây là vị trí yếu điểm của trận địa.|Điểm yếu của em là viết chậm. # “Yếu điểm” nghĩa là điểm quan trọng, không phải điểm yếu.
Câu nào dùng từ đúng?|Bác sĩ đã cứu chữa bệnh nhân qua cơn nguy kịch.|Bà em bàng quang ngắm hoàng hôn.|Lớp em đi thăm quan bảo tàng.|Cuối cùng anh đã thú nhận sự thực sáng lạng. # Đúng phải là “bàng quan”, “tham quan”, “xán lạn”.
Từ nào viết đúng chính tả?|xán lạn|sáng lạng|sán lạn|xáng lạng # Xán lạn: rực rỡ, tốt đẹp.
Câu “Tuy trời mưa to nên đường rất trơn” sai ở đâu?|Dùng sai cặp quan hệ từ|Thiếu chủ ngữ|Sai trật tự từ|Dùng sai dấu câu # Nguyên nhân – kết quả phải dùng “Vì… nên…”.
Câu “Bố gặp chú Tư khi đang về quê” có chỗ nào mơ hồ?|Không rõ bố hay chú Tư về quê|Không rõ bố gặp ai|Không rõ ai là người gặp chú Tư|Không rõ về quê hay ra phố # Nên viết: “Khi bố đang về quê, bố gặp chú Tư.”
Câu nào thừa từ?|Bạn hãy trình bày tóm tắt ngắn gọn lại.|Bạn hãy tóm tắt lại câu chuyện.|Bạn hãy trình bày ngắn gọn.|Bạn hãy kể lại câu chuyện. # “Tóm tắt” đã có nghĩa là ngắn gọn.
Dấu câu nào sửa được lỗi: “Em thích đọc sách bạn em thích vẽ.”?|Thêm dấu phẩy sau “đọc sách”|Thêm dấu hai chấm sau “Em”|Thêm dấu ngoặc kép ở “vẽ”|Thêm dấu chấm hỏi cuối câu # Hai vế câu ghép cần dấu phẩy hoặc từ nối.
8: Câu “Vừa bước vào lớp, tiếng trống đã vang lên” mắc lỗi gì?|Trạng ngữ không phù hợp với chủ ngữ|Vị ngữ không phù hợp với chủ ngữ|Thiếu vị ngữ ở vế chính|Dùng sai cặp quan hệ từ # “Tiếng trống” không thể “bước vào lớp”. Sửa: “Khi em vừa bước vào lớp, tiếng trống đã vang lên.”
9: Khi viết “Theo tác giả Nguyễn Du trong Truyện Kiều đã khắc họa…”, nên sửa thế nào?|Nguyễn Du trong “Truyện Kiều” đã khắc họa…|Theo như tác giả Nguyễn Du đã khắc họa…|Theo tác giả đã khắc họa…|Trong theo Nguyễn Du khắc họa… # Bỏ “Theo” để câu có chủ ngữ; tên tác phẩm đặt trong ngoặc kép.`;
  const LK = `
“Cây bàng già nhất trường. Nó đã đứng đó từ thời ông em đi học.” Hai câu liên kết bằng phép nào?|Phép thế|Phép nối|Phép lặp|Không liên kết # “Nó” thay cho “cây bàng”.
“Trời mưa rất to. Tuy nhiên, không ai bỏ về.” Phép liên kết là gì?|Phép nối|Phép thế|Phép lặp|Phép liên tưởng # Từ nối “Tuy nhiên”.
“Tre giữ làng. Tre giữ nước. Tre giữ mái nhà tranh.” (Thép Mới) Phép liên kết nổi bật là gì?|Phép lặp|Phép nối|Phép thế|Phép đảo # Từ “Tre giữ” được lặp lại.
“Biển lặng. Những con sóng nằm ngủ, cánh buồm khép lại, hải âu về tổ.” Các câu liên kết nhờ đâu?|Các từ cùng trường liên tưởng về biển|Từ nối đặt ở đầu câu thứ hai|Đại từ thay thế cho từ “biển”|Chủ ngữ “biển” được lặp lại # Sóng, buồm, hải âu gắn với biển.
Từ nối nào hợp nhất: “Bạn Hà học rất giỏi. ______, bạn còn hát hay.”|Hơn nữa|Tuy nhiên|Vì vậy|Trái lại # Quan hệ bổ sung.
Từ nối nào hợp nhất: “Rừng bị chặt phá nhiều năm. ______, lũ quét ngày càng dữ dội.”|Do đó|Mặc dù vậy|Chẳng hạn|Ngược lại # Quan hệ nguyên nhân – kết quả.
Từ nối nào hợp nhất: “Nhiều loài hoa nở về đêm. ______, hoa quỳnh.”|Chẳng hạn|Vì thế|Tuy vậy|Tóm lại # Đưa ra ví dụ.
Sắp xếp hợp lí nhất: (1) Vì thế, em quyết định trồng thử. (2) Ban công nhà em đầy nắng. (3) Ba tháng sau, giàn cà chua đỏ rực.|2 – 1 – 3|1 – 2 – 3|3 – 1 – 2|2 – 3 – 1 # Nguyên nhân → quyết định → kết quả.
Sắp xếp hợp lí nhất: (1) Nhưng không ai trả lời. (2) Nam gõ cửa ba lần. (3) Cậu đành đặt lá thư xuống bậc thềm.|2 – 1 – 3|1 – 2 – 3|3 – 2 – 1|2 – 3 – 1 # “Nhưng” nối với việc gõ cửa; “đành” là hệ quả.
Câu nào phá vỡ mạch của đoạn văn về lợi ích đọc sách?|Hôm qua mẹ em nấu canh cua.|Sách mở rộng hiểu biết.|Sách bồi dưỡng tâm hồn.|Đọc sách rèn sự tập trung. # Không liên quan tới chủ đề.
Đoạn văn “Trước hết…, Tiếp theo…, Cuối cùng…” được liên kết theo trình tự nào?|Trình tự sắp xếp các ý, các bước|Không gian từ xa đến gần|Tương phản|Nguyên nhân – kết quả # Các từ chỉ thứ tự.
Câu chủ đề nằm ở đầu đoạn, các câu sau làm rõ. Đó là đoạn văn kiểu gì?|Diễn dịch|Quy nạp|Song song|Phối hợp # Quy nạp thì câu chủ đề ở cuối.
8: Đoạn văn có câu chủ đề ở cả đầu và cuối đoạn là kiểu gì?|Phối hợp (tổng – phân – hợp)|Song song|Quy nạp|Diễn dịch # Câu cuối nâng cao, khẳng định lại ý câu đầu.
8: Đoạn văn các câu ngang nhau, không có câu chủ đề là kiểu gì?|Song song|Quy nạp|Diễn dịch|Phối hợp # Các câu cùng hướng tới một chủ đề ngầm.`;
  const HAMY = `
Mẹ nói: “Con ơi, phòng con có thể nuôi được cả chuột rồi đấy.” Mẹ muốn nói gì?|Con hãy dọn phòng đi|Mẹ muốn nuôi chuột|Phòng con rất rộng|Con nên mua lồng chuột # Hàm ý nhắc nhở nhẹ nhàng, hài hước.
An hỏi: “Tối nay cậu đi xem phim không?”. Bình đáp: “Mai tớ có bài kiểm tra.” Bình muốn nói gì?|Tối nay Bình không đi được|Bình thích phim kiểm tra|Bình sẽ đi vào ngày mai|Bình không nghe rõ câu hỏi # Từ chối gián tiếp, nêu lí do.
“Trời nóng quá nhỉ!”, khách nói khi nhìn chiếc quạt đang tắt. Hàm ý là gì?|Xin bật quạt giúp|Muốn đi về ngay|Khen thời tiết đẹp|Hỏi giá chiếc quạt # Đề nghị một cách tế nhị.
“Chữ bạn đẹp như gà bới.” Câu nói có sắc thái gì?|Mỉa mai, chê chữ xấu|Khen chân thành|Thông báo|Ngạc nhiên vui sướng # “Đẹp” đi với “gà bới” tạo nghĩa ngược.
“Ăn quả nhớ kẻ trồng cây” có nghĩa hàm ẩn là gì?|Phải biết ơn người đem lại thành quả|Phải trồng nhiều cây|Ăn quả phải chọn quả ngon|Người trồng cây được ăn quả # Nghĩa bóng của câu tục ngữ.
“Ếch ngồi đáy giếng” dùng để nói về ai?|Người hiểu biết hẹp mà chủ quan|Người sống ở nông thôn|Người bơi giỏi|Người thích yên tĩnh # Tầm nhìn hẹp nhưng tưởng là biết hết.
Đi trễ, thầy nói: “Đồng hồ nhà em chắc chạy theo giờ nước khác.” Thầy muốn nói gì?|Nhắc em đi học đúng giờ|Hỏi quê của em|Khen đồng hồ đẹp|Rủ em đi nước ngoài # Phê bình khéo léo.
“Lá lành đùm lá rách” khuyên điều gì?|Người khá giả giúp người khó khăn|Bọc bánh bằng nhiều lá|Nhặt lá rụng ngoài sân|Chọn lá đẹp để gói quà # Tinh thần tương thân tương ái.
“Anh ấy có cái đầu lạnh và trái tim nóng.” Nên hiểu là gì?|Suy nghĩ tỉnh táo, giàu tình cảm|Anh ấy đang bị sốt|Anh ấy sống ở xứ lạnh|Anh ấy hay cáu giận # Nghĩa ẩn dụ.
Bạn khoe: “Tớ vẽ đẹp nhất lớp!”. Lan cười: “Ừ, lớp mình có mỗi cậu vẽ thôi mà.” Lan có ý gì?|Trêu bạn vì tự khen quá mức|Khen bạn thật lòng|Buồn vì không biết vẽ|Hỏi lớp có mấy người # Lời đáp hóm hỉnh, bóc sự khoe khoang.
8: “Hôm nay, tôi được nghe bài phát biểu dài nhất đời mình.” Trong lời nhận xét này, người nói có thể ngụ ý gì?|Bài phát biểu dài dòng, mệt mỏi|Bài phát biểu có nhiều số liệu|Người phát biểu cao lớn|Hội trường rộng # Nhấn vào “dài nhất” thay vì “hay nhất”.
8: Điều kiện để hàm ý được hiểu đúng là gì?|Người nghe có khả năng suy ra và người nói có ý thức tạo hàm ý|Người nói phải nói thật to và người nghe phải im lặng|Câu nói phải dài và có đủ chủ ngữ, vị ngữ|Người nói và người nghe phải bằng tuổi, cùng quê # Cần sự hợp tác của hai phía.
9: Trong “Chuyện người con gái Nam Xương”, câu nói của bé Đản: “Đêm nào cũng có một người đàn ông đến” có nghĩa tường minh nào khiến Trương Sinh hiểu lầm?|Có người lạ đến nhà mỗi đêm|Vũ Nương hay kể chuyện|Bé Đản sợ bóng tối|Nhà có nhiều khách # Trương Sinh không tìm hiểu nghĩa thật: đó là cái bóng của Vũ Nương.`;
  const NGUPHAP = `
Trong câu “Trên cành cây, những chú chim non đang tập bay”, chủ ngữ là gì?|những chú chim non|Trên cành cây|đang tập bay|chim # “Trên cành cây” là trạng ngữ.
Cụm “đang chăm chú đọc sách” là cụm gì?|Cụm động từ|Cụm danh từ|Cụm tính từ|Thành ngữ # Trung tâm là động từ “đọc”.
Cụm “rất thơm mùi lúa mới” là cụm gì?|Cụm tính từ|Cụm danh từ|Cụm động từ|Câu đơn # Trung tâm là tính từ “thơm”.
Câu nào mở rộng vị ngữ bằng cụm động từ dài?|Lan vừa hát vừa tưới những khóm hoa cúc vàng.|Lan, cô bạn thân nhất của em ở lớp 6A, hát.|Trên sân trường, vào buổi sáng mùa thu, Lan hát.|Những khóm hoa cúc vàng ở góc vườn đã nở. # Vị ngữ là cụm động từ có nhiều phụ ngữ.
Trạng ngữ trong câu “Vì mải chơi, Tí quên cả giờ về” chỉ điều gì?|Nguyên nhân|Thời gian|Nơi chốn|Phương tiện # Mở đầu bằng “Vì”.
Từ “cả” trong “Cả lớp đều vui” thuộc loại từ nào?|Lượng từ|Chỉ từ|Đại từ|Phó từ # Chỉ toàn bộ số lượng.
7: Từ “cứ” trong “Trời cứ mưa mãi” là loại từ gì?|Phó từ|Số từ|Danh từ|Chỉ từ # Phó từ bổ sung ý nghĩa tiếp diễn.
7: Câu “Chiếc xe mẹ mua đã cũ” có chủ ngữ được mở rộng bằng gì?|Cụm chủ – vị “mẹ mua”|Một tính từ|Một số từ|Trạng ngữ chỉ thời gian # “Mẹ mua” là cụm chủ – vị làm phụ ngữ cho “chiếc xe”.
8: “Chao ôi, mùa thu đẹp quá!” Từ “Chao ôi” là thành phần gì?|Cảm thán|Tình thái|Gọi – đáp|Chêm xen # Thành phần biệt lập bộc lộ cảm xúc.
8: “Hình như trời sắp mưa.” “Hình như” là thành phần gì?|Tình thái|Cảm thán|Chủ ngữ|Trạng ngữ # Thể hiện mức độ chưa chắc chắn.
8: “Bạn Hoa (lớp trưởng lớp tôi) vẽ rất đẹp.” Phần trong ngoặc là gì?|Thành phần chêm xen (phụ chú)|Thành phần gọi – đáp|Vị ngữ|Tình thái # Bổ sung thông tin cho “bạn Hoa”.
8: Câu “Sao cậu không thử lại lần nữa?” có mục đích gì?|Khuyên, động viên|Hỏi lí do thật|Kể chuyện|Ra lệnh gay gắt # Hình thức câu hỏi, mục đích cầu khiến.
8: Câu “Tôi không thể không đi” có nghĩa là gì?|Tôi nhất định phải đi|Tôi không muốn đi|Tôi đi không được|Tôi đã đi rồi # Hai lần phủ định thành khẳng định.
9: “Mây tan, trăng hiện, vườn sáng bừng.” Câu ghép này nối các vế bằng cách nào?|Dấu phẩy, không dùng từ nối|Quan hệ từ|Cặp từ hô ứng|Đại từ thay thế # Các vế nối trực tiếp.
9: “Nếu ai cũng chỉ nghĩ cho mình thì xã hội sẽ ra sao?” Quan hệ giữa hai vế câu là gì?|Điều kiện – kết quả|Tương phản|Tăng tiến|Lựa chọn # Cặp “Nếu… thì…”.
9: Câu rút gọn nào phù hợp hoàn cảnh?|“Mấy giờ rồi?” – “Bảy giờ.” (hai bạn nói với nhau)|“Cháu mấy tuổi?” – “Mười.” (trả lời bà cụ)|“Em làm bài chưa?” – “Rồi.” (trả lời thầy)|“Con ăn cơm chưa?” – “Chưa.” (trả lời ông) # Với người lớn cần trả lời đầy đủ, lễ phép.`;

  /* ================= LÍ LUẬN, KIẾN THỨC VĂN HỌC ================= */
  const LL = `
Nhân vật trong truyện thường được khắc họa qua những phương diện nào?|Ngoại hình, hành động, lời nói, nội tâm|Đề tài, chủ đề, thông điệp, nhan đề|Mở đầu, diễn biến, cao trào, kết thúc|Thời gian, không gian, ngôi kể, bố cục # Có thể thêm: mối quan hệ với nhân vật khác.
Ngôi kể thứ nhất có ưu điểm gì?|Bộc lộ trực tiếp cảm xúc của người kể|Biết hết suy nghĩ của mọi nhân vật|Kể không cần nhân vật|Luôn khách quan tuyệt đối # Nhưng tầm hiểu biết bị giới hạn.
Đề tài của tác phẩm là gì?|Phạm vi đời sống được phản ánh|Bài học người đọc rút ra|Tên của tác phẩm|Số lượng nhân vật # Chủ đề là vấn đề chính; đề tài là phạm vi.
Chủ đề của tác phẩm là gì?|Vấn đề chính mà tác phẩm đặt ra|Thời gian viết tác phẩm|Nơi xảy ra câu chuyện|Lời thoại dài nhất # Ví dụ: tình bạn, lòng dũng cảm.
Người kể chuyện và tác giả có phải là một không?|Không, người kể chuyện do tác giả tạo ra|Có, khi truyện dùng ngôi thứ nhất xưng “tôi”|Có, khi truyện dùng ngôi thứ ba|Không, người kể chuyện là người đọc # Kể cả khi xưng “tôi”.
Yếu tố nào không thể thiếu của thơ trữ tình?|Cảm xúc của người viết|Số liệu chính xác|Kết luận khoa học|Danh sách nhân vật # Thơ là tiếng nói của tình cảm.
Chi tiết tiêu biểu là gì?|Chi tiết nhỏ nhưng chứa ý nghĩa lớn|Chi tiết dài nhất|Chi tiết ở trang đầu|Chi tiết ai cũng bỏ qua # Ví dụ: chiếc lá, cái bóng, đôi giày.
7: Tình huống truyện là gì?|Hoàn cảnh đặc biệt làm bộc lộ tính cách, chủ đề|Phần giới thiệu nhân vật ở đầu truyện|Nơi câu chuyện diễn ra từ đầu đến cuối|Bài học được nêu ra ở phần kết thúc # Tình huống hay làm truyện hấp dẫn.
7: Điểm nhìn trong truyện thay đổi có tác dụng gì?|Cho thấy sự việc từ nhiều phía|Làm người đọc khó theo dõi|Giúp truyện có nhiều sự việc hơn|Giấu đi thái độ của nhân vật # Người đọc hiểu nhân vật đa chiều hơn.
7: “Ý tại ngôn ngoại” trong thơ nghĩa là gì?|Ý nằm ngoài lời, lời ít ý nhiều|Phải viết bằng tiếng nước ngoài|Ý và lời giống hệt nhau|Thơ không có ý # Thơ gợi nhiều hơn tả.
7: Nhịp điệu của bài thơ được tạo nên từ đâu?|Cách ngắt nhịp, vần, sự lặp lại|Đề tài và nhan đề bài thơ|Tiểu sử và phong cách nhà thơ|Nghĩa của các từ Hán Việt # Nhịp thơ góp phần diễn tả cảm xúc.
8: Mạch cảm xúc của bài thơ là gì?|Sự vận động của cảm xúc từ đầu đến cuối bài|Cảm xúc mạnh nhất ở một câu thơ|Trình tự gieo vần của các khổ thơ|Cảm xúc của người đọc khi ngâm thơ # Ví dụ: từ cảnh gợi nhớ người, từ hiện tại về quá khứ.
8: Tiếng cười trong hài kịch thường bật ra từ đâu?|Mâu thuẫn giữa vẻ ngoài và bản chất|Sự hi sinh cao cả của nhân vật chính|Vẻ đẹp nên thơ của cảnh trí sân khấu|Cái chết bất ngờ ở cuối vở kịch # Kẻ xấu muốn tỏ ra tốt, kẻ dốt muốn tỏ ra sành.
8: Người đọc tham gia “đồng sáng tạo” với tác giả nghĩa là gì?|Tự hình dung, lấp đầy khoảng trống, tìm ý nghĩa|Viết lại phần kết theo đúng ý của tác giả|Chấp nhận một cách hiểu duy nhất đã có sẵn|Góp ý để tác giả sửa bản thảo trước khi in # Mỗi lần đọc là một lần tác phẩm sống lại.
9: Bi kịch thường kết thúc như thế nào?|Nhân vật chính chịu tổn thất, mất mát lớn|Nhân vật xấu bị đem ra làm trò cười|Mọi hiểu lầm được giải tỏa, ai cũng vui|Nhân vật chính được phép lạ cứu giúp # Qua đó gợi sự đồng cảm, nâng cao tâm hồn.
9: Yếu tố kì ảo trong truyện truyền kì thường có vai trò gì?|Nói những khát vọng, phê phán hiện thực một cách kín đáo|Chứng minh thần tiên, ma quỷ là có thật ngoài đời|Giúp truyện tách khỏi cuộc sống con người|Thay thế hoàn toàn các chi tiết hiện thực # Thực và ảo đan xen.
9: Giá trị nhân đạo của tác phẩm thể hiện ở đâu?|Sự cảm thông, trân trọng, bảo vệ con người|Sự miêu tả chính xác cảnh vật, thời tiết|Sự phong phú của các biện pháp tu từ|Sự hấp dẫn của cốt truyện li kì # Kèm theo là sự lên án thế lực chà đạp con người.
9: Giá trị hiện thực của tác phẩm thể hiện ở đâu?|Bức tranh đời sống xã hội được phản ánh|Lòng thương người mà tác giả gửi gắm|Vẻ đẹp của ngôn từ trong tác phẩm|Việc nhân vật có thật ở ngoài đời # Tác phẩm giúp hiểu một thời đại.`;
  const TG = { // tác phẩm = tác giả, theo SGK Kết nối tri thức
    6: 'Bài học đường đời đầu tiên=Tô Hoài;Chuyện cổ tích về loài người=Xuân Quỳnh;Mây và sóng=Ta-go;Bức tranh của em gái tôi=Tạ Duy Anh;Cô bé bán diêm=An-đéc-xen;Gió lạnh đầu mùa=Thạch Lam;Chuyện cổ nước mình=Lâm Thị Mỹ Dạ;Cây tre Việt Nam=Thép Mới;Cô Tô=Nguyễn Tuân;Con chào mào=Mai Văn Phấn;Bắt nạt=Nguyễn Thế Hoàng Linh;Cửu Long Giang ta ơi=Nguyên Hồng',
    7: 'Bầy chim chìa vôi=Nguyễn Quang Thiều;Đi lấy mật=Đoàn Giỏi;Ngàn sao làm việc=Võ Quảng;Đồng dao mùa xuân=Nguyễn Khoa Điềm;Gặp lá cơm nếp=Thanh Thảo;Trở gió=Nguyễn Ngọc Tư;Người thầy đầu tiên=Ai-tơ-ma-tốp;Quê hương=Tế Hanh;Mùa xuân nho nhỏ=Thanh Hải;Gò Me=Hoàng Tố Nguyên;Tháng Giêng, mơ về trăng non rét ngọt=Vũ Bằng;Nói với con=Y Phương',
    8: 'Lá cờ thêu sáu chữ vàng=Nguyễn Huy Tưởng;Ta đi tới=Tố Hữu;Thu điếu=Nguyễn Khuyến;Thiên Trường vãn vọng=Trần Nhân Tông;Qua Đèo Ngang=Bà Huyện Thanh Quan;Hịch tướng sĩ=Trần Quốc Tuấn;Lai Tân=Hồ Chí Minh;Trưởng giả học làm sang=Mô-li-e;Lặng lẽ Sa Pa=Nguyễn Thành Long;Bếp lửa=Bằng Việt;Đồng chí=Chính Hữu;Những ngôi sao xa xôi=Lê Minh Khuê;Lá đỏ=Nguyễn Đình Thi',
    9: 'Chuyện người con gái Nam Xương=Nguyễn Dữ;Dế chọi=Bồ Tùng Linh;Tiếng đàn mưa=Bích Khê;Truyện Kiều=Nguyễn Du;Truyện Lục Vân Tiên=Nguyễn Đình Chiểu;Tự tình (bài 2)=Hồ Xuân Hương;Rô-mê-ô và Giu-li-ét=Sếch-xpia;Lơ Xít=Coóc-nây;Tiếng Việt=Lưu Quang Vũ;Mưa xuân=Nguyễn Bính;Đấu tranh cho một thế giới hòa bình=Mác-két',
  };
  const tacgia = g => {
    const P = k => TG[k].split(';').map(x => x.split('=')), g0 = Math.random() < .7 ? g : ri(6, g), L = P(g0), [t, a] = pick(L), all = [6, 7, 8, 9].filter(k => k <= g).flatMap(P);
    if (Math.random() < .5) return Q(`Tác giả của “${t}” là ai?`, a, sample([...new Set(all.map(x => x[1]))].filter(x => x !== a), 3), `“${t}” là tác phẩm của ${a} (chương trình lớp ${g0}).`);
    return Q(`Tác phẩm nào của <b>${a}</b>?`, t, sample(all.filter(x => x[1] !== a), 3).map(x => x[0]), `${a} viết “${t}” (chương trình lớp ${g0}).`);
  };
  const LUAT = `
Trong thơ lục bát, tiếng thứ sáu của dòng lục hiệp vần với tiếng thứ mấy của dòng bát?|Tiếng thứ sáu|Tiếng thứ tám|Tiếng thứ tư|Tiếng thứ hai # Sau đó tiếng thứ tám dòng bát hiệp vần với tiếng thứ sáu dòng lục tiếp theo.
Chọn dòng bát hợp vần: “Ngoài vườn chim hót líu lo / ______”|Nắng lên em dắt con bò ra sân|Nắng lên em dắt con trâu ra đồng|Nắng lên em hái bông hoa tặng bà|Nắng lên em tưới cây xanh trước nhà # Tiếng thứ sáu “bò” hiệp vần với “lo”.
Chọn dòng bát hợp vần: “Mẹ ngồi khâu áo bên đèn / ______”|Đường kim mũi chỉ đan xen tháng ngày|Đường kim mũi chỉ dài thêm tháng ngày|Bàn tay mẹ ấm như là nắng mai|Ngoài kia gió thổi hàng cau rì rào # Tiếng thứ sáu “xen” hiệp vần với “đèn”.
Câu lục nào đúng số tiếng?|Con sông chảy giữa đồng xanh|Con sông chảy|Con sông quê em chảy giữa đồng lúa xanh|Con sông xanh mát lắm bạn ơi nhé # Dòng lục có sáu tiếng.
Thơ bốn chữ thường ngắt nhịp thế nào?|2/2|3/4|4/3|5/3 # Ví dụ: “Mây đen / kéo lại”.
Dòng thơ “Hạt gạo / làng ta” ngắt nhịp mấy?|2/2|1/3|3/1|4/0 # Hai tiếng một nhịp.
Vần chân là vần được gieo ở đâu?|Cuối dòng thơ|Đầu dòng thơ|Giữa dòng thơ|Đầu bài thơ # Vần gieo ở giữa dòng gọi là vần lưng.
Hai tiếng nào hiệp vần thông (gần giống nhau)?|xa – hòa|xanh – mưa|trời – cây|đêm – hoa # Vần giống hoàn toàn là vần chính, gần giống là vần thông.
Tiếng nào mang thanh trắc?|nắng|mưa|trời|thu # Thanh bằng: ngang, huyền. Thanh trắc: sắc, nặng, hỏi, ngã.
Dòng thơ nào toàn thanh bằng?|Mưa rơi trên con đò|Nắng rực trên mặt sóng|Gió thổi mát rượi|Lá rụng ngoài cửa sổ # Mưa, rơi, trên, con, đò đều là thanh ngang hoặc huyền.
8: Bài thất ngôn bát cú có mấy câu, mỗi câu mấy tiếng?|8 câu, 7 tiếng|7 câu, 8 tiếng|4 câu, 7 tiếng|8 câu, 5 tiếng # Bát cú: tám câu; thất ngôn: bảy tiếng.
8: Trong thơ thất ngôn bát cú, những cặp câu nào thường phải đối nhau?|Câu 3 – 4 và câu 5 – 6|Câu 1 – 2 và câu 7 – 8|Câu 2 – 3 và câu 6 – 7|Câu 1 – 8 # Hai câu thực và hai câu luận.
8: Bốn phần của bài thất ngôn bát cú là gì?|Đề – thực – luận – kết|Mở – thân – kết – phụ|Khai – thừa – chuyển – kết|Khởi – phát – cao – hạ # Mỗi phần hai câu. Khai – thừa – chuyển – hợp thường dùng cho tứ tuyệt.
8: “Lom khom dưới núi tiều vài chú” đối với câu nào?|Lác đác bên sông chợ mấy nhà|Bước tới Đèo Ngang bóng xế tà|Một mảnh tình riêng ta với ta|Dừng chân đứng lại trời non nước # Lom khom – lác đác; dưới núi – bên sông; tiều – chợ; vài chú – mấy nhà.
9: Khổ thơ song thất lục bát có thứ tự số tiếng nào?|7 – 7 – 6 – 8|6 – 8 – 7 – 7|7 – 6 – 7 – 8|8 – 7 – 7 – 6 # Hai dòng bảy tiếng rồi đến lục, bát.
9: Trong thơ song thất lục bát, tiếng cuối dòng bảy thứ nhất hiệp vần với tiếng thứ mấy của dòng bảy thứ hai?|Tiếng thứ năm|Tiếng thứ hai|Tiếng thứ ba|Tiếng thứ bảy # Đây là vần trắc, vần lưng.`;

  /* ================= NGHỊ LUẬN ================= */
  const LD = `
“Đọc sách giúp ta sống nhiều cuộc đời.” Trong bài nghị luận, câu này đóng vai trò gì?|Ý kiến (luận điểm)|Bằng chứng|Số liệu|Lời chào # Câu khẳng định cần được làm rõ.
Bằng chứng nào phù hợp nhất với ý kiến “Kiên trì dẫn đến thành công”?|Ê-đi-xơn thử rất nhiều vật liệu trước khi làm được bóng đèn bền|Ê-đi-xơn là nhà phát minh nổi tiếng, được nhiều người biết đến|Ai cũng mong mình thành công trong học tập và công việc|Bóng đèn điện giúp con người có thể làm việc ban đêm # Bằng chứng phải trực tiếp làm rõ ý kiến.
Bằng chứng nào phù hợp nhất với ý kiến “Học sinh nên chăm vận động”?|Lớp em tập thể dục mỗi sáng, số bạn ốm giảm hẳn|Trường em vừa có thêm một sân bóng rất đẹp|Bố em tối nào cũng xem bóng đá trên ti vi|Vận động là việc mà học sinh nào cũng nên làm # Có liên quan, có kết quả cụ thể.
Lí lẽ khác bằng chứng ở điểm nào?|Lí lẽ là lời giải thích, phân tích; bằng chứng là sự việc, số liệu|Lí lẽ là sự việc, số liệu; bằng chứng là lời giải thích, phân tích|Lí lẽ nêu ở mở bài; bằng chứng chỉ được nêu ở phần kết bài|Lí lẽ là ý kiến của người khác; bằng chứng là ý kiến của mình # Hai yếu tố hỗ trợ nhau.
Khi nêu ý kiến trái chiều rồi bác bỏ, bài viết có lợi gì?|Lập luận chặt chẽ, thuyết phục hơn|Bài viết trở nên khách sáo, dài dòng|Người đọc không biết ý kiến của mình|Không cần nêu bằng chứng nữa # Cho thấy người viết nhìn vấn đề nhiều phía.
Đề “Trình bày ý kiến về việc học sinh dùng điện thoại” thuộc kiểu bài nào?|Nghị luận về một vấn đề đời sống|Kể lại một trải nghiệm|Tả cảnh sinh hoạt|Phân tích thơ # Cần có ý kiến, lí lẽ, bằng chứng.
Mở bài nghị luận cần có yếu tố nào nhất?|Nêu được vấn đề và ý kiến của người viết|Nêu hết các lí lẽ và bằng chứng sẽ dùng|Nêu tiểu sử của người nói câu cần bàn|Nêu kết luận và lời kêu gọi hành động # Người đọc cần biết em bàn gì, nghĩ gì.
Ý nào nên đặt ở kết bài?|Khẳng định lại ý kiến, rút ra bài học, hành động|Đưa thêm một bằng chứng mới thật ấn tượng|Phân tích kĩ lí lẽ quan trọng nhất của bài|Chuyển sang bàn về một vấn đề khác lớn hơn # Kết bài khép lại và mở rộng.
Để phân tích nhân vật, cần tránh điều gì?|Chỉ kể lại cốt truyện|Nêu nhận xét riêng|Dẫn chi tiết trong truyện|Nhận xét nghệ thuật # Phân tích khác với tóm tắt.
Dẫn chứng thơ trong bài viết nên trình bày thế nào?|Trích đúng từ ngữ, đặt trong ngoặc kép, có phân tích|Trích càng nhiều càng tốt, không cần phân tích|Diễn lại bằng lời văn xuôi, không cần trích thơ|Trích theo trí nhớ, sai vài chữ cũng không sao # Dẫn chứng phải đi cùng lời bình.
Đâu là lí lẽ (không phải bằng chứng) cho ý kiến “Nên trồng thêm cây xanh”?|Cây xanh lọc bụi, làm mát nên giúp con người sống khỏe hơn|Phường em trồng 200 cây trong tháng Ba|Năm ngoái, trường em có thêm 15 cây phượng|Bác Tư trồng một vườn xoài # Câu này giải thích vì sao.
8: Luận đề và luận điểm khác nhau thế nào?|Luận đề là vấn đề chính; luận điểm là các ý làm rõ luận đề|Luận đề là bằng chứng; luận điểm là lí lẽ|Luận điểm lớn hơn luận đề|Luận đề chỉ có trong thơ # Mỗi văn bản thường có một luận đề, nhiều luận điểm.
8: Câu nào mang tính khách quan?|Theo khảo sát của trường, 65% học sinh ngủ trước 23 giờ.|Tôi tin chắc rằng học sinh nào cũng nên đi ngủ thật sớm.|Thật đáng buồn khi nhiều bạn vẫn thức khuya chơi điện thoại.|Có lẽ ngủ sớm là thói quen tuyệt vời nhất của học sinh. # Dựa trên số liệu kiểm chứng được.
9: Bài nghị luận về vấn đề cần giải quyết nhất thiết phải có phần nào?|Đề xuất giải pháp khả thi|Nhiều câu thơ|Lời thoại nhân vật|Hình minh họa màu # Nêu vấn đề, phân tích thực trạng, nguyên nhân, rồi giải pháp.
9: Giải pháp nào khả thi nhất cho học sinh trước nạn tin giả?|Kiểm tra nguồn tin trước khi chia sẻ|Cấm mọi người dùng mạng|Tin mọi điều bạn bè gửi|Tự viết tin khác để đáp trả # Vừa sức, làm được ngay.`;
  const NGUY = `
“Bạn ấy mặc áo cũ nên ý kiến của bạn ấy không đáng tin.” Lập luận sai ở đâu?|Công kích con người thay vì xem xét ý kiến|Khái quát vội từ một vài trường hợp nhỏ|Đưa ra hai lựa chọn đối lập, cực đoan|Lặp lại ý kiến mà không có lí lẽ # Áo cũ không liên quan tới đúng – sai của ý kiến.
“Tớ biết hai bạn chơi game mà vẫn học giỏi, vậy chơi game làm học giỏi.” Lập luận sai ở đâu?|Khái quát vội từ vài trường hợp|Công kích cá nhân người khác|Dựa vào ý kiến của số đông|Lặp lại ý kiến, không giải thích # Hai trường hợp chưa đủ, cũng chưa chứng minh được nguyên nhân.
“Hoặc cậu đi đá bóng với tớ, hoặc cậu không phải bạn tớ.” Lập luận sai ở đâu?|Chỉ đưa ra hai lựa chọn trong khi còn nhiều khả năng|Dựa vào số đông để khẳng định điều mình nói là đúng|Khái quát từ một trường hợp riêng cho tất cả mọi người|Suy ra nguyên nhân từ việc xảy ra trước # Không đi đá bóng vẫn có thể là bạn.
“Ai cũng làm thế nên việc đó đúng.” Lập luận dựa vào điều gì?|Số đông, chưa chắc đúng|Bằng chứng khoa học|Kinh nghiệm bản thân|Quy định pháp luật # Nhiều người làm không có nghĩa là đúng.
“Sáng nay em gặp mèo đen, chiều em bị điểm kém. Mèo đen mang xui xẻo.” Lập luận sai ở đâu?|Việc xảy ra trước chưa chắc là nguyên nhân|Chỉ đưa ra hai lựa chọn để ép người nghe|Công kích người nói thay vì ý kiến của họ|Dựa vào lời của người nổi tiếng để kết luận # Trước – sau khác với nguyên nhân – kết quả.
“Nếu cho con nghỉ một buổi, con sẽ nghỉ mãi rồi bỏ học.” Lập luận sai ở đâu?|Suy diễn hậu quả quá xa, thiếu căn cứ|Dựa vào số đông để kết luận|Công kích con người thay vì ý kiến|Trích dẫn sai lời người khác # Một buổi nghỉ không tự dẫn đến bỏ học.
“Sách này hay vì nó rất hay.” Lập luận sai ở đâu?|Lặp lại ý kiến, không có lí lẽ|Quá nhiều bằng chứng|Sai chính tả|Dùng phép so sánh # Cần nêu hay ở điểm nào.
Muốn chứng minh “lớp mình thích đọc sách”, cách nào đáng tin nhất?|Khảo sát cả lớp rồi tính tỉ lệ|Hỏi hai bạn thân|Nhìn vào tủ sách của mình|Đoán theo cảm giác # Dữ liệu đầy đủ mới thuyết phục.
Bạn nói: “Người nổi tiếng khuyên uống nước này để cao thêm, chắc chắn đúng.” Em nên phản biện thế nào?|Hỏi bằng chứng khoa học, ý kiến bác sĩ|Hỏi xem có bao nhiêu người đã mua|Hỏi người nổi tiếng ấy cao bao nhiêu|Đồng ý vì người nổi tiếng luôn đúng # Nổi tiếng không đồng nghĩa với chuyên môn.
Câu nào phản biện lịch sự và có lí?|Mình hiểu ý cậu, nhưng số liệu này cho thấy điều khác.|Cậu nói thế là vì cậu chưa bao giờ chịu đọc sách cả.|Cả lớp đều nghĩ khác cậu nên chắc chắn cậu đã sai.|Mình không cần nghe hết cũng biết ý kiến đó không đúng. # Tôn trọng người, tranh luận về ý.
“Bà em không học đại học mà vẫn thành công, nên không cần học.” Có thể bác bỏ bằng ý nào?|Một trường hợp riêng không đại diện cho tất cả; học còn giúp có nhiều cơ hội|Bà của bạn ấy chắc chỉ may mắn nên không thể coi là người thành công thật sự|Ai cũng nói học đại học là đúng nên điều bạn ấy nói chắc chắn là sai|Bạn ấy học chưa giỏi nên ý kiến của bạn ấy về việc học không đáng tin # Chỉ ra lỗi khái quát vội.
8: Người viết trích câu nói mà không ghi nguồn, bỏ bớt phần đầu làm đổi nghĩa. Lỗi này là gì?|Trích dẫn sai lệch, thiếu trung thực|Khái quát vội từ một trường hợp|Lập luận tương phản, thiếu lí lẽ|Dùng quá nhiều bằng chứng # Bằng chứng phải trung thực, có nguồn.
9: “Các bạn muốn ủng hộ bảo vệ môi trường hay muốn Trái Đất diệt vong?” Câu hỏi này có vấn đề gì?|Ép người nghe vào hai lựa chọn cực đoan|Dùng câu hỏi tu từ để bộc lộ cảm xúc|Dựa vào số đông để thuyết phục|Trích dẫn số liệu không rõ nguồn # Câu hỏi gài bẫy, không cho phép ý kiến ở giữa.`;
  const MOBAI = `
Mở bài nào hay nhất cho đề “Tả cảnh bữa cơm gia đình”?|Mỗi chiều, tiếng mẹ gọi “Cả nhà ơi, ăn cơm!” là âm thanh em mong nhất trong ngày.|Trong cuộc sống, ai cũng có gia đình và gia đình nào cũng có những bữa cơm hằng ngày.|Sau đây, em xin tả lại cảnh bữa cơm chiều của gia đình em gồm có bốn người.|Bữa cơm gia đình em hôm nay có cơm trắng, canh cua, thịt kho và một đĩa rau luộc. # Vào bài tự nhiên, gợi cảm xúc.
Mở bài nào hay nhất cho đề “Kể về một lần em mắc lỗi”?|Đến giờ, mỗi khi nhìn chiếc bình có vết nứt, em vẫn thấy má mình nóng ran.|Trong cuộc đời, ai cũng từng mắc lỗi và em cũng đã mắc lỗi rất nhiều lần.|Sau đây em xin kể lại một lần em mắc lỗi làm cho bố mẹ buồn lòng.|Mắc lỗi là một việc không tốt nên học sinh chúng ta không được mắc lỗi. # Dùng chi tiết gợi tò mò.
Kết bài nào hay nhất cho bài phân tích nhân vật?|Khép trang sách lại, tôi vẫn thấy ngọn đèn của nhân vật ấy còn sáng trong lòng mình.|Tóm lại, đây là một nhân vật rất hay, rất tốt và em rất yêu thích nhân vật này.|Bài phân tích của em đến đây là hết, mong thầy cô và các bạn góp ý thêm cho em.|Ngoài nhân vật này ra, trong truyện còn có nhiều nhân vật khác cũng rất thú vị. # Có dư âm, gắn với hình tượng tác phẩm.
Câu chuyển đoạn nào hợp lí nhất từ “ngoại hình” sang “tính cách” nhân vật?|Không chỉ đẹp ở dáng vẻ, nhân vật còn đáng quý bởi tấm lòng.|Như vậy là em đã phân tích xong phần ngoại hình của nhân vật.|Tiếp theo đây, em xin được phân tích tính cách của nhân vật.|Tính cách của nhân vật cũng là một phần quan trọng của truyện. # Vừa nhắc ý cũ vừa mở ý mới.
Câu nào là lời bình (không phải lời kể)?|Hành động ấy cho thấy một trái tim biết đau nỗi đau của người khác.|Cô bé ngồi nép xuống góc tường, giữa hai ngôi nhà cao và lạnh.|Sau khi về đến nhà, Sơn vội vàng tìm lại chiếc áo bông cũ.|Trời hôm ấy rất lạnh, gió thổi suốt từ sáng sớm đến tận khuya. # Lời bình nêu đánh giá, cảm nhận.
Câu nào “tả” thay vì chỉ “kể”?|Đôi vai bà run lên, tay miết mãi vạt áo cũ.|Hôm ấy bà rất buồn vì nhớ đứa cháu ở xa.|Ai nhìn bà cũng biết là bà đang buồn lắm.|Bà buồn, một nỗi buồn không thể tả được. # Để hình ảnh tự nói lên cảm xúc.
Chi tiết nào hợp nhất để bài văn tả buổi sáng có cả âm thanh và mùi hương?|Tiếng chổi quét sân xen lẫn mùi khói bếp mới nhóm.|Mặt trời đỏ rực từ từ nhô lên sau dãy núi xa.|Những giọt sương trắng đọng đầy trên lá non.|Em thức dậy lúc sáu giờ rồi xuống sân tập thể dục. # Huy động nhiều giác quan.
Câu nào sáo rỗng, nên tránh?|Mẹ em có mái tóc đen óng, da trắng, môi đỏ như son.|Tóc mẹ thoảng mùi bồ kết mỗi lần cúi xuống buộc quai mũ cho em.|Bàn tay mẹ có vết chai bằng hạt đỗ ở ngón trỏ.|Mẹ hay cười bằng mắt trước khi cười bằng miệng. # Chi tiết riêng làm bài văn có hồn.
Muốn đoạn kể hồi hộp hơn, nên viết thế nào?|Dùng câu ngắn, động từ mạnh, ngắt nhịp nhanh|Dùng câu thật dài, nhiều tính từ miêu tả|Kể trước kết quả rồi mới kể diễn biến|Lược bỏ hết các chi tiết và lời thoại # Nhịp câu tạo nhịp cảm xúc.
Trong bài biểu cảm về ông, câu nào thể hiện cảm xúc gián tiếp?|Chiếc ghế mây vẫn đặt chỗ cũ, không ai nỡ ngồi.|Em nhớ ông vô cùng, ngày nào em cũng nhớ ông.|Ông là người mà em yêu quý nhất trong nhà.|Em ước gì ông còn sống để em được ôm ông. # Mượn đồ vật để bộc lộ nỗi nhớ.
8: Mở bài gián tiếp cho bài phân tích thơ nên bắt đầu từ đâu?|Một nhận định, hình ảnh, câu chuyện có liên quan rồi dẫn vào bài thơ|Tiểu sử đầy đủ của nhà thơ cùng danh sách các tác phẩm đã in|Nội dung và nghệ thuật của từng khổ thơ theo đúng thứ tự|Tên bài thơ, tên tác giả và nêu ngay ý kiến của người viết # Dẫn dắt ngắn, trúng vấn đề.
8: Câu nào nêu được cả nội dung và nghệ thuật?|Bằng điệp từ “nhớ”, nhà thơ khiến nỗi nhớ trào lên từng đợt như sóng.|Bài thơ đã thể hiện rất sâu sắc nỗi nhớ quê hương của nhà thơ.|Bài thơ sử dụng thành công điệp từ, so sánh và nhiều từ láy.|Bài thơ rất hay, có ý nghĩa và để lại nhiều ấn tượng trong em. # Chỉ ra nghệ thuật và hiệu quả của nó.
9: Khi viết truyện kể sáng tạo dựa trên truyện có sẵn, điều quan trọng nhất là gì?|Có chi tiết, góc nhìn hoặc kết thúc mới, hợp lí|Giữ nguyên lời văn và mọi chi tiết của truyện gốc|Đổi tên nhân vật và địa điểm, giữ nguyên phần còn lại|Thêm thật nhiều nhân vật và sự việc bất ngờ # Sáng tạo nhưng vẫn giữ lô-gic câu chuyện.`;

  const tp = (id, name, icon, mang, tips, gen, g1 = 6) => ({ id: 'vn_' + id, name, icon, g1, g2: 9, mang, tips, gen });
  window.ADV_VAN = [
    tp('tutu', 'Nhận diện biện pháp tu từ', '🎨', 'camthu', [['Ẩn dụ: gọi tên sự vật này bằng sự vật khác giống nó. Hoán dụ: gọi bằng sự vật gần gũi, đi kèm với nó.', 'Có từ “như, là, tựa” thì thường là so sánh.'], 'Nhầm ẩn dụ (giống nhau) với hoán dụ (gần nhau).'], G(TUTU)),
    tp('tacdung', 'Tác dụng của chi tiết, nghệ thuật', '💎', 'camthu', [['Nêu tác dụng theo ba bước: gợi hình gì → gợi cảm xúc gì → thể hiện tư tưởng gì.', 'Luôn gắn với câu, đoạn cụ thể.'], 'Chỉ viết “làm câu văn hay hơn, sinh động hơn”.'], G(TACDUNG)),
    tp('nhantu', 'Chọn từ đắt, bình từ ngữ', '✨', 'camthu', [['Từ hay là từ gợi được hình ảnh, âm thanh, tâm trạng.', 'Thử thay bằng từ khác để thấy cái hay của từ gốc.'], 'Chọn từ đúng nghĩa nhưng không gợi cảm.'], G(NHANTU)),
    tp('thongdiep', 'Đọc hiểu sâu: tìm thông điệp', '🧭', 'camthu', [['Chú ý nhan đề, kết thúc, chi tiết lặp lại.', 'Thông điệp phải bao trùm cả văn bản, không chỉ một câu.'], 'Chọn ý chỉ đúng với một chi tiết nhỏ.'], thongdiep),
    tp('hanviet', 'Yếu tố Hán Việt', '📜', 'tviet', [['Nhiều yếu tố Hán Việt đồng âm khác nghĩa: thiên (trời, nghìn, nghiêng, dời).', 'Đoán nghĩa bằng cách tìm các từ cùng yếu tố.'], 'Hiểu yếu tố Hán Việt theo nghĩa thuần Việt.'], G(HV)),
    tp('loi', 'Phát hiện và sửa lỗi diễn đạt', '🔧', 'tviet', [['Kiểm tra: câu có đủ chủ ngữ, vị ngữ chưa? Các ý liệt kê có cùng loại không?', '“Qua…”, “Với…” mở đầu câu dễ làm câu thiếu chủ ngữ.'], 'Thêm “Qua” trước “cho thấy” làm mất chủ ngữ.'], G(LOI)),
    tp('lienket', 'Liên kết và tổ chức đoạn văn', '🔗', 'tviet', [['Phép lặp, phép thế, phép nối, phép liên tưởng.', 'Diễn dịch: ý chính ở đầu. Quy nạp: ý chính ở cuối.'], 'Dùng từ nối sai quan hệ ý nghĩa.'], G(LK)),
    tp('hamy', 'Nghĩa hàm ẩn, hàm ý', '🤫', 'tviet', [['Đặt câu nói vào hoàn cảnh: ai nói, nói với ai, khi nào.', 'Hỏi: người nói thật ra muốn gì?'], 'Hiểu theo nghĩa đen.'], G(HAMY)),
    tp('nguphap', 'Ngữ pháp nâng cao', '🧩', 'tviet', [['Tìm chủ ngữ bằng câu hỏi Ai? Cái gì?; tìm vị ngữ bằng Làm gì? Thế nào?', 'Thành phần biệt lập không tham gia vào cấu trúc chính của câu.'], 'Nhầm trạng ngữ đứng đầu câu với chủ ngữ.'], G(NGUPHAP)),
    tp('liluan', 'Kiến thức lí luận văn học', '🏛️', 'vanhoc', [['Đề tài: phạm vi phản ánh. Chủ đề: vấn đề chính. Thông điệp: điều tác giả gửi gắm.', 'Người kể chuyện khác tác giả.'], 'Lẫn đề tài với chủ đề.'], G(LL)),
    tp('tacgia', 'Tác giả – tác phẩm', '🖋️', 'vanhoc', [['Nhớ tác giả kèm một chi tiết nổi bật của tác phẩm.', 'Lập bảng tác giả – tác phẩm – thể loại theo từng bài học.'], 'Nhớ nội dung nhưng quên tên tác giả.'], tacgia),
    tp('luat', 'Luật thơ: vần, nhịp, đối', '🎼', 'vanhoc', [['Lục bát: tiếng 6 dòng lục vần với tiếng 6 dòng bát.', 'Thanh bằng: không dấu, dấu huyền; các dấu còn lại là thanh trắc.'], 'Đếm chữ mà quên xét vần và thanh.'], G(LUAT)),
    tp('luandiem', 'Luận điểm, lí lẽ, bằng chứng', '⚖️', 'nghiluan', [['Ý kiến cần lí lẽ để giải thích và bằng chứng để chứng minh.', 'Bằng chứng phải cụ thể, đúng, có liên quan.'], 'Kể bằng chứng mà không phân tích.'], G(LD)),
    tp('nguybien', 'Phát hiện lập luận sai', '🕵️', 'nghiluan', [['Hỏi: bằng chứng có đủ không? Có liên quan không?', 'Xảy ra trước chưa chắc là nguyên nhân.'], 'Tin ngay vì nhiều người nói.'], G(NGUY)),
    tp('mobai', 'Mở bài, chuyển ý, lời văn hay', '📝', 'nghiluan', [['Mở bài: dẫn dắt ngắn, nêu đúng vấn đề.', 'Tả bằng chi tiết riêng thay cho lời khen chung chung.'], 'Dùng câu sáo rỗng, viết giống bài mẫu.'], G(MOBAI)),
  ];
  window.ADV_VAN_MANG = [['camthu', '🌷 Cảm thụ văn học'], ['tviet', '🔤 Tiếng Việt nâng cao'], ['vanhoc', '🏛️ Kiến thức văn học'], ['nghiluan', '⚖️ Nghị luận và viết']];
})();

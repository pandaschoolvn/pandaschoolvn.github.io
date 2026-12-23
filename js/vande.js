/* PandaSchool – NGỮ LIỆU ĐỀ THI NGỮ VĂN 6–9 (23/12): thêm 40 văn bản để mỗi đợt GK1, CK1, GK2, CK2 có 4 đề riêng, thể loại theo đúng bài đã học tới kì đó.
   Văn bản, thơ, câu hỏi, gợi ý chấm đều do PandaSchool tự viết. dethi3v.js ghép với các văn bản cũ (bảng OLD).
   VAN_DE.V[lớp][0 GK1 · 1 CK1 · 2 GK2 · 3 CK2] = [[thể loại, văn bản, 2 câu chọn đáp án, 3 câu viết | gợi ý chấm, đề đoạn văn]]; VAN_DE.B[lớp][đợt] = 4 đề bài văn. */
'use strict';
window.VAN_DE = {
  V: {
    6: [[
      ['truyện đồng thoại', '<b>Bút Chì Cụt</b><br>Tôi là một cây bút chì. Ngày mới, tôi cao nhất hộp, cứ kiễng chân nhìn xuống bác Tẩy tròn vo. Tôi vẽ nhà, vẽ mây, vẽ cả con mèo của cô chủ. Mỗi lần gọt, tôi lại ngắn đi một chút. Đến khi chỉ còn bằng ngón tay út, tôi tủi thân nằm nép vào góc hộp. Bác Tẩy lăn lại gần: “Cháu nhìn tập giấy kia xem.” Tôi nhìn. Từng trang, từng trang đầy những hình vẽ. Hóa ra tôi không hề mất đi. Tôi chỉ dọn sang ở trong những bức tranh.', `
        Câu chuyện được kể theo ngôi thứ mấy?|Ngôi thứ nhất|Ngôi thứ ba|Ngôi thứ hai|Đổi từ ngôi thứ ba sang ngôi thứ nhất
        Vì sao Bút Chì tủi thân?|Vì mình ngày càng ngắn lại|Vì bị cô chủ mắng|Vì bác Tẩy chê cười|Vì bị rơi khỏi hộp bút`, `
        Tìm hai chi tiết cho thấy Bút Chì được nhân hóa.|Ví dụ: “kiễng chân nhìn xuống”, “tủi thân nằm nép”, biết trò chuyện (mỗi chi tiết 0,5đ).
        Em hiểu câu “Tôi chỉ dọn sang ở trong những bức tranh” như thế nào?|Bút Chì ngắn đi nhưng đã góp mình làm nên các bức vẽ (0,5đ); những gì ta cống hiến vẫn còn lại (0,5đ).
        Câu chuyện nhắn nhủ em điều gì?|Nêu được bài học hợp lí: sống có ích, đừng buồn vì những gì đã cho đi (0,5đ); liên hệ bản thân (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) nêu cảm nghĩ của em về nhân vật Bút Chì.'],
      ['thơ có yếu tố tự sự, miêu tả', '<b>Trăng theo bé</b><br>Đêm nay trăng rất tròn<br>Bé đi thăm bà ngoại<br>Đường quê qua đồi con<br>Trăng lon ton theo mãi.<br><br>Bé dừng, trăng đứng đợi<br>Bé chạy, trăng chạy cùng<br>Bà ra đầu ngõ đón<br>Cả hai cùng sáng bừng.', `
        Bài thơ được viết theo thể thơ nào?|Thơ năm chữ|Thơ bốn chữ|Thơ lục bát|Thơ tự do
        Yếu tố tự sự trong bài thơ là gì?|Kể chuyện bé đi thăm bà|Tả màu sắc của cánh đồng|Nêu ý kiến về việc thăm bà|Giải thích vì sao trăng tròn`, `
        Chỉ ra biện pháp nhân hóa trong bài thơ và nêu tác dụng.|“Trăng lon ton theo”, “trăng đứng đợi”, “trăng chạy cùng” (0,5đ); trăng trở thành người bạn nhỏ gần gũi, đáng yêu của bé (0,5đ).
        Em hiểu “cả hai cùng sáng bừng” là thế nào?|Trăng sáng, gương mặt bà hoặc bé cũng rạng rỡ (0,5đ); niềm vui khi bà cháu gặp nhau (0,5đ).
        Bài thơ gợi cho em tình cảm gì với quê hương, gia đình?|Nêu tình cảm chân thành, hợp lí (0,5đ); có gắn với hình ảnh thơ (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) ghi lại cảm xúc của em về bài thơ trên.'],
      ['truyện đồng thoại', '<b>Sẻ Nâu học hát</b><br>Nghe Họa Mi hót, Sẻ Nâu mê quá, bỏ cả kiếm ăn để tập theo. Nó rướn cổ, phồng ngực, nhưng chỉ bật ra tiếng “chích, chích” cụt lủn. Mấy chú Chào Mào cười rộ. Sẻ Nâu xấu hổ trốn trong bụi rậm. Chiều ấy, một con rắn lặng lẽ trườn lên cây. Họa Mi đang say sưa hót, không hay biết. Sẻ Nâu bay vụt ra, kêu “chích, chích” dồn dập. Cả vườn giật mình tung cánh. Đêm xuống, Họa Mi đậu cạnh Sẻ Nâu, nói khẽ: “Hôm nay, tiếng của cậu là tiếng hay nhất vườn.”', `
        Từ nào sau đây là từ láy?|dồn dập|kiếm ăn|bụi rậm|tung cánh
        Sẻ Nâu cứu cả vườn chim bằng cách nào?|Kêu dồn dập để báo động|Lao vào mổ con rắn|Hót hay hơn Họa Mi|Nhờ Chào Mào giúp`, `
        Sự việc nào làm mọi người thay đổi cách nhìn về Sẻ Nâu?|Sẻ Nâu phát hiện con rắn (0,5đ) và kêu báo động cứu cả vườn (0,5đ).
        Vì sao Họa Mi nói tiếng của Sẻ Nâu “là tiếng hay nhất vườn”?|Vì tiếng kêu ấy cứu mạng mọi người (0,5đ), chứa lòng dũng cảm và tình bạn (0,5đ).
        Từ câu chuyện, em nghĩ gì về việc cố bắt chước người khác?|Mỗi người có giá trị riêng, học hỏi nhưng không cần đánh mất mình (0,5đ); lí lẽ hoặc ví dụ (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) kể về một điểm riêng của em mà em thấy đáng quý.'],
    ], [
      ['truyện ngắn', '<b>Đôi ủng xanh</b><br>Trời mưa, sân trường ngập nước. Ai cũng xắn quần, xách dép. Chỉ có Vy đi đôi ủng xanh mới tinh, lội bì bõm giữa sân, thích lắm. Bỗng Vy thấy Hòa đứng mãi trên bậc thềm. Chân Hòa đang băng trắng, bác sĩ dặn không được để ướt. Vy nhìn đôi ủng, nhìn cái băng, rồi ngồi xuống tháo ủng ra. “Cậu đi đi, tớ thích lội chân đất cơ!”. Hôm ấy, Vy về nhà với đôi bàn chân lấm lem. Mẹ định mắng, nhưng nghe Vy kể xong, mẹ lấy khăn lau từng ngón chân cho Vy, thật chậm.', `
        Vì sao Vy cho Hòa mượn ủng?|Vì chân Hòa đang băng, không được ướt|Vì đôi ủng của Vy quá chật, khó đi|Vì cô giáo yêu cầu Vy nhường bạn|Vì Vy muốn khoe ủng mới với Hòa
        Câu nói “tớ thích lội chân đất cơ!” cho thấy điều gì?|Vy khéo léo để bạn không ngại|Vy không thích đôi ủng|Vy muốn nghịch nước bẩn|Vy đang giận bạn`, `
        Tìm hai chi tiết cho thấy Vy rất thích đôi ủng.|“lội bì bõm giữa sân”, “thích lắm”, nhìn đôi ủng trước khi tháo (mỗi chi tiết 0,5đ).
        Chi tiết mẹ “lau từng ngón chân cho Vy, thật chậm” có ý nghĩa gì?|Mẹ xúc động, tự hào về Vy (0,5đ); tình yêu thương được đáp lại bằng yêu thương (0,5đ).
        Theo em, thế nào là giúp đỡ người khác một cách tế nhị?|Giúp mà không làm người nhận xấu hổ, không kể công (0,5đ); có ví dụ (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) kể về một lần em chia sẻ với bạn điều mình yêu thích.'],
      ['thơ lục bát', '<b>Về quê</b><br>Con đường đất nhỏ quanh co<br>Hàng cau đứng đợi, cánh cò bay ngang<br>Lúa reo như sóng dâng vàng<br>Bếp ai khói tỏa, mùa màng ấm no.<br>Xa quê nhớ mấy câu hò<br>Nhớ dòng sông nhỏ, nhớ đò mẹ sang<br>Dẫu đi trăm phố nghìn làng<br>Vẫn thương giọt nắng mênh mang mái nhà.', `
        Tiếng “co” ở dòng đầu hiệp vần với tiếng nào ở dòng thứ hai?|cò|cau|ngang|đợi
        Điệp từ “nhớ” trong bài thơ có tác dụng gì?|Nhấn mạnh nỗi nhớ quê da diết|Làm cho câu thơ ngắn gọn hơn|Tả con đò trôi rất nhanh|Kể tên các loài cây ở quê`, `
        Tìm một hình ảnh so sánh trong bài thơ và nêu tác dụng.|“Lúa reo như sóng dâng vàng” (0,5đ); gợi cánh đồng lúa chín rộng, chuyển động, trù phú (0,5đ).
        Bức tranh quê hương hiện lên qua những hình ảnh nào? Em có nhận xét gì?|Con đường, hàng cau, cánh cò, lúa vàng, khói bếp… (0,5đ); quê hương bình dị, thanh bình, ấm no (0,5đ).
        Hai dòng thơ cuối thể hiện tình cảm gì của người viết?|Dù đi xa, đi nhiều nơi vẫn hướng về mái nhà, quê hương (0,5đ); tình yêu quê bền chặt (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) thể hiện cảm xúc của em về bài thơ lục bát trên.'],
    ], [
      ['truyền thuyết (phỏng theo)', '<b>Đồi Trống Đồng</b><br>Xưa, giặc phương xa kéo đến đông như kiến. Làng ven núi chỉ có vài trăm người. Nàng Mây, con gái ông thợ đúc, đêm nằm mơ thấy một cụ già bảo: “Hãy đúc trống bằng đồng của mọi nhà.” Sáng ra, nhà góp chiếc mâm, nhà góp cái nồi, bà cụ nghèo góp chiếc khuy áo. Trống đúc xong, nàng Mây đánh ba hồi. Tiếng trống vang vào vách núi, dội lại thành muôn ngàn tiếng, giặc tưởng có quân lớn mai phục, giẫm lên nhau mà chạy. Sau trận ấy, chiếc trống hóa thành quả đồi tròn. Đến nay, người ta kể rằng hôm nào gió lớn, đồi vẫn âm vang như tiếng trống.', `
        Chi tiết nào là chi tiết kì ảo?|Chiếc trống hóa thành quả đồi|Mọi nhà góp đồ đồng|Tiếng trống dội vào vách núi|Giặc giẫm lên nhau mà chạy
        Truyện giải thích nguồn gốc của sự vật nào?|Một quả đồi|Một dòng sông|Một nghề dệt|Một lễ hội mùa xuân`, `
        Vì sao cụ già bảo phải đúc trống “bằng đồng của mọi nhà”?|Để tập hợp sức mạnh của cả làng (0,5đ); ai cũng góp phần đánh giặc (0,5đ).
        Chi tiết bà cụ nghèo góp chiếc khuy áo gợi cho em suy nghĩ gì?|Đóng góp nhỏ nhưng hết lòng (0,5đ); lòng yêu nước có ở mọi người, không kể giàu nghèo (0,5đ).
        Câu cuối truyện có tác dụng gì?|Gắn câu chuyện với dấu tích còn lại, làm tăng niềm tin (0,5đ); ca ngợi chiến công còn vang mãi (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) nêu cảm nghĩ của em về sức mạnh đoàn kết trong truyện trên.'],
      ['truyện cổ tích (phỏng theo)', '<b>Cây bầu biết nghe</b><br>Có hai chị em mồ côi sống bên bìa rừng. Người chị ngọt ngào với cả cây cỏ, sáng nào cũng thì thầm với cây bầu: “Lớn nhé!”. Người em thì gắt: “Mau ra quả đi, đồ lười!”. Bầu lắng nghe, rồi ra hai quả. Quả phía chị bổ ra đầy hạt gạo trắng, ăn mãi không vơi. Quả phía em bổ ra chỉ có tiếng gắt gỏng vọng lại. Người em xấu hổ, bật khóc. Từ đó, mỗi sáng cậu tập nói một lời tử tế. Mùa sau, cây bầu ra một quả thật to ở chính giữa, bên trong có gạo và cả tiếng hai chị em cười.', `
        Vật có phép lạ trong truyện là gì?|Cây bầu|Hạt cỏ|Bìa rừng|Con dao bổ bầu
        Truyện mang đặc điểm nào của truyện cổ tích?|Có yếu tố kì ảo, người tốt được đền đáp|Kể về vị vua có thật trong lịch sử|Trình bày số liệu khoa học|Kể chuyện ở tương lai`, `
        Vì sao quả bầu phía người em chỉ có “tiếng gắt gỏng vọng lại”?|Vì cậu chỉ nói lời gắt gỏng (0,5đ); gieo gì gặt nấy (0,5đ).
        Người em đã thay đổi như thế nào? Kết quả ra sao?|Biết xấu hổ, tập nói lời tử tế (0,5đ); được quả bầu to có gạo và tiếng cười (0,5đ).
        Chi tiết quả bầu ở “chính giữa” có tiếng hai chị em cười nói lên điều gì?|Hai chị em hòa thuận, cùng chung hạnh phúc (0,5đ); lời nói tử tế làm gia đình ấm áp (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) bàn về sức mạnh của một lời nói tử tế.'],
      ['truyện cổ tích (phỏng theo)', '<b>Tấm chăn dệt nắng</b><br>Mùa đông năm ấy dài lạ thường. Vua truyền: ai dệt được tấm chăn ấm nhất sẽ được thưởng nửa kho vàng. Người giàu dệt chăn bằng lông chim quý, nặng trĩu. Cô bé Lụa nghèo, chỉ có một nắm sợi thô. Trưa nào cô cũng ra đồng, đưa sợi hứng nắng rồi dệt. Đến ngày thi, cô gặp một bà lão co ro bên đường, liền đắp chăn cho bà. Tấm chăn bỗng tỏa sáng, tuyết quanh đó tan ra. Bà lão biến thành cô tiên. Vua hỏi Lụa muốn thưởng gì, cô đáp: “Xin cho con thêm sợi, để ai cũng có chăn.”', `
        Nhân vật Lụa thuộc kiểu nhân vật nào?|Người nghèo khổ, tốt bụng|Người dũng sĩ diệt yêu quái|Người mang lốt vật|Người giàu có, tham lam
        Tấm chăn của Lụa tỏa sáng khi nào?|Khi cô đắp cho bà lão|Khi cô dâng lên vua|Khi cô dệt xong|Khi mùa xuân đến`, `
        So sánh tấm chăn của người giàu và của Lụa.|Chăn người giàu: lông chim quý, nặng (0,5đ); chăn Lụa: sợi thô, dệt cùng nắng và tấm lòng (0,5đ).
        Lời đáp của Lụa với vua cho thấy cô là người thế nào?|Không tham của, nghĩ cho mọi người (0,5đ); nhân hậu, vị tha (0,5đ).
        Theo em, điều gì làm nên “tấm chăn ấm nhất”?|Tình thương, sự sẻ chia (0,5đ); giải thích bằng chi tiết trong truyện (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) đóng vai cô bé Lụa kể lại lúc gặp bà lão bên đường.'],
    ], [
      ['văn bản nghị luận', '<b>Lời xin lỗi không làm ta nhỏ đi</b><br>Nhiều bạn ngại nói xin lỗi vì sợ bị coi là thua. Tôi nghĩ ngược lại. Trước hết, xin lỗi cho thấy ta đủ can đảm nhìn vào cái sai của mình. Người nhút nhát thường tìm cách đổ lỗi. Hơn nữa, một lời xin lỗi đúng lúc có thể giữ lại một tình bạn. Lớp tôi từng có hai bạn giận nhau cả tháng chỉ vì một quyển truyện rách, đến khi một bạn nói “tớ xin lỗi”, cả hai lại cười. Tất nhiên, xin lỗi phải đi cùng sửa lỗi. Nếu không, lời nói ấy chỉ như tờ giấy gói đẹp mà bên trong trống rỗng.', `
        Ý kiến chính của người viết là gì?|Xin lỗi là việc làm can đảm, cần thiết|Xin lỗi là chịu thua người khác|Chỉ người lớn mới cần xin lỗi|Không nên giận nhau quá một tháng
        Câu chuyện hai bạn giận nhau được dùng làm gì?|Bằng chứng|Ý kiến chính|Lời kết bài|Câu hỏi mở đầu`, `
        Người viết đưa ra những lí lẽ nào?|Xin lỗi cho thấy sự can đảm (0,5đ); xin lỗi giữ được tình bạn (0,5đ).
        Hình ảnh “tờ giấy gói đẹp mà bên trong trống rỗng” có ý nghĩa gì?|Lời xin lỗi suông, không kèm sửa lỗi (0,5đ); nhắc ta phải thành thật và hành động (0,5đ).
        Em có đồng ý rằng “xin lỗi phải đi cùng sửa lỗi” không? Vì sao?|Nêu rõ ý kiến (0,25đ); lí lẽ hợp lí và ví dụ (0,75đ).`, 'Viết đoạn văn (khoảng 8–10 câu) trình bày ý kiến của em về việc biết nói lời cảm ơn.'],
      ['văn bản thông tin', '<b>Những người thợ thụ phấn tí hon</b><br>Mỗi ngày, một con ong mật có thể ghé thăm hàng trăm bông hoa. Khi hút mật, phấn hoa dính vào lớp lông trên mình ong, rồi rơi sang bông hoa khác. Nhờ vậy, hoa được thụ phấn và kết quả.<br><b>Vì sao ong đang giảm?</b> Đất hoang có hoa dại ngày càng ít. Thuốc trừ sâu dùng sai cách làm ong chết hoặc lạc đường về tổ.<br><b>Chúng ta có thể làm gì?</b> Trồng thêm hoa ở ban công, sân trường; không phá tổ ong khi không cần thiết; đặt đĩa nước nông có vài viên sỏi cho ong đậu uống.', `
        Các đề mục in đậm trong văn bản có tác dụng gì?|Giúp người đọc nắm nhanh từng ý|Làm văn bản dài hơn|Thể hiện cảm xúc của ong|Kể câu chuyện theo thời gian
        Hoa được thụ phấn nhờ đâu?|Ong mang phấn từ hoa này sang hoa khác|Ong mang nước từ suối về tưới cho hoa|Ong ăn hết phấn hoa thừa trên cánh|Hoa tự nghiêng lại gần nhau`, `
        Nêu hai nguyên nhân khiến ong giảm được nói đến trong văn bản.|Ít hoa dại (0,5đ); dùng thuốc trừ sâu sai cách (0,5đ).
        Vì sao đĩa nước cho ong cần có vài viên sỏi?|Để ong có chỗ đậu, không bị ngã xuống nước (0,5đ); cho thấy việc giúp ong cần hiểu nhu cầu của chúng (0,5đ).
        Em có thể làm gì để bảo vệ ong và các loài côn trùng có ích?|Nêu ít nhất hai việc làm phù hợp với học sinh (mỗi việc 0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) bàn về trách nhiệm của học sinh với các loài vật quanh mình.'],
    ]],
    7: [[
      ['thơ bốn chữ', '<b>Mưa rào</b><br>Mây đen kéo lại<br>Gió giật tàu cau<br>Mưa rơi xối xả<br>Đàn gà chạy mau.<br><br>Ếch mừng gõ trống<br>Cóc nhảy ra sân<br>Lá khoai xòe rộng<br>Hứng hạt mưa ngần.<br><br>Mưa qua đồng cạn<br>Đất khẽ trở mình<br>Mai ra lúa dậy<br>Đón ánh bình minh.', `
        Hai tiếng nào hiệp vần với nhau trong khổ thơ đầu?|cau – mau|lại – xả|đen – giật|gió – gà
        Dòng thơ nào sử dụng biện pháp nhân hóa?|Đất khẽ trở mình|Mưa rơi xối xả|Đàn gà chạy mau|Mưa qua đồng cạn`, `
        Các động từ mạnh ở khổ đầu gợi cơn mưa như thế nào?|“kéo”, “giật”, “rơi xối xả” (0,5đ); cơn mưa đến nhanh, mạnh, dữ dội (0,5đ).
        Nêu tác dụng của biện pháp nhân hóa trong khổ thơ thứ hai.|“Ếch mừng gõ trống”, lá khoai “xòe rộng / hứng” (0,5đ); cảnh vật vui tươi, sống động đón mưa (0,5đ).
        Khổ cuối gợi cho em cảm nhận gì về ý nghĩa của cơn mưa?|Mưa hồi sinh đất và lúa, đem hi vọng (0,5đ); lời văn có cảm xúc (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) ghi lại cảm xúc của em sau khi đọc bài thơ trên.'],
      ['truyện ngắn', '<b>Hộp bút cũ</b><br>Sinh nhật tôi, cả lớp tặng quà gói giấy bóng loáng. Đến lượt Đạt, nó chìa ra một hộp bút gỗ, nét khắc còn vụng: hai đứa trẻ thả diều. Có đứa thì thầm: “Hộp cũ”. Tôi đỏ mặt, nhét vội vào ngăn bàn. Tối, mở hộp ra, tôi thấy mẩu giấy: “Gỗ này là chân chiếc ghế ngày trước bọn mình hay ngồi ở nhà tớ. Ghế gãy rồi, tớ giữ lại một đoạn.” Tôi ngồi lặng. Chiếc ghế ấy, hai mùa hè, hai đứa đã chen nhau đọc chung một quyển truyện. Sáng hôm sau, tôi đặt hộp bút lên giữa mặt bàn.', `
        Người kể chuyện là ai?|Nhân vật “tôi”|Bạn Đạt|Một người giấu mình|Cô giáo chủ nhiệm
        Vì sao “tôi” nhét vội hộp bút vào ngăn bàn?|Vì xấu hổ trước lời thì thầm|Vì sợ làm hỏng món quà|Vì cô giáo vào lớp|Vì muốn giữ bí mật cho Đạt`, `
        Món quà của Đạt đặc biệt ở điểm nào?|Tự làm từ chân ghế cũ (0,5đ), lưu giữ kỉ niệm chung của hai bạn (0,5đ).
        Hành động đặt hộp bút “lên giữa mặt bàn” cho thấy điều gì?|“Tôi” đã hiểu, trân trọng tình bạn (0,5đ); vượt qua sự xấu hổ, dám thể hiện (0,5đ).
        Theo em, giá trị của một món quà nằm ở đâu?|Ở tấm lòng, kỉ niệm, không ở giá tiền (0,5đ); lí lẽ hoặc ví dụ (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) nêu cảm nhận của em về nhân vật Đạt.'],
    ], [
      ['tùy bút', '<b>Chợ nổi buổi sớm</b><br>Sông còn ngái ngủ mà chợ đã thức. Ghe lớn ghe nhỏ chen nhau, mũi ghe nào cũng dựng một cây sào treo thứ mình bán: trái khóm, củ khoai, chùm bí. Người ta chẳng cần rao, cứ nhìn sào mà ghé. Tô hủ tiếu chuyền tay từ ghe này sang ghe kia, nước lèo sóng sánh mà không đổ một giọt. Tôi ngồi giữa mùi trái chín, mùi khói máy, mùi phù sa, thấy lòng mình cũng dập dềnh. Ở đây, người ta sống trên nước, buôn bán trên nước, và thương nhau cũng rộng như nước.', `
        Người bán ở chợ nổi quảng cáo hàng bằng cách nào?|Treo hàng lên cây sào|Rao thật to|Phát tờ rơi|Dán biển lên bờ
        Câu “Sông còn ngái ngủ mà chợ đã thức” dùng biện pháp gì?|Nhân hóa|So sánh|Nói quá|Điệp ngữ`, `
        Tác giả cảm nhận chợ nổi bằng những giác quan nào? Nêu dẫn chứng.|Thị giác: ghe, sào treo hàng, tô hủ tiếu (0,5đ); khứu giác: mùi trái chín, khói máy, phù sa (0,5đ).
        Em hiểu “thương nhau cũng rộng như nước” là thế nào?|Tình người hào phóng, chan hòa (0,5đ); con người gắn bó, mang nét rộng rãi của sông nước (0,5đ).
        Đoạn văn thể hiện tình cảm gì của người viết?|Yêu mến, gắn bó, trân trọng nếp sống vùng sông nước (0,5đ); dẫn chứng từ ngữ (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) nêu cảm nghĩ về một nét sinh hoạt đẹp ở quê em.'],
      ['truyện ngắn', '<b>Quán nước đầu ngõ</b><br>Quán bà Tư chỉ có một ấm chè xanh và mấy cái ghế thấp. Có người đàn ông chiều nào cũng ghé, uống một chén rồi để tiền dưới đáy chén. Một hôm ông không để tiền, chỉ cúi mặt đi nhanh. Đứa cháu kêu: “Bà ơi, ông ấy quên trả!”. Bà Tư lắc đầu: “Ông ấy không quên đâu cháu.” Từ hôm đó, chiều nào bà cũng rót sẵn một chén, thêm miếng bánh đậu. Ba tháng sau, ông trở lại, đặt xuống bàn một gói nhỏ: “Tôi xin được việc rồi, bà ạ.” Bà mở gói: một ấm chè mới.', `
        Vì sao bà Tư nói “Ông ấy không quên đâu cháu”?|Vì bà hiểu ông đang gặp khó khăn|Vì ông đã trả từ trước|Vì bà không biết tính tiền|Vì ông là họ hàng của bà
        Truyện được kể theo ngôi nào?|Ngôi thứ ba|Ngôi thứ nhất, do đứa cháu kể|Ngôi thứ nhất, do bà Tư kể|Ngôi thứ hai`, `
        Tìm hai việc làm cho thấy tấm lòng của bà Tư.|Không đòi tiền, rót sẵn chén nước mỗi chiều, thêm miếng bánh (mỗi ý 0,5đ).
        Chi tiết “cúi mặt đi nhanh” cho em biết gì về người đàn ông?|Ông ngại ngùng, xấu hổ vì không có tiền (0,5đ); ông có lòng tự trọng (0,5đ).
        Ý nghĩa của món quà cuối truyện là gì?|Lòng biết ơn của người được giúp (0,5đ); lòng tốt lặng lẽ sẽ được đáp lại (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) phân tích đặc điểm nhân vật bà Tư.'],
      ['tản văn', '<b>Tiếng chổi đêm</b><br>Phố ngủ, tiếng chổi mới bắt đầu. Xoẹt… xoẹt… đều như nhịp thở. Hồi nhỏ, tôi tưởng đó là tiếng của lá tự gom mình lại. Lớn lên, tôi mới biết sau mỗi tiếng chổi là một tấm lưng, một chiếc áo phản quang, một người mẹ có thể đang nhớ con ngủ một mình. Sáng ra, phố sạch bong, chẳng ai hỏi vì sao. Có những công việc tốt đẹp đến mức người ta quên mất rằng nó đã được làm. Từ dạo ấy, ăn xong que kem, tôi cứ cầm mãi cái que, đi tìm cho được thùng rác.', `
        Âm thanh nào gợi cảm hứng cho người viết?|Tiếng chổi quét đường ban đêm|Tiếng lá rơi trong vườn|Tiếng xe chạy buổi sáng|Tiếng trẻ con gọi mẹ
        Từ “xoẹt… xoẹt…” là loại từ gì?|Từ tượng thanh|Từ tượng hình|Từ ghép|Từ Hán Việt`, `
        Nhận thức của “tôi” về tiếng chổi thay đổi thế nào từ nhỏ đến lớn?|Nhỏ: tưởng tiếng lá tự gom (0,5đ); lớn: hiểu nỗi vất vả của người lao công (0,5đ).
        Em hiểu thế nào về câu “Có những công việc tốt đẹp đến mức người ta quên mất rằng nó đã được làm”?|Công việc thầm lặng, làm tốt nên ít ai để ý (0,5đ); nhắc ta biết ơn người lao động (0,5đ).
        Hành động “cầm mãi cái que, đi tìm cho được thùng rác” có ý nghĩa gì?|Lòng biết ơn thể hiện bằng việc làm cụ thể (0,5đ); liên hệ bản thân (0,5đ).`, 'Viết đoạn văn biểu cảm (khoảng 150 chữ) về một người lao động thầm lặng mà em biết.'],
    ], [
      ['truyện ngụ ngôn', '<b>Quạ và tấm gương</b><br>Quạ nhặt được một mảnh gương. Nó soi vào, thấy một con chim đen thui, liền kêu ầm: “Gương này hỏng rồi, bôi nhọ ta!”. Nó mang gương đi hỏi Công. Công soi, thấy bộ lông rực rỡ của mình. Nó hỏi Cú. Cú soi, thấy đôi mắt tròn xoe. Ai cũng bảo gương tốt. Quạ vẫn cãi, rồi ném gương xuống suối. Từ đó, mỗi lần ra suối uống nước, Quạ lại thấy con chim đen ấy nhìn mình. Nó chỉ còn cách nhắm mắt mà uống, và sặc nước hoài.', `
        Vì sao Quạ cho rằng gương hỏng?|Vì không chịu nhận hình ảnh thật|Vì mảnh gương đã bị vỡ đôi|Vì Công bảo gương bị hỏng|Vì mảnh gương quá nhỏ
        Mảnh gương trong truyện tượng trưng cho điều gì?|Sự thật về bản thân|Của cải quý giá|Vẻ đẹp của Công|Sức mạnh của dòng suối`, `
        Tóm tắt những việc Quạ đã làm với mảnh gương.|Soi, chê gương hỏng, mang đi hỏi (0,5đ); không tin, ném xuống suối (0,5đ).
        Chi tiết Quạ “nhắm mắt mà uống, và sặc nước hoài” có ý nghĩa gì?|Trốn tránh sự thật thì chỉ tự làm khổ mình (0,5đ); sự thật vẫn ở đó (0,5đ).
        Bài học em rút ra khi nhận được lời góp ý là gì?|Bình tĩnh lắng nghe, xem lại mình (0,5đ); ví dụ hoặc cách làm (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) bày tỏ ý kiến về câu tục ngữ “Thuốc đắng dã tật, sự thật mất lòng”.'],
      ['truyện khoa học viễn tưởng', '<b>Tin nhắn từ trạm Hải Đăng</b><br>Năm 2150, trạm Hải Đăng nằm dưới đáy biển sâu bốn nghìn mét. Minh, mười ba tuổi, theo mẹ xuống đó nghỉ hè. Đêm thứ ba, máy thu bắt được một chuỗi âm thanh lạ, lặp lại đều đặn. Rô-bốt Sò phân tích: “Không phải tàu ngầm. Có thể là cá voi đang gọi.” Minh thử phát lại đúng chuỗi ấy. Im lặng. Rồi ngoài cửa kính, một bóng đen khổng lồ hiện ra, đôi mắt hiền như hai chiếc đèn mờ. Vây nó vướng một tấm lưới cũ. Minh ấn nút điều khiển cánh tay máy, tay run run. Lưới đứt. Cá voi lượn một vòng quanh trạm, rồi để lại một âm thanh mới, ngắn và ấm.', `
        Yếu tố nào cho thấy đây là truyện khoa học viễn tưởng?|Trạm dưới đáy biển năm 2150|Nhân vật chính mười ba tuổi|Cảnh nghỉ hè cùng với mẹ|Con cá voi có đôi mắt hiền
        Chuỗi âm thanh lạ là gì?|Tiếng cá voi kêu cứu|Tiếng tàu ngầm hỏng máy|Tiếng rô-bốt Sò|Tiếng sóng trên mặt biển`, `
        Minh đã làm những gì để giúp cá voi?|Phát lại chuỗi âm thanh (0,5đ); điều khiển cánh tay máy cắt lưới (0,5đ).
        Chi tiết “tấm lưới cũ” gợi suy nghĩ gì về tác động của con người đến đại dương?|Rác, lưới bỏ lại làm hại sinh vật biển (0,5đ); con người cần có trách nhiệm (0,5đ).
        Theo em, “âm thanh mới, ngắn và ấm” là gì? Vì sao em nghĩ vậy?|Lời cảm ơn, lời chào của cá voi (0,5đ); giải thích hợp lí (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) tưởng tượng một phát minh có thể giúp bảo vệ đại dương.'],
      ['truyện khoa học viễn tưởng', '<b>Máy dịch tiếng cây</b><br>Ông ngoại chế ra một chiếc tai nghe có thể dịch tín hiệu của cây thành lời. Hôm đầu tiên, tôi áp nó vào cây bàng trước ngõ. “Khát”, cây nói. Tôi tưới. Hôm sau: “Đau”. Tôi tìm mãi mới thấy chiếc đinh treo biển quảng cáo cắm sâu vào thân. Tôi nhổ nó ra. Hôm thứ ba, xe đến định chặt bàng để mở chỗ gửi xe. Tôi đeo tai nghe lên đầu bác tổ trưởng. Bác đứng im rất lâu, mặt tái đi. Rồi bác vẫy tay cho xe quay lại. Tôi hỏi cây đã nói gì. Bác chỉ đáp: “Nó gọi tên bác. Hồi bé, bác từng trèo lên nó tránh lụt.”', `
        Phát minh trong truyện là gì?|Tai nghe dịch tín hiệu của cây|Máy tưới cây tự động|Rô-bốt trồng cây|Kính nhìn xuyên thân cây
        Vì sao bác tổ trưởng cho xe quay lại?|Vì nhớ ra cây từng cứu mình|Vì xe bị hỏng|Vì ông ngoại ra lệnh|Vì đã đủ chỗ gửi xe`, `
        Cây bàng đã “nói” những điều gì trong ba ngày?|“Khát”, “Đau” (0,5đ); gọi tên bác tổ trưởng (0,5đ).
        Chiếc đinh treo biển quảng cáo cho thấy điều gì trong cách con người đối xử với cây?|Vô ý, coi cây là đồ vật (0,5đ); cây cũng bị tổn thương (0,5đ).
        Nếu có chiếc tai nghe ấy, em muốn nghe điều gì từ cây ở sân trường?|Nêu điều muốn nghe (0,5đ); lí do có ý nghĩa (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) bày tỏ suy nghĩ về việc bảo vệ cây xanh nơi em sống.'],
    ], [
      ['văn bản nghị luận', '<b>Thất bại là một người thầy khó tính</b><br>Có người coi thất bại là dấu chấm hết. Tôi cho rằng nó là một người thầy, chỉ có điều hơi khó tính. Thứ nhất, thất bại chỉ ra đúng chỗ ta còn yếu, điều mà lời khen thường bỏ qua. Một bài kiểm tra kém cho biết phần nào cần học lại. Thứ hai, nó rèn sức bền. Đứa trẻ tập xe ngã vài lần mới biết giữ thăng bằng, chẳng ai đi vững ngay từ lần đầu. Dĩ nhiên, thất bại chỉ dạy được người chịu học. Nếu ngã mà chỉ ngồi khóc, bài học sẽ trôi đi mất.', `
        Quan niệm mà người viết phản đối là gì?|Thất bại là dấu chấm hết|Thất bại rèn sức bền|Thất bại chỉ ra chỗ yếu|Lời khen có thể bỏ qua chỗ sai
        Từ ngữ nào giúp liên kết các lí lẽ trong đoạn văn?|Thứ nhất, Thứ hai|bài kiểm tra, xe|khó tính, khó khăn|ngã, khóc`, `
        Xác định hai bằng chứng người viết dùng.|Bài kiểm tra kém (0,5đ); đứa trẻ tập xe (0,5đ).
        Vì sao người viết gọi thất bại là “người thầy khó tính”?|Vì nó dạy ta nhiều điều (0,5đ) nhưng gây buồn, đau, đòi hỏi cố gắng (0,5đ).
        Em có đồng ý rằng “thất bại chỉ dạy được người chịu học” không? Vì sao?|Nêu ý kiến (0,25đ); lí lẽ và ví dụ thuyết phục (0,75đ).`, 'Viết đoạn văn (khoảng 150 chữ) kể ngắn gọn một lần em chưa thành công và điều em học được.'],
      ['văn bản thông tin', '<b>Cách làm đèn ông sao</b><br><b>Chuẩn bị:</b> 10 nan tre bằng nhau, 5 nan ngắn để chống, dây buộc, giấy bóng kính, hồ dán.<br><b>Bước 1.</b> Xếp 5 nan thành hình ngôi sao năm cánh, buộc chặt các điểm giao nhau. Làm hai ngôi sao như thế.<br><b>Bước 2.</b> Đặt hai ngôi sao chồng lên nhau, buộc năm đỉnh. Chèn 5 nan ngắn vào các góc bên trong để thân đèn phồng lên.<br><b>Bước 3.</b> Phết hồ, dán giấy bóng kính cho căng.<br><b>Bước 4.</b> Buộc quai và gắn đèn pin nhỏ ở giữa.<br><b>Lưu ý:</b> nên dùng đèn pin thay nến; khi vót tre cần có người lớn giúp.', `
        Thông tin trong văn bản được trình bày theo trật tự nào?|Trình tự các bước thực hiện|Quan trọng nhất đến ít quan trọng|Nguyên nhân đến kết quả|Từ xưa đến nay
        Năm nan ngắn dùng để làm gì?|Chống cho thân đèn phồng|Làm quai xách phía trên|Trang trí mặt bên ngoài|Giữ chặt chiếc đèn pin`, `
        Vì sao văn bản khuyên dùng đèn pin thay nến?|Giấy, tre dễ cháy (0,5đ); đảm bảo an toàn cho trẻ em (0,5đ).
        Phần “Chuẩn bị” và “Lưu ý” có vai trò gì trong văn bản hướng dẫn?|Chuẩn bị: có đủ vật liệu trước khi làm (0,5đ); lưu ý: tránh sai sót, giữ an toàn (0,5đ).
        Theo em, tự làm một chiếc đèn có ý nghĩa gì so với mua sẵn?|Rèn khéo léo, gắn kết, giữ nét truyền thống (0,5đ); giải thích hợp lí (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) giới thiệu cách làm một món đồ chơi hoặc món ăn đơn giản.'],
    ]],
    8: [[
      ['truyện lịch sử (hư cấu)', '<b>Cô gái gánh rơm</b><br>Đồn giặc đóng ngay đầu làng. Mỗi sáng, cô Thơm gánh rơm đi qua, bọn lính gác xọc giáo vào gánh rồi mới cho đi. Hôm ấy, trong gánh rơm bên trái có bức mật thư giấu trong ống tre. Mũi giáo xọc xuống, chạm ống tre kêu cạch. Tên lính nheo mắt. Thơm vẫn cười, nhấc ống tre ra, ngửa cổ tu một hơi: “Nước vối đấy, quan uống không?”. Tên lính xua tay. Đi khuất đồi, chân cô mới khuỵu xuống. Trong ống tre có hai ngăn, nước vối ở trên, mật thư ở dưới. Đêm đó, lửa hiệu của nghĩa quân cháy sáng ba ngọn đồi.', `
        Bối cảnh của câu chuyện là gì?|Thời giặc chiếm đóng làng|Một phiên chợ ngày Tết|Mùa gặt thời hiện đại|Một cuộc thi gánh rơm
        Cô Thơm vượt qua vòng gác nhờ điều gì?|Sự bình tĩnh, nhanh trí|Được lính gác quen biết|Có nghĩa quân đi cùng|Đi đường vòng qua đồi`, `
        Chi tiết “đi khuất đồi, chân cô mới khuỵu xuống” cho thấy điều gì?|Cô rất sợ và căng thẳng (0,5đ) nhưng đã nén lại vì nhiệm vụ (0,5đ).
        Nhận xét cách xây dựng tình huống truyện.|Tình huống gay cấn khi giáo chạm ống tre (0,5đ); làm nổi bật phẩm chất nhân vật, cuốn hút người đọc (0,5đ).
        Hình ảnh “lửa hiệu cháy sáng ba ngọn đồi” có ý nghĩa gì?|Nhiệm vụ thành công, nghĩa quân hành động (0,5đ); niềm tin, sức mạnh của nhân dân (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật cô Thơm trong đoạn trích.'],
      ['thơ thất ngôn tứ tuyệt', '<b>Đêm mưa</b><br>Canh dài tí tách giọt mưa rơi<br>Ngọn nến lung linh bóng nhớ người<br>Phố cũ bao năm chưa trở lại<br>Quê nhà trắng xóa nửa vùng trời.', `
        Bài thơ gieo vần ở những tiếng nào?|rơi – người – trời|dài – linh – năm|mưa – nhớ – trở|rơi – lại – trời
        Bài thơ viết theo luật bằng hay luật trắc? Dựa vào đâu?|Luật bằng, vì tiếng thứ hai “dài” là thanh bằng|Luật trắc, vì tiếng thứ hai “dài” là thanh trắc|Luật trắc, vì tiếng cuối “rơi” là thanh bằng|Luật bằng, vì tiếng đầu câu cuối là “Quê”`, `
        Tìm từ tượng thanh, từ tượng hình trong bài thơ và nêu tác dụng.|“tí tách” (tượng thanh), “lung linh” (tượng hình) (0,5đ); gợi đêm mưa vắng, ánh nến chập chờn, lòng người thao thức (0,5đ).
        Cảnh đêm mưa góp phần thể hiện tâm trạng gì?|Cô đơn, nhớ quê, nhớ người (0,5đ); tả cảnh để gợi tình (0,5đ).
        Em cảm nhận thế nào về câu thơ cuối?|Hình dung quê nhà chìm trong mưa trắng (0,5đ); nỗi nhớ mênh mang, day dứt (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) nêu cảm nhận của em về nỗi nhớ quê trong bài thơ trên.'],
    ], [
      ['thơ trào phúng', '<b>Vịnh kẻ khoe của</b><br>Mới sắm xe sang đỗ giữa nhà<br>Khoe giày khoe áo khắp gần xa<br>Hỏi rằng cuốn sách nào hay nhất<br>Gãi tóc cười trừ: “Đợi hỏi cha”.', `
        Đối tượng bị phê phán trong bài thơ là ai?|Kẻ khoe giàu mà ít hiểu biết|Người cha nghiêm khắc|Người bán sách|Người nghèo không có xe
        Điệp từ “khoe” có tác dụng gì?|Nhấn mạnh thói phô trương|Thể hiện sự ngưỡng mộ|Tả vẻ đẹp chiếc áo|Làm chậm nhịp thơ`, `
        Chỉ ra mâu thuẫn gây cười trong bài thơ.|Bên ngoài giàu sang, phô trương (0,5đ) – bên trong trống rỗng, không biết một cuốn sách (0,5đ).
        Tiếng cười trong bài thơ thuộc giọng điệu nào? Dựa vào đâu?|Châm biếm, mỉa mai nhẹ nhàng (0,5đ); chi tiết “gãi tóc cười trừ”, lời đáp ngây ngô (0,5đ).
        Bài thơ gợi cho em suy nghĩ gì về cách khẳng định giá trị bản thân?|Bằng hiểu biết, nhân cách, việc làm (0,5đ); liên hệ (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) bàn về thói khoe khoang trên mạng xã hội.'],
      ['hài kịch', '<b>Ông Sành Điệu</b><br><i>(Phòng khách nhà ông Phát. Ông Phát mặc vest, đi dép lê.)</i><br>ÔNG PHÁT: Bức tranh này tôi mua ba mươi triệu. Họa sĩ nước ngoài đấy!<br>CHỊ BÌNH <i>(ngắm nghía)</i>: Đẹp thật. Nhưng sao con thuyền lại nằm trên mây ạ?<br>ÔNG PHÁT <i>(vuốt cằm)</i>: Người không sành mới hỏi thế. Đó là… trường phái bay bổng.<br>BÉ NA <i>(chạy vào)</i>: Bố ơi, hôm qua con lau nhà, con treo ngược tranh đấy ạ!<br>ÔNG PHÁT <i>(lúng túng)</i>: Ờ thì… treo ngược mới đúng ý họa sĩ!<br><i>(Chị Bình quay đi, vai rung lên.)</i>', `
        Các dòng chữ in nghiêng trong ngoặc là gì?|Chỉ dẫn sân khấu|Lời độc thoại|Lời người dẫn truyện cổ tích|Lời thoại của khán giả
        Thói xấu nào của ông Phát bị phê phán?|Dốt mà ra vẻ hiểu biết|Keo kiệt với hàng xóm|Lười dọn dẹp nhà cửa|Hay quát mắng con cái`, `
        Tình huống nào làm bật lên tiếng cười?|Tranh bị treo ngược (0,5đ) mà ông Phát vẫn giảng giải như chuyên gia (0,5đ).
        Chi tiết “mặc vest, đi dép lê” góp phần khắc họa nhân vật thế nào?|Trang phục không hợp nhau (0,5đ); cho thấy vẻ sang trọng nửa vời, học đòi (0,5đ).
        Nếu là ông Phát, em sẽ trả lời chị Bình thế nào? Vì sao?|Thừa nhận mình chưa hiểu, cùng tìm hiểu (0,5đ); trung thực giúp học được thêm (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) bàn về ý nghĩa của việc dám nói “tôi không biết”.'],
      ['truyện cười', '<b>Người chỉ đường</b><br>Có anh nọ mới ra tỉnh được một hôm đã thích làm ra vẻ thông thạo. Một ông khách hỏi: “Bến xe đi lối nào hả anh?”. Anh đáp ngay: “Thẳng, rẽ trái, rẽ phải, lại rẽ trái!”. Ông khách cảm ơn rồi đi. Nửa giờ sau, ông quay lại, mồ hôi nhễ nhại: “Anh ơi, tôi đi đúng lời anh thì lại về đúng chỗ này.” Anh kia gật gù: “Thế là tốt rồi! Tôi cũng đang định thử xem đường ấy dẫn đi đâu.”', `
        Tiếng cười trong truyện bật ra chủ yếu nhờ đâu?|Lời đáp bất ngờ ở cuối truyện|Trang phục của ông khách|Cảnh bến xe đông đúc|Giọng kể buồn rầu
        Truyện phê phán thói xấu nào?|Không biết mà nói như biết|Đi đâu cũng chậm trễ|Hay hỏi những điều thừa|Tiết kiệm đến mức keo kiệt`, `
        Thủ pháp nào tạo nên tiếng cười trong lời nói của anh chỉ đường?|Tạo mâu thuẫn giữa vẻ thông thạo và sự thật không biết (0,5đ); câu trả lời phi lí mà tự nhiên (0,5đ).
        Hậu quả của việc chỉ bừa là gì?|Ông khách mất công, mệt mỏi (0,5đ); người chỉ mất uy tín, trở thành trò cười (0,5đ).
        Khi được hỏi điều mình không rõ, em nên ứng xử ra sao?|Nói thật là không rõ, giúp tìm người biết (0,5đ); lí giải (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) bàn về trách nhiệm với lời nói của mình.'],
    ], [
      ['truyện ngắn', '<b>Ca trực đêm cuối năm</b><br>Còn hai tiếng nữa là giao thừa. Trạm khí tượng trên núi chỉ có anh Lâm và cái lò sưởi điện chập chờn. Đúng giờ, anh khoác áo ra ngoài đọc nhiệt kế, ghi con số vào sổ, rồi gửi về trung tâm. Gió quất rát mặt. Một mình trên đỉnh núi, anh chúc Tết cột đo gió, chúc Tết con chó vàng. Điện thoại rung, giọng mẹ run run: “Ngoài khơi bão gần bờ, nhờ có bản tin sớm mà tàu chú Ba quay về kịp rồi con ạ.” Anh Lâm nhìn cuốn sổ, nhìn những con số nhỏ li ti của mình. Lần đầu tiên, anh thấy chúng giống như những ngọn đèn.', `
        Công việc của anh Lâm là gì?|Đo và báo số liệu thời tiết|Canh giữ rừng|Lái tàu đánh cá|Sửa chữa điện trên núi
        Câu cuối đoạn trích sử dụng biện pháp tu từ nào?|So sánh|Nói giảm nói tránh|Chơi chữ|Nói quá`, `
        Những chi tiết nào cho thấy hoàn cảnh làm việc khó khăn của anh Lâm?|Một mình trên núi đêm cuối năm, lò sưởi chập chờn, gió quất rát mặt (từ hai chi tiết: 1đ).
        Chi tiết anh “chúc Tết cột đo gió, chúc Tết con chó vàng” gợi cho em cảm nhận gì?|Nỗi cô đơn (0,5đ) nhưng lạc quan, yêu đời (0,5đ).
        Vì sao anh thấy những con số “giống như những ngọn đèn”?|Vì chúng dẫn đường, cứu người (0,5đ); anh nhận ra ý nghĩa công việc thầm lặng (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật anh Lâm trong đoạn trích.'],
      ['thơ tự do', '<b>Cha và biển</b><br>Cha đi biển từ khi tôi chưa biết đếm<br>mỗi chuyến về, cha đặt vào tay tôi một vỏ ốc.<br>Tôi áp tai nghe,<br>tưởng biển chỉ bé bằng lòng bàn tay.<br><br>Lớn lên, tôi ra khơi cùng cha,<br>mới biết biển rộng đến mức<br>người ta phải mang theo cả nỗi nhớ<br>để khỏi lạc đường về.', `
        Dấu hiệu nào cho thấy đây là thơ tự do?|Số tiếng ở các dòng khác nhau|Mỗi dòng có đúng năm tiếng|Có các cặp câu sáu tám|Mỗi khổ bốn dòng bảy tiếng
        Vỏ ốc cha mang về gắn với điều gì?|Tình thương của cha dành cho con|Món hàng cha mang về để bán|Lời răn đe con không ra biển|Nỗi sợ của con trước biển cả`, `
        Cách nhìn của “tôi” về biển thay đổi như thế nào?|Lúc nhỏ: biển bé bằng lòng bàn tay (0,5đ); lớn lên: biển rộng, đầy nhọc nhằn, xa cách (0,5đ).
        Em hiểu “mang theo cả nỗi nhớ để khỏi lạc đường về” như thế nào?|Tình cảm gia đình là điểm tựa, dẫn lối người đi biển (0,5đ); ca ngợi tình thương, sự gắn bó (0,5đ).
        Bài thơ giúp em hiểu thêm điều gì về người cha?|Lặng lẽ hi sinh, yêu con bằng việc làm nhỏ (0,5đ); liên hệ (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) ghi lại cảm nghĩ của em về bài thơ tự do trên.'],
    ], [
      ['văn bản thông tin', '<b>Vì sao lá cây đổi màu?</b><br>Suốt mùa ấm, lá có màu xanh vì chứa nhiều chất diệp lục, chất giúp cây dùng ánh sáng để tạo ra chất dinh dưỡng. Khi trời lạnh dần và ngày ngắn lại, nhiều loài cây ngừng tạo diệp lục mới. Diệp lục cũ bị phân hủy, màu xanh nhạt đi. Lúc ấy, những sắc tố vàng, cam vốn đã có sẵn trong lá mới lộ ra. Ở một số loài, lá còn tạo thêm sắc tố đỏ. Sau cùng, một lớp tế bào hình thành ở cuống khiến lá rụng, giúp cây tiết kiệm nước và năng lượng qua mùa lạnh.', `
        Hiện tượng được giải thích trong văn bản là gì?|Lá cây đổi màu và rụng|Cây ra hoa vào mùa xuân|Mưa axit làm hại lá|Cây lớn lên nhờ đất
        Thông tin được triển khai chủ yếu theo cách nào?|Quan hệ nguyên nhân – kết quả|So sánh hai loài cây|Liệt kê các địa điểm|Theo mức độ nổi tiếng`, `
        Vì sao màu vàng, cam chỉ hiện rõ khi trời lạnh?|Chúng có sẵn nhưng bị diệp lục che (0,5đ); khi diệp lục phân hủy thì lộ ra (0,5đ).
        Việc rụng lá có lợi gì cho cây?|Tiết kiệm nước, năng lượng (0,5đ); giúp cây sống qua mùa lạnh (0,5đ).
        Cách trình bày của văn bản có giúp em dễ hiểu không? Vì sao?|Nhận xét (0,25đ); chỉ ra trình tự rõ ràng, từ ngữ giải thích thuật ngữ “diệp lục” (0,75đ).`, 'Viết đoạn văn (khoảng 200 chữ) giải thích một hiện tượng tự nhiên đơn giản mà em biết.'],
      ['văn bản nghị luận', '<b>Hãy cho phép mình đọc chậm</b><br>Ngày nay, người ta tự hào vì đọc được nhiều: năm mươi cuốn một năm, một trăm bài mỗi tuần. Nhưng đọc nhiều chưa chắc đã đọc được. Một câu thơ hay giống viên kẹo ngậm, nhai vội thì chỉ còn vị ngọt thoáng qua. Đọc chậm là dừng lại hỏi: vì sao nhân vật im lặng ở đoạn này? Vì sao tác giả chọn chữ này mà không chọn chữ khác? Khi hỏi như thế, ta không còn là người đi ngang cuốn sách, mà trở thành người trò chuyện với nó. Dĩ nhiên, có những thông tin cần lướt nhanh. Nhưng với văn chương, vội vàng là một sự lãng phí.', `
        Luận đề của văn bản là gì?|Giá trị của việc đọc chậm khi đọc văn chương|Lợi ích của việc ăn kẹo|Cách đọc năm mươi cuốn sách một năm|Tác hại của sách in
        Câu “Dĩ nhiên, có những thông tin cần lướt nhanh” có vai trò gì?|Nhìn vấn đề từ nhiều chiều|Bác bỏ toàn bộ luận đề|Kể lại một câu chuyện|Giới thiệu về tác giả`, `
        Phân tích hiệu quả của hình ảnh so sánh “viên kẹo ngậm”.|Câu thơ hay như viên kẹo ngậm (0,5đ); làm lí lẽ cụ thể, dễ hiểu: phải thong thả mới thấm (0,5đ).
        Theo tác giả, đọc chậm biến người đọc thành “người trò chuyện” với cuốn sách bằng cách nào?|Đặt câu hỏi về nhân vật, từ ngữ (0,5đ); suy ngẫm, tìm ý nghĩa (0,5đ).
        Em có đồng tình với ý kiến “với văn chương, vội vàng là một sự lãng phí” không? Vì sao?|Nêu quan điểm (0,25đ); lí lẽ, trải nghiệm đọc (0,75đ).`, 'Viết đoạn văn (khoảng 200 chữ) giới thiệu một cuốn sách hoặc truyện mà em muốn bạn mình đọc.'],
      ['văn bản nghị luận', '<b>Giọt nước không vô tận</b><br>Ta mở vòi, nước chảy, và ta tưởng nước lúc nào cũng có. Thực ra, phần lớn nước trên Trái Đất là nước mặn; nước ngọt con người có thể dùng ngay chỉ chiếm một phần rất nhỏ. Phần nhỏ ấy lại đang bị làm bẩn bởi rác và chất thải. Ở nhiều nơi, trẻ em phải đi bộ hàng giờ để lấy một can nước. Vì vậy, tiết kiệm nước không phải là chuyện keo kiệt, mà là chuyện công bằng: công bằng với người đang thiếu, và với những người sẽ sống sau ta. Khóa một vòi nước đang nhỏ giọt, ấy là một hành động nhỏ có tầm nhìn xa.', `
        Bằng chứng nào cho thấy nước ngọt rất quý?|Phần dùng ngay được rất nhỏ|Chỉ cần mở vòi là có nước|Nước biển luôn có vị mặn|Mưa rơi quanh năm ở nhiều nơi
        Tác giả cho rằng tiết kiệm nước là chuyện gì?|Công bằng|Keo kiệt|Thói quen của người già|Việc riêng của nhà máy`, `
        Tìm một lí lẽ và một bằng chứng trong văn bản.|Lí lẽ: tiết kiệm nước là công bằng với người khác, với thế hệ sau (0,5đ); bằng chứng: trẻ em đi bộ hàng giờ lấy nước… (0,5đ).
        Em hiểu “hành động nhỏ có tầm nhìn xa” là thế nào?|Việc nhỏ hôm nay có ích cho tương lai (0,5đ); nhấn mạnh ý thức của mỗi người (0,5đ).
        Đề xuất hai biện pháp tiết kiệm nước ở trường em.|Mỗi biện pháp cụ thể, làm được: 0,5đ.`, 'Viết đoạn văn (khoảng 200 chữ) kiến nghị với nhà trường về một việc cần làm để bảo vệ môi trường.'],
    ]],
    9: [[
      ['truyện truyền kì (phỏng theo lối kể xưa)', '<b>Chuyện cây cầu đêm</b><br>Ở trấn nọ có viên quan tên Lương, thu tiền dân làm cầu mà giữ lại một nửa, cầu dựng bằng gỗ mục. Một đêm, Lương đi qua, thấy đèn lồng treo sáng, người đi lại tấp nập, ai nấy áo ướt sũng. Lương hỏi, một ông lão đáp: “Chúng tôi là những kẻ sẽ ngã xuống sông vì cây cầu này. Đến sớm để nhìn mặt người dựng cầu.” Lương kinh hãi, ngoảnh lại, trong đám ấy có cả con trai mình. Tỉnh ra, thấy mình nằm giữa cầu, áo ướt đẫm. Sáng hôm sau, Lương bán ruộng, dựng lại cầu bằng đá. Cầu ấy đứng vững ba trăm năm, trên bia chỉ khắc hai chữ: “Đừng quên”.', `
        Chi tiết nào mang yếu tố kì ảo?|Gặp những người sẽ ngã xuống sông|Bán ruộng để dựng lại cầu đá|Cầu được dựng bằng gỗ mục|Bia đá chỉ khắc có hai chữ
        Điều gì khiến viên quan kinh hãi nhất?|Thấy con trai mình trong đám ấy|Thấy áo mình bị ướt đẫm nước|Thấy đèn lồng treo quá sáng|Biết mình sắp mất hết ruộng đất`, `
        Yếu tố kì ảo trong truyện có vai trò gì?|Tạo sức hấp dẫn, hù dọa kẻ làm sai (0,5đ); thể hiện quan niệm nhân quả, thức tỉnh lương tâm (0,5đ).
        Em hiểu hai chữ “Đừng quên” trên bia như thế nào?|Nhắc người sau nhớ tội lỗi và trách nhiệm (0,5đ); lời tự răn của viên quan (0,5đ).
        Câu chuyện có ý nghĩa gì với cuộc sống hôm nay?|Phê phán tham lam, làm ăn gian dối (0,5đ); đề cao trách nhiệm với cộng đồng, có dẫn chứng (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích sự thức tỉnh của nhân vật Lương.'],
      ['thơ song thất lục bát', '<b>Mẹ ngóng</b><br>Ngoài hiên vắng mưa rơi lất phất<br>Mẹ ngồi đan chiếc tất mùa đông<br>Đường kim nặng những chờ mong<br>Gửi người lính trẻ bên sông biên thùy.<br><br>Đêm trăn trở, chim di gọi bạn<br>Ngọn đèn dầu đã cạn từ lâu<br>Mẹ ngồi đếm mấy canh thâu<br>Nghe trong tiếng gió có câu con về.', `
        Mỗi khổ của thể thơ song thất lục bát gồm mấy dòng?|Bốn dòng: hai dòng bảy, một dòng sáu, một dòng tám tiếng|Hai dòng: một dòng sáu, một dòng tám tiếng|Bốn dòng, mỗi dòng bảy tiếng|Bốn dòng, mỗi dòng tám tiếng
        Tiếng “phất” ở dòng đầu hiệp vần với tiếng nào?|tất|đan|đông|vắng`, `
        Tìm những hình ảnh diễn tả nỗi chờ mong của người mẹ.|Đan tất trong đêm mưa, đèn cạn dầu, đếm canh thâu, nghe gió tưởng con về (từ hai hình ảnh: 1đ).
        Phân tích tác dụng của câu thơ cuối.|Ảo giác nghe tiếng con trong gió (0,5đ); nỗi nhớ da diết, lắng sâu (0,5đ).
        Bài thơ giúp em hiểu gì về sự hi sinh của những người ở hậu phương?|Lặng lẽ chờ đợi, nén nỗi nhớ (0,5đ); lòng biết ơn, liên hệ (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích tâm trạng người mẹ trong bài thơ trên.'],
      ['truyện thơ (phỏng theo truyện thơ Nôm)', '<b>Chàng Nghĩa cứu người</b><br>Qua đồng gặp buổi mưa rào<br>Có người ngã giữa hố đào ven sông<br>Nghĩa buông đôi gánh, lội dòng<br>Dìu ông cụ dậy, áo không còn lành.<br>Cụ rằng: “Vàng bạc để dành<br>Trả ơn công tử nhiệt thành cứu tôi.”<br>Nghĩa cười: “Cụ chớ nhiều lời<br>Thấy người hoạn nạn ai ngồi mà xem!”', `
        Đoạn trích được viết theo thể thơ nào?|Lục bát|Song thất lục bát|Thất ngôn bát cú|Thơ tám chữ
        Nhân vật Nghĩa được khắc họa chủ yếu qua điều gì?|Hành động và lời nói|Ngoại hình|Lời kể của ông cụ|Dòng nội tâm dài`, `
        Tìm các từ ngữ chỉ hành động của Nghĩa và nhận xét.|“buông đôi gánh”, “lội dòng”, “dìu” (0,5đ); nhanh, dứt khoát, không tính toán (0,5đ).
        Lời đáp của Nghĩa thể hiện quan niệm sống nào?|Cứu người là lẽ tự nhiên, không cần trả ơn (0,5đ); trọng nghĩa khinh tài (0,5đ).
        Quan niệm ấy có còn ý nghĩa trong xã hội hôm nay không? Vì sao?|Nêu ý kiến (0,25đ); lí lẽ, dẫn chứng thực tế (0,75đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích vẻ đẹp của nhân vật Nghĩa trong đoạn trích.'],
    ], [
      ['kịch', '<b>Chiếc ghế trống</b><br><i>(Phòng họp tổ dân phố. Một chiếc ghế để trống.)</i><br>ÔNG THÀNH: Hồ sơ này chỉ cần thêm một chữ kí. Cậu kí đi, ai cũng có phần.<br>HẢI <i>(nhìn chiếc ghế)</i>: Chỗ này ngày trước bố cháu ngồi.<br>ÔNG THÀNH: Bố cậu cứng nhắc nên cả đời nghèo.<br>HẢI: Vâng. Nhưng đi đâu, cháu cũng ngẩng đầu nói được tên bố.<br>ÔNG THÀNH: Nói tên có mua được nhà không?<br>HẢI <i>(im lặng, đặt bút xuống)</i>: Không ạ. Nhưng có những thứ bán đi rồi, không mua lại được.<br><i>(Hải đứng dậy, kéo chiếc ghế trống ngay ngắn lại, rồi bước ra.)</i>', `
        Xung đột chính của đoạn trích là gì?|Giữa lợi ích và lương tâm|Giữa hai cha con về nghề nghiệp|Giữa con người và thiên nhiên|Giữa hai người bạn vì tiền nợ
        Chiếc ghế trống gợi nhắc đến ai?|Người bố của Hải|Bố của ông Thành|Người muốn mua nhà|Tổ trưởng mới`, `
        Phân tích ý nghĩa hành động “đặt bút xuống” của Hải.|Từ chối kí hồ sơ gian dối (0,5đ); đấu tranh nội tâm kết thúc bằng lựa chọn đúng (0,5đ).
        Em hiểu câu “có những thứ bán đi rồi, không mua lại được” như thế nào?|Danh dự, lòng tự trọng (0,5đ); đáng quý hơn tiền bạc (0,5đ).
        Chi tiết Hải kéo chiếc ghế “ngay ngắn lại” có ý nghĩa gì?|Tôn trọng, tiếp nối nhân cách của bố (0,5đ); biểu tượng cho sự ngay thẳng (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật Hải trong đoạn trích kịch.'],
      ['truyện ngắn', '<b>Người giữ đèn</b><br>Hải đăng đã có máy tự động từ mùa hè. Người ta bảo ông Khoa về đất liền. Ông xin ở lại thêm một mùa bão. “Máy có hỏng đâu mà ông lo?”, cậu kĩ sư trẻ cười. Đêm bão số bảy, sét đánh, cả ngọn tháp tối om. Cậu kĩ sư cuống quýt với những sợi dây. Ông Khoa lặng lẽ leo một trăm bốn mươi bậc, thắp ngọn đèn dầu cũ, dùng tấm gương lau sáng bóng xoay tay suốt đêm. Gần sáng, ba con thuyền cập bến. Cậu kĩ sư ngồi bên ông, hai bàn tay ông phồng rộp. “Ông dạy cháu thắp đèn dầu nhé?”, cậu nói. Ông gật đầu. Hôm sau, ông xếp đồ về đất liền.', `
        Tình huống nào làm bộc lộ phẩm chất của ông Khoa?|Tháp mất điện giữa đêm bão|Cậu kĩ sư trẻ đến đảo|Hải đăng được lắp máy|Ông xếp đồ về đất liền
        Vì sao cuối truyện ông Khoa mới yên tâm rời đảo?|Vì đã có người tiếp nối công việc|Vì máy tự động đã sửa xong|Vì mùa bão năm ấy đã hết hẳn|Vì hai bàn tay ông bị đau`, `
        Nhận xét về sự thay đổi trong thái độ của cậu kĩ sư.|Lúc đầu cười, tin hoàn toàn vào máy (0,5đ); sau cảm phục, xin học thắp đèn dầu (0,5đ).
        Hình ảnh ngọn đèn dầu cũ có ý nghĩa biểu tượng gì?|Kinh nghiệm, tận tụy, trách nhiệm của thế hệ trước (0,5đ); ánh sáng của tình người (0,5đ).
        Câu chuyện gợi cho em suy nghĩ gì về mối quan hệ giữa máy móc và con người?|Máy hỗ trợ nhưng không thay trách nhiệm, tấm lòng (0,5đ); lí lẽ, dẫn chứng (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật ông Khoa trong truyện trên.'],
      ['văn bản nghị luận', '<b>Một nghìn bạn bè, một mình ăn tối</b><br>Chưa bao giờ con người kết nối dễ như bây giờ. Chỉ một cái chạm, ta biết bạn cũ đang ăn gì ở nửa kia Trái Đất. Vậy mà nhiều người trẻ thú nhận rằng họ cô đơn. Có lẽ vì ta đang nhầm “được nhìn thấy” với “được thấu hiểu”. Một nghìn lượt thích không hỏi vì sao hôm nay mắt ta đỏ. Mạng xã hội là cây cầu tốt, nhưng cầu sinh ra để bước qua, không phải để đứng mãi trên đó. Muốn hết cô đơn, ta phải đi tới bờ bên kia: gõ một cánh cửa, ngồi xuống cạnh một người, và để điện thoại úp mặt.', `
        Vấn đề được bàn luận trong văn bản là gì?|Nỗi cô đơn của người trẻ thời mạng xã hội|Cách có nhiều lượt thích|Lợi ích của việc ăn tối một mình|Kĩ thuật xây cầu hiện đại
        “Để điện thoại úp mặt” ngụ ý điều gì?|Tạm rời mạng để trò chuyện thật|Điện thoại đã hỏng|Tiết kiệm pin|Giấu tin nhắn với người khác`, `
        Tác giả phân biệt “được nhìn thấy” và “được thấu hiểu” như thế nào?|Được nhìn thấy: nhiều người biết bề ngoài, lượt thích (0,5đ); được thấu hiểu: có người quan tâm, hiểu nỗi lòng (0,5đ).
        Phân tích tác dụng của hình ảnh ẩn dụ “cây cầu”.|Mạng xã hội là phương tiện nối con người (0,5đ); nhắc ta phải tiến tới gặp gỡ thật (0,5đ).
        Em có đồng tình với tác giả không? Vì sao?|Nêu quan điểm (0,25đ); lí lẽ, dẫn chứng, có thể nhìn hai chiều (0,75đ).`, 'Viết đoạn văn (khoảng 200 chữ) đề xuất giải pháp giúp học sinh cân bằng giữa mạng xã hội và đời thực.'],
    ], [
      ['truyện trinh thám', '<b>Lá thư không dấu</b><br>Thư viện mất cuốn sách cổ. Trên kệ chỉ còn lá thư đánh máy: “Tôi se tra sach vao thu Hai.” Cô thủ thư nghi bác bảo vệ, vì bác giữ chìa khóa. An đọc lại lá thư ba lần, rồi hỏi: “Ai ở đây dùng máy tính không cài gõ tiếng Việt?”. Mọi người nhìn nhau. An nói tiếp: “Bác bảo vệ viết sổ trực bằng tay, chữ có dấu đầy đủ. Còn chiếc máy cũ trong phòng phục chế thì không gõ được dấu.” Cửa phòng phục chế mở ra. Anh thợ già đỏ mặt, hai tay nâng cuốn sách đã được vá lại từng trang: “Gáy nó sắp bung. Tôi xin sửa mà chờ mãi không ai duyệt.”', `
        Manh mối quan trọng giúp An suy luận là gì?|Lá thư được gõ không có dấu|Chìa khóa của bác bảo vệ|Cuốn sổ bị xé|Dấu chân trước cửa
        Động cơ thật của người lấy sách là gì?|Muốn sửa cuốn sách sắp hỏng|Muốn bán lấy tiền|Muốn đổ tội cho bảo vệ|Muốn đọc sách một mình`, `
        Trình bày chuỗi suy luận của An.|Thư không dấu → máy không gõ được tiếng Việt (0,5đ) → bác bảo vệ viết tay có dấu, máy ở phòng phục chế không có dấu (0,5đ).
        Kết thúc truyện có gì bất ngờ?|Người lấy sách không phải kẻ trộm mà là người yêu sách (0,5đ); thay đổi cách nhìn về “thủ phạm” (0,5đ).
        Theo em, anh thợ có hoàn toàn đúng không? Vì sao?|Động cơ tốt (0,5đ) nhưng cách làm chưa đúng quy định, gây hiểu lầm; lập luận hợp lí (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật An trong đoạn trích.'],
      ['thơ tám chữ', '<b>Sân trường cũ</b><br>Sân trường cũ, hàng cây già vẫn đứng<br>Nắng loang vàng trên ghế đá năm nao<br>Tiếng trống điểm như trái tim đang đập<br>Gọi ta về qua bao giấc chiêm bao.<br><br>Bạn bè ơi, ai đi xa, ai ở<br>Có còn nghe mùi phấn trắng trên tay<br>Ta gửi lại nơi này thời bỡ ngỡ<br>Để mỗi lần nhớ lại thấy thơ ngây.', `
        Dấu hiệu nhận biết thể thơ của bài thơ là gì?|Mỗi dòng có tám tiếng|Mỗi khổ có bốn dòng|Có cặp câu sáu tám|Các dòng dài ngắn khác nhau
        Trong khổ một, tiếng “nao” hiệp vần với tiếng nào?|bao|đập|đứng|vàng`, `
        Chỉ ra và nêu tác dụng của biện pháp so sánh trong khổ thơ đầu.|“Tiếng trống điểm như trái tim đang đập” (0,5đ); sân trường như có sự sống, kỉ niệm thôi thúc trong lòng (0,5đ).
        Câu hỏi “Có còn nghe mùi phấn trắng trên tay” có gì đặc biệt trong cách dùng từ?|“Nghe mùi”: chuyển đổi cảm giác (0,5đ); kỉ niệm hiện lên gần gũi, xúc động (0,5đ).
        Bài thơ gợi cho em suy nghĩ gì khi sắp chia tay mái trường?|Trân trọng thầy cô, bạn bè, thời gian (0,5đ); cảm xúc chân thành (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) ghi lại cảm nghĩ của em về bài thơ tám chữ trên.'],
    ], [
      ['văn bản nghị luận', '<b>Cái giá của sự tiện tay</b><br>Một chiếc túi ni lông được dùng trung bình vài phút, nhưng có thể nằm lại trong đất hàng trăm năm. Ta gọi đó là tiện lợi, còn con cháu ta sẽ gọi đó là món nợ. Nhiều người bảo: “Mình tôi bỏ túi ni lông thì thay đổi được gì?”. Nhưng bãi rác cao như núi kia cũng do từng người “chỉ mình tôi” góp lại. Nếu thói quen xấu có thể cộng dồn, thì thói quen tốt cũng vậy. Tuy nhiên, chỉ kêu gọi ý thức là chưa đủ. Cửa hàng cần có lựa chọn thay thế, nhà quản lí cần có quy định rõ ràng. Lòng tốt của mỗi người chỉ đi được xa khi có con đường để đi.', `
        Tác giả phản bác ý kiến nào?|Một mình tôi thì không thay đổi được gì|Cần có quy định rõ ràng|Túi ni lông lâu phân hủy|Cửa hàng cần lựa chọn thay thế
        Câu “Tuy nhiên, chỉ kêu gọi ý thức là chưa đủ” dẫn vào nội dung gì?|Giải pháp từ cửa hàng và nhà quản lí|Lịch sử của túi ni lông|Lời khen người dùng túi vải|Kết quả một cuộc thi`, `
        Tác giả dùng phép đối lập nào ở hai câu đầu? Nêu tác dụng.|Dùng vài phút – tồn tại hàng trăm năm; “tiện lợi” – “món nợ” (0,5đ); nhấn mạnh hậu quả, gây ấn tượng (0,5đ).
        Em hiểu “Lòng tốt chỉ đi được xa khi có con đường để đi” như thế nào?|Ý thức cá nhân cần chính sách, điều kiện hỗ trợ (0,5đ); giải thích thêm (0,5đ).
        Đề xuất một giải pháp giảm rác nhựa có thể làm ngay ở trường em.|Giải pháp cụ thể (0,5đ); cách thực hiện khả thi (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) bàn về trách nhiệm của người trẻ trước vấn đề biến đổi khí hậu.'],
      ['văn bản thông tin', '<b>Một ngày ở phố cổ Hội An</b><br>Hội An nằm bên hạ lưu sông Thu Bồn, từng là thương cảng sầm uất, nơi thuyền buôn nhiều nước ghé lại. Năm 1999, khu phố cổ được UNESCO ghi danh là Di sản văn hóa thế giới.<br><b>Điểm đến:</b> Chùa Cầu, cây cầu có mái che gắn với dấu ấn của thương nhân Nhật Bản; các hội quán của người Hoa; những ngôi nhà gỗ mái ngói âm dương.<br><b>Trải nghiệm:</b> ăn cao lầu, dạo phố đèn lồng khi chiều xuống.<br><b>Lưu ý:</b> đi bộ hoặc đi xe đạp trong phố cổ; ăn mặc lịch sự khi vào nơi thờ tự; không viết, vẽ lên tường nhà cổ.', `
        Văn bản thuộc kiểu văn bản thông tin nào?|Giới thiệu một danh lam, di tích|Thuật lại một sự kiện thể thao|Hướng dẫn sử dụng đồ dùng|Giải thích hiện tượng tự nhiên
        Năm 1999 gắn với sự kiện nào?|Phố cổ được UNESCO ghi danh|Chùa Cầu bắt đầu được xây|Thuyền buôn lần đầu ghé lại|Đèn lồng được phát minh`, `
        Các đề mục in đậm giúp ích gì cho người đọc?|Chia thông tin rõ ràng (0,5đ); dễ tìm nội dung cần khi đi tham quan (0,5đ).
        Những chi tiết nào cho thấy Hội An là nơi giao thoa văn hóa?|Chùa Cầu gắn với thương nhân Nhật Bản (0,5đ); hội quán người Hoa, thương cảng quốc tế (0,5đ).
        Vì sao cần nhắc du khách “không viết, vẽ lên tường nhà cổ”?|Bảo vệ di sản không thể thay thế (0,5đ); thể hiện ứng xử văn minh (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) giới thiệu một nét đẹp của quê hương em với du khách.'],
    ]],
  },
  /* đề bài văn 4 điểm theo đợt thi, bám phần Viết của sách KNTT */
  B: {
    6: [
      ['Viết bài văn kể lại một trải nghiệm đáng nhớ của em với một người bạn.', 'Viết bài văn kể lại một trải nghiệm khiến em thấy mình lớn hơn.', 'Viết bài văn kể lại một lần em mắc lỗi và cách em sửa lỗi.', 'Viết bài văn kể lại một chuyến đi mà em nhớ mãi.'],
      ['Viết bài văn tả một cảnh sinh hoạt mà em từng chứng kiến (phiên chợ, giờ ra chơi, bữa cơm gia đình…).', 'Viết bài văn kể lại một lần em giúp đỡ hoặc được người khác giúp đỡ.', 'Viết bài văn tả cảnh một buổi lao động hoặc một buổi lễ ở trường em.', 'Viết bài văn kể lại một trải nghiệm đáng nhớ với người thân trong gia đình.'],
      ['Viết bài văn đóng vai một nhân vật kể lại một truyện cổ tích mà em biết.', 'Viết bài văn thuyết minh thuật lại một sự kiện (lễ hội, hoạt động) ở trường hoặc quê em.', 'Viết bài văn đóng vai Thạch Sanh hoặc một nhân vật khác kể lại truyện “Thạch Sanh”.', 'Viết bài văn thuyết minh thuật lại một ngày hội thể thao hoặc văn nghệ mà em tham gia.'],
      ['Viết bài văn trình bày ý kiến của em về một hiện tượng trong đời sống học đường.', 'Viết bài văn trình bày ý kiến của em về việc học sinh sử dụng điện thoại.', 'Viết bài văn trình bày ý kiến của em về hiện tượng xả rác nơi công cộng.', 'Viết bài văn trình bày ý kiến về một hiện tượng đời sống được gợi ra từ một cuốn sách em đã đọc.'],
    ],
    7: [
      ['Viết bài văn phân tích đặc điểm một nhân vật trong tác phẩm văn học em đã học.', 'Viết bài văn phân tích đặc điểm nhân vật Mon hoặc Mên trong truyện “Bầy chim chìa vôi”.', 'Viết bài văn phân tích đặc điểm một nhân vật trong truyện ngoài sách giáo khoa mà em thích.', 'Viết bài văn phân tích đặc điểm nhân vật cậu bé An hoặc Cò trong “Đi lấy mật”.'],
      ['Viết bài văn biểu cảm về một người thân mà em yêu quý.', 'Viết bài văn biểu cảm về một sự việc để lại trong em nhiều ấn tượng.', 'Viết bài văn biểu cảm về một thầy cô giáo của em.', 'Viết bài văn biểu cảm về một người bạn thân.'],
      ['Viết bài văn nghị luận trình bày ý kiến tán thành với quan niệm: “Có công mài sắt, có ngày nên kim”.', 'Viết bài văn trình bày ý kiến tán thành với câu tục ngữ “Đói cho sạch, rách cho thơm”.', 'Viết bài văn kể lại một sự việc có thật liên quan đến một nhân vật lịch sử mà em biết.', 'Viết bài văn trình bày ý kiến tán thành với quan niệm: “Đi một ngày đàng, học một sàng khôn”.'],
      ['Viết bài văn trình bày ý kiến phản đối quan niệm: “Học sinh chỉ cần học giỏi, không cần làm việc nhà”.', 'Viết bài văn thuyết minh về quy tắc của một trò chơi hay hoạt động mà em biết.', 'Viết bài văn trình bày ý kiến phản đối quan niệm: “Chơi thể thao chỉ làm mất thời gian học”.', 'Viết bài văn phân tích một nhân vật em yêu thích trong cuốn sách đã đọc.'],
    ],
    8: [
      ['Viết bài văn kể lại một chuyến tham quan di tích lịch sử, văn hóa.', 'Viết bài văn phân tích một bài thơ thất ngôn bát cú hoặc tứ tuyệt Đường luật mà em yêu thích.', 'Viết bài văn kể lại một chuyến đi về nguồn hoặc thăm bảo tàng cùng lớp.', 'Viết bài văn phân tích bài thơ “Thu điếu” hoặc “Thiên Trường vãn vọng”.'],
      ['Viết bài văn nghị luận về trách nhiệm của học sinh đối với cộng đồng.', 'Viết bài văn nghị luận về một thói quen xấu của giới trẻ hiện nay.', 'Viết bài văn phân tích một bài thơ trào phúng mà em đã học hoặc đã đọc.', 'Viết bài văn nghị luận về thói sống ảo trong xã hội hiện đại.'],
      ['Viết bài văn phân tích một tác phẩm truyện mà em đã học hoặc đã đọc.', 'Viết bài văn phân tích truyện ngắn “Lặng lẽ Sa Pa”.', 'Viết bài văn phân tích truyện “Những ngôi sao xa xôi” hoặc một truyện về người trẻ thời chiến.', 'Viết bài văn phân tích một truyện ngắn ngoài sách giáo khoa viết về tình người.'],
      ['Viết bài văn thuyết minh giải thích một hiện tượng tự nhiên.', 'Viết văn bản kiến nghị về một vấn đề của đời sống ở trường hoặc khu phố em.', 'Viết bài văn thuyết minh giải thích hiện tượng cầu vồng hoặc hiện tượng mưa.', 'Viết bài văn phân tích một tác phẩm truyện mà em yêu thích.'],
    ],
    9: [
      ['Viết bài văn nghị luận về một vấn đề cần giải quyết trong mối quan hệ giữa con người với tự nhiên.', 'Viết bài văn nghị luận phân tích một bài thơ song thất lục bát hoặc một đoạn trích thuộc thể thơ này.', 'Viết bài văn nghị luận về vấn đề rác thải và đề xuất giải pháp phù hợp với học sinh.', 'Viết bài văn nghị luận phân tích nhân vật Vũ Nương trong “Chuyện người con gái Nam Xương”.'],
      ['Viết bài văn nghị luận về một vấn đề cần giải quyết trong đời sống của học sinh hiện nay.', 'Viết bài văn nghị luận phân tích một tác phẩm truyện mà em yêu thích.', 'Viết bài văn nghị luận phân tích một đoạn trích kịch mà em đã học hoặc đã đọc.', 'Viết bài văn nghị luận về áp lực học tập của học sinh và đề xuất cách giải quyết.'],
      ['Viết một truyện kể sáng tạo dựa trên một truyện em đã đọc.', 'Viết bài văn nghị luận phân tích một bài thơ tám chữ mà em yêu thích.', 'Viết truyện kể sáng tạo có một vụ việc bí ẩn được giải đáp bằng suy luận.', 'Viết bài văn nghị luận phân tích một bài thơ viết về tình yêu tiếng Việt hoặc quê hương.'],
      ['Viết bài văn nghị luận về một vấn đề cần giải quyết trong đời sống xã hội, đề xuất giải pháp.', 'Viết bài văn thuyết minh về một danh lam thắng cảnh hay di tích lịch sử.', 'Viết bài văn nghị luận về vấn đề tin giả trên mạng và đề xuất giải pháp.', 'Viết bài văn thuyết minh giới thiệu một di tích hoặc cảnh đẹp ở quê em.'],
    ],
  },
};

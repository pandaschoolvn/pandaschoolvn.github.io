/* PandaSchool – ĐỀ GIỮA KÌ, CUỐI KÌ LỚP 6–9: NGỮ VĂN và TIẾNG ANH. Toàn bộ ngữ liệu, câu hỏi, gợi ý chấm do PandaSchool tự viết.
   Ngữ văn 90 phút: Đọc hiểu 4đ (2 câu chọn đáp án máy chấm + 3 câu viết) · Viết 6đ (đoạn văn 2đ, bài văn 4đ).
   Tiếng Anh 60 phút: Listening 2 · Language 2 · Reading 2 · Writing 2 · Speaking 2 (thang điểm do PandaSchool chia, mỗi trường một khác). */
'use strict';
(() => {
  /* ================= NGỮ VĂN ================= */
  // V[lớp][0 = học kì 1, 1 = học kì 2] = [{ g: thể loại, t: văn bản, m: [câu chọn đáp án], o: [[câu hỏi, gợi ý chấm]], w: đề đoạn văn }]
  const mq = s => s.trim().split('\n').map(x => x.trim().split('|')), oq = s => s.trim().split('\n').map(x => x.trim().split('|'));
  const P = (g, t, m, o, w) => ({ g, t, m: mq(m), o: oq(o), w });
  const V = {
    6: [[
      P('truyện đồng thoại', '<b>Ốc Sên và cái vỏ</b><br>Ốc Sên con hay phụng phịu: “Sao con phải cõng cái vỏ nặng thế này? Bạn Giun có phải cõng gì đâu!”. Mẹ chỉ mỉm cười. Một chiều, mưa đá ào xuống. Giun chui vội vào lòng đất. Sâu nép dưới tàu lá rách. Ốc Sên cuống quýt, rồi chợt nhớ ra, thu mình vào vỏ. Lộp độp, lộp độp, những viên đá nảy ra ngoài như gõ trống. Mưa tạnh, Ốc Sên thò đầu ra, vuốt ve cái vỏ sứt một mẩu nhỏ. Từ hôm ấy, đi đâu Ốc Sên cũng thong thả, không còn than nặng nữa.', `
        Câu chuyện được kể theo ngôi thứ mấy?|Ngôi thứ ba|Ngôi thứ nhất|Ngôi thứ hai|Lần lượt ngôi thứ nhất và ngôi thứ hai
        Từ nào sau đây là từ láy?|phụng phịu|lòng đất|tàu lá|viên đá`, `
        Tìm một hình ảnh so sánh trong đoạn trích và nêu tác dụng.|“Những viên đá nảy ra ngoài như gõ trống” (0,5đ); gợi âm thanh vui tai, cho thấy cái vỏ che chở an toàn cho Ốc Sên (0,5đ).
        Vì sao cuối truyện Ốc Sên không còn than nặng?|Vì đã hiểu cái vỏ bảo vệ mình trong cơn mưa đá (0,5đ), biết quý thứ mình có (0,5đ).
        Em rút ra bài học gì từ câu chuyện?|Nêu được bài học hợp lí, ví dụ: biết trân trọng những gì mình có, đừng vội so sánh với người khác (0,5đ); giải thích hoặc liên hệ bản thân (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) kể về một lần em nhận ra giá trị của một thứ mình từng coi thường.'),
      P('thơ lục bát', '<b>Vườn bà</b><br>Vườn bà có gốc khế già<br>Mùa hoa tím rụng như là mưa bay<br>Bà ngồi nhặt lá trên tay<br>Kể cho cháu chuyện những ngày rất xa.<br>Cháu đi phố thị phồn hoa<br>Vẫn mang theo tiếng của bà trong tim<br>Đêm nằm nghe ngọn gió im<br>Ngỡ bà vẫn quạt, mắt lim dim cười.', `
        Bài thơ được viết theo thể thơ nào?|Lục bát|Thơ năm chữ|Thơ tự do|Thơ bốn chữ
        Trong hai dòng đầu, tiếng nào hiệp vần với tiếng “già”?|là|như|hoa|bay`, `
        Chỉ ra biện pháp so sánh trong bài thơ và nêu tác dụng.|“Mùa hoa tím rụng như là mưa bay” (0,5đ); gợi hoa khế rụng nhiều, nhẹ và đẹp, làm khu vườn nên thơ (0,5đ).
        Người cháu ở xa vẫn nhớ những gì về bà? Điều đó cho thấy tình cảm gì?|Nhớ tiếng bà kể chuyện, nhớ bà quạt cho ngủ (0,5đ); tình yêu thương, gắn bó sâu nặng với bà (0,5đ).
        Em hiểu thế nào về dòng thơ “Vẫn mang theo tiếng của bà trong tim”?|Lời kể, lời dạy của bà luôn ở trong kí ức (0,5đ), nâng đỡ người cháu dù đi xa (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) ghi lại cảm xúc của em về bài thơ trên.'),
      P('kí', '<b>Sáng ở bản</b><br>Tôi thức giấc vì tiếng gà gọi nhau từ sườn đồi này sang sườn đồi khác. Mở cửa nhà sàn, sương tràn vào mát lạnh cả hai vai. Dưới kia, ruộng bậc thang như những bậc cầu thang của người khổng lồ, bậc nào cũng đựng một mảnh trời. Bà chủ nhà đã nhóm bếp, dúi vào tay tôi củ khoai nướng nóng hổi. Tôi chẳng nói được tiếng của bà, bà cũng chỉ biết cười. Vậy mà sáng hôm ấy, chúng tôi ngồi cạnh nhau rất lâu, chẳng ai thấy thiếu lời.', `
        Người kể chuyện trong đoạn trích là ai?|Người khách xưng “tôi”|Bà chủ nhà|Một em bé trong bản|Người khổng lồ
        “Bậc nào cũng đựng một mảnh trời” gợi tả điều gì?|Nước ruộng phản chiếu bầu trời|Ruộng bị bỏ hoang|Trời sắp mưa lớn|Ruộng nằm cao hơn mây`, `
        Tìm hai chi tiết miêu tả cảnh buổi sáng ở bản bằng hai giác quan khác nhau.|Thính giác: tiếng gà gọi nhau; xúc giác: sương mát lạnh hai vai; thị giác: ruộng bậc thang… (mỗi chi tiết kèm giác quan 0,5đ).
        Vì sao hai người không nói được tiếng của nhau mà “chẳng ai thấy thiếu lời”?|Vì đã hiểu nhau qua nụ cười, củ khoai nướng, sự quan tâm (0,5đ); tình cảm chân thành vượt qua rào cản ngôn ngữ (0,5đ).
        Đoạn trích giúp em hiểu gì về người dân vùng cao?|Mến khách, giản dị, chân thành (0,5đ); có dẫn chứng từ văn bản (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) tả cảnh một buổi sáng ở nơi em sống hoặc nơi em từng đến.'),
    ], [
      P('truyền thuyết (phỏng theo)', '<b>Giếng Ông Đá</b><br>Thuở ấy, làng Hạ ba năm liền không có mưa. Có chàng trai tên Đá, sức khỏe hơn người, xin làng cho đi tìm nước. Chàng đào suốt chín ngày chín đêm, búa mòn vẹt, tay rớm máu, chạm phải một phiến đá đen khổng lồ. Chàng ghé vai nâng, đất trời rung chuyển, một dòng nước trong vắt phun lên. Dân làng reo hò, nhưng chàng Đá đã hóa thành phiến đá bên miệng giếng. Từ đó, giếng không bao giờ cạn. Mỗi độ xuân về, dân làng mở hội rước nước để nhớ ơn chàng.', `
        Chi tiết nào là chi tiết kì ảo?|Chàng Đá hóa thành phiến đá|Làng Hạ ba năm không có mưa|Dân làng mở hội rước nước|Chàng xin làng cho đi tìm nước
        Phần cuối truyện giải thích điều gì?|Nguồn gốc cái giếng và lễ hội rước nước của làng|Cách đào giếng nhanh nhất|Vì sao trời hạn hán|Cách làm búa bằng đá`, `
        Những chi tiết nào cho thấy sự quyết tâm của chàng Đá?|Đào suốt chín ngày chín đêm, búa mòn vẹt, tay rớm máu, ghé vai nâng phiến đá (nêu được từ hai chi tiết trở lên: 1đ; một chi tiết: 0,5đ).
        Nêu ý nghĩa của chi tiết chàng Đá hóa thành phiến đá bên miệng giếng.|Sự hi sinh vì dân làng (0,5đ); người anh hùng sống mãi, tiếp tục gìn giữ nguồn nước, lòng biết ơn của dân (0,5đ).
        Từ câu chuyện, em nghĩ gì về lòng biết ơn đối với người có công?|Nêu suy nghĩ đúng đắn (0,5đ) và một việc làm cụ thể để thể hiện lòng biết ơn (0,5đ).`, 'Viết đoạn văn (khoảng 8–10 câu) nêu cảm nghĩ của em về nhân vật chàng Đá.'),
      P('văn bản nghị luận', '<b>Mỗi người một màu</b><br>Nếu cả hộp bút chỉ có một màu, bức tranh sẽ buồn biết mấy. Lớp học cũng vậy. Có bạn nói nhiều, có bạn thích lắng nghe; có bạn chạy rất nhanh, có bạn vẽ rất khéo. Sự khác biệt không phải là khoảng cách mà là món quà để bổ sung cho nhau. Đội bóng toàn tiền đạo thì ai giữ khung thành? Vì thế, thay vì cười chê bạn không giống mình, hãy thử hỏi: “Cậu có thể chỉ cho tớ điều cậu giỏi không?”. Câu hỏi ấy có thể mở ra một tình bạn.', `
        Vấn đề được bàn đến trong văn bản là gì?|Giá trị của sự khác biệt giữa mỗi người|Cách chọn bút màu|Luật chơi bóng đá|Cách học vẽ
        Câu “Đội bóng toàn tiền đạo thì ai giữ khung thành?” có tác dụng gì?|Nêu một lí lẽ bằng câu hỏi để khẳng định cần có sự khác biệt|Hỏi để tìm thủ môn|Chê đội bóng đá dở|Kể lại một trận đấu`, `
        Tìm hai bằng chứng người viết đưa ra để cho thấy mỗi người mỗi khác.|Bạn nói nhiều – bạn lắng nghe; bạn chạy nhanh – bạn vẽ khéo (mỗi ý 0,5đ).
        Em hiểu thế nào về câu “Sự khác biệt không phải là khoảng cách mà là món quà”?|Khác nhau không làm ta xa nhau (0,5đ) mà giúp ta học hỏi, bổ sung cho nhau (0,5đ).
        Em có đồng ý với lời khuyên ở cuối văn bản không? Vì sao?|Nêu rõ ý kiến (0,25đ), lí do hợp lí (0,5đ), diễn đạt rõ ràng (0,25đ).`, 'Viết đoạn văn (khoảng 8–10 câu) trình bày ý kiến của em về việc tôn trọng sự khác biệt của bạn bè.'),
      P('văn bản thông tin', '<b>Rừng ngập mặn – bức tường xanh</b><br>Rừng ngập mặn mọc ở vùng cửa sông, ven biển, nơi nước triều lên xuống mỗi ngày. Cây đước, cây mắm có bộ rễ chằng chịt, vừa giúp cây đứng vững vừa giữ lại phù sa. Khi bão về, dải rừng làm giảm sức mạnh của sóng trước khi sóng chạm tới đê. Dưới tán rừng là nơi sinh sản của tôm, cua, cá và nơi trú ngụ của nhiều loài chim. Tuy nhiên, nhiều nơi rừng bị chặt để làm ao nuôi tôm. Trồng lại một cánh rừng mất hàng chục năm, còn chặt đi chỉ cần vài ngày.', `
        Mục đích chính của văn bản là gì?|Cung cấp thông tin về rừng ngập mặn và vai trò của nó|Kể một chuyến đi biển|Hướng dẫn nuôi tôm|Bộc lộ nỗi nhớ quê
        Bộ rễ của cây đước, cây mắm có tác dụng gì?|Giúp cây đứng vững và giữ phù sa|Làm nước biển bớt mặn|Đuổi các loài chim|Làm sóng to hơn`, `
        Kể ba lợi ích của rừng ngập mặn được nêu trong văn bản.|Giữ phù sa; giảm sức mạnh của sóng, bảo vệ đê; nơi sống, sinh sản của tôm, cua, cá, chim (đủ ba ý 1đ; hai ý 0,75đ; một ý 0,5đ).
        Câu cuối văn bản đối lập “hàng chục năm” với “vài ngày” nhằm nhấn mạnh điều gì?|Phá thì nhanh, phục hồi thì rất lâu (0,5đ); vì thế cần giữ rừng (0,5đ).
        Em có thể làm gì để góp phần bảo vệ môi trường? Nêu hai việc.|Mỗi việc cụ thể, vừa sức 0,5đ.`, 'Viết đoạn văn (khoảng 8–10 câu) trình bày suy nghĩ của em về việc bảo vệ rừng.'),
    ]],
    7: [[
      P('truyện ngắn', '<b>Chiếc diều giấy báo</b><br>Bố bảo để cuối tuần mua diều cho Tí. Nhưng Tí thấy thằng Cò, bạn hàng xóm, hì hụi dán diều bằng giấy báo cũ và hồ cơm nguội. Con diều méo một bên, cái đuôi dài ngoằng. “Nó mà bay được thì tớ đi bằng đầu”, Tí cười. Cò không đáp, chỉ kéo dây chạy. Con diều lảo đảo, chúi xuống, rồi bất chợt bắt được gió, vút lên. Những dòng chữ trên giấy báo nhỏ dần thành một chấm đen giữa trời. Tí đứng im. Lát sau, nó lí nhí: “Cò ơi, dạy tớ làm với.”', `
        Truyện được kể theo ngôi thứ mấy?|Ngôi thứ ba|Ngôi thứ nhất, người kể là Tí|Ngôi thứ nhất, người kể là Cò|Ngôi thứ hai
        Từ “lí nhí” cho thấy tâm trạng gì của Tí?|Ngượng ngùng vì đã chê bạn|Tức giận|Buồn ngủ|Kiêu ngạo`, `
        Con diều của Cò được miêu tả qua những chi tiết nào?|Dán bằng giấy báo cũ và hồ cơm nguội; méo một bên; đuôi dài ngoằng; lảo đảo rồi vút lên (từ ba chi tiết: 1đ; hai chi tiết: 0,75đ).
        Thái độ của Tí thay đổi như thế nào từ đầu đến cuối truyện? Vì sao?|Từ coi thường, chế giễu sang khâm phục, muốn học hỏi (0,5đ); vì chứng kiến con diều tự làm bay được (0,5đ).
        Nêu một bài học em rút ra từ nhân vật Cò.|Kiên trì, tự tin, khéo tay, không nản khi bị chê… (0,5đ); có lí giải (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) nêu cảm nhận của em về nhân vật Cò trong truyện.'),
      P('thơ năm chữ', '<b>Tay mẹ</b><br>Tay mẹ thô như đất<br>Mà ấm tựa bếp hồng<br>Sớm gieo từng hạt nắng<br>Chiều gặt cả mùa đông.<br><br>Con lớn theo vụ lúa<br>Mẹ gầy theo tháng năm<br>Đêm con nằm nghe gió<br>Nhớ tay mẹ âm thầm.', `
        Bài thơ thuộc thể thơ nào?|Thơ năm chữ|Thơ bốn chữ|Lục bát|Thơ tự do
        Biện pháp tu từ nổi bật trong hai dòng thơ đầu là gì?|So sánh|Nói quá|Nói giảm nói tránh|Chơi chữ`, `
        Hai dòng “Con lớn theo vụ lúa / Mẹ gầy theo tháng năm” sử dụng nghệ thuật gì? Tác dụng?|Tương phản, đối “lớn” – “gầy” (0,5đ); làm nổi bật sự hi sinh thầm lặng của mẹ cho con khôn lớn (0,5đ).
        Em hiểu hình ảnh “gieo từng hạt nắng” như thế nào?|Mẹ gieo hạt giống, làm lụng dưới nắng (0,5đ); mẹ mang đến niềm vui, sự ấm no cho con (0,5đ).
        Nêu tình cảm của người con trong bài thơ và tình cảm ấy gợi cho em suy nghĩ gì?|Yêu thương, biết ơn, nhớ mẹ (0,5đ); suy nghĩ, việc làm của bản thân (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) ghi lại cảm xúc của em sau khi đọc bài thơ trên.'),
      P('tùy bút', '<b>Mùi cốm</b><br>Tháng Chín, đầu ngõ nhà tôi có gánh cốm. Người bán chẳng rao, chỉ hé tấm lá sen là cả ngõ biết. Cốm không ăn vội được. Phải nhón từng nhúm nhỏ, nhai thật chậm, để cái dẻo, cái ngọt và mùi lúa non tan dần. Tôi hay nghĩ, có lẽ người xưa làm ra cốm để dạy con cháu biết sống chậm. Giữa những bữa ăn vội và những dòng tin lướt qua, một nhúm cốm trong lá sen bỗng nhắc tôi: mùa thu đang ở ngay đây, sao không dừng lại một chút?', `
        Đoạn trích chủ yếu bộc lộ điều gì?|Cảm xúc, suy nghĩ của người viết về cốm và cách sống|Công thức làm cốm|Lịch sử một làng nghề|Một câu chuyện có nhiều nhân vật
        “Chỉ hé tấm lá sen là cả ngõ biết” gợi điều gì về cốm?|Mùi thơm lan tỏa|Màu sắc sặc sỡ|Giá rất đắt|Tiếng rao rất to`, `
        Theo người viết, vì sao “cốm không ăn vội được”?|Phải nhón từng nhúm nhỏ, nhai chậm mới cảm nhận được độ dẻo, vị ngọt và mùi lúa non (1đ).
        Câu hỏi ở cuối đoạn trích có tác dụng gì?|Câu hỏi tu từ (0,25đ), nhắc nhở nhẹ nhàng, gợi người đọc suy nghĩ về lối sống chậm, biết tận hưởng (0,75đ).
        Em có đồng ý rằng đôi khi cần “sống chậm lại” không? Vì sao?|Nêu ý kiến (0,25đ), lí do và ví dụ hợp lí (0,75đ).`, 'Viết đoạn văn (khoảng 150 chữ) nêu cảm nghĩ của em về một món ăn hoặc một nét đẹp của quê hương.'),
    ], [
      P('truyện ngụ ngôn', '<b>Hai chiếc cầu</b><br>Bên suối có Cầu Đá và Cầu Dây. Cầu Đá cười: “Anh lắc lư thế kia, ai dám qua?”. Cầu Dây đáp: “Tôi lắc để không gãy.” Mùa lũ đến, nước cuộn từng thân cây lao xuống. Cầu Đá đứng trơ trơ hứng trọn, mỗi lúc một nứt. Cầu Dây oằn mình, võng xuống rồi lại bật lên. Sáng ra, người làng đi qua suối bằng Cầu Dây và nhặt từng viên đá để xây lại cây cầu kia. Lần này, họ chừa những nhịp trống cho nước chảy qua.', `
        Nhân vật trong truyện là gì?|Đồ vật được nhân hóa|Con người có thật|Các con vật|Thần linh
        “Tôi lắc để không gãy” có nghĩa là gì?|Biết mềm dẻo để thích ứng|Thích đùa giỡn|Yếu hơn Cầu Đá|Sợ nước lũ`, `
        Vì sao Cầu Đá bị nứt còn Cầu Dây vẫn trụ được?|Cầu Đá cứng nhắc, hứng trọn sức nước (0,5đ); Cầu Dây biết uốn theo, giảm lực (0,5đ).
        Chi tiết người làng xây lại Cầu Đá “chừa những nhịp trống cho nước chảy qua” có ý nghĩa gì?|Biết rút kinh nghiệm từ thất bại (0,5đ), kết hợp vững chắc với linh hoạt (0,5đ).
        Nêu bài học của câu chuyện và liên hệ với một tình huống trong đời sống.|Bài học: không chủ quan, chê bai; cần linh hoạt trước khó khăn (0,5đ); liên hệ phù hợp (0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) bàn về sự cần thiết của tính linh hoạt trong cuộc sống.'),
      P('văn bản nghị luận', '<b>Đọc sách trong thời đại màn hình</b><br>Có người nói: cần gì đọc sách khi mọi thứ đã có trên mạng? Đúng là mạng cho ta câu trả lời rất nhanh. Nhưng biết một câu trả lời khác với hiểu một vấn đề. Khi đọc một cuốn sách, ta đi cùng tác giả từ câu hỏi đầu tiên đến kết luận cuối cùng, tập kiên nhẫn và tập nghi ngờ. Một đoạn phim vài chục giây hiếm khi cho ta điều đó. Tôi không khuyên bạn bỏ điện thoại. Tôi chỉ đề nghị: mỗi tối, hãy để nó ngủ sớm hơn bạn hai mươi phút, và mở một trang sách.', `
        Ý kiến chính của người viết là gì?|Đọc sách vẫn cần thiết trong thời đại công nghệ|Nên bỏ hẳn điện thoại|Mạng không có thông tin gì|Phim ngắn hay hơn sách
        Câu mở đầu văn bản có vai trò gì?|Nêu ý kiến trái chiều để bàn luận|Kết luận vấn đề|Kể chuyện cổ|Đưa ra số liệu`, `
        Người viết phân biệt “biết một câu trả lời” với “hiểu một vấn đề” bằng lí lẽ nào?|Đọc sách là đi cùng tác giả từ câu hỏi đến kết luận (0,5đ), rèn kiên nhẫn và biết nghi ngờ (0,5đ).
        Cách nói “hãy để nó ngủ sớm hơn bạn hai mươi phút” có gì đặc biệt?|Nhân hóa chiếc điện thoại (0,5đ); lời khuyên nhẹ nhàng, hóm hỉnh, dễ tiếp nhận (0,5đ).
        Em có tán thành ý kiến của người viết không? Nêu một lí do và một bằng chứng.|Ý kiến rõ (0,25đ), lí do (0,5đ), bằng chứng (0,25đ).`, 'Viết đoạn văn (khoảng 150 chữ) trình bày ý kiến của em về thói quen đọc sách của học sinh hiện nay.'),
      P('văn bản thông tin', '<b>Luật chơi kéo co</b><br>Kéo co là trò chơi dân gian có ở nhiều vùng miền nước ta. Người chơi chia thành hai đội có số người bằng nhau, đứng thành hàng dọc hai bên vạch giữa. Một sợi dây dài, to vừa nắm tay, được buộc dải vải đỏ ở chính giữa. Khi trọng tài thổi còi, hai đội cùng kéo. Đội nào kéo được dải vải đỏ về quá vạch của mình trước là thắng. Thông thường, các đội thi đấu ba lượt, thắng hai lượt là thắng chung cuộc. Người chơi không được quấn dây vào tay hoặc buông dây đột ngột vì dễ gây tai nạn.', `
        Văn bản trên thuộc loại nào?|Văn bản thông tin giới thiệu quy tắc của một trò chơi|Truyện ngắn|Văn bản nghị luận|Thơ trữ tình
        Dải vải đỏ có tác dụng gì?|Làm mốc để xác định đội thắng|Trang trí cho đẹp|Giúp dây chắc hơn|Để trọng tài cầm`, `
        Thông tin trong văn bản được trình bày theo trình tự nào?|Giới thiệu trò chơi – chuẩn bị – cách chơi – cách tính thắng thua – lưu ý (1đ; nêu được trình tự các bước 0,75đ).
        Vì sao không được quấn dây vào tay hoặc buông dây đột ngột?|Quấn dây dễ bị siết, bị thương tay (0,5đ); buông dây đột ngột làm người khác ngã (0,5đ).
        Theo em, trò chơi kéo co mang lại những lợi ích gì? Nêu hai lợi ích.|Rèn sức khỏe, tinh thần đoàn kết, giữ gìn nét văn hóa… (mỗi ý 0,5đ).`, 'Viết đoạn văn (khoảng 150 chữ) nêu ý kiến của em về việc giữ gìn các trò chơi dân gian.'),
    ]],
    8: [[
      P('truyện lịch sử (hư cấu)', '<b>Người lái đò bến Trúc</b><br>Đêm ấy giặc đóng kín bờ bắc. Ông lái đò già cắm sào, nghe tiếng chân người chạy gấp trong lau. Một viên tướng trẻ áo bê bết bùn chắp tay: “Xin cụ cho qua sông, tin này phải tới doanh trại trước canh ba.” Ông lão không hỏi tên, chỉ nói: “Ngồi thấp xuống.” Mái chèo quấn giẻ, khua nước không một tiếng động. Ra giữa dòng, đuốc giặc loang loáng, tên bay vèo vèo. Ông lão đứng thẳng, che cho người phía sau. Đò chạm bờ, viên tướng quỳ xuống lạy. Ông lão xua tay, máu thấm vai áo: “Đi đi. Ta chở qua sông này không phải chỉ một người.”', `
        Dấu hiệu nào cho thấy đây là truyện lấy đề tài lịch sử?|Bối cảnh chiến trận chống giặc, có tướng sĩ, doanh trại|Có nhân vật thần tiên|Có đồ vật biết nói|Kể chuyện tương lai
        Câu nói “Ngồi thấp xuống” cho thấy ông lão là người thế nào?|Bình tĩnh, quyết đoán|Nóng nảy|Thờ ơ|Sợ hãi`, `
        Những chi tiết nào thể hiện lòng dũng cảm của ông lái đò?|Chở đò giữa vòng vây giặc; đứng thẳng che cho viên tướng; bị thương vẫn giục đi (từ hai chi tiết: 1đ).
        Em hiểu câu “Ta chở qua sông này không phải chỉ một người” như thế nào?|Ông chở theo cả tin tức, hi vọng, vận mệnh của nhiều người, của đất nước (0,5đ); cho thấy ý thức về nghĩa lớn (0,5đ).
        Hình tượng ông lái đò gợi cho em suy nghĩ gì về vai trò của người dân bình thường trong lịch sử?|Người dân góp phần thầm lặng mà quan trọng (0,5đ); có liên hệ hoặc dẫn chứng (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật ông lái đò trong đoạn trích.'),
      P('thơ thất ngôn tứ tuyệt', '<b>Chiều bến vắng</b><br>Sương phủ đồi xa nhạt bóng chiều<br>Bên sông lặng lẽ mái nhà xiêu<br>Đò ai khua nhẹ dòng trăng sớm<br>Một tiếng chim về động tịch liêu.', `
        Bài thơ được viết theo thể thơ nào?|Thất ngôn tứ tuyệt|Thất ngôn bát cú|Song thất lục bát|Lục bát
        Các tiếng hiệp vần trong bài thơ là những tiếng nào?|chiều – xiêu – liêu|chiều – sớm – liêu|xa – nhà – ai|phủ – lẽ – nhẹ`, `
        Tìm các từ ngữ gợi không gian vắng lặng trong bài thơ.|“nhạt bóng chiều”, “lặng lẽ”, “mái nhà xiêu”, “tịch liêu” (từ ba từ ngữ: 1đ; hai: 0,75đ).
        Dòng thơ cuối dùng bút pháp nghệ thuật gì? Nêu tác dụng.|Lấy động tả tĩnh (0,5đ); một tiếng chim càng làm nổi bật sự vắng lặng của bến sông (0,5đ).
        Bài thơ thể hiện tâm trạng gì của người ngắm cảnh? Dựa vào đâu em cảm nhận được điều đó?|Man mác buồn, cô đơn nhưng tha thiết với cảnh quê (0,5đ); dẫn từ ngữ, hình ảnh làm căn cứ (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích vẻ đẹp của bức tranh thiên nhiên trong bài thơ trên.'),
      P('văn bản nghị luận', '<b>Yêu nước từ những điều nhỏ</b><br>Nhắc đến lòng yêu nước, người ta thường nghĩ tới chiến công. Nhưng đất nước hôm nay còn được giữ bằng những việc rất nhỏ. Một người thợ siết đúng con ốc để chuyến tàu an toàn. Một cô giáo ở điểm trường xa vẫn soạn bài kĩ cho năm học trò. Một học sinh nhặt vỏ chai trên bãi biển dù không ai nhìn thấy. Những việc ấy không lên báo, nhưng nếu thiếu chúng, mọi điều lớn lao đều lung lay. Yêu nước, trước hết, là làm tử tế phần việc của mình.', `
        Luận đề của văn bản là gì?|Lòng yêu nước thể hiện ở việc làm tốt những điều nhỏ, phần việc của mình|Chỉ chiến công mới là yêu nước|Nghề thợ quan trọng hơn nghề giáo|Cần nhặt rác trên bãi biển
        Đoạn văn chủ yếu sử dụng loại bằng chứng nào?|Những việc làm cụ thể trong đời sống|Số liệu thống kê|Lời trích trong sách cổ|Kết quả thí nghiệm`, `
        Tác giả nêu những bằng chứng nào? Chúng có điểm gì chung?|Người thợ, cô giáo, học sinh (0,5đ); đều là việc nhỏ, thầm lặng, làm có trách nhiệm (0,5đ).
        Câu “Những việc ấy không lên báo, nhưng nếu thiếu chúng, mọi điều lớn lao đều lung lay” có vai trò gì trong lập luận?|Khẳng định giá trị của việc nhỏ (0,5đ), nối bằng chứng với kết luận, tăng sức thuyết phục (0,5đ).
        Em đã hoặc sẽ làm gì để thể hiện lòng yêu nước theo quan niệm của tác giả?|Nêu việc cụ thể, phù hợp (0,5đ) và lí giải (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) trình bày suy nghĩ của em về ý nghĩa của những việc làm tử tế thầm lặng.'),
    ], [
      P('truyện ngắn', '<b>Bức tường</b><br>Hai nhà cách nhau một bức tường gạch. Ông Bảy bên này ghét tiếng đàn của thằng bé bên kia, chiều nào cũng đóng sầm cửa sổ. Rồi ông ốm, nằm liền một tháng. Tiếng đàn vẫn sang, lúc đầu làm ông bực, về sau thành cái đồng hồ báo cho ông biết trời đã chiều. Một hôm im bặt. Hôm sau cũng im. Ông Bảy chống gậy, lần sang gõ cửa. Thằng bé ngước lên, lí nhí: “Mẹ bảo ông ốm, cháu sợ ồn.” Ông đứng lặng, rồi hắng giọng: “Ồn gì mà ồn. Đàn đi. Mà mở cửa sổ to vào.”', `
        Chi tiết nào cho thấy ban đầu ông Bảy khó chịu với tiếng đàn?|Chiều nào cũng đóng sầm cửa sổ|Chống gậy sang gõ cửa|Nằm liền một tháng|Bảo mở cửa sổ to vào
        Hình ảnh “bức tường” có thể hiểu theo nghĩa ẩn dụ là gì?|Sự ngăn cách trong tình cảm giữa người với người|Ngôi nhà mới xây|Sức khỏe của ông Bảy|Tiếng đàn của cậu bé`, `
        Vì sao cậu bé ngừng đàn? Điều đó cho thấy cậu là người thế nào?|Vì sợ làm ồn khi ông ốm (0,5đ); biết quan tâm, nghĩ cho người khác (0,5đ).
        Phân tích sự thay đổi trong thái độ của ông Bảy đối với tiếng đàn.|Từ ghét, bực bội đến quen, mong chờ, chủ động bảo cậu bé đàn (0,5đ); vì tiếng đàn làm bạn lúc ốm và ông nhận ra tấm lòng cậu bé (0,5đ).
        Thông điệp em tâm đắc nhất từ truyện là gì? Vì sao?|Nêu thông điệp hợp lí: mở lòng, lắng nghe, quan tâm người xung quanh… (0,5đ); lí giải (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) bàn về ý nghĩa của sự quan tâm giữa những người hàng xóm.'),
      P('thơ tự do', '<b>Nói với hạt mầm</b><br>Đừng sợ bóng tối, hạt mầm ơi<br>đất không chôn em<br>đất đang ôm em đấy.<br>Hãy cứ nứt ra, dù đau<br>vì chiếc lá đầu tiên<br>bao giờ cũng bắt đầu từ một vết nứt.<br>Ngày em chạm vào nắng<br>sẽ có người dừng lại<br>và gọi em bằng một cái tên: hi vọng.', `
        Bài thơ được viết theo thể thơ nào?|Thơ tự do|Thơ bảy chữ|Lục bát|Thơ năm chữ
        Người nói trong bài thơ trò chuyện với ai?|Hạt mầm|Chiếc lá|Mặt trời|Người qua đường`, `
        Hai dòng “đất không chôn em / đất đang ôm em đấy” sử dụng biện pháp tu từ gì? Nêu tác dụng.|Nhân hóa, tương phản “chôn” – “ôm” (0,5đ); thay cách nhìn về bóng tối, khó khăn: đó là sự chở che, nuôi dưỡng (0,5đ).
        Em hiểu hai dòng thơ “vì chiếc lá đầu tiên / bao giờ cũng bắt đầu từ một vết nứt” như thế nào?|Nghĩa tả thực: hạt nứt ra mới nảy mầm (0,5đ); nghĩa biểu tượng: trưởng thành phải trải qua thử thách, tổn thương (0,5đ).
        Bài thơ gửi tới người trẻ lời nhắn nhủ gì?|Dũng cảm, kiên nhẫn vượt khó, tin vào tương lai (0,5đ); liên hệ bản thân (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) ghi lại cảm nghĩ của em về bài thơ trên.'),
      P('văn bản thông tin', '<b>Vì sao có sương mù?</b><br>Sương mù là những hạt nước rất nhỏ lơ lửng trong lớp không khí sát mặt đất. Ban đêm, mặt đất tỏa nhiệt và lạnh đi nhanh. Lớp không khí ẩm nằm sát mặt đất cũng lạnh theo. Khi nhiệt độ hạ tới một mức nhất định, hơi nước trong không khí ngưng tụ thành các hạt li ti, tạo nên màn sương. Sương mù thường dày ở thung lũng, ven sông vì nơi đó không khí ẩm và ít gió. Khi mặt trời lên, không khí ấm dần, các hạt nước bay hơi trở lại và sương tan. Sương mù làm giảm tầm nhìn nên người lái xe cần đi chậm và bật đèn chiếu sáng phù hợp.', `
        Văn bản được viết nhằm mục đích gì?|Giải thích một hiện tượng tự nhiên|Kể chuyện đi đường|Quảng cáo đèn xe|Tả cảnh thung lũng
        Thông tin chủ yếu được triển khai theo cách nào?|Quan hệ nguyên nhân – kết quả|So sánh hai đối tượng|Theo mức độ quan trọng của nhân vật|Liệt kê không theo trật tự`, `
        Tóm tắt quá trình hình thành sương mù.|Mặt đất tỏa nhiệt, lạnh đi → không khí ẩm sát đất lạnh theo → hơi nước ngưng tụ thành hạt nhỏ lơ lửng (đủ ba bước 1đ; mỗi bước thiếu trừ 0,25đ).
        Vì sao sương mù thường dày ở thung lũng, ven sông?|Không khí ở đó ẩm (0,5đ) và ít gió (0,5đ).
        Từ thông tin trong văn bản, em có lời khuyên nào cho người tham gia giao thông buổi sớm mùa đông?|Hai lời khuyên hợp lí: đi chậm, bật đèn, giữ khoảng cách, mặc áo sáng màu… (mỗi ý 0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) nêu suy nghĩ của em về việc tìm hiểu, khám phá các hiện tượng tự nhiên.'),
    ]],
    9: [[
      P('truyện truyền kì (phỏng theo lối kể xưa)', '<b>Chuyện cây đèn đất</b><br>Ở huyện nọ có người học trò nghèo tên Khiêm, đêm nào cũng đọc sách bên cây đèn đất. Một đêm dầu cạn, chàng than: “Giá có thêm một canh giờ ánh sáng.” Bỗng ngọn đèn bừng lên, hiện ra người con gái áo vàng, nói: “Thiếp là hồn của lửa, cảm lòng chàng nên ở lại. Chỉ xin chàng khi hiển đạt đừng quên người còn trong tối.” Về sau Khiêm đỗ cao, làm quan, nhà đầy nến sáp. Cây đèn đất bị bỏ trong kho. Đêm ấy nến trong phủ tắt sạch, thắp thế nào cũng không cháy. Khiêm sực nhớ lời xưa, tự tay lau cây đèn, rồi sai mở trường dạy học không lấy tiền cho trẻ nghèo. Đèn lại sáng.', `
        Yếu tố kì ảo trong truyện là gì?|Hồn của lửa hiện thành người con gái áo vàng|Khiêm đọc sách ban đêm|Khiêm đỗ cao, làm quan|Mở trường dạy học
        Lời dặn “đừng quên người còn trong tối” có nghĩa là gì?|Đừng quên những người còn nghèo khó, thất học|Đừng quên tắt đèn|Đừng thức khuya|Đừng ra ngoài ban đêm`, `
        Chi tiết “nến trong phủ tắt sạch, thắp thế nào cũng không cháy” có ý nghĩa gì?|Là sự nhắc nhở, cảnh tỉnh khi Khiêm quên lời hứa (0,5đ); thể hiện niềm tin về đạo lí ân nghĩa (0,5đ).
        Nhận xét về nhân vật Khiêm qua sự việc ở cuối truyện.|Biết nhận ra lỗi, sửa sai bằng hành động có ích (0,5đ); là người trọng nghĩa, có trách nhiệm (0,5đ).
        Bài học từ câu chuyện còn ý nghĩa với ngày nay không? Vì sao?|Khẳng định ý nghĩa (0,25đ); lí giải về lòng biết ơn, trách nhiệm chia sẻ (0,5đ); ví dụ (0,25đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích ý nghĩa của yếu tố kì ảo trong truyện trên.'),
      P('thơ tám chữ', '<b>Gửi con sông tuổi nhỏ</b><br>Sông vẫn thế, đôi bờ xanh ngô bãi<br>Chỉ ta về tóc đã lẫn màu mây<br>Con sóng cũ có còn nhận ra lại<br>Đứa trẻ xưa ngụp lặn suốt bao ngày?<br><br>Ta vốc nước nghe lòng mình lắng xuống<br>Những được, thua trôi nhẹ tựa phù sa<br>Đi trăm bến mới hay điều giản dị:<br>Có một dòng sông đợi, ấy là nhà.', `
        Bài thơ được viết theo thể thơ nào?|Thơ tám chữ|Thơ bảy chữ|Song thất lục bát|Lục bát
        Hình ảnh “tóc đã lẫn màu mây” diễn tả điều gì?|Con người đã có tuổi, tóc điểm bạc|Trời nhiều mây|Tóc bị ướt|Người trở về đang vui`, `
        Khổ thơ đầu xây dựng sự đối lập nào? Tác dụng?|Dòng sông “vẫn thế” – con người đã thay đổi (0,5đ); làm nổi bật sự trôi chảy của thời gian, nỗi bâng khuâng (0,5đ).
        Phân tích tác dụng của biện pháp so sánh trong dòng “Những được, thua trôi nhẹ tựa phù sa”.|So sánh được, thua với phù sa (0,5đ); cho thấy tâm hồn thanh thản, và cả những trải nghiệm cũng bồi đắp cho đời người (0,5đ).
        Hai dòng cuối gợi cho em suy nghĩ gì về quê hương?|Quê hương là nơi chờ đợi, chở che, là chỗ dựa tinh thần (0,5đ); liên hệ bản thân (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) ghi lại cảm nghĩ của em về bài thơ trên.'),
      P('văn bản nghị luận', '<b>Lắng nghe là một năng lực</b><br>Chúng ta học nói trong khoảng hai năm, nhưng học lắng nghe thì có khi mất cả đời. Nhiều cuộc cãi vã bắt đầu không phải vì người ta bất đồng, mà vì ai cũng đang chờ đến lượt mình nói. Lắng nghe không phải là im lặng. Im lặng mà tay lướt điện thoại, mắt nhìn đi nơi khác thì chỉ là vắng mặt một cách lịch sự. Lắng nghe là đặt câu hỏi để hiểu, là nhắc lại điều người khác vừa nói để chắc rằng mình không hiểu lầm. Trong một thế giới ồn ào, người biết lắng nghe là người mang lại sự yên ổn cho kẻ khác, và cho chính mình.', `
        Luận đề của văn bản là gì?|Lắng nghe là một năng lực cần rèn luyện và rất có giá trị|Im lặng là cách tốt nhất|Trẻ em nên học nói sớm|Không nên dùng điện thoại
        Cụm từ “vắng mặt một cách lịch sự” hàm ý gì?|Có mặt nhưng không thực sự quan tâm|Xin phép ra ngoài|Nghỉ học có phép|Nói năng nhã nhặn`, `
        Theo người viết, vì sao nhiều cuộc cãi vã bắt đầu?|Vì ai cũng chờ đến lượt mình nói mà không lắng nghe (1đ).
        Người viết làm rõ khái niệm “lắng nghe” bằng cách nào? Nêu hiệu quả.|Đối lập với im lặng, rồi nêu biểu hiện cụ thể: đặt câu hỏi, nhắc lại (0,5đ); giúp người đọc hiểu đúng bản chất, tăng sức thuyết phục (0,5đ).
        Em có đồng tình rằng biết lắng nghe mang lại sự yên ổn “cho chính mình” không? Vì sao?|Nêu quan điểm (0,25đ), lí lẽ và bằng chứng thuyết phục (0,75đ).`, 'Viết đoạn văn (khoảng 200 chữ) bàn về một giải pháp để học sinh rèn luyện kĩ năng lắng nghe.'),
    ], [
      P('truyện trinh thám', '<b>Dấu chân trong vườn</b><br>Bà Hạnh mất chiếc lọ cổ, cả nhà đổ dồn mắt vào anh làm vườn, vì dưới cửa sổ có vết ủng của anh. Thám tử Lâm cúi xuống, đo vết ủng rất lâu rồi hỏi: “Đêm qua mưa lúc mấy giờ?” – “Từ mười giờ đến nửa đêm.” – “Vết chân này in rõ, mép không bị nước xói. Vậy nó có sau cơn mưa. Mà cổng khu vườn khóa từ chín giờ, anh làm vườn đã về.” Ông quay sang người cháu của bà Hạnh: “Cậu bảo cả đêm không ra ngoài. Thế sao đôi giày của cậu sạch bong, còn đôi ủng treo trong kho lại ướt bên trong?”', `
        Sự việc cần điều tra trong đoạn trích là gì?|Chiếc lọ cổ bị mất|Cổng vườn bị hỏng|Anh làm vườn đi lạc|Cơn mưa bất thường
        Chi tiết “mép không bị nước xói” giúp thám tử kết luận điều gì?|Vết chân có sau cơn mưa|Vết chân có trước cơn mưa|Vết chân là giả bằng gỗ|Trời không hề mưa`, `
        Vì sao ban đầu mọi người nghi ngờ anh làm vườn? Sự nghi ngờ ấy có đủ căn cứ không?|Vì có vết ủng của anh dưới cửa sổ (0,5đ); chưa đủ, vì người khác có thể đi ủng đó và anh đã về từ trước (0,5đ).
        Qua cách suy luận, em nhận xét gì về thám tử Lâm?|Quan sát tỉ mỉ, suy luận chặt chẽ dựa trên chứng cứ, không vội kết luận (nêu hai phẩm chất kèm dẫn chứng: 1đ).
        Câu chuyện gợi cho em bài học gì khi đánh giá người khác?|Không kết luận vội dựa trên dấu hiệu bề ngoài (0,5đ); liên hệ thực tế (0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật thám tử Lâm trong đoạn trích.'),
      P('văn bản nghị luận', '<b>Khi tin giả chạy nhanh hơn sự thật</b><br>Một tin giật gân cần vài giây để chia sẻ, còn một lời đính chính có khi mất vài ngày mới đến được người đọc. Tin giả lan nhanh vì nó đánh vào nỗi sợ và sự tò mò. Người chia sẻ thường không có ý xấu: họ lo cho người thân, muốn là người báo tin sớm. Nhưng lòng tốt thiếu kiểm chứng vẫn có thể gây hại. Trước khi bấm nút, ta có thể tự hỏi ba câu: Ai nói điều này? Có nguồn nào khác xác nhận không? Nếu sai thì ai chịu thiệt? Ba câu hỏi ấy mất chưa đầy một phút, nhưng có thể chặn một lời đồn đi hàng nghìn cây số.', `
        Vấn đề nghị luận của văn bản là gì?|Sự lan truyền của tin giả và trách nhiệm kiểm chứng|Cách viết báo|Lịch sử mạng xã hội|Cách chụp ảnh đẹp
        Theo văn bản, vì sao tin giả lan nhanh?|Vì đánh vào nỗi sợ và sự tò mò|Vì luôn đúng|Vì được in đẹp|Vì ai cũng có ý xấu`, `
        Em hiểu thế nào về câu “lòng tốt thiếu kiểm chứng vẫn có thể gây hại”?|Dù có ý tốt nhưng chia sẻ tin sai (0,5đ) vẫn gây hoang mang, thiệt hại cho người khác (0,5đ).
        Phân tích hiệu quả của phép đối lập trong câu mở đầu.|Vài giây – vài ngày; tin giật gân – lời đính chính (0,5đ); nhấn mạnh sự chênh lệch, tính cấp thiết của vấn đề (0,5đ).
        Trong ba câu hỏi người viết đề xuất, em thấy câu nào quan trọng nhất? Vì sao?|Chọn một câu (0,25đ) và lí giải thuyết phục (0,75đ).`, 'Viết đoạn văn (khoảng 200 chữ) đề xuất một giải pháp giúp học sinh sử dụng mạng xã hội an toàn.'),
      P('văn bản thông tin', '<b>Làng gốm bên sông</b><br>Làng gốm nằm bên bờ sông, nơi có loại đất sét mịn, dẻo. Để có một chiếc bình, người thợ phải qua nhiều công đoạn: chọn và lọc đất, nhào đất, tạo dáng trên bàn xoay, phơi khô, vẽ hoa văn, tráng men rồi mới đưa vào lò nung. Nhiệt độ trong lò quyết định màu men: cùng một loại men, lửa già cho màu trầm, lửa non cho màu sáng. Trước đây, thợ nhìn màu lửa để đoán nhiệt độ; nay nhiều lò dùng gas nên dễ kiểm soát hơn và ít khói bụi. Đến làng, du khách có thể tự tay nặn một món đồ và hiểu vì sao người thợ nói: đất cũng có tính nết.', `
        Thông tin về cách làm một chiếc bình được trình bày theo trình tự nào?|Trình tự các công đoạn|Từ kết quả đến nguyên nhân|Theo mức độ quan trọng|Theo không gian từ xa đến gần
        Điều gì quyết định màu men khi nung?|Nhiệt độ trong lò|Hình dáng chiếc bình|Số lượng du khách|Độ dài con sông`, `
        Vì sao nhiều lò nay chuyển sang dùng gas?|Dễ kiểm soát nhiệt độ (0,5đ), ít khói bụi (0,5đ).
        Em hiểu câu nói “đất cũng có tính nết” như thế nào?|Mỗi loại đất có đặc điểm riêng, người thợ phải hiểu và kiên nhẫn với nó (0,5đ); thể hiện sự gắn bó, tình yêu nghề (0,5đ).
        Theo em, làng nghề truyền thống nên làm gì để phát triển trong thời đại mới? Nêu hai đề xuất.|Hai đề xuất hợp lí: gắn với du lịch trải nghiệm, quảng bá trên mạng, đổi mới mẫu mã, bảo vệ môi trường… (mỗi ý 0,5đ).`, 'Viết đoạn văn (khoảng 200 chữ) nêu ý kiến của em về việc giữ gìn các làng nghề truyền thống.'),
    ]],
  };
  // Đề bài văn (4đ) theo học kì. Lấy theo số đề để ba đề trong một kì không trùng nhau.
  const BAI = {
    6: [['Viết bài văn kể lại một trải nghiệm đáng nhớ của em.', 'Viết bài văn tả một cảnh sinh hoạt mà em từng chứng kiến.', 'Viết bài văn kể lại một lần em giúp đỡ hoặc được người khác giúp đỡ.'], ['Viết bài văn đóng vai một nhân vật kể lại một truyện cổ tích mà em biết.', 'Viết bài văn trình bày ý kiến của em về một hiện tượng trong đời sống học đường.', 'Viết bài văn thuyết minh thuật lại một sự kiện (lễ hội, hoạt động) ở trường hoặc quê em.']],
    7: [['Viết bài văn biểu cảm về một người thân mà em yêu quý.', 'Viết bài văn phân tích đặc điểm một nhân vật trong tác phẩm văn học em đã học.', 'Viết bài văn biểu cảm về một sự việc để lại trong em nhiều ấn tượng.'], ['Viết bài văn nghị luận trình bày ý kiến tán thành với quan niệm: “Có công mài sắt, có ngày nên kim”.', 'Viết bài văn trình bày ý kiến phản đối quan niệm: “Học sinh chỉ cần học giỏi, không cần làm việc nhà”.', 'Viết bài văn thuyết minh về quy tắc của một trò chơi hay hoạt động mà em biết.']],
    8: [['Viết bài văn kể lại một chuyến tham quan di tích lịch sử, văn hóa.', 'Viết bài văn phân tích một bài thơ thất ngôn bát cú hoặc tứ tuyệt Đường luật mà em yêu thích.', 'Viết bài văn nghị luận về trách nhiệm của học sinh đối với cộng đồng.'], ['Viết bài văn phân tích một tác phẩm truyện mà em đã học hoặc đã đọc.', 'Viết bài văn nghị luận về một thói quen xấu của giới trẻ hiện nay.', 'Viết bài văn thuyết minh giải thích một hiện tượng tự nhiên.']],
    9: [['Viết bài văn nghị luận về một vấn đề cần giải quyết trong đời sống của học sinh hiện nay.', 'Viết bài văn nghị luận phân tích một tác phẩm thơ mà em đã học.', 'Viết một truyện kể sáng tạo dựa trên một truyện em đã đọc.'], ['Viết bài văn nghị luận phân tích một tác phẩm truyện mà em yêu thích.', 'Viết bài văn nghị luận về một vấn đề cần giải quyết trong đời sống xã hội, đề xuất giải pháp.', 'Viết bài văn thuyết minh về một danh lam thắng cảnh hay di tích lịch sử.']],
  };
  function van(g, term, k) {
    const h = term.endsWith('1') ? 0 : 1, i = (k - 1 + (term.startsWith('ck') ? 1 : 0)) % 3, p = V[g][h][(k - 1) % 3], bai = BAI[g][h][i];
    const qs = p.m.map(([q, c, ...w]) => Object.assign(Q(q, c, w, 'Đọc lại văn bản để tìm căn cứ.'), { pass: p.t, pt: .5, sec: 'I. Đọc hiểu (4 điểm)', ins: 'Chọn đáp án đúng.' }));
    const paper = p.o.map(([q, key], j) => ({ name: `I. Đọc hiểu – Câu ${j + 3}`, max: 1, html: q + (j ? '' : `<details><summary>Xem lại văn bản</summary><div class="passage">${p.t}</div></details>`), key }));
    paper.push({ name: 'II. Viết – Câu 1 (đoạn văn)', max: 2, html: p.w, key: 'Đúng hình thức đoạn văn, đủ độ dài (0,25đ); đúng vấn đề (0,25đ); ý rõ, có lí lẽ, dẫn chứng hoặc cảm xúc cụ thể (1đ); ít lỗi chính tả, diễn đạt (0,25đ); có nét riêng (0,25đ).' });
    paper.push({ name: 'II. Viết – Câu 2 (bài văn)', max: 4, html: bai, key: 'Đủ mở bài, thân bài, kết bài (0,25đ); đúng yêu cầu đề (0,5đ); nội dung thân bài đầy đủ, sắp xếp hợp lí (2,5đ); chính tả, ngữ pháp (0,25đ); sáng tạo, lời văn có hình ảnh (0,5đ).' });
    return { minutes: 90, qs, paper };
  }

  /* ================= TIẾNG ANH ================= */
  // E[lớp][học kì] = { p: [đoạn văn, chỗ {đúng|sai|sai|sai} là ô trống; câu hỏi], o: câu để xếp từ, r: viết lại câu (gốc|gợi ý|đáp án), s: câu hỏi nói }
  const lines = s => s.trim().split('\n').map(x => x.trim());
  const Pg = (t, q) => ({ t, q: lines(q).map(x => x.split('|')) });
  const E = {
    6: [{
      p: [Pg('My name is Mai. I study at a small school near a river. My classroom {has|have|having|to have} big windows, so it is always bright. I like my new school {because|but|so|or} the teachers are kind. At break time, my friends often play badminton, and I read {in|on|to|of} the library. We usually {wear|play|do|study} uniforms from Monday to Friday.', `
          Where is Mai's school?|Near a river|On a mountain|Next to a market|In a big city
          Why does Mai like her new school?|Because the teachers are kind|Because it is big|Because it has a pool|Because she has no homework
          What do her friends do at break time?|Play badminton|Read books|Go swimming|Play the guitar
          When do they wear uniforms?|From Monday to Friday|Only on Monday|Every day|At the weekend`),
        Pg('Nam lives in a flat in Da Nang. There {are|is|be|have} five rooms in the flat. His bedroom is small, but he loves it. There is a desk {next|near|behind|front} to the window and a lamp on the desk. His best friend, Phong, is tall and {has|is|does|gets} short black hair. This Sunday, they {are visiting|visits|visited|visiting} a museum together.', `
          How many rooms are there in Nam's flat?|Five|Four|Six|Three
          Where is the desk?|Next to the window|Behind the door|In the kitchen|Under the lamp
          What does Phong look like?|He is tall with short black hair|He is short with long hair|He is tall with brown hair|He is fat with curly hair
          What are they doing this Sunday?|Visiting a museum|Playing football|Cleaning the flat|Going to the beach`),
        Pg('Tet is the happiest time of the year for my family. Before Tet, we {should|shouldn\'t|can\'t|mustn\'t} clean the house and buy flowers. My mother makes banh chung, and I help {her|she|him|hers}. During Tet, we visit our grandparents and give them {some|any|a|much} presents. Children get lucky money. My brother says Tet is {more|most|much|as} exciting than his birthday.', `
          What do they do before Tet?|Clean the house and buy flowers|Go to school|Play in the park|Visit a museum
          Who makes banh chung?|The writer's mother|The writer's brother|The grandparents|The children
          Who do they visit during Tet?|Their grandparents|Their teachers|Their doctors|Their neighbours' children
          What do children get?|Lucky money|New bikes|Flowers|Books`)],
      o: 'There is a big garden behind my house.|My sister is wearing a blue dress today.|We often play football after school.|How many rooms are there in your flat?|Ha Long Bay is a wonderful place.|You must not litter in the park.|This street is noisier than that street.|What are you doing this weekend?',
      r: `My house has four rooms.|There|There are four rooms in my house.
          It is wrong to pick flowers in the park.|You mustn't|You mustn't pick flowers in the park.
          The Red River is long. The Mekong River is longer.|The Mekong River is|The Mekong River is longer than the Red River.
          It's a good idea to help your mother with the housework.|You should|You should help your mother with the housework.
          Lan has long black hair.|Lan's hair|Lan's hair is long and black.
          The cat is in front of the box.|The box is|The box is behind the cat.`,
      s: ['What is your school like?', 'What do you usually do at break time?', 'Can you describe your best friend?', 'How many rooms are there in your house?', 'What do you do at Tet?', 'What is your neighbourhood like?'] }, {
      p: [Pg('I like watching television in the evening. My favourite programme is The Animal World {because|but|and|or} it is educational. {What|Who|Where|How} do my parents watch? They like the news. My little brother loves cartoons, {but|so|because|or} he only watches them for thirty minutes a day. Last night we {watched|watch|watching|will watch} a film about penguins together.', `
          What is the writer's favourite programme?|The Animal World|The news|Cartoons|A game show
          Why does the writer like it?|Because it is educational|Because it is short|Because it is funny|Because it is new
          How long does the brother watch cartoons a day?|Thirty minutes|One hour|Two hours|Ten minutes
          What was the film about?|Penguins|Cars|Robots|Football`),
        Pg('Last summer, my family {went|go|goes|going} to London. It is a big and busy city. We visited Big Ben and took a lot {of|from|with|in} photos. The weather was cool, so we {wore|wear|wears|wearing} jackets. The food was expensive, but the people were friendly. I bought a postcard for my friend. That postcard is now on {her|hers|she|herself} wall.', `
          When did they go to London?|Last summer|Last winter|Last week|Last month
          What was the weather like?|Cool|Hot|Snowy|Very hot and dry
          What did the writer say about the food?|It was expensive|It was cheap|It was cold|It was too sweet
          Where is the postcard now?|On the friend's wall|In the writer's bag|At Big Ben|In a shop`),
        Pg('In the future, we {will|did|are|have} live in smart houses. Robots might {do|does|did|doing} the housework and look after the garden. If we use solar energy, the air {will be|was|is being|been} cleaner. My house will have a big screen on the wall, so I can talk to my friends {in|on|at|by} other countries. I think life will be more comfortable.', `
          What might robots do in the future?|The housework|Our homework at school|Drive to the moon|Teach music
          What will happen if we use solar energy?|The air will be cleaner|The air will be dirty|Robots will stop|Houses will be small
          Where will the big screen be?|On the wall|In the garden|On the roof|Under the bed
          What does the writer think about life in the future?|It will be more comfortable|It will be boring|It will be harder|It will be the same`)],
      o: 'We watched an interesting film last night.|Do not throw rubbish on the street.|Tokyo is one of the busiest cities.|Robots will do the housework for us.|What programme do you like best?|She did not play tennis yesterday.|We should reuse old plastic bottles.|I like cartoons because they are funny.',
      r: `Nam is a good football player.|Nam plays|Nam plays football well.
          The film was boring, but we watched it to the end.|Although|Although the film was boring, we watched it to the end.
          Don't cut down the trees, or we will have less fresh air.|If we cut down the trees,|If we cut down the trees, we will have less fresh air.
          This is my book.|This book is|This book is mine.
          No robot in the show is stronger than ASIMO.|ASIMO is the|ASIMO is the strongest robot in the show.
          It is possible that we will live on the Moon.|We might|We might live on the Moon.`,
      s: ['What is your favourite TV programme? Why?', 'What sport do you like?', 'Which city would you like to visit?', 'What will your future house be like?', 'What do you do to protect the environment?', 'What can robots do for us?'] }],
    7: [{
      p: [Pg('My hobby is making model cars. I started it two years {ago|before|last|since}. I collect old boxes and bottles, and then I {turn|turns|turning|turned} them into small cars. My father thinks it is a good hobby because it {is|are|be|were} cheap and creative. I also enjoy {giving|give|gave|gives} my models to children in my neighbourhood.', `
          When did the writer start the hobby?|Two years ago|Two months ago|Last week|Four years ago
          What does the writer use?|Old boxes and bottles|New toys|Wood and glass|Stones
          What does the father think about the hobby?|It is cheap and creative|It is expensive|It is boring|It is dangerous
          Who gets the models?|Children in the neighbourhood|The writer's teacher|The father|A toy shop`),
        Pg('To stay healthy, you should eat {more|most|much|little} vegetables and less junk food. Drink enough water, but avoid {soft|hard|loud|heavy} drinks. Doing exercise every day {helps|help|helping|to help} you keep fit and sleep well. Do not stay up late {or|so|but|because} you will feel tired in the morning. Small changes can bring big results.', `
          What should you eat less?|Junk food|Vegetables|Fruit|Fish
          What helps you keep fit and sleep well?|Doing exercise every day|Drinking soft drinks|Staying up late|Watching TV
          What happens if you stay up late?|You feel tired in the morning|You sleep better|You become taller|You eat more vegetables
          What is the passage about?|How to stay healthy|How to cook|How to play sports|How to sleep in class`),
        Pg('Last month, our class {volunteered|volunteer|volunteers|volunteering} at a home for old people. We cleaned the garden, cooked lunch and {sang|sing|sung|singing} some songs. One woman said the soup was as {delicious|more delicious|most delicious|deliciously} as her daughter\'s. We {didn\'t|don\'t|aren\'t|weren\'t} feel tired at all. We are going to come back next month.', `
          Where did the class volunteer?|At a home for old people|At a hospital|At a primary school|In a park
          What did they cook?|Lunch|Breakfast|Dinner|A cake
          What did the woman like?|The soup|The garden|The songs|The bread
          When are they going to come back?|Next month|Next week|Next year|Tomorrow`)],
      o: 'My brother enjoys collecting old coins.|We donated books to homeless children.|She does not eat much junk food.|How often do you do exercise?|There is some milk in the fridge.|He is as tall as his father.|My class starts at seven o\'clock.|They helped old people last summer.',
      r: `Lan likes to draw pictures.|Lan enjoys|Lan enjoys drawing pictures.
          Pop music is exciting. Rock music is exciting, too.|Pop music is as|Pop music is as exciting as rock music.
          My bike is different from yours.|My bike isn't|My bike isn't the same as yours.
          What is the price of a bowl of noodles?|How much|How much is a bowl of noodles?
          Don't eat too much sugar. It's not good for you.|You shouldn't|You shouldn't eat too much sugar.
          We began to do volunteer work in 2022.|We started|We started doing volunteer work in 2022.`,
      s: ['What is your hobby? Why do you like it?', 'What do you do to stay healthy?', 'Have you ever done any community service?', 'What kind of music do you like?', 'What is your favourite food?', 'What is your school famous for?'] }, {
      p: [Pg('I go to school by bike every day. It {is|has|does|makes} about two kilometres from my house to school. {Although|Because|So|But} the road is short, I always wear a helmet. We {should|shouldn\'t|don\'t|can\'t} look carefully before we turn left or right. My father says we must obey traffic {signs|jams|noise|buses} to keep safe.', `
          How does the writer go to school?|By bike|On foot|By bus|By car
          How far is it from the house to school?|About two kilometres|About five kilometres|About ten kilometres|About one hundred metres
          What does the writer always wear?|A helmet|A coat|A uniform|A hat
          Why must we obey traffic signs?|To keep safe|To go faster|To save money|To make friends`),
        Pg('Last night I watched a comedy {called|calling|call|calls} "The Funny Chef". It is about a man who cannot cook but opens a restaurant. {Although|However|Because|So} the story is simple, the acting is excellent. The ending is {surprising|surprised|surprise|surprisingly}. I laughed from beginning to end. {However|Although|Because|If}, my sister found it too long.', `
          What kind of film is "The Funny Chef"?|A comedy|A horror film|A documentary|A cartoon
          What does the writer say about the acting?|It is excellent|It is terrible|It is boring|It is slow
          What is the man's problem?|He cannot cook|He has no money|He is ill|He is too old
          What did the sister think of the film?|It was too long|It was too short|It was scary|It was perfect`),
        Pg('Nowadays, we {use|uses|are used|using} a lot of energy at home and at school. Coal and oil are running out, so we {are looking|look at|looked|looks} for other sources now. Solar energy is clean and will never run {out|off|in|up}. Some people say it {will|did|has|was} be cheaper in the future. We can also save energy by turning off the lights when we leave a room.', `
          What are running out?|Coal and oil|Sun and wind|Water and light|Schools
          What is good about solar energy?|It is clean and will never run out|It is dirty|It is easy to finish|It only works at night
          What might happen to solar energy in the future?|It will be cheaper|It will run out|It will disappear|It will be forbidden
          How can we save energy?|By turning off the lights when we leave a room|By opening the fridge|By using more coal|By leaving the TV on`)],
      o: 'It is about three kilometres to the station.|You should not ride a bike too fast.|Although it rained, we went to the festival.|We are using solar energy now.|People will travel in flying cars.|What do you think of the film?|She was late because of the traffic.|London is the capital of England.',
      r: `The distance from my house to the market is one kilometre.|It is|It is one kilometre from my house to the market.
          The film was long, but it was interesting.|Although|Although the film was long, it was interesting.
          It's not a good idea to cycle on the pavement.|You shouldn't|You shouldn't cycle on the pavement.
          This bus belongs to them.|This bus is|This bus is theirs.
          People plan to build a wind farm here next year.|People are going|People are going to build a wind farm here next year.
          The boy is very careful when he rides his bike.|The boy rides|The boy rides his bike very carefully.`,
      s: ['How do you go to school?', 'How far is it from your house to school?', 'What kind of films do you like?', 'Tell me about a festival you know.', 'How do you save energy at home?', 'Which English-speaking country would you like to visit?'] }],
    8: [{
      p: [Pg('Teenagers today have many ways to spend their leisure time. Some are keen {on|in|at|of} surfing the net, while others prefer {playing|play|played|plays} sports outdoors. My cousin is crazy {about|with|for|to} doing DIY. She makes paper flowers and bracelets. She says making things by hand helps her relax {after|since|between|among} a long day at school.', `
          What do some teenagers like doing?|Surfing the net|Cleaning the house|Growing rice|Cooking for a restaurant
          What is the cousin crazy about?|Doing DIY|Playing football|Reading comics|Singing
          What does she make?|Paper flowers and bracelets|Model cars|Cakes|Clothes
          Why does she like making things by hand?|It helps her relax|It makes her rich|It is her homework|It is easy to sell`),
        Pg('My uncle lives in the countryside. Life there is {slower|more slowly|slow|slowest} than in the city, but people work harder at harvest time. They get up {earlier|early|earliest|more early} than city people do. In the evening, children fly kites, and old people chat under the trees. My uncle says he {would|does|has|is} never move to the city {because|although|so|but} he loves the fresh air.', `
          Where does the uncle live?|In the countryside|In the city centre|On an island|Near an airport
          When do people work harder?|At harvest time|In the evening|At the weekend|In winter only
          What do children do in the evening?|Fly kites|Watch films|Chat under the trees|Work in the fields
          Why will the uncle not move to the city?|He loves the fresh air|He has no money|He is too busy|He hates driving`),
        Pg('Viet Nam has 54 ethnic groups. Many of {them|they|their|theirs} live in the mountains. The Thai people often live in stilt houses, which keep them safe {from|of|with|at} wild animals. They are famous for their beautiful cloth. {The|A|An|Any} women weave it at home. At festivals, visitors can enjoy five-colour sticky rice and {watch|watches|to watch|watched} traditional dances.', `
          How many ethnic groups are there in Viet Nam?|54|45|64|50
          What do Thai people often live in?|Stilt houses|Flats|Tents|Boats
          What are they famous for?|Their beautiful cloth|Their cars|Their films|Their ships
          What can visitors watch at festivals?|Traditional dances|Football matches|Fashion shows|Boat building`)],
      o: 'She is interested in making paper flowers.|Farmers work harder in the harvest season.|My cousin enjoys surfing the net.|You should finish your homework first.|He runs faster than his brother.|Many ethnic groups live in the mountains.|We have a custom of visiting relatives.|If it rains, we will stay at home.',
      r: `My sister likes gardening very much.|My sister is keen|My sister is keen on gardening.
          Nam drives more carefully than Ba.|Ba drives|Ba drives less carefully than Nam.
          Study hard or you will fail the test.|If you don't|If you don't study hard, you will fail the test.
          He was ill. He went to school. (however)|He was ill;|He was ill; however, he went to school.
          I don't like staying up late.|I dislike|I dislike staying up late.
          Lan is a faster swimmer than Hoa.|Lan swims|Lan swims faster than Hoa.`,
      s: ['What do you do in your leisure time?', 'Would you like to live in the city or in the countryside? Why?', 'What problems do teenagers have today?', 'Tell me about an ethnic group in Viet Nam.', 'What customs does your family have?', 'How is your lifestyle different from your grandparents\'?'] }, {
      p: [Pg('Our school started a green club last year. {When|Until|Although|Unless} we began, there were only ten members. Now there are over sixty. Every Friday, we collect used paper and {take|takes|taking|took} it to a recycling centre. We also ask the canteen not to use single-use {products|producers|produce|producing}. As soon as the rain {stops|stopped|will stop|stopping}, we will plant twenty trees behind the library.', `
          How many members were there at first?|Ten|Sixty|Twenty|Fifty
          What do they do every Friday?|Collect used paper|Plant trees|Clean the canteen|Read in the library
          Where do they take the paper?|To a recycling centre|To the library|To the canteen|To a bookshop
          What will they do after the rain stops?|Plant twenty trees|Go home|Collect plastic|Paint the walls`),
        Pg('Yesterday afternoon, we {were having|have|are having|had been} lunch when the wind suddenly became strong. My father {turned|turns|was turning|turning} on the radio. The reporter said a storm was coming. While my mother was packing food and water, I {was closing|close|am closing|closes} all the windows. Luckily, no one was {hurt|hurts|hurting|to hurt}, but the storm destroyed two trees in our garden.', `
          What were they doing when the wind became strong?|Having lunch|Sleeping|Watching a film|Playing outside
          Who was packing food and water?|The mother|The father|The writer|The reporter
          How did they learn about the storm?|From the radio|From a newspaper|From a neighbour|From school
          What did the storm destroy?|Two trees|The house|The radio|The windows`),
        Pg('My aunt often shops online. She says it is {convenient|convenience|conveniently|inconvenience} because she can buy things at any time. She {always|never ever|hardly|rarely} checks the reviews before she buys something, so she has few problems. My grandmother, {however|although|because|so}, prefers the open-air market. She enjoys bargaining and {meeting|meet|meets|met} her friends there.', `
          Why does the aunt like shopping online?|She can buy things at any time|It is always free|She can meet friends|She likes bargaining
          What does she do before she buys something?|Checks the reviews|Calls the grandmother|Goes to the market|Draws a picture
          Where does the grandmother prefer to shop?|At the open-air market|In a supermarket|Online|At a shopping centre
          What does the grandmother enjoy?|Bargaining and meeting friends|Reading reviews|Using a computer|Staying at home`)],
      o: 'We should reduce plastic waste at school.|I was sleeping when the storm hit.|She always compares prices before buying.|He said that he liked science.|Turn off the lights before you leave.|The volcano erupted while people were sleeping.|We will be learning online next year.|Mars is smaller than the Earth.',
      r: `“I live near the sea,” Nam said.|Nam said that|Nam said that he lived near the sea.
          Finish your homework, and then you can watch TV.|You can watch TV after|You can watch TV after you finish your homework.
          “Do you like science?” she asked me.|She asked me|She asked me if I liked science.
          During my walk home, I saw an accident.|While I was|While I was walking home, I saw an accident.
          She goes to the supermarket once a week.|How often|How often does she go to the supermarket?
          “We are doing an experiment,” they said.|They said that|They said that they were doing an experiment.`,
      s: ['What do you do to protect the environment?', 'Do you prefer shopping online or at a market? Why?', 'What should people do before a storm?', 'How will we communicate in the future?', 'Which invention do you like best? Why?', 'Do you think there is life on other planets?'] }],
    9: [{
      p: [Pg('My village is well known {for|of|in|with} its conical hats. My grandparents taught my mother how {to make|make|making|made} them, and she is passing the skill {down|up|off|away} to me. First, we dry the leaves in the sun. Then we sew them onto a bamboo frame. Many tourists come to our workshop to find {out|in|off|over} how a hat is made. I am proud of our community.', `
          What is the village known for?|Conical hats|Pottery|Silk|Paintings
          Who taught the writer's mother?|The writer's grandparents|Tourists|A teacher|The writer
          What do they do first?|Dry the leaves in the sun|Sew the leaves|Buy a frame|Paint the hats
          Why do tourists come to the workshop?|To find out how a hat is made|To sell bamboo|To dry leaves|To learn English`),
        Pg('Living in a big city has both good and bad points. There are more jobs, and public transport is {convenient|convenience|conveniently|conveniences} for most people. However, the bigger the city is, the {more|most|much|many} crowded it becomes. My cousin moved to Ho Chi Minh City last year. At first, she couldn\'t get {used|use|using|uses} to the noise, but now she gets {around|over|off|down} easily by metro.', `
          What is good about living in a big city?|There are more jobs|It is quiet|It is cheap|There is no traffic
          What happens when a city gets bigger?|It becomes more crowded|It becomes quieter|It has fewer people|It has no buses
          When did the cousin move to the city?|Last year|Last month|Two years ago|Last week
          How does she get around now?|By metro|By bike|By taxi|On foot`),
        Pg('My grandfather often tells me about his childhood. He {used to|uses to|is used to|using} walk five kilometres to school. There was no electricity, so he studied by an oil lamp. He wishes he {had|has|have|will have} a camera at that time, because he has no photos of his school. I have {never|ever|yet|already} lived without the Internet, so his stories are really interesting {to|of|by|at} me.', `
          How did the grandfather go to school?|On foot|By bike|By bus|By boat
          What did he study by?|An oil lamp|Electric light|Candles only|The Internet
          Why does he have no photos of his school?|He had no camera|He lost them|He gave them away|He did not like photos
          What does the writer think of the stories?|They are really interesting|They are boring|They are too long|They are not true`)],
      o: 'My grandmother taught me how to make lanterns.|The more you practise, the better you get.|We used to live in a small house.|I have never been to Hue before.|This artisan has worked here for years.|She suggested visiting the old village.|You should not stay up too late.|I wish I had more free time.',
      r: `He lived in the countryside when he was young, but now he doesn't.|He used|He used to live in the countryside.
          If the city is bigger, it is noisier.|The bigger|The bigger the city is, the noisier it is.
          I don't have a bicycle, and I want one.|I wish|I wish I had a bicycle.
          This is the first time I have eaten this food.|I have never|I have never eaten this food before.
          She started working here five years ago.|She has|She has worked here for five years.
          “Let's visit the pottery village,” Nam said.|Nam suggested|Nam suggested visiting the pottery village.`,
      s: ['What is your local area famous for?', 'What are the advantages of living in a city?', 'How do you manage stress before exams?', 'What did your grandparents use to do?', 'Tell me about an experience you will never forget.', 'How has life in Viet Nam changed?'] }, {
      p: [Pg('Ha Long Bay, {which|who|where|whose} is in the north of Viet Nam, attracts millions of visitors every year. The bay {is known|knows|known|is knowing} for its thousands of limestone islands. Many visitors choose to stay overnight on a boat so that they can {watch|watches|watched|to watch} the sunrise. However, too much rubbish may damage the site, so tourists {are asked|ask|asking|asked to} not to use plastic bags.', `
          Where is Ha Long Bay?|In the north of Viet Nam|In the south of Viet Nam|In the Central Highlands|In Thailand
          What is the bay known for?|Its limestone islands|Its deserts|Its high buildings|Its snow
          Why do visitors stay overnight on a boat?|To watch the sunrise|To save money|To catch fish|To clean the bay
          What are tourists asked not to use?|Plastic bags|Cameras|Boats|Phones`),
        Pg('English is spoken in many countries, but it is not the same {everywhere|nowhere|somewhere else|anyone}. A flat in Britain {is called|calls|called|is calling} an apartment in the USA. People {who|which|whose|where} learn English should listen to different accents. My teacher, {whose|who|which|that} husband is from Singapore, often tells us funny stories about words that have different meanings.', `
          What is the American word for "flat"?|Apartment|House|Building|Room
          What should learners of English do?|Listen to different accents|Learn only one accent|Avoid stories|Stop reading
          Where is the teacher's husband from?|Singapore|Britain|The USA|Australia
          What are the teacher's stories about?|Words with different meanings|Her holidays|Her childhood|Famous buildings`),
        Pg('I am interested {in|on|at|of} becoming a mechanic. My parents wanted me to be a doctor, but they changed {their|them|theirs|they} minds after I repaired our old washing machine. If I {had|have|has|will have} enough money, I would open a small workshop. My uncle advised me {to take|take|taking|took} a vocational course after grade 9. He says a good job is the one that you enjoy and do well.', `
          What does the writer want to be?|A mechanic|A doctor|A teacher|A driver
          What did the writer repair?|A washing machine|A car|A computer|A bike
          What did the uncle advise?|Taking a vocational course|Becoming a doctor|Leaving school now|Buying a workshop
          What is a good job, according to the uncle?|One that you enjoy and do well|One that is easy|One near home|One with long holidays`)],
      o: 'The book that I bought is interesting.|This cave was discovered many years ago.|If I were you, I would save water.|He asked me where I was from.|English is spoken in many countries.|She wants to become a tour guide.|We should protect our planet from pollution.|The phone which he uses is expensive.',
      r: `They built this bridge in 2015.|This bridge|This bridge was built in 2015.
          The girl is my cousin. She won the prize.|The girl who|The girl who won the prize is my cousin.
          I don't have enough time, so I can't join the club.|If I had|If I had enough time, I could join the club.
          “Where do you live?” he asked me.|He asked me|He asked me where I lived.
          People speak English all over the world.|English|English is spoken all over the world.
          I last visited that cave three years ago.|I haven't|I haven't visited that cave for three years.`,
      s: ['Which natural wonder would you like to visit? Why?', 'What do you do before a trip?', 'How do you learn English?', 'What can we do to protect the Earth?', 'Which electronic device do you use most?', 'What job would you like to do in the future?'] }],
  };
  const cut = t => t.replace(/\{([^|}]+)[^}]*\}/g, '$1');
  function en(g, term, k, { gen, seen, take }) {
    const D = E[g][term.endsWith('1') ? 0 : 1], ord = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2], [2, 1, 0]][(k - 1) % 6], [L, C, R] = ord.map(i => D.p[i]), out = [], paper = [];
    const add = (l, sec, ins) => l.forEach(q => out.push(Object.assign(q, { sec, ins, pt: .25 })));
    // Listening: 4 câu nghe từ, 4 câu nghe cả đoạn
    const ws = [...new Map(wordsForGrade(g).filter(w => /^[a-z]{4,}( [a-z]+)?$/i.test(w[0])).map(w => [w[0], w])).values()];
    add(sample(ws, 4).map(w => { const near = shuf(ws.filter(x => x[0] !== w[0] && x[1] !== w[1])).sort((a, b) => (b[0][0] === w[0][0]) - (a[0][0] === w[0][0])).slice(0, 3); return Object.assign(Q('🎧 Listen and choose the word you hear.', w[0], near.map(x => x[0]), `${w[0]} = ${w[1]}`), { say: w[0], lang: 'en-US' }); }), 'A. LISTENING (2 điểm)', 'Bấm 🔊 Nghe.');
    add(L.q.map(([q, c, ...w]) => Object.assign(Q(`🎧 Listen to the passage and answer: <b>${q}</b>`, c, w, `Bài nghe: ${cut(L.t)}`), { say: cut(L.t), lang: 'en-US' })), 'A. LISTENING (2 điểm)', 'Nghe cả đoạn, có thể nghe lại hai lần.');
    // Language: phát âm, từ vựng, ngữ pháp theo Unit của kì
    const pr = [pronQ(g)]; for (let i = 0; i < 40 && pr.length < 2; i++) { const q = pronQ(g); if (!q.ch.some(c => pr[0].ch.includes(c))) pr.push(q); } if (pr.length < 2) pr.push(pronQ(g));
    add(pr, 'B. LANGUAGE (2 điểm)', 'Choose the best answer.');
    const plainQ = q => q.type === 'mc' && !q.pass && !q.say && q.ch.length === 4 && !/phát âm/.test(q.q) ? q : null;
    add(take(gen, 6, seen, q => { const x = plainQ(q); return x && (/___|_{2,}|…/.test(x.q) || Math.random() < .25) ? x : null; }), 'B. LANGUAGE (2 điểm)', 'Choose the best answer.');
    // Reading
    let n = 0; const gaps = [], text = C.t.replace(/\{([^}]+)\}/g, (_, x) => { gaps.push(x.split('|')); return `<b>(${++n}) ______</b>`; });
    add(gaps.map(([c, ...w], i) => Object.assign(Q(`Choose the best word for blank (${i + 1}).`, c, w, cut(C.t)), { pass: text })), 'C. READING (2 điểm)', 'Read and fill in the blanks.');
    add(R.q.map(([q, c, ...w]) => Object.assign(Q(q, c, w, 'Đọc lại đoạn văn để tìm ý trả lời.'), { pass: cut(R.t) })), 'C. READING (2 điểm)', 'Read the passage and answer.');
    // Writing
    add(sample(D.o.split('|'), 4).map(s => { const ts = s.replace(/([.?!])$/, ' $1').split(/\s+/); return { type: 'order', q: 'Order the words to make a sentence.', tiles: shuf(ts), ans: ts.join(' '), full: s }; }), 'D. WRITING (2 điểm)', 'Order the words.');
    const rw = sample(lines(D.r).map(x => x.split('|')), 4);
    paper.push({ name: 'D. Writing – Viết lại câu', max: 1, html: `Rewrite the sentences so that the meaning stays the same (mỗi câu 0,25đ):<ol>${rw.map(([a, b]) => `<li>${a}<br>→ <b>${b}</b> ……………</li>`).join('')}</ol>`, key: rw.map((x, i) => `${i + 1}) ${x[2]}`).join(' ') + ' (Câu khác đúng ngữ pháp, đúng nghĩa vẫn cho điểm.)' });
    const sp = sample(D.s, 3);
    paper.push({ name: 'E. Speaking (nói)', max: 2, html: `Bố mẹ hỏi, con trả lời 2–3 câu bằng tiếng Anh cho mỗi câu hỏi:<ol>${sp.map(x => `<li><b>${x}</b> <button class="say sm" data-say="${esc(x)}" data-lang="en-US">🔊</button></li>`).join('')}</ol>`, key: 'Trả lời đúng ý (1đ); nói rõ, phát âm dễ hiểu (0,5đ); câu đúng ngữ pháp, có mở rộng ý (0,5đ).' });
    return { minutes: 60, qs: out, paper };
  }

  Object.assign(window.DETHI3, { van, en, N_VAN: 3, DATA: { V, E, BAI } });
})();

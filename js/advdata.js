/* PandaSchool – dữ liệu Phiêu lưu của Gấu (23/12/2026): cốt truyện 12 vùng, chiêu của quái, cảnh nền, lời giới thiệu bộ sưu tập.
   Nạp trước adventure.js. Cốt truyện tự viết: Bóng Quên thổi bay 8 trang của Cuốn Sách Trí Tuệ, mỗi Boss giữ một trang.
   Phần 2 (vùng 9–12): sách đủ trang nhưng chữ bị nhạt, phải tìm 4 Giọt Mực Thần. ZONES, BLESS: các khu và phép giúp của Tháp Thử Thách. */
'use strict';
window.ADVD = (() => {
  /* chiêu: [biểu tượng, tên, luật chơi cho bé đọc] */
  const TRICK = {
    armor: ['🛡️', 'Giáp cứng', 'Có lớp giáp, đánh chỉ mất nửa máu. Trả lời đúng 2 câu liền thì giáp vỡ.'],
    quick: ['💨', 'Ra đòn nhanh', 'Con trả lời sai thì bị đánh đau hơn. Đọc kĩ rồi hãy chọn.'],
    poison: ['☠️', 'Nọc độc', 'Trả lời sai là trúng độc. Đúng câu kế tiếp thì hết độc, sai nữa thì mất thêm nhiều máu.'],
    regen: ['💚', 'Hồi máu', 'Mỗi lần con trả lời sai, quái hồi lại máu.'],
    rage: ['😡', 'Nổi giận', 'Còn dưới nửa máu thì quái đánh mạnh hơn. Hạ nó thật nhanh!'],
    freeze: ['❄️', 'Đóng băng', 'Trả lời sai thì kỹ năng bị đóng băng cho tới khi con trả lời đúng.'],
    charge: ['⚡', 'Tụ lực', 'Cứ 3 câu quái tụ lực một lần. Câu đó đúng thì phản đòn rất mạnh, sai thì mất máu gấp đôi.'],
    summon: ['👥', 'Gọi bạn', 'Còn nửa máu thì gọi bạn ra đỡ đòn thay.'],
    ink: ['🌫️', 'Phun sương', 'Sương che các đáp án trong 3 giây. Tranh thủ đọc kĩ câu hỏi nhé!'],
    swap: ['🔀', 'Đảo chỗ', 'Sau 4 giây các đáp án đổi chỗ cho nhau. Nhìn kĩ nội dung, đừng nhớ vị trí!'],
    clock: ['⏳', 'Đồng hồ cát', 'Mỗi câu có giờ đếm ngược. Hết giờ là quái ra đòn. Bình tĩnh, giờ vẫn đủ để đọc kĩ.'],
    echo: ['🔁', 'Tiếng vọng', 'Trả lời sai thì câu đó vọng lại ngay. Lần này làm đúng sẽ đánh mạnh gấp rưỡi!'],
  };
  /* chiêu của 5 quái mỗi vùng, rồi [chiêu 1, chiêu 2] của Boss (đổi khi còn nửa máu) */
  const TR = [
    ['regen', 'poison', 'quick', 'poison', 'rage', ['armor', 'rage']],
    ['quick', 'armor', 'poison', 'rage', 'charge', ['poison', 'charge']],
    ['armor', 'poison', 'ink', 'rage', 'quick', ['ink', 'summon']],
    ['freeze', 'regen', 'quick', 'charge', 'armor', ['freeze', 'armor']],
    ['summon', 'quick', 'armor', 'rage', 'charge', ['charge', 'rage']],
    ['ink', 'regen', 'poison', 'freeze', 'summon', ['ink', 'regen']],
    ['quick', 'charge', 'rage', 'summon', 'ink', ['charge', 'quick']],
    ['armor', 'summon', 'charge', 'armor', 'freeze', ['summon', 'ink']],
    ['swap', 'quick', 'echo', 'charge', 'swap', ['swap', 'rage']],
    ['regen', 'echo', 'poison', 'swap', 'summon', ['regen', 'echo']],
    ['clock', 'ink', 'armor', 'echo', 'clock', ['clock', 'charge']],
    ['swap', 'clock', 'echo', 'rage', 'freeze', ['echo', 'swap']],
  ];
  /* cảnh nền trận đánh: [trên trời, dưới đất, màu đất] */
  const SCENE = [
    [['☁️', '🐦', '☁️'], ['🎋', '🌿', '🍄', '🎋'], '#81c784'],
    [['☀️', '☁️'], ['🌵', '🪨', '🐚', '🌵'], '#ffcc80'],
    [['🫧', '🐠', '🫧'], ['🪸', '🐚', '🌿', '🪸'], '#4fc3f7'],
    [['❄️', '☁️', '❄️'], ['🌲', '⛄', '🪨', '🌲'], '#cfe8f7'],
    [['💨', '🔥'], ['🌋', '🪨', '🔥', '🪨'], '#a1665e'],
    [['🌙', '🦇', '☁️'], ['🕯️', '🪦', '🕸️', '🕯️'], '#7e6ba8'],
    [['⚡', '☁️', '🌤️'], ['☁️', '☁️', '🌈', '☁️'], '#b0bec5'],
    [['⭐', '🪐', '✨'], ['🌑', '🛰️', '⭐', '🌑'], '#7986cb'],
    [['🎈', '☁️', '🚁'], ['🏢', '🚦', '🌳', '🏢'], '#b0a8b9'],
    [['🍬', '☁️', '🍬'], ['🍭', '🧁', '🍩', '🍭'], '#f48fb1'],
    [['🫧', '🐟', '🫧'], ['🏺', '🗿', '🐚', '🏺'], '#4db6ac'],
    [['✨', '🌙', '✨'], ['🪞', '🕯️', '🌹', '🪞'], '#9fa8da'],
  ];
  /* nhân vật và lời thoại: g = Gấu, n = nhân vật của vùng */
  const STORY = [
    { npc: ['👴', 'Ông Tre'], pg: 'Trang Chăm Chỉ',
      a: ['n|Gấu ơi, có chuyện rồi! Đêm qua Bóng Quên bay tới, thổi tung Cuốn Sách Trí Tuệ thành 8 trang, bay mất hết!', 'g|Bóng Quên là ai vậy ông?', 'n|Là cái bóng lớn lên mỗi khi ai đó học xong rồi quên luôn. Không có sách, cả làng sẽ quên hết những điều đã học.', 'n|Trang đầu tiên rơi vào Rừng Tre Xanh, bị Khỉ Đột giữ. Cháu dùng những điều đã học để lấy lại nhé!', 'g|Vâng! Cháu đi ngay đây!'],
      b: ['n|Cháu làm được rồi! Đây là Trang Chăm Chỉ: mỗi ngày học một chút, đi rất xa cũng tới.', 'g|Còn 7 trang nữa. Tiếp theo là đâu hả ông?', 'n|Gió thổi về phía Sa Mạc Cát Vàng. Đi cẩn thận nhé cháu!'] },
    { npc: ['🧕', 'Cô Lạc Đà'], pg: 'Trang Kiên Trì',
      a: ['n|Chào Gấu nhỏ! Sa mạc này đi mãi mới thấy một giếng nước. Ai nản lòng là quay về giữa đường.', 'g|Cháu tìm trang sách bị gió thổi tới đây ạ.', 'n|Vua Bọ Cạp giấu nó dưới cồn cát. Nó có nọc độc: lỡ sai một câu thì bình tĩnh làm đúng câu sau nhé.'],
      b: ['n|Cháu không bỏ cuộc lần nào! Trang Kiên Trì là của cháu.', 'g|Cảm ơn cô! Cháu nghe thấy tiếng sóng ở phía kia.', 'n|Đó là Biển Xanh Thẳm. Bạn Rùa ở đó sẽ giúp cháu.'] },
    { npc: ['🐢', 'Bạn Rùa'], pg: 'Trang Bình Tĩnh',
      a: ['n|Suỵt… nói khẽ thôi. Mực Khổng Lồ đang ngủ trên trang sách.', 'g|Nghe nói nó hay phun mực đen che hết mọi thứ?', 'n|Ừ. Lúc bị che, bạn đừng vội. Đọc kĩ câu hỏi trước, mực tan thì chọn vẫn kịp.'],
      b: ['n|Bạn bình tĩnh thật đấy! Trang Bình Tĩnh rất hợp với bạn.', 'g|Nhờ bạn chỉ cho mình mà. Ơ, nước biển lạnh dần rồi…', 'n|Phía trước là Núi Băng. Nhớ mặc ấm vào!'] },
    { npc: ['🐧', 'Cụ Cánh Cụt'], pg: 'Trang Cẩn Thận',
      a: ['n|Đường trên núi trơn lắm. Cháu bước vội là ngã ngay.', 'g|Cháu sẽ đi thật chậm ạ.', 'n|Làm bài cũng vậy. Rồng Băng thích nhất những bạn làm vội: sai một câu là nó đóng băng hết kỹ năng.'],
      b: ['n|Trang Cẩn Thận đây. Đọc kĩ đề, làm xong nhớ soát lại.', 'g|Mới đó mà được nửa cuốn sách rồi!', 'n|Nửa sau khó hơn đấy. Kìa, Núi Lửa Đỏ đang bốc khói.'] },
    { npc: ['👩‍🚒', 'Chị Lửa Nhỏ'], pg: 'Trang Dũng Cảm',
      a: ['n|Đứng lại! Phía trước toàn dung nham. Em không sợ à?', 'g|Em có sợ. Nhưng em vẫn muốn đi tiếp.', 'n|Biết sợ mà vẫn làm mới là dũng cảm. Rồng Lửa hay tụ lực. Lúc đó em trả lời đúng thì đòn của nó bật ngược lại!'],
      b: ['n|Em phản đòn đẹp quá! Trang Dũng Cảm thuộc về em.', 'g|Chị ơi, sao trời tối sầm lại thế?', 'n|Lâu Đài Bóng Đêm đấy. Nghe nói Bóng Quên từng sống ở đó.'] },
    { npc: ['🦉', 'Thầy Cú'], pg: 'Trang Ghi Nhớ',
      a: ['n|Ta canh thư viện của lâu đài này đã lâu. Bóng Quên lớn lên từ những câu làm sai mà không ai xem lại.', 'g|Vậy muốn nó nhỏ đi thì phải làm sao ạ?', 'n|Câu nào sai, hãy gặp lại nó và làm cho đúng. Mỗi lần như thế, Bóng Quên nhỏ đi một chút.'],
      b: ['n|Trang Ghi Nhớ: sai không đáng sợ, sai mà không sửa mới đáng tiếc.', 'g|Cháu nhớ rồi, thưa thầy!', 'n|Hai trang cuối bay lên trời. Leo cầu mây này để tới Đảo Mây Sấm nhé.'] },
    { npc: ['🧚', 'Tiên Mây'], pg: 'Trang Tự Tin',
      a: ['n|Bạn lên được tới đây ư? Ít ai leo nổi cầu mây lắm.', 'g|Mình đi từng bậc một thôi.', 'n|Sư Tử Sấm gầm rất to để người ta run mà chọn bừa. Bạn cứ tin vào điều mình đã học.'],
      b: ['n|Tiếng gầm không làm bạn đổi ý. Đó là Trang Tự Tin!', 'g|Chỉ còn một trang nữa. Nó ở đâu?', 'n|Ngoài kia, giữa Thiên Hà Xa Xôi. Lên tàu của mình đi!'] },
    { npc: ['👩‍🚀', 'Cô Phi Hành Gia'], pg: 'Trang Ước Mơ',
      a: ['n|Trang cuối cùng đang trôi quanh hành tinh kia. Vua Ngân Hà giữ nó, và Bóng Quên trốn ngay sau lưng hắn.', 'g|Cháu đã có 7 trang rồi. Cháu sẵn sàng!', 'n|Hãy dùng tất cả những gì cháu học được: chăm chỉ, kiên trì, bình tĩnh, cẩn thận, dũng cảm, ghi nhớ, tự tin.'],
      b: ['n|Trang Ước Mơ! Cuốn Sách Trí Tuệ đủ 8 trang rồi!', 'g|Nhìn kìa, Bóng Quên đang nhỏ lại… bé xíu như hạt đậu.', 'n|Nó sẽ không biến mất đâu. Ai lười ôn bài là nó lại lớn lên.', 'g|Vậy cháu sẽ ôn bài mỗi ngày!', 'n|Phần thưởng cho cháu: cửa Tháp Thử Thách đã mở. Tháp cao mãi không hết, thử xem cháu lên được tầng mấy!'] },
    { npc: ['👷', 'Bác Thợ Xây'], pg: 'Giọt Mực Tò Mò',
      a: ['n|Gấu ơi, xem lại Cuốn Sách Trí Tuệ đi! Sách đủ trang rồi mà chữ đang nhạt dần kìa.', 'g|Ơ, chữ mờ hết cả! Phải làm sao bây giờ hả bác?', 'n|Phải tô lại bằng bốn Giọt Mực Thần. Giọt đầu tiên nằm trong Thành Phố Lộn Ngược này.', 'n|Ở đây mọi thứ cứ đổi chỗ xoành xoạch. Cháu nhìn kĩ nội dung, đừng nhớ vị trí nhé!'],
      b: ['n|Giọt Mực Tò Mò đây! Ai hay hỏi “vì sao” thì chữ trong sách luôn rõ.', 'g|Vì sao thành phố này lại lộn ngược thế ạ?', 'n|Ha ha, hỏi hay lắm! Đi tiếp tới Rừng Kẹo Ngọt, vừa đi vừa nghĩ nhé.'] },
    { npc: ['🧑‍🍳', 'Đầu Bếp Kẹo'], pg: 'Giọt Mực Chia Sẻ',
      a: ['n|Chào Gấu! Cả khu rừng này làm bằng kẹo. Nhưng Vua Bánh Quy giữ hết, không cho ai miếng nào.', 'g|Giữ một mình thì buồn lắm.', 'n|Ừ. Cẩn thận tiếng vọng trong rừng: câu nào con làm sai, nó hỏi lại ngay. Đó là cơ hội để sửa đấy!'],
      b: ['n|Vua Bánh Quy chịu mở kho kẹo rồi! Giọt Mực Chia Sẻ là của con.', 'g|Con sẽ về giảng bài cho bạn nữa. Giảng cho bạn thì mình cũng nhớ lâu hơn!', 'n|Đúng rồi. Giờ thì lặn xuống Thành Cổ Dưới Biển đi, mang theo ít kẹo nhé!'] },
    { npc: ['🧜‍♀️', 'Nàng Tiên Cá'], pg: 'Giọt Mực Trung Thực',
      a: ['n|Suốt nghìn năm, đồng hồ cát của thành cổ vẫn chảy đều. Ai vào đây cũng phải trả lời trước khi cát chảy hết.', 'g|Mình sợ không kịp rồi chọn bừa mất.', 'n|Giờ vẫn đủ mà. Câu nào chưa biết thì cứ nhận là chưa biết, về ôn lại. Đừng đoán bừa rồi tự bảo mình đã giỏi.'],
      b: ['n|Bạn không gian dối câu nào. Giọt Mực Trung Thực thuộc về bạn.', 'g|Còn một giọt cuối cùng nữa thôi!', 'n|Nó ở Cung Điện Gương. Ở đó, bạn sẽ gặp người bạn không ngờ tới.'] },
    { npc: ['🧙', 'Bà Phù Thủy Gương'], pg: 'Giọt Mực Sáng Tạo',
      a: ['n|Vào đi, Gấu nhỏ. Trong những tấm gương này có một bạn Gấu Gương giống hệt cháu.', 'g|Bạn ấy cũng biết những gì cháu biết ạ?', 'n|Phải. Muốn thắng chính mình của hôm qua, hôm nay phải giỏi hơn một chút.', 'g|Cháu hiểu rồi. Cháu vào đây!'],
      b: ['n|Gấu Gương cúi chào cháu kìa. Giọt Mực Sáng Tạo là của cháu!', 'g|Chữ trong sách sáng rực lên rồi! Nhưng… sao trang cuối vẫn trắng?', 'n|Trang đó để dành cho cháu. Mỗi ngày học được điều gì hay, cháu tự viết vào.', 'g|Vậy là cuốn sách này sẽ không bao giờ hết!', 'n|Đúng thế. Chúc mừng người giữ Cuốn Sách Trí Tuệ!'] },
  ];
  /* Tháp Thử Thách: cứ 10 tầng một khu. mon = quái các tầng thường, mid = trùm nhỏ tầng 5, boss = trùm khu tầng 10; [hình, tên, chiêu…] */
  const ZONES = [
    { name: 'Thư Viện Ma', icon: '📚', bg: 'linear-gradient(#d7ccc8,#efebe9)', sc: [['📖', '🕯️', '📜'], ['📚', '🪑', '🕸️', '📚'], '#a1887f'], mon: [['📕', 'Sách Cắn', 'quick'], ['🕯️', 'Nến Ma', 'ink'], ['🐁', 'Chuột Gặm Sách', 'regen'], ['🪶', 'Bút Lông Bay', 'swap']], mid: ['👓', 'Kính Lão Ma', 'ink'], boss: ['🧛', 'Bá Tước Thư Viện', 'echo', 'ink'] },
    { name: 'Xưởng Máy', icon: '⚙️', bg: 'linear-gradient(#cfd8dc,#eceff1)', sc: [['💡', '💨', '💡'], ['⚙️', '🔩', '🛢️', '⚙️'], '#90a4ae'], mon: [['🔧', 'Cờ Lê Nhảy', 'quick'], ['🧲', 'Nam Châm Hút', 'freeze'], ['🔋', 'Pin Tích Điện', 'charge'], ['🛢️', 'Thùng Dầu Lăn', 'armor']], mid: ['🚜', 'Máy Ủi Giận Dữ', 'rage'], boss: ['🤖', 'Robot Tổng Quản', 'armor', 'charge'] },
    { name: 'Vườn Kính', icon: '🌺', bg: 'linear-gradient(#dcedc8,#fce4ec)', sc: [['🦋', '☀️', '🦋'], ['🌷', '🌿', '🌻', '🌷'], '#aed581'], mon: [['🌻', 'Hướng Dương Quay', 'swap'], ['🐝', 'Ong Lính', 'poison'], ['🐌', 'Ốc Sên Giáp', 'armor'], ['🍄', 'Nấm Phấn', 'ink']], mid: ['🥀', 'Hồng Gai', 'poison'], boss: ['🦋', 'Nữ Hoàng Bướm', 'swap', 'regen'] },
    { name: 'Bếp Khổng Lồ', icon: '🍳', bg: 'linear-gradient(#ffe0b2,#fffde7)', sc: [['💨', '🧂', '💨'], ['🍲', '🥕', '🧅', '🍲'], '#ffb74d'], mon: [['🌶️', 'Ớt Nóng', 'rage'], ['🧅', 'Hành Cay Mắt', 'ink'], ['🥚', 'Trứng Vỏ Cứng', 'armor'], ['🧀', 'Phô Mai Dính', 'freeze']], mid: ['🍲', 'Nồi Súp Sôi', 'charge'], boss: ['🦞', 'Bếp Trưởng Tôm Hùm', 'clock', 'rage'] },
    { name: 'Rạp Xiếc', icon: '🎪', bg: 'linear-gradient(#ffcdd2,#fff9c4)', sc: [['🎈', '🎏', '🎈'], ['🎪', '🥁', '🎯', '🎪'], '#ef9a9a'], mon: [['🐒', 'Khỉ Tung Hứng', 'swap'], ['🎭', 'Mặt Nạ Hai Mặt', 'echo'], ['🐘', 'Voi Đi Bóng', 'armor'], ['🎯', 'Bia Phi Tiêu', 'clock']], mid: ['🦁', 'Sư Tử Nhảy Vòng', 'charge'], boss: ['🤡', 'Chú Hề Đại Tài', 'swap', 'echo'] },
    { name: 'Cung Trăng', icon: '🌙', bg: 'linear-gradient(#c5cae9,#fffde7)', sc: [['⭐', '🌙', '✨'], ['🏮', '🥮', '🌳', '🏮'], '#9fa8da'], mon: [['🐇', 'Thỏ Giã Cối', 'quick'], ['🏮', 'Đèn Lồng Ma', 'freeze'], ['🥮', 'Bánh Trung Thu Lăn', 'regen'], ['🐸', 'Cóc Ngọc', 'poison']], mid: ['🌳', 'Cây Đa Biết Đi', 'summon'], boss: ['🐲', 'Rồng Trăng', 'clock', 'summon'] },
  ];
  /* phép giúp chọn ở tầng nghỉ, có tác dụng tới hết lượt leo: [mã, hình, tên, tác dụng, chọn được nhiều lần] */
  const BLESS = [
    ['atk', '⚔️', 'Sức Gấu', 'Đánh mạnh thêm 20%', 1], ['def', '🛡️', 'Da Dày', 'Bị đánh thì mất ít máu hơn 15%', 1], ['heal', '💖', 'Bát Cháo Nóng', 'Hồi đầy máu ngay bây giờ', 1], ['leech', '🍃', 'Trà Lá Tre', 'Mỗi câu đúng hồi thêm 4 máu', 1],
    ['crit', '🎯', 'Mắt Tinh', 'Thêm 15% đánh chí mạng', 1], ['skill', '✨', 'Sách Phép', 'Mỗi tầng đều được dùng lại kỹ năng', 0], ['leaf', '🎋', 'Túi Lá', 'Lá tre nhặt trong Tháp nhiều gấp rưỡi', 0], ['life', '🪽', 'Đôi Cánh Cứu Sinh', 'Hết máu thì được đứng dậy 1 lần', 1],
  ];
  return { TRICK, TR, SCENE, STORY, ZONES, BLESS };
})();

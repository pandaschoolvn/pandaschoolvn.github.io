/* PandaSchool – dữ liệu Phiêu lưu của Gấu (23/12/2026): cốt truyện 8 vùng, chiêu của quái, cảnh nền, lời giới thiệu bộ sưu tập.
   Nạp trước adventure.js. Cốt truyện tự viết: Bóng Quên thổi bay 8 trang của Cuốn Sách Trí Tuệ, mỗi Boss giữ một trang. */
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
  ];
  return { TRICK, TR, SCENE, STORY };
})();

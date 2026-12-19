/* PandaSchool – Tiếng Anh: bài nghe cả đoạn (lớp 3–5). Đoạn văn tự soạn, máy đọc to, KHÔNG hiện chữ.
   Nạp sau english.js: bọc enGenFor, chỉ chèn câu nghe vào bài Listening / Skills 2 / Lesson 3 / Looking back. */
'use strict';
(function () {
  const NAMES = [['Lan', 'she'], ['Mai', 'she'], ['Hoa', 'she'], ['Linh', 'she'], ['Nam', 'he'], ['Minh', 'he'], ['Tuan', 'he'], ['Phong', 'he']];
  const COLORS = ['red', 'blue', 'green', 'yellow', 'pink', 'orange', 'purple', 'white'];
  const ANIMALS = ['cat', 'dog', 'rabbit', 'bird', 'fish', 'duck'];
  const FOODS = ['bread', 'milk', 'rice', 'chicken', 'noodles', 'apples', 'bananas', 'eggs'];
  const SUBJ = ['Maths', 'English', 'Science', 'Art', 'Music', 'PE'];
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const PLACES = ['the zoo', 'the park', 'the beach', 'the library', 'the market', 'the cinema'];
  const HOBBY = [['playing football', 'play football'], ['reading books', 'read books'], ['swimming', 'swim'], ['drawing pictures', 'draw pictures'], ['cooking', 'cook'], ['singing', 'sing'], ['riding a bike', 'ride a bike']];
  const without = (arr, x, n) => sample(arr.filter(v => v !== x), n);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const nw = n => NUMW[n];

  /* mỗi mẫu trả về {say, qs:[[hỏi, đúng, [sai…]]…]} */
  const T3 = [
    function intro() {
      const [n, sx] = pick(NAMES), age = ri(7, 10), col = pick(COLORS), an = pick(ANIMALS), cnt = ri(2, 6);
      const say = `Hello! My name is ${n}. I am ${nw(age)} years old. I have a ${an}. It is ${col}. I have ${nw(cnt)} ${pick(['pencils', 'books', 'pens'])} in my bag.`;
      return { say, qs: [[`How old is ${n}?`, `${age}`, [age + 1, age - 1, age + 2].map(String)], [`What pet does ${n} have?`, `A ${an}`, without(ANIMALS, an, 3).map(a => 'A ' + a)], [`What colour is the ${an}?`, cap(col), without(COLORS, col, 3).map(cap)], [`How many things are in ${n}'s bag?`, `${cnt}`, [cnt + 1, cnt - 1, cnt + 2].map(String)]] };
    },
    function school() {
      const [n] = pick(NAMES), s1 = pick(SUBJ), s2 = pick(without(SUBJ, s1, 5)), d = pick(DAYS.slice(0, 5)), t = ri(7, 8);
      const say = `Hi, I am ${n}. I go to school from Monday to Friday. School starts at ${nw(t)} o'clock. On ${d}, I have ${s1} and ${s2}. My favourite subject is ${s2}.`;
      return { say, qs: [[`What is ${n}'s favourite subject?`, s2, without(SUBJ, s2, 3)], [`What time does school start?`, `At ${t} o'clock`, [`At ${t + 1} o'clock`, `At ${t - 1} o'clock`, `At ${t + 2} o'clock`]], [`Which day does ${n} have ${s1}?`, d, without(DAYS.slice(0, 5), d, 3)]] };
    },
    function food() {
      const [n] = pick(NAMES), f1 = pick(FOODS), f2 = pick(without(FOODS, f1, 7)), f3 = pick(FOODS.filter(x => x !== f1 && x !== f2));
      const say = `${n} is hungry. For breakfast, ${n} likes ${f1}. For lunch, ${n} likes ${f2}. ${n} does not like ${f3}.`;
      return { say, qs: [[`What does ${n} like for breakfast?`, cap(f1), without(FOODS, f1, 3).map(cap)], [`What does ${n} like for lunch?`, cap(f2), without(FOODS, f2, 3).map(cap)], [`What does ${n} NOT like?`, cap(f3), without(FOODS, f3, 3).map(cap)]] };
    },
    function room() {
      const th = ['table', 'bed', 'lamp', 'chair', 'TV', 'sofa'], a = pick(th), b = pick(without(th, a, 5)), pre = pick([['on', 'on the'], ['under', 'under the'], ['next to', 'next to the']]);
      const say = `This is my house. There is a living room, a kitchen and two bedrooms. In the living room, there is a ${a}. The ${b} is ${pre[0]} the ${a}.`;
      return { say, qs: [[`How many bedrooms are there?`, 'Two', ['One', 'Three', 'Four']], [`What is in the living room?`, `A ${a}`, without(th, a, 3).map(x => 'A ' + x)], [`Where is the ${b}?`, `${cap(pre[0])} the ${a}`, ['On', 'Under', 'Next to', 'Behind'].filter(x => x.toLowerCase() !== pre[0]).slice(0, 3).map(x => x + ' the ' + a)]] };
    },
  ];
  const T5 = [
    function routine() {
      const [n, sx] = pick(NAMES), He = sx === 'she' ? 'She' : 'He', up = ri(5, 6), tr = pick(['by bike', 'by bus', 'on foot']), hb = pick(HOBBY), d = pick(DAYS.slice(0, 5)), when = pick(['at the weekend', 'every evening']);
      const say = `${n} gets up at ${nw(up)} o'clock every day. ${He} goes to school ${tr}. ${He} has English on ${d}. ${when === 'every evening' ? 'Every evening' : 'At the weekend'}, ${He.toLowerCase()} enjoys ${hb[0]}.`;
      return { say, qs: [[`What time does ${n} get up?`, `At ${up} o'clock`, [`At ${up + 1} o'clock`, `At ${up - 1} o'clock`, `At ${up + 2} o'clock`]], [`How does ${n} go to school?`, cap(tr), ['By bike', 'By bus', 'On foot', 'By car'].filter(x => x.toLowerCase() !== tr).slice(0, 3)], [`When does ${n} have English?`, `On ${d}`, without(DAYS.slice(0, 5), d, 3).map(x => 'On ' + x)], [`What does ${n} enjoy doing?`, cap(hb[0]), without(HOBBY.map(h => h[0]), hb[0], 3).map(cap)]] };
    },
    function plan() {
      const [n] = pick(NAMES), pl = pick(PLACES), d = pick(DAYS.slice(4)), ac = pick(['see the animals', 'have a picnic', 'take photos', 'fly a kite', 'buy some books']), who = pick(['my cousins', 'my classmates', 'my family', 'my friends']);
      const say = `${n}: This ${d}, we are going to ${pl}. We are going with ${who}. We are going to ${ac}. We are going to leave at ${nw(ri(7, 9))} o'clock in the morning. I am very happy!`;
      const t = say.match(/at (\w+) o'clock/)[1], tn = NUMW.indexOf(t);
      return { say, qs: [[`Where are they going?`, cap(pl), without(PLACES, pl, 3).map(cap)], [`When are they going?`, `This ${d}`, without(DAYS.slice(4), d, 3).map(x => 'This ' + x).concat(['This Monday'])], [`What time are they going to leave?`, `At ${t} o'clock`, [tn + 1, tn - 1, tn + 2].map(x => `At ${nw(x)} o'clock`)], [`What are they going to do?`, cap(ac), without(['see the animals', 'have a picnic', 'take photos', 'fly a kite', 'buy some books'], ac, 3).map(cap)]] };
    },
    function past() {
      const [n, sx] = pick(NAMES), He = sx === 'she' ? 'She' : 'He', pl = pick(PLACES), d = pick(['yesterday', 'last Sunday', 'last Saturday']), ac = pick([['ate ice cream', 'Ate ice cream'], ['saw a big elephant', 'Saw a big elephant'], ['played football', 'Played football'], ['took many photos', 'Took many photos']]), wt = pick(['sunny', 'rainy', 'windy', 'cloudy']);
      const say = `${n} went to ${pl} ${d}. The weather was ${wt}. ${He} ${ac[0]}. ${He} came home at ${nw(ri(4, 6))} o'clock. ${He} was very tired but happy.`;
      return { say, qs: [[`Where did ${n} go?`, cap(pl), without(PLACES, pl, 3).map(cap)], [`What was the weather like?`, cap(wt), without(['sunny', 'rainy', 'windy', 'cloudy'], wt, 3).map(cap)], [`What did ${n} do there?`, ac[1], without(['Ate ice cream', 'Saw a big elephant', 'Played football', 'Took many photos'], ac[1], 3)]] };
    },
    function comp() {
      const [a, b] = sample(NAMES, 2), ha = ri(130, 145), hb = ha + ri(3, 9), ag = ri(10, 11);
      const say = `${a[0]} and ${b[0]} are classmates. ${a[0]} is ${ha} centimetres tall. ${b[0]} is ${hb} centimetres tall. ${b[0]} is taller than ${a[0]}. They are both ${ag} years old.`;
      return { say, qs: [[`Who is taller?`, b[0], [a[0], 'They are the same height', 'We do not know']], [`How tall is ${a[0]}?`, `${ha} cm`, [ha + 5, ha - 4, ha + 11, ha - 7, hb + 3].filter(x => x !== ha && x !== hb).slice(0, 3).map(x => `${x} cm`).concat([`${hb} cm`]).slice(0, 3)], [`How old are they?`, `${ag}`, [ag + 1, ag - 1, ag + 2].map(String)]] };
    },
  ];

  function listenQ(grade) {
    const t = grade >= 5 ? pick(T5) : (grade === 4 ? pick(T3.concat(T5.slice(0, 2))) : pick(T3));
    const o = t(), [q, c, w] = pick(o.qs);
    const ws = [...new Set(w.map(String))].filter(x => x !== String(c));
    const r = Q(`🎧 Nghe đoạn văn rồi trả lời: <b>${q}</b>`, String(c), ws.slice(0, 3), 'Bấm 🔊 để nghe lại. Đoạn văn: ' + o.say);
    r.say = o.say; r.listen = true; return r;
  }
  window.listenQ = listenQ;

  const _en = enGenFor;
  enGenFor = function (grade, title, lessonTitle) {
    const base = _en(grade, title, lessonTitle);
    if (grade < 3 || grade > 5) return base;
    const L = lessonTitle || title;
    const p = /Listening|Skills? 2/i.test(L) ? .6 : /Lesson 3|Looking back|Review/i.test(L) ? .25 : 0;
    return p ? () => (Math.random() < p ? listenQ(grade) : base()) : base;
  };
})();

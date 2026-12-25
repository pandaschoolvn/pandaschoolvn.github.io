// Thử đồng bộ tài khoản (js/cloud.js) với máy chủ giả: hai máy, mạng chậm, mất mạng, xóa hồ sơ. Chạy: node tools/cloudcheck.js
const vm=require('vm'),fs=require('fs');const src="TK={addD:x=>x};SCREENS.home=SCREENS.home||(()=>{});SCREENS.parent=SCREENS.parent||(()=>{});\n"+fs.readFileSync('js/onsai.js','utf8')+'\n'+fs.readFileSync('js/cloud.js','utf8');
let srv=null,delay=5,down=false;
// đồng hồ giả lập: hẹn giờ chạy theo thứ tự, không phụ thuộc máy nhanh hay chậm
let now=1.8e12,tid=0;const Q=new Map(),realImm=setImmediate;const setT=(f,ms=0)=>{Q.set(++tid,{f,t:now+ms,i:tid});return tid},clearT=i=>Q.delete(i);
const VDate=class extends Date{constructor(...a){a.length?super(...a):super(now)}static now(){return now}};
(function pump(){let n=0;(function idle(){if(++n<4)return realImm(idle);const e=[...Q.values()].sort((a,b)=>a.t-b.t||a.i-b.i)[0];if(e){Q.delete(e.i);now=Math.max(now,e.t);e.f()}if(!global.DONE)realImm(pump)})()})();
const W=ms=>new Promise(r=>setT(r,ms));
function machine(store={}){const ls={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};
 const ctx={localStorage:ls,console,setTimeout:setT,clearTimeout:clearT,Date:VDate,JSON,Promise,Object,Map,Set,crypto:require('crypto').webcrypto,TextEncoder,document:{addEventListener(){},visibilityState:'visible'},
 fetch:async(u,o)=>{const b=JSON.parse(o.body);await W(delay);if(down)throw 1;if(b.action==='save'){srv=JSON.parse(JSON.stringify(b.data));return{json:async()=>({ok:true})}}const d=srv&&JSON.parse(JSON.stringify(srv));await W(delay);return{json:async()=>({ok:true,data:d})}}};
 ctx.window=ctx;ctx.addEventListener=()=>{};vm.createContext(ctx);
 vm.runInContext(`const STORE_KEY='s';function storeSet(v){localStorage.setItem('s',JSON.stringify(v))};const DB=Object.assign({profiles:[],current:null,sound:true,freePlay:false},JSON.parse(localStorage.getItem('s')||'{}'));const save=()=>storeSet(DB);const me=()=>DB.profiles.find(p=>p.id===DB.current)||null;const SCREENS={profiles(){}};const ROUTE={name:'quiz'};const go=()=>{};window.DB=DB;window.save=save;`+src.replace(/, 3000\)/g,', 60)').replace('later(3000)','later(60)').replace(/later\(1000\)/g,'later(60)'),ctx);ctx.store=store;return ctx;}
const acc={pandaschool_acc:JSON.stringify({u:'x',h:'h'.repeat(64)})};let ok=0,bad=0;const T=(n,c)=>{c?ok++:(bad++,console.log('SAI',n,JSON.stringify(srv)))};
const P=(m,id)=>m.DB.profiles.find(p=>p.id===id);
(async()=>{
 const A=machine({...acc});await W(40);A.DB.profiles.push({id:'a',leaves:1,lessons:{}},{id:'b',leaves:1,lessons:{}});A.save();await W(200);T('gửi lần đầu',srv.profiles.length===2);
 const B=machine({...acc});await W(80);T('máy B nhận',B.DB.profiles.length===2);
 P(A,'b').leaves=500;A.save();await W(200);const ref=P(B,'a');ref.leaves=20;B.save();await W(250);
 T('không đè bé kia',srv.profiles.find(p=>p.id==='b').leaves===500&&srv.profiles.find(p=>p.id==='a').leaves===20);T('B thấy 500',P(B,'b').leaves===500);T('giữ đối tượng',P(B,'a')===ref);
 delay=100;ref.leaves=30;B.save();await W(180);ref.leaves=99;B.save();await W(900);T('mạng chậm',srv.profiles.find(p=>p.id==='a').leaves===99);T('hết cờ',!B.store.pandaschool_dirty);delay=5;
 // cùng một bé học ở 2 máy
 P(A,'a').lessons.m1={best:3};A.save();await W(200);T('A thấy 99 + m1',srv.profiles.find(p=>p.id==='a').lessons.m1);
 down=true;P(A,'a').lessons.m2={best:2};A.save();await W(150);down=false;P(B,'a').lessons.m3={best:1};B.save();await W(250);A.CLOUD.push();await W(150);
 let l=srv.profiles.find(p=>p.id==='a').lessons;T('gộp bài 2 máy',l.m1&&l.m2&&l.m3);
 // xóa hồ sơ, không sống lại
 await B.CLOUD.push();A.DB.profiles.splice(A.DB.profiles.findIndex(p=>p.id==='b'),1);A.save();await W(200);T('xóa',srv.profiles.length===1);await B.CLOUD.push();T('B xóa theo',B.DB.profiles.length===1);
 // báo lỗi
 A.DB.reports=[{id:1}];A.save();await W(200);await B.CLOUD.push();T('báo lỗi sang B',B.DB.reports.length===1);B.DB.reports=[];B.save();await W(200);await A.CLOUD.push();T('xóa báo lỗi',A.DB.reports.length===0);
 // nâng cấp từ bản cũ: có tài khoản + dữ liệu, chưa có base, đang dirty
 const C=machine({...acc,pandaschool_dirty:'1',s:JSON.stringify({profiles:[{id:'a',leaves:777,lessons:{}}]})});await W(80);l=srv.profiles.find(p=>p.id==='a');T('máy cũ nâng cấp giữ bài',l.lessons.m1&&l.lessons.m2&&l.lessons.m3);
 // cài đặt
 C.DB.sound=false;C.save();await W(200);await A.CLOUD.push();T('âm thanh',A.DB.sound===false);
 // Phiêu lưu, Vượt chướng ngại chơi ở hai máy: giữ kết quả tốt nhất
 await B.CLOUD.push();await A.CLOUD.push();down=true;P(A,'a').journey={g:{3:{0:3,1:1}},bag:['w0','w1'],dex:{0:2}};P(A,'a').obby={best:{0:3},tm:{0:50},runs:1,xu:9,far:300,got:['o1'],wk:{w:5,st:2,tm:80}};A.save();await W(150);down=false;
 P(B,'a').journey={g:{3:{0:1,1:2,2:1}},bag:['w0','a1'],tw:{best:4}};P(B,'a').obby={best:{0:1,1:2},tm:{0:40},runs:2,xu:7,far:120,got:['o2'],wk:{w:5,st:3,tm:95}};B.save();await W(250);await A.CLOUD.push();
 const J=srv.profiles.find(p=>p.id==='a'),j=J.journey;T('gộp phiêu lưu',j.g[3][0]===3&&j.g[3][1]===2&&j.g[3][2]===1&&['w1','a1'].every(x=>j.bag.includes(x))&&j.tw.best===4&&j.dex[0]===2);T('gộp chướng ngại',J.obby.best[0]===3&&J.obby.best[1]===2&&J.obby.tm[0]===40);T('gộp đường tuần, xu',J.obby.far===300&&J.obby.got.length===2&&J.obby.wk.st===3&&J.obby.wk.tm===80);
 // lượt leo Tháp đang dở, quà tuần: gộp hai máy
 await B.CLOUD.push();await A.CLOUD.push();down=true;P(A,'a').journey.twr={t:5,n:7,hp:80};P(A,'a').fam={w:'2026-12-21',got:[0]};A.save();await W(150);down=false;P(B,'a').journey.twr={t:9,off:1};P(B,'a').fam={w:'2026-12-21',got:[1]};B.save();await W(250);await A.CLOUD.push();
 const tw=srv.profiles.find(p=>p.id==='a');T('gộp lượt Tháp, quà tuần',tw.journey.twr.off===1&&tw.fam.got.sort().join()==='0,1');
 // Ôn câu sai: hai máy cùng ghi câu sai, một máy đã thuộc 1 câu
 const O=(id,t,n=0)=>({id,t,n,w:1,due:'2026-01-01',q:{q:id}});await B.CLOUD.push();await A.CLOUD.push();
 P(A,'a').on={q:[O('c1',now),O('c2',now)],ok:{},k:0};A.save();await W(250);await B.CLOUD.push();down=true;const oa=P(A,'a').on;oa.q=[oa.q[1],O('c3',now)];oa.ok={c1:now+1};oa.k=1;A.save();await W(150);down=false;
 P(B,'a').on.q.push(O('c4',now));P(B,'a').on.q[1].n=1;P(B,'a').on.q[1].t=now+5;B.save();await W(250);await A.CLOUD.push();
 const on=srv.profiles.find(p=>p.id==='a').on;T('gộp câu sai',on.q.map(x=>x.id).sort().join()==='c2,c3,c4'&&on.q.find(x=>x.id==='c2').n===1&&on.k===1);
 console.log('đạt',ok,'sai',bad);process.exit(bad?1:0);
})();

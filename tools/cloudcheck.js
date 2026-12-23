// Thử đồng bộ tài khoản (js/cloud.js) với máy chủ giả: hai máy, mạng chậm, mất mạng, xóa hồ sơ. Chạy: node tools/cloudcheck.js
const vm=require('vm'),fs=require('fs');const src=fs.readFileSync('js/cloud.js','utf8');
let srv=null,delay=5,down=false;const W=ms=>new Promise(r=>setTimeout(r,ms));
function machine(store={}){const ls={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};
 const ctx={localStorage:ls,console,setTimeout,clearTimeout,Date,JSON,Promise,Object,Map,Set,crypto:require('crypto').webcrypto,TextEncoder,document:{addEventListener(){},visibilityState:'visible'},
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
 console.log('đạt',ok,'sai',bad);
})();

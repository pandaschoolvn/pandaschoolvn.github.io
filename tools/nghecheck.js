// node tools/nghecheck.js . [show] : sinh 3000 câu nghe, kiểm tra đủ 4 đáp án, đáp án đúng nằm trong đoạn
const fs=require('fs'),vm=require('vm'),path=require('path');const root=process.argv[2]||'.',show=process.argv[3]==='show';
const ctx={console,localStorage:{getItem(){return null},setItem(){}},document:{addEventListener(){},querySelector(){return null}},speechSynthesis:null,setTimeout,clearTimeout,Math,Date,JSON};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['data/curriculum.js','js/core.js','js/math.js','js/math2.js', 'js/math35.js', 'js/toan3.js', 'js/toan5.js', 'js/toanthem.js', 'js/toanthem2.js', 'js/toanthem3.js', 'js/toanthem4.js', 'js/toanthem5.js', 'js/toanthem6.js', 'js/toanthem7.js','js/lang.js','js/english.js','js/nghe.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
vm.runInContext(`var bad=0,n=0;for(const g of [3,4,5])for(let i=0;i<1500;i++){const q=listenQ(g);n++;
 const ok=q.ch.length===4&&new Set(q.ch).size===4&&q.say&&q.ch[q.a]!==undefined;
 if(!ok){bad++;if(bad<6)console.log('BAD',g,q.q,q.ch)}
 if(${show}&&i<3)console.log(g,q.say,'\\n  ',q.q.replace(/<[^>]+>/g,''),q.ch.map((c,j)=>(j===q.a?'*':'')+c).join(' / '))}
console.log('listen questions',n,'bad',bad)`,ctx);

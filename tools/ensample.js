const fs=require('fs'),vm=require('vm'),path=require('path');const root=process.argv[2];
const ctx={window:{},console,localStorage:{getItem(){return null},setItem(){}},document:{addEventListener(){},querySelector(){return null}},speechSynthesis:null,setTimeout,clearTimeout,Math,Date,JSON};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['data/curriculum.js','js/core.js','js/math.js','js/math2.js', 'js/math35.js', 'js/toan3.js', 'js/toan5.js', 'js/toanthem.js', 'js/toanthem2.js', 'js/toanthem3.js', 'js/toanthem4.js', 'js/toanthem5.js', 'js/toanthem6.js', 'js/toanthem7.js','js/lang.js','js/english.js', 'js/nghe.js'])try{vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx)}catch(e){console.log(f,e.message)}
const strip=s=>String(s).replace(/<[^>]+>/g,'');
vm.runInContext(`for (const k of Object.keys(GR)) { for (let i=0;i<2;i++){ const q=GR[k](); console.log(k.padEnd(14), ${'strip'}(q.q), ' | ', q.ch.map((c,j)=>(j===q.a?'*':'')+${'strip'}(c)).join(' / ')); } }
for (let i=0;i<3;i++){const q=pronQ(7);console.log('pron', strip(q.q).slice(0,20), q.ch.map((c,j)=>(j===q.a?'*':'')+strip(c)).join(' / '));}
const r=readingQ(5);console.log(r.pass,'\\n',r.q,r.ch);`,Object.assign(ctx,{strip}));

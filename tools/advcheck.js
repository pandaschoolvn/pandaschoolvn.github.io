const fs=require('fs'),vm=require('vm'),path=require('path');const root=process.argv[2];
const ctx={console,localStorage:{getItem(){return null},setItem(){}},document:{addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['data/curriculum.js','js/core.js','js/math.js','js/math2.js','js/lang.js','js/english.js','js/tiengviet.js','js/advanced.js','js/advmath2.js', 'js/advmath3.js','js/content.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
vm.runInContext(`let n=0,err=[],nulls=0;const show=process_show;for(const s of ['toan','en'])for(let g=1;g<=9;g++)for(const t of advTopics(g,s)){for(let i=0;i<150;i++){let q;try{q=t.gen(g)}catch(e){err.push(s+g+t.id+': '+e.message);break}if(!q){nulls++;continue}n++;
const bad=q.type==='mc'?(q.ch.length<2||q.a<0||q.ch.some(c=>/NaN|undefined|Infinity/.test(c))):(!isFinite(+q.ans));if(bad||/NaN|undefined/.test(q.q))err.push(s+g+t.id+': '+JSON.stringify(q).slice(0,200));
if(show&&i===0)console.log(s,g,t.id,'|',String(q.q).replace(/<[^>]+>/g,' ').slice(0,150),'|',q.type==='mc'?q.ch.map((c,j)=>(j===q.a?'*':'')+String(c).replace(/<[^>]+>/g,'')).join(' / '):'= '+q.ans)}}
console.log('questions',n,'nulls',nulls,'errors',err.length);console.log([...new Set(err)].slice(0,15).join('\\n'));`,Object.assign(ctx,{process_show:process.argv[3]==='show'}));

const fs=require('fs'),vm=require('vm'),path=require('path');const root=process.argv[2];
const ctx={console,localStorage:{getItem(){return null},setItem(){}},document:{addEventListener(){},querySelector(){return null}},setTimeout,clearTimeout};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['data/curriculum.js','js/core.js','js/math.js','js/math2.js', 'js/math35.js', 'js/toan3.js', 'js/toan5.js', 'js/toanthem.js','js/lang.js','js/english.js', 'js/nghe.js','js/content.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
vm.runInContext(`let tot=0,hit=0;const miss={};for(let g=1;g<=9;g++)for(const T of CURRICULUM[g].toan)for(const l of T.l){if(lessonKind(l)!=='lesson')continue;tot++;if(mathTipsFor(g,l))hit++;else{const r=MATH_RULES.find(r=>g>=r.g1&&g<=r.g2&&r.re.test(l));const k=r?r.skills[0][0]:'NORULE';miss[k]=(miss[k]||0)+1;}}
console.log(hit+'/'+tot);console.log(Object.entries(miss).sort((a,b)=>b[1]-a[1]).map(e=>e.join(':')).join(' '));`,ctx);

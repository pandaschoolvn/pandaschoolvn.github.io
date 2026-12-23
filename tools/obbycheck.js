// node tools/obbycheck.js . : kiểm tra các đường Vượt chướng ngại 3D có nhảy qua được không (khoảng cách giữa các bục so với tầm nhảy)
const fs=require('fs');const root=process.argv[2]||'.';
const s=fs.readFileSync(root+'/js/obby3d.js','utf8');
const a=s.indexOf('function rng(seed)'),b=s.indexOf('/* ---------- Gấu trúc hình khối');
const G=26,JUMP=10.5,SPEED=6.2;
const {buildCourse,buildWeek,buildEndless}=new Function('G','JUMP','SPEED',s.slice(a,b)+';return {buildCourse,buildWeek,buildEndless};')(G,JUMP,SPEED);
const reach=dy=>{ // quãng ngang tối đa khi nhảy tới bục cao hơn dy (dy>0 là cao hơn)
  // y(t)=JUMP t − G/2 t², giải y(t)=dy ở nhánh đi xuống
  const D=JUMP*JUMP-2*G*dy; if(D<0)return 0; return (JUMP+Math.sqrt(D))/G*SPEED; };
let bad=0;
const ONE=['gate','lava','ball','spin','laser','coin'];const seen={};
function test(C,ci,quiet){
  const gates=C.gates,P=C.P.filter(q=>!ONE.includes(q.type)),ALL=C.P;let worst=0,n=0;
  for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i];
    if(A.type==='pad'||B.type==='pad')continue;
    const gap=Math.max(0,(A.z-A.d/2)-(B.z+B.d/2)); // khoảng trống theo trục z
    const dx=Math.max(0,Math.abs(A.x-B.x)-(A.w+B.w)/2);
    const dy=(B.y-(B.lift?1.2:0))-(A.y+(A.lift?1.2:0));const gp=Math.hypot(gap,dx),r=reach(dy)*.8;n++;
    if(gp>r){bad++;console.log('đường',ci+1,'bục',i,'khoảng',gp.toFixed(2),'> tầm',r.toFixed(2),'dy',dy.toFixed(2),A.type,'->',B.type)}
    worst=Math.max(worst,gp/r);}
  // bệ bật: chạm bệ ở bất kì chỗ nào (±1.2 so với tâm) rồi giữ nút chạy tới thì phải đáp xuống bục kế tiếp
  for(let i=0;i<P.length;i++){if(P[i].type!=='pad')continue;const B=P[i+1];
    const near=P[i].z-(B.z+B.d/2),far=P[i].z-(B.z-B.d/2),dyp=B.y-P[i].y,t=(16.275+Math.sqrt(16.275*16.275-2*G*dyp))/G,fly=t*SPEED;
    const ok=near<=fly-1.2&&far>=fly+1.2;if(!ok){bad++;console.log('đường',ci+1,'bệ bật',i,'bay',fly.toFixed(1),'vùng đáp',near.toFixed(1),'-',far.toFixed(1))}}
  ALL.forEach(q=>seen[q.type]=(seen[q.type]||0)+1);
  if(!quiet)console.log('đường',ci+1,'bục',P.length,'vật cản',ALL.length-P.length-gates.length,'cổng',gates.length,'khoảng cách lớn nhất / tầm nhảy (80%):',worst.toFixed(2));
  return worst;
}
for(let ci=0;ci<16;ci++)test(buildCourse(ci),ci);
// đường của tuần: 520 tuần kể từ 1/2026; đường vô tận: 150 lượt, mỗi lượt 30 chặng
let w1=0,w2=0;for(let w=2922;w<2922+520;w++)w1=Math.max(w1,test(buildWeek(w),'tuần '+w+' ',true));
for(let i=0;i<150;i++){const C=buildEndless(i*7717+3);for(let k=0;k<28;k++)C.ext();w2=Math.max(w2,test(C,'vô tận '+i+' ',true));}
console.log('520 đường tuần, xấu nhất',w1.toFixed(2),'· 150 đường vô tận, xấu nhất',w2.toFixed(2),JSON.stringify(seen));
console.log('lỗi',bad);

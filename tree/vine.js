/* 포도나무 그림 - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '포도나무' (index.html의 TREES 이름과 같아야 함)
   이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   배경: 1%부터 서 있는 연하고 가는 ㄷ자 시렁과 말뚝
   1~9%: 흙더미가 들썩이며 포도씨가 드러나고, 싹이 고리처럼 휘어 씨 껍질 모자를 쓰고 올라와 떡잎이 펴지고 분홍 새순이 돋음
   어린 줄기가 말뚝을 따라 덩굴손으로 감으며 올라가 시렁 위에서 양팔로 뻗고(덩굴손이 가로대를 감음), 잎이 시렁을 덮고,
   원뿔 꽃송이에 흰 수술이 터진 뒤 송이가 맺혀 시렁 아래로 늘어짐. 78% 전후 가운데 송이부터 알마다 때를 달리해 청보라로 익음
   70%쯤 줄기 허리에서 새 줄기 둘이 나와 원줄기를 감고 시렁까지 올라가 줄기가 여러 가닥으로 굵어지고, 그 뒤 시렁 아래에 새 송이가 늦게 맺힘
   87% 이후 줄기 아래쪽 잎이 노랗게 물들어 지고(위쪽 잎은 남음), 90% 이후 익은 알이 땅에 떨어지고 잎 몇 장이 물듦
   E(무르익음 0~1): 신약만·구약만은 100%에서 0.2까지, 신구약 전체(1189장)는 90% 이후 1까지 자라 가지와 잎이 양옆으로 더 퍼지고 송이가 더 열림
   80% 이후 시렁 양끝에서 덩굴이 뻗어 나감: 오른쪽은 아래로 길게 늘어지고, 왼쪽은 위로 솟음. 신약만·구약만은 짧게,
   신구약 전체 100%에는 "그 가지가 담을 넘었도다"(창 49:22)처럼 길게 뻗어 송이가 달림 (90%까지는 목표와 상관없이 같은 모습)
   송이가 익는 때는 그림 속 시간이 아니라 진행률 그대로를 따름 */
(function(){
window.TREEFX=window.TREEFX||{};
const cp=x=>Math.max(0,Math.min(1,x)),
 ss=(a,b,x)=>{const t=cp((x-a)/(b-a));return t*t*(3-2*t)},
 f1=n=>{let m=Math.round(n*10);if(m===0)return '0';const g=m<0?'-':'';if(m<0)m=-m;const i=(m/10)|0,d=m-i*10;return g+(i?i:'')+(d?'.'+d:i?'':'0')},
 hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),
 rgb=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join(''),
 mx=(a,b,t)=>{const A=hx(a),C=hx(b);return rgb(A.map((v,i)=>v+(C[i]-v)*t))},
 lt=(h,k)=>rgb(hx(h).map(v=>k>=0?v+(255-v)*k:v*(1+k))),
 gt=(x,y,a,k,s)=>'<g transform="translate('+f1(x)+' '+f1(y)+') rotate('+Math.round(a)+') scale('+f1(k)+')">'+s+'</g>';

/* 정해진 번호마다 늘 같은 값이 나오는 '불규칙' (기기가 달라도 같은 모양) */
const R=n=>{let t=(n+0x6D2B79F5)|0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296},
 rr=(a,b,n)=>a+(b-a)*R(n);
/* 쑥쑥 자라다 쉬다 하는 성장 곡선 (0~1 -> 0~1, 줄어들지 않음) */
const spurt=(sd,x)=>{
 const raw=v=>{let a=0,w=0;for(let i=0;i<6;i++){const c=(i+.5+(R(sd*31+i)-.5)*.9)/6,m=.4+R(sd*17+i)*1.2;a+=m*ss(c-.07,c+.07,v);w+=m}return .4*v+.6*a/w};
 return raw(cp(x))/raw(1)};

/* ---- 포도잎: 손바닥처럼 다섯 갈래, 가장자리는 톱니, 밑은 하트 모양 (잎자루 끝이 원점, 잎끝이 오른쪽) ---- */
const LOB=[[0,1],[52,.88],[-52,.88],[114,.64],[-114,.64]],
 lobR=th=>{let m=0;LOB.forEach(([c,h])=>{const d=(th-c)/30;m=Math.max(m,h*Math.exp(-d*d))});return 5.8*(.6+.4*m)};
const LEAF=(()=>{const P=['3.4 0'],n=60;
 for(let i=0;i<=n;i++){const th=-162+324*i/n,a=th*Math.PI/180,r=lobR(th)*(i%3===0?1.08:i%3===1?.97:.93);P.push(f1(5+Math.cos(a)*r)+' '+f1(Math.sin(a)*r))}
 return 'M'+P.join('L')+'Z'})(),
 VEIN=LOB.map(([c])=>{const a=c*Math.PI/180,r=lobR(c)*.8;return 'M2.9 0L'+f1(5+Math.cos(a)*r)+' '+f1(Math.sin(a)*r)}).join(''),
 OV='M0 0C2-3 8-3.4 10 0C8 3.4 2 3 0 0Z',   /* 떡잎 */
 /* 첫 본잎: 갈래 없는 길쭉한 타원에 잔 톱니 (위로 갈수록 갈래진 포도잎이 됨) */
 SLEAF=(()=>{const U=[],D=[],n=16;for(let i=0;i<=n;i++){const t=i/n,x=2.6+9.4*t,w=3.3*Math.pow(Math.sin(Math.PI*Math.pow(t,.85)),.9)*(i%2?1.08:.9);U.push(f1(x)+' '+f1(-w));D.push(f1(x)+' '+f1(w))}
  return 'M2.6 0L'+U.join('L')+'L'+D.reverse().join('L')+'Z'})(),
 SVEIN='M2.8 0H11.4M5 0L6.6-2.2M5 0L6.6 2.2M7.4 0L8.8-2M7.4 0L8.8 2';
let curLid='',uid=0;
/* 잎 종류: 짙은 잎, 보통 잎, 밝은 잎, 새잎, 노랗게 물든 잎, 붉게 물든 잎, 분홍 새순 */
const LV='ABCNYPK',
 leafU=(x,y,a,k,v,sq,sm)=>'<use xlink:href="#vnLf'+curLid+LV[v]+(sm?'s':'')+'" transform="translate('+f1(x)+' '+f1(y)+') rotate('+Math.round(a)+') scale('+f1(k)+' '+f1(k*(sq||1))+')"/>',
 PET='<path d="M0 0L3.4 0" stroke="#9A5A3C" stroke-width=".65" stroke-linecap="round"/>',   /* 잎자루는 붉은 갈색 */
 LFD=cols=>cols.map((c,i)=>'<g id="vnLf'+curLid+LV[i]+'">'+PET
  +'<path d="'+LEAF+'" fill="'+c+'" stroke="'+lt(c,-.3)+'" stroke-width=".35" stroke-linejoin="round"/>'
  +'<path d="'+VEIN+'" stroke="'+lt(c,.38)+'" stroke-width=".42" stroke-linecap="round" fill="none" opacity=".8"/></g>'
  +'<g id="vnLf'+curLid+LV[i]+'s">'+PET+'<path d="'+SLEAF+'" fill="'+c+'" stroke="'+lt(c,-.3)+'" stroke-width=".35" stroke-linejoin="round"/>'
  +'<path d="'+SVEIN+'" stroke="'+lt(c,.38)+'" stroke-width=".4" stroke-linecap="round" fill="none" opacity=".8"/></g>').join('');

/* ---- 자리 잡기 ---- */
const BY=58,                         /* 시렁 가로대 높이 */
 HM=171-(BY-1),                      /* 몸통이 다 자란 높이 */
 TX=d=>100+3.4*Math.sin(d/15+.6)*cp(d/22)+1.4*Math.sin(d/6.5+1)*cp(d/40)*(1-cp((d-95)/16)),
 HX=TX(HM),HY=171-HM;

/* 덩굴손: 곧게 나가다 두 갈래로 갈라지고, 갈래 끝이 각각 용수철처럼 돌돌 말림 */
function tendril(x,y,a0,len,dir,k){
 if(k<.08)return '';
 const L=len*(.45+.55*k);let a=a0,px=x,py=y,d='M'+f1(x)+' '+f1(y);
 for(let i=1;i<=5;i++){a+=dir*3;const r=a*Math.PI/180;px+=Math.sin(r)*L*.08;py-=Math.cos(r)*L*.08;d+='L'+f1(px)+' '+f1(py)}
 [[dir,1,0],[-dir,.7,-dir*32]].forEach(([dr,lf,off])=>{let b=a+off,qx=px,qy=py;d+='M'+f1(qx)+' '+f1(qy);const n=11,dl=L*.6*lf/n;
  for(let i=1;i<=n;i++){const t=i/n;b+=dr*(3+62*ss(.35,1,t)*k);const r=b*Math.PI/180;qx+=Math.sin(r)*dl;qy-=Math.cos(r)*dl;d+='L'+f1(qx)+' '+f1(qy)}});
 return d}

/* ---- 잎 덩어리: 시렁 위로 둥그렇게, 아래로 조금 늘어지게 잎 자리를 미리 잡아 둠 ----
   안쪽 자리(|x|<=62)는 진행률에 따라 가운데부터, 바깥 자리는 E에 따라 양끝으로 */
const SL=[],TOPF=x=>(26+5*Math.sin(x*.09+1.3)+5*Math.sin(x*.043+2.2)+2.5*Math.sin(x*.21+.5))*(1-.4*Math.pow(Math.abs(x)/100,2))+3;   /* 윗면은 울퉁불퉁 */
for(let c=0;c<23;c++){
 const bx=-90+c*8.2;
 for(let rw=0;rw<8;rw++){
  const e=1000+c*20+rw,x=bx+(R(e)-.5)*6,ax=Math.abs(x),
   top=TOPF(x),h=-15+rw*8+(R(e+1)-.5)*5;
  if(h>top+6||ax>84||BY-3-h<19)continue;const hi=h>top;
  if(h<-3&&R(e+2)<.45)continue;                 /* 아래로 늘어진 잎은 드문드문 */
  if(h>top*.45&&h<top-3&&R(e+12)<.15)continue;  /* 잎 사이 틈 */
  const outer=ax>62||hi,
   t0=hi?.2+.6*R(e+3):ax>62?.22+.68*cp((ax-62)/22)*(.75+.25*R(e+3))+.06*R(e+4):.5+.16*ax/62+.05*R(e+3)+.12*cp(h/30),
   up=h>top-10;
  SL.push({x:100+x,y:BY-3-h,outer:outer,t0:t0,k:(BY-3-h<26?.6+.6*R(e+5):.55+1.65*Math.pow(R(e+5),1.6))*(1.15-.3*cp(Math.abs(x)/85)-.2*cp(h/32)),sq:.82+.18*R(e+6),
   a:Math.abs(x)<9?-90+(R(e+7)-.5)*70:(x<0?-150:-30)+(x<0?-1:1)*(h<0?40:0)+(R(e+7)-.5)*80,bk:R(e+8)<.42,
   v:Math.floor(R(e+9)*3),au:R(e+10),td:R(e+11)<.16,sd:e})}}
/* 가로대 아래로 길게 늘어진 잎 무더기 (안쪽은 진행률, 바깥은 E) */
[[-50,4],[-35,3],[-14,5],[7,3],[24,4],[42,5],[-74,4],[-62,3],[63,4],[75,3]].forEach(([cx,n],j)=>{
 const e=3000+j*17,ou=Math.abs(cx)>55,sw=rr(-1.6,1.6,e),u=Math.min(1,Math.abs(cx)/50);
 for(let k=0;k<n;k++){const q=e+k*3;
  SL.push({x:100+cx+sw*k+(R(q)-.5)*5,y:BY+1+k*rr(4.6,6.2,q+1),outer:ou,t0:ou?.25+.55*R(e)+.05*k:.6+.1*u+.04*R(e)+.035*k,k:.55+1.2*Math.pow(R(q+2),1.4),sq:.7+.3*R(q+3),
   a:(cx<0?150:30)+(k%2?1:-1)*rr(5,30,q+4),bk:R(q+5)<.22,v:Math.floor(R(q+6)*3),au:R(q+7),td:k===n-1,sd:q,ch:'c'+j,ci:k})}});
/* 기둥 윗부분을 타고 내려온 덩굴 */
[52,148].forEach((px,j)=>{for(let k=0;k<4;k++){const q=3300+j*20+k*3,sd=k%2?1:-1;
 SL.push({x:px+sd*2,y:BY+3+k*6.5,outer:false,t0:.72+.03*k+.03*R(q),k:.55+1*Math.pow(R(q+1),1.3),sq:.75+.25*R(q+2),a:sd>0?-20+R(q+3)*40:200-R(q+3)*40,bk:false,v:Math.floor(R(q+4)*3),au:R(q+5),td:k%2===0,sd:q,ch:'p'+j,ci:k})}});
/* 잎마다 '부모'를 정함: 팔에 더 가까운 이웃 잎이나 팔 자체. 잎은 부모에서 뻗은 잔가지 끝에 남 (떠 있는 잎이 없게) */
const armD=S=>Math.abs(S.y-(BY-3))+.35*Math.max(0,Math.abs(S.x-100)-50);
SL.forEach((S,i)=>{S.par=-1;
 if(S.ch){if(S.ci>0)S.par=SL.findIndex(o=>o.ch===S.ch&&o.ci===S.ci-1);
  S.ax=S.ch[0]==='p'?(S.x<100?55:145):Math.max(52,Math.min(148,S.x));S.ay=BY-3;return}
 let best=-1,bd=1e9;const di=armD(S);
 SL.forEach((o,j)=>{if(j===i||o.ch||armD(o)>=di-1.5)return;const dd=Math.hypot(o.x-S.x,o.y-S.y);if(dd<15&&dd<bd){bd=dd;best=j}});
 S.par=best;S.ax=Math.max(52,Math.min(148,S.x));S.ay=BY-3});
const SLO=SL.map((S,i)=>i).sort((a,b)=>armD(SL[a])-armD(SL[b]));
/* 잎 사이로 보이는 가지: 팔에서 나와 마디마다 살짝 꺾이며(지그재그) 올라가고, 끝은 잎 속에서 끝남 */
const CN=[];
for(let i=0;i<16;i++){
 const e=1600+i*5,s=i%2?1:-1,ou=i>=12,u=ou?.88+.12*R(e):(Math.floor(i/2)+.4+.3*R(e))/6,x0=100+s*u*(ou?60:52),
  hd=s*rr(10,48,e+1),n=4+Math.floor(R(e+2)*2),lim=TOPF(x0-100)-7,P=[[x0,BY-3]];
 let x=x0,y=BY-3;
 for(let k=0;k<n;k++){const a=(hd+(k%2?1:-1)*rr(10,20,e+3+k))*Math.PI/180,l=rr(5,7.5,e+9+k);
  x+=Math.sin(a)*l;y-=Math.cos(a)*l;if(BY-3-y>lim)break;P.push([x,y])}
 CN.push({P:P,t0:ou?.3+.5*R(e+15):.5+.2*u+.04*R(e+15),ou:ou,u:u,w:ou?1.5:2.1})}
/* ---- 포도송이: 위가 넓고 아래로 좁아지는 원뿔 모양, 어떤 송이는 옆에 작은 날개 송이 ---- */
const BN=[],TC=['#7E57B5','#6A3E91','#A3457F','#5B4BA0','#8E6AC0','#9A4F9A','#70489E'];   /* 다 익은 알의 색: 보라, 자주, 청보라, 연보라 */
function bunch(o){
 const sd=o.sd,nr=6+Math.floor(R(sd)*3),wm=3.3+R(sd+1)*1.3,ber=[],TCI=()=>0;
 for(let i=0;i<nr;i++){const t=i/(nr-1),n=Math.max(1,Math.round(wm*(1-Math.pow(t,1.7))*(.88+.24*R(sd*13+i))+(i<2?.4:0)));
  for(let c=0;c<n;c++){const e=sd*97+i*11+c;
   ber.push({x:(c-(n-1)/2)*3.25+(i%2?.7:-.5)+(R(e+1)-.5)*.9,y:i*2.9+(R(e+2)-.5)*.7,bk:R(e+3)<.28,o:R(e+4),rs:.88+.22*R(e+5),tc:TC[Math.floor(R(e+6)*TC.length)]})}}
 if(R(sd+2)<.45){const s=R(sd+3)<.5?-1:1,n=3+Math.floor(R(sd+4)*3);
  for(let c=0;c<n;c++){const e=sd*97+600+c;ber.push({x:s*(wm*1.7+(c%2)*2.8)+(R(e)-.5)*.6,y:1.8+Math.floor(c/2)*2.8+(R(e+2)-.5)*.5,bk:R(e+3)<.5,o:R(e+4),rs:.85+.2*R(e+5),tc:TC[Math.floor(R(e+6)*TC.length)]})}}
 ber.sort((a,b)=>a.y-b.y);
 BN.push(Object.assign({ber:ber,tilt:(R(sd+5)-.5)*16,br:.94+.12*R(sd+6),gs:.12},o))}
/* 시렁 아래 큰 송이들 (진행률에 따라) */
[-44,-24,-3,19,41].forEach((dx,j)=>{const e=2000+j*13,u=Math.abs(dx)/50,t0=.6+.06*u+.04*R(e),tv=[.84,.8,.775,.81,.87][j];
 bunch({sd:e,x:100+dx+(R(e+2)-.5)*5,y:BY+1.5-(j%3===1?7:j%3===2?2:0),sc:1+.22*R(e+3),pl:1+R(e+4)*12,tf:t0,ts:t0+.06,tv:tv,te:Math.min(.99,tv+.1+.03*R(e+5)),E:0})});
/* 양끝으로 더 열리는 송이들 (E에 따라) */
[[-1,58,.22],[1,61,.3],[-1,70,.4],[1,72,.48],[-1,76,.58],[1,79,.66],[-1,80,.76],[1,81,.82]].forEach(([s,a,t],j)=>{const e=2200+j*13;
 bunch({sd:e,x:100+s*a,y:BY+(a>50?-1+4*R(e):1.5),sc:.78+.2*R(e+1),pl:1+R(e+2)*5,tf:t,ts:t+.05,tv:t+.1,te:Math.min(1,t+.2),gs:.06,E:1})});

/* 시렁 위 새잎 사이에 늦게 맺히는 송이 (안쪽은 진행률, 바깥은 E) */
[[-34,14],[-13,23],[31,21]].forEach(([dx,hh],j)=>{const e=2300+j*13,t0=.82+.04*R(e),tv=.9+.03*R(e+1);
 bunch({sd:e,x:100+dx+(R(e+2)-.5)*4,y:BY+1,sc:.8+.12*R(e+3),pl:8+hh*.45,tf:t0,ts:t0+.04,tv:tv,te:Math.min(.995,tv+.06),gs:.07,E:0})});
[[-1,66,.38],[1,68,.52]].forEach(([s,a,t],j)=>{const e=2350+j*13;
 bunch({sd:e,x:100+s*a,y:BY+2,sc:.76+.1*R(e+1),pl:9+4*R(e+2),tf:t,ts:t+.05,tv:t+.11,te:Math.min(1,t+.24),gs:.06,E:1})});
/* 원줄기를 감아 올라가는 새 줄기 둘 (d0: 나오는 높이, P: 한 바퀴 도는 높이) */
const NS=[{d0:44,s:-1,ph:2*Math.PI/3,t0:.68,sp:.2,sd:61},{d0:62,s:1,ph:4*Math.PI/3,t0:.72,sp:.17,sd:62}];
/* 감아 올라가는 새 줄기 중간에 맺히는 송이 */
[[0,78,.79],[1,94,.82]].forEach(([j,hh,t],k)=>{const e=2450+k*13;
 bunch({sd:e,st:j,hh:hh,x:0,y:0,sc:.88+.1*R(e+1),pl:2,tf:t,ts:t+.05,tv:.9+.02*R(e+2),te:.995,gs:.08,E:0})});
/* 송이 색: 초록 -> 연두 -> 분홍빛 -> 자주 -> 보라 -> 짙은 보라 (다 익어도 알마다 조금씩 다름) */
const DCOL=[[0,'#9DC45A'],[.2,'#C2CF66'],[.38,'#D58A84'],[.55,'#B8458C'],[.75,'#86409E'],[1,'#56307F']];
const dcolor=v=>{v=cp(v);for(let i=1;i<DCOL.length;i++){if(v<=DCOL[i][0]){const a=DCOL[i-1],b=DCOL[i];return mx(a[1],b[1],(v-a[0])/(b[0]-a[0]))}}return DCOL[DCOL.length-1][1]};
const ell=(x,y,rx,ry)=>'M'+f1(x-rx)+' '+f1(y)+'a'+f1(rx)+' '+f1(ry)+' 0 1 0 '+f1(2*rx)+' 0a'+f1(rx)+' '+f1(ry)+' 0 1 0 '+f1(-2*rx)+' 0Z';
/* 송이 하나: 꽃 -> 작은 초록 알 -> 알이 굵어짐 -> 알마다 때를 달리해 익음 (c는 이 송이의 시계: 진행률 또는 E) */
function drawBunch(B,c,cr){
 const ap=ss(B.tf-.05,B.tf+.02,c);if(ap<.04)return '';
 const x=B.x,y=B.y,sc=B.sc*(.6+.4*ap),fl=c<B.ts,rg=fl?0:ss(B.ts,B.ts+B.gs,c),pk=.68+.32*rg,
  a=(B.tilt*(.5+.5*rg))*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),top=y+B.pl*sc,P=cp(((cr==null?c:cr)-B.tv)/(B.te-B.tv));
 let out='<path d="M'+f1(x)+' '+f1(y)+'Q'+f1(x+sa*2)+' '+f1(y+B.pl*sc*.5)+' '+f1(x-sa*1.2)+' '+f1(top)+'" stroke="'+(rg>.5?'#8C7A48':'#93AD58')+'" stroke-width="'+f1(.7+.5*sc)+'" fill="none" stroke-linecap="round"/>';
 const bk={},fr={};let hl='',stm='',dust='';
 B.ber.forEach(b=>{
  const bx=b.x*pk*sc,by=b.y*pk*sc,px=x-sa*1.2+bx*ca-by*sa,py=top+1.2*sc+bx*sa+by*ca;
  if(fl){   /* 작은 꽃봉오리, 몇 개는 막 핀 꽃 */
   const r=(.55+.25*b.rs)*sc*ap,T=b.bk?bk:fr,col=b.o<.35?'#EEF0C2':b.bk?'#A9C463':'#C5DA82';
   T[col]=(T[col]||'')+ell(px,py,r,r);
   if(c>B.ts-.035&&b.o<.55){const L=1.6*sc*ap*ss(B.ts-.035,B.ts-.02,c);for(let m=0;m<5;m++){const g=m*1.26+b.o*4,ex=px+Math.sin(g)*L,ey=py-Math.cos(g)*L;stm+='M'+f1(px)+' '+f1(py)+'L'+f1(ex)+' '+f1(ey);dust+=ell(ex,ey,.32*sc,.32*sc)}}   /* 흰 수술이 별처럼 터짐 */
   return}
  const r=(.72+1.45*rg)*b.rs*B.br*sc,v=cp((P-.45*b.o)/.55),q=Math.round(v*10)/10;
  let col=q<.55?dcolor(q):mx(dcolor(.55),b.tc,(q-.55)/.45);if(b.bk)col=lt(col,-.22);
  const T=b.bk?bk:fr;T[col]=(T[col]||'')+ell(px+(b.bk?.25*sc:0),py-(b.bk?.5*sc:0),r,r*1.08);
  if(!b.bk&&r>.9)hl+=ell(px-.36*r,py-.4*r,.32*r,.36*r)});
 const put=T=>Object.keys(T).forEach(col=>{out+='<path d="'+T[col]+'" fill="'+col+'"'+(fl?'':' stroke="'+lt(col,-.42)+'" stroke-width=".4"')+'/>'});
 put(bk);put(fr);
 if(stm)out+='<path d="'+stm+'" stroke="#F3EFC8" stroke-width=".35" stroke-linecap="round"/><path d="'+dust+'" fill="#F2D86A"/>';
 if(hl)out+='<path d="'+hl+'" fill="#fff" opacity="'+f1(.45-.12*P)+'"/>';
 return out}

/* ---- 땅에 떨어진 알: 처음 셋은 진행률로, 나머지는 E로 ---- */
const FA=[[64,175.5,.93],[134,174.8,.965],[121,178.5,.99],[72,179,.3],[141,177.5,.42],[55,177,.52],[129,181,.6],[80,182,.68],[150,174.5,.76],[60,181.5,.84],[112,182.5,.9],[44,175,.96]];

/* ---- 포도씨(물방울 모양, 끝이 뾰족) ---- */
const PIT='M-4 0C-4-2.5 .8-3 4.2-.7L5.4 0L4.2 .7C.8 3-4 2.5-4 0Z';
const HUSK=k=>k<.05?'':'<g transform="translate(110.5 164) rotate(14) scale('+f1(1.33*k)+')"><path d="'+PIT+'" fill="#8B5A3A" stroke="#5B3820" stroke-width=".5"/><path d="M-3 .3C0 1 2.6 .9 4.4 .3" stroke="#3E2614" stroke-width=".5" fill="none"/></g>';
/* ---- ㄷ자 시렁: 1%부터 연하고 가늘게 서 있음 (나무 기둥 둘, 가로대, 가운데 말뚝) ---- */
const SKX=103;
const TREL=(()=>{const wd='#DCC7A3',ed='#C7AE85';let s='';
 [52,148].forEach(x=>{s+='<path d="M'+(x-1.7)+' 172V'+(BY+2)+'H'+(x+1.7)+'V172Z" fill="'+wd+'" stroke="'+ed+'" stroke-width=".5"/>'});
 s+='<rect x="47.5" y="'+(BY-2.3)+'" width="105" height="4.6" rx="2.3" fill="'+wd+'" stroke="'+ed+'" stroke-width=".5"/>';
 return s+'<path d="M'+(SKX-.7)+' 173V'+(BY+2.6)+'H'+(SKX+.7)+'V173Z" fill="#D3BC95"/>'})();
/* 꺾은선 도구 */
const plen=P=>{let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s};
function ptOn(P,d){for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=l||i===P.length-1){const u=cp(d/l);
   return [P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u,Math.atan2(P[i][0]-P[i-1][0],-(P[i][1]-P[i-1][1]))*180/Math.PI]}d-=l}return P[P.length-1]}
function prefix(P,L){const o=[P[0]];let s=0;for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(s+l>=L){o.push(ptOn(P,L));return o}s+=l;o.push(P[i])}return o}
function tube(P,w0,w1,col){const n=P.length-1,L=[],Q=[];
 for(let k=0;k<=n;k++){const A=P[Math.max(0,k-1)],B=P[Math.min(n,k+1)],a=Math.atan2(B[0]-A[0],-(B[1]-A[1])),w=(w0+(w1-w0)*Math.pow(k/n,.7))/2;
  L.push(f1(P[k][0]-Math.cos(a)*w)+' '+f1(P[k][1]-Math.sin(a)*w));Q.push(f1(P[k][0]+Math.cos(a)*w)+' '+f1(P[k][1]+Math.sin(a)*w))}
 return '<path d="M'+L.join('L')+'L'+Q.reverse().join('L')+'Z" fill="'+col+'"/>'}
/* 말뚝(세로)을 감은 덩굴손 / 가로대(가로)를 감은 덩굴손 */
function coilV(x0,y0,sx,sy,k){if(k<.1)return '';let d='M'+f1(x0)+' '+f1(y0)+'Q'+f1((x0+sx)/2)+' '+f1(sy+1)+' '+f1(sx-1.4)+' '+f1(sy);
 const n=Math.round(16*k);for(let i=1;i<=n;i++){const t=i*.42;d+='L'+f1(sx+1.4*Math.sin(t-1.57))+' '+f1(sy-t*.38)}return d}
function coilH(x0,y0,bx,dir,k){if(k<.1)return '';let d='M'+f1(x0)+' '+f1(y0)+'Q'+f1(bx)+' '+f1(y0+1)+' '+f1(bx)+' '+f1(BY-3);
 const n=Math.round(15*k);for(let i=1;i<=n;i++){const t=i*.45;d+='L'+f1(bx+dir*t*.4)+' '+f1(BY-3.1*Math.cos(t))}return d}
/* 시렁 끝에서 뻗어 나가는 덩굴 가닥: 오른쪽은 바깥으로 나갔다가 세 가닥으로 늘어지고, 왼쪽은 바깥 왼쪽 위로 솟음
   st: 자라기 시작하는 때(무르익음 기준), k: 잎 크기, dl: 잎 간격 */
const OVR=[
 {s:1,st:0,k:1.2,dl:4.2,P:[[148,BY-2.6],[156,BY-3.6],[164,BY-3.2],[171,60],[176.5,65],[180,73],[181.5,84],[181.8,97],[181,110],[179.5,122],[177.5,132]]},
 {s:1,st:.22,k:1.1,dl:4.6,P:[[159,BY-1.2],[164.5,63],[168.2,72],[169.8,84],[169.8,96],[168.8,106]]},
 {s:1,st:.38,k:1,dl:4.8,P:[[151.5,BY],[155,66],[156.6,76],[156.8,86]]},
 {s:-1,st:0,k:1.05,dl:4.6,P:[[50,BY-3],[42,BY-5],[34,BY-6],[26,BY-7.5],[20,48],[15.5,43],[13,36.5],[13,29.5],[15,23.5]]},
 {s:-1,st:.3,k:.95,dl:4.8,P:[[30,BY-6.5],[25,BY-12],[21.5,40],[20,33],[20.5,26.5]]}].map((O,i)=>{O.L=plen(O.P);O.lv=[];
 for(let d=4,k=0;d<O.L-2;d+=O.dl+1.6*R(i*97+k),k++)O.lv.push({d,sd:k%2?1:-1,e:i*311+k*3});return O});

/* ---- 1~9%: 흙더미 꼭대기에서 싹이 트는 모습 (1.4배로 크게 그림) ---- */
function seed(u){let h='';
 const hv=ss(0,.25,u);
 h+='<ellipse cx="100" cy="166.4" rx="'+f1(5+4*hv)+'" ry="'+f1(1.2+1.4*hv)+'" fill="#B58C63"/>';
 if(hv>.3)h+='<path d="M95.6 166.2L97.6 164.9L99 165.8M101.2 165.6L103 164.8L104.8 165.9" stroke="#8E6A47" stroke-width=".5" fill="none" stroke-linecap="round"/>';
 /* 싹: 고리처럼 휘어 흙을 밀고 올라왔다가 펴지고, 씨 껍질 모자를 쓴 떡잎이 열림 */
 const Ht=9.5+12*ss(.3,.95,u),hk=1-ss(.55,.78,u),up=ss(.18,.3,u);
 if(up>.03){const H=Ht*up,ex=100+5*hk,ey=166-H+6.5*hk,cx=100+.6*hk,cy=166-H-3*hk,op=1-hk;
  h+='<path d="M100 166.5L100 '+f1(Math.min(166.5,166-H+3*hk))+'Q'+f1(cx)+' '+f1(cy)+' '+f1(ex)+' '+f1(ey)+'" stroke="#AFD877" stroke-width="'+f1(1.6+.8*ss(.5,1,u))+'" stroke-linecap="round" fill="none"/>';
  const a1=160+(-58-160)*op,a2=200+(58-200)*op,ck=1.05*(.55+.45*op);
  if(up>.3)h+=gt(ex,ey,a1-90,ck,'<path d="'+OV+'" fill="#B7E07A"/>')+gt(ex,ey,a2-90,ck,'<path d="'+OV+'" fill="#A6D86B"/>');
  if(u<.82){const am=(a1+a2)/2*Math.PI/180,tx=ex+Math.sin(am)*8.2*ck,ty=ey-Math.cos(am)*8.2*ck;if(ty<163)h+=gt(tx,ty,(a1+a2)/2-90,1.05,'<path d="'+PIT+'" fill="#8B5A3A" stroke="#5B3820" stroke-width=".5"/>')}
  const nb=ss(.8,1,u);if(nb>.05)h+=leafU(ex,ey,-98,.42*nb,6)}
 if(up<.6){const sk=1+.15*ss(0,.25,u),o=1-ss(.3,.4,u);
  h+='<g opacity="'+f1(o)+'">'+gt(99.6,163.6,-20,1.25*sk,'<path d="'+PIT+'" fill="#8B5A3A" stroke="#5B3820" stroke-width=".5"/><ellipse cx="-1.2" cy="-.9" rx="1.6" ry=".55" fill="#B98A64" opacity=".7"/>'
   +(u>.12?'<path d="M-3.4 .2C-1 '+f1(.5*ss(.12,.25,u))+' 1.6 '+f1(-.4*ss(.12,.25,u))+' 4.6 0" stroke="#E9DDBC" stroke-width="'+f1(.7*ss(.12,.25,u))+'" fill="none"/>':''))+'</g>'}
 if(u>=.82)h+=HUSK(1/1.4).replace('translate(110.5 164)','translate(107.5 164.6)');
 return h}

/* 뻗어 나간 덩굴의 송이 (무르익음에 따라): 오른쪽 가닥에 셋 */
const OB=[];
[[0,.45,.4],[0,.9,.7],[1,.8,.6]].forEach(([oi,f,t],j)=>{const O=OVR[oi],od=O.L*f,q=ptOn(O.P,od),e=2700+j*7;
 bunch({sd:e,x:q[0]-1.5,y:q[1]+1,sc:.86+.12*R(e+1),pl:2+3*R(e+2),tf:t,ts:t+.05,tv:t+.08,te:1,gs:.08,E:1});
 const B=BN.pop();B.ov=oi;B.od=od;OB.push(B)});
/* 몸통 폭 */
function tw(d,Ht,p,E){
 const q=ss(.22,.7,p),young=1.4+1.4*(1-d/Math.max(Ht,1)),
  wb=8+3*ss(.7,1,p)+6*E,mat=4.2+(wb-4.2)*Math.pow(Math.max(0,1-d/HM),1.1),
  fl=(4+10*E)*ss(.6,1,p)*Math.pow(Math.max(0,1-d/16),1.6);
 return (young*(1-q)+mat*q)*(.5+.5*ss(0,7,Ht-d))+fl}

/* 그림의 시간표: 읽는 사람이 처음부터 끝까지 고르게 자라는 것을 느끼도록 진행률(0~90%)을 그림 속 시간으로 바꿈
   (0~90% 구간의 그림 변화량을 재서 고르게 퍼지도록 정한 값, 90% 이후는 그대로) */
const PQ=[0,.01,.02,.03,.04,.05,.06,.07,.08,.09,.1,.209,.252,.277,.300,.340,.365,.393,.408,.434,.481,.535,.575,.602,.612,.621,.625,.628,.634,.640,.645,.651,.656,.660,.666,.672,.677,.680,.681,.684,.686,.689,.692,.696,.700,.702,.705,.708,.711,.715,.718,.722,.725,.728,.730,.733,.736,.740,.744,.746,.750,.753,.757,.761,.766,.771,.775,.779,.784,.790,.796,.802,.809,.816,.822,.828,.834,.839,.843,.848,.853,.857,.862,.867,.871,.876,.882,.887,.892,.896,.900],
 remap=p=>{if(p>=.9)return p;const i=Math.min(89,Math.floor(p*100)),t=p*100-i;return PQ[i]+(PQ[i+1]-PQ[i])*t};
function vineT(T,p,r,tot){
 const P0=cp(p);p=remap(P0);const full=tot>=1189,
  E=full&&p>.9?.1+.9*(p-.9)/.1:.2*ss(.8,1,p);   /* 무르익음: 90%까지는 목표와 상관없이 같음 */
 const lc=mx('#B7E07A',T.lc,cp((p-.1)/.6)),dk=lt(lc,-.16),nw='#93C95F',
  bark=mx(mx('#8CC25A',T.tc,ss(.22,.6,p)),'#6A5040',.3*ss(.6,1,p)),bdk=lt(bark,-.38),bli=lt(bark,.18),
  cane=mx('#93C35E','#8F7A55',.6*ss(.75,1,p)),tnc=mx('#A9C870','#B39A64',.4*ss(.88,1,p)),
  au=ss(.94,1,p)*(.6+.4*E);                  /* 물든 잎의 양 */
 let h='';

 curLid=String(++uid);
 h+='<defs>'+LFD([dk,lc,lt(lc,.13),nw,'#B9B85E','#D9825E','#D99CA3'])+'</defs>'+TREL;
 /* 1) 씨앗 (0~9%) : 흙더미 꼭대기에서 싹이 트는 모습을 크게 */
 if(p<.1)return h+'<g transform="translate(100 166) scale(1.4) translate(-100 -166)">'+seed(p/.1)+'</g>';

 const Ht=35+(HM-35)*spurt(21,cp((p-.1)/.35)),reach=Ht>=HM-.5,gA=reach?spurt(31,cp((p-.45)/.27)):0;
 let st='',yl='',lvB='',lvF='',cn='',td='',bu='',bu2='',cv='';

 /* 땅 위로 드러난 뿌리 (굵어지며 퍼짐) */
 const rt=ss(.55,1,p);
 if(rt>.02){
  const nR=2+Math.round(3*E);
  for(let i=0;i<nR;i++){const s=i%2?1:-1,e=2400+i*5,L=(16+rr(4,8,e)+16*E)*rt*(i<2?1:ss(.1+.15*i,.3+.15*i,E)),w=(1.6+2*E)*rt*(.8+.3*R(e+1)),x0=100+s*(1+2*R(e+2)),y0=167+R(e+3)*1.5-i*.6;
   if(L<2)continue;
   st+='<path d="M'+f1(x0)+' '+f1(y0-w*1.6)+'C'+f1(x0+s*L*.35)+' '+f1(y0-w*1.3)+' '+f1(x0+s*L*.7)+' '+f1(y0-w*.5)+' '+f1(x0+s*L)+' '+f1(173+R(e+4)*1.5)+'C'+f1(x0+s*L*.6)+' '+f1(y0+3)+' '+f1(x0+s*L*.3)+' '+f1(y0+1.5)+' '+f1(x0)+' '+f1(y0+1.5)+'Z" fill="'+bark+'"/><path d="M'+f1(x0+s*L*.15)+' '+f1(y0-w*.9)+'Q'+f1(x0+s*L*.5)+' '+f1(y0-w*.6)+' '+f1(x0+s*L*.85)+' '+f1(y0)+'" stroke="'+bdk+'" stroke-width=".5" fill="none" opacity=".6"/>'}}

 /* 어린 줄기의 잎과 덩굴손 (줄기가 나무가 되면 노랗게 물들어 아래쪽부터 떨어짐) */
 for(let k=0;k<12;k++){
  const d=40+k*7.4;if(d>Ht-4)break;
  const ft=d<66?.87+.08*d/66:9,fo=1-ss(ft,ft+.035,P0);if(fo<.12)continue;   /* 87% 이후 아래쪽 잎만 물들어 짐 */
  const gl=ss(d,d+16,Ht),side=k%2?-1:1,e=900+k*3,x=TX(d),y=171-d,big=1-.3*d/HM;
  yl+='<g>'+leafU(x+side*.8,y,(side>0?-18:-162)+(R(e)-.5)*30+side*20*gl+side*40*(1-fo),(.75+.8*R(e+1))*gl*big*ss(0,.6,fo),fo<.9?4:gl<.35?6:gl<.7?3:k%3,.75+.25*R(e+2),k<2)+'</g>';
  /* 마디마다 곁가지가 뻗고 그 끝에 잎이 남 (올라가는 동안 가지와 잎이 번갈아 늘어남) */
  if(k%2===0&&k>0){const gs=ss(d+4,d+26,Ht),L=(9+R(e+5)*6)*gs,a=(side*(58+R(e+6)*14))*Math.PI/180,x2=x+Math.sin(a)*L,y2=y-Math.cos(a)*L;
   if(gs>.08&&fo>.15){yl+='<g><path d="M'+f1(x)+' '+f1(y)+'Q'+f1(x+Math.sin(a)*L*.6)+' '+f1(y-Math.cos(a)*L*.3)+' '+f1(x2)+' '+f1(y2)+'" stroke="#93C35E" stroke-width=".9" fill="none" stroke-linecap="round"/>'
    +leafU(x+Math.sin(a)*L*.55,y-Math.cos(a)*L*.4,side>0?20:160,(.6+.6*R(e+8))*gs*ss(0,.6,fo),fo<.9?4:gs<.7?3:(k+1)%3,.8,k<5)
    +leafU(x2,y2,side>0?-30+R(e+7)*30:-150-R(e+7)*30,(.8+.6*R(e+9))*gs*ss(0,.6,fo),fo<.9?4:gs<.7?3:k%3,.8)+'</g>';
    if(gs>.5&&fo>.6)yl+='<path d="'+tendril(x2,y2,side*20,5,side,gs)+'" stroke="'+tnc+'" stroke-width=".55" fill="none" stroke-linecap="round"/>'}}
  if(k%3!==2&&gl>.3&&fo>.6){const t=-side>0?coilV(x+.8,y-1,SKX,y-3.5,gl):tendril(x-side*.8,y-1,-side*(55+R(e+3)*20),7,side,gl);   /* 덩굴손은 잎 맞은편, 말뚝 쪽이면 말뚝을 감음 */
   if(t)yl+='<path d="'+t+'" stroke="'+tnc+'" stroke-width=".55" fill="none" stroke-linecap="round"/>'}}
 yl+=HUSK(1-ss(.26,.32,p));
 const co=1-ss(.18,.3,p);
 if(co>.05)yl+='<g opacity="'+f1(ss(0,.5,co))+'">'+gt(TX(35),136,-148-20*(1-co),1.47,'<path d="'+OV+'" fill="'+mx('#D8C866','#B4E07A',co)+'"/>')+gt(TX(35),136,-32+20*(1-co),1.47,'<path d="'+OV+'" fill="'+mx('#D8C866','#A5D86B',co)+'"/>')+'</g>';   /* 떡잎: 노래지며 작아져 떨어짐 */

 /* 몸통: 두 가닥이 꼬여 올라간 모양 */
 {const n=Math.max(3,Math.ceil(Ht/2.5)),L=[],Q=[],L2=[],Q2=[],tq=ss(.35,.65,p);
  for(let k=0;k<=n;k++){const d=Ht*k/n,w=tw(d,Ht,p,E)/2,x=TX(d),y=171-d;L.push(f1(x-w)+' '+f1(y));Q.push(f1(x+w)+' '+f1(y));
   const o=w*.42*Math.sin(2*Math.PI*d/30),w2=w*(.42+.12*Math.cos(2*Math.PI*d/30));L2.push(f1(x+o-w2)+' '+f1(y));Q2.push(f1(x+o+w2)+' '+f1(y))}
  st+='<path d="M'+L.join('L')+'L'+Q.reverse().join('L')+'Z" fill="'+bark+'"/>';
  if(tq>.03){
   const ld=L2.join('L'),qd=Q2.slice().reverse().join('L');
   st+='<path d="M'+ld+'L'+qd+'Z" fill="'+bli+'" opacity="'+f1(.75*tq)+'"/><path d="M'+ld+'M'+Q2.join('L')+'" stroke="'+bdk+'" stroke-width=".7" fill="none" stroke-linejoin="round" opacity="'+f1(.8*tq)+'"/>';
   let pl='';
   for(let k=0;k<14;k++){const dd=6+k*8+(R(950+k)-.5)*4;if(dd>Ht-6)break;const w=tw(dd,Ht,p,E),x=TX(dd)+(R(960+k)-.5)*w*.6;
    pl+='M'+f1(x)+' '+f1(171-dd)+'l'+f1((R(970+k)-.5)*1.4)+' '+f1(-3-R(980+k)*3)}
   if(pl)st+='<path d="'+pl+'" stroke="'+bdk+'" stroke-width=".55" stroke-linecap="round" opacity="'+f1(.55*tq)+'"/>'}
  /* 옹이 */
  const kn=ss(.7,1,p);
  if(kn>.03)[[34,-1],[71,1]].forEach(([d,s])=>{const w=tw(d,Ht,p,E)/2;st+='<ellipse cx="'+f1(TX(d)+s*w*.35)+'" cy="'+f1(171-d)+'" rx="'+f1(1.3*kn)+'" ry="'+f1(1.9*kn)+'" fill="'+bdk+'"/>'});
  /* 말뚝에 묶은 끈 (줄기가 굵어지면 사라짐) */
  const ty=ss(.16,.22,p)*(1-ss(.6,.72,p));
  if(ty>.5)[44,70,96].forEach(d=>{if(Ht>d+4){const w=tw(d,Ht,p,E)/2+.9;st+='<path d="M'+f1(Math.min(TX(d)-w,99.4))+' '+f1(171-d-.4)+'L'+f1(Math.max(TX(d)+w,SKX+.9))+' '+f1(171-d+.6)+'" stroke="#EADBB8" stroke-width="1" stroke-linecap="round"/>'}});
  /* 자라는 줄기 끝: 고개 숙인 순과 새잎 */
  if(!reach){const x=TX(Ht),y=171-Ht;st+='<path d="M'+f1(x)+' '+f1(y)+'q1.6 -3 3.4 -1.6" stroke="#A9D46C" stroke-width="1.1" fill="none" stroke-linecap="round"/>'+leafU(x+.5,y-.5,-70,.55,6,.8)}}

 /* 70%쯤 줄기 허리에서 새 줄기 둘이 나와 원줄기를 나선으로 감으며 시렁까지 올라가고, 점점 굵어짐
    (뒤로 돌아간 부분은 원줄기 뒤에, 앞으로 나온 부분은 앞에 그림) */
 let sB='',sF='';
 BN.forEach(B=>{B.vis=0});
 if(reach)NS.forEach((S,j)=>{
  const g=ss(S.t0-.02,S.t0+.02,p);if(g<.05)return;
  const gr=spurt(S.sd,cp((p-S.t0)/S.sp)),dT=S.d0+(HM-1-S.d0)*gr,wd=ss(S.t0+.06,S.t0+.3,p),
   sw=(1.6+2.7*wd+.9*ss(.9,1,p)+1.8*E)*g,col=mx('#9CCB62',lt(bark,.14),ss(S.t0+.04,S.t0+.22,p)),edge=lt(col,-.35),
   ph=d=>2*Math.PI*d/30+S.ph,pos=d=>{const w=tw(d,Ht,p,E)/2+sw*.3;return [TX(d)+w*Math.sin(ph(d)),171-d]};
  if(dT>S.d0+1){
   let seg=[],dep=null;const fl=()=>{if(seg.length>1){const pth='M'+seg.join('L'),ww=f1(sw*(dep>0?1:.9));
     const o='<path d="'+pth+'" stroke="'+edge+'" stroke-width="'+f1(sw+.7)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="'+pth+'" stroke="'+(dep>0?col:lt(col,-.15))+'" stroke-width="'+ww+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
     if(dep>0)sF+=o;else sB+=o}seg=[]};
   for(let d=S.d0;d<=dT+.01;d+=1.4){const dd=Math.min(d,dT),q=pos(dd),c=Math.cos(ph(dd))>0?1:-1;
    if(dep!==null&&c!==dep){seg.push(f1(q[0])+' '+f1(q[1]));fl()}dep=c;seg.push(f1(q[0])+' '+f1(q[1]))}
   fl()}
  BN.forEach(B=>{if(B.st===j&&dT>B.hh+4){const q=pos(B.hh),sd=Math.sin(ph(B.hh))>0?1:-1;B.vis=1;B.x=q[0]+sd*sw*.5;B.y=q[1]+1}});
  /* 처음 나온 자리의 잎 무더기 (계속 남음) */
  const w0=tw(S.d0,Ht,p,E)/2,x0=TX(S.d0)+S.s*w0*.8,y0=171-S.d0;
  [[-30,1],[10,.9],[50,.8]].forEach(([da,kk],q)=>{const e=2500+j*9+q;yl+=leafU(x0,y0,(S.s>0?0:180)+S.s*da+(R(e)-.5)*20,1.15*kk*g*(.9+.2*R(e+1)),wd<.5?3:(q+j)%3,.75+.25*R(e+2))});
  td+=tendril(x0,y0-2,S.s*40,6,S.s,g);
  /* 올라가는 끝: 새잎 두세 장과 덩굴손 (시렁에 닿으면 잎 속으로 들어감) */
  if(gr<.97){const q=pos(dT),sd=Math.sin(ph(dT))>0?1:-1;
   sF+=leafU(q[0],q[1],sd>0?-35:-145,.85,3,.8)+leafU(q[0],q[1]+2,sd>0?20:160,.7,3,.8);
   td+=tendril(q[0],q[1],sd*30,5,sd,1)}
  /* 감아 올라가며 중간중간 잎 (아래쪽부터 차례로) */
  for(let k=1;k<8;k++){const d=S.d0+k*11+S.s*2;if(d>dT-5||d>HM-6)break;
   const q=pos(d),sd=Math.sin(ph(d))>0?1:-1,e=2550+j*11+k,gl=ss(d+6,d+20,dT);if(gl<.1)continue;
   (Math.cos(ph(d))>0?sF:sB);const L=leafU(q[0]+sd*sw*.4,q[1],sd>0?(R(e)-.5)*60:180+(R(e)-.5)*60,gl*(.7+.75*R(e+1)),gl<.7?3:k%3,.75+.25*R(e+2));
   if(Math.cos(ph(d))>0)sF+=L;else sB+=L}});
 /* 줄기 위쪽에서 잎 덩어리로 이어지는 잎들 (아래 줄기와 위 잎이 한 덩어리로 보이게) */
 if(reach)for(let i=0;i<6;i++){const e=2700+i*5,d=HM-30+i*4.6+(R(e)-.5)*3,sd=i%2?1:-1,t0=.73+.025*i+.02*R(e+1),g=ss(t0,t0+.08,p);if(g<.05)continue;
  const w=tw(d,Ht,p,E)/2,x=TX(d)+sd*(w+1+R(e+2)*6),y=171-d;
  yl+=leafU(x,y,sd>0?-60+R(e+3)*70:240-R(e+3)*70,(.75+.75*R(e+4))*(.5+.5*g),g<.8?3:Math.floor(R(e+5)*3),.72+.28*R(e+6));
  if(i%4===1)td+=tendril(x,y,sd*50,6,sd,g)}
 /* 시렁 위의 두 팔 */
 if(gA>.01){
  const aw=1.6+2.6*ss(.5,1,p)+E,ac=mx(cane,bark,ss(.55,.85,p));
  [-1,1].forEach(s=>{const L=50*gA,x1=HX+s*L;
   st+='<path d="M'+f1(HX)+' '+f1(HY+1)+'Q'+f1(HX+s*L*.3)+' '+f1(BY-4.5)+' '+f1(HX+s*L*.6)+' '+f1(BY-3)+'T'+f1(x1)+' '+f1(BY-3.2)+'" stroke="'+ac+'" stroke-width="'+f1(aw)+'" fill="none" stroke-linecap="round"/>'});
  [-1,1].forEach(s=>[9,23,37].forEach(u=>{if(50*gA>u+3)td+=coilH(HX+s*u,BY-3.4,HX+s*(u+2.5),s,ss(u/50,u/50+.15,gA))}));   /* 가로대를 감은 덩굴손 */
  st+='<ellipse cx="'+f1(HX)+'" cy="'+f1(HY)+'" rx="'+f1(2+2.6*ss(.5,1,p)+E)+'" ry="'+f1(1.6+1.8*ss(.5,1,p))+'" fill="'+bark+'"/>'}

 /* 잎 사이로 보이는 가지 (팔에서 나와 마디마다 꺾임, 굵은 데서 가늘게, 자라면서 갈색으로 굳음) */
 const wood=mx(cane,bark,.25+.6*ss(.7,.95,p));
 CN.forEach(C=>{const g=C.ou?ss(C.t0,C.t0+.2,E):ss(C.t0,C.t0+.16,p)*ss(C.u-.08,C.u+.06,gA);if(g<.05)return;
  const n=C.P.length-1,m=g*n;
  for(let k=0;k<n&&k<m;k++){const f=Math.min(1,m-k),A=C.P[k],B=C.P[k+1],x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f;
   cn+='<path d="M'+f1(A[0])+' '+f1(A[1])+'L'+f1(x)+' '+f1(y)+'" stroke="'+wood+'" stroke-width="'+f1(Math.max(.6,C.w*(1-.7*k/n)*(.6+.4*g)))+'" stroke-linecap="round"/>';
   if(f<1)break}});
 /* 잎 덩어리: 팔에 가까운 잎부터, 부모 잎이 자란 만큼만 자식 잎이 남 */
 const GS=[];let tw2='';
 SLO.forEach(i=>{const S=SL[i];
  let g;
  if(S.outer)g=ss(S.t0,S.t0+.14,E);
  else{const ax=Math.abs(S.x-100)/50;g=ss(S.t0,S.t0+.1,p)*ss(Math.min(1,ax)-.12,Math.min(1,ax)+.05,gA)}
  const pg=S.par>=0?(GS[S.par]||0):1;g=Math.min(g,ss(.35,.8,pg));GS[i]=g;
  if(g<.06)return;
  /* 부모에서 뻗은 잔가지 (자라는 만큼 길어짐) */
  const P=S.par>=0?SL[S.par]:null,px=P?P.x:S.ax,py=P?P.y:S.ay,tx=px+(S.x-px)*ss(0,.5,g),ty=py+(S.y-py)*ss(0,.5,g);
  tw2+='M'+f1(px)+' '+f1(py)+'Q'+f1((px+tx)/2+(R(S.sd+50)-.5)*4)+' '+f1((py+ty)/2-1.5)+' '+f1(tx)+' '+f1(ty);
  if(g<.25)return;
  let v=g<.4&&S.k<1?6:g<.75?3:S.bk?0:S.v;
  if(au>0&&S.au<.035*au)v=S.au<.012*au?5:4;
  const L=leafU(tx,ty,S.a,S.k*(.35+.65*g)*(tx<30||tx>170?.76:1),v,S.sq);
  if(S.bk)lvB+=L;else lvF+=L;
  if(S.td&&g>.5){const ed=Math.abs(S.x-100)>66;td+=tendril(S.x,S.y,ed?0:S.x<100?-60:60,6,(S.x<100?-1:1)*(ed?-1:1),g)}});
 if(tw2)cn+='<path d="'+tw2+'" stroke="'+mx(cane,bark,.3+.5*ss(.7,.95,p))+'" stroke-width=".8" fill="none" stroke-linecap="round"/>';

 /* 송이 */
 BN.forEach((B,i)=>{let o='',c=B.E?E:p;
  if(B.st!==undefined){if(B.vis)o=drawBunch(B,p,P0)}else if(B.E){if(E>.02)o=drawBunch(B,E)}else{const ax=Math.min(1,Math.abs(B.x-100)/50);if(gA>ax+.05)o=drawBunch(B,p,P0)}
  if(o)bu+=o});

 /* 시렁 끝에서 뻗어 나가는 덩굴: 신약만·구약만은 짧게, 신구약 전체는 길게 (오른쪽은 늘어지고 왼쪽은 솟음) */
 let ov='';
 {const G=Math.pow(cp(E),.65);if(G>.02)OVR.forEach((O,oi)=>{const g=cp((G-O.st)/(1-O.st));if(g<.02)return;const Lc=O.L*g,A=prefix(O.P,Lc);if(A.length<2)return;
  ov+=tube(A,(oi%3?1.6:2.2)+1.4*E,.9,O.s<0?mx('#9CCB62',bark,.25*E):mx('#9CCB62',bark,.3+.5*E));
  O.lv.forEach((V,j)=>{const gl=ss(0,1,cp((Lc-V.d)/9));if(gl<.05)return;const q=ptOn(O.P,V.d),e=V.e;
   /* 그림 밖으로 나가지 않게: 오른쪽 바깥 잎은 아래·안쪽으로, 왼쪽 위 잎은 왼쪽 위·옆으로 */
   const dir=O.s>0&&q[0]>172?180+(V.sd>0?-1:1)*(15+30*R(e)):O.s<0&&q[0]<24?(V.sd>0?15+40*R(e):-3-15*R(e)):O.s<0&&q[1]<36?-90+V.sd*(25+25*R(e)):q[2]+V.sd*(45+35*R(e));
   ov+=leafU(q[0]+V.sd*.6,q[1],dir-90,O.k*(.85+.35*R(e+1))*(.3+.7*gl)*(q[1]<30||q[0]<22?.78:1),gl<.35?6:gl<.8||O.s<0&&R(e+2)<.5?3:Math.floor(R(e+2)*3),.8+.2*R(e+3));
   if(j%3===1&&gl>.5)td+=tendril(q[0],q[1],O.s<0&&q[0]<26?10:O.s*60,6,O.s<0&&q[0]<26?1:O.s,gl)});
  OB.forEach(B=>{if(B.ov===oi&&Lc>B.od+2)ov+=drawBunch(B,E)});
  if(g<.99){const q=A[A.length-1];ov+=leafU(q[0],q[1],q[2]-105,.55,6)+leafU(q[0],q[1],q[2]-70,.4,3)}})}
 /* 땅에 떨어진 알 */
 let fa='';
 FA.forEach(([x,y,t],j)=>{const g=j<3?ss(t,t+.02,p):ss(t,t+.06,E);if(g<.05)return;
  const col=dcolor(.75+.25*R(2600+j));fa+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+f1(2*g)+'" ry="'+f1(1.8*g)+'" fill="'+col+'" stroke="'+lt(col,-.35)+'" stroke-width=".3"/><ellipse cx="'+f1(x-.6)+'" cy="'+f1(y-.6)+'" rx="'+f1(.55*g)+'" ry="'+f1(.45*g)+'" fill="#fff" opacity=".35"/>'});

 h+=lvB;
 h+=cn;
 h+=sB+st+sF+yl+lvF+bu2+cv;
 if(td)h+='<path d="'+td+'" stroke="'+tnc+'" stroke-width=".55" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
 h+=bu+ov+fa;
 return h}

vineT.ns=1;
window.TREEFX['포도나무']=vineT;
})();

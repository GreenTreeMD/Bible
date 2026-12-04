/* 아몬드나무(성경의 살구나무) 그림 - index.html의 나무 키우기에서 불러다 씀  [시안 2]
   등록 이름: '아몬드나무' 와 '살구나무' 둘 다
   이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   1~9%: 땅속 돋보기 창. 구멍 무늬 씨가 갈라지고 뿌리가 내림. 떡잎은 씨 안에 남고 옆에서 굽은 싹이 올라와 쭈글쭈글한 새잎 뭉치가 펴짐
   10~30%: 곧은 외줄기(빠르게 자람)에 좁고 긴 잎이 어긋나기로 쌓임. 17~24%에 낮은 마디에서 주가지가 차례로 나옴
   25~92%: 낮게 갈라진 주가지가 비스듬히 위로 뻗는 꽃병 모양. 주가지 -> 곁가지 -> 잔가지 순서로 뻗고 잎이 차례로 돋음
            바깥 가지는 70% 이후에 자란 만큼 연두색(새 가지)으로 보이고 서서히 짙어짐
   57~68%: 꽃이 먼저 핌. 묵은 잎 일부가 노랗게 물들어 아래부터 지고(위쪽 잎은 남음), 가지의 짧은 곁가지(단과지)에 분홍 봉오리 -> 흰 꽃
   66~78%: 꽃이 지면 같은 곁가지에 털 있는 연두 열매가 2~3개씩 모여 달리고, 지난 잎 자리에 연두 새잎이 돋음
   74~97%: 열매가 무거워지면 열매 달린 가지만 호를 그리며 바깥-아래로 살짝 휘고 끝은 다시 위로 뜸(시들어 보이지 않게)
   86~100%: 열매 껍질이 하나씩 갈라져 황갈색 아몬드가 보임. 90% 이후 땅에 떨어진 아몬드, 물든 잎 몇 장
   신구약 전체(1189장): 90%부터 같은 뿌리에서 곁줄기 3개가 차례로 올라와(꽃 -> 잎 -> 어린 열매), 밑동이 넓어짐 */
(function(){
window.TREEFX=window.TREEFX||{};
const cp=x=>Math.max(0,Math.min(1,x)),ss=(a,b,x)=>{const t=cp((x-a)/(b-a));return t*t*(3-2*t)},
 f1=n=>{let m=Math.round(n*10);if(m===0)return '0';const g=m<0?'-':'';if(m<0)m=-m;const i=(m/10)|0,d=m-i*10;return g+(i?i:'')+(d?'.'+d:i?'':'0')},
 hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),rgb=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join(''),
 mx=(a,b,t)=>{const A=hx(a),C=hx(b);return rgb(A.map((v,i)=>v+(C[i]-v)*t))},lt=(h,k)=>rgb(hx(h).map(v=>k>=0?v+(255-v)*k:v*(1+k)));
const R=n=>{let t=(n+0x6D2B79F5)|0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296},rr=(a,b,n)=>a+(b-a)*R(n);
const D2R=Math.PI/180,SN=a=>Math.sin(a*D2R),CS=a=>Math.cos(a*D2R);

/* 잎 색: 그늘, 짙은, 보통, 밝은(회록), 햇빛 받은, 새잎, 물든 잎 */
const LC=['#3D6436','#527A44','#6C9455','#8DAE74','#AECA86','#C9E27C','#D9BE58'];
const LW=2.5,LIMEB='#A9C77A';

/* ---- 뼈대: 완성된 모양을 미리 정해 두고, 자란 길이만큼 앞부분만 보임 ---- */
const SEG=4,BR=[];
function mk(o){o.ex=o.kind===0?.6:.8;const n=Math.max(2,Math.ceil(o.Lf/SEG)),P=[[o.x,o.y]];let a=o.a0,x=o.x,y=o.y;
 for(let k=0;k<n;k++){a+=(o.turn||0)*(o.to==null?1:Math.sign(o.to-a))+(k%2?1:-1)*rr(2,o.kink||7,o.e+k);const l=o.Lf/n;x+=SN(a)*l;y-=CS(a)*l;P.push([x,y,a])}
 P[0][2]=P[1][2];o.P=P;o.sl=o.Lf/n;return o}
const gP=B=>B.DP||B.P;
const ptP=(P,Lf,d)=>{const q=cp(d/Lf)*(P.length-1),i=Math.min(P.length-2,Math.floor(q)),u=q-i,A=P[i],C=P[i+1];return [A[0]+(C[0]-A[0])*u,A[1]+(C[1]-A[1])*u,C[2]]};
const ptAt=(B,d)=>ptP(gP(B),B.Lf,d);
const LEN=(B,p)=>{const L0=B.L0||0;if(p<=B.b)return L0;return L0+(B.Lf-L0)*Math.pow(cp((p-B.b)/(B.pe-B.b)),B.ex)};
const reach=(B,d)=>{const L0=B.L0||0;if(d<=L0)return B.b;if(d>=B.Lf)return 9;return B.b+(B.pe-B.b)*Math.pow((d-L0)/(B.Lf-L0),1/B.ex)};

/* 원줄기: 처음에 빠르게 자라 초반부터 크는 게 보임 */
BR.push(mk({kind:0,x:100,y:171,a0:2,turn:.25,to:4,kink:3,Lf:140,L0:30,b:.1,pe:.64,e:11,par:-1,d:0}));
/* 낮은 마디에서 나오는 주가지 4개: 바깥으로 벌어졌다가 위로 휘는 꽃병 모양 */
[[24,-52,93,-1],[28,56,96,1],[34,-34,88,-1],[40,30,86,1],[52,-26,96,-1,-82]].forEach(([d,a,L,s,tt],i)=>{const T=ptAt(BR[0],d);
 BR.push(mk({kind:1,x:T[0]+s*1.2,y:T[1],off:s*1.2,a0:a,turn:tt==null?.75:1.15,to:tt==null?a*.4:tt,kink:6,Lf:L,b:reach(BR[0],d+8),pe:.92,e:100+i*37,par:0,d}))});
/* 곁가지와 잔가지 */
const NSC=BR.length;
for(let i=0;i<NSC;i++){const P=BR[i];let side=i%2?1:-1,j=0;
 for(let d=(i?14:46)+rr(0,4,P.e+1);d<P.Lf-8;d+=rr(11,15,P.e+20+j),j++,side=-side){const T=ptAt(P,d),e=P.e*13+j*7,f=d/P.Lf,
   a=T[2]+side*rr(30,46,e),L=rr(30,43,e+1)*(1-.3*f)*(i?1:.8),b=reach(P,d+6);if(b>.86)continue;
  const S=mk({kind:2,x:T[0],y:T[1],a0:a,turn:1.2,to:T[2]+side*12,kink:7,Lf:L,b,pe:.93,e,par:i,d});BR.push(S);const si=BR.length-1;
  let s2=-side,k=0;for(let d2=5+rr(0,3,e+3);d2<L-3;d2+=rr(7,10,e+5+k),k++,s2=-s2){const U=ptAt(S,d2),e2=e*11+k*5,b2=reach(S,d2+4);if(b2>.9)continue;
   BR.push(mk({kind:3,x:U[0],y:U[1],a0:U[2]+s2*rr(28,44,e2),turn:1,to:U[2],kink:8,Lf:rr(10,17,e2+1),b:b2,pe:.95,e:e2,par:si,d:d2}))}}}
/* 70% 이후 위로 올라오는 작은 새가지(연두색): 수형을 다듬고 빈 곳을 채움 */
for(let i=1;i<=NSC-1;i++){const P=BR[i];[.4,.58,.74,.88].forEach((f,j)=>{const d=P.Lf*f,T=ptAt(P,d),e=8000+i*40+j,sg=T[2]>=0?1:-1;
  BR.push(mk({kind:2,x:T[0],y:T[1],a0:sg*rr(4,22,e),turn:.5,to:0,kink:4,Lf:rr(16,27,e+1)*(j<2?1:.85),b:.7+.05*j+.02*R(e+2),pe:.99,e,par:i,d}))})}
/* 왼쪽 위 빈 곳: 원줄기 윗부분에서 위로 솟았다가 왼쪽으로 휘어 내려가는 가지 */
[[82,-24,52,-66],[98,-44,38,-88]].forEach(([d,a,L,tt],j)=>{const T=ptAt(BR[0],d),e=8800+j*13;
 BR.push(mk({kind:2,x:T[0],y:T[1],a0:a,turn:1.3,to:tt,kink:4,Lf:L,b:reach(BR[0],d+6),pe:.95,e,par:0,d}))});
const ORDER=BR.map((b,i)=>i).sort((a,b)=>BR[b].kind-BR[a].kind);

/* ---- 잎: 가지를 따라 어긋나기 (한 마디에 한 장, 좌우 번갈아). 주가지 안쪽은 비워 둠(꽃병 뼈대가 보이게) ---- */
const KEEP=[30,30,26,99],LVS=[];
BR.forEach((B,bi)=>{const st=B.kind===0?3.2:B.kind===3?2.4:3.4;let sd=bi%2?1:-1,k=0;
 for(let d=B.kind===0?4:2.5;d<=B.Lf;d+=st,k++,sd=-sd){if(B.kind===1&&d<.4*B.Lf)continue;const e=bi*400+k,tA=reach(B,d+1.5);if(tA>.97)continue;
  const tF=B.kind===3?9:reach(B,d+KEEP[B.kind]);
  LVS.push({bi,d,sd,e,tA,tF,k:rr(.82,1.12,e)*(B.kind===3?.86:1),da:rr(36,58,e+1),dr:rr(.3,1,e+2),y:ptAt(B,d)[1]})}});
/* 꽃(단과지) 자리: 꽃 필 무렵(58~66%) 이미 자란 묵은 가지 전체에 퍼짐. 열매는 그중 일부 단과지에 2~3개씩 */
const FL=[];
BR.forEach((B,bi)=>{if(B.kind===0)return;let k=0;const step=B.kind===1?5.5:B.kind===2?4.4:3.4,pr=B.kind===1?.55:.7;
 for(let d=B.kind===1?.3*B.Lf:2.2;d<B.Lf-1;d+=step,k++){const e=bi*700+k*3;if(R(e)>pr)continue;const tb=.585+.075*R(e+1);if(d>LEN(B,tb)-1.5)continue;
  const tf=R(e+10),ts=R(e+8)<.75?.86+.11*R(e+9):.965+.03*R(e+9);
  FL.push({bi,d,e,sd:R(e+2)<.5?-1:1,tb,to:tb+.02+.012*R(e+3),tc:.7+.05*R(e+4),sc:rr(.8,1.05,e+5),rot:Math.round(rr(0,72,e+6)),fr:R(e+7)<.4,nf:tf<.4?1:tf<.8?2:3,
   sl:rr(2.2,3.4,e+11)*(B.kind===3?.8:1),sa:rr(42,64,e+12),two:R(e+13)<.45,ts})}});
FL.forEach(F=>{if(F.fr)BR[F.bi].nfr=(BR[F.bi].nfr||0)+F.nf});

/* ---- 열매 무게로 휘는 가지: 열매 달린 가지만 호를 그리며 바깥-아래로, 끝은 다시 위로 (시들어 보이지 않게) ---- */
const AM=[0,20,36,28];
function deform(p){const D=ss(.74,.97,p);
 BR.forEach(B=>{const n=B.P.length-1,sl=B.sl;let ox,oy,dA=0;
  if(B.par<0){ox=B.x;oy=B.y}else{const Pp=BR[B.par],q=ptAt(Pp,B.d),q0=ptP(Pp.P,Pp.Lf,B.d);ox=q[0]+(B.off||0);oy=q[1];dA=q[2]-q0[2]}
  const hs=SN(B.P[1][2]),s=hs>=0?1:-1,amp=AM[B.kind]*cp((B.nfr||0)/3)*D*cp(Math.abs(hs)*1.8),DP=[[ox,oy,0]];let x=ox,y=oy;
  for(let k=0;k<n;k++){const f=(k+.5)/n,a=B.P[k+1][2]+dA+s*amp*ss(.08,.7,f)*(1-.35*ss(.78,1,f));x+=SN(a)*sl;y-=CS(a)*sl;DP.push([x,y,a])}
  DP[0][2]=DP[1][2];B.DP=DP})}

/* ---- 모양 ---- */
const FLO=id=>'<g id="af'+id+'">'+[0,72,144,216,288].map(a=>'<path transform="rotate('+a+')" d="M0 0C-3-1.1-3.9-5.2 0-5.7C3.9-5.2 3-1.1 0 0Z" fill="#FFFDFA" stroke="#E5CBD2" stroke-width=".35"/>').join('')
 +'<circle r="1.7" fill="#F7CAD6"/><circle r=".9" fill="#D9547F"/><path d="M0 0L-2-2.1M0 0L2-1.9M0 0L2.5.8M0 0L-.5 2.6M0 0L-2.5 1" stroke="#F3C54E" stroke-width=".45" stroke-linecap="round"/></g>'
 +'<g id="ab'+id+'"><path d="M0 0C-1.6-1-1.7-3 0-4.6C1.7-3 1.6-1 0 0Z" fill="#F6C9D5"/><path d="M0 0C-1.4-.6-1.5-1.8-1.1-2.6L0-1.6L1.1-2.6C1.5-1.8 1.4-.6 0 0Z" fill="#8C5E45"/></g>';
/* 열매: 껍질 색은 currentColor로 바꿔 쓰고, 안 갈라진 것과 다 갈라진 것은 한 번만 정의해 재사용 */
const HUL='stroke="#6F7E57" stroke-width=".8"',
 FRU=id=>'<g id="au'+id+'"><path d="M0-4.4C3.4-3.6 3.8 2.6 0 4.6C-3.8 2.6-3.4-3.6 0-4.4Z" fill="currentColor" '+HUL+'/><path d="M0-4C.5-1 .5 2 0 4.2" '+HUL+' stroke-width=".5" fill="none" opacity=".6"/><ellipse cx="-1.3" cy="-1.2" rx=".9" ry="1.8" fill="#fff" opacity=".3"/></g>'
  +'<g id="as'+id+'">'+splitG(1)+'</g>';
function splitG(sf){const o=1.3*sf;return '<path d="M0-4.3C2.4-3.2 2.8 2 0 4.3C-2.8 2-2.4-3.2 0-4.3Z" fill="#C08A55" stroke="#80542F" stroke-width=".6"/><g fill="#8A5A34"><circle cx="-.8" cy="-1.4" r=".35"/><circle cx=".9" cy="-.2" r=".35"/><circle cx="-.6" cy="1.2" r=".3"/><circle cx=".6" cy="2.4" r=".3"/></g>'
 +'<path transform="translate('+f1(-o)+' 0) rotate('+f1(-12*sf)+')" d="M0-4.4C-3.4-3.6-3.8 2.6 0 4.6C-1.6 2.4-1.8-2.6 0-4.4Z" fill="currentColor" '+HUL+'/>'
 +'<path transform="translate('+f1(o)+' 0) rotate('+f1(12*sf)+')" d="M0-4.4C3.4-3.6 3.8 2.6 0 4.6C1.6 2.4 1.8-2.6 0-4.4Z" fill="currentColor" '+HUL+'/>'}
const leafQ=(x,y,a,k)=>{const r=(a-90)*D2R,c=Math.cos(r)*k,s=Math.sin(r)*k;
 return 'M'+f1(x)+' '+f1(y)+'q'+f1(7.5*c+LW*s)+' '+f1(7.5*s-LW*c)+' '+f1(15*c)+' '+f1(15*s)+'q'+f1(-7.5*c-LW*s)+' '+f1(LW*c-7.5*s)+' '+f1(-15*c)+' '+f1(-15*s)+'z'};
function tube(P,w0,w1,col,edge){const n=P.length-1,L=[],Q=[];
 for(let k=0;k<=n;k++){const A=P[Math.max(0,k-1)],B=P[Math.min(n,k+1)],a=Math.atan2(B[0]-A[0],-(B[1]-A[1])),w=(w0+(w1-w0)*Math.pow(k/n,.7))/2;
  L.push(f1(P[k][0]-Math.cos(a)*w)+' '+f1(P[k][1]-Math.sin(a)*w));Q.push(f1(P[k][0]+Math.cos(a)*w)+' '+f1(P[k][1]+Math.sin(a)*w))}
 return '<path d="M'+L.join('L')+'L'+Q.reverse().join('L')+'Z" fill="'+col+'"'+(edge?' stroke="'+edge+'" stroke-width=".45" stroke-linejoin="round"':'')+'/>'}
const prefix=(B,L)=>{const P0=gP(B),P=[];for(let i=0;i<P0.length;i++){if(i*B.sl>=L){P.push(ptAt(B,L));break}P.push(P0[i])}if(P.length<2)P.push(ptAt(B,L));return P};
const fruitG=(x,y,a,k,sf,hc)=>sf<.03?'<use xlink:href="#auID" transform="translate('+f1(x)+' '+f1(y)+') rotate('+Math.round(a)+') scale('+f1(k)+')" color="'+hc+'"/>'
 :sf>.97?'<use xlink:href="#asID" transform="translate('+f1(x)+' '+f1(y)+') rotate('+Math.round(a)+') scale('+f1(k)+')" color="'+hc+'"/>'
 :'<g color="'+hc+'" transform="translate('+f1(x)+' '+f1(y)+') rotate('+Math.round(a)+') scale('+f1(k)+')">'+splitG(sf)+'</g>';

/* 아몬드 씨: 뾰족한 물방울, 구멍 무늬 */
const NUT='M-5.6 0C-4.4-2.9 1.6-3.3 5.8-.2C1.6 3.1-4.4 2.9-5.6 0Z',
 PITS='<g fill="#8A5A34" opacity=".75"><circle cx="-3" cy="-.8" r=".35"/><circle cx="-1" cy=".9" r=".35"/><circle cx="1" cy="-1" r=".3"/><circle cx="2.6" cy=".5" r=".3"/><circle cx="-2.6" cy="1.1" r=".3"/><circle cx="0" cy="-.1" r=".3"/></g>';
function crinkle(x,y,k,col){if(k<.03)return '';let d='';[[-30,.9],[22,1],[-8,1.15],[48,.7],[-56,.65]].forEach(([a,s],i)=>{const L=6*s*k,ex=x+SN(a)*L,ey=y-CS(a)*L,w=1.8*s*k;
  d+='M'+f1(x)+' '+f1(y)+'Q'+f1(x+SN(a-25)*L*.6)+' '+f1(y-CS(a-25)*L*.6-w*.3)+' '+f1(ex)+' '+f1(ey)+'Q'+f1(x+SN(a+22)*L*.5)+' '+f1(y-CS(a+22)*L*.5)+' '+f1(x)+' '+f1(y)+'Z'});
 return '<path d="'+d+'" fill="'+col+'" stroke="'+lt(col,-.28)+'" stroke-width=".3" stroke-linejoin="round"/>'}
function under(u){let s='';const sw=1+.18*ss(0,.25,u),cr=ss(.18,.34,u);
 s+='<g transform="translate(95 181.5) rotate(-14) scale('+f1(sw)+')"><path d="'+NUT+'" fill="'+mx('#C99A66','#B58450',ss(0,.25,u))+'" stroke="#7C5232" stroke-width=".45"/>'+PITS;
 if(cr>.02)s+='<path d="M-5.2 .2C-2 '+f1(.6*cr)+' 2 '+f1(-.7*cr)+' 5.4 -.1" stroke="#4E3220" stroke-width="'+f1(.35+.35*cr)+'" fill="none"/><path d="M-4 .1C-1 .7 1.6 .3 4 0" stroke="#F1E3C4" stroke-width="'+f1(.7*cr)+'" fill="none" opacity="'+f1(cr)+'"/>';
 s+='</g>';
 const rl=ss(.25,.6,u),W='#F6F0DA';
 if(rl>.02){const P=[];for(let k=0;k<=10;k++){const t=k/10*rl;P.push(f1(100.6+2.4*t-1.6*t*t)+' '+f1(Math.min(189.6,182.4+8*t)))}s+='<path d="M'+P.join('L')+'" stroke="'+W+'" stroke-width="'+f1(1.1+.4*u)+'" stroke-linecap="round" fill="none"/>'}
 const la=ss(.5,.85,u);if(la>.03)s+='<path d="M101.6 185.2Q'+f1(99-2*la)+' 186 '+f1(99-5*la)+' '+f1(186+2*la)+'M102 187.4Q'+f1(104+2*la)+' 188 '+f1(104+5*la)+' '+f1(188+1.4*la)+'" stroke="'+W+'" stroke-width=".6" stroke-linecap="round" fill="none"/>';
 const up=ss(.4,.72,u);if(up>.02){const H=10.5*up,hk=1-ss(.7,.82,u);
  s+='<path d="M99.2 180.8Q98.4 '+f1(180.8-H*.6)+' '+f1(99+1.6*hk)+' '+f1(180.8-H)+'" stroke="#DDE8B0" stroke-width="1.3" stroke-linecap="round" fill="none"/>'}
 return s}

/* 곁줄기 뼈대 (신구약 전체): 몸통 앞쪽 양옆으로 올라옴 */
const XS=[(()=>{const S=mk({kind:1,x:151,y:178.5,a0:6,turn:.2,to:0,kink:2,Lf:50,b:0,pe:1,e:5000,par:-1,d:0});S.kids=[];S.fl=[];S.lv=[];
 [[14,-1,14],[22,1,15],[30,-1,12],[38,1,11]].forEach(([d,sd,L],j)=>{const T=ptAt(S,d);S.kids.push(mk({kind:2,x:T[0],y:T[1],a0:T[2]+sd*48,turn:.6,to:T[2]+sd*30,kink:2,Lf:L,b:0,pe:1,e:5100+j,par:-1,d}));
  S.lv.push({k:j,d:L,sd:sd,da:26,kk:.4,o:.02*j,e:1,t:1},{k:j,d:L,sd:-sd,da:34,kk:.34,o:.02*j,e:2,t:1})});
 for(let d=24,m=0;d<S.Lf;d+=4,m++)S.lv.push({k:-1,d,sd:m%2?1:-1,da:rr(36,52,5200+m),kk:1.1-.3*(d-24)/26,o:.01*m,e:m});
 return S})()];
/* ---- 그리기 ---- */
let UID=0;
function almondT(T,p,r,tot){const ID=String(++UID);p=cp(p);
 const full=tot>=1189,done=r>=tot,E=full&&p>.9?.1+.9*(p-.9)/.1:0;
 let h='<defs>'+FLO(ID)+(p>.69?FRU(ID):'')+'</defs>';
 /* 돋보기 창 (1~15%) */
 const bo=p<.1?ss(0,.012,p):1-ss(.1,.15,p);
 if(p<.1||bo>.02){const u=p<.1?cp(p/.1):1;let above='';
  const st=ss(.7,1,u)+(p>=.1?1:0),Hs=5.5*cp(st);if(Hs>.2)above+='<path d="M99.4 171Q99 '+f1(171-Hs/2)+' 99.6 '+f1(171-Hs)+'" stroke="#B9D676" stroke-width="1.3" stroke-linecap="round" fill="none"/>'+crinkle(99.6,171-Hs,.55*ss(.8,1,u)+.15*(p>=.1?1:0),'#A8D35E');
  const c='ac'+ID;
  h+='<defs><clipPath id="'+c+'"><circle cx="100" cy="92" r="44"/></clipPath></defs><g opacity="'+f1(bo)+'"><path d="M93 133L98 170.5L103 133Z" fill="#fff" opacity=".7"/><circle cx="100" cy="92" r="45.5" fill="#fff"/><g clip-path="url(#'+c+')"><rect x="54" y="46" width="92" height="92" fill="#EAF4FA"/>'
   +'<g transform="translate(100 92) scale(2.9) translate(-99.5 -179)"><rect x="80" y="171" width="40" height="26" fill="#C29B70"/><path d="M80 171H120" stroke="#9C7652" stroke-width=".6"/><ellipse cx="88" cy="174" rx="1.2" ry=".7" fill="#A98258"/><ellipse cx="114" cy="186" rx="1.4" ry=".8" fill="#A98258"/><ellipse cx="85" cy="188" rx="1" ry=".6" fill="#A98258"/>'
   +under(u)+above+'</g></g><circle cx="100" cy="92" r="44.5" fill="none" stroke="#E2D3BC" stroke-width="1.6"/></g>'}
 if(p<.1){const u=p/.1,Hs=5.5*ss(.7,1,u);let t='';if(Hs>.3)t+='<path d="M99.4 171V'+f1(171-Hs)+'" stroke="#B9D676" stroke-width="1.2" stroke-linecap="round"/>'+crinkle(99.4,171-Hs,.45*ss(.8,1,u),'#A8D35E');return t+h}

 deform(p);
 const q=cp((p-.1)/.9),bark=mx(mx('#93A55E','#7E5A48',ss(.12,.4,p)),'#5F514A',ss(.45,.92,p)),bdk=lt(bark,-.38),twc=mx(bark,'#8B7A5C',.3),ncol=mx(LIMEB,bark,ss(.9,1.15,p));
 const L=BR.map(B=>LEN(B,p));
 let br='',tw='',twn='',st='',fa='',spur='';
 /* 드러난 뿌리 / 밑동 (100%까지 옆으로 넓어짐) */
 const rt=ss(.35,1,p);[[-1,20],[1,19],[-1,11],[1,13]].forEach(([s,L0],i)=>{const Lr=L0*rt+(full?22:5)*(E||.2*ss(.8,1,p));if(Lr<2)return;const x0=100+s*3;
  st+='<path d="M'+f1(x0)+' '+f1(163+i)+'C'+f1(x0+s*Lr*.4)+' '+f1(165+i)+' '+f1(x0+s*Lr*.8)+' 169 '+f1(x0+s*Lr)+' '+f1(172+i*.4)+'C'+f1(x0+s*Lr*.5)+' 172 '+f1(x0)+' 171 '+f1(x0)+' 171Z" fill="'+bark+'" stroke="'+bdk+'" stroke-width=".5"/>'});
 /* 가지 (잔가지부터 그려 원줄기가 위로). 70% 뒤에 자란 끝부분은 연두색 */
 ORDER.forEach(i=>{const B=BR[i],Lc=L[i];if(Lc<.5)return;const P=prefix(B,Lc),ag=cp((p-B.b)/.7),L7=LEN(B,.7),nw=p>.7&&Lc>L7+1.2;
  if(B.kind===3){const d='M'+P.map(v=>f1(v[0])+' '+f1(v[1])).join('L');tw+=d;if(nw)twn+='M'+[ptAt(B,L7)].concat(P.filter((v,k)=>k*B.sl>L7)).map(v=>f1(v[0])+' '+f1(v[1])).join('L');return}
  const w0=B.kind===0?1.6+10.5*Math.pow(q,.9)+2.5*E:B.kind===1?1.3+5.8*ag:.8+2.1*ag;
  br+=tube(P,w0,.8,B.kind===2?mx(bark,twc,.3):bark,B.kind<2?bdk:null);
  if(nw){const P2=[ptAt(B,L7)].concat(P.filter((v,k)=>k*B.sl>L7));if(P2.length>1)br+=tube(P2,w0+(.8-w0)*Math.pow(L7/Lc,.7),.8,ncol,null)}});
 const bq=ss(.45,.75,p);if(bq>.03){const P=prefix(BR[0],Math.min(L[0],34));for(let s=0;s<3;s++){const o=(s-1)*.28;let d='';P.forEach((v,k)=>{const w=(1.6+10.5*Math.pow(q,.9))*(1-k/P.length*.35)*o;d+=(k?'L':'M')+f1(v[0]+w+(k%2?.4:-.4))+' '+f1(v[1])});st+='<path d="'+d+'" stroke="'+bdk+'" stroke-width=".7" fill="none" opacity="'+f1(.8*bq)+'"/>'}}

 /* ---- 잎 ---- */
 const lv=LC.map(()=>[]),sz=1.3-.4*ss(.1,.55,p)+.1*ss(.5,.95,p);
 LVS.forEach(V=>{const B=BR[V.bi];let tA=V.tA,t0=tA,yel=0,gone=0;const tF=V.tF;
  if(tA>.56&&tA<.66){tA=.66+.08*R(V.e+30);t0=tA}/* 꽃 필 때 새로 나올 잎은 꽃이 진 뒤에 돋음 */
  /* 꽃이 먼저: 묵은 잎 일부(아래쪽부터 많이)가 노랗게 물들어 지고, 같은 자리에 새잎이 다시 돋음. 위쪽 잎은 대부분 남음 */
  if(tA<.56&&tF>.6){const low=cp((V.y-70)/95);if(R(V.e+33)<.2+.62*low){const tf=.575+.085*(1-.55*low)*R(V.e+31),rg=.665+.1*R(V.e+32);
   yel=ss(tf-.03,tf-.004,p);if(p>tf){if(p<rg)gone=1;else t0=rg}}}
  if(gone||p<t0||p>tF)return;const gr=ss(t0,t0+.03,p),fo=1-ss(tF-.03,tF,p);if(gr*fo<.05)return;
  const Q=ptAt(B,V.d),age=p-t0;let a=Q[2]+V.sd*V.da;const dn=ss(.02,.12,age)*V.dr*16;a+=a>0?dn:-dn;
  const tipK=1-.35*cp(1-(LEN(B,p)-V.d)/8);
  const l0=.42-(Q[1]-70)/130-(Q[0]-100)/230+(R(V.e+5)-.5)*.5,ci0=l0>.8?4:l0>.58?3:l0>.36?2:l0>.15?1:0;let ci=ci0;
  if(age<(t0>.66?.1:.035))ci=5;if(yel>.5)ci=6;
  if(p>.9&&!yel&&ci!==5&&R(V.e+40)<.09*(p-.9)/.1)ci=6;
  lv[ci].push(leafQ(Q[0]+V.sd*.6,Q[1],a,V.k*tipK*gr*fo*sz*(.95+.2*q)))});
 /* 자라는 가지 끝의 새잎 한 쌍 (꽃 필 때는 맨가지로) */
 BR.forEach((B,i)=>{const Lc=L[i];if(Lc<1||(p>.58&&p<.68&&B.kind>0)||B.kind===3&&p>B.pe)return;const g=1-ss(B.pe-.02,B.pe+.02,p);if(g<.05)return;const Q=ptAt(B,Lc);
  lv[5].push(leafQ(Q[0],Q[1],Q[2]-14,.42*g)+leafQ(Q[0],Q[1],Q[2]+12,.38*g))});
 /* 땅에 떨어진 잎 / 꽃잎 */
 let gl='',petal='';const gq=ss(.57,.63,p)*(1-.6*ss(.8,.95,p));if(gq>.05)for(let k=0;k<10;k++){if(R(940+k)>gq)continue;gl+=leafQ(rr(44,156,900+k),rr(170,182,920+k),rr(60,120,960+k),.55)}
 const pq=ss(.7,.74,p)*(1-ss(.78,.86,p));if(pq>.05)for(let k=0;k<16;k++){if(R(1100+k)>pq)continue;petal+='<ellipse cx="'+f1(rr(40,160,1120+k))+'" cy="'+f1(rr(170,183,1140+k))+'" rx="1.3" ry=".8" fill="#FFF7F8" stroke="#EBCBD3" stroke-width=".25"/>'}

 /* ---- 단과지: 봉오리 -> 흰 꽃 -> (꽃이 지면) 열매가 2~3개씩 모여 매달림 ---- */
 let fl='',bud='',fr='';
 FL.forEach(F=>{const B=BR[F.bi];if(L[F.bi]<F.d+.5||p<F.tb-.02)return;
  const Q=ptAt(B,F.d),sa=Q[2]+F.sd*F.sa,sx=Q[0]+SN(sa)*F.sl,sy=Q[1]-CS(sa)*F.sl;
  spur+='M'+f1(Q[0])+' '+f1(Q[1])+'L'+f1(sx)+' '+f1(sy);
  const bd=ss(F.tb-.02,F.tb+.005,p)*(1-ss(F.to-.004,F.to+.006,p)),op=ss(F.to-.006,F.to+.01,p)*(1-ss(F.tc,F.tc+.03,p));
  if(bd>.05)bud+='<use xlink:href="#ab'+ID+'" transform="translate('+f1(sx)+' '+f1(sy)+') rotate('+Math.round(sa+F.sd*10)+') scale('+f1(.7+.5*bd)+')"/>';
  if(op>.04){const k=F.sc*(.45+.55*op)*.9;fl+='<use xlink:href="#af'+ID+'" transform="translate('+f1(sx)+' '+f1(sy)+') rotate('+F.rot+') scale('+f1(k)+')"'+(op<.6?' opacity="'+f1(.4+op)+'"':'')+'/>';
   if(F.two)fl+='<use xlink:href="#af'+ID+'" transform="translate('+f1(sx+CS(sa)*3.4*F.sd)+' '+f1(sy+SN(sa)*3.4*F.sd-1.5)+') rotate('+(F.rot+40)+') scale('+f1(k*.8)+')"'+(op<.6?' opacity="'+f1(.4+op)+'"':'')+'/>'}
  if(!F.fr)return;const g=ss(F.tc-.005,1,p);if(g<.05)return;
  const k=.26+.4*g,hc=mx(mx('#C6DB98','#A1B38A',g),'#ADA88A',ss(.9,1,p)*.5);
  for(let m=0;m<F.nf;m++){const a=165+(m-(F.nf-1)/2)*36+rr(-12,12,F.e+20+m),dist=4.8*k,fx=sx+SN(a)*dist,fy=sy-CS(a)*dist,sf=done?1:ss(F.ts+.008*m,F.ts+.008*m+.025,p);
   fr+='<path d="M'+f1(sx)+' '+f1(sy)+'L'+f1(fx)+' '+f1(fy)+'" stroke="#7D8A58" stroke-width=".6"/>'+fruitG(fx,fy,a+180,k,sf,hc).replace('ID',ID)}});
 [[62,176,.92],[140,175,.94],[118,181,.96],[80,181,.98],[158,181.5,.995]].forEach(([x,y,t],j)=>{const g=ss(t,t+.015,p);if(g<.05)return;
  fa+='<g transform="translate('+x+' '+y+') rotate('+(70+j*35)+') scale('+f1(.6*g)+')"><path d="M0-4.3C2.4-3.2 2.8 2 0 4.3C-2.8 2-2.4-3.2 0-4.3Z" fill="#C08A55" stroke="#80542F" stroke-width=".4"/><path d="M-2.6-3C-4.6 0-3.6 3.6-1 4.6" stroke="#A2A586" stroke-width="1.4" fill="none"/></g>'});

 /* ---- 신구약 전체: 같은 뿌리에서 곁줄기 3개 (꽃이 먼저 -> 잎 -> 어린 열매). 몸통 앞에 보이게 마지막에 그림 ---- */
 let side='',slv=LC.map(()=>[]);
 if(E>0)XS.forEach((S,i)=>{const t0=0,g=Math.pow(cp((E-t0)/.85),.8);if(g<.03)return;
  const Lc=S.Lf*g,P=prefix(S,Lc);side+=tube(P,.6+2.4*g,.7,mx('#9DB66A',bark,.5),null);
  S.kids.forEach(K=>{const gk=cp((Lc-K.d-2)/16);if(gk<.05)return;side+=tube(prefix(K,K.Lf*gk),.7+1.1*gk,.55,mx(bark,twc,.3))});
  const hostOf=(k)=>{const H=k<0?S:S.kids[k],Lh=k<0?Lc:H.Lf*cp((Lc-H.d-2)/16);return [H,Lh]};
  S.lv.forEach(V=>{const [H,Lh]=hostOf(V.k);if(Lh<V.d+1)return;const lg=ss(t0+.05+V.o,t0+.25+V.o,E);if(lg<.05)return;const Q=ptAt(H,V.d);
   slv[V.t||lg<.75?5:(V.e%2?3:2)].push(leafQ(Q[0],Q[1],Q[2]+V.sd*V.da+(V.sd>0?14:-14),.85*lg*V.kk))});
  S.fl.forEach(F=>{const [H,Lh]=hostOf(F.k);if(Lh<F.d)return;const Q=ptAt(H,F.d),x=Q[0]+CS(Q[2])*F.sd*1.3,y=Q[1]+SN(Q[2])*F.sd*1.3,
   op=ss(t0+.2+F.o,t0+.27+F.o,E)*(1-ss(t0+.42+F.o,t0+.5+F.o,E));
   if(op>.04)side+='<use xlink:href="#af'+ID+'" transform="translate('+f1(x)+' '+f1(y)+') rotate('+F.rot+') scale('+f1(.8*(.45+.55*op))+')"/>';
   const fg=ss(t0+.5+F.o,t0+.62,E);if(F.fr&&fg>.05&&p>.69){const k=.2+.3*fg;side+=fruitG(x+1.2,y+3.4*k+1,0,k,0,'#B9CE8E').replace('ID',ID)}})});

 const LP=lv.map((a,v)=>a.length?'<path d="'+a.join('')+'" fill="'+LC[v]+'" stroke="'+lt(LC[v],-.25)+'" stroke-width=".3"/>':''),
  SP=slv.map((a,v)=>a.length?'<path d="'+a.join('')+'" fill="'+LC[v]+'" stroke="'+lt(LC[v],-.25)+'" stroke-width=".3"/>':'');
 return h+(gl?'<path d="'+gl+'" fill="'+LC[6]+'" stroke="'+lt(LC[6],-.25)+'" stroke-width=".3" opacity=".9"/>':'')+petal+st+br
  +(tw?'<path d="'+tw+'" stroke="'+twc+'" stroke-width="'+f1(.55+.6*q)+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>':'')
  +(twn?'<path d="'+twn+'" stroke="'+ncol+'" stroke-width="'+f1(.6+.6*q)+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>':'')
  +(spur?'<path d="'+spur+'" stroke="'+mx(bark,'#6B5A44',.4)+'" stroke-width="1.1" stroke-linecap="round" fill="none"/>':'')
  +LP[6]+LP[0]+LP[1]+LP[2]+LP[3]+LP[4]+LP[5]+bud+fl+fr+side+SP.join('')+fa}

almondT.ns=1;
window.TREEFX['아몬드나무']=almondT;
window.TREEFX['살구나무']=almondT;
})();

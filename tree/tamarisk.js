/* 에셀나무(위성류, 타마리스크) 그림 - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '에셀나무'. 이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   이야기: 아브라함이 브엘세바에 우물을 파고, 그 곁에 에셀나무를 심음 (창 21:25-33)
     -> 모든 목표에서 처음부터 나무 왼쪽(왼쪽 가지 아래)에 돌우물이 있음
   수형: 오른쪽에 곧은 줄기와 위로 선 갈래들이 둥글고 풍성한 수관을 이루고,
         밑동 가까이에서 갈라진 굵은 가지 몇 개가 왼쪽으로 길게 뻗어 우물 위로 잎을 드리움 (시냇가의 수양버들처럼)
   1~5%: 솜털 달린 씨앗이 날아와 흙 둔덕 위에 앉고, 그 자리에서 실 같은 싹이 올라옴 (돋보기 창 없음)
   30~95%: 밑동 가까이에서 왼쪽 가지가 돋아 점점 길게 뻗음
   2~30%: 곧은 줄기가 빠르게 자라며 마디마다 깃털 같은 잎 다발. 밑동 가까이에서 줄기가 2갈래, 3갈래로 갈라짐
   밑동: 자라면서 굵어지고 땅으로 넓게 퍼지며, 세로로 갈라진 거친 껍질 결이 생김
   꽃이삭: 작은 꽃(점)이 두 줄로 엇갈려 촘촘히 붙음
   25~95%: 갈래마다 큰 가지 -> 잔가지가 차례로 뻗고, 가지가 자란 자리에서 잎 다발이 돋음.
            잎 다발은 처음엔 위로 뻗다가 자라면서 길어지고 아래로 늘어져 우산 모양 수관이 됨 (어린 줄기 아래쪽 잎은 커 가면서 떨어짐)
   55~100%: 잎 다발 끝에서 원기둥 모양 꽃이삭이 하나씩 늘어남. 분홍 봉오리로 나와 아래부터 희게 핌(끝은 분홍)
   88~100%: 먼저 핀 꽃이삭 일부가 베이지색으로 바램 (새 꽃은 계속 핌)
   신구약 전체(1189장) 90~100%: 우물에 두레박 틀이 서고 물이 차오르며, 우물 곁에 어린 에셀나무 두 그루가 돋아남 */
(function(){
window.TREEFX=window.TREEFX||{};
const cp=x=>Math.max(0,Math.min(1,x)),ss=(a,b,x)=>{const t=cp((x-a)/(b-a));return t*t*(3-2*t)},
 f1=n=>{let m=Math.round(n*10);if(m===0)return '0';const g=m<0?'-':'';if(m<0)m=-m;const i=(m/10)|0,d=m-i*10;return g+(i?i:'')+(d?'.'+d:i?'':'0')},
 hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),rgb=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join(''),
 mx=(a,b,t)=>{const A=hx(a),C=hx(b);return rgb(A.map((v,i)=>v+(C[i]-v)*t))},lt=(h,k)=>rgb(hx(h).map(v=>k>=0?v+(255-v)*k:v*(1+k)));
const R=n=>{let t=(n+0x6D2B79F5)|0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296},rr=(a,b,n)=>a+(b-a)*R(n);
const D2R=Math.PI/180,SN=a=>Math.sin(a*D2R),CS=a=>Math.cos(a*D2R),step=(x,y,a,l)=>[x+SN(a)*l,y-CS(a)*l];
const nA=x=>((x%360)+540)%360-180;/* 각도를 -180~180으로 */
const P2=(x,y)=>{const b=f1(y);return f1(x)+(b[0]=='-'?'':' ')+b};

/* 잎 색: [0,1] 뒤쪽 그늘, [2~5] 앞쪽 짙은 -> 햇빛 받은 연두, [6] 새잎, [7] 떨어지기 전 누렇게 된 잎 */
const LC=['#557040','#6B874C','#7C9C46','#94B64E','#AECD5A','#C6DE74','#DAECA2','#C9B867'];
const LW=[.7,.66,.62,.6,.58,.56,.55,.58];
/* 늘어지는 방향: 바로 아래 */
const DV=(()=>{const x=0,y=1,l=Math.hypot(x,y);return [x/l,y/l]})();
/* 꽃 색: [0~4] 흰색 -> 분홍 (이삭마다 다르게), [5,6] 바래는 중, 바램. FB 핀 부분, FT 봉오리(끝), FO 테두리 */
const FB=['#FFFFFF','#FEF4F7','#FBE8EF','#F7DCE6','#F2CEDC','#EDE0CC','#DDCBAE'],
 FT=['#F2B9CC','#ECA9BF','#E699B3','#DF8AA7','#D67C9C','#D9BDA4','#C4AA88'],
 FO=['#E2BCC9','#DEB0C0','#D9A2B6','#D394AB','#CB86A0','#CBB497','#B39C7B'];

/* ---- 뼈대: 완성된 모양을 미리 정해 두고, 자란 길이만큼 앞부분만 보임 ---- */
const SEG=4,BR=[];
function mk(o){o.ex=o.ex||(o.kind===0?.75:.85);const n=Math.max(2,Math.ceil(o.Lf/SEG)),P=[[o.x,o.y]];let a=o.a0,x=o.x,y=o.y;
 for(let k=0;k<n;k++){const dif=o.to==null?0:o.to-a;a+=Math.sign(dif)*Math.min(Math.abs(dif),o.turn||0)+(k%2?1:-1)*rr(1,o.kink||5,o.e+k);const l=o.Lf/n;x+=SN(a)*l;y-=CS(a)*l;P.push([x,y,a])}
 P[0][2]=P[1][2];o.P=P;o.sl=o.Lf/n;return o}
const ptAt=(B,d)=>{const P=B.P,q=cp(d/B.Lf)*(P.length-1),i=Math.min(P.length-2,Math.floor(q)),u=q-i,A=P[i],C=P[i+1];return [A[0]+(C[0]-A[0])*u,A[1]+(C[1]-A[1])*u,C[2]]};
const LEN=(B,p)=>{const L0=B.L0||0;if(p<=B.b)return L0;return L0+(B.Lf-L0)*Math.pow(cp((p-B.b)/(B.pe-B.b)),B.ex)};
const reach=(B,d)=>{const L0=B.L0||0;if(d<=L0)return B.b;if(d>=B.Lf)return 9;return B.b+(B.pe-B.b)*Math.pow((d-L0)/(B.Lf-L0),1/B.ex)};
const prefix=(B,L)=>{const P0=B.P,P=[];for(let i=0;i<P0.length;i++){if(i*B.sl>=L){P.push(ptAt(B,L));break}P.push(P0[i])}if(P.length<2)P.push(ptAt(B,L));return P};

/* 나무 밑동 위치(오른쪽), 우물 위치(왼쪽 가지 아래, 밑동과 가까이) */
const TX=132,WX=80,WY=160.6,WDX=WX-165;
/* 줄기: [0] 곧은 원줄기(살짝 휨), [1~3] 오른쪽 본체에서 위로 선 갈래,
   [4~7] 밑동 가까이에서 왼쪽으로 뻗는 가지(왼쪽 수관, 마지막 것은 오른쪽 본체와의 사이를 채움), [8] 오른쪽 위 어깨를 채우는 갈래
   [d(원줄기에서 갈라지는 자리), a0(처음 각도), turn, to(나중 각도), 길이, 돋는 때, 다 자라는 때, 잎 없는 안쪽 구간, 왼쪽 가지 여부] */
BR.push(mk({kind:0,x:TX,y:171,a0:4,turn:.35,to:-3,kink:2.5,Lf:112,ex:.7,b:.02,pe:.72,e:11,par:-1,d:0,bare:56}));
[[44,30,1.2,14,62,.17,.8,0],[52,-24,1.2,-8,60,.2,.82,0],[34,46,1.4,30,46,.24,.84,0],
 [16,-15,1.6,-90,132,.3,.93,58,1],[24,-12,1.7,-86,118,.36,.93,50,1],[30,-4,1.8,-82,100,.42,.93,42,1],
 [40,-2,1.6,-58,86,.46,.93,40,1],[70,40,1.2,22,42,.34,.88,0,0]].forEach(([d,a,tr,to,L,b0,pe,bare,left],i)=>{const T=ptAt(BR[0],d);
 BR.push(mk({kind:0,x:T[0],y:T[1],a0:a,turn:tr,to,kink:2.5,Lf:L,b:Math.max(b0,reach(BR[0],d+6)),pe,e:50+i*17,par:0,d,bare,left,wk:left?.72:1}))});
const NK=BR.length;
/* 큰 가지: 줄기·갈래에서 바깥으로 뻗었다가 아래로 휘어짐(우산 모양).
   휘는 목표 각도는 수직선 기준 -> 왼쪽으로 뻗은 가지는 왼쪽 아래로, 오른쪽으로 뻗은 가지는 오른쪽 아래로 처짐 */
for(let i=0;i<NK;i++){const P=BR[i],LL=!!P.left;let side=i%2?1:-1,j=0;
 /* 왼쪽 가지에서는 큰 가지가 바깥(왼쪽 아래)으로만 남 -> 잎 위로 맨가지가 삐죽 솟지 않음 */
 for(let d=P.bare+(i?14:0)+rr(0,4,P.e+1);d<P.Lf-8;d+=LL?rr(8,10,P.e+20+j):rr(10,13,P.e+20+j),j++,side=LL?-1:-side){const T=ptAt(P,d),e=P.e*13+j*7,f=d/P.Lf,b=reach(P,d+6);if(b>.8)continue;
  const a0=T[2]+side*rr(40,58,e);
  BR.push(mk({kind:1,x:T[0],y:T[1],a0,turn:4.2,to:(SN(a0)<0?-1:1)*rr(110,135,e+2),kink:5,Lf:rr(30,46,e+1)*(1-.28*f),b,pe:Math.min(.92,b+.3),e,par:i,d}))}}
/* 잔가지: 큰 가지와 갈래의 잎 없는 구간 바깥에서 */
const NL=BR.length;
for(let i=0;i<NL;i++){const P=BR[i],LL=!!BR[P.kind===0?i:P.par].left;let side=i%2?1:-1,j=0;
 for(let d=(P.kind===0?P.bare+8:6)+rr(0,3,P.e+3);d<P.Lf-4;d+=rr(6,8,P.e+40+j),j++,side=-side){const T=ptAt(P,d),e=P.e*11+j*5+3000,f=d/P.Lf,b=reach(P,d+4);if(b>.84)continue;
  /* 왼쪽 가지에서 나온 잔가지는 아래쪽(바깥)으로만 -> 위로 삐죽 솟지 않음 */
  const a0=T[2]+(LL?(SN(T[2])<0?-1:1):side)*rr(30,48,e);BR.push(mk({kind:2,x:T[0],y:T[1],a0,turn:3,to:(SN(a0)<0?-1:1)*130,kink:6,Lf:rr(12,21,e+1)*(1-.3*f),b,pe:Math.min(.94,b+.25),e,par:i,d}))}}
/* 각 가지가 어느 줄기·갈래에서 나왔는지 (왼쪽 가지에서 나온 잎은 늘어지는 길이를 제한) */
BR.forEach((B,i)=>{B.root=B.kind===0?i:BR[B.par].root});

/* ---- 잎 다발 자리: 가지를 따라 한 다발씩 어긋나게. 가지 끝에는 두 다발 ---- */
const SPR=[];
BR.forEach((B,bi)=>{const st=B.kind===0?(B.left?2.4:3.3):B.kind===1?4.6:5.6;/* 왼쪽 가지는 잎 다발을 촘촘히 달아 가지가 덜 드러나게 */let sd=bi%2?1:-1,k=0;
 for(let d=B.kind===0?3:3.5;d<B.Lf-1;d+=st,k++,sd=-sd){const e=bi*300+k;let tA=reach(B,d+1.5);if(tA>.97)continue;
  /* 어린 줄기 아래쪽 잎 다발은 줄기가 굵어지면 아래부터 누렇게 되어 떨어짐 */
  const lim=B.kind===0?Math.max(10,B.bare):0,tF=B.kind===0&&d<lim?Math.max(tA+.08,B.b+.1+.45*d/lim)+.03*R(e+9):9;
  SPR.push({bi,d,sd,e,tA,tF,L:rr(12,19,e)*(B.kind===0?1:1),da:rr(34,58,e+1),fl:B.kind>0&&R(e+7)<.19,pa:0});
  /* 왼쪽 가지 윗면을 덮는 잎 다발: 가지를 따라 조금 위로 뻗었다가 가지 위로 드리움 -> 갈색 가지가 위에서 드러나지 않음 */
  if(B.left&&tF>8)SPR.push({bi,d,sd:1,e:e+7000,tA,tF,L:rr(14,20,e+7001),da:rr(10,24,e+7002),fl:R(e+7003)<.12,pa:0,cv:1})}
 if(B.kind>0||(B.kind===0&&bi>0))[-1,1].forEach(s=>SPR.push({bi,d:B.Lf,sd:s,e:bi*300+290+s,tA:B.pe-.01,tF:9,L:rr(11,16,bi+7+s),da:18,fl:R(bi*300+297+s)<.24,pa:0,tip:1}))});
/* 꽃이 나타나는 때: 잎 다발이 자란 뒤, 55~97%에 고르게 퍼짐 -> 꽃이 하나씩 늘어남 */
/* 왼쪽 수관 윗면을 덮는 잎 다발: 정해 둔 완만한 곡선(오른쪽 꼭대기 -> 왼쪽 끝으로 조금씩 낮아짐) 바로 아래에 촘촘히 달아
   윗선이 톱니처럼 들쭉날쭉하지 않고 매끈하게 이어지게 함. 가장 가까운 왼쪽 가지 자리가 자란 뒤에 돋음 */
{let k=0;for(let x=TX-98;x<=TX-18;x+=2.2,k++){const u=(TX-18-x)/80,yc=50+9*Math.pow(u,1.6),by=yc+3;let best=null;
 BR.forEach((B,bi)=>{if(!B.left||B.kind!==0)return;for(let d=B.bare;d<=B.Lf;d+=2){const q=ptAt(B,d),dd=Math.hypot(q[0]-x,q[1]-by);if(dd<12&&(!best||dd<best.dd))best={bi,d,dd}}});
 if(!best)continue;const B=BR[best.bi],e=90000+k*13,tA=reach(B,best.d+1.5)+.02;if(tA>.97)continue;
 SPR.push({bi:best.bi,d:best.d,bx:x+rr(-.8,.8,e),by:by+rr(-.8,.8,e+1),ca:(k%2?1:-1)*rr(55,63,e+2),sd:1,e,tA,tF:9,L:rr(15,21,e+3),da:0,fl:R(e+4)<.14,pa:0,cv:1})}}
/* 오른쪽 어깨를 채우는 잎 다발: 꼭대기에서 오른쪽 가장자리로 둥글게 내려가는 어깨선 바로 안쪽에 달아 비스듬히 깎인 어깨를 메움.
   잎은 바깥 아래쪽으로 뻗어 바로 드리우게 해서 끝이 갈고리처럼 말리지 않게 함 */
{let k=0;for(let th=14;th<=78;th+=3.2,k++){const x=TX+54*SN(th),y=104-52*CS(th),bx=x-3.5*SN(th),by=y+3.5*CS(th);let best=null;
 BR.forEach((B,bi)=>{if(B.left||B.kind===2)return;for(let d=0;d<=B.Lf;d+=2){const q=ptAt(B,d),dd=Math.hypot(q[0]-bx,q[1]-by);if(dd<14&&(!best||dd<best.dd))best={bi,d,dd}}});
 if(!best)continue;const B=BR[best.bi],e=95000+k*17,tA=reach(B,best.d+1.5)+.02;if(tA>.97)continue;
 SPR.push({bi:best.bi,d:best.d,bx:bx+rr(-.8,.8,e),by:by+rr(-.8,.8,e+1),ca:th+rr(38,52,e+2)+45*ss(48,78,th),sd:1,e,tA,tF:9,L:rr(14,20,e+3),da:0,fl:R(e+4)<.14,pa:0,cv:1})}}
SPR.forEach(S=>{if(S.fl)S.pa=Math.max(S.tA+.06,.55+.42*R(S.e+8))});

/* 굵기가 줄어드는 가지 (점들을 따라 띠 모양) */
function tube(P,w0,w1,col,edge){const n=P.length-1,L=[],Q=[];
 for(let k=0;k<=n;k++){const A=P[Math.max(0,k-1)],B=P[Math.min(n,k+1)],a=Math.atan2(B[0]-A[0],-(B[1]-A[1])),w=(w0+(w1-w0)*Math.pow(k/n,.7))/2;
  L.push(P2(P[k][0]-Math.cos(a)*w,P[k][1]-Math.sin(a)*w));Q.push(P2(P[k][0]+Math.cos(a)*w,P[k][1]+Math.sin(a)*w))}
 return '<path d="M'+L.join('L')+'L'+Q.reverse().join('L')+'Z" fill="'+col+'"'+(edge?' stroke="'+edge+'" stroke-width=".45" stroke-linejoin="round"':'')+'/>'}

/* 잎 다발 하나: 가지 위의 점(x,y)에서 방향 a로 뻗다가 dr만큼 아래로 드리움.
   가운데 실가지 + 양옆으로 어긋나게 갈라지는 가는 실가지 (깃털 모양) */
function spray(x,y,a,L,dr,e){const dx=SN(a),dy=-CS(a);let ex=dx*(1-dr)+DV[0]*dr,ey=dy*(1-dr)+DV[1]*dr;const el=Math.hypot(ex,ey)||1;ex/=el;ey/=el;
 const C=[x+dx*L*(.5-.15*dr),y+dy*L*(.5-.15*dr)],E=[C[0]+ex*L*(.55+.2*dr),C[1]+ey*L*(.55+.2*dr)];
 const m='M'+P2(x,y)+'Q'+P2(C[0],C[1])+' '+P2(E[0],E[1]),sd=[];const n=2+Math.round(L/6.3);let s=R(e+3)<.5?1:-1;
 const at=t=>{const u=1-t;return [u*u*x+2*u*t*C[0]+t*t*E[0],u*u*y+2*u*t*C[1]+t*t*E[1],2*u*(C[0]-x)+2*t*(E[0]-C[0]),2*u*(C[1]-y)+2*t*(E[1]-C[1])]};
 for(let k=0;k<n;k++){const t=.16+.8*(k+.5)/n,[px,py,tx,ty]=at(t),tl=Math.hypot(tx,ty)||1,ta=Math.atan2(tx/tl,-ty/tl)/D2R;s=-s;
  const ha=ta+s*rr(30,42,e+10+k);let hx2=SN(ha)*(1-.7*dr)+DV[0]*.7*dr,hy2=-CS(ha)*(1-.7*dr)+DV[1]*.7*dr;const hl=Math.hypot(hx2,hy2)||1,h=L*(.38-.24*t)*rr(.8,1.15,e+20+k);
  sd.push('M'+P2(px,py)+'l'+P2(hx2/hl*h,hy2/hl*h))}
 return {m,sd,at,E}}

/* 꽃이삭 하나: 원기둥 모양. 아래(핀 부분)는 희고 끝(봉오리)은 분홍. o = 핀 정도 */
/* 꽃이삭: 가는 꽃대에 작은 꽃이 두 줄로 엇갈려 촘촘히 붙음. 아래(핀 꽃)는 희고, 끝(봉오리)은 분홍 한 줄 */
function spike(F,P,a,l,o,c){const T=step(P[0],P[1],a,l),fb=.7*o,M=[P[0]+(T[0]-P[0])*fb,P[1]+(T[1]-P[1])*fb],nx=CS(a)*.5,ny=SN(a)*.5;
 if(fb>.08){F.b[c]+='M'+P2(P[0]+nx,P[1]+ny)+'L'+P2(M[0]+nx,M[1]+ny);F.o[c]+='M'+P2(P[0]-nx,P[1]-ny)+'L'+P2(M[0]-nx,M[1]-ny)}
 F.tl.push([M,T,c])}

/* ---- 우물: 처음부터 나무 오른쪽에 있음. 신구약 전체 90%부터 두레박 틀, 물 ---- */
/* 우물은 원래 자리(x=165)를 기준으로 그린 뒤 통째로 WX로 옮김 */
function wellG(E){const WX=165;const ST='#8C7F6A';let s='<ellipse cx="'+WX+'" cy="173" rx="17" ry="2.6" fill="#A58460" opacity=".45"/>'
 +'<path d="M151.6 160.6V171.2Q165 175.6 178.4 171.2V160.6Q165 165 151.6 160.6Z" fill="#B8AB95" stroke="'+ST+'" stroke-width=".5"/>';
 let j='';[[164.2,[155.5,162,169,175.5]],[167.8,[152.8,158.8,165.8,172.6]],[171.2,[155.6,162.4,169.2,175.8]]].forEach(([y0,xs],r)=>{
  const yy=x=>y0-3.6+2.2*(1-Math.pow((x-WX)/13.4,2));if(r<2)j+='M151.6 '+f1(y0)+'Q165 '+f1(y0+4.4)+' 178.4 '+f1(y0);xs.forEach(x=>{j+='M'+P2(x,yy(x)+.1)+'V'+f1(yy(x)+3.5)})});
 s+='<path d="'+j+'" stroke="'+ST+'" stroke-width=".45" fill="none"/>';
 s+='<ellipse cx="'+WX+'" cy="'+WY+'" rx="13.9" ry="3.9" fill="#D2C7B2" stroke="'+ST+'" stroke-width=".5"/><ellipse cx="'+WX+'" cy="'+f1(WY+.3)+'" rx="10.8" ry="2.6" fill="#4C4239"/>';
 s+='<path d="M151.9 160.2l2.8.4M157 157.6l.8 1.4M165 156.7v1.3M173 157.6l-.8 1.4M178.1 160.2l-2.8.4M156.6 163.4l1.2-1.2M173.4 163.4l-1.2-1.2" stroke="'+ST+'" stroke-width=".45"/>';
 const wl=.25+.75*E;s+='<ellipse cx="'+WX+'" cy="'+f1(WY+.9-.4*E)+'" rx="'+f1(8.6+1.2*E)+'" ry="'+f1(1.4+.4*E)+'" fill="'+mx('#516A73','#6FA3BC',E)+'" opacity="'+f1(wl)+'"/>';
 if(E>.3)s+='<path d="M'+f1(WX-4)+' '+f1(WY+.4)+'h3.2M'+f1(WX+1.5)+' '+f1(WY+1.1)+'h2.4" stroke="#DDF0F7" stroke-width=".55" stroke-linecap="round" opacity="'+f1(ss(.3,.6,E))+'"/>';
 return s}
/* 두레박 틀 (우물 뒤 기둥 2개 + 가로대 + 줄 + 두레박) */
function frameG(E){let s='';const W='#8A6A48',WD='#5E4630';
 [[153.4,0],[176.6,.12]].forEach(([x,o])=>{const g=ss(o,o+.25,E);if(g<.04)return;const top=162-21*g;
  s+='<path d="M'+f1(x-1)+' 162.6V'+f1(top)+'H'+f1(x+1)+'V162.6Z" fill="'+W+'" stroke="'+WD+'" stroke-width=".45"/>'});
 const bg=ss(.35,.5,E);if(bg>.04)s+='<rect x="'+f1(165-13.8*bg)+'" y="140" width="'+f1(27.6*bg)+'" height="2.4" rx="1.2" fill="'+W+'" stroke="'+WD+'" stroke-width=".45"/>';
 const rg=ss(.5,.68,E);if(rg>.04){const by=143+9*rg;s+='<path d="M165 142.2V'+f1(by)+'" stroke="#6B5A44" stroke-width=".55"/>'
  +'<path d="M'+f1(162.2)+' '+f1(by+.4)+'h5.6l-.7 5.2h-4.2Z" fill="#9A7650" stroke="'+WD+'" stroke-width=".45" opacity="'+f1(rg)+'"/><path d="M162.6 '+f1(by+2)+'h4.8M162.8 '+f1(by+4)+'h4.4" stroke="'+WD+'" stroke-width=".4" opacity="'+f1(rg)+'"/><path d="M162.2 '+f1(by+.4)+'Q165 '+f1(by-2.6)+' 167.8 '+f1(by+.4)+'" stroke="'+WD+'" stroke-width=".45" fill="none"/>'}
 return s}
/* 어린 에셀나무 (신구약 전체 마무리): 땅의 한 점에서 가는 줄기와 깃털 잎 다발 */
function sapling(x,H,g,e,lv){if(g<.03)return '';const h=H*Math.pow(g,.8),top=[x+.8*g,171-h];
 let s='<path d="M'+P2(x,171.5)+'Q'+P2(x-.6,171-h*.5)+' '+P2(top[0],top[1])+'" stroke="'+mx('#9CC765','#7A5A44',g)+'" stroke-width="'+f1(.7+.7*g)+'" stroke-linecap="round" fill="none"/>';
 const nn=Math.round(2+4*g);for(let k=0;k<nn;k++){const f=.35+.65*(k+1)/nn,px=x+(top[0]-x)*f,py=171-h*f,sd=k%2?1:-1,o=spray(px,py,sd*rr(30,50,e+k)+(k==nn-1?sd*-20:0),(5+5*g)*(1.1-.3*f),.2*g,e+k*9);
  lv[k==nn-1?6:k%2?5:4].push(o.m+o.sd.join(''))}
 return s}

/* ---- 1~5%: 솜털 달린 씨앗이 날아와 우물 곁 흙 둔덕 위에 앉음 -> 그 자리에서 싹이 올라옴 ---- */
function seedG(p){const fall=ss(0,.012,p),sx=TX+14-13.5*fall,sy=138+27.2*fall,fl=1-ss(.02,.035,p),so=1-ss(.045,.07,p);if(so<.03)return '';let s='';
 if(fl>.03){let h='';for(let k=0;k<9;k++){const a=-44+k*11,l=5.4+1.6*R(k+3);h+='M'+P2(sx+1.6,sy-.6)+'l'+P2(SN(a)*l,-CS(a)*l)}
  s+='<path d="'+h+'" stroke="#D6CEC0" stroke-width=".8" stroke-linecap="round" opacity="'+f1(fl)+'"/><path d="'+h+'" stroke="#FFFFFF" stroke-width=".4" stroke-linecap="round" opacity="'+f1(fl)+'"/>'}
 s+='<ellipse cx="'+f1(sx)+'" cy="'+f1(sy)+'" rx="2.3" ry=".9" transform="rotate(-18 '+P2(sx,sy)+')" fill="#8C6A45" stroke="#5E4630" stroke-width=".3" opacity="'+f1(so)+'"/>';
 return s}

/* ---- 그리기 ---- */
let UID=0;
function tamT(T,p,r,tot){const ID=String(++UID);p=cp(p);
 const full=tot>=1189,E=full&&p>.9?ss(.9,1,p):0,lv=LC.map(()=>[]),sv=LC.map(()=>[]);
 /* 우물 (모든 목표, 처음부터). 신구약 전체면 두레박 틀이 우물 뒤에 섬 */
 let wl='<g transform="translate('+WDX+' 0)">'+(E>0?frameG(E):'')+wellG(E)+'</g>';

 const q=cp((p-.1)/.9),L=BR.map(B=>LEN(B,p)),
  bark=mx(mx('#9CB466','#8A6650',ss(.1,.4,p)),'#5C4C40',ss(.4,.95,p)),bdk=lt(bark,-.38),twc=mx(bark,'#8A5A44',.45),
  sc=.82+.18*ss(.1,.7,p),drop=ss(.25,.8,p),yTop=Math.min(150,BR[0].P[Math.min(BR[0].P.length-1,Math.round(L[0]/SEG))][1]-20);
 let br='',brL='',tw='',st='',sb='';/* brL: 왼쪽 가지 - 뒤쪽 잎보다 먼저 그려 잎 뒤로 숨김 */
 /* 줄기·가지 (잔가지는 선, 줄기와 큰 가지는 굵기가 줄어드는 띠) */
 const W0=1.3+13.6*Math.pow(cp((p-.04)/.96),.8);
 for(let i=BR.length-1;i>=0;i--){const B=BR[i],Lc=L[i];if(Lc<.6)continue;const P=prefix(B,Lc),ag=cp((p-B.b)/.6);
  if(B.kind===2){tw+='M'+P.map(v=>P2(v[0],v[1])).join('L');continue}
  const w0=i===0?W0:B.kind===0?Math.min(W0*.6,.9+7.6*Math.pow(ag,.85))*(B.wk||1):.6+1.8*ag;const tb=tube(P,w0,B.kind===0?.9:.6,B.kind===1?mx(bark,twc,.25):bark,B.kind===0?bdk:null);if(B.left)brL+=tb;else br+=tb}
 /* 밑동: 땅에 넓게 퍼지는 뿌리목 */
 if(W0>2.5){const k=ss(.12,.8,p);[-1,1].forEach(s=>{const x0=TX+s*W0*.46,y0=171-W0*1.7,xe=TX+s*Math.min(18,W0*(1.05+.55*k)),cx=TX+s*W0*.56,
   c='M'+P2(x0,y0)+'C'+P2(cx,y0+W0*.9)+' '+P2(cx+s*W0*.2,168)+' '+P2(xe,170.2)+'L'+TX+' 170.6Z';
  st+='<path d="'+c+'" fill="'+bark+'"/><path d="M'+P2(x0,y0)+'C'+P2(cx,y0+W0*.9)+' '+P2(cx+s*W0*.2,168)+' '+P2(xe,170.2)+'" stroke="'+bdk+'" stroke-width=".5" fill="none"/>'});
  }
 /* 나무껍질: 세로로 갈라진 깊은 결 (원줄기와 두 갈래의 아랫부분) */
 const bq=ss(.3,.75,p);if(bq>.03){let d='',hl='';[0,1,2].forEach(bi=>{const B=BR[bi],Lc=Math.min(L[bi],bi?26:40);if(Lc<3)return;const P=prefix(B,Lc),n=B.P.length-1,
   w0=bi?Math.min(W0*.6,.9+7.6*Math.pow(cp((p-B.b)/.6),.85)):W0,nl=bi?3:5;
   for(let s=0;s<nl;s++){const o=(s-(nl-1)/2)/(nl-1)*.72;let dd='';P.forEach((v,k)=>{const w=(w0+(.9-w0)*Math.pow(k/n,.7))/2,A=P[Math.max(0,k-1)],C=P[Math.min(P.length-1,k+1)],a=Math.atan2(C[0]-A[0],-(C[1]-A[1])),j=(R(bi*50+s*9+k)-.5)*.5;
     dd+=(k?'L':'M')+P2(v[0]+Math.cos(a)*w*(o+j*.2),v[1]+Math.sin(a)*w*(o+j*.2))});if(s%2)hl+=dd;else d+=dd}});
  sb+='<path d="'+d+'" stroke="'+lt(bark,-.5)+'" stroke-width=".75" fill="none" stroke-linejoin="round" opacity="'+f1(.85*bq)+'"/><path d="'+hl+'" stroke="'+lt(bark,.22)+'" stroke-width=".55" fill="none" stroke-linejoin="round" opacity="'+f1(.7*bq)+'"/>'}

 /* ---- 잎 다발 ---- */
 const F={s:'',o:FB.map(()=>''),b:FB.map(()=>''),t:FB.map(()=>''),tl:[],d:''};
 const put=(o,v,e,back)=>{const A=back?sv:lv,dk=v>=6?v:v<=1?v:Math.max(2,v-1),li=v>=6?v:v<=1?v:Math.min(5,v+1);
  A[R(e+21)<.5?dk:v].push(o.m);o.sd.forEach((h,k)=>A[R(e+30+k)<.4?li:R(e+50+k)<.5?dk:v].push(h))};
 SPR.forEach(V=>{const B=BR[V.bi];if(p<V.tA||p>V.tF||L[V.bi]<V.d-.5)return;const gr=ss(V.tA,V.tA+.05,p),fo=1-ss(V.tF-.012,V.tF,p);if(gr*fo<.05)return;
  /* 오른쪽 꼭대기: 위로 곧게 솟는 잎 다발은 비스듬히 눕혀 뾰족하지 않게. 왼쪽 수관: 위로 솟는 잎 다발은 거의 옆으로 눕혀서 낮고 고른 아치로 -> 윗선이 매끈하게 */
  const Q=V.bx!=null?[V.bx,V.by,0]:ptAt(B,V.d),age=p-V.tA,LFT=BR[B.root].left,a1=Q[2]+V.sd*V.da,a=V.ca!=null?V.ca:!LFT&&Q[1]<78&&Math.abs(nA(a1))<52?(nA(a1)>0?1:-1)*rr(52,62,V.e+41):V.cv?(nA(Q[2])>0?1:-1)*rr(42,50,V.e+40):LFT&&Math.abs(nA(a1))<62?(nA(a1)>0?1:-1)*rr(58,66,V.e+40):a1,
   Ls=V.L*sc*(.4+.6*gr)*(1+.7*ss(V.tA+.04,V.tA+.28,p))*(B.kind===0?1:1+.75*drop),dr=Math.min(.95,drop*(.6+.4*R(V.e+13))*ss(0,.1,age)+.15*drop);
  /* 왼쪽 가지의 바깥쪽 끝 구간은 잎 다발을 길게 드리워 가지 끝이 갈고리처럼 드러나지 않게 */
  const ox=B.left&&B.kind===0?ss(.6,.85,V.d/B.Lf):0;
  /* 우물보다 바깥(왼쪽)은 바깥으로 갈수록 조금씩 더 내려와 끝이 둥글게. 밑동 바로 왼쪽은 줄기를 가리지 않게 짧게 */
  const ext=Math.min(8,Math.max(0,(WX-16-Q[0])*.35)),
   gy=Q[0]>TX-20&&Q[0]<TX-3?120:Q[0]<TX+2?128+ext:158,Lm=Math.max(3,Math.min(gy-Q[1],BR[B.root].left?40+18*ox+ext:999)/(.4+.8*dr));/* 늘어진 끝이 가지런히 멈추게: 왼쪽 가지 밑(우물 위·밑동 왼쪽)은 같은 높이에서, 오른쪽은 땅 위에서 */
  const o=spray(Q[0],Q[1],a,Math.min(Ls*(1+.5*ox)*(1+.06*ext),Lm),dr,V.e),RT=Q[0]>TX+12&&Q[1]<105,back=!V.cv&&!RT&&R(V.e+4)<.28;let v;/* RT: 오른쪽 위 어깨 - 가장 짙은 그늘 잎 대신 오른쪽의 보통 잎 색으로 */
  if(p>V.tF-.035)v=7;else if(age<.04)v=6;else if(back)v=R(V.e+5)<.5?0:1;else{const l=.6-(Q[1]-yTop)/120-(Q[0]-TX)/260+(R(V.e+6)-.5)*.5;v=l>.8?5:l>.57?4:l>.33?3:2}
  put(o,v,V.e,back&&v<6);
  /* 꽃이삭: 잎 다발 끝쪽 실가지 위에서 여러 개가 앞쪽으로 갈라져 나옴 */
  if(V.fl&&p>V.pa){const g=ss(V.pa,V.pa+.05,p),op=ss(V.pa+.02,V.pa+.1,p),fd0=Math.max(V.pa+.22,.88+.07*R(V.e+11)),fd=R(V.e+12)<.5?ss(fd0,fd0+.05,p):0,
    n=3+Math.floor(R(V.e+14)*3),c0=rr(-.4,4.4,V.e+15);
   for(let k=0;k<n;k++){const ee=V.e*7+k,t=.5+.5*(k+.5)/n,[px,py,tx,ty]=o.at(t),tl=Math.hypot(tx,ty)||1,ta=Math.atan2(tx/tl,-ty/tl)/D2R,sd=k%2?1:-1;
    let a2=ta+sd*rr(18,42,ee);a2+=(((a2%360)+540)%360-180>0?-1:1)*12*ss(.3,1,dr);/* 끝이 조금 위로 */
    if(LFT&&Math.abs(nA(a2))<100)a2=(nA(a2)>0?1:-1)*rr(100,125,ee+3);/* 왼쪽 수관 위쪽에서는 꽃이삭이 위로 솟지 않게 */
    const c=fd>.6?6:fd>.1?5:Math.max(0,Math.min(4,Math.round(c0+rr(-1,1,ee+1))));
    spike(F,[px,py],a2,(3+2.6*R(ee+2))*(.45+.55*g),op,c)}}});
 /* 자라는 가지 끝의 새잎 (자라는 동안만) */
 BR.forEach((B,i)=>{const Lc=L[i];if(Lc<1||p>B.pe+.02)return;const g=1-ss(B.pe-.02,B.pe+.02,p);if(g<.05)return;const Q=ptAt(B,Lc);
  [-14,16].forEach((da,k)=>{const o=spray(Q[0],Q[1],Q[2]+da,(B.kind===0?5:4.2)*sc*g,0,i*5+k);lv[6].push(o.m+o.sd.join(''))})});

 /* 신구약 전체 마무리: 우물 곁에 어린 에셀나무 두 그루 */
 let sap='';const sl=LC.map(()=>[]);if(E>0){sap+=sapling(WX+25,20,ss(.3,1,E),900,sl)+sapling(WX-24,13,ss(.55,1,E),950,sl)}

 const PV=(A,v)=>A[v].length?'<path d="'+A[v].join('')+'" stroke="'+LC[v]+'" stroke-width="'+f1(LW[v]*(1.15-.1*q))+'" stroke-linecap="round" fill="none"/>':'';
 F.tl.forEach(([M,T,c])=>{F.t[c]+='M'+P2(M[0],M[1])+'L'+P2(T[0],T[1])});
 /* 꽃 하나하나 = 점선의 둥근 점. 테두리 색 점을 조금 크게 먼저 그려 꽃마다 윤곽이 보이게 */
 const dot=(d,col,w,gap,off)=>d?'<path d="'+d+'" stroke="'+col+'" stroke-width="'+w+'" stroke-dasharray="0 '+gap+'"'+(off?' stroke-dashoffset="'+off+'"':'')+' stroke-linecap="round" fill="none"/>':'';
 let fl='';
 FB.forEach((x,c)=>{const b2=F.b[c]+F.o[c];fl+=dot(F.b[c],FO[c],1.7,1.3)+dot(F.b[c],FB[c],1.25,1.3)+dot(F.o[c],FO[c],1.7,1.3,.65)+dot(F.o[c],FB[c],1.25,1.3,.65)
  +dot(F.t[c],FO[c],1.5,1.35)+dot(F.t[c],FT[c],1.05,1.35)});
 return wl+brL+PV(sv,0)+PV(sv,1)+PV(sv,7)+st+br+sb+(tw?'<path d="'+tw+'" stroke="'+twc+'" stroke-width="'+f1(.55+.5*q)+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>':'')
  +PV(lv,7)+PV(lv,0)+PV(lv,1)+PV(lv,2)+PV(lv,3)+PV(lv,4)+PV(lv,5)+PV(lv,6)+fl+sap+[4,5,6].map(v=>PV(sl,v)).join('')
  +seedG(p)}
tamT.ns=1;
window.TREEFX['에셀나무']=tamT;
})();

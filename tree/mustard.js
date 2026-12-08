/* 겨자나무 그림 (5판) - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '겨자나무' (index.html의 TREES 이름과 같아야 함)
   이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   신구약 전체(1189장)를 모두 읽으면 90% 이후 곁줄기 4개가 더 올라와 꽃송이가 늘어남 (신약만·구약만은 지금 그대로) */
(function(){
window.TREEFX=window.TREEFX||{};
const cp=x=>Math.max(0,Math.min(1,x)),
 ss=(a,b,x)=>{const t=cp((x-a)/(b-a));return t*t*(3-2*t)},
 f1=n=>(+n).toFixed(1),
 hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),
 rgb=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join(''),
 mx=(a,b,t)=>{const A=hx(a),C=hx(b);return rgb(A.map((v,i)=>v+(C[i]-v)*t))},
 lt=(h,k)=>rgb(hx(h).map(v=>k>=0?v+(255-v)*k:v*(1+k))),
 gt=(x,y,a,k,s)=>'<g transform="translate('+f1(x)+' '+f1(y)+') rotate('+a+') scale('+f1(k)+')">'+s+'</g>',
 ci=(x,y,r,c,st)=>'<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(r)+'" fill="'+c+'"'+(st?' stroke="'+st+'" stroke-width=".35"':'')+'/>';

/* 정해진 번호마다 늘 같은 값이 나오는 '불규칙' (기기가 달라도 같은 모양) */
const R=n=>{let t=(n+0x6D2B79F5)|0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296},
 rr=(a,b,n)=>a+(b-a)*R(n);
/* 쑥쑥 자라다 쉬다 하는 성장 곡선 (0~1 -> 0~1, 줄어들지 않음) */
const spurt=(sd,x)=>{
 const raw=v=>{let a=0,w=0;for(let i=0;i<6;i++){const c=(i+.5+(R(sd*31+i)-.5)*.9)/6,m=.4+R(sd*17+i)*1.2;a+=m*ss(c-.07,c+.07,v);w+=m}return .4*v+.6*a/w};
 return raw(cp(x))/raw(1)};

/* ---- 모양 ---- */
const poly=U=>{const up=U.map(p=>p[0]+' '+p[1]).join('L'),dn=U.slice().reverse().slice(1,-1).map(p=>p[0]+' '+(-p[1])).join('L');return 'M'+up+'L'+dn+'Z'},
 ML=poly([[0,0],[3,-2],[4.5,-7.5],[8,-4],[11,-10],[14,-5.2],[18,-8.2],[21,-3.8],[25.5,-4.8],[32,0]]),
 VEIN='M1 0H29M7 0L5.5-4M7 0L5.5 4M13 0L12-5M13 0L12 5M19 0L18.5-4.5M19 0L18.5 4.5',
 NL='M0 0C4-3 11-3 17 0C11 3 4 3 0 0Z',
 CO='M0 0C2-6 11-7 13-1C14 5 5 7 0 0Z',
 FL='M0 0C-3.2-1-3.6-5.4 0-5.8C3.6-5.4 3.2-1 0 0ZM0 0C1-3.2 5.4-3.6 5.8 0C5.4 3.6 1 3.2 0 0ZM0 0C3.2 1 3.6 5.4 0 5.8C-3.6 5.4-3.2 1 0 0ZM0 0C-1 3.2-5.4 3.6-5.8 0C-5.4-3.6-1-3.2 0 0Z';

function leaf(x,y,ang,k,lob,col){
 return gt(x,y,ang,k,lob
  ?'<path d="'+ML+'" fill="'+col+'" stroke="'+col+'" stroke-width=".9" stroke-linejoin="round"/><path d="'+VEIN+'" stroke="'+lt(col,.4)+'" stroke-width=".5" opacity=".55" fill="none"/>'
  :'<path d="'+NL+'" fill="'+col+'"/>')}

/* 꽃송이 (흑겨자): 줄기 끝에 작은 꽃이 둥글게 모여 핌. 맨 위는 봉오리, 아래쪽은 먼저 핀 꽃이 진 자리에 가는 꼬투리 */
const CL=[[0,-.8],[-2.6,0],[2.7,.2],[-4.6,2],[-1.3,2.2],[1.5,2.3],[4.7,2.4],[-3.2,4.4],[0,4.8],[3.4,4.6],[-5.2,5.6],[5.3,5.8]],
 rk=P=>{const o=P.map((q,i)=>i).sort((a,b)=>P[b][1]-P[a][1]),Z=[];o.forEach((i,n)=>Z[i]=n);return Z},
 RR=rk(CL);
function raceme(x,y,sr,oj,sd){
 const N=CL.length,top=y-21*sr,cx=x-.3*sr,cy=top+1.4*sr;let pd='',bd='',fl='',pod='';
 const st='<path d="M'+f1(x)+' '+f1(y+1)+'L'+f1(cx)+' '+f1(top)+'" stroke="#6FA050" stroke-width="'+f1(.9*sr+.3)+'" stroke-linecap="round"/>';
 /* 꼬투리: 꽃이 핀 뒤 아래쪽부터 하나씩 */
 const np=Math.floor(cp((oj-.3)/.7)*4.999);
 for(let j=0;j<np;j++){const yy=cy+(7.4+j*3)*sr,t=(y-yy)/(y-top),xx=x+(cx-x)*t,sd2=(j+sd)%2?1:-1,a=sd2*(30+12*R(sd*7+j))*Math.PI/180,l=(7.5+2*R(sd*7+j+3))*sr;
  pod+='M'+f1(xx)+' '+f1(yy)+'L'+f1(xx+Math.sin(a)*l)+' '+f1(yy-Math.cos(a)*l)}
 if(pod)pod='<path d="'+pod+'" stroke="#8DBF5A" stroke-width="'+f1(.85*sr+.25)+'" stroke-linecap="round" fill="none"/>';
 /* 맨 위 봉오리 */
 [[-1,-1],[1.1,-1.4],[0,-2.6]].forEach(([dx,dy])=>{bd+=ci(cx+dx*sr,top+dy*sr,.85*sr,'#A9CF5E')});
 for(let k=N-1;k>=0;k--){
  const px=cx+CL[k][0]*sr,py=cy+CL[k][1]*sr,v=cp(oj*(N+1.8)-(RR[k]+(R(sd*9+k)-.5)*1.4+.8)),fs=sr*.52*(.88+R(sd*9+k+40)*.26);
  pd+='M'+f1(cx)+' '+f1(py+2*sr)+'L'+f1(px)+' '+f1(py);
  if(v<=0)bd+=ci(px,py,1.15*sr*(.85+R(sd*9+k+70)*.3),'#A9CF5E','#86B94A');
  else if(v<1)fl+=gt(px,py,Math.round(R(sd*9+k+10)*90),fs*(.35+.65*v),'<path d="'+FL+'" fill="'+mx('#B5D86A','#F7E03C',v)+'" stroke="#9CC24F" stroke-width=".5" stroke-linejoin="round"/>');
  else fl+='<use xlink:href="#mstFlo" transform="translate('+f1(px)+' '+f1(py)+') rotate('+Math.round(R(sd*9+k+10)*90)+') scale('+f1(fs)+')"/>'}
 return st+pod+'<path d="'+pd+'" stroke="#7DB35A" stroke-width="'+f1(.45*sr+.1)+'" fill="none"/>'+bd+fl}

/* 하늘을 나는 새 (날개가 따로 움직임) */
const FBIRD='<path d="M-5 0L-12 -1.5L-11 2.2Z" fill="#6B523A"/>'
 +'<path class="mstWL" d="M-1 -1Q-5 -11 -13 -9Q-8 -3 1 1Z" fill="#6B523A"/>'
 +'<ellipse cx="0" cy="0" rx="5.2" ry="3" fill="#8B6F4E"/>'
 +'<ellipse cx="1" cy="1.2" rx="3.4" ry="1.5" fill="#E2CBA6"/>'
 +'<path class="mstWR" d="M1 -1Q3 -9 9 -10Q6 -4 3 1Z" fill="#7C6144"/>'
 +'<circle cx="5.2" cy="-2.2" r="2.6" fill="#8B6F4E"/>'
 +'<path d="M7.6 -2.6L11 -1.6L7.6 -.8Z" fill="#E8A33A"/>'
 +'<circle cx="6" cy="-2.9" r=".65" fill="#2B2118"/>';
/* 가지에 앉은 새 (몸 가운데가 원점, 발은 아래쪽). k는 'A' 또는 'B' */
const percher=(x,y,dir,k)=>'<g transform="translate('+f1(x)+' '+f1(y)+') scale('+f1(.95*dir)+' .95)">'
 +'<path d="M-1 2.4L-1.4 4.2M1.6 2.4L1.9 4.2" stroke="#C8872B" stroke-width=".8" stroke-linecap="round"/>'
 +'<path d="M-4.6 0L-11 3.4L-9.4 5Z" fill="#6B523A"/>'
 +'<ellipse cx="0" cy="0" rx="5.2" ry="3.4" fill="#8B6F4E"/>'
 +'<ellipse cx=".9" cy="1.3" rx="3.4" ry="1.7" fill="#E2CBA6"/>'
 +'<path d="M-4 -.6Q-.4 -3.4 3.2 -.4Q-.4 2 -4 -.6Z" fill="#6B523A"/>'
 +'<g class="mstHead'+k+'"><circle cx="4.6" cy="-3.4" r="2.6" fill="#8B6F4E"/><path d="M7 -3.8L10.2 -2.9L7 -2Z" fill="#E8A33A"/><circle cx="5.4" cy="-4.1" r=".62" fill="#2B2118"/></g></g>';
/* 움직임 (설정에서 동작 줄이기를 켠 기기는 멈춤) */
const MOVE='<style>'
 +'.mstIn{animation:mstIn 3.6s cubic-bezier(.2,.7,.3,1) 1 both}'
 +'@keyframes mstIn{0%{transform:translate(70px,-22px) scale(.5);opacity:0}12%{opacity:1}100%{transform:translate(0,0) scale(1);opacity:1}}'
 +'.mstFly{animation:mstFloat 3.2s ease-in-out infinite alternate}'
 +'@keyframes mstFloat{from{transform:translate(-3px,1px)}to{transform:translate(3px,-2px)}}'
 +'.mstWL{transform-box:fill-box;transform-origin:100% 100%;animation:mstFlapL .7s ease-in-out infinite alternate}'
 +'.mstWR{transform-box:fill-box;transform-origin:0 100%;animation:mstFlapR .7s ease-in-out infinite alternate}'
 +'@keyframes mstFlapL{from{transform:rotate(-6deg)}to{transform:rotate(16deg)}}'
 +'@keyframes mstFlapR{from{transform:rotate(6deg)}to{transform:rotate(-16deg)}}'
 +'.mstHeadA,.mstHeadB{transform-box:fill-box;transform-origin:20% 90%}'
 +'.mstHeadA{animation:mstLook 5.2s ease-in-out infinite}.mstHeadB{animation:mstLook 6.6s ease-in-out infinite;animation-delay:-3s}'
 +'@keyframes mstLook{0%,38%{transform:rotate(0)}44%,66%{transform:rotate(-16deg)}72%,100%{transform:rotate(0)}}'
 +'@media (prefers-reduced-motion:reduce){.mstIn,.mstFly,.mstWL,.mstWR,.mstHeadA,.mstHeadB{animation:none!important}}'
 +'</style>';

/* 땅속 단면: 흙 속에서 씨앗이 부풀고 뿌리가 내려가며 싹이 올라옴 */
function under(p){
 const o=1-ss(.24,.34,p);if(o<=.02)return '';
 const u=cp(p/.1),sd=1-ss(.14,.26,p),lat=ss(.1,.2,p),sw=ss(0,.4,u),id='mstS'+(++uid);
 let s='<defs><radialGradient id="'+id+'"><stop offset="0" stop-color="#A47A52" stop-opacity=".92"/><stop offset=".6" stop-color="#A47A52" stop-opacity=".6"/><stop offset="1" stop-color="#A47A52" stop-opacity="0"/></radialGradient></defs>'
  +'<g opacity="'+f1(o)+'"><ellipse cx="100" cy="180" rx="30" ry="8.2" fill="url(#'+id+')"/>';
 if(sd>.02){const k=.6+.4*sd;
  s+='<g opacity="'+f1(sd)+'"><ellipse cx="100" cy="180.4" rx="'+f1((3.2+.6*sw)*k)+'" ry="'+f1((2.4+.5*sw)*k)+'" fill="#8A4A30" stroke="#5A2E1C" stroke-width=".4"/>';
  if(u>.3)s+='<ellipse cx="100" cy="180.4" rx="'+f1(1.8*k)+'" ry="'+f1(1.1*k)+'" fill="#F3E6C4" opacity="'+f1(ss(.3,.6,u))+'"/><path d="M97 180.4Q100 178.9 103 180.4" stroke="#8B5A12" stroke-width=".5" fill="none"/>';
  s+='</g>'}
 const sh=4*ss(.35,.62,u);
 if(sh>.1)s+='<path d="M100 179.4V'+f1(179.4-sh)+'" stroke="#D6EDA8" stroke-width="1.5" stroke-linecap="round"/>';
 const Lr=4.6*ss(.15,.75,u);
 if(Lr>.2){s+='<path d="M100 183Q99.2 '+f1(183+Lr*.5)+' 100.6 '+f1(183+Lr)+'" stroke="#F6F0DA" stroke-width="1.1" stroke-linecap="round" fill="none"/>';
  const hr=ss(.55,.9,u);
  if(hr>.05)s+='<path d="M100 184.6L98.4 185.2M100.2 185.8L101.9 186.3" stroke="#F6F0DA" stroke-width=".5" opacity="'+f1(hr)+'"/>';
  if(lat>.05)s+='<path d="M100.3 185.2L'+f1(100.3-5.6*lat)+' '+f1(185.2+1.8*lat)+'M100.6 185.8L'+f1(100.6+6*lat)+' '+f1(185.8+1.8*lat)+'" stroke="#F6F0DA" stroke-width=".8" stroke-linecap="round" fill="none"/>'}
 return s+'</g>'}

/* 줄기들: 굵은 가운데 줄기 하나에서 곁줄기 넷이 갈라짐 (h0: 가운데 줄기에서 갈라지는 높이, sd는 줄기마다 다른 성장 번호) */
const STEMS=[
 {sd:1,h0:40,amp:-46,H:56,p0:.44,wg:1,ph:.7,br:[[.45,-1],[.7,1]]},
 {sd:2,h0:46,amp:48,H:58,p0:.48,wg:1,ph:2,br:[[.45,1],[.7,-1]]},
 {sd:3,h0:56,amp:-30,H:80,p0:.3,wg:1.4,ph:1.3,br:[[.4,-1],[.55,1],[.7,-1],[.84,1]]},
 {sd:4,h0:62,amp:32,H:76,p0:.34,wg:1.4,ph:2.4,br:[[.4,1],[.55,-1],[.7,1],[.84,-1]]},
 {sd:5,bx:0,amp:0,H:134,p0:.1,wg:2,ph:0,main:1,br:[[.56,-1],[.64,1],[.74,-1],[.84,1]]}
];
/* 신구약 전체를 모두 읽을 때만: 90% 이후 가운데 줄기에서 곁줄기 넷이 더 나와 꽃송이가 늘어남 (tmn은 송이가 피기 시작하는 가장 이른 때) */
const XS=[
 {sd:6,h0:32,amp:-58,H:70,p0:.9,wg:1,ph:1.1,tmn:.9,br:[]},
 {sd:7,h0:36,amp:62,H:64,p0:.915,wg:1,ph:2.6,tmn:.92,br:[]},
 {sd:8,h0:62,amp:-16,H:56,p0:.93,wg:1,ph:3.4,tmn:.94,br:[]},
 {sd:9,h0:70,amp:14,H:46,p0:.945,wg:1,ph:4.2,tmn:.95,br:[]}
];
const MAIN=STEMS[4];
const xc=(S,d)=>100+S.bx+S.amp*(1-Math.pow(1-cp(d/S.H),2.2))+S.wg*Math.sin(d/22+S.ph)*cp(d/26),
 Y=(S,d)=>171-(S.h0||0)-d;
STEMS.concat(XS).forEach(S=>{if(!S.main)S.bx=xc(MAIN,S.h0)-100});

function stemPoly(S,Hs,wb,fill){
 const n=Math.max(2,Math.ceil(Hs/3)),L=[],Q=[],wt=S.main?1.3:1.1;
 for(let k=0;k<=n;k++){const d=Math.min(Hs,Hs*k/n),w=(wt+wb*Math.pow(Math.max(0,1-d/Hs),1.4))/2,x=xc(S,d),y=Y(S,d);
  L.push(f1(x-w)+' '+f1(y));Q.push(f1(x+w)+' '+f1(y))}
 return '<path d="M'+L.join('L')+'L'+Q.reverse().join('L')+'Z" fill="'+fill+'"/>'+ci(xc(S,Hs),Y(S,Hs),wt/2,fill)}

let uid=0;
function mustardT(T,p,r,tot){
 const id='mstG'+(++uid),lc=mx('#C9EE90',T.lc,cp((p-.08)/.9)),dk=lt(lc,-.13),
  sc=mx('#B4DD82','#6FA050',ss(.1,.6,p)),bc=mx(sc,'#8A6A48',ss(.3,.9,p)*.92),
  husk='<ellipse rx="2.6" ry="2.2" fill="#8A4A30" stroke="#5A2E1C" stroke-width=".5"/><ellipse cx="-.7" cy="-.7" rx="1" ry=".6" fill="#B97A5A"/>';
 let h='';

 /* 1) 씨앗 (0~9%) : 땅속에서 발아해 싹이 땅 위로 올라옴 */
 if(p<.1){
  const u=cp(p/.1),Ht=16*ss(.5,1,u),ys=165.5-Ht;
  h+=under(p);
  if(Ht>.5)h+='<path d="M100 171V'+f1(171-Ht)+'" stroke="#CFE9A0" stroke-width="'+f1(1.6+.8*ss(.5,1,u))+'" stroke-linecap="round" fill="none"/>';
  const k=ss(.72,1,u);
  if(k>.02){const y0=171-Ht,s=.85*k;h+=gt(100,y0,-150+10*(1-k),s,'<path d="'+CO+'" fill="#8D6B86"/>')+gt(100,y0,-30-10*(1-k),s,'<path d="'+CO+'" fill="#7E6A7E"/>')}
  if(Ht>.6)h+=gt(100,ys,0,1+.25*u,husk);
  return h}

 /* 2) 싹 이후 : 줄기, 잎, 곁가지, 꽃송이가 제각각 때를 달리해 자람 */
 const defs='<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="0" y1="171" x2="0" y2="20"><stop offset="0" stop-color="'+bc+'"/><stop offset=".22" stop-color="'+bc+'"/><stop offset=".45" stop-color="'+sc+'"/></linearGradient><g id="mstFlo"><path d="'+FL+'" fill="#F7E03C" stroke="#D9B70A" stroke-width=".4" stroke-linejoin="round"/><circle r="2.3" fill="#FFF07A" opacity=".6"/><circle r="1" fill="#F59E0B"/></g></defs>';
 let cl='';
 h+=under(p)+defs;

 /* 밑동에서 사방으로 펼쳐지는 큰 잎: 잎마다 나오는 때가 다름 */
 const bl=lt(lc,-.2);
 [[4,1.25,1,0],[-22,1.05,1,1],[-50,.8,1,0],[4,1.15,-1,1],[-24,1,-1,0],[-52,.75,-1,1]].forEach(([a,s,side,c],i)=>{
  const t0=.1+R(500+i)*.3,kb=ss(t0,t0+.2,p),bo=1-ss(.68+.04*R(560+i),.8+.04*R(560+i),p);
  if(kb>.02&&bo>.02)h+='<g opacity="'+f1(bo)+'">'+leaf(100+side*3,168,(side>0?a:180-a)+Math.round((R(520+i)-.5)*10),.75*s*kb*(.88+R(540+i)*.26),1,mx(c?bl:dk,'#C9B867',ss(.55,.7,p)))+'</g>'});

 /* 밑동(뿌리 목)이 100%까지 점점 굵어져 줄기들을 붙들어 줌 */
 const wc=3.5+6*ss(.2,.9,p)+(tot>=1189?10:3)*cp((p-.8)/.2);
 h+='<ellipse cx="100" cy="169.6" rx="'+f1(wc)+'" ry="'+f1(wc*.3)+'" fill="'+bc+'"/>';

 /* 줄기마다 : 곁가지 -> 잎 -> 줄기 -> 끝 송이 */
 const mH=16+(MAIN.H-16)*spurt(MAIN.sd,cp((p-MAIN.p0)/(1-MAIN.p0))),perch=[];
 (tot>=1189?STEMS.concat(XS):STEMS).forEach(S=>{
  const g=cp((p-S.p0)/(1-S.p0)),sp=spurt(S.sd,g),Hs=S.main?16+(S.H-16)*sp:Math.min(S.H*Math.pow(sp,.9),Math.max(0,(mH-S.h0-4)*1.6));
  if(Hs<8)return;
  S.br.forEach(([fr,side],i)=>{
   const e=S.sd*100+i,db=(fr+(R(e)-.5)*.06)*S.H,dl=rr(2,12,e+1),gb=ss(db+dl,db+dl+rr(26,52,e+2),Hs);
   if(gb<=.02)return;
   const L=(S.main?30-3*i:20-3*i)*(.8+R(e+3)*.4)*gb,x0=xc(S,db),y0=Y(S,db),dx=side*L*.9,dy=-L*.62;
   if(S.main&&i<2&&gb>.6){const t=.5,u=1-t;perch.push([u*u*x0+2*u*t*(x0+dx*.7)+t*t*(x0+dx),u*u*y0+2*u*t*(y0+dy*.15)+t*t*(y0+dy),side])}
   h+='<path d="M'+f1(x0)+' '+f1(y0)+'Q'+f1(x0+dx*.7)+' '+f1(y0+dy*.15)+' '+f1(x0+dx)+' '+f1(y0+dy)+'" stroke="'+sc+'" stroke-width="'+f1(1+.7*gb)+'" stroke-linecap="round" fill="none"/>';
   const tb=Math.min(.96,Math.max(S.tmn||0,.7+.2*R(e+4)+.03*db/150)),oj=cp((p-tb)/Math.min(rr(.06,.14,e+5),1-tb));
   cl+=raceme(x0+dx,y0+dy+2,(.42+.55*gb)*(.85+R(e+6)*.3),oj,e)});
  const d0=S.main?20:16,stp=S.main?11:13,fm=S.main?1:.85,lb=.55*S.H;
  for(let i=0;i<30;i++){
   const e=S.sd*200+i,d=d0+i*stp+(R(e)-.5)*4;
   if(d>Math.min(Hs-6,S.H-16))break;
   const gl=ss(d+rr(0,10,e+60),d+rr(14,28,e+60)+10,Hs),a=Math.round(8-45*d/150+(R(e+30)-.5)*16),lob=d<lb,
    k=(lob?.85-.45*(d/lb):.55-.25*cp((d-lb)/(S.H-lb)))*gl*fm*(.85+R(e+90)*.3),side=i%2?-1:1;
   const fo=S.main&&d<60?1-ss(.8+.06*R(e+130),.9+.06*R(e+130),p):1;
   if(k>.04&&fo>.03&&R(e+120)<(lob?.9:.6))h+=(fo<1?'<g opacity="'+f1(fo)+'">':'')+leaf(xc(S,d),Y(S,d),side>0?a:180-a,k,lob,fo<1?mx(i%2?lc:dk,'#C9B867',1-fo):i%2?lc:dk)+(fo<1?'</g>':'')}
  h+=stemPoly(S,Hs,S.main?1.4+5.6*Math.pow(g,.8):.7+1.8*g,'url(#'+id+')');
  const e=S.sd*100+60,tb=Math.min(.96,Math.max(S.tmn||0,.7+.2*R(e+4)+.03*(S.H/150))),oj=cp((p-tb)/Math.min(rr(.06,.14,e+5),1-tb)),
   sr=(.3+.6*cp(Hs/S.H))*ss(S.H*.3,S.H*.6,Hs)*(.9+R(e+6)*.2);
  if(sr>.12)cl+=raceme(xc(S,Hs),Y(S,Hs)+2,sr*(S.main?.95:.9)*(S.big||1),oj,e);
});

 /* 떡잎 : 자라면서 시들어 사라짐 */
 const co=1-ss(.3,.45,p);
 if(co>.02){const y0=171-16,s=.85;h+='<g opacity="'+f1(co)+'">'+gt(100,y0,-150,s,'<path d="'+CO+'" fill="'+mx('#8D6B86','#B4E07A',ss(.1,.25,p))+'"/>')+gt(100,y0,-30,s,'<path d="'+CO+'" fill="'+mx('#7E6A7E','#A5D86B',ss(.1,.25,p))+'"/>')+'</g>'}
 if(p<.17)h+='<g opacity="'+f1(1-ss(.12,.17,p))+'">'+gt(98,151,-25,1.25,husk)+'</g>';

 h+=cl;

 /* 96% 이상 : 공중의 새들이 가지에 깃들임 (눅 13:19) / 마지막(100%) : 멀리서 새가 날아옴 */
 if(p>=.96)h+=MOVE;
 if(p>=.96&&perch.length)h+='<g opacity="'+f1(ss(.96,.975,p))+'">'+perch.map((q,i)=>percher(q[0],q[1]-4,q[2],i?'B':'A')).join('')+'</g>';
 if(r>=tot)h+=gt(168,40,6,.8,'<g class="mstIn"><g class="mstFly"><g transform="scale(-1 1)">'+FBIRD+'</g></g></g>');
 return h}

mustardT.ns=1;
window.TREEFX['겨자나무']=mustardT;
})();

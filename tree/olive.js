/* 감람나무(올리브나무) 그림 - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '감람나무' 와 '올리브나무' 둘 다 (index.html의 TREES 이름 중 어느 쪽이든 동작)
   이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   1~9%: 땅속 단면에서 씨앗이 부풀고 갈라져 뿌리가 내리고, 고리 모양 싹이 흙을 뚫고 올라와
         씨껍질을 벗으며 떡잎이 열림
   10~30%: 곧은 줄기에 좁고 긴 잎이 마주나기로 한 쌍씩 쌓임 (끝은 작은 새잎, 아래는 큰 잎)
   12~30%: 줄기 꼭대기 마디에서 가운데 순과 곁가지가 차례로 나와 잎이 붙고, 아래쪽 잎부터 떨어짐
   26~66%: 곁가지가 큰 갈래 가지가 되고, 그 끝에서 잎 뭉치 11개가 차례로 가지를 뻗고 잔가지·잎을 채움
           (모든 잎·꽃·열매는 가지 위의 점에서 돋음, 방금 돋은 잎은 연두색)
   58~80%: 잎겨드랑이에 크림색 꽃송이 -> 78% 이후 초록 열매가 맺혀 자주·검보라로 익음, 64% 무렵 줄기에 옹이 구멍
   90% 이후: 열매가 하나씩 땅에 떨어짐
   신구약 전체(1189장): 92%부터 밑동 옆에서 어린 올리브나무 셋이 올라와 은빛 잎 머리, 꽃, 열매까지 자람
   신약만·구약만: 100%에서 어린 나무 없이 끝남 (90%까지는 목표와 상관없이 같은 그림) */
(function(){
window.TREEFX=window.TREEFX||{};
const cp=x=>Math.max(0,Math.min(1,x)),ss=(a,b,x)=>{const t=cp((x-a)/(b-a));return t*t*(3-2*t)},f1=n=>{let m=Math.round(n*10);if(m===0)return '0';const g=m<0?'-':'';if(m<0)m=-m;const i=(m/10)|0,d=m-i*10;return g+(i?i:'')+(d?'.'+d:i?'':'0')},
 hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),rgb=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join(''),
 mx=(a,b,t)=>{const A=hx(a),C=hx(b);return rgb(A.map((v,i)=>v+(C[i]-v)*t))},lt=(h,k)=>rgb(hx(h).map(v=>k>=0?v+(255-v)*k:v*(1+k)));
const R=n=>{let t=(n+0x6D2B79F5)|0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296},rr=(a,b,n)=>a+(b-a)*R(n);
const D2R=Math.PI/180;
const SOIL='<ellipse cx="100" cy="177" rx="86" ry="10" fill="#EBDCC5"/><ellipse cx="100" cy="172" rx="66" ry="9" fill="#CBA882"/><ellipse cx="100" cy="169" rx="44" ry="5.5" fill="#BB9269"/>',
 MOUND='<ellipse cx="100" cy="170" rx="20" ry="4.2" fill="#B58C63"/>';
const LF='M0 0C3-2.2 10-2.7 15 0C10 2.7 3 2.2 0 0Z';
/* 잎 색: 그늘 잎, 짙은 잎, 보통 잎, 은빛 잎, 햇빛 받은 잎, 새잎 (시안 2와 같은 색) */
const LC=['#3A5836','#4E7046','#6C8C5E','#9EAF92','#C3CFAE','#BCD68E'];
let ID='',UID=0;
const defs=()=>'<defs>'+LC.map((c,i)=>'<g id="o'+ID+i+'"><path d="'+LF+'" fill="'+c+'" stroke="'+lt(c,-.25)+'" stroke-width=".3"/><path d="M1 0H13.5" stroke="'+lt(c,.3)+'" stroke-width=".35" opacity=".8"/></g>').join('')+'</defs>';
/* 잎 하나를 path 조각으로: 잎자루 끝 (x,y), 잎끝 방향 a(위가 0도), 크기 k */
const leafD=(x,y,a,k)=>{const r=(a-90)*D2R,c=Math.cos(r)*k,s=Math.sin(r)*k,P=(u,v)=>f1(c*u-s*v)+' '+f1(s*u+c*v);
 return 'M'+f1(x)+' '+f1(y)+'q'+P(7.5,-3.4)+' '+P(15,0)+'q'+P(-7.5,3.4)+' '+P(-15,0)+'z'};
const leaf=(x,y,a,k,v)=>'<use xlink:href="#o'+ID+v+'" transform="translate('+f1(x)+' '+f1(y)+') rotate('+Math.round(a-90)+') scale('+f1(k)+')"/>';
const DCOL=[[0,'#8DB04A'],[.25,'#BFCB4E'],[.45,'#B88A46'],[.62,'#9A3E5A'],[.8,'#5A2A55'],[1,'#2A1B33']];
const dcolor=v=>{v=cp(v);for(let i=1;i<DCOL.length;i++)if(v<=DCOL[i][0]){const a=DCOL[i-1],b=DCOL[i];return mx(a[1],b[1],(v-a[0])/(b[0]-a[0]))}return DCOL[5][1]};

/* 시안 2의 잎 뭉치 11개 (수관 중심 기준, 다 자란 크기) */
const CB=[[-50,12,22],[-28,-6,26],[0,-16,28],[28,-6,26],[52,12,22],[-12,10,24],[14,10,24],[-64,26,13],[66,26,13],[-38,22,16],[40,22,16]];
const LIMOF=dx=>dx<-35?0:dx<-4?1:dx<30?2:3;
/* 뭉치마다: 가운데 아래쪽 한 점(마디)에서 잔가지가 사방으로 뻗고, 잔가지 위에 잎이 마주남 (단위 좌표) */
function buildClump(dx,dy,r,sd){
 const hub=[dx,dy+r*.3],tw=[],lv=[],n=Math.max(5,Math.round(r/3.1));
 for(let k=0;k<n;k++){const e=sd+k*31,a0=-160+320*(k+.5)/n+rr(-10,10,e),down=Math.abs(a0)>105,L=r*rr(.7,1.02,e+1)*(down?.55:1);
  const P=[[hub[0],hub[1]]];let a=a0,x=hub[0],y=hub[1];
  for(let j=1;j<=3;j++){a+=(j%2?1:-1)*rr(6,14,e+j)+(a0>0?4:-4);x+=Math.sin(a*D2R)*L/3;y-=Math.cos(a*D2R)*L/3;P.push([x,y])}
  tw.push(P);
  /* 곁잔가지 하나 */
  const m=P[2],sa=a+(R(e+5)<.5?-1:1)*rr(30,45,e+6),sl=L*.42,Q=[[m[0],m[1]],[m[0]+Math.sin(sa*D2R)*sl,m[1]-Math.cos(sa*D2R)*sl]];tw.push(Q);
  /* 잎: 잔가지를 따라 마주나기, 끝에 세 장 */
  [[P,.22],[Q,.25]].forEach(([T,from],w)=>{const seg=[];let tot=0;for(let j=1;j<T.length;j++){const l=Math.hypot(T[j][0]-T[j-1][0],T[j][1]-T[j-1][1]);seg.push(l);tot+=l}
   const pt=f=>{let d=f*tot;for(let j=0;j<seg.length;j++){if(d<=seg[j]||j==seg.length-1){const u=Math.min(1,d/seg[j]),A=T[j],B=T[j+1];return [A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,Math.atan2(B[0]-A[0],-(B[1]-A[1]))/D2R]}d-=seg[j]}};
   const step=(w?7:5.8)/tot;let c=0;
   for(let f=from;f<=1.001;f+=step,c++){const p=pt(Math.min(1,f)),ee=e*7+w*100+c;
    for(const s of [-1,1])lv.push({x:p[0],y:p[1],a:p[2]+s*rr(34,58,ee+(s>0?3:5)),k:rr(.62,1.04,ee+9+s)*(1.08-.28*f),f,th:.55*R(ee+11+s)+.45*f,e:ee*2+(s>0?1:0)})}
   const tp=pt(1);(w?[-14,14]:[-24,0,24]).forEach((da,q)=>lv.push({x:tp[0],y:tp[1],a:tp[2]+da,k:rr(.5,.74,e+q*3+w),f:1,th:.5+.5*R(e+q*5+w),e:e*3+q+w*11}))});
 }
 return {hub,tw,lv,dx,dy,r}}
const CL=CB.map(([dx,dy,r],c)=>buildClump(dx,dy,r,10000+c*977));
/* 꽃·열매 자리: 잔가지 위의 점 (수관 아래쪽 2/3) */
const ANC=[];
CL.forEach((C,c)=>{C.tw.forEach((T,t)=>{if(t%2)return;const e=20000+c*90+t;if(R(e)>.55)return;const f=.45+.45*R(e+1),j=Math.min(T.length-2,Math.floor(f*(T.length-1))),u=f*(T.length-1)-j,A=T[j],B=T[j+1],x=A[0]+(B[0]-A[0])*u,y=A[1]+(B[1]-A[1])*u;
 if(y<-24)return;ANC.push({c,x,y,n:R(e+3)<.35?2:1,o:R(e+4),e})})});

/* 마디마다 꺾이며 뻗는 가지 (시안 2와 같음) */
function path(x,y,a,len,n,sd,curve){const P=[[x,y]];for(let k=0;k<n;k++){a+=curve+(k%2?1:-1)*rr(5,12,sd+k);const r=a*D2R;x+=Math.sin(r)*len/n;y-=Math.cos(r)*len/n;P.push([x,y])}return P}
function tube(P,w0,w1,col,edge){const n=P.length-1,L=[],Q=[];
 for(let k=0;k<=n;k++){const A=P[Math.max(0,k-1)],B=P[Math.min(n,k+1)],a=Math.atan2(B[0]-A[0],-(B[1]-A[1])),w=(w0+(w1-w0)*Math.pow(k/n,.8))/2;
  L.push(f1(P[k][0]-Math.cos(a)*w)+' '+f1(P[k][1]-Math.sin(a)*w));Q.push(f1(P[k][0]+Math.cos(a)*w)+' '+f1(P[k][1]+Math.sin(a)*w))}
 return '<path d="M'+L.join('L')+'L'+Q.reverse().join('L')+'Z" fill="'+col+'"'+(edge?' stroke="'+edge+'" stroke-width=".5" stroke-linejoin="round"':'')+'/>'}

/* 수관 하나 그리기: 가지 끝(start)에서 뭉치 마디까지 가지를 잇고, 마디에서 잔가지·잎 */
function crown(cx,cy,S,dens,start,opt,clumps){
 let br='',twg='',lvA=[[],[],[],[],[],[]],anc=[];const gc=opt.gc==null?1:opt.gc;if(gc<.02)return {br:'',tw:'',lv:''};const ks=.55+.45*S,bark=opt.bark,twc=opt.twig;
 (clumps||CL).forEach((C,c)=>{const [gcC,dC]=opt.cg?opt.cg(c):[gc,dens];if(gcC<.02)return;let H=[cx+C.hub[0]*S,cy+C.hub[1]*S];const s0=start(C,c);
  /* 가지: 시작점에서 마디까지 두 번 꺾여 이어짐 */
  const gb=Math.min(1,gcC/.4),H0=H;H=[s0[0]+(H0[0]-s0[0])*gb,s0[1]+(H0[1]-s0[1])*gb];const mxp=(s0[0]+H[0])/2+(R(c*13+opt.sd)-.5)*6*S,myp=(s0[1]+H[1])/2+(R(c*17+opt.sd)-.5)*4*S;
  br+=tube([s0,[mxp,myp],H],opt.bw*S+.8,.9+.6*S,bark,opt.edge);
  const g2=cp((gcC-.4)/.6);if(g2<.02)return;C.tw.forEach((T,t)=>{const m=g2*(T.length-1);let d='M'+f1(cx+T[0][0]*S)+' '+f1(cy+T[0][1]*S);for(let j=1;j<T.length&&j-1<m;j++){const u=Math.min(1,m-(j-1)),A=T[j-1],B=T[j];d+='L'+f1(cx+(A[0]+(B[0]-A[0])*u)*S)+' '+f1(cy+(A[1]+(B[1]-A[1])*u)*S)}twg+=d});
  C.lv.forEach((L,li)=>{if(L.th>dC||L.f>g2+.02||(opt.skip&&li%opt.skip))return;if(L.l0==null){const ux=C.dx+(L.x-C.hub[0])*.6+C.hub[0]*.4,edge=Math.hypot(L.x-C.hub[0],L.y-C.hub[1])/C.r;L.l0=.4-L.y/70-ux/190+.3*(edge-.5)+(R(L.e)-.5)*.5;L.r2=R(L.e+2);const r=(L.a-90)*D2R;L.c=Math.cos(r);L.s=Math.sin(r)}
   const light=cp(L.l0+(opt.lt||0));let v=light>.78?4:light>.56?3:light>.34?2:light>.14?1:0;if(L.r2<(opt.nw||0)||(dC<.99&&dC-L.th<.07))v=5;
   const k=L.k*ks,c=L.c*k,sn=L.s*k;lvA[v].push('M'+f1(cx+L.x*S)+' '+f1(cy+L.y*S)+'q'+f1(7.5*c+3.4*sn)+' '+f1(7.5*sn-3.4*c)+' '+f1(15*c)+' '+f1(15*sn)+'q'+f1(-7.5*c-3.4*sn)+' '+f1(3.4*c-7.5*sn)+' '+f1(-15*c)+' '+f1(-15*sn)+'z')})});
 return {br,tw:twg?'<path d="'+twg+'" stroke="'+twc+'" stroke-width="'+f1(.45+.5*S)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':'',lv:LC.map((c,v)=>lvA[v].length?'<path d="'+lvA[v].join('')+'" fill="'+c+'" stroke="'+lt(c,-.25)+'" stroke-width=".3"/>':'').join('')}}

/* 어린 가지에 마주난 잎: 끝은 작은 새잎, 잎 뭉치가 생기면 아래부터 떨어짐 */
function youngLeaves(P,i,gi,t0,p){let seg=[],tot=0;for(let j=1;j<P.length;j++){const l=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);seg.push(l);tot+=l}
 const at=d=>{for(let j=0;j<seg.length;j++){if(d<=seg[j]||j==seg.length-1){const u=Math.min(1,d/Math.max(.01,seg[j])),A=P[j],B=P[j+1];return [A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,Math.atan2(B[0]-A[0],-(B[1]-A[1]))/D2R]}d-=seg[j]}};
 let o='';for(let k=0;;k++){const d=2.5+k*3.6;if(d>tot-.8)break;const fall=1-ss(t0+.2+.02*k,t0+.3+.02*k,p);if(fall<.03)continue;
  const pt=at(d),age=ss(.5,8,tot-d),side=(k+i)%2===0;
  for(const s of [-1,1]){const e=900+i*60+k*5+(s>0?2:0),kk=(side?1:.72)*rr(.8,1.2,e)*(.3+.7*age)*.95;o+=leaf(pt[0],pt[1],pt[2]+s*(side?rr(38,52,e+1):rr(12,20,e+1))+s*14*(1-fall),kk*(.6+.4*fall),age<.5?5:(side?2:3))}}
 if(gi<.97){const tp=at(tot);o+=leaf(tp[0],tp[1],tp[2]-12,.32,5)+leaf(tp[0],tp[1],tp[2]+12,.28,5)}
 return o}
/* 땅속 단면과 싹 */
const PIT='M-5 0C-3-2.8 3-2.8 5.4 0C3 2.8-3 2.8-5 0Z',OV='M0 0C2-3 8-3.6 10.5 0C8 3.6 2 3 0 0Z';
const gt=(x,y,a,k,s)=>'<g transform="translate('+f1(x)+' '+f1(y)+') rotate('+a+') scale('+f1(k)+')">'+s+'</g>';
function under(p,sx){sx=sx||'';const o=1-ss(.26,.36,p);if(o<=.02)return '';const u=cp(p/.1),id='u'+ID+sx,W='#F6F0DA';
 let s='<defs><radialGradient id="'+id+'"><stop offset="0" stop-color="#9C7148" stop-opacity=".95"/><stop offset=".65" stop-color="#A47A52" stop-opacity=".7"/><stop offset="1" stop-color="#A47A52" stop-opacity="0"/></radialGradient></defs><g opacity="'+f1(o)+'"><ellipse cx="100" cy="180.5" rx="42" ry="9.8" fill="url(#'+id+')"/>';
 /* 씨앗: 물을 머금어 부풀고(0~2%) 껍질이 갈라짐(2~3%) */
 const sd=1-ss(.17,.3,p),sw=1.45+.28*ss(0,.25,u),cr=ss(.15,.3,u);
 if(sd>.02){s+='<g opacity="'+f1(sd)+'" transform="translate(94 181) scale('+f1(sw*(.75+.25*sd))+')"><path d="'+PIT+'" fill="'+mx('#D9C89E','#E6D6AC',ss(0,.25,u))+'" stroke="#8E7A50" stroke-width=".4"/><path d="M-3.6 -.5C-1-1.3 1.6-1.3 4 -.3M-3.4 .8C-1 1.5 1.6 1.5 3.8 .6" stroke="#B3A073" stroke-width=".3" fill="none"/>';
  if(cr>.02)s+='<path d="M-4.4 .05C-2 '+f1(.5*cr)+' 1 '+f1(-.6*cr)+' 5 0" stroke="#5E4C2E" stroke-width="'+f1(.35+.3*cr)+'" fill="none"/>';s+='</g>'}
 /* 뿌리: 씨앗 끝에서 나와 아래로 (3~6%), 곁뿌리(5~8%), 뿌리털(6~9%), 10% 뒤에도 조금 더 뻗음 */
 const rl=ss(.15,.45,u)+.4*ss(.1,.25,p),rx=x=>x;
 if(rl>.02){const n=12,P=[];for(let k=0;k<=n;k++){const t=k/n*Math.min(1,rl),x=102.6+7*t-2*t*t,y=181+8.6*t*(1.15-.3*t);P.push(f1(x)+' '+f1(Math.min(189.6,y)))}
  s+='<path d="M'+P.join('L')+'" stroke="'+W+'" stroke-width="'+f1(1.2+.5*ss(.1,.25,p))+'" stroke-linecap="round" fill="none"/>'}
 const la=ss(.32,.65,u)+.6*ss(.1,.25,p);
 if(la>.03)s+='<path d="M105.4 184.6Q'+f1(103-3*la)+' '+f1(185.6+.6*la)+' '+f1(103.5-7*la)+' '+f1(186+2.4*la)+'M106.6 187Q'+f1(109+3*la)+' '+f1(187.8)+' '+f1(108+8*la)+' '+f1(188+1.4*la)+'M104 182.6Q'+f1(101-1*la)+' 183 '+f1(100-4*la)+' '+f1(184+1.4*la)+'" stroke="'+W+'" stroke-width=".7" stroke-linecap="round" fill="none"/>';
 const hr=ss(.45,.75,u);if(hr>.05)s+='<path d="M107.6 185.2l1.4-.4M106.8 186.6l-1.3.3M108 188l1.2.2M106 183.4l1.3-.5" stroke="'+W+'" stroke-width=".4" opacity="'+f1(hr)+'"/>';
 /* 싹: 씨앗 위에서 흙 속을 올라감 (4~6%) */
 const up=ss(.26,.42,u);if(up>.02&&p<.1)s+='<path d="M97 177.6V'+f1(177.6-6.6*up)+'" stroke="#E8EFC4" stroke-width="1.3" stroke-linecap="round"/>';
 return s+'</g>'}

function flower(x,y,a,o,i){/* 꽃자루가 가지 위의 점에서 나와 작은 꽃이 모여 핌 */
 const ex=x+Math.sin(a)*5,ey=y-Math.cos(a)*5;let s='',d='';
 for(let k=0;k<6;k++){const t=.3+k*.14,px=x+Math.sin(a)*5*t+(k%2?1:-1)*1.4*Math.cos(a),py=y-Math.cos(a)*5*t+(k%2?1:-1)*1.4*Math.sin(a),r=(o>.35?1.15:.7)*Math.min(1,o*1.5);
  s+='M'+f1(px-r)+' '+f1(py)+'a'+f1(r)+' '+f1(r)+' 0 1 0 '+f1(2*r)+' 0a'+f1(r)+' '+f1(r)+' 0 1 0 '+f1(-2*r)+' 0Z';d+='M'+f1(px-.15)+' '+f1(py)+'h.3'}
 return '<path d="M'+f1(x)+' '+f1(y)+'L'+f1(ex)+' '+f1(ey)+'" stroke="#9CA672" stroke-width=".5"/><path d="'+s+'" fill="'+(o>.35?'#FFF8E0':'#E2E5B4')+'" stroke="#D2C79C" stroke-width=".3"/>'+(o>.35?'<path d="'+d+'" stroke="#E5B22A" stroke-width=".6" stroke-linecap="round"/>':'')}
function olv(x,y,g,v,e){/* 꼭지가 가지 위의 점(x,y)에서 나와 열매가 매달림 */
 const c=dcolor(v),k=g,ox=x+(R(e)-.5)*2.4,oy=y+4.2*k;
 return '<path d="M'+f1(x)+' '+f1(y)+'Q'+f1(ox)+' '+f1(y+.5)+' '+f1(ox)+' '+f1(oy-2.8*k)+'" stroke="#7F8A5C" stroke-width=".5" fill="none"/><ellipse cx="'+f1(ox)+'" cy="'+f1(oy)+'" rx="'+f1(2.3*k)+'" ry="'+f1(3*k)+'" fill="'+c+'" stroke="'+lt(c,-.42)+'" stroke-width=".45" transform="rotate('+Math.round((R(e+1)-.5)*30)+' '+f1(ox)+' '+f1(oy)+')"/><ellipse cx="'+f1(ox-.75*k)+'" cy="'+f1(oy-1.1*k)+'" rx="'+f1(.65*k)+'" ry="'+f1(1*k)+'" fill="#fff" opacity=".55"/>'}

/* 곁줄기 작은 나무의 뭉치 (시안 2의 작은 수관과 같은 배치를 작게) */
const SCL=CB.filter((c,i)=>i<7).map(([dx,dy,r],c)=>buildClump(dx,dy,r,40000+c*577));

function oliveT(T,p,r,tot){ID=String(++UID);p=cp(p);
 const full=tot>=1189,E=full&&p>.9?.1+.9*(p-.9)/.1:.2*ss(.8,1,p);
 let h=defs();
 if(p<.1){const u=cp(p/.1);h+=under(p);let t='';
  /* 흙이 살짝 갈라짐 */
  const ck=ss(.36,.46,u);if(ck>.03)t+='<path d="M93 171.2l2.2-.9M101 171.1l2.6-.7M95.5 172.4l1.2.6" stroke="#8A6542" stroke-width=".6" stroke-linecap="round" opacity="'+f1(ck)+'"/>';
  const H=16*ss(.42,.95,u),hk=1-ss(.62,.76,u),k=ss(.66,.82,u);
  if(H>.4){const y=171-H;
   if(hk>.05){t+='<path d="M97 171V'+f1(y+2*hk)+'Q97 '+f1(y-1)+' '+f1(97+3*hk)+' '+f1(y+1.5*hk)+'" stroke="#CFE9A0" stroke-width="1.7" stroke-linecap="round" fill="none"/>'
     +'<ellipse cx="'+f1(97+3.6*hk)+'" cy="'+f1(y+2.8*hk)+'" rx="1.4" ry="2.4" fill="#9FCB64" transform="rotate(-25 '+f1(97+3.6*hk)+' '+f1(y+2.8*hk)+')"/>'}
   else t+='<path d="M97 171Q97.6 '+f1(171-H/2)+' 98.4 '+f1(y)+'" stroke="#CFE9A0" stroke-width="1.8" stroke-linecap="round" fill="none"/>';
   const cap=1-ss(.7,.8,u),off=ss(.74,.84,u);
   if(cap>.05){const cx=hk>.05?97+3.6*hk:98.4,cy=hk>.05?y+2.8*hk:y-2;t+='<ellipse cx="'+f1(cx)+'" cy="'+f1(cy-.4)+'" rx="1.7" ry="1.8" fill="#D8C69A" stroke="#9A8559" stroke-width=".3" opacity="'+f1(cap)+'"/>';if(hk<=.05)t+='<path d="M98.4 '+f1(y)+'l-.9-3M98.4 '+f1(y)+'l.9-3" stroke="#9FCB64" stroke-width="1.3" stroke-linecap="round"/>'}
   if(off>.05)t+='<ellipse cx="104.5" cy="170.3" rx="1.7" ry="1" fill="#D8C69A" stroke="#9A8559" stroke-width=".3" opacity="'+f1(off)+'" transform="rotate(20 104.5 170.3)"/>';
   const tl=ss(.85,1,u);if(tl>.05)t+=leaf(98.4,y-.5,-32,.55*tl,5)+leaf(98.4,y-.5,32,.53*tl,5);
   if(k>.02)t+=gt(98.4,y,-160+20*(1-k),.95*k,'<path d="'+OV+'" fill="#B4E07A"/>')+gt(98.4,y,-20-20*(1-k),.95*k,'<path d="'+OV+'" fill="#A5D86B"/>')}
  return h+t}
 h+=under(p);
 const q=ss(.15,.75,p),qH=Math.pow(cp((p-.1)/.5),.68),S=.2+.8*Math.pow(cp((p-.13)/.74),.8),dens=1;
 const CT=[.42,.3,.26,.32,.46,.36,.4,.62,.66,.52,.56],LT=[.24,.12,.18,.3],cg=c=>{const t=CT[c];return [ss(t,t+.12,p),.55*ss(t+.04,t+.13,p)+.45*ss(t+.13,t+.42,p)]};
 const bark=mx('#8E8A60','#6E5D4B',ss(.35,.9,p)),bdk=lt(bark,-.4),bli=lt(bark,.22),twc=mx(bark,'#8C8A66',.5);
 const Ht=16+42*qH,fy=171-Ht,ccy=fy-50*S-2,tw=t=>(1.2+7.8*q+2.5*E)*(1+1.1*Math.pow(1-t,3)*q)+(t>.9?(t-.9)*14*q:0);
 let side='',st='',fl='',fr='',fa='';

 /* 곁줄기 (신구약 전체): 시안 2와 같은 자리, 줄기 끝에서 잔가지·잎 */
 if(full)[[-1,.1,40],[1,.3,42],[-1,.55,22]].forEach(([s,t0,L0],i)=>{const g=ss(t0,t0+.35,E);if(g<.03)return;
  const x0=100+s*(i==2?9:13),P=path(x0,170,s*(i==2?28:36),L0*(.35+.65*g),4,40000+i*20,-s*4),T=P[P.length-1];side+=tube(P,(4+2*g),2,bark,bdk);
  const sc=(i==2?.24:.34)*(.4+.6*g),cx=T[0]+s*4,cy=T[1]-6*g-8*sc;
  const C=crown(cx,cy,sc,ss(t0+.02,t0+.45,E),()=>T,{bark,twig:twc,edge:bdk,bw:6,sd:i*7+300,lt:.22,skip:4,nw:1-ss(t0+.2,t0+.5,E),gc:ss(t0+.02,t0+.25,E)},SCL);
  side+=C.br+C.tw+C.lv;
  const fq=ss(t0+.45,t0+.65,E),fo=ss(t0+.3,t0+.42,E)*(1-ss(t0+.5,t0+.6,E));
  SCL.forEach((Cl,k)=>{if(k%2)return;const Tw=Cl.tw[2],pt=Tw[2],x=cx+pt[0]*sc,y=cy+pt[1]*sc;if(fo>.05)fl+=flower(x,y,Math.PI*(.6+.2*(k%3)),fo,k);if(fq>.05)fr+=olv(x,y,fq,.5+.45*fq,40100+i*10+k)})});

 /* 드러난 뿌리 */
 const rt=ss(.4,1,p);[[-1,24],[1,22],[-1,14],[1,16]].forEach(([s,L0],i)=>{const L=L0*rt+(full?20:6)*E;if(L<2)return;const w=(2+1.6*E)*rt,x0=100+s*4;
  st+='<path d="M'+f1(x0)+' '+f1(165+i)+'C'+f1(x0+s*L*.4)+' '+f1(166+i)+' '+f1(x0+s*L*.8)+' 169 '+f1(x0+s*L)+' '+f1(172+i*.5)+'C'+f1(x0+s*L*.5)+' 172 '+f1(x0)+' 171 '+f1(x0)+' 171Z" fill="'+bark+'" stroke="'+bdk+'" stroke-width=".5"/>'});

 /* 갈래 가지 (시안 2와 같음): 여기서 뭉치마다 가지가 이어짐 */
 const lg=ss(.14,.4,p),LM=[[-44,40,-4],[-12,42,1],[22,40,4],[52,34,6]],tips=[];let limbs='',ljv='';
 const wT=tw(1),xT=100+5*Math.sin(4.5)*q;LM.forEach(([a,l,cv],i)=>{const gi=ss(LT[i]-.02,LT[i]+.22,p),P=path(xT+(i-1.5)/1.5*wT*.7,fy+3,a,Math.max(.5,l*(.35+.65*S)*gi),4,50000+i*13,cv*.3);if(gi>.02)ljv+=youngLeaves(P,i,gi,LT[i],p);if(gi>.02)limbs+=tube(P,(1.2+6.3*q+E)*(i==1?.85:1),.9+1.1*q,mx(bark,'#8F9168',.15),bdk);tips.push(gi>.02?P[P.length-1]:[xT,fy+2])});

 /* 몸통 */
 const n=20,Lp=[],Qp=[];for(let k=0;k<=n;k++){const t=k/n,y=171-Ht*t,x=100+5*Math.sin(t*4.2+.3)*q,w=tw(t);Lp.push(f1(x-w)+' '+f1(y));Qp.push(f1(x+w)+' '+f1(y))}
 st+='<path d="M'+Lp.join('L')+'L'+Qp.reverse().join('L')+'Z" fill="'+bark+'" stroke="'+bdk+'" stroke-width=".6"/>';
 const tq=ss(.4,.7,p);if(tq>.03)for(let s=0;s<4;s++){let d='',d2='';for(let k=1;k<n;k++){const t=k/n,y=171-Ht*t,x=100+5*Math.sin(t*4.2+.3)*q,w=tw(t),o=((s-1.5)/2+.25*Math.sin(t*6+s*1.9))*w*.9;
  d+=(d?'L':'M')+f1(x+o)+' '+f1(y);d2+=(d2?'L':'M')+f1(x+o+1)+' '+f1(y)}
  st+='<path d="'+d2+'" stroke="'+bli+'" stroke-width="1.1" fill="none" opacity="'+f1(.55*tq)+'"/><path d="'+d+'" stroke="'+bdk+'" stroke-width=".8" fill="none" opacity="'+f1(.85*tq)+'"/>'}
 const sp=ss(.62,.74,p);if(sp>.03){const hy=171-Ht*.28;st+='<ellipse cx="101" cy="'+f1(hy)+'" rx="'+f1(3.2*sp)+'" ry="'+f1(5.4*sp)+'" fill="#24170F" stroke="'+bli+'" stroke-width=".9"/><ellipse cx="101.6" cy="'+f1(hy+1.4)+'" rx="'+f1(1.5*sp)+'" ry="'+f1(2.8*sp)+'" fill="#0F0805"/>'}

 /* 어린 줄기의 마주난 잎 (싹 ~ 어린 나무, 줄기에 붙어 있다가 떨어짐) */
 let jv='';const sx=d=>100+5*Math.sin((d/Ht)*4.2+.3)*q;
 for(let k=0;k<12;k++){const d=18.5+k*3.8;if(d>Ht-1)break;const fall=1-ss(.28+.018*k,.36+.018*k,p);if(fall<.03)continue;
  const age=ss(d+.5,d+9,Ht),side=k%2===0,w=tw(d/Ht);
  for(const s of [-1,1]){const e=700+k*7+(s>0?3:0),a=s*(side?rr(40,54,e):rr(12,22,e))+s*16*(1-fall),kk=(side?1:.72)*rr(.82,1.18,e+1)*(.3+.7*age)*1.05;
   jv+=leaf(sx(d)+s*w*.7,171-d,a,kk*(.6+.4*fall),age<.55?5:(side?2:3))}}
 if(p<.3){const tx=sx(Ht),ty=171-Ht;jv+=leaf(tx,ty+.4,-10,.34,5)+leaf(tx,ty+.4,12,.3,5)}
 const co=1-ss(.2,.3,p);if(co>.02)jv+='<g opacity="'+f1(co)+'">'+gt(sx(16),155,-160,.95,'<path d="'+OV+'" fill="#B4E07A"/>')+gt(sx(16),155,-20,.95,'<path d="'+OV+'" fill="#A5D86B"/>')+'</g>';

 /* 수관: 뭉치마다 갈래 가지 끝(없으면 줄기 꼭대기)에서 가지가 이어지고 잔가지·잎 */
 const top=[100+5*Math.sin(4.5)*q,fy+2];
 const C=crown(100,ccy,S,dens,(Cl)=>lg>.02?tips[LIMOF(Cl.dx)]:top,{bark:mx(bark,'#8F9168',.2),twig:twc,edge:bdk,bw:3.2,sd:1,nw:0,gc:1,cg});

 /* 꽃 (60~80%) -> 열매 (78~100%) */
 const fo=ss(.58,.66,p)*(1-ss(.8,.86,p)),fq=ss(.78,.86,p),ripe=ss(.82,1,p);
 ANC.forEach((A,i)=>{const x=100+A.x*S,y=ccy+A.y*S,fe=fo,ok=cg(A.c)[0]>.98;if(!ok)return;if(fe>.03)fl+=flower(x,y,Math.PI*(.75+.5*R(A.e+7)),fe,i);if(fq>.05)for(let j=0;j<A.n;j++)fr+=olv(x+j*1.2,y+j*.6,fq,ripe*(.5+.6*A.o)+.04*j,A.e+j)});
 /* 떨어진 열매 */
 [[64,176,.92],[138,175,.95],[118,180,.98],[82,181,.995]].forEach(([x,y,t],j)=>{const g=ss(t,t+.02,p);if(g<.05)return;const c=dcolor(.85+.15*R(j));
  fa+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+f1(2.3*g)+'" ry="'+f1(2.9*g)+'" fill="'+c+'" stroke="'+lt(c,-.4)+'" stroke-width=".4" transform="rotate('+(30+j*40)+' '+x+' '+y+')"/>'});
 const bo=1-ss(.1,.15,p);const above=bo>.02?'<path d="M98 171Q98.2 163 '+f1(sx(16))+' 155" stroke="#BFDC8C" stroke-width="2" fill="none"/>'+gt(sx(16),155,-160,.95,'<path d="'+OV+'" fill="#B4E07A"/>')+gt(sx(16),155,-20,.95,'<path d="'+OV+'" fill="#A5D86B"/>'):'';
 return (h+side+st+limbs+C.br+jv+ljv+C.tw+C.lv+fl+fr+fa)}
/* 땅속 돋보기 창: 씨앗~새싹 때 땅속을 크게 보여 주고, 새싹이 자라면 사라짐 */
function bubble(p,o,above){if(o<.02)return '';const c='c'+ID;
 return '<defs><clipPath id="'+c+'"><circle cx="100" cy="92" r="44"/></clipPath></defs><g opacity="'+f1(o)+'">'
  +'<path d="M93 133L98 170.5L103 133Z" fill="#fff" opacity=".7"/>'
  +'<circle cx="100" cy="92" r="45.5" fill="#fff"/><g clip-path="url(#'+c+')"><rect x="54" y="46" width="92" height="92" fill="#EAF4FA"/>'
  +'<g transform="translate(100 92) scale(2.9) translate(-99.5 -179)"><rect x="80" y="171" width="40" height="26" fill="#C29B70"/><path d="M80 171H120" stroke="#9C7652" stroke-width=".6"/>'
  +'<ellipse cx="88" cy="174" rx="1.2" ry=".7" fill="#A98258"/><ellipse cx="114" cy="186" rx="1.4" ry=".8" fill="#A98258"/><ellipse cx="85" cy="188" rx="1" ry=".6" fill="#A98258"/>'
  +under(Math.min(p,.2),'b')+above+'</g></g><circle cx="100" cy="92" r="44.5" fill="none" stroke="#E2D3BC" stroke-width="1.6"/></g>'}
oliveT.ns=1;
window.TREEFX['감람나무']=oliveT;
window.TREEFX['올리브나무']=oliveT;
})();

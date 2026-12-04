/* 서비스워커: 오프라인에서도 앱이 열리게 하고, 새 버전이 올라오면 바꿔 줌
   방식: "인터넷 먼저" — 연결되면 항상 깃허브의 최신 파일을 받고(받은 것은 저장해 둠),
         연결이 안 되면 저장해 둔 파일로 엽니다. */




/* =====================================================================
   ★★★ [배포 ②] 캐시 이름 — 깃허브에 올릴 때마다 index.html의 VER와 같이 올리세요 ★★★
   - index.html  VER='3.4.0'  →  여기  CACHE='bible-v340'  (점을 빼고 숫자만 붙임)
   - 이 글자가 바뀌어야 휴대폰이 "새 버전이 나왔다"고 알아채고, 옛날 저장본을 지웁니다.
   - sw.js 파일 내용이 한 글자도 안 바뀌면 휴대폰은 업데이트를 확인하지 않습니다.
   ===================================================================== */
const CACHE='bible-v340';
/* ===================== [배포 ②] 끝 ===================== */








/* =====================================================================
   ★★★ [나무 설정 ③] 처음 설치할 때 미리 저장해 둘 파일 목록 (오프라인용) ★★★
   ---------------------------------------------------------------------
   - index.html [나무 설정 ①]에 있는 tree/*.js 파일과 "똑같이" 맞춰 주세요.
       나무 그림 파일 추가 → 여기에도 './tree/영문이름.js', 한 줄 추가
       나무 그림 파일 삭제 → 여기서도 그 줄 삭제
   - 목록에 있는데 실제 파일이 없어도 오류는 나지 않습니다(그 파일만 건너뜀).
   - 표지 그림(cover.jpg)을 바꾸면 index.html의 cover.jpg?v=3 숫자와 아래 숫자를 같이 올리세요.
   - 줄 끝 쉼표(,)를 빠뜨리지 않게 주의하세요.
   ===================================================================== */
const PRE=[
 './',
 './index.html',
 './manifest.json',
 './icon-192.png',
 './icon-512.png',
 './apple-touch-icon.png',
 './cover.jpg?v=3',
 './tree/olive.js',     // 감람나무
 './tree/palm.js',      // 종려나무
 './tree/cedar.js',     // 백향목
 './tree/acacia.js',    // 조각목
 './tree/broom.js',     // 로뎀나무
 './tree/almond.js',    // 아몬드나무
 './tree/mustard.js',   // 겨자나무
 './tree/vine.js',      // 포도나무
 './tree/tamarisk.js',  // 에셀나무
];
/* ===================== [나무 설정 ③] 끝 ===================== */




/* 설치: PRE 목록을 하나씩 받아 저장(없는 파일은 건너뜀) → 바로 새 버전으로 교체 준비 */
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>Promise.all(PRE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));
});

/* 활성화: 이름이 다른(옛 버전) 저장본을 모두 지우고, 열려 있는 화면을 새 서비스워커가 맡음 */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});

/* 요청 처리: 인터넷 먼저 → 실패하면 저장본 → 그것도 없고 "페이지 열기"였다면 index.html
   (그림·스크립트 파일이 없을 때 index.html을 대신 주면 오류가 나므로 페이지 열기에만 대신 줌) */
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})
  .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./index.html').then(x=>x||caches.match('./')):Response.error()))))});

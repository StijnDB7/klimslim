/* Offline support. Keeps a copy of Huiswerk Konijn's own files on this device, so the games open without internet
   after the first visit. Nothing is sent anywhere: only same-origin GET requests are handled, and /api/ is left alone.
   Network first: online you always get the newest version (a push shows up on the next load);
   only when the network fails is the saved copy used. Except the fonts, which never change: cache first, so a page
   never waits for them and never swaps font while you look (if a font file ever changes, give it a new file name). No timeout on purpose: deciding per file would let a slow
   connection mix new files with old ones (a new flash.js with an old share.js), which breaks the page.
   Cloudflare redirects letters.html to /letters, so every page is stored under one key without ".html"
   and without the query (verbind.html?m=name and /verbind share one copy). */
const CACHE='klimslim-sw-1';
const FILES=['./','letters.html','woorden.html','rekenen.html','kleuren.html','tellen.html','telverbind.html','verbind.html','landen.html','uitdaging.html','winkel.html','bewaard.html','hulp.html','over.html','manifest.json',
  'assets/base.css','assets/flash.css','assets/fonts.css',
  'assets/reward.js','assets/rabbit.js','assets/fight.js','assets/snowball.js','assets/demir.js','assets/share.js','assets/saves.js','assets/wortels.js','assets/spelers.js','assets/round.js','assets/help.js',
  'assets/flash-cfg.js','assets/flash.js','assets/uitdaging.js','assets/jacht.js','assets/winkel.js','assets/winkel-data.js','assets/detect.js','assets/woorden-nl.js','assets/dingen.js','assets/kaart.js','assets/bladen.js',
  'voorbeelden/wereldkaart.svg','voorbeelden/landen-west.svg','voorbeelden/landen-europa.svg','voorbeelden/landen-wereld.svg',
  'assets/fonts/andika-400.woff2','assets/fonts/andika-700.woff2','assets/fonts/fredoka.woff2',
  'assets/icon.svg','assets/icon-192.png','assets/icon-512.png','assets/icon-maskable-512.png','assets/apple-touch-icon.png'];

/* one key per file: no query, no ".html", "index.html" is the folder itself */
function key(u){
  const url=new URL(u,self.registration.scope);
  let p=url.pathname;
  if(p.endsWith('/index.html'))p=p.slice(0,-10);else if(p.endsWith('.html'))p=p.slice(0,-5);
  return url.origin+p;
}
/* a redirected response cannot answer a page request, so store a clean copy (only the type: the body is already unpacked) */
async function store(cache,k,res){
  if(!res||!res.ok||res.type!=='basic')return;
  const body=await res.blob();
  await cache.put(k,new Response(body,{status:200,headers:{'content-type':res.headers.get('content-type')||body.type}}));
}

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(cache=>Promise.all(FILES.map(f=>
    fetch(new URL(f,self.registration.scope),{cache:'no-cache'}).then(r=>store(cache,key(r.url||f),r)).catch(()=>{})
  ))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  // only this script's own old caches ('klimslim' was the first name); 'klimslim-delen' belongs to share.js (opened links)
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k==='klimslim'||k.startsWith('klimslim-sw'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  const req=e.request;
  const url=new URL(req.url);
  // only the site's own files: never other sites, never the /api/ of the Worker (shared exercises)
  if(req.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith(new URL('api/',self.registration.scope).pathname))return;
  const k=key(req.url);
  // fonts never change: the saved copy right away (no network wait, no font swap on every page), else the network
  if(url.pathname.includes('/assets/fonts/')){
    e.respondWith(caches.match(k).then(r=>r||fetch(req).then(res=>{const c=res.clone();e.waitUntil(caches.open(CACHE).then(cache=>store(cache,k,c)));return res})));
    return;
  }
  const net=fetch(req);
  // registered first, so it clones the response before the page reads it; it may finish after the answer was given
  e.waitUntil(net.then(res=>{if(!res.ok||res.type!=='basic')return;const c=res.clone();return caches.open(CACHE).then(cache=>store(cache,key(res.url||req.url),c))}).catch(()=>{}));
  const saved=()=>caches.match(k).then(r=>r||(req.mode==='navigate'?caches.match(key('./')):undefined));
  e.respondWith(net.catch(()=>saved().then(r=>r||Response.error())));
});

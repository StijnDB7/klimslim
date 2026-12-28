/* Offline support, and quick pages. Keeps a copy of Huiswerk Konijn's own files on this device, so every page opens at once
   and also without internet after the first visit. Nothing is sent anywhere: only same-origin GET requests are handled, and /api/ is left alone.
   Saved copy first, per set: all FILES of one version are saved together in one cache (a set). A page and its scripts always come from
   the same set, so new files are never mixed with old ones (a new flash.js with an old share.js breaks the page).
   Every time a page opens, check() compares --ver in assets/base.css on the server with the set in use. Is it another version, then the whole new set
   is downloaded in the background, and only when it is complete do the pages opened after that use it. An open page keeps its own set.
   So: ALWAYS bump --ver with a commit, or phones only notice it after a day (DAY: then the set is renewed anyway).
   Files that are not in FILES (example sheets, pictures of over.html and the topic pages) are still network first, with the copy in EXTRA when offline.
   Cloudflare redirects letters.html to /letters, so every page is stored under one key without ".html"
   and without the query (verbind.html?m=name and /verbind share one copy). */
const SET='klimslim-set-';            // + the time it was made: one complete version of the site
const META='klimslim-meta';           // one entry: which set is in use, {name, ver, at, prev}
const EXTRA='klimslim-sw-1';          // the files outside FILES, as they were last seen (before v103: everything)
const DAY=20*3600e3;
const FILES=['./','letters.html','woorden.html','rekenen.html','kleuren.html','tellen.html','telverbind.html','verbind.html','landen.html','planeten.html','pi.html','ontelbaar.html','experiment.html','gekkezinnen.html','hoelanggeleden.html','uitdaging.html','winkel.html','bewaard.html','hulp.html','over.html','huiswerkblad-oefenen.html','lezen-oefenen-1ste-leerjaar.html','rekenen-oefenen-1ste-leerjaar.html','landen-leren.html','manifest.json',
  'assets/base.css','assets/flash.css','assets/gekke.css','assets/ontelbaar.css','assets/fonts.css','assets/pagina.css',
  'assets/reward.js','assets/rabbit.js','assets/fight.js','assets/snowball.js','assets/demir.js','assets/share.js','assets/saves.js','assets/wortels.js','assets/instel.js','assets/spelers.js','assets/round.js','assets/help.js',
  'assets/flash-cfg.js','assets/flash.js','assets/uitdaging.js','assets/jacht.js','assets/winkel.js','assets/winkel-data.js','assets/detect.js','assets/woorden-nl.js','assets/dingen.js','assets/kaart.js','assets/bladen.js','assets/pi-cijfers.js','assets/pi.js','assets/ontelbaar-data.js','assets/ontelbaar-prent.js','assets/ontelbaar.js','assets/gekke-data.js','assets/gekke-prent.js','assets/geleden-data.js','assets/geleden-prent.js','assets/geleden-lijn.js','assets/geleden.js','assets/geleden.css','assets/gekke.js',
  'voorbeelden/wereldkaart.svg','voorbeelden/landen-west.svg','voorbeelden/landen-europa.svg','voorbeelden/landen-wereld.svg','voorbeelden/ruimte-zon.svg','voorbeelden/ruimte-aarde.svg','voorbeelden/ruimte-ver.svg',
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

/* the set in use */
const metaKey=()=>new URL('__set',self.registration.scope).href;
let now=null;
async function current(){
  if(!now)now=await caches.match(metaKey(),{cacheName:META}).then(r=>r?r.json():null).catch(()=>null);
  return now;
}
const fresh=f=>fetch(new URL(f,self.registration.scope),{cache:'no-cache'}); // asks the server, but an unchanged file is not sent again
const verOf=css=>(/--ver:"([^"]*)"/.exec(css)||[])[1]||'';
async function liveVer(){const r=await fresh('assets/base.css');if(!r.ok)throw new Error('no version');return verOf(await r.text())}

/* download a whole new set; it only counts when every file came in and the site did not change meanwhile.
   A file that is gone (404) is left out: the page then asks the network */
async function build(){
  const name=SET+Date.now(),old=await current();
  try{
    const cache=await caches.open(name);
    await Promise.all(FILES.map(async f=>{
      if(f.startsWith('assets/fonts/')){const r=await caches.match(key(f));if(r)return cache.put(key(f),r)} // fonts never change (a new font gets a new name)
      const r=await fresh(f);
      if(r.status===404)return;
      if(!r.ok)throw new Error(f+' '+r.status);
      await store(cache,key(f),r);
    }));
    const css=await cache.match(key('assets/base.css')),ver=css?verOf(await css.text()):'';
    if(ver!==await liveVer())throw new Error('changed meanwhile');
    const next={name,ver,at:Date.now(),prev:old?old.name:''};
    await (await caches.open(META)).put(metaKey(),new Response(JSON.stringify(next),{headers:{'content-type':'application/json'}}));
    now=next;
  }catch(e){await caches.delete(name);throw e}
  // the set before this one stays, for pages that are still open; older ones go
  for(const k of await caches.keys())if(k.startsWith(SET)&&k<now.name&&k!==now.prev)await caches.delete(k);
}
let busy=null;
function check(){
  return busy||(busy=(async()=>{
    const c=await current();
    if(!c||Date.now()-c.at>DAY||await liveVer()!==c.ver)await build();
  })().catch(()=>{}).finally(()=>{busy=null})); // offline or cut off: the set in use stays, the next page tries again
}

self.addEventListener('install',e=>{e.waitUntil(build().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{
  // only this script's own first cache ('klimslim'); 'klimslim-delen' belongs to share.js (opened links)
  e.waitUntil(caches.delete('klimslim').then(()=>self.clients.claim()));
});

/* a video (assets/over/*.mp4, *.webm) is never kept. A player asks for it in pieces (Range), and Safari only plays it when it gets
   a piece back (206); a server that sends the whole file instead is cut to size here. The files are small (under 1 MB) */
async function video(req){
  const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range')||'');
  const res=await fetch(req);
  if(!m||res.status!==200)return res;
  const b=await res.blob(),from=+m[1],to=Math.min(m[2]?+m[2]:b.size-1,b.size-1);
  if(from>to)return new Response(null,{status:416,headers:{'content-range':`bytes */${b.size}`}});
  return new Response(b.slice(from,to+1),{status:206,headers:{'content-type':res.headers.get('content-type')||b.type,'content-range':`bytes ${from}-${to}/${b.size}`,'content-length':String(to-from+1),'accept-ranges':'bytes'}});
}

/* which set an open page came from, so its scripts come from there too */
const pages=new Map();
async function answer(e,k){
  const req=e.request,nav=req.mode==='navigate';
  // a page inside a page (the settings in uitdaging.html) uses the set of the page around it
  let set=(!nav||req.destination==='iframe')&&pages.get(e.clientId);
  if(!set){const c=await current();set=c&&c.name}
  if(nav&&set&&e.resultingClientId){pages.set(e.resultingClientId,set);if(pages.size>40)pages.delete(pages.keys().next().value)}
  const hit=set&&await caches.match(k,{cacheName:set});
  if(hit)return hit;
  try{
    const res=await fetch(req);
    if(res.ok&&res.type==='basic'){const c=res.clone();e.waitUntil(caches.open(EXTRA).then(cache=>store(cache,key(res.url||req.url),c)).catch(()=>{}))}
    return res;
  }catch(err){
    return await caches.match(k)||(nav&&await caches.match(key('./')))||Response.error();
  }
}
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  // only the site's own files: never other sites, never the /api/ of the Worker (shared exercises)
  if(req.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith(new URL('api/',self.registration.scope).pathname))return;
  if(/\.(mp4|webm)$/.test(url.pathname))return e.respondWith(video(req));
  const a=answer(e,key(req.url));
  e.respondWith(a);
  e.waitUntil(a.catch(()=>{}).then(()=>req.mode==='navigate'?check():undefined));
});

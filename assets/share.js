/* Share an exercise with a short link.
   The whole exercise is packed into bytes: "HW", version 1, then a 4-byte length,
   the deflated JSON settings, then the raw picture bytes one after another.
   Delen locks those bytes on this phone (AES-GCM, a fresh random key for every share) and uploads only the locked bytes
   (worker/index.js keeps them 30 days). The link is <page>#d=<id>.<key>: the key sits after the #, which browsers never send,
   so the server cannot open what it stores. Links made before (#h=<the bytes themselves>) still open. */
window.Share=(()=>{
const MAGIC=[72,87,1];          // "HW", version 1: the packed exercise
const LOCK=[75,83,1];           // "KS", version 1: 12-byte IV, then the AES-GCM ciphertext (see worker/index.js)
const API='/api/share';
const TYPES={w:'image/webp',j:'image/jpeg'};

async function pipe(bytes,stream){return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())}
const deflate=b=>pipe(b,new CompressionStream('deflate-raw'));
/* inflating untrusted bytes: stop at MAXMETA, so a small "zip bomb" cannot fill the phone's memory */
const MAXMETA=1<<20;
async function inflate(b){
  const rd=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),parts=[];let n=0;
  for(;;){const {done,value}=await rd.read();if(done)break;n+=value.length;if(n>MAXMETA){rd.cancel().catch(()=>{});throw new Error('kapot')}parts.push(value)}
  const out=new Uint8Array(n);let o=0;for(const p of parts){out.set(p,o);o+=p.length}return out;
}

/* meta: plain JSON object. pics: [{type:'w'|'j', bytes:Uint8Array}] */
async function pack(meta,pics=[]){
  const m=Object.assign({},meta,{p:pics.map(p=>[p.type,p.bytes.length])});
  const js=await deflate(new TextEncoder().encode(JSON.stringify(m)));
  const total=MAGIC.length+4+js.length+pics.reduce((n,p)=>n+p.bytes.length,0);
  const out=new Uint8Array(total);let o=0;
  out.set(MAGIC,o);o+=MAGIC.length;
  new DataView(out.buffer).setUint32(o,js.length);o+=4;
  out.set(js,o);o+=js.length;
  for(const p of pics){out.set(p.bytes,o);o+=p.bytes.length}
  return out;
}
/* Returns {meta, pics:[{url}]} with pictures as blob URLs, or throws. The input is untrusted. */
async function unpack(bytes){
  if(bytes.length<7||bytes[0]!==72||bytes[1]!==87)throw new Error('geen oefening');
  if(bytes[2]!==1)throw new Error('nieuwere versie');
  const n=new DataView(bytes.buffer,bytes.byteOffset).getUint32(3);
  if(7+n>bytes.length)throw new Error('kapot');
  const meta=JSON.parse(new TextDecoder().decode(await inflate(bytes.subarray(7,7+n))));
  if(!meta||typeof meta!=='object')throw new Error('kapot');
  let o=7+n;const pics=[];
  for(const e of Array.isArray(meta.p)?meta.p.slice(0,300):[]){
    const t=TYPES[e&&e[0]],len=e&&e[1];
    if(!t||!Number.isInteger(len)||len<1||o+len>bytes.length)throw new Error('kapot');
    pics.push({url:URL.createObjectURL(new Blob([bytes.subarray(o,o+len)],{type:t}))});o+=len;
  }
  delete meta.p;return {meta,pics};
}

function b64url(bytes){let s='';for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function unb64url(s){const b=atob(s.replace(/-/g,'+').replace(/_/g,'/'));const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}

/* What this page's address carries: {bytes} for an old #h= link, {id,key} for a #d= link, or null. */
function fromHash(){
  let m=/^#h=([A-Za-z0-9_-]+)$/.exec(location.hash);
  if(m){try{return {bytes:unb64url(m[1])}}catch(e){return null}}
  m=/^#d=([A-Za-z0-9]{16})\.([A-Za-z0-9_-]{22})$/.exec(location.hash);
  if(m){try{const key=unb64url(m[2]);return key.length===16?{id:m[1],key}:null}catch(e){return null}}
  return null;
}

/* What went wrong, in words for the parent. Every game shows these, so they live here. */
const WHY={offline:'Delen lukte niet: ben je online?',
  busy:'Even te veel tegelijk gedeeld. Probeer het over een minuutje opnieuw.',
  big:'Te groot om te delen. Haal een paar foto’s weg en probeer opnieuw.',
  full:'Delen lukt vandaag niet meer: alle ouders samen hebben de gratis ruimte voor vandaag opgebruikt. Probeer het morgen opnieuw. Spelen gaat gewoon verder.',
  daily:'Je deelde vandaag al veel oefeningen. Morgen kan het weer. Spelen gaat gewoon verder.'};
const message=e=>WHY[e&&e.message]||'Delen lukte niet. Probeer het nog eens.';

/* Links opened (or shared) on this phone keep their locked bytes here, so opening a link again needs no download.
   Only the locked bytes: the key stays in the link. Gone after DAYS, like on the server. sw.js leaves this cache alone. */
const KEEP='klimslim-delen',DAYS=30;
const keepUrl=id=>location.origin+API+'/'+id;
async function keep(id,bytes){
  try{const c=await caches.open(KEEP);await c.put(keepUrl(id),new Response(bytes,{headers:{'x-saved':String(Date.now())}}))}catch(e){}
}
async function kept(id){
  try{
    const c=await caches.open(KEEP),old=Date.now()-DAYS*864e5;
    for(const rq of await c.keys()){const r=await c.match(rq);if(!r||!(+r.headers.get('x-saved')>old))await c.delete(rq)}
    const r=await c.match(keepUrl(id));return r?new Uint8Array(await r.arrayBuffer()):null;
  }catch(e){return null}
}

/* Lock and upload. Returns {url, days}; throws Error('offline'|'busy'|'daily'|'big'|'full'|'failed'). */
async function upload(bytes,path){
  const raw=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt']);
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes));
  const body=new Uint8Array(LOCK.length+iv.length+ct.length);body.set(LOCK);body.set(iv,LOCK.length);body.set(ct,LOCK.length+iv.length);
  let r;
  try{r=await fetch(API,{method:'POST',headers:{'content-type':'application/octet-stream'},body})}catch(e){throw new Error('offline')}
  const j=await r.json().catch(()=>null);
  if(r.status===429)throw new Error(j&&j.error==='daily'?'daily':'busy');
  if(r.status===413)throw new Error('big');
  if(r.status===503)throw new Error('full');
  if(!r.ok||!j||!/^[A-Za-z0-9]{16}$/.test(j.id))throw new Error('failed');
  await keep(j.id,body);   // opening your own link needs no download
  return {url:location.origin+path+'#d='+j.id+'.'+b64url(raw),days:j.days||30};
}
/* Download (or take from this phone) and unlock a #d= link. Returns the packed bytes; throws Error('gone'|'busy'|'full'|'offline'|'broken'). */
async function download({id,key}){
  let b=await kept(id);
  if(!b){
    let r;
    try{r=await fetch(API+'/'+id,{cache:'no-store'})}catch(e){throw new Error('offline')}
    if(r.status===404)throw new Error('gone');
    if(r.status===429)throw new Error('busy');
    if(r.status===503)throw new Error('full');
    if(!r.ok)throw new Error('offline');
    b=new Uint8Array(await r.arrayBuffer());
    if(b.length>=LOCK.length+12+16&&!LOCK.some((v,i)=>b[i]!==v))await keep(id,b);
  }
  if(b.length<LOCK.length+12+16||LOCK.some((v,i)=>b[i]!==v))throw new Error('broken');
  try{
    const k=await crypto.subtle.importKey('raw',key,'AES-GCM',false,['decrypt']);
    return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(3,15)},k,b.subarray(15)));
  }catch(e){throw new Error('broken')}   // wrong key or changed bytes: AES-GCM refuses
}

/* Picture encoding: WebP where the browser can make it (much smaller), else JPEG on white. */
let webp=null;
function canWebp(){if(webp===null){const c=document.createElement('canvas');c.width=c.height=1;webp=c.toDataURL('image/webp').startsWith('data:image/webp')}return webp}
async function picture(canvas,quality=.85){
  let type='w';
  if(!canWebp()){type='j';const c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(canvas,0,0);canvas=c}
  const blob=await new Promise(r=>canvas.toBlob(r,TYPES[type],quality));
  return {type,bytes:new Uint8Array(await blob.arrayBuffer())};
}

/* The share sheet: one link, sent with the phone's own share menu or copied.
   Without days it is a plain page link (a Demir sheet): nothing was uploaded. */
let sheet;
function dialog(url,days){
  if(!sheet){
    sheet=document.createElement('div');sheet.className='sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-labelledby','shareTitle');
    sheet.innerHTML='<div class="panel"><h2 id="shareTitle">Delen <span class="beta">beta</span></h2><p data-r="info"></p><div class="pills" data-r="btns"></div><p data-r="ok" style="color:var(--yesInk);font-weight:600;min-height:1.2em"></p><button class="done" data-r="close">Sluiten</button></div>';
    sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.dataset.r==='close')sheet.classList.remove('on')});
    addEventListener('keydown',e=>{if(e.key==='Escape')sheet.classList.remove('on')});
    document.body.appendChild(sheet);
  }
  const R=k=>sheet.querySelector(`[data-r=${k}]`);
  R('info').textContent=days?`De link is klaar. Wie hem opent, kan meteen spelen. De oefening staat versleuteld online: alleen wie de link heeft, kan ze openen. Na ${days} dagen wordt ze gewist.`
    :'Wie de link opent, krijgt hetzelfde werkblad en kan meteen spelen.';
  R('ok').textContent='';
  const btns=[];
  if(navigator.share)btns.push(['Deel link',()=>navigator.share({title:'Huiswerk Konijn',url})]);
  btns.push(['Kopieer link',async()=>{await navigator.clipboard.writeText(url);R('ok').textContent='Link gekopieerd.'}]);
  const box=R('btns');box.innerHTML='';
  for(const [t,fn] of btns){const b=document.createElement('button');b.textContent=t;b.onclick=async()=>{try{await fn()}catch(e){if(e&&e.name!=='AbortError')R('ok').textContent='Dat lukte niet. Probeer de andere knop.'}};box.appendChild(b)}
  sheet.classList.add('on');box.firstChild.focus();
}

return {pack,unpack,fromHash,upload,download,picture,dialog,message};
})();

/* Share an exercise without uploading it.
   The whole exercise is packed into bytes: "HW", version 1, then a 4-byte length,
   the deflated JSON settings, then the raw picture bytes one after another.
   As a link those bytes go after the #, which browsers never send to the server.
   As a file (.klimslim) the same bytes are shared through the phone's share menu. */
window.Share=(()=>{
const MAGIC=[72,87,1];          // "HW", version 1
const LINK_SAFE=60000;          // longer links can be cut off by WhatsApp, sms and mail apps
const LINK_MAX=1900000;         // Chrome refuses addresses over 2 MB
const TYPES={w:'image/webp',j:'image/jpeg'};

async function pipe(bytes,stream){return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())}
const deflate=b=>pipe(b,new CompressionStream('deflate-raw'));
const inflate=b=>pipe(b,new DecompressionStream('deflate-raw'));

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
const linkLen=bytes=>location.origin.length+location.pathname.length+3+Math.ceil(bytes.length*4/3);
const link=bytes=>location.origin+location.pathname+'#h='+b64url(bytes);
/* The packed bytes in this page's address, or null. */
function fromHash(){const m=/^#h=([A-Za-z0-9_-]+)$/.exec(location.hash);if(!m)return null;try{return unb64url(m[1])}catch(e){return null}}
async function fromFile(file){return new Uint8Array(await file.arrayBuffer())}

/* Picture encoding: WebP where the browser can make it (much smaller), else JPEG on white. */
let webp=null;
function canWebp(){if(webp===null){const c=document.createElement('canvas');c.width=c.height=1;webp=c.toDataURL('image/webp').startsWith('data:image/webp')}return webp}
async function picture(canvas,quality=.85){
  let type='w';
  if(!canWebp()){type='j';const c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(canvas,0,0);canvas=c}
  const blob=await new Promise(r=>canvas.toBlob(r,TYPES[type],quality));
  return {type,bytes:new Uint8Array(await blob.arrayBuffer())};
}

/* The share sheet */
const kb=n=>n<1e6?Math.max(1,Math.round(n/1000))+' kB':(n/1e6).toFixed(1).replace('.',',')+' MB';
let sheet;
/* opts.fileOnly: offer only the file (a whole photo makes a link that chat apps cut off) */
function dialog(bytes,name,opts={}){
  if(!sheet){
    sheet=document.createElement('div');sheet.className='sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');
    sheet.innerHTML='<div class="panel"><h2>Delen <span class="beta">beta</span></h2><p data-r="info"></p><div class="pills" data-r="btns"></div><p class="warn" data-r="warn"></p><p data-r="ok" style="color:var(--yes);font-weight:600;min-height:1.2em"></p><button class="done" data-r="close">Sluiten</button></div>';
    sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.dataset.r==='close')sheet.classList.remove('on')});
    addEventListener('keydown',e=>{if(e.key==='Escape')sheet.classList.remove('on')});
    document.body.appendChild(sheet);
  }
  const R=k=>sheet.querySelector(`[data-r=${k}]`);
  const url=link(bytes),file=new File([bytes],name+'.klimslim',{type:'application/octet-stream'});
  const tooLong=!!opts.fileOnly||url.length>LINK_MAX;
  R('info').textContent=tooLong?`Er wordt niets geüpload: de oefening zit in het bestand zelf (${kb(bytes.length)}).`
    :`Er wordt niets geüpload: de oefening zit in de link of het bestand zelf. Link ${kb(url.length)}, bestand ${kb(bytes.length)}.`;
  R('warn').textContent=tooLong?'Te groot voor een link. Deel als bestand; de ander opent het in het spel met "Gedeelde oefening openen".'
    :url.length>LINK_SAFE?'Lange link. In de browser werkt hij, maar WhatsApp, sms en mail knippen lange links soms af. Lukt het niet? Deel dan als bestand.':'';
  R('ok').textContent='';
  const btns=[];
  if(!tooLong&&navigator.share)btns.push(['Deel link',()=>navigator.share({url})]);
  if(!tooLong)btns.push(['Kopieer link',async()=>{await navigator.clipboard.writeText(url);R('ok').textContent='Link gekopieerd.'}]);
  if(navigator.canShare&&navigator.canShare({files:[file]}))btns.push(['Deel als bestand',()=>navigator.share({files:[file]})]);
  btns.push(['Bewaar bestand',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}]);
  const box=R('btns');box.innerHTML='';
  for(const [t,fn] of btns){const b=document.createElement('button');b.textContent=t;b.onclick=async()=>{try{await fn()}catch(e){if(e&&e.name!=='AbortError')R('ok').textContent='Dat lukte niet. Probeer een andere knop.'}};box.appendChild(b)}
  sheet.classList.add('on');box.firstChild.focus();
}

return {pack,unpack,fromHash,fromFile,picture,dialog,linkLen,LINK_SAFE};
})();

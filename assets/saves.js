/* Saved exercises and score history. Everything stays on this device (IndexedDB 'klimslim'); nothing is uploaded.
   games: {id, name, kind, created, updated, played, ...} and then one of
          a photo exercise (kind connect | name | hide, verbind.html): keep?:0|1|2|null, photos:[Blob], shapes:[{ph, g, pts, known, cand?, pic?:Blob}], thumb:Blob
            ph is the index in photos, or -1 for a cut-out only exercise (opened from a shared link) that keeps its picture in pic;
          a flash-card exercise (kind letters | words | math | colors | count, assets/flash.js): cfg (that game's settings, as Delen sends them; no photos, no thumb).
   plays: {id, game, name, kind, at, ms, right, wrong, skip, info}
          game is a saved exercise id, 'verbind' for one that was not saved, or 'letters' | 'woorden' | 'rekenen' | 'kleuren' | 'tellen' | 'telverbind' (a round not played from a saved exercise),
          or 'uitdaging' (kind 'uitdaging': a whole challenge, logged once at its end by uitdaging.html; right and wrong are of all its rounds). */
window.Saves=(()=>{
let dbp=null;
function db(){
  if(!dbp)dbp=new Promise((ok,no)=>{
    const r=indexedDB.open('klimslim',1);
    r.onupgradeneeded=()=>{const d=r.result;
      if(!d.objectStoreNames.contains('games'))d.createObjectStore('games',{keyPath:'id'});
      if(!d.objectStoreNames.contains('plays')){const s=d.createObjectStore('plays',{keyPath:'id',autoIncrement:true});s.createIndex('game','game')}};
    r.onsuccess=()=>ok(r.result);r.onerror=()=>{dbp=null;no(r.error)};
  });
  return dbp;
}
/* run fn(store) in one transaction; resolves with the result of the request fn returns, once it is committed */
function tx(store,mode,fn){return db().then(d=>new Promise((ok,no)=>{
  const t=d.transaction(store,mode),s=t.objectStore(store);let out;
  const r=fn(s);if(r)r.onsuccess=()=>{out=r.result};
  t.oncomplete=()=>ok(out);t.onerror=t.onabort=()=>no(t.error);
}))}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* ask the browser not to clear our data when space runs low */
function persist(){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}}

const get=id=>tx('games','readonly',s=>s.get(id));
async function put(g){
  const now=Date.now(),old=g.id?await get(g.id):null;
  g.id=g.id||uid();g.created=old?old.created:now;g.played=old?old.played:0;g.updated=now;
  await tx('games','readwrite',s=>s.put(g));persist();return g.id;
}
const list=async()=>((await tx('games','readonly',s=>s.getAll()))||[]).sort((a,b)=>Math.max(b.played||0,b.updated)-Math.max(a.played||0,a.updated));
async function rename(id,name){const g=await get(id);if(!g)return;g.name=name;await tx('games','readwrite',s=>s.put(g))}
function eachPlay(game,fn){return tx('plays','readwrite',s=>{s.index('game').openCursor(IDBKeyRange.only(game)).onsuccess=e=>{const c=e.target.result;if(c){fn(c);c.continue()}}})}
async function remove(id){await tx('games','readwrite',s=>s.delete(id));await eachPlay(id,c=>c.delete())}

async function addPlay(p){
  p=Object.assign({at:Date.now()},p);
  const id=await tx('plays','readwrite',s=>s.add(p));
  const g=p.game&&await get(p.game);if(g){g.played=p.at;await tx('games','readwrite',s=>s.put(g))}
  persist();return id;
}
/* plays made before the exercise was saved move to it */
const relink=(ids,game,name)=>ids.length?tx('plays','readwrite',s=>{for(const id of ids)s.get(id).onsuccess=e=>{const p=e.target.result;if(p&&p.game==='verbind'){p.game=game;p.name=name;s.put(p)}}}):Promise.resolve();
const plays=async()=>((await tx('plays','readonly',s=>s.getAll()))||[]).sort((a,b)=>b.at-a.at);
const clearPlays=()=>tx('plays','readwrite',s=>s.clear());

/* a little name dialog. Resolves {name, alt} or null when cancelled. */
function ask({title,text='',value='',ok='Bewaren',alt=null}){
  return new Promise(res=>{
    const sh=document.createElement('div');sh.className='sheet on';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');
    sh.innerHTML=`<form class="panel"><h2></h2><p></p>
      <input maxlength="60" enterkeyhint="done" autocomplete="off" aria-label="Naam" style="width:100%;font:600 20px var(--ui);padding:12px 14px;border-radius:14px;border:2px solid var(--line);background:transparent;color:var(--ink);user-select:text">
      <div class="warn"></div><button class="done" type="submit"></button>
      <div class="pills" style="justify-content:center;margin-bottom:0"></div></form>`;
    const f=sh.firstChild,inp=f.querySelector('input'),pills=f.querySelector('.pills');
    f.querySelector('h2').textContent=title;f.querySelector('p').textContent=text;f.querySelector('.done').textContent=ok;inp.value=value;
    const end=v=>{sh.remove();removeEventListener('keydown',key);res(v)};
    const name=()=>{const n=inp.value.trim().replace(/\s+/g,' ');if(!n){f.querySelector('.warn').textContent='Typ een naam';inp.focus()}return n};
    const key=e=>{if(e.key==='Escape')end(null)};addEventListener('keydown',key);
    f.addEventListener('submit',e=>{e.preventDefault();const n=name();if(n)end({name:n,alt:false})});
    const pill=(t,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=fn;pills.appendChild(b)};
    if(alt)pill(alt,()=>{const n=name();if(n)end({name:n,alt:true})});
    pill('Annuleren',()=>end(null));
    sh.addEventListener('click',e=>{if(e.target===sh)end(null)});
    document.body.appendChild(sh);inp.focus();inp.select();
  });
}

/* words for dates and times */
function when(t){
  const d=new Date(t),day=x=>new Date(x).toDateString(),hm=d.toLocaleTimeString('nl-BE',{hour:'2-digit',minute:'2-digit'});
  if(day(t)===day(Date.now()))return 'vandaag '+hm;
  if(day(t)===day(Date.now()-864e5))return 'gisteren '+hm;
  return d.toLocaleDateString('nl-BE',{day:'numeric',month:'short',year:d.getFullYear()===new Date().getFullYear()?undefined:'numeric'})+' '+hm;
}
function dur(ms){const s=Math.max(0,Math.round(ms/1000));return s<60?s+' s':Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}

/* "Terug" (href="./"): when we came from home, go back in history instead of loading home again,
   so the browser shows the page it kept (no reload, no flash, the scene where it was).
   The same block is in help.js and saves.js (bewaard.html loads only saves.js); defaultPrevented stops a double back. */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href="./"]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
  let ref; try { ref = new URL(document.referrer) } catch (x) { return }
  const home = new URL('./', location.href);
  if (ref.origin !== home.origin || ref.pathname !== home.pathname || history.length < 2) return;
  e.preventDefault(); history.back();
});

return {get,put,list,rename,remove,addPlay,relink,plays,clearPlays,ask,when,dur};
})();

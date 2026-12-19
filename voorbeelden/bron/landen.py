# The three maps of the game Landen (landen.html, "Waar ligt Spanje?"), served as voorbeelden/landen-west.svg (level 1),
# voorbeelden/landen-europa.svg (levels 2 to 4, and the review at level 5) and voorbeelden/landen-wereld.svg (level 5), read by assets/kaart.js.
# The land comes from the old Wereldkaart sheet (voorbeelden/bron/wereldkaart.svg, Natural Earth 110m, public domain), like kaart.py:
# the Natural Earth files are not kept in the repo, so the shapes are read back from that sheet (path order = the order of the
# countries in ne_110m_admin_0_countries; the indexes below were checked by hand: bounding box of each path).
# Europe is drawn again in a Lambert conformal conic projection (the usual one for a map of Europe), the world in kaart.py's Miller.
# Crimea is drawn as part of Ukraine (as the UN recognises it), as in vlaggen.py. Left out: the dwarf states (Andorra, Liechtenstein,
# Malta, Monaco, San Marino, Vatican City), which are not in the 110m data anyway.
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/landen.py voorbeelden/bron/wereldkaart.svg voorbeelden
#   To place dots: write to another folder with --debug, which also writes <map>-debug.svg (every dot and line at once, with its
#   tap area, to check by eye); --loose reports broken rules instead of stopping. It prints, per level, the pairs of countries
#   that are never shown together (their dots or lines are too close).
#
# The map format is the one of kaart.py (read that first). Each place here also has lv, the level that brings it in (1 to 5):
# landen.html asks the places of a level, and shows as other dots only places of that level or lower.
# The dots are placed so that the dots of one level fit: two dots that can be shown together are at least GAP apart
# (46 px tap areas on a map 340 px wide, the width the layout is made for), a line never runs under another dot, and two lines
# never cross. Where that cannot be, kaart.js leaves one of the two out of that question (pick). The West-Europa map (level 1)
# must show all its six dots together: the script stops with an error when they do not fit.
import sys,re,json,math
src,out=(sys.argv+['voorbeelden/bron/wereldkaart.svg','voorbeelden'])[1:3]
DEBUG='--debug' in sys.argv

# ---------- the old sheet: equirectangular, x = 57 + (lon + 180) * K, y = 232 + (84 - lat) * K ----------
K0=1640/360
LON=lambda x:(x-57)/K0-180
LAT=lambda y:84-(y-232)/K0
svg=open(src).read()
raw=re.findall(r'<path d="([^"]+)"([^/]*)/>',svg)
def rings(d):
    return [[(LON(float(a)),LAT(float(b))) for a,b in re.findall(r'(-?[\d.]+) (-?[\d.]+)',sub)] for sub in re.findall(r'M[^MZ]+Z?',d)]
def fill(a):m=re.search(r'fill="([^"]+)"',a);return m.group(1) if m else None
CONT={'#f4a259':'nam','#8bc34a':'zam','#a594f0':'eur','#f7d154':'afr','#4fb6a8':'azi','#ec8fc3':'oce','#f4f8fb':'ant'}
# path indexes in the old sheet. Russia is drawn twice there (clipped to Europe and to Asia): the Europe copy (odd index) is the whole shape.
IDX={'fr':[132,133],'be':[225],'nl':[226],'es':[228],'it':[244,245,246],'de':[215],
     'gb':[249,250],'pt':[227],'at':[208],'gr':[217,218],'ch':[223],'tr':[219,220],'lu':[224],
     'ie':[229],'dk':[247,248],'no':[107,108,109,110],'se':[204],'fi':[266],'is':[251],'pl':[207],'cz':[268],'hr':[222],
     'by':[205],'ua':[206,101],'md':[210],'ro':[211],'bg':[216],'hu':[209],'sk':[267],'si':[265],'ba':[294],'rs':[296],'me':[297],
     'xk':[298],'mk':[295],'al':[221],'lt':[212],'lv':[213],'ee':[214],'ru':[i for i in range(75,101) if i%2==1],'cy':[284,285],
     'cn':[241,242],'jp':[270,271,272],'ca':list(range(5,35)),'us':list(range(35,45)),'in':[192],'br':[117],
     'ma':[286],'eg':[287],'za':[113],'mx':[115],'ar':[64,65],'au':[238,239]}
OF={i:c for c,l in IDX.items() for i in l}
SKIP={i for i in range(75,103) if i%2==0}|{102}   # Russia's Asia copies, and Crimea's (101 is Crimea: Ukraine)
shapes=[];lakes=[]   # shapes: (country id or None, continent, list of rings in lon/lat)
for i,(d,a) in enumerate(raw):
    f=fill(a)
    if i>=329:break                       # the old Belgium overlay and Mount Everest
    if 'stroke="#1b6fd8"' in a:continue   # rivers
    if f=='#a9d8f5':lakes.append(rings(d));continue
    if f not in CONT or i in SKIP:continue
    shapes.append((OF.get(i),CONT[f],rings(d)))

# ---------- the places ----------
# id: name, question, level; at (lon, lat): where a line ends (default: the middle of the country's biggest part); dot (lon, lat): where the dot sits
Q=lambda n:f'Waar ligt {n}?'
EU=[
 # level 1: where Belgians go on holiday most
 dict(id='be',name='België',lv=1),dict(id='fr',name='Frankrijk',lv=1),dict(id='nl',name='Nederland',lv=1),
 dict(id='es',name='Spanje',lv=1),dict(id='it',name='Italië',lv=1),dict(id='de',name='Duitsland',lv=1),
 # level 2
 dict(id='gb',name='Verenigd Koninkrijk',q='Waar ligt het Verenigd Koninkrijk?',lv=2),dict(id='pt',name='Portugal',lv=2),
 dict(id='at',name='Oostenrijk',lv=2),dict(id='gr',name='Griekenland',lv=2),dict(id='ch',name='Zwitserland',lv=2),
 dict(id='tr',name='Turkije',lv=2),dict(id='lu',name='Luxemburg',lv=2),
 # level 3
 dict(id='ie',name='Ierland',lv=3),dict(id='dk',name='Denemarken',lv=3),dict(id='no',name='Noorwegen',lv=3),dict(id='se',name='Zweden',lv=3),
 dict(id='fi',name='Finland',lv=3),dict(id='is',name='IJsland',lv=3),dict(id='pl',name='Polen',lv=3),dict(id='cz',name='Tsjechië',lv=3),
 dict(id='hr',name='Kroatië',lv=3),
 # level 4: the other countries of Europe, without the dwarf states
 dict(id='by',name='Wit-Rusland',lv=4),dict(id='ua',name='Oekraïne',lv=4),dict(id='md',name='Moldavië',lv=4),dict(id='ro',name='Roemenië',lv=4),
 dict(id='bg',name='Bulgarije',lv=4),dict(id='hu',name='Hongarije',lv=4),dict(id='sk',name='Slowakije',lv=4),dict(id='si',name='Slovenië',lv=4),
 dict(id='ba',name='Bosnië en Herzegovina',lv=4),dict(id='rs',name='Servië',lv=4),dict(id='me',name='Montenegro',lv=4),dict(id='xk',name='Kosovo',lv=4),
 dict(id='mk',name='Noord-Macedonië',lv=4),dict(id='al',name='Albanië',lv=4),dict(id='lt',name='Litouwen',lv=4),dict(id='lv',name='Letland',lv=4),
 dict(id='ee',name='Estland',lv=4),dict(id='ru',name='Rusland',lv=4),dict(id='cy',name='Cyprus',lv=4),
]
WORLD=[
 dict(id='be',name='België',lv=5),dict(id='cn',name='China',lv=5),dict(id='jp',name='Japan',lv=5),dict(id='ca',name='Canada',lv=5),
 dict(id='in',name='India',lv=5),dict(id='br',name='Brazilië',lv=5),dict(id='us',name='de Verenigde Staten',q='Waar liggen de Verenigde Staten?',lv=5),
 dict(id='ru',name='Rusland',lv=5),dict(id='ma',name='Marokko',lv=5),dict(id='eg',name='Egypte',lv=5),dict(id='za',name='Zuid-Afrika',lv=5),
 dict(id='mx',name='Mexico',lv=5),dict(id='ar',name='Argentinië',lv=5),dict(id='au',name='Australië',lv=5),
]
# where the dots sit (lon, lat), per map, placed by hand (with the debug picture, see --debug). AT: where the line of a dot
# beside its country ends; a dot without AT sits on its own country (no line). Too small to hold a dot: België, Nederland and
# Luxemburg get a dot in the sea on a longer line (so they can be shown together), the other small ones keep their dot on
# the country itself, and kaart.js then leaves out the neighbours it would cover.
WEST_DOT={'nl':(5.64,56.13),'be':(2.28,53.35),'de':(10.34,51.83),'fr':(2.09,47.08),'es':(-3.66,39.53),'it':(12.16,42.77)}
WEST_AT={'nl':(5.7,52.6),'be':(4.69,50.65)}
EU_DOT={
 'be':(-8.9,49.2),'nl':(3.69,57.53),'lu':(-7.8,43.9),'fr':(2.95,45.27),'es':(-0.94,40.6),'it':(14.4,41.8),'de':(10.95,51.52),
 'gb':(-1.84,52.92),'pt':(-8.26,38.81),'at':(16.05,47.22),'gr':(22.04,39.05),'ch':(6.36,40.77),
 'ie':(-14.64,55.34),'dk':(14.79,56.94),'no':(0.94,63.6),'se':(15.81,62.32),'fi':(27.66,64.04),'is':(-18.72,64.85),'pl':(19.91,52.49),
 'cz':(14.38,49.99),'hr':(16.46,45.92),
 'by':(28.44,53.43),'ua':(32.92,49.03),'md':(28.25,47.58),'ro':(24.85,46.1),'bg':(25.46,42.45),'hu':(19.81,47.28),'sk':(18.89,48.85),
 'si':(14.99,46.16),'ba':(17.91,44.21),'rs':(20.89,44.33),'me':(19.17,42.88),'xk':(20.86,42.56),'mk':(21.61,41.59),'al':(19.87,40.61),
 'lt':(24.07,55.32),'lv':(26.27,56.76),'ee':(26.01,58.86),'ru':(39.43,56.34),'cy':(32.93,34.74),
}
EU_AT={'be':(4.62,50.69),'nl':(5.62,52.55),'lu':(5.92,49.67),'ch':(7.47,46.79),'ie':(-7.78,53.21),'dk':(9.03,56.01),'no':(8.4,61.52)}
WORLD_DOT={'be':(-26,61),'jp':(146,23),'in':(72,-6),'ma':(-35,27),'eg':(29,26),'za':(24,-29),'mx':(-110,2),'ar':(-84,-42),'au':(134,-25),
           'cn':(102,30),'ca':(-108,68.5),'us':(-104,41),'br':(-52,-8),'ru':(100,66)}
WORLD_AT={'be':(4.6,50.6),'jp':(139,36.5),'ma':(-6.5,32),'in':(78.5,21),'ar':(-65,-36),'mx':(-101,21)}

# ---------- projections ----------
def lcc(lon0,lat0,p1,p2):
    r=math.radians;f1,f2,f0=r(p1),r(p2),r(lat0)
    n=math.log(math.cos(f1)/math.cos(f2))/math.log(math.tan(math.pi/4+f2/2)/math.tan(math.pi/4+f1/2))
    F=math.cos(f1)*math.tan(math.pi/4+f1/2)**n/n
    rho=lambda f:F/math.tan(math.pi/4+f/2)**n
    r0=rho(f0)
    def P(lon,lat):
        t=n*r(lon-lon0);q=rho(r(lat))
        return q*math.sin(t),-(r0-q*math.cos(t))   # y grows downwards, as in svg
    return P
def miller(lon,lat):
    ym=math.degrees(1.25*math.log(math.tan(math.pi/4+.4*math.radians(max(-81,min(89,lat))))))
    return math.radians(lon),-math.radians(ym)

# ---------- helpers ----------
def clip_lon(ring,hi):   # Sutherland-Hodgman against lon <= hi (keeps far Russia out of the conic maps)
    o=[]
    for i,p in enumerate(ring):
        q=ring[i-1];pin=p[0]<=hi;qin=q[0]<=hi
        if pin!=qin:t=(hi-q[0])/(p[0]-q[0]);o.append((hi,q[1]+t*(p[1]-q[1])))
        if pin:o.append(p)
    return o
def inside(pt,poly):
    x,y=pt;c=False
    for i in range(len(poly)):
        (x1,y1),(x2,y2)=poly[i-1],poly[i]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1:c=not c
    return c
def segd(p,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];L=dx*dx+dy*dy
    t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L)) if L else 0
    return math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
def cross(a,b,c,d):   # do segments ab and cd cross (not just touch at an end)?
    def o(p,q,r):return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
    return o(a,b,c)*o(a,b,d)<0 and o(c,d,a)*o(c,d,b)<0
def area(r):return abs(sum(r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1] for i in range(len(r))))/2
def middle(poly):   # the point inside the polygon farthest from its edge (a grid search: good enough for a dot)
    xs=[p[0] for p in poly];ys=[p[1] for p in poly];best=(-1,None)
    for gx in range(41):
        for gy in range(41):
            p=(min(xs)+(max(xs)-min(xs))*gx/40,min(ys)+(max(ys)-min(ys))*gy/40)
            if not inside(p,poly):continue
            d=min(segd(p,poly[i-1],poly[i]) for i in range(len(poly)))
            if d>best[0]:best=(d,p)
    return best[1],best[0]

HOOK=None   # a tool that places the dots can look at a map before it is checked and drawn
def make(name,P,box,places,DOT,AT,W=1000,lonmax=None,all_fit=False,neutral=True,waves=()):
    # box: lon/lat points the map must hold; the window is their bounding box in the projection
    pts=[P(*p) for p in box];x0=min(p[0] for p in pts);x1=max(p[0] for p in pts);y0=min(p[1] for p in pts);y1=max(p[1] for p in pts)
    k=W/(x1-x0);H=round((y1-y0)*k)
    T=lambda lon,lat:((P(lon,lat)[0]-x0)*k,(P(lon,lat)[1]-y0)*k)
    ids={p['id'] for p in places}
    # the shapes in this window, projected; edges keyed by their lon/lat ends (the shapes share their points exactly)
    land=[];edges={}
    for cid,cont,rs in shapes:
        cid=cid if cid in ids else None
        pr=[]
        for r in rs:
            if lonmax is not None:   # a conic map: only what can be near Europe
                if max(p[1] for p in r)<20 or min(p[0] for p in r)>lonmax:continue
                r=clip_lon(r,lonmax)
            if len(r)<3:continue
            q=[T(*p) for p in r]
            if max(p[0] for p in q)<-20 or min(p[0] for p in q)>W+20 or max(p[1] for p in q)<-20 or min(p[1] for p in q)>H+20:continue
            pr.append((r,q))
        if not pr:continue
        land.append((cid,cont,pr))
        for r,q in pr:
            for a,b in zip(r,r[1:]+r[:1]):
                ka,kb=(round(a[0],3),round(a[1],3)),(round(b[0],3),round(b[1],3))
                if ka==kb:continue
                e=(ka,kb) if ka<kb else (kb,ka);edges.setdefault(e,[]).append(cid or cont+str(id(rs)))
    lk=[]
    for rs in lakes:
        for r in rs:
            if lonmax is not None and (max(p[1] for p in r)<20 or min(p[0] for p in r)>lonmax):continue
            q=[T(*p) for p in r]
            if max(p[0] for p in q)<0 or min(p[0] for p in q)>W or max(p[1] for p in q)<0 or min(p[1] for p in q)>H:continue
            lk.append(q)
    def pd(q):
        o=[];last=None
        for x,y in q:
            v=(round(x),round(y))
            if v!=last:o.append('%d %d'%v);last=v
        return 'M'+'L'.join(o)
    def chain(segs):
        nxt={}
        for a,b in segs:nxt.setdefault(a,[]).append(b);nxt.setdefault(b,[]).append(a)
        used=set();res=[]
        for a,b in segs:
            if (a,b) in used:continue
            used.add((a,b));used.add((b,a));l=[a,b]
            while True:
                c=[n for n in nxt[l[-1]] if (l[-1],n) not in used]
                if not c:break
                used.add((l[-1],c[0]));used.add((c[0],l[-1]));l.append(c[0])
            res.append(l)
        return res
    coast=[e for e,ks in edges.items() if len(ks)==1]
    border=[e for e,ks in edges.items() if len(set(ks))>1]
    lines=lambda segs:''.join(pd([T(*p) for p in l]) for l in chain(segs))
    # neighbours (a shared border) get different tints, so every country stands out
    nb={}
    for e,ks in edges.items():
        s=set(k for k in ks if k in ids)
        for a in s:nb.setdefault(a,set()).update(s-{a})
    tint={}   # DSATUR: the country with the most differently tinted neighbours first
    while len(tint)<len(ids):
        a=max(sorted(ids-set(tint)),key=lambda a:(len({tint[b] for b in nb.get(a,()) if b in tint}),len(nb.get(a,()))))
        used={tint[b] for b in nb.get(a,()) if b in tint};tint[a]=min((t for t in range(9) if t not in used),key=lambda t:(t>3,sum(v==t for v in tint.values()),t))
    assert max(tint.values())<4,tint
    # an id becomes the class k-<id>: it must not be one of kaart.js's own classes (k-lit, k-wrong, ...) or of this map's style
    for p in places:assert p['id'] not in {'lit','wrong','bad','ok','hint','done','dot','dots','name','line','end','ring','land','map','sea','coast','border','lake','wave','c','c2','o'},p['id']
    # the places: at = the middle of the biggest part (or AT), dot = DOT (or at)
    meta=[];geo={}
    for p in places:
        parts=[q for cid,c,pr in land if cid==p['id'] for r,q in pr]
        big=max(parts,key=area)
        i=p['id']
        dot=T(*DOT[i]) if i in DOT else middle(big)[0]
        at=T(*AT[i]) if i in AT else dot
        m=dict(id=p['id'],name=p['name'],q=p.get('q') or Q(p['name']),lv=p['lv'],at=[round(at[0],1),round(at[1],1)],dot=[round(dot[0],1),round(dot[1],1)])
        meta.append(m);geo[p['id']]=parts
    # the rules (in map units; GAP = 46 px on a map REFW px wide)
    REFW,TAP=340,46;GAP=TAP*W/REFW;EDGE=16*W/REFW
    def ok(a,b):
        return (math.dist(a['dot'],b['dot'])>=GAP and segd(b['dot'],a['at'],a['dot'])>=GAP/2 and segd(a['dot'],b['at'],b['dot'])>=GAP/2
                and not cross(a['at'],a['dot'],b['at'],b['dot']))
    if HOOK:return HOOK(name=name,meta=meta,geo=geo,land=land,T=T,W=W,H=H,ok=ok,GAP=GAP,EDGE=EDGE,REFW=REFW)
    bad=[]
    for a in meta:
        x,y=a['dot']
        if not(EDGE<=x<=W-EDGE and EDGE<=y<=H-EDGE):bad.append(f"{a['id']} dot too close to the edge")
        # a dot beside its country: its line must not cross another line... checked in ok(); and a dot on its country must lie inside it
        if a['dot']==a['at'] and not any(inside(a['at'],q) for q in geo[a['id']]):bad.append(f"{a['id']} at is not inside the country")
    if all_fit:
        for i,a in enumerate(meta):
            for b in meta[i+1:]:
                if not ok(a,b):bad.append(f"{a['id']}-{b['id']} do not fit together")
    if bad and '--loose' not in sys.argv:sys.exit(name+':\n'+'\n'.join(bad))
    elif bad:print(name+':\n'+'\n'.join(bad),file=sys.stderr)
    # how many dots a question can get (the same random choice as kaart.js, many times): report per level
    import random
    rnd=random.Random(1)
    rep=[]
    for lv in sorted({m['lv'] for m in meta}):
        pool=[m for m in meta if m['lv']<=lv];mx=6 if lv==1 else 8;low=[]
        for a in [m for m in meta if m['lv']==lv]+([m for m in meta if m['lv']<lv]):
            ns=[]
            for t in range(200):
                got=[a]
                for b in rnd.sample(pool,len(pool)):
                    if len(got)>=mx:break
                    if b is not a and all(ok(b,c) for c in got):got.append(b)
                ns.append(len(got))
            low.append((sum(ns)/len(ns),min(ns),a['id']))
        clash=[f"{a['id']}-{b['id']}" for k_,a in enumerate(meta) for b in meta[k_+1:] if max(a['lv'],b['lv'])==lv and not ok(a,b)]
        low.sort();rep.append(f"  level {lv}: {len(clash)} pairs never shown together: {' '.join(clash)}");rep.append(f"  level {lv}: dots per question, mean {sum(x[0] for x in low)/len(low):.1f}; fewest: "+', '.join(f'{i} {m:.1f} (min {n})' for m,n,i in low[:5]))
    # ---------- drawing ----------
    cid_=name.replace('landen-','')
    o=[f'<svg xmlns="http://www.w3.org/2000/svg" class="k-map" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
'''<style>
.k-map{--k-sea:light-dark(#bfe6f8,#24466f);--k-wave:light-dark(#d9f1fc,#2f5785);--k-coast:light-dark(#4a7a99,#0c1a30);--k-off:light-dark(#ece5d3,#5d5a50);
 --k-nam:light-dark(#f6a85e,#d08a49);--k-zam:light-dark(#9fd067,#7aa94c);--k-eur:light-dark(#c3a5ee,#9d82cc);--k-afr:light-dark(#f8d15a,#cfac42);
 --k-azi:light-dark(#69c6a7,#4fa086);--k-oce:light-dark(#f39bc3,#c97a9f);--k-ant:light-dark(#f8fbfe,#cad8e6);
 --k-dark:light-dark(#5b3a1c,#1b1020);--k-lit:light-dark(#fff07a,#ffe45c)}
.k-map .k-sea{fill:var(--k-sea)}.k-map .k-wave{fill:none;stroke:var(--k-wave);stroke-width:2.2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.k-map .k-land path{stroke:none;transition:fill .2s}
.k-map .k-o{fill:var(--k-off)}
.k-map .c-nam{fill:var(--k-nam)}.k-map .c-zam{fill:var(--k-zam)}.k-map .c-eur{fill:var(--k-eur)}.k-map .c-afr{fill:var(--k-afr)}
.k-map .c-azi{fill:var(--k-azi)}.k-map .c-oce{fill:var(--k-oce)}.k-map .c-ant{fill:var(--k-ant)}
.k-map .k-t0{fill:var(--k-eur)}.k-map .k-t1{fill:light-dark(#aab5f2,#7d8bcb)}.k-map .k-t2{fill:light-dark(#e1cff8,#b69fe0)}.k-map .k-t3{fill:light-dark(#e6abd9,#b884ae)}
.k-map .k-c{fill:color-mix(in srgb,var(--c) 80%,var(--k-dark))}.k-map .k-c.k-c2{fill:color-mix(in srgb,var(--c) 90%,#fff)}
.k-map .k-lake{fill:var(--k-sea);pointer-events:none}
.k-map .k-coast{fill:none;stroke:var(--k-coast);stroke-width:1.1;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
.k-map .k-border{fill:none;stroke:color-mix(in srgb,var(--k-coast) 75%,transparent);stroke-width:.9;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
.k-map .k-land .k-lit{fill:var(--k-lit)!important}
</style>''',
f'<defs><clipPath id="k-clip-{cid_}"><rect width="{W}" height="{H}"/></clipPath></defs>',
f'<g clip-path="url(#k-clip-{cid_})">',f'<rect class="k-sea" width="{W}" height="{H}"/>']
    for lon,lat in waves:
        x,y=T(lon,lat);o.append(f'<path class="k-wave" d="M{x-14:.0f} {y:.0f}q7 -6 14 0t14 0"/>')
    o.append('<g class="k-land">')
    world=not neutral
    for cid,cont,pr in land:
        d=''.join(pd(q)+'Z' for r,q in pr)
        if cid and world:cls=f'k-c{" k-c2" if cid=="ca" else ""} c-{cont} k-{cid}';st=f' style="--c:var(--k-{cont})"'
        elif cid:cls=f'k-t{tint[cid]} k-{cid}';st=''
        elif world:cls=f'c-{cont}';st=''
        else:cls='k-o';st=''
        o.append(f'<path class="{cls}"{st} d="{d}"/>')
    o.append('</g>')
    for q in lk:o.append(f'<path class="k-lake" d="{pd(q)}Z"/>')
    o.append(f'<path class="k-border" d="{lines(border)}"/>')
    o.append(f'<path class="k-coast" d="{lines(coast)}"/>')
    o.append('</g>')
    o.append('<g id="k-lines"></g>')
    o.append('<metadata id="k-places">'+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+'</metadata>')
    o.append('</svg>')
    text='\n'.join(o)
    open(f'{out}/{name}.svg','w').write(text)
    print(f'{name}.svg: {W}x{H}, {len(text)//1024} kB, gap {GAP:.0f}');print('\n'.join(rep))
    if DEBUG:   # every dot and line at once, with its tap area at REFW px, to check by eye
        g=['<g>']
        for m in meta:
            if m['dot']!=m['at']:g.append(f'<line x1="{m["at"][0]}" y1="{m["at"][1]}" x2="{m["dot"][0]}" y2="{m["dot"][1]}" stroke="#1d2b3a" stroke-width="3"/>')
        for m in meta:
            x,y=m['dot'];col=['','#e33','#e90','#3a3','#36c','#a3c'][m['lv']]
            g.append(f'<circle cx="{x}" cy="{y}" r="{GAP/2:.1f}" fill="{col}" fill-opacity=".18" stroke="{col}"/><circle cx="{x}" cy="{y}" r="{13*W/REFW:.1f}" fill="#fff" stroke="#1d2b3a" stroke-width="4"/>'
                     f'<text x="{x}" y="{y+8}" font-size="22" text-anchor="middle" font-family="sans-serif">{m["id"]}</text>')
        g.append('</g>')
        open(f'{out}/{name}-debug.svg','w').write(text.replace('<g id="k-lines"></g>','\n'.join(g)))

MAPS={
 'landen-west':dict(P=lcc(4,46,40,52),box=[(-9.6,51.2),(-9.6,36.0),(18.6,40.0),(16,57.0),(4,57.0),(3,36.0)],places=EU[:6],DOT=WEST_DOT,AT=WEST_AT,
   lonmax=60,all_fit=True,waves=[(-7,46),(-12,38.5),(5,39)]),
 'landen-europa':dict(P=lcc(12,52,40,62),box=[(-24.5,66.6),(-10,36),(-6,35.7),(22,34.8),(26,34.9),(35.5,34.5),(41,45),(28,71.2),(-14,63.5)],places=EU,DOT=EU_DOT,AT=EU_AT,
   lonmax=75,waves=[(-20,45),(-28,56),(-12,62),(-16,40),(4,71),(36,32),(-3,58.5)]),
 'landen-wereld':dict(P=miller,box=[(-128,78),(160,-56)],places=WORLD,DOT=WORLD_DOT,AT=WORLD_AT,neutral=False,
   waves=[(-150,10),(-140,-20),(-35,15),(-25,-30),(75,-30),(-165,45),(160,-50),(-45,-55),(65,-55)]),
}
if __name__=='__main__':
    for k,v in MAPS.items():make(k,**v)

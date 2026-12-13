# Demir sheet "vlaggen" (Aanwijzen): a map of Europe; a flag shows at the top and the child taps its country on the map.
# Map data: Natural Earth (naturalearthdata.com), public domain: ne_110m_admin_0_countries (or ne_50m, finer) as GeoJSON
# (github.com/nvkelso/natural-earth-vector, folder geojson). The data is not kept here. Countries are found by ADM0_A3.
# The first version was made from the 110m outlines already drawn in wereldkaart.svg (the same Natural Earth data).
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/vlaggen.py <countries.geojson> voorbeelden/bron voorbeelden
# writes bron/vlaggen.svg, voorbeelden/vlaggen.json (the countries to tap, 0..1 on the page, read by verbind.html)
# and voorbeelden/vlaggen/<code>.svg (the flags, drawn here as simple shapes). Then render.js (see sheets.py):
#   node voorbeelden/bron/render.js <playwright> voorbeelden/bron/vlaggen.svg voorbeelden/vlaggen.jpg
#   node voorbeelden/bron/render.js <playwright> voorbeelden/bron/vlaggen.svg voorbeelden/vlaggen-klein.jpg 300
# Left out on purpose: the very small countries (Luxembourg, Liechtenstein, Monaco, Andorra, San Marino, Malta, Vatican City),
# Iceland (it would make the map much smaller), Kosovo, Turkey and Cyprus. They are drawn as land, not as targets.
# Crimea is drawn as part of Ukraine (as the UN recognises it).
import sys,json,math,os
src,bron,site=sys.argv[1],sys.argv[2],sys.argv[3]
F='font-family="Andika, Fredoka, sans-serif"';O='#1d2b3a'

# ---- the flags: viewBox 300x200 (Switzerland 200x200). Simple shapes, drawn by us ----
def h(*c):  # horizontal stripes, equal
    n=len(c);return ''.join(f'<rect y="{200*i/n:.2f}" width="300" height="{200/n+.5:.2f}" fill="{x}"/>' for i,x in enumerate(c))
def v(*c):  # vertical stripes, equal
    n=len(c);return ''.join(f'<rect x="{300*i/n:.2f}" width="{300/n+.5:.2f}" height="200" fill="{x}"/>' for i,x in enumerate(c))
def nordic(bg,fg,inner=None):
    s=f'<rect width="300" height="200" fill="{bg}"/><rect x="80" width="50" height="200" fill="{fg}"/><rect y="75" width="300" height="50" fill="{fg}"/>'
    if inner:s+=f'<rect x="92" width="26" height="200" fill="{inner}"/><rect y="87" width="300" height="26" fill="{inner}"/>'
    return s
def eagle(c,cx=150,cy=100,k=1):  # a simple two-headed eagle: wings, body, two heads, tail
    t=lambda pts:' '.join(f'{cx+x*k:.1f},{cy+y*k:.1f}' for x,y in pts)
    return (f'<g fill="{c}"><polygon points="{t([(-8,-28),(-60,-46),(-70,-20),(-56,-24),(-66,0),(-48,-6),(-54,18),(-10,8)])}"/>'
            f'<polygon points="{t([(8,-28),(60,-46),(70,-20),(56,-24),(66,0),(48,-6),(54,18),(10,8)])}"/>'
            f'<ellipse cx="{cx}" cy="{cy+k*0}" rx="{14*k}" ry="{30*k}"/>'
            f'<circle cx="{cx-14*k:.1f}" cy="{cy-40*k:.1f}" r="{9*k}"/><circle cx="{cx+14*k:.1f}" cy="{cy-40*k:.1f}" r="{9*k}"/>'
            f'<polygon points="{t([(-23,-42),(-34,-38),(-22,-36)])}"/><polygon points="{t([(23,-42),(34,-38),(22,-36)])}"/>'
            f'<polygon points="{t([(-12,26),(-22,52),(0,44),(22,52),(12,26)])}"/></g>')
def shield(x,y,w,hh):return f'M{x} {y} H{x+w} V{y+hh*.55} Q{x+w} {y+hh} {x+w/2} {y+hh} Q{x} {y+hh} {x} {y+hh*.55} Z'
uk=('<rect width="300" height="200" fill="#012169"/><path d="M0 0L300 200M300 0L0 200" stroke="#fff" stroke-width="40"/>'
    '<path d="M0 0L300 200M300 0L0 200" stroke="#c8102e" stroke-width="13"/><path d="M150 0V200M0 100H300" stroke="#fff" stroke-width="60"/>'
    '<path d="M150 0V200M0 100H300" stroke="#c8102e" stroke-width="34"/>')
checks=''.join(f'<rect x="{128+i*9}" y="{72+j*9}" width="9" height="9" fill="{"#ff0000" if (i+j)%2==0 else "#fff"}"/>' for i in range(5) for j in range(7))
FLAGS={
 'IRL':v('#169b62','#fff','#ff883e'),'GBR':uk,'FRA':v('#0055a4','#fff','#ef4135'),'BEL':v('#1d1d1b','#fdda24','#ef3340'),
 'NLD':h('#ae1c28','#fff','#21468b'),'DEU':h('#1d1d1b','#dd0000','#ffce00'),'AUT':h('#c8102e','#fff','#c8102e'),'ITA':v('#009246','#fff','#ce2b37'),
 'DNK':nordic('#c8102e','#fff'),'NOR':nordic('#ba0c2f','#fff','#00205b'),'SWE':nordic('#006aa7','#fecc00'),'FIN':nordic('#fff','#002f6c'),
 'EST':h('#0072ce','#1d1d1b','#fff'),'LTU':h('#fdb913','#006a44','#c1272d'),'POL':h('#fff','#dc143c'),'HUN':h('#ce2939','#fff','#477050'),
 'BGR':h('#fff','#00966e','#d62612'),'ROU':v('#002b7f','#fcd116','#ce1126'),'UKR':h('#0057b7','#ffd700'),'RUS':h('#fff','#0039a6','#d52b1e'),
 'SRB':h('#c6363c','#0c4076','#fff'),
 'LVA':'<rect width="300" height="200" fill="#9e3039"/><rect y="80" width="300" height="40" fill="#fff"/>',
 'CZE':h('#fff','#d7141a')+'<polygon points="0,0 150,100 0,200" fill="#11457e"/>',
 'CHE':'<rect width="200" height="200" fill="#da291c"/><rect x="85" y="40" width="30" height="120" fill="#fff"/><rect x="40" y="85" width="120" height="30" fill="#fff"/>',
 'GRC':''.join(f'<rect y="{i*200/9:.2f}" width="300" height="{200/9+.5:.2f}" fill="{"#0d5eaf" if i%2==0 else "#fff"}"/>' for i in range(9))
       +'<rect width="111" height="111" fill="#0d5eaf"/><rect x="44.4" width="22.2" height="111" fill="#fff"/><rect y="44.4" width="111" height="22.2" fill="#fff"/>',
 'PRT':'<rect width="300" height="200" fill="#ff0000"/><rect width="120" height="200" fill="#006600"/>'
       '<circle cx="120" cy="100" r="44" fill="none" stroke="#ffe000" stroke-width="10"/>'
       f'<path d="{shield(97,72,46,56)}" fill="#fff" stroke="#ff0000" stroke-width="7"/><circle cx="120" cy="96" r="7" fill="#003399"/>',
 'ESP':'<rect width="300" height="200" fill="#c60b1e"/><rect y="50" width="300" height="100" fill="#ffc400"/>'
       f'<path d="{shield(78,72,40,52)}" fill="#c60b1e" stroke="#9b6b1b" stroke-width="3"/><rect x="98" y="72" width="20" height="26" fill="#ffc400"/>'
       '<path d="M80 70 L84 58 L92 64 L98 54 L104 64 L112 58 L116 70 Z" fill="#ad1519" stroke="#9b6b1b" stroke-width="2"/>',
 'SVK':h('#fff','#0b4ea2','#ee1c25')+f'<path d="{shield(70,48,72,96)}" fill="#ee1c25" stroke="#fff" stroke-width="6"/>'
       '<rect x="102" y="58" width="8" height="58" fill="#fff"/><rect x="88" y="70" width="36" height="7" fill="#fff"/><rect x="84" y="86" width="44" height="7" fill="#fff"/>'
       '<path d="M76 128 Q90 108 106 120 Q122 108 136 128 Q122 140 106 141 Q90 140 76 128Z" fill="#0b4ea2"/>',
 'SVN':h('#fff','#005da4','#ed1c24')+f'<path d="{shield(54,30,52,62)}" fill="#005da4" stroke="#ed1c24" stroke-width="4"/>'
       '<path d="M60 74 L70 62 L76 68 L80 52 L86 66 L92 60 L100 74 Z" fill="#fff"/>',
 'HRV':h('#ff0000','#fff','#171796')+f'<clipPath id="hr"><path d="{shield(128,72,45,58)}"/></clipPath><g clip-path="url(#hr)">{checks}</g>'
       f'<path d="{shield(128,72,45,58)}" fill="none" stroke="#171796" stroke-width="2"/>',
 'BIH':'<rect width="300" height="200" fill="#002395"/><polygon points="78,0 222,0 222,200" fill="#fecb00"/>'
       +''.join('<polygon points="'+' '.join(f'{56+144*i/8+11*math.sin(j*math.pi*4/5):.1f},{200*i/8-11*math.cos(j*math.pi*4/5):.1f}' for j in range(5))+'" fill="#fff"/>' for i in range(9)),
 'MKD':'<rect width="300" height="200" fill="#d20000"/>'+''.join(f'<polygon points="150,100 {a} {b}" fill="#ffe600"/>' for a,b in
       [('0,0','42,0'),('300,0','258,0'),('0,200','42,200'),('300,200','258,200'),('0,80','0,120'),('300,80','300,120'),('132,0','168,0'),('132,200','168,200')])
       +'<circle cx="150" cy="100" r="34" fill="#d20000"/><circle cx="150" cy="100" r="27" fill="#ffe600"/>',
 'ALB':'<rect width="300" height="200" fill="#e41e20"/>'+eagle('#1d1d1b',150,104,1.25),
 'MNE':'<rect width="300" height="200" fill="#c40308"/><rect x="6" y="6" width="288" height="188" fill="none" stroke="#d3ae3b" stroke-width="12"/>'+eagle('#d3ae3b',150,104,.95),
 'MDA':v('#0046ae','#ffd200','#cc092f')+eagle('#8b5a2b',150,96,.62)+f'<path d="{shield(138,92,24,30)}" fill="#cc092f" stroke="#ffd200" stroke-width="2"/>',
 'BLR':'<rect width="300" height="200" fill="#c8313e"/><rect y="133" width="300" height="67" fill="#4aa657"/><rect width="34" height="200" fill="#fff"/>'
       +''.join(f'<polygon points="17,{y-12} 29,{y} 17,{y+12} 5,{y}" fill="#c8313e"/>' for y in range(16,200,28)),
}
CODE={'IRL':'ie','GBR':'gb','PRT':'pt','ESP':'es','FRA':'fr','BEL':'be','NLD':'nl','DEU':'de','CHE':'ch','AUT':'at','ITA':'it','DNK':'dk','NOR':'no',
 'SWE':'se','FIN':'fi','EST':'ee','LVA':'lv','LTU':'lt','POL':'pl','CZE':'cz','SVK':'sk','HUN':'hu','SVN':'si','HRV':'hr','BIH':'ba','SRB':'rs',
 'MNE':'me','MKD':'mk','ALB':'al','GRC':'gr','BGR':'bg','ROU':'ro','MDA':'md','UKR':'ua','BLR':'by','RUS':'ru'}
os.makedirs(site+'/vlaggen',exist_ok=True)
for a3,body in FLAGS.items():
    w=200 if a3=='CHE' else 300
    open(f'{site}/vlaggen/{CODE[a3]}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="200" viewBox="0 0 {w} 200">{body}'
        f'<rect x="1" y="1" width="{w-2}" height="198" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2"/></svg>')

# ---- the map ----
LON0,LON1,LAT0,LAT1=-11,41,71.6,34.3;C=math.cos(math.radians(50))
W=1240;MX,MY=40,132;MW=W-2*MX;K=MW/((LON1-LON0)*C);MH=(LAT0-LAT1)*K;H=round(MY+MH+70)
X=lambda lon:MX+(lon-LON0)*C*K
Y=lambda lat:MY+(LAT0-lat)*K
def polys(g):return g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
land={}  # ADM0_A3 -> list of polygons (rings of page points)
for f in json.load(open(src))['features']:
    a3=f['properties'].get('ADM0_A3','') or ''
    for poly in polys(f['geometry']):
        lon=sum(x for x,_ in poly[0])/len(poly[0]);lat=sum(y for _,y in poly[0])/len(poly[0])
        if a3 in ('','RUS') and 32.4<lon<36.8 and 44.2<lat<46.4:a3x='UKR'   # Crimea
        else:a3x=a3
        if max(x for x,_ in poly[0])<LON0-8 or min(x for x,_ in poly[0])>LON1+8 or max(y for _,y in poly[0])<LAT1-6 or min(y for _,y in poly[0])>LAT0+4:continue
        land.setdefault(a3x,[]).append([[(X(x),Y(y)) for x,y in r] for r in poly])
targets=[a for a in CODE if a in land]
# neighbours (shared or close points) get different soft colours
PAL=['#f6c28b','#a8d58b','#c3b5f4','#f7de7a','#8fd0c6','#f2b0c9']
def near(a,b):
    pa=[p for poly in land[a] for p in poly[0][::2]];pb=[p for poly in land[b] for p in poly[0][::2]]
    ba=(min(x for x,_ in pa),min(y for _,y in pa),max(x for x,_ in pa),max(y for _,y in pa))
    pb=[p for p in pb if ba[0]-12<p[0]<ba[2]+12 and ba[1]-12<p[1]<ba[3]+12]
    return any(abs(x-u)+abs(y-w)<12 for x,y in pa for u,w in pb)
col={}
for a in sorted(targets,key=lambda a:-sum(len(p[0]) for p in land[a])):
    used={col[b] for b in col if near(a,b)}
    col[a]=next(c for c in PAL if c not in used)
ring=lambda r:'M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in r)+'Z'
o=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',f'<rect width="{W}" height="{H}" fill="#fffdf8"/>',
   f'<text x="{W/2}" y="76" text-anchor="middle" {F} font-size="56" font-weight="bold" fill="{O}">Vlaggen van Europa</text>',
   f'<text x="{W/2}" y="114" text-anchor="middle" {F} font-size="28" fill="#5a6b7d">Waar hoort deze vlag?</text>',
   f'<defs><clipPath id="map"><rect x="{MX}" y="{MY}" width="{MW}" height="{MH:.0f}" rx="30"/></clipPath></defs>',
   f'<g clip-path="url(#map)"><rect x="{MX}" y="{MY}" width="{MW}" height="{MH:.0f}" fill="#bfe3f8"/>']
for a,ps in land.items():
    if a in targets:continue
    for p in ps:o.append(f'<path d="{"".join(ring(r) for r in p)}" fill="#e6e0d2" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>')
for a in targets:
    for p in land[a]:o.append(f'<path d="{"".join(ring(r) for r in p)}" fill="{col[a]}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>')
for p in land.get('BEL',[]):o.append(f'<path d="{ring(p[0])}" fill="none" stroke="{O}" stroke-width="3" stroke-linejoin="round"/>')  # België, easy to find
o.append('</g>')
o.append(f'<rect x="{MX}" y="{MY}" width="{MW}" height="{MH:.0f}" rx="30" fill="none" stroke="{O}" stroke-width="6"/>')
o.append(f'<g transform="translate(90 {H-30}) scale(2.4)">'
  '<ellipse cx="-10" cy="-10" rx="7.5" ry="6" fill="#a8432b"/><circle cx="-2.4" cy="-9.4" r="1.8" fill="#8a3420"/><ellipse cx="2.4" cy="-10.4" rx="4.6" ry="3.8" fill="#a8432b"/>'
  '<g stroke="#5a2416" stroke-width="1.5" stroke-linecap="round"><line x1="-2" y1="-8" x2="-6" y2="0"/><line x1="2" y1="-8" x2="1" y2="0"/><line x1="5" y1="-8" x2="8" y2="0"/></g>'
  '<g fill="none" stroke="#5a2416" stroke-width="1.2" stroke-linecap="round"><path d="M9,-20 Q7,-26 3,-28"/><path d="M12,-20 Q14,-27 18,-28"/></g>'
  '<circle cx="11" cy="-15" r="6.4" fill="#b84d31"/><circle cx="13" cy="-16.6" r="2.5" fill="#fff"/><circle cx="13.7" cy="-16.4" r="1.4" fill="#1d2b3a"/>'
  '<path d="M13.4,-12.6 Q15.4,-11.2 16.8,-13" fill="none" stroke="#1d2b3a" stroke-width="1" stroke-linecap="round"/></g>')
o.append(f'<text x="{W/2}" y="{H-22}" text-anchor="middle" {F} font-size="22" fill="#9aa3ad">KlimSlim · Demir · kaart: Natural Earth (vrij te gebruiken)</text></svg>')
open(bron+'/vlaggen.svg','w').write('\n'.join(o))

# ---- the targets: each country's outer rings, cut to the map, simplified, as 0..1 on the page ----
def clip(r):  # Sutherland-Hodgman against the map rectangle
    for edge in range(4):
        out=[]
        def ins(p):return [p[0]>=MX,p[0]<=MX+MW,p[1]>=MY,p[1]<=MY+MH][edge]
        def cut(p,q):
            if edge<2:x=MX if edge==0 else MX+MW;t=(x-p[0])/(q[0]-p[0]);return (x,p[1]+t*(q[1]-p[1]))
            y=MY if edge==2 else MY+MH;t=(y-p[1])/(q[1]-p[1]);return (p[0]+t*(q[0]-p[0]),y)
        for i in range(len(r)):
            p,q=r[i-1],r[i]
            if ins(q):
                if not ins(p):out.append(cut(p,q))
                out.append(q)
            elif ins(p):out.append(cut(p,q))
        r=out
        if not r:break
    return r
def dp(pts,eps):
    if len(pts)<3:return pts
    a,b=pts[0],pts[-1];dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy) or 1
    d=[abs(dy*(p[0]-a[0])-dx*(p[1]-a[1]))/L for p in pts[1:-1]];i=max(range(len(d)),key=d.__getitem__) if d else 0
    if d and d[i]>eps:return dp(pts[:i+2],eps)[:-1]+dp(pts[i+1:],eps)
    return [a,b]
area=lambda r:abs(sum(r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1] for i in range(len(r))))/2
S=[]
for a in targets:
    rings=[]
    for p in land[a]:
        r=clip(p[0])
        if len(r)<3 or area(r)<150:continue   # tiny islands: drawn, not a target
        k=max(range(len(r)),key=lambda i:math.hypot(r[i][0]-r[0][0],r[i][1]-r[0][1]))   # a closed ring: simplify the two halves
        r=dp(r[:k+1],1.6)[:-1]+dp(r[k:]+[r[0]],1.6)[:-1]
        if len(r)>=3:rings.append((area(r),[v for x,y in r for v in (round(x/W,4),round(y/H,4))]))
    rings.sort(key=lambda t:-t[0])
    S.append({'c':CODE[a],'r':[t[1] for t in rings]})
json.dump({'w':W,'h':H,'s':S},open(site+'/vlaggen.json','w'),separators=(',',':'))
print(len(S),'countries,',sum(len(v) for s in S for v in s['r'])//2,'points; page',W,'x',H)

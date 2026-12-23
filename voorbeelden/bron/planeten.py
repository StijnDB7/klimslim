# The three pictures of the game Planeten (planeten.html, "Waar is Saturnus?"), served as voorbeelden/ruimte-zon.svg (levels 1 and 2),
# voorbeelden/ruimte-aarde.svg (level 3) and voorbeelden/ruimte-ver.svg (level 4), read by assets/kaart.js. Our own drawings, no photos, no logos.
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/planeten.py voorbeelden
#
# The format is the one of kaart.py (read that first), with two differences:
#   - each place has lv, the level that brings it in (1 to 4), as in landen.py
#   - most places have r: an open ring around the thing instead of a dot on it (a dot would cover the planet).
#     Only the asteroid belt has a dot: it is a band, not a thing with a middle.
# A thing is a <g class="k-<id>"> with a .k-glow behind it, which shows when it lights up (yellow) or was a wrong tap (red).
# Everything without such a class is background. Things to tap never move; only a few stars twinkle.
#
# Not to scale, but the ORDER is right and the script stops when it is not (order() below):
#   ruimte-zon    from the sun: Mercurius, Venus, Aarde (with the Maan), Mars, Jupiter, Saturnus, Uranus, Neptunus (along the dotted path);
#                 sizes in the right order too
#   ruimte-aarde  height above the earth: ISS (about 400 km), Hubble (about 500), Starlink (about 550), gps (20 200), weather satellite (35 800), Maan
#   ruimte-ver    from the sun: Aarde, Maan, James Webb (1.5 million km behind the earth), Mars, planetoidengordel, Jupiter, Saturnus, Uranus,
#                 Neptunus, Pluto, Voyager 1. The tail of the comet points away from the sun.
# All rings of one picture fit together on a map 320 px wide or more (GAP), so a question always gets its full number of choices.
import sys,json,math,random
out=(sys.argv+['voorbeelden'])[1]
W,H=1000,970
GAP=46*W/300          # a 46 px tap area on a picture 300 px wide (a phone of 320 px)
INK='#1d2b3a'
f=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')

def star(x,y,s,cls=''):
    q=s*.18
    return f'<path{cls} d="M{x} {f(y-s)}Q{f(x+q)} {f(y-q)} {f(x+s)} {y}Q{f(x+q)} {f(y+q)} {x} {f(y+s)}Q{f(x-q)} {f(y+q)} {f(x-s)} {y}Q{f(x-q)} {f(y-q)} {x} {f(y-s)}Z"/>'

class Picture:
    def __init__(s,name,seed,twinkles):
        s.name=name;s.pre='p'+name[7]+'-';s.o=[];s.places=[];s.defs='';s.rnd=random.Random(seed);s.tw=twinkles;s.n=0
    def a(s,t): s.o.append(t)
    # a thing to tap: drawn at 0,0 and moved to x,y. at: where its ring is (default x,y); glow: radius, or an own shape
    def thing(s,id,name,q,lv,x,y,r,art,glow=None,dot=None):
        g=glow if isinstance(glow,str) else f'<circle class="k-glow" cx="{x}" cy="{y}" r="{glow or r-5}"/>'
        s.a(f'<g class="k-{id}">{g}{art}</g>')
        p={'id':id,'name':name,'q':q,'at':dot or [x,y],'dot':dot or [x,y],'lv':lv}
        if r and not dot:p['r']=r
        s.places.append(p)
    # a ball with a shadow on the side away from the light
    def ball(s,x,y,r,fill,extra='',w=5):
        s.n+=1;c=f'{s.pre}c{s.n}'
        s.defs+=f'<clipPath id="{c}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath>'
        return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/><g clip-path="url(#{c})">{extra}<circle cx="{x}" cy="{y}" r="{r}" fill="url(#{s.pre}shade)"/></g>'
                f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{INK}" stroke-width="{w}"/>')
    def save(s):
        R=s.rnd;stars=''
        for op in ('.4','.65','.9'):
            stars+=f'<path opacity="{op}" d="'+''.join(f'M{R.randrange(12,W-12)} {R.randrange(12,H-12)}h0' for _ in range(34))+'"/>'
        tw=''.join(star(x,y,z,f' class="k-tw" style="animation-delay:-{i*.7:.1f}s"') for i,(x,y,z) in enumerate(s.tw))
        p=s.pre
        svg=f'''<svg xmlns="http://www.w3.org/2000/svg" class="k-space" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<style>
.k-space{{--k-sky0:light-dark(#3d56a6,#24346a);--k-sky1:light-dark(#273672,#161f45);--k-sky2:light-dark(#1b2553,#0d1430)}}
.k-space .k-glow{{fill:none;stroke:none}}
.k-space .k-lit>.k-glow{{fill:#fff07a;stroke:#fff07a;stroke-width:14}}
.k-space .k-wrong>.k-glow{{fill:#f0533f;stroke:#f0533f;stroke-width:14}}
.k-space .k-lit>.k-band{{fill:none;stroke-width:96;opacity:.75}}.k-space .k-wrong>.k-band{{fill:none;stroke-width:96;opacity:.6}}
.k-space .k-tw{{fill:#fff3b0;transform-box:fill-box;transform-origin:50% 50%;animation:k-tw 2.8s ease-in-out infinite alternate}}
@keyframes k-tw{{0%,40%{{opacity:1}}100%{{opacity:.35;transform:scale(.7)}}}}
</style>
<defs><radialGradient id="{p}sky" cx="25%" cy="15%" r="105%"><stop offset="0" style="stop-color:var(--k-sky0)"/><stop offset=".55" style="stop-color:var(--k-sky1)"/><stop offset="1" style="stop-color:var(--k-sky2)"/></radialGradient>
<radialGradient id="{p}n1"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".42"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>
<radialGradient id="{p}n2"><stop offset="0" stop-color="#0e9f9a" stop-opacity=".35"/><stop offset="1" stop-color="#0e9f9a" stop-opacity="0"/></radialGradient>
<radialGradient id="{p}sun" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#ffb020"/></radialGradient>
<radialGradient id="{p}shade" cx="35%" cy="30%" r="75%"><stop offset=".55" stop-opacity="0"/><stop offset="1" stop-opacity=".35"/></radialGradient>{s.defs}</defs>
<rect width="{W}" height="{H}" fill="url(#{p}sky)"/><circle cx="780" cy="330" r="380" fill="url(#{p}n1)"/><circle cx="260" cy="820" r="360" fill="url(#{p}n2)"/>
<g stroke="#fff" stroke-width="4" stroke-linecap="round">{stars}</g>{tw}
{chr(10).join(s.o)}
<g id="k-lines"></g>
<metadata id="k-places">{json.dumps(s.places,ensure_ascii=False,separators=(',',':'))}</metadata>
</svg>
'''
        half=lambda q:max(GAP/2,q.get('r',0))
        for i,a in enumerate(s.places):
            x,y=a['dot'];assert half(a)<=min(x,y,W-x,H-y)+1,(s.name,a['id'],'over the edge')
            for b in s.places[i+1:]:
                d=math.dist(a['dot'],b['dot']);assert d>=half(a)+half(b),(s.name,a['id'],b['id'],'too close',d)
        open(f'{out}/{s.name}.svg','w').write(svg);print(s.name,len(svg),'bytes,',len(s.places),'things')

def order(name,centre,pts,names):
    d=[math.dist(centre,p) for p in pts]
    assert d==sorted(d),(name,'wrong order',list(zip(names,map(round,d))))

def rot(x,y,deg,art,k=1): return f'<g transform="translate({x} {y}) rotate({deg})'+(f' scale({k})' if k!=1 else '')+f'">{art}</g>'

# ---------- the bodies ----------
def sun(p,x,y,r,face=True):
    t=''
    for k in range(14):
        a=math.radians(k*360/14+8);t+=f'M{f(x+(r+10)*math.cos(a))} {f(y+(r+10)*math.sin(a))}L{f(x+(r+27)*math.cos(a))} {f(y+(r+27)*math.sin(a))}'
    t=f'<path d="{t}" stroke="#ffb020" stroke-width="11" stroke-linecap="round"/><circle cx="{x}" cy="{y}" r="{r}" fill="url(#{p.pre}sun)" stroke="#ff9a1f" stroke-width="5"/>'
    if face:t+=(f'<g fill="{INK}"><circle cx="{x-34}" cy="{y-12}" r="9"/><circle cx="{x+34}" cy="{y-12}" r="9"/></g><path d="M{x-30} {y+24}Q{x} {y+56} {x+30} {y+24}" stroke="{INK}" stroke-width="7" fill="none" stroke-linecap="round"/>'
                f'<g fill="#ff8a6a" opacity=".55"><circle cx="{x-62}" cy="{y+16}" r="14"/><circle cx="{x+62}" cy="{y+16}" r="14"/></g>')
    return t
def craters(x,y,r,col,l): return f'<g fill="{col}">'+''.join(f'<circle cx="{f(x+a*r)}" cy="{f(y+b*r)}" r="{f(c*r)}"/>' for a,b,c in l)+'</g>'
def mercury(p,x,y,r): return p.ball(x,y,r,'#a89c90',craters(x,y,r,'#82766b',[(-.35,-.25,.24),(.35,.3,.2),(-.1,.55,.13),(.4,-.4,.12)]))
def moon(p,x,y,r,w=4): return p.ball(x,y,r,'#e9ebef',craters(x,y,r,'#b9bec8',[(-.3,-.3,.27),(.38,.1,.2),(-.15,.45,.17)]),w)
def venus(p,x,y,r): return p.ball(x,y,r,'#f4d58d',f'<path d="M{x-r} {f(y-r*.35)}q{f(r/2)} -14 {r} 0t{r} 0M{x-r} {f(y+r*.05)}q{f(r/2)} 12 {r} 0t{r} 0M{x-r} {f(y+r*.5)}q{f(r/2)} -14 {r} 0t{r} 0" stroke="#dca552" stroke-width="7" fill="none"/>')
# land: Europe and Africa on the right, the Americas on the left (simplified), ice on both poles
def earth(p,x,y,r,w=5):
    k=r/100
    land=('M-88 -58Q-60 -84 -30 -76Q-14 -66 -26 -48Q-36 -44 -40 -28Q-50 -16 -44 -8Q-22 -2 -16 16Q-20 40 -36 56Q-40 78 -46 74Q-56 40 -62 14Q-58 0 -70 -14Q-90 -30 -88 -58Z'
          'M18 -28Q36 -38 60 -26Q70 -8 84 -4Q76 12 68 26Q62 52 46 58Q36 40 36 22Q14 18 10 0Q10 -16 18 -28ZM22 -40Q14 -52 26 -56Q34 -74 56 -70Q80 -62 90 -40Q70 -34 58 -42Q42 -34 22 -40Z')
    return p.ball(x,y,r,'#3a86ff',f'<g transform="translate({x} {y}) scale({round(k,3)})"><path d="{land}" fill="#4daa4a"/><path d="M-50 -88Q0 -72 50 -88V-110H-50ZM-46 92Q0 78 46 92V110H-46Z" fill="#fff"/></g>',w)
def mars(p,x,y,r): return p.ball(x,y,r,'#e0623a',craters(x,y,r,'#b4472a',[(-.35,-.15,.2),(.4,.35,.16),(-.1,.5,.12)])+f'<ellipse cx="{x}" cy="{f(y-r*.92)}" rx="{f(r*.42)}" ry="{f(r*.17)}" fill="#fff"/>')
def jupiter(p,x,y,r):
    b=''.join(f'<rect x="{x-r}" y="{f(y-r+i*r/4)}" width="{2*r}" height="{f(r*.14)}" fill="{c}"/>' for i,c in enumerate(['#c98d5a','#f3dcb8','#b8764a','#f3dcb8','#c98d5a','#e7c9a0','#b8764a','#f3dcb8']))
    return p.ball(x,y,r,'#e3bf8f',b+f'<ellipse cx="{f(x+r*.32)}" cy="{f(y+r*.3)}" rx="{f(r*.25)}" ry="{f(r*.15)}" fill="#d2553a" stroke="{INK}" stroke-width="3"/>')
def saturn(p,x,y,r):
    def ring(half):
        c=f'M{f(-r*1.75)} 0A{f(r*1.75)} {f(r*.48)} 0 0 {half} {f(r*1.75)} 0'
        tips=f'<path d="M{f(-r*1.75)} -3v6M{f(r*1.75)} -3v6" stroke="#e8cf8a" stroke-width="{f(r*.36-8)}"/>' # over the seam of the two halves
        return f'<g transform="translate({x} {y}) rotate(-14)" fill="none"><path d="{c}" stroke="{INK}" stroke-width="{f(r*.36)}"/><path d="{c}" stroke="#e8cf8a" stroke-width="{f(r*.36-8)}"/>{tips if not half else ""}<path d="{c}" stroke="#b98f45" stroke-width="3"/></g>'
    return ring(1)+p.ball(x,y,r,'#efd595',f'<path d="M{x-r} {f(y-r*.4)}h{2*r}M{x-r} {f(y+r*.05)}h{2*r}" stroke="#d9b45f" stroke-width="{f(r*.14)}"/>')+ring(0)
def uranus(p,x,y,r):
    e=lambda s:f'<path d="M0 {f(-r*1.35)}A{f(r*.26)} {f(r*1.35)} 0 0 {s} 0 {f(r*1.35)}" transform="translate({x} {y}) rotate(12)" fill="none" stroke="#d8f6f8" stroke-width="5"/>'
    return e(0)+p.ball(x,y,r,'#8fdde4')+e(1)
def neptune(p,x,y,r): return p.ball(x,y,r,'#3d5af1',f'<path d="M{x-r} {f(y+r*.25)}q{f(r/2)} -12 {r} 0t{r} 0" stroke="#8fa2ff" stroke-width="7" fill="none"/><ellipse cx="{f(x-r*.2)}" cy="{f(y-r*.2)}" rx="{f(r*.25)}" ry="{f(r*.15)}" fill="#22379e"/>')
# Pluto: brown and beige, with its large light heart
def pluto(p,x,y,r): return p.ball(x,y,r,'#c69f7c',craters(x,y,r,'#8d6548',[(-.75,.35,.4),(-.3,-.6,.16),(.75,.75,.3)])+
    f'<path transform="translate({f(x+r*.12)} {f(y+r*.18)}) scale({f(r/50)})" d="M0 30C-34 6 -26 -22 -8 -22Q0 -22 2 -12Q8 -24 20 -20C36 -14 30 10 0 30Z" fill="#fff4e2"/>')
def path(pts,op='.7'):
    d=f'M{pts[0][0]} {pts[0][1]}'
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        d+=f'Q{f((x0+x1)/2)} {y0} {x1} {y1}' if abs(x1-x0)>abs(y1-y0) else f'Q{x0} {f((y0+y1)/2)} {x1} {y1}'
    return f'<path d="{d}" stroke="#aebcec" stroke-width="5" stroke-dasharray="3 17" stroke-linecap="round" fill="none" opacity="{op}"/>'
def orbit(cx,cy,r,op='.5'): return f'<circle cx="{cx}" cy="{cy}" r="{f(r)}" fill="none" stroke="#aebcec" stroke-width="4" stroke-dasharray="3 15" stroke-linecap="round" opacity="{op}"/>'
ROCKET=f'<g stroke="{INK}" stroke-width="5" stroke-linejoin="round"><path d="M0 -60C24 -36 24 20 16 34H-16C-24 20 -24 -36 0 -60Z" fill="#fffdf8"/><circle cy="-14" r="11" fill="#79c6f4"/><path d="M-16 14L-32 40L-14 34ZM16 14L32 40L14 34Z" fill="#f0533f"/></g><path d="M-10 38Q0 72 10 38Z" fill="#ffb020"/>'

# ---------- the satellites, about 130 units wide, at 0,0 ----------
S=f'stroke="{INK}" stroke-width="3.5" stroke-linejoin="round"'
def panel(x,y,w,h,fill,nx,ny):  # a solar panel with its cells
    g=''.join(f'M{f(x+w*i/nx)} {y}v{h}' for i in range(1,nx))+''.join(f'M{x} {f(y+h*i/ny)}h{w}' for i in range(1,ny))
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" {S}/><path d="{g}" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>'
# the ISS: a long beam with eight large golden panels, the white rooms across the middle
ISS=(f'<rect x="-66" y="-4" width="132" height="8" fill="#cfd6de" {S}/>'+''.join(panel(x,y,13,38,'#e39a3b',1,5) for x in (-66,-48,35,53) for y in (-44,6))
     +f'<g fill="#fff" {S}><rect x="-9" y="-34" width="18" height="68" rx="7"/><rect x="-26" y="10" width="52" height="15" rx="6"/><rect x="-22" y="-24" width="44" height="13" rx="6"/></g><path d="M-9 -4H9" stroke="{INK}" stroke-width="2.5"/>')
# Hubble: a silver tube with an open lid, two small panels beside it
HUBBLE=(panel(-20,-58,34,30,'#3b6fd1',3,2)+panel(-20,28,34,30,'#3b6fd1',3,2)+f'<path d="M-3 -28V28" stroke="{INK}" stroke-width="6"/>'
     f'<rect x="-58" y="-22" width="34" height="44" rx="5" fill="#b9c3ce" {S}/><rect x="-30" y="-18" width="80" height="36" fill="#e6ebf0" {S}/><path d="M-10 -18V18M12 -18V18M32 -18V18" stroke="#9aa6b3" stroke-width="3"/>'
     f'<ellipse cx="50" cy="0" rx="8" ry="18" fill="{INK}"/><path d="M50 -18L66 -46L74 -40L56 -14Z" fill="#cfd6de" {S}/>')
# Starlink: a flat plate with one long panel
STARLINK=(panel(-13,-66,28,98,'#2f5fc4',2,8)+f'<path d="M1 32V44" stroke="{INK}" stroke-width="6"/><path d="M-42 42H34L46 58H-32Z" fill="#eef2f6" {S}/><path d="M-32 58H46V64H-32Z" fill="#aeb9c5" {S}/><g fill="#9aa6b3"><circle cx="-14" cy="50" r="4.500"/><circle cx="4" cy="50" r="4.500"/><circle cx="22" cy="50" r="4.500"/></g>')
# gps: a golden box with two wings and a row of antennas that point to the earth (down)
GPS=(f'<path d="M-30 0H30" stroke="{INK}" stroke-width="6"/>'+panel(-68,-15,42,30,'#3b6fd1',4,2)+panel(26,-15,42,30,'#3b6fd1',4,2)
     +f'<rect x="-19" y="-26" width="38" height="46" rx="3" fill="#f3b93a" {S}/><path d="M-19 -6H19" stroke="#b9801c" stroke-width="3"/><g fill="#fff" {S}><path d="M-17 20H-5L-7 38H-15ZM5 20H17L15 38H7Z"/></g><path d="M-6 -26L0 -40L6 -26" fill="#cfd6de" {S}/>')
# weather satellite: a turning drum covered with solar cells, its antennas on top, and an eye that looks at the clouds
WEER=(f'<path d="M-44 -18V34Q0 54 44 34V-18Z" fill="#2c4f9e" {S}/><path d="M-22 -10V43M0 -8V46M22 -10V43M-44 8Q0 26 44 8" stroke="#8fb0ee" stroke-width="2.500" fill="none"/>'
     f'<ellipse cy="-18" rx="44" ry="13" fill="#dfe5eb" {S}/><path d="M-20 -20V-40H20V-20Q0 -12 -20 -20Z" fill="#f3b93a" {S}/><ellipse cy="-40" rx="20" ry="6" fill="#ffe08a" {S}/><path d="M0 -42V-62" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cy="-62" r="5" fill="#f0533f"/>'
     f'<circle cy="16" r="13" fill="#fff" {S}/><circle cy="16" r="6" fill="{INK}"/>')
# James Webb: a mirror of 18 golden hexagons above a sunshield shaped like a kite, with a few layers
def hexes():
    s=11.2;t=''
    for q in range(-2,3):
        for r in range(-2,3):
            if abs(q+r)>2 or (q,r)==(0,0):continue
            x,y=s*1.5*q,s*math.sqrt(3)*(r+q/2)
            t+='M'+'L'.join(f'{f(x+(s-.6)*math.cos(math.radians(60*k)))} {f(y+(s-.6)*math.sin(math.radians(60*k)))}' for k in range(6))+'Z'
    return t
WEBB=(''.join(f'<path d="M-68 {38+i*6}L-14 {24+i*6}L68 {36+i*6}L18 {54+i*6}Z" fill="{c}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>' for i,c in ((2,'#a48ac4'),(1,'#c7b2dd'),(0,'#eadff2')))
     +f'<path d="M0 24V40" stroke="{INK}" stroke-width="9"/><g transform="translate(0 -18)"><path d="{hexes()}" fill="#ffc83d" stroke="#8a5a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-34 -30L0 0L34 -30M0 0V46" stroke="{INK}" stroke-width="3" fill="none"/><circle r="6" fill="#fff" {S}/></g>')
# the Marsrover: six wheels, a mast with a camera that looks like a head, an arm
ROVER=(f'<path d="M-46 24L-24 4H30L48 24M-20 24L-8 6" stroke="{INK}" stroke-width="5" fill="none"/><rect x="-36" y="-16" width="68" height="24" rx="4" fill="#fffdf8" {S}/><path d="M-36 -4H32" stroke="#9aa6b3" stroke-width="3"/>'
     f'<path d="M-36 -12L-56 -26L-48 -34L-28 -16Z" fill="#7d8a98" {S}/><path d="M18 -16V-48" stroke="{INK}" stroke-width="8"/><path d="M18 -16V-48" stroke="#dfe5eb" stroke-width="4"/><rect x="2" y="-64" width="36" height="18" rx="4" fill="#fffdf8" {S}/><circle cx="14" cy="-55" r="4.500" fill="{INK}"/><circle cx="28" cy="-55" r="4.500" fill="#2f7fd6"/>'
     f'<path d="M32 -2L54 -10L62 6" stroke="{INK}" stroke-width="6" fill="none" stroke-linejoin="round"/>'+''.join(f'<circle cx="{x}" cy="28" r="12" fill="#4a5563" {S}/><circle cx="{x}" cy="28" r="4" fill="#dfe5eb"/>' for x in (-42,2,44)))
# Voyager 1: a large white dish, a small body and two long thin arms
VOYAGER=(f'<path d="M10 12L64 48M-10 12L-58 50" stroke="#dfe5eb" stroke-width="4.500" stroke-linecap="round"/><path d="M-66 44L-52 40L-46 52L-60 58Z" fill="#f3b93a" {S}/><rect x="52" y="38" width="18" height="16" rx="3" fill="#7d8a98" {S}/>'
     f'<path d="M-20 4H20L16 26H-16Z" fill="#f3b93a" {S}/><path d="M-52 -34Q-40 8 0 8Q40 8 52 -34Z" fill="#fff" {S}/><ellipse cy="-34" rx="52" ry="13" fill="#d5dde6" {S}/><path d="M-22 -30L0 -56L22 -30" stroke="{INK}" stroke-width="3" fill="none"/><circle cy="-56" r="6" fill="#f0533f" {S}/>')

# ========== 1. Zonnestelsel ==========
p=Picture('ruimte-zon',7,[(330,300,15),(690,300,12),(60,420,14),(940,470,17),(340,900,14),(650,680,13),(80,900,16),(950,900,13)])
P=dict(zon=(172,172,135),mercurius=(414,95,30),venus=(570,170,47),aarde=(745,110,52),maan=(912,180,24),mars=(838,352,38),jupiter=(535,455,118),saturnus=(200,625,74),uranus=(490,820,62),neptunus=(830,760,60))
C=lambda k:P[k][:2]
seq=['zon','mercurius','venus','aarde','mars','jupiter','saturnus','uranus','neptunus']
p.a(path([C(k) for k in seq]))
p.a(f'<path d="M745 110Q850 95 912 180" stroke="#aebcec" stroke-width="4" stroke-dasharray="2 11" stroke-linecap="round" fill="none" opacity=".7"/>')
p.a(rot(905,570,35,ROCKET,.8))
p.thing('zon','Zon','Waar is de Zon?',1,172,172,170,sun(p,*P['zon']))
for id,name,lv,fn,r in [('mercurius','Mercurius',2,mercury,0),('venus','Venus',2,venus,0),('aarde','Aarde',1,earth,0),('maan','Maan',1,moon,0),('mars','Mars',1,mars,0),
        ('jupiter','Jupiter',1,jupiter,0),('saturnus','Saturnus',1,saturn,152),('uranus','Uranus',2,uranus,94),('neptunus','Neptunus',2,neptune,0)]:
    x,y,b=P[id];p.thing(id,name,f'Waar is {"de " if id in("aarde","maan") else ""}{name}?',lv,x,y,r or max(66,b+16),fn(p,x,y,b),glow=b+10)
z=[P[k][2] for k in ('zon','jupiter','saturnus','uranus','neptunus','aarde','venus','mars','mercurius','maan')];assert z==sorted(z,reverse=True),z
p.save()

# ========== 2. Rond de aarde ==========
p=Picture('ruimte-aarde',21,[(70,70,16),(300,140,13),(520,60,15),(560,330,12),(800,360,14),(940,280,12)])
E=(70,910);R0=400
A=dict(iss=(180,420),hubble=(610,680),starlink=(400,300),gps=(850,560),weer=(715,150),maan=(925,75))
order('ruimte-aarde',E,[A[k] for k in ('iss','hubble','starlink','gps','weer','maan')],list(A))
for k in ('iss','hubble','starlink','gps','weer'):p.a(orbit(*E,math.dist(E,A[k])))
p.a(moon(p,*A['maan'],42))
# the large earth: the coast of Europe and Africa, ice in the north, clouds (one turns, for the weather satellite)
land='M60 640Q90 590 150 600Q190 560 250 580Q330 600 380 680Q340 700 300 680Q250 700 230 680Q190 700 160 680Q110 720 80 690Q40 680 60 640ZM90 760Q150 730 220 750Q300 740 350 800Q400 850 440 870Q400 930 400 990H140Q130 900 90 880Q40 830 90 760Z'
cloud=lambda x,y,k:f'<path transform="translate({x} {y}) scale({k})" d="M-60 14Q-70 -8 -44 -12Q-34 -36 -6 -28Q14 -44 34 -24Q62 -24 62 0Q70 14 54 16Z" fill="#fff" opacity=".85"/>'
p.a(p.ball(*E,R0,'#3a86ff',f'<path d="{land}" fill="#4daa4a"/><path d="M-130 560Q60 500 260 562V500H-130Z" fill="#fff"/>'+cloud(330,740,1)+cloud(110,850,1.1)+cloud(40,730,.8)+
    '<path d="M300 900q18 -26 42 -8q18 22 -8 40q-36 14 -56 -16q-10 -46 40 -58q60 -2 66 48" stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none" opacity=".85"/>',7))
for id,name,q,art,deg,r in [('iss','ISS','Waar is het ISS?',ISS,-12,95),('hubble','Hubble-telescoop','Waar is de Hubble-telescoop?',HUBBLE,-24,95),
        ('starlink','Starlink-satelliet','Waar is de Starlink-satelliet?',STARLINK,16,95),('gps','gps-satelliet','Waar is de gps-satelliet?',GPS,38,95),('weer','weersatelliet','Waar is de weersatelliet?',WEER,24,92)]:
    p.thing(id,name,q,3,*A[id],r,rot(*A[id],deg,art,1.2))
p.save()

# ========== 3. Verre ruimte ==========
p=Picture('ruimte-ver',5,[(470,90,13),(560,170,14),(330,420,14),(60,790,13),(950,480,15),(780,740,13),(560,960,10)])
V=dict(aarde=(205,150),maan=(285,195),webb=(425,300),mars=(155,545),gordel=(530,530),jupiter=(190,852),saturnus=(868,372),uranus=(440,908),neptunus=(845,618),pluto=(665,890),voyager=(895,860))
order('ruimte-ver',(0,0),list(V.values()),list(V))
for k in ('aarde','mars','jupiter','saturnus','uranus','neptunus'):p.a(orbit(0,0,math.hypot(*V[k]),'.35'))
p.a(f'<circle r="150" fill="#ffd23f" opacity=".25"/><circle r="112" fill="url(#{p.pre}sun)" stroke="#ff9a1f" stroke-width="5"/>')
p.a(earth(p,*V['aarde'],42,4));p.a(moon(p,*V['maan'],17,3))
p.a(jupiter(p,*V['jupiter'],70));p.a(saturn(p,*V['saturnus'],42));p.a(uranus(p,*V['uranus'],34));p.a(neptune(p,*V['neptunus'],34))
# the belt: a band of rocks between Mars and Jupiter. An unseen wide line under it makes the whole band one place to tap
RB=math.hypot(*V['gordel']);rnd=random.Random(3);rocks={'#b9a58f':'','#8f7d6b':'','#d3c4b1':''}
for i in range(150):
    a=math.radians(rnd.uniform(-2,92));q=RB+rnd.triangular(-34,34,0);x,y,s=q*math.cos(a),q*math.sin(a),rnd.choice([3.5,5,5,7,9,12])
    if i<4:s=14
    rocks[rnd.choice(list(rocks))]+='M'+'L'.join(f'{f(x+s*m*math.cos(math.radians(t)))} {f(y+s*m*math.sin(math.radians(t)))}' for t,m in [(t,rnd.uniform(.7,1.1)) for t in range(0,360,60)])+'Z'
band=f'M{f(RB)} 0A{f(RB)} {f(RB)} 0 0 1 0 {f(RB)}'
p.thing('gordel','planetoïdengordel','Waar is de planetoïdengordel?',4,0,0,0,f'<path d="{band}" fill="none" stroke="#b9a58f" stroke-opacity=".16" stroke-width="78"/><g stroke="{INK}" stroke-width="1.500">'+''.join(f'<path d="{d}" fill="{c}"/>' for c,d in rocks.items())+'</g>',
    glow=f'<path class="k-glow k-band" d="{band}"/>',dot=list(V['gordel']))
p.thing('webb','James Webb-telescoop','Waar is de James Webb-telescoop?',4,*V['webb'],95,rot(*V['webb'],-8,WEBB,1.18))
x,y=V['mars'];p.thing('rover','Marsrover','Waar is de Marsrover?',4,x,y,116,mars(p,x,y,98)+rot(x+2,y+8,-4,ROVER,1.05),glow=108)
# the comet: the tail points away from the sun
x,y=865,135;p.thing('komeet','komeet','Waar is de komeet?',4,x,y,84,rot(x-34,y-6,f(math.degrees(math.atan2(y,x))),
    '<path d="M-6 -21Q60 -26 102 -34Q84 -16 108 -4Q84 6 100 26Q56 20 -6 21Z" fill="#8fd6ff" opacity=".8"/><path d="M-4 -13Q44 -14 82 -14Q64 -2 80 10Q40 10 -4 13Z" fill="#fff" opacity=".85"/>'
    f'<circle r="25" fill="#d9f3ff" opacity=".9"/><circle r="16" fill="#8d9bab" {S}/><circle cx="-5" cy="-3" r="4" fill="#66727f"/>'))
x,y=V['pluto'];p.thing('pluto','Pluto','Waar is Pluto?',4,x,y,66,pluto(p,x,y,42),glow=52)
p.thing('voyager','Voyager 1','Waar is Voyager 1?',4,*V['voyager'],95,rot(*V['voyager'],-14,VOYAGER,1.15))
p.save()

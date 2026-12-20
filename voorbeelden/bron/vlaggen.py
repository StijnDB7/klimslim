# Demir sheet "vlaggen" (Verbinden): flags to the names of their countries. The game draws its sheet itself, for every round
# (Bladen.flags in assets/bladen.js, with the Dutch names), so this script only draws the flags and a sample sheet for the help.
# Flags are public symbols: drawn here by us as simple shapes (no downloaded images); the coats of arms are simplified.
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/vlaggen.py voorbeelden/bron voorbeelden
# writes voorbeelden/vlaggen/<code>.svg and bron/vlaggen.svg; then render.js (see sheets.py):
#   node voorbeelden/bron/render.js <playwright> voorbeelden/bron/vlaggen.svg voorbeelden/vlaggen-klein.jpg 300
import sys,json,math,os
bron,site=sys.argv[1],sys.argv[2]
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
 'IRL':v('#169b62','#fff','#ff883e'),'LUX':h('#ed2939','#fff','#00a1de'),
 'ISL':nordic('#02529c','#fff','#dc1e35'),'GBR':uk,'FRA':v('#0055a4','#fff','#ef4135'),'BEL':v('#1d1d1b','#fdda24','#ef3340'),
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
CODE={'LUX':'lu','ISL':'is','IRL':'ie','GBR':'gb','PRT':'pt','ESP':'es','FRA':'fr','BEL':'be','NLD':'nl','DEU':'de','CHE':'ch','AUT':'at','ITA':'it','DNK':'dk','NOR':'no',
 'SWE':'se','FIN':'fi','EST':'ee','LVA':'lv','LTU':'lt','POL':'pl','CZE':'cz','SVK':'sk','HUN':'hu','SVN':'si','HRV':'hr','BIH':'ba','SRB':'rs',
 'MNE':'me','MKD':'mk','ALB':'al','GRC':'gr','BGR':'bg','ROU':'ro','MDA':'md','UKR':'ua','BLR':'by','RUS':'ru'}
os.makedirs(site+'/vlaggen',exist_ok=True)
for a3,body in FLAGS.items():
    w=200 if a3=='CHE' else 300
    open(f'{site}/vlaggen/{CODE[a3]}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="200" viewBox="0 0 {w} 200">{body}'
        f'<rect x="1" y="1" width="{w-2}" height="198" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2"/></svg>')

# ---- a sample sheet for the help (voorbeelden/vlaggen-klein.jpg). The game draws its own sheet for every round (Bladen.flags in assets/bladen.js)
NAMES={'BEL':'België','FRA':'Frankrijk','DEU':'Duitsland','NLD':'Nederland','ITA':'Italië'}
W,RH,TOP=1000,172,24;H=TOP+5*RH+20
o=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="#fffdf8"/>']
for i,(a3,nm) in enumerate(zip(['BEL','FRA','DEU','NLD','ITA'],['Duitsland','Italië','België','Frankrijk','Nederland'])):
    y=TOP+i*RH
    for x in (40,580):o.append(f'<rect x="{x}" y="{y}" width="380" height="148" rx="22" fill="#fff" stroke="{O}" stroke-width="4"/>')
    o.append(f'<svg x="{40+80}" y="{y+16}" width="220" height="116" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">{FLAGS[a3]}</svg>')
    o.append(f'<text x="{580+190}" y="{y+92}" text-anchor="middle" {F} font-size="50" font-weight="bold" fill="{O}">{nm}</text>')
o.append('</svg>')
open(bron+'/vlaggen.svg','w').write('\n'.join(o))
print(len(FLAGS),'flags')

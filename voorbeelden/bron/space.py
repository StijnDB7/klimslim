# Generates a portrait solar-system example sheet for Verbergen (redesign sample).
import random, math
random.seed(7)
W,H=1240,1754
o=[]
a=o.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">')
a('''<defs>
<radialGradient id="sky" cx="30%" cy="20%" r="95%"><stop offset="0" stop-color="#2c3f7a"/><stop offset=".55" stop-color="#1b2550"/><stop offset="1" stop-color="#121a3a"/></radialGradient>
<radialGradient id="neb1" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".45"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>
<radialGradient id="neb2" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e5489a" stop-opacity=".35"/><stop offset="1" stop-color="#e5489a" stop-opacity="0"/></radialGradient>
<radialGradient id="neb3" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#0e9f9a" stop-opacity=".35"/><stop offset="1" stop-color="#0e9f9a" stop-opacity="0"/></radialGradient>
<radialGradient id="sun" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#ffb020"/></radialGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd23f" stop-opacity=".55"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
<radialGradient id="shade" cx="35%" cy="30%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
</defs>''')
a(f'<rect width="{W}" height="{H}" fill="#fffdf8"/>')
F='font-family="Andika, Fredoka, sans-serif"'
a(f'<text x="{W/2}" y="112" text-anchor="middle" {F} font-size="64" font-weight="bold" fill="#1d2b3a">Ons zonnestelsel</text>')
a(f'<text x="{W/2}" y="168" text-anchor="middle" {F} font-size="34" fill="#5a6b7d">Weet jij hoe elke planeet heet?</text>')
X0,Y0,X1,Y1=60,215,W-60,H-95
a(f'<clipPath id="pan"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" rx="36"/></clipPath>')
a(f'<g clip-path="url(#pan)"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="url(#sky)"/>')
for g,x,y,r in [('neb1',980,520,380),('neb2',260,1180,420),('neb3',1000,1450,360),('neb1',300,700,260)]:
    a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#{g})"/>')
# stars: dots and a few twinkles
for i in range(140):
    x=random.uniform(X0,X1);y=random.uniform(Y0,Y1);r=random.choice([1.5,2,2,2.5,3])
    a(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#fff" opacity="{random.uniform(.35,.9):.2f}"/>')
def twinkle(x,y,s,c="#fff3b0"):
    a(f'<path d="M{x} {y-s} Q{x+s*.18} {y-s*.18} {x+s} {y} Q{x+s*.18} {y+s*.18} {x} {y+s} Q{x-s*.18} {y+s*.18} {x-s} {y} Q{x-s*.18} {y-s*.18} {x} {y-s}Z" fill="{c}"/>')
for x,y,s in [(1080,300,22),(640,560,14),(150,980,18),(1100,900,16),(560,1240,20),(1090,1600,18),(200,1560,14),(860,330,12)]:
    twinkle(x,y,s)
# sun in the top-left corner
a('<circle cx="120" cy="300" r="330" fill="url(#glow)"/>')
for k in range(14):
    ang=math.radians(k*360/14);r1,r2=232,290
    a(f'<line x1="{120+r1*math.cos(ang):.0f}" y1="{300+r1*math.sin(ang):.0f}" x2="{120+r2*math.cos(ang):.0f}" y2="{300+r2*math.sin(ang):.0f}" stroke="#ffb020" stroke-width="16" stroke-linecap="round"/>')
a('<circle cx="120" cy="300" r="200" fill="url(#sun)" stroke="#ff9a1f" stroke-width="6"/>')
a('<circle cx="190" cy="330" r="10" fill="#1d2b3a"/><circle cx="270" cy="300" r="10" fill="#1d2b3a"/><path d="M200 375 Q240 405 280 365" stroke="#1d2b3a" stroke-width="8" fill="none" stroke-linecap="round"/>')
a('<circle cx="170" cy="380" r="16" fill="#ff8a6a" opacity=".55"/><circle cx="300" cy="350" r="16" fill="#ff8a6a" opacity=".55"/>')
# planets on a winding orbit path from the sun down the page
P=[('Mercurius',480,330,30),('Venus',780,470,44),('Aarde',1030,700,48),('Mars',700,820,38),
   ('Jupiter',330,1020,96),('Saturnus',860,1150,70),('Uranus',430,1400,56),('Neptunus',900,1520,54)]
pts=[(300,330)]+[(x,y) for _,x,y,_ in P]
d=f'M{pts[0][0]} {pts[0][1]}'
for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
    mx=(x0+x1)/2;d+=f' Q{mx} {y0} {x1} {y1}'
a(f'<path d="{d}" stroke="#9aa9d8" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round" fill="none" opacity=".7"/>')
OUT='#1d2b3a'
def body(x,y,r,fill,extra=''):
    a(f'<clipPath id="c{x}{y}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath><circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/><g clip-path="url(#c{x}{y})">{extra}<circle cx="{x}" cy="{y}" r="{r}" fill="url(#shade)"/></g><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{OUT}" stroke-width="5"/>')
for n,x,y,r in P:
    if n=='Mercurius': body(x,y,r,'#b8b2a8',f'<circle cx="{x-9}" cy="{y-6}" r="7" fill="#958f86"/><circle cx="{x+11}" cy="{y+9}" r="5" fill="#958f86"/>')
    if n=='Venus': body(x,y,r,'#f2c879',f'<path d="M{x-r} {y-12} q{r/2} -14 {r} 0 t{r} 0 M{x-r} {y+14} q{r/2} -14 {r} 0 t{r} 0" stroke="#d9a24e" stroke-width="7" fill="none"/>')
    if n=='Aarde': body(x,y,r,'#3a86ff',f'<path d="M{x-30} {y-30} q18 -8 26 10 q6 18 -14 22 q-18 2 -20 -16z" fill="#4daa4a"/><path d="M{x+8} {y+6} q22 -6 28 12 q-4 22 -24 18 q-14 -10 -4 -30z" fill="#4daa4a"/><ellipse cx="{x-4}" cy="{y-40}" rx="22" ry="7" fill="#fff"/>')
    if n=='Mars': body(x,y,r,'#e0623a',f'<circle cx="{x-10}" cy="{y-8}" r="8" fill="#b4472a"/><circle cx="{x+14}" cy="{y+12}" r="6" fill="#b4472a"/><ellipse cx="{x}" cy="{y-r+5}" rx="14" ry="6" fill="#fff"/>')
    if n=='Jupiter':
        bands=''.join(f'<rect x="{x-r}" y="{y-r+i*24}" width="{2*r}" height="13" fill="{c}"/>' for i,c in enumerate(['#c98d5a','#f3dcb8','#b8764a','#f3dcb8','#c98d5a','#e7c9a0','#b8764a','#f3dcb8']))
        body(x,y,r,'#e3bf8f',bands+f'<ellipse cx="{x+30}" cy="{y+28}" rx="24" ry="14" fill="#d2553a" stroke="{OUT}" stroke-width="3"/>')
    if n=='Saturnus':
        a(f'<ellipse cx="{x}" cy="{y}" rx="{r*1.9}" ry="{r*.5}" transform="rotate(-14 {x} {y})" fill="none" stroke="{OUT}" stroke-width="26"/><ellipse cx="{x}" cy="{y}" rx="{r*1.9}" ry="{r*.5}" transform="rotate(-14 {x} {y})" fill="none" stroke="#e8cf8a" stroke-width="16"/>')
        body(x,y,r,'#efd595',f'<rect x="{x-r}" y="{y-14}" width="{2*r}" height="10" fill="#d9b45f"/><rect x="{x-r}" y="{y+14}" width="{2*r}" height="10" fill="#d9b45f"/>')
        a(f'<clipPath id="front"><rect x="{x-r*2.2}" y="{y}" width="{r*4.4}" height="{r*1.4}"/></clipPath><g clip-path="url(#front)"><ellipse cx="{x}" cy="{y}" rx="{r*1.9}" ry="{r*.5}" transform="rotate(-14 {x} {y})" fill="none" stroke="{OUT}" stroke-width="26"/><ellipse cx="{x}" cy="{y}" rx="{r*1.9}" ry="{r*.5}" transform="rotate(-14 {x} {y})" fill="none" stroke="#e8cf8a" stroke-width="16"/></g>')
    if n=='Uranus':
        a(f'<ellipse cx="{x}" cy="{y}" rx="14" ry="{r*1.25}" transform="rotate(-10 {x} {y})" fill="none" stroke="#c8f1f4" stroke-width="5"/>')
        body(x,y,r,'#8fdde4')
    if n=='Neptunus': body(x,y,r,'#3d5af1',f'<path d="M{x-r} {y+12} q{r/2} -12 {r} 0 t{r} 0" stroke="#7d93ff" stroke-width="7" fill="none"/><ellipse cx="{x-12}" cy="{y-10}" rx="13" ry="8" fill="#22379e"/>')
# a small rocket for fun (no label)
a('<g transform="translate(1010 1280) rotate(-35)"><path d="M0 -60 C24 -36 24 20 16 34 L-16 34 C-24 20 -24 -36 0 -60Z" fill="#fffdf8" stroke="#1d2b3a" stroke-width="5"/><circle cx="0" cy="-14" r="11" fill="#79c6f4" stroke="#1d2b3a" stroke-width="5"/><path d="M-16 14 L-32 40 L-14 34Z M16 14 L32 40 L14 34Z" fill="#f0533f" stroke="#1d2b3a" stroke-width="5" stroke-linejoin="round"/><path d="M-10 36 Q0 70 10 36Z" fill="#ffb020"/></g>')
a('</g>')
# name boxes: white, thick black border, never touching drawings or each other (for box detection)
B=[]
def box(n,cx,top):
    w=max(170,len(n)*24+44);h=64
    B.append([cx-w/2-3,top-3,w+6,h+6])
    a(f'<rect x="{cx-w/2}" y="{top}" width="{w}" height="{h}" rx="6" fill="#fff" stroke="#000" stroke-width="6"/>')
    a(f'<text x="{cx}" y="{top+44}" text-anchor="middle" {F} font-size="34" font-weight="bold" fill="#000">{n}</text>')
box('Zon',250,610)
for n,x,y,r in P:
    extra=r*.5+18 if n=='Saturnus' else 0
    box(n,x,y+r+24+extra)
a(f'<text x="{W/2}" y="{H-42}" text-anchor="middle" {F} font-size="22" fill="#9aa3ad">Huiswerk Konijn · voorbeeldblad · tekeningen vrij te gebruiken</text>')
a('</svg>')
import sys,json
open(sys.argv[1],'w').write('\n'.join(o))
json.dump({'k':'hide','w':W,'h':H,'s':[[1]+b for b in B]},open(sys.argv[2],'w'))

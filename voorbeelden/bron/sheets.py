# Benoemen ("Wat zie je?") and Verbinden (picture to word) example sheets, portrait A4 at 150 dpi.
# Not part of the site (see .assetsignore): a tool to redraw the examples. From the repo folder:
#   python3 -I voorbeelden/bron/sheets.py voorbeelden/bron          -> prentjes.svg/.json, verbind.svg/.json
#   python3 -I voorbeelden/bron/space.py voorbeelden/bron/zonnestelsel.svg voorbeelden/bron/zonnestelsel.json
# The .json files hold the boxes ([group, x, y, w, h] in pixels); divide by the page size for EXAMPLES in verbind.html.
# Then serve the repo (python3 -m http.server 8765) and render with Playwright, which loads the Andika font from the site:
#   node voorbeelden/bron/render.js <path to playwright> voorbeelden/bron/<name>.svg voorbeelden/<name>.jpg [300 for -klein]
import sys,json,random
sys.path.insert(0,sys.argv[1]);from draw import D,O
W,H=1240,1754
F='font-family="Andika, Fredoka, sans-serif"'
def head(o,title,sub,bg):
    o.append(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">')
    o.append(f'<rect width="{W}" height="{H}" fill="#fffdf8"/>')
    o.append(f'<text x="{W/2}" y="112" text-anchor="middle" {F} font-size="64" font-weight="bold" fill="{O}">{title}</text>')
    o.append(f'<text x="{W/2}" y="168" text-anchor="middle" {F} font-size="34" fill="#5a6b7d">{sub}</text>')
    o.append(bg)
def foot(o):
    o.append(f'<text x="{W/2}" y="{H-42}" text-anchor="middle" {F} font-size="22" fill="#9aa3ad">Huiswerk Konijn · voorbeeldblad · tekeningen vrij te gebruiken</text></svg>')
PASTEL=['#ffe3d3','#dff3d8','#dcecff','#fff1c2','#f1e2ff','#d6f4f1','#ffdbe9','#e6efd0','#ffe9cc']
def tile(o,x,y,w,h,name,col,rot=0):
    s=min((w-30)/200,(h-24)/160)
    cx,cy=x+w/2,y+h/2
    o.append(f'<g transform="rotate({rot} {cx} {cy})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="28" fill="{col}" stroke="{O}" stroke-width="6"/>')
    o.append(f'<clipPath id="t{name}{int(x)}{int(y)}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="28"/></clipPath><g clip-path="url(#t{name}{int(x)}{int(y)})">')
    if name=='maan':o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#2f3e5c"/><circle cx="{x+30}" cy="{y+h-30}" r="3" fill="#fff"/><circle cx="{x+w-40}" cy="{y+h-40}" r="2.5" fill="#fff"/>')
    o.append(f'<g transform="translate({cx-100*s} {cy-80*s}) scale({s})">{D[name]}</g></g>')
    o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="28" fill="none" stroke="{O}" stroke-width="6"/></g>')
def wobble(o,y0,y1,c1,c2):
    # a soft meadow at the bottom of a panel
    o.append(f'<path d="M60 {y1-120} C300 {y1-190} 500 {y1-70} 760 {y1-140} C960 {y1-195} 1100 {y1-120} 1180 {y1-150} L1180 {y1} L60 {y1} Z" fill="{c1}"/>')
    o.append(f'<path d="M60 {y1-60} C360 {y1-120} 640 {y1-30} 900 {y1-80} C1040 {y1-105} 1130 {y1-80} 1180 {y1-90} L1180 {y1} L60 {y1} Z" fill="{c2}"/>')

def benoemen(svg,js):
    o=[];X0,Y0,X1,Y1=60,215,W-60,H-95
    bg=(f'<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd7f8"/><stop offset="1" stop-color="#dcf2ff"/></linearGradient>'
        f'<clipPath id="pan"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" rx="36"/></clipPath></defs>'
        f'<g clip-path="url(#pan)"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="url(#sk)"/>')
    head(o,'Wat zie je?','Zeg hoe elk prentje heet.',bg)
    # clouds
    for cx,cy,s in [(230,300,1),(980,280,.8),(640,1610,.0)]:
        if s:o.append(f'<g fill="#fff" opacity=".9"><ellipse cx="{cx}" cy="{cy}" rx="{90*s}" ry="{34*s}"/><ellipse cx="{cx-40*s}" cy="{cy-22*s}" rx="{48*s}" ry="{36*s}"/><ellipse cx="{cx+38*s}" cy="{cy-28*s}" rx="{56*s}" ry="{42*s}"/></g>')
    wobble(o,Y0,Y1,'#86db62','#48a640')
    o.append('</g>')
    names=['vos','kip','vis','zon','boom','huis','jas','wiel','maan'];rots=[-2,1.5,-1,2,-1.5,1,1.5,-2,1]
    B=[];tw,th=300,290;gx=(W-3*tw)/4;y0=380
    for i,n in enumerate(names):
        r,c=divmod(i,3);x=gx+c*(tw+gx);y=y0+r*(th+70)
        tile(o,x,y,tw,th,n,PASTEL[i],rots[i]);B.append([1,x-12,y-12,tw+24,th+24])
    foot(o);open(svg,'w').write('\n'.join(o));json.dump({'k':'name','w':W,'h':H,'s':B},open(js,'w'))

def verbinden(svg,js):
    o=[];X0,Y0,X1,Y1=60,215,W-60,H-95
    bg=(f'<defs><clipPath id="pan"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" rx="36"/></clipPath></defs>'
        f'<g clip-path="url(#pan)"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="#fff4dc"/>'
        + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffe3a8"/>' for x,y,r in [(1100,300,120),(140,1500,160),(1150,1250,70),(560,260,40)]))
    head(o,'Wat hoort bij elkaar?','Verbind het prentje met het woord.',bg)
    o.append('</g>')
    pics=['vis','zon','boom','maan','kip','huis'];words=['zon','huis','vis','kip','boom','maan']
    B=[];n=len(pics);rowh=(Y1-Y0-60)/n;tw,th=300,200
    for i,p in enumerate(pics):
        y=Y0+40+i*rowh+(rowh-th)/2
        tile(o,140,y,tw,th,p,PASTEL[i]);B.append([1,128,y-12,tw+24,th+24])
        o.append(f'<circle cx="{140+tw+50}" cy="{y+th/2}" r="14" fill="{O}"/>')
    for i,w in enumerate(words):
        y=Y0+40+i*rowh+(rowh-110)/2;bw=300;x=W-140-bw
        o.append(f'<circle cx="{x-50}" cy="{y+55}" r="14" fill="{O}"/>')
        o.append(f'<rect x="{x}" y="{y}" width="{bw}" height="110" rx="10" fill="#fff" stroke="#000" stroke-width="6"/>')
        o.append(f'<text x="{x+bw/2}" y="{y+76}" text-anchor="middle" {F} font-size="64" fill="#000">{w}</text>')
        B.append([2,x-12,y-12,bw+24,134])
    foot(o);open(svg,'w').write('\n'.join(o));json.dump({'k':'connect','w':W,'h':H,'s':B},open(js,'w'))
d=sys.argv[1]
benoemen(d+'/prentjes.svg',d+'/prentjes.json');verbinden(d+'/verbind.svg',d+'/verbind.json')

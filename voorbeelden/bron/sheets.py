# Benoemen ("Wat zie je?") and Verbinden (picture to word) example sheets: Benoemen portrait A4 at 150 dpi, Verbinden almost square.
# Not part of the site (see .assetsignore): a tool to redraw the examples. From the repo folder:
#   python3 -I voorbeelden/bron/sheets.py voorbeelden/bron          -> prentjes.svg/.json, verbind.svg/.json (and prints the EXAMPLES entries)
#   python3 -I voorbeelden/bron/space.py voorbeelden/bron/zonnestelsel.svg voorbeelden/bron/zonnestelsel.json
# The .json files hold the boxes ([group, x, y, w, h] in pixels); divide by the page size for EXAMPLES in assets/bladen.js.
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
    o.append(f'<text x="{W/2}" y="{H-22 if H<1400 else H-42}" text-anchor="middle" {F} font-size="22" fill="#9aa3ad">Huiswerk Konijn · voorbeeldblad · tekeningen vrij te gebruiken</text></svg>')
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

def ex(k,B,l=None):
    # the EXAMPLES entry for assets/bladen.js: boxes divided by the page size, 3 decimals
    r=lambda v:f'{v:.3f}'.lstrip('0')
    s=','.join(f'[{g},{r(x/W)},{r(y/H)},{r(w/W)},{r(h/H)}]' for g,x,y,w,h in B)
    return f"{{k:'{k}',"+(f"l:{json.dumps(l,separators=(',',':'))}," if l else '')+f"s:[{s}]}}"

def benoemen(svg,js):
    # 12 pictures, 3 by 4: few easy words, clusters (sl, sn, sp, tr, sch), long vowels and diphthongs (ui, ei, eeuw, ee, eu, aa)
    # and two or more syllables; muis/huis and slak/slang sound alike on purpose (not next to each other)
    o=[];X0,Y0,X1,Y1=60,215,W-60,H-95
    bg=(f'<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd7f8"/><stop offset="1" stop-color="#dcf2ff"/></linearGradient>'
        f'<clipPath id="pan"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" rx="36"/></clipPath></defs>'
        f'<g clip-path="url(#pan)"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="url(#sk)"/>')
    head(o,'Wat zie je?','Zeg hoe elk prentje heet.',bg)
    wobble(o,Y0,Y1,'#86db62','#48a640')
    o.append('</g>')
    names=['muis','sneeuwpop','slang','trein','sleutel','huis','spin','paraplu','slak','eekhoorn','wortel','schaar']
    cols=['#ffe3d3','#dcecff','#fff1c2','#dff3d8','#f1e2ff','#d6f4f1','#fff1c2','#ffdbe9','#dff3d8','#ffe9cc','#e6efd0','#dcecff']
    rots=[-2,1.5,-1,2,-1.5,1,1.5,-2,1,-1,2,-1.5]
    B=[];tw,th=300,262;gx=(W-3*tw)/4;y0=262
    for i,n in enumerate(names):
        r,c=divmod(i,3);x=gx+c*(tw+gx);y=y0+r*(th+68)
        tile(o,x,y,tw,th,n,cols[i],rots[i]);B.append([1,x-12,y-12,tw+24,th+24])
    foot(o);open(svg,'w').write('\n'.join(o));json.dump({'k':'name','w':W,'h':H,'s':B},open(js,'w'))
    print('prentjes:'+ex('name',B))

def verbinden(svg,js):
    # 10 pictures to 10 words in two bands of five. Look-alike words in the same band (vis/vos, beer/peer, boom/boot),
    # so the child has to read the whole word, not guess from the first letter; clusters (sch, str), oe, ij, and two syllables.
    # An almost square page: it fills the width of a phone, so every word box is 44 px or more to tap.
    global W,H
    W0,H0=W,H;W,H=1240,1290
    o=[];X0,Y0,X1,Y1=16,200,W-16,H-58
    bg=(f'<defs><clipPath id="pan"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" rx="36"/></clipPath></defs>'
        f'<g clip-path="url(#pan)"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="#fff4dc"/>'
        + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffe3a8"/>' for x,y,r in [(1220,230,90),(20,1220,100)]))
    head(o,'Wat hoort bij elkaar?','Verbind het prentje met het woord.',bg)
    o.append('</g>')
    bands=[(['vis','beer','schoen','vos','peer'],['peer','vos','beer','vis','schoen']),
           (['boot','lepel','boom','strik','konijn'],['boom','strik','konijn','lepel','boot'])]
    tw,th,bh,gap,pad=214,200,148,100,10;cw=(X1-X0-20)/5;band=th+gap+bh+40
    pics,words=[],[]
    for b,(ps,ws) in enumerate(bands):
        yb=Y0+10+b*(band+32)
        o.append(f'<rect x="{X0+10}" y="{yb}" width="{X1-X0-20}" height="{band}" rx="30" fill="#fffaf0" stroke="#f3d79a" stroke-width="4"/>')
        for i,(p,w) in enumerate(zip(ps,ws)):
            x=X0+10+i*cw+(cw-tw)/2;y=yb+20
            tile(o,x,y,tw,th,p,PASTEL[(i+3*b)%len(PASTEL)]);pics.append((p,[1,x-pad,y-pad,tw+2*pad,th+2*pad]))
            o.append(f'<circle cx="{x+tw/2}" cy="{y+th+29}" r="13" fill="{O}"/>')
            y=yb+20+th+gap
            o.append(f'<circle cx="{x+tw/2}" cy="{y-29}" r="13" fill="{O}"/>')
            o.append(f'<rect x="{x}" y="{y}" width="{tw}" height="{bh}" rx="10" fill="#fff" stroke="#000" stroke-width="6"/>')
            o.append(f'<text x="{x+tw/2}" y="{y+bh/2+17}" text-anchor="middle" {F} font-size="55" fill="#000">{w}</text>')
            words.append((w,[2,x-pad,y-pad,tw+2*pad,bh+2*pad]))
    B=[b for _,b in pics]+[b for _,b in words]
    l=[[i,len(pics)+[w for w,_ in words].index(p)] for i,(p,_) in enumerate(pics)]
    foot(o);open(svg,'w').write('\n'.join(o));json.dump({'k':'connect','w':W,'h':H,'s':B,'l':l},open(js,'w'))
    print('pictures: '+' '.join(p for p,_ in pics)+'  words: '+' '.join(w for w,_ in words))
    print('verbind:'+ex('connect',B,l))
    W,H=W0,H0
d=sys.argv[1]
benoemen(d+'/prentjes.svg',d+'/prentjes.json');verbinden(d+'/verbind.svg',d+'/verbind.json')

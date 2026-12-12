# Demir sheets (derde kleuterklas, see demir/doelen.md): our own drawings, portrait A4 at 150 dpi, same style as sheets.py.
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/demir.py voorbeelden/bron    -> egypte, toen-en-nu, wereldbol (.svg and .json)
# Then render each with render.js (see sheets.py) to voorbeelden/<name>.jpg and <name>-klein.jpg (width 300),
# and copy the boxes (the .json, divided by the page size) into EXAMPLES in verbind.html.
import sys,json,math
sys.path.insert(0,sys.argv[1]);from draw import D as D0,O,S
W,H=1240,1754
F='font-family="Andika, Fredoka, sans-serif"'
PASTEL=['#ffe3d3','#dff3d8','#dcecff','#fff1c2','#f1e2ff','#d6f4f1','#ffdbe9','#e6efd0','#ffe9cc']
SAND='#e9c27a';SANDD='#c9984a'

# --- drawings in a 200x160 box ---
D=dict(D0)
D['piramide']=(f'<path d="M20 145 L100 30 L180 145 Z" fill="{SAND}" {S}/><path d="M100 30 L180 145 L120 145 Z" fill="{SANDD}" stroke="none"/>'
  +''.join(f'<line x1="{100-(y-30)*0.696:.0f}" y1="{y}" x2="{100+(y-30)*0.696:.0f}" y2="{y}" stroke="{O}" stroke-width="2.5"/>' for y in (60,88,116))
  +f'<path d="M20 145 L100 30 L180 145 Z" fill="none" {S}/><path d="M88 47 L100 30 L112 47 Z" fill="#ffd23f" {S}/>')
D['farao']=(f'<path d="M55 150 L60 70 C60 30 140 30 140 70 L145 150 Z" fill="#2d7ff9" {S}/>'
  +''.join(f'<path d="M{58+i*2} {80+i*16} L{142-i*2} {80+i*16}" stroke="#ffd23f" stroke-width="7"/>' for i in range(5))
  +f'<path d="M72 62 C72 40 128 40 128 62 L128 110 C128 128 72 128 72 110 Z" fill="#e0a872" {S}/>'
  +f'<path d="M66 60 C70 30 130 30 134 60 Z" fill="#ffd23f" {S}/><path d="M100 32 L94 46 L106 46 Z" fill="#d9534f" {S}/>'
  +f'<path d="M84 76 L94 76 M106 76 L116 76" stroke="{O}" stroke-width="4" stroke-linecap="round"/><circle cx="89" cy="82" r="4" fill="{O}"/><circle cx="111" cy="82" r="4" fill="{O}"/>'
  +f'<path d="M90 100 C96 106 104 106 110 100" fill="none" {S}/><rect x="93" y="122" width="14" height="26" rx="4" fill="#2d7ff9" {S}/>')
D['kameel']=(f'<path d="M40 95 C40 70 60 60 75 62 C82 40 108 40 112 62 C125 62 140 70 145 90 L150 100 L40 100 Z" fill="#d9a35b" {S}/>'
  +f'<path d="M142 92 L158 45 L175 42 L182 52 L168 56 L156 98 Z" fill="#d9a35b" {S}/><circle cx="172" cy="48" r="3" fill="{O}"/>'
  +f'<path d="M55 98 L52 150 M72 100 L72 150 M122 100 L122 150 M140 98 L142 150" stroke="{O}" stroke-width="8" stroke-linecap="round"/>'
  +f'<path d="M55 98 L52 150 M72 100 L72 150 M122 100 L122 150 M140 98 L142 150" stroke="#d9a35b" stroke-width="4" stroke-linecap="round"/>'
  +f'<path d="M40 88 C30 92 28 104 32 112" fill="none" {S}/>')
D['mummie']=(f'<path d="M70 150 L65 70 C62 30 138 30 135 70 L130 150 Z" fill="#f3eee0" {S}/>'
  +''.join(f'<path d="M{66+(i%2)*2} {60+i*12} L{134-(i%2)*2} {66+i*12}" stroke="#c9bfa6" stroke-width="3"/>' for i in range(8))
  +f'<rect x="78" y="52" width="44" height="18" rx="8" fill="{O}"/><circle cx="90" cy="61" r="5" fill="#fff"/><circle cx="110" cy="61" r="5" fill="#fff"/><circle cx="91" cy="62" r="2.4" fill="{O}"/><circle cx="111" cy="62" r="2.4" fill="{O}"/>'
  +f'<path d="M70 150 L65 70 C62 30 138 30 135 70 L130 150 Z" fill="none" {S}/>')
D['krokodil']=(f'<path d="M15 100 C40 80 120 78 150 88 L192 92 L192 104 L150 108 C120 120 50 120 15 100 Z" fill="#5aa84a" {S}/>'
  +''.join(f'<path d="M{40+i*16} 86 l6 -10 l6 10" fill="#3f8a35" {S}/>' for i in range(6))
  +f'<path d="M152 104 l5 6 l5 -6 l5 6 l5 -6 l5 6 l5 -6" fill="#fff" stroke="{O}" stroke-width="2"/>'
  +f'<circle cx="150" cy="82" r="9" fill="#5aa84a" {S}/><circle cx="152" cy="81" r="4" fill="{O}"/>'
  +f'<path d="M60 112 L52 132 M120 112 L126 132" stroke="{O}" stroke-width="8" stroke-linecap="round"/><path d="M60 112 L52 132 M120 112 L126 132" stroke="#5aa84a" stroke-width="4" stroke-linecap="round"/>'
  +f'<path d="M0 140 C40 132 80 146 120 138 C160 130 190 142 200 138" fill="none" stroke="#5fb4e6" stroke-width="6" stroke-linecap="round"/>')
D['palmboom']=(f'<path d="M95 152 C88 110 92 80 104 52" fill="none" stroke="{O}" stroke-width="16" stroke-linecap="round"/><path d="M95 152 C88 110 92 80 104 52" fill="none" stroke="#a8743f" stroke-width="10" stroke-linecap="round"/>'
  +''.join(f'<path d="M104 52 Q{104+dx*0.6} {52+dy-20} {104+dx} {52+dy} Q{104+dx*0.5} {52+dy*0.4} 104 56 Z" fill="#4daa4a" {S}/>' for dx,dy in [(-70,10),(70,14),(-50,-30),(55,-28),(-10,-40)])
  +f'<circle cx="98" cy="60" r="7" fill="#8a5a35" {S}/><circle cx="111" cy="62" r="7" fill="#8a5a35" {S}/>'
  +f'<path d="M50 152 L150 152" stroke="{SAND}" stroke-width="8" stroke-linecap="round"/>')
D['boot']=(f'<path d="M20 100 C50 135 150 135 180 100 Z" fill="#d9a35b" {S}/><path d="M30 106 C60 124 140 124 170 106" fill="none" stroke="#a8743f" stroke-width="3"/>'
  +f'<line x1="100" y1="100" x2="100" y2="20" {S}/><path d="M104 26 L160 92 L104 92 Z" fill="#fff" {S}/>'
  +f'<path d="M10 140 C40 132 70 146 100 138 C130 130 160 144 192 136" fill="none" stroke="#5fb4e6" stroke-width="6" stroke-linecap="round"/>')
D['papyrus']=(f'<rect x="40" y="35" width="120" height="100" fill="#f1dca4" {S}/><rect x="28" y="28" width="16" height="114" rx="8" fill="#d9b86c" {S}/><rect x="156" y="28" width="16" height="114" rx="8" fill="#d9b86c" {S}/>'
  +f'<circle cx="68" cy="60" r="8" fill="none" {S}/><circle cx="68" cy="60" r="3" fill="{O}"/>'
  +f'<path d="M92 68 C96 52 112 52 116 60 L124 56 L118 66 C112 72 98 72 92 68 Z" fill="none" {S}/>'
  +f'<path d="M140 50 L140 72 M134 56 L146 56" {S}/>'
  +f'<path d="M58 100 Q66 88 74 100 Q82 112 90 100" fill="none" {S}/><rect x="104" y="90" width="18" height="18" fill="none" {S}/><path d="M134 112 L142 90 L150 112 Z" fill="none" {S}/>')
D['graan']=(''.join(f'<path d="M{100+dx} 150 C{100+dx*0.8} 110 {100+dx*1.6} 70 {100+dx*2.2} 40" fill="none" stroke="#b8914f" stroke-width="4" stroke-linecap="round"/>'
  +''.join(f'<ellipse cx="{100+dx*2.2-(k%2*2-1)*7+dx*0.2*k}" cy="{44+k*11}" rx="5" ry="9" transform="rotate({(k%2*2-1)*-30} {100+dx*2.2-(k%2*2-1)*7+dx*0.2*k} {44+k*11})" fill="#f2c94c" stroke="{O}" stroke-width="2.5"/>' for k in range(5)) for dx in (-18,0,18))
  +f'<path d="M78 120 C90 128 110 128 122 120" fill="none" stroke="#d9534f" stroke-width="8" stroke-linecap="round"/>')
D['grot']=(f'<path d="M10 150 C20 60 60 25 100 25 C150 25 185 70 192 150 Z" fill="#9a8f84" {S}/><path d="M60 150 C62 100 80 80 100 80 C124 80 140 100 142 150 Z" fill="#3a3330" {S}/>'
  +f'<path d="M40 60 L52 66 M150 62 L138 70 M120 40 L128 50" stroke="#6f655c" stroke-width="4" stroke-linecap="round"/>'
  +f'<path d="M92 150 L100 128 L108 150 Z" fill="#f6a623" {S}/><path d="M96 150 L100 138 L104 150 Z" fill="#ffd23f"/>')
D['vuur']=(f'<path d="M100 20 C130 55 150 75 145 110 C142 135 122 148 100 148 C78 148 58 135 55 110 C52 85 70 70 78 50 C84 70 92 76 96 80 C96 60 96 40 100 20 Z" fill="#f05a28" {S}/>'
  +f'<path d="M100 70 C118 92 126 106 122 124 C118 138 108 142 100 142 C90 142 80 136 78 124 C76 110 88 100 100 70 Z" fill="#ffd23f"/>'
  +f'<path d="M40 150 L160 132 M40 132 L160 150" stroke="#8a5a35" stroke-width="12" stroke-linecap="round"/><path d="M40 150 L160 132 M40 132 L160 150" fill="none" stroke="{O}" stroke-width="2"/>')
D['speer']=(f'<line x1="30" y1="140" x2="160" y2="30" stroke="{O}" stroke-width="12" stroke-linecap="round"/><line x1="30" y1="140" x2="160" y2="30" stroke="#a8743f" stroke-width="7" stroke-linecap="round"/>'
  +f'<path d="M150 38 L185 12 L170 52 Z" fill="#9aa3ad" {S}/><path d="M146 44 L156 34" stroke="#c9a26a" stroke-width="10"/>'
  +f'<path d="M146 44 L156 34" stroke="{O}" stroke-width="2"/>')
D['hieroglief']=(f'<rect x="40" y="18" width="120" height="134" rx="14" fill="#cdbfa8" {S}/>'
  +f'<circle cx="75" cy="48" r="10" fill="none" {S}/><circle cx="75" cy="48" r="4" fill="{O}"/>'
  +f'<path d="M108 58 C112 40 132 40 134 50 L144 46 L136 58 C128 64 114 64 108 58 Z" fill="none" {S}/>'
  +f'<path d="M60 92 Q70 78 80 92 Q90 106 100 92" fill="none" {S}/><path d="M118 104 L130 80 L142 104 Z" fill="none" {S}/>'
  +f'<path d="M64 128 L86 128 M75 118 L75 140" {S}/><rect x="110" y="118" width="22" height="22" fill="none" {S}/>')
D['lamp']=(f'<path d="M100 20 C135 20 152 45 150 72 C148 92 128 102 124 120 L76 120 C72 102 52 92 50 72 C48 45 65 20 100 20 Z" fill="#ffe066" {S}/>'
  +f'<rect x="76" y="120" width="48" height="26" rx="5" fill="#9aa3ad" {S}/><path d="M76 129 L124 129 M76 138 L124 138" stroke="{O}" stroke-width="3"/>'
  +f'<path d="M88 118 L88 92 C88 72 112 72 112 92 L112 118" fill="none" stroke="#e0a800" stroke-width="4" stroke-linecap="round"/>'
  +''.join(f'<line x1="{100+80*math.cos(a):.0f}" y1="{70+80*math.sin(a):.0f}" x2="{100+94*math.cos(a):.0f}" y2="{70+94*math.sin(a):.0f}" stroke="#e0a800" stroke-width="5" stroke-linecap="round"/>' for a in (-2.6,-2.0,-1.57,-1.1,-0.5)))
D['boek']=(f'<path d="M100 40 C80 28 50 28 25 36 L25 140 C50 132 80 132 100 144 Z" fill="#fff" {S}/><path d="M100 40 C120 28 150 28 175 36 L175 140 C150 132 120 132 100 144 Z" fill="#fff" {S}/>'
  +''.join(f'<path d="M40 {58+i*16} C55 {54+i*16} 70 {54+i*16} 88 {60+i*16} M112 {60+i*16} C130 {54+i*16} 145 {54+i*16} 160 {58+i*16}" fill="none" stroke="#9aa3ad" stroke-width="3"/>' for i in range(4))
  +f'<path d="M25 140 C50 132 80 132 100 144 C120 132 150 132 175 140 L175 150 C150 142 120 142 100 154 C80 142 50 142 25 150 Z" fill="#d9534f" {S}/>')
D['auto']=(f'<path d="M20 120 L20 95 C20 88 26 84 34 82 L60 78 L80 52 C84 47 90 45 96 45 L140 45 C148 45 152 48 156 54 L170 80 C182 82 188 88 188 98 L188 120 Z" fill="#2d7ff9" {S}/>'
  +f'<path d="M88 58 L98 54 L120 54 L120 78 L74 78 Z" fill="#bfe1f0" {S}/><path d="M128 54 L144 54 L156 78 L128 78 Z" fill="#bfe1f0" {S}/>'
  +f'<circle cx="58" cy="122" r="18" fill="{O}"/><circle cx="58" cy="122" r="8" fill="#ccc"/><circle cx="152" cy="122" r="18" fill="{O}"/><circle cx="152" cy="122" r="8" fill="#ccc"/>'
  +f'<rect x="176" y="92" width="10" height="8" rx="2" fill="#ffe066"/>')
D['winkelkar']=(f'<path d="M15 30 L40 30 L60 110 L160 110" fill="none" stroke="{O}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
  +f'<path d="M46 50 L180 50 L166 96 L58 96 Z" fill="#dcecff" {S}/>'
  +''.join(f'<line x1="{x}" y1="50" x2="{x-4}" y2="96" stroke="{O}" stroke-width="3"/>' for x in (80,110,140))
  +f'<path d="M58 73 L172 73" stroke="{O}" stroke-width="3"/>'
  +f'<circle cx="72" cy="132" r="11" fill="{O}"/><circle cx="148" cy="132" r="11" fill="{O}"/>'
  +f'<circle cx="95" cy="40" r="14" fill="#d9534f" {S}/><path d="M118 48 L128 20 L140 48 Z" fill="#ff8a1f" {S}/>')
D['abc']=(f'<rect x="20" y="40" width="160" height="90" rx="12" fill="#fff" {S}/>'
  +f'<text x="60" y="110" text-anchor="middle" {F} font-size="64" font-weight="bold" fill="#d9534f">a</text>'
  +f'<text x="100" y="110" text-anchor="middle" {F} font-size="64" font-weight="bold" fill="#2d7ff9">b</text>'
  +f'<text x="140" y="110" text-anchor="middle" {F} font-size="64" font-weight="bold" fill="#1fa553">c</text>')

# --- page parts (as in sheets.py) ---
def head(o,title,sub,bg):
    o.append(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">')
    o.append(f'<rect width="{W}" height="{H}" fill="#fffdf8"/>')
    o.append(f'<text x="{W/2}" y="112" text-anchor="middle" {F} font-size="64" font-weight="bold" fill="{O}">{title}</text>')
    o.append(f'<text x="{W/2}" y="168" text-anchor="middle" {F} font-size="34" fill="#5a6b7d">{sub}</text>')
    o.append(bg)
def foot(o):
    # Demir the ant signs every sheet, bottom left
    o.append(f'<g transform="translate(150 {H-60}) scale(3)">{ANT}</g>')
    o.append(f'<text x="{W/2}" y="{H-42}" text-anchor="middle" {F} font-size="22" fill="#9aa3ad">KlimSlim · Demir · tekeningen vrij te gebruiken</text></svg>')
ANT=('<ellipse cx="-10" cy="-10" rx="7.5" ry="6" fill="#a8432b"/><circle cx="-2.4" cy="-9.4" r="1.8" fill="#8a3420"/><ellipse cx="2.4" cy="-10.4" rx="4.6" ry="3.8" fill="#a8432b"/>'
  '<g stroke="#5a2416" stroke-width="1.5" stroke-linecap="round"><line x1="-2" y1="-8" x2="-6" y2="0"/><line x1="2" y1="-8" x2="1" y2="0"/><line x1="5" y1="-8" x2="8" y2="0"/></g>'
  '<g fill="none" stroke="#5a2416" stroke-width="1.2" stroke-linecap="round"><path d="M9,-20 Q7,-26 3,-28"/><path d="M12,-20 Q14,-27 18,-28"/></g>'
  '<circle cx="11" cy="-15" r="6.4" fill="#b84d31"/><circle cx="13" cy="-16.6" r="2.5" fill="#fff"/><circle cx="13.7" cy="-16.4" r="1.4" fill="#1d2b3a"/>'
  '<path d="M13.4,-12.6 Q15.4,-11.2 16.8,-13" fill="none" stroke="#1d2b3a" stroke-width="1" stroke-linecap="round"/>')
def tile(o,x,y,w,h,name,col,rot=0):
    s=min((w-30)/200,(h-24)/160);cx,cy=x+w/2,y+h/2;cid=f't{name}{int(x)}{int(y)}'
    o.append(f'<g transform="rotate({rot} {cx} {cy})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="28" fill="{col}" stroke="{O}" stroke-width="6"/>')
    o.append(f'<clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="28"/></clipPath><g clip-path="url(#{cid})">')
    o.append(f'<g transform="translate({cx-100*s} {cy-80*s}) scale({s})">{D[name]}</g></g>')
    o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="28" fill="none" stroke="{O}" stroke-width="6"/></g>')
def panel(fill):
    X0,Y0,X1,Y1=60,215,W-60,H-95
    return X0,Y0,X1,Y1,(f'<defs><clipPath id="pan"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" rx="36"/></clipPath></defs>'
        f'<g clip-path="url(#pan)"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="{fill}"/>')

# --- Benoemen: Egypte (5.1.2, 4.1.1) ---
def egypte(svg,js):
    o=[];X0,Y0,X1,Y1,bg=panel('#fff1d6')
    bg+=(f'<path d="M{X0} {Y1-150} C300 {Y1-210} 600 {Y1-110} 900 {Y1-170} C1050 {Y1-200} 1150 {Y1-160} {X1} {Y1-175} L{X1} {Y1} L{X0} {Y1} Z" fill="#f3d79a"/>'
         f'<path d="M{X0} {Y1-70} C350 {Y1-110} 700 {Y1-40} {X1} {Y1-90} L{X1} {Y1} L{X0} {Y1} Z" fill="#5fb4e6"/>')
    head(o,'Egypte','Zeg hoe elk prentje heet.',bg);o.append('</g>')
    names=['piramide','farao','kameel','mummie','krokodil','palmboom','boot','papyrus','graan'];rots=[-2,1.5,-1,2,-1.5,1,1.5,-2,1]
    B=[];tw,th=300,300;gx=(W-3*tw)/4;y0=290
    for i,n in enumerate(names):
        r,c=divmod(i,3);x=gx+c*(tw+gx);y=y0+r*(th+100)
        tile(o,x,y,tw,th,n,PASTEL[i],rots[i]);B.append([1,x-12,y-12,tw+24,th+24])
    foot(o);open(svg,'w').write('\n'.join(o));json.dump({'k':'name','w':W,'h':H,'s':B},open(js,'w'))

# --- Verbinden: toen en nu (5.1.1, 5.1.2, 5.2.1), pictures on both sides ---
def toen(svg,js):
    o=[];X0,Y0,X1,Y1,bg=panel('#f4ecff')
    head(o,'Toen en nu','Wat hoort bij elkaar?',bg);o.append('</g>')
    o.append(f'<text x="290" y="290" text-anchor="middle" {F} font-size="48" font-weight="bold" fill="#8b5cf6">toen</text>')
    o.append(f'<text x="{W-290}" y="290" text-anchor="middle" {F} font-size="48" font-weight="bold" fill="#1b6fd8">nu</text>')
    left=['grot','vuur','papyrus','kameel','speer','hieroglief'];right=['auto','boek','huis','abc','lamp','winkelkar']
    B=[];n=6;top=320;rowh=(Y1-30-top)/n;tw,th=270,180
    for i,p in enumerate(left):
        y=top+i*rowh+(rowh-th)/2;x=155
        tile(o,x,y,tw,th,p,'#efe3ff',(-1.2,1,-.6,1.4,-1,.8)[i]);B.append([1,x-12,y-12,tw+24,th+24])
        o.append(f'<circle cx="{x+tw+46}" cy="{y+th/2}" r="14" fill="{O}"/>')
    for i,p in enumerate(right):
        y=top+i*rowh+(rowh-th)/2;x=W-155-tw
        o.append(f'<circle cx="{x-46}" cy="{y+th/2}" r="14" fill="{O}"/>')
        tile(o,x,y,tw,th,p,'#dcecff',(1,-1.4,.6,-.8,1.2,-1)[i]);B.append([2,x-12,y-12,tw+24,th+24])
    foot(o);open(svg,'w').write('\n'.join(o));json.dump({'k':'connect','w':W,'h':H,'s':B},open(js,'w'))

# --- Verbergen: de wereldbol (4.1.1, 4.1.2, 4.1.4) ---
def wereld(svg,js):
    o=[];X0,Y0,X1,Y1,bg=panel('#e8f4ff')
    bg+=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff"/>' for x,y,r in [(140,300,4),(1080,330,5),(1120,1500,4),(170,1420,5),(980,1580,3),(250,980,3)])
    head(o,'De wereldbol','Wat zit eronder?',bg);o.append('</g>')
    cx,cy,R=620,960,420
    o.append(f'<defs><clipPath id="globe"><circle cx="{cx}" cy="{cy}" r="{R}"/></clipPath></defs>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="#4f9fe0"/><g clip-path="url(#globe)">')
    # our own simple shapes: Europe on top, Africa below it, a bit of Asia to the right
    europe='M440 690 C470 640 520 620 560 640 C600 610 650 600 700 615 C760 600 820 620 840 660 C850 700 820 730 780 735 C740 760 700 750 670 770 C640 790 600 785 580 760 C540 770 500 760 480 735 C455 730 435 715 440 690 Z'
    africa='M500 820 C560 790 640 795 700 815 C750 830 790 860 800 910 C815 960 780 1000 770 1050 C760 1110 730 1170 690 1220 C665 1250 640 1255 625 1225 C605 1180 610 1120 590 1080 C570 1040 520 1020 495 980 C470 940 460 860 500 820 Z'
    asia='M880 640 C940 630 1010 660 1040 700 L1040 900 C1000 880 960 860 930 820 C900 790 870 760 860 720 C850 690 855 655 880 640 Z'
    for d in (europe,africa,asia):o.append(f'<path d="{d}" fill="#6fbf4a" stroke="#3f8a35" stroke-width="5"/>')
    o.append('<path d="M705 1010 C712 960 720 900 735 850 C742 830 752 820 760 812" fill="none" stroke="#2d7ff9" stroke-width="9" stroke-linecap="round"/>')  # de Nijl
    o.append(f'<ellipse cx="{cx}" cy="{cy-R+40}" rx="260" ry="80" fill="#fff" stroke="#cfe3f2" stroke-width="4"/>')   # Noordpool
    o.append(f'<ellipse cx="{cx}" cy="{cy+R-40}" rx="280" ry="85" fill="#fff" stroke="#cfe3f2" stroke-width="4"/>')   # Zuidpool
    o.append('<circle cx="585" cy="690" r="12" fill="#d9534f" stroke="#fff" stroke-width="4"/>')                     # België
    o.append(f'<ellipse cx="{cx-150}" cy="{cy-220}" rx="70" ry="150" fill="#fff" opacity=".18" transform="rotate(30 {cx-150} {cy-220})"/></g>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{O}" stroke-width="8"/>')
    # labels with a line to what they name; the boxes are what Verbergen hides
    labels=[('Noordpool',cx,330,cx,cy-R+40),('Zuidpool',cx,1560,cx,cy+R-40),('België',260,560,585,690),
            ('land',255,1120,560,950),('water',1000,1180,880,1050),('de Nijl',1000,860,735,880)]
    B=[]
    for t,lx,ly,tx,ty in labels:
        bw=max(190,len(t)*34+50);bh=86;x=lx-bw/2;y=ly-bh/2
        ex,ey=(lx,ly+bh/2) if ty>ly+bh/2 else ((lx,ly-bh/2) if ty<ly-bh/2 else ((x+bw,ly) if tx>lx else (x,ly)))
        o.append(f'<line x1="{ex}" y1="{ey}" x2="{tx}" y2="{ty}" stroke="{O}" stroke-width="4"/><circle cx="{tx}" cy="{ty}" r="8" fill="{O}"/>')
        o.append(f'<rect x="{x}" y="{y}" width="{bw}" height="{bh}" rx="14" fill="#fff" stroke="{O}" stroke-width="5"/>')
        o.append(f'<text x="{lx}" y="{ly+20}" text-anchor="middle" {F} font-size="54" fill="{O}">{t}</text>')
        B.append([1,x-8,y-8,bw+16,bh+16])
    foot(o);open(svg,'w').write('\n'.join(o));json.dump({'k':'hide','w':W,'h':H,'s':B},open(js,'w'))

d=sys.argv[1]
egypte(d+'/egypte.svg',d+'/egypte.json');toen(d+'/toen-en-nu.svg',d+'/toen-en-nu.json');wereld(d+'/wereldbol.svg',d+'/wereldbol.json')

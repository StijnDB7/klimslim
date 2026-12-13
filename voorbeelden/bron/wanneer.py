# Demir sheet "Wanneer was dat?" (derde kleuterklas, tijd: demir/doelen.md 5.1): connect a thing to the time it belongs to.
# Right: 6 times that stay (in time order, top to bottom, each with how long ago), left: 12 things, two per time, mixed. Our own drawings.
# The dinosaurs are a time of their own, never with the cave people (they never met).
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/wanneer.py voorbeelden/bron   -> wanneer.svg and wanneer.json (boxes, keep and ans for EXAMPLES)
# Then render with render.js (see sheets.py) to voorbeelden/wanneer.jpg and wanneer-klein.jpg (width 300).
import sys,json,math
sys.path.insert(0,sys.argv[1])
import demir
from demir import D,O,S,F,W,H,head,foot,tile,panel

def sub(name,x,y,k):
    '''another drawing, moved and scaled inside a 200x160 box'''
    return f'<g transform="translate({x} {y}) scale({k})">{D[name]}</g>'

SKIN='#e8b48a';HAIR='#5a3a22';ROCK='#9a8f84';ROCKD='#6f655c';STEEL='#b8c2cc';STEELD='#8a96a3'

# --- the things (left) ---
D['mammoet']=(f'<path d="M66 100 L64 146 M84 104 L84 146 M132 104 L132 146 M152 100 L154 146" stroke="{O}" stroke-width="20" stroke-linecap="round"/>'
  +f'<path d="M66 100 L64 146 M84 104 L84 146 M132 104 L132 146 M152 100 L154 146" stroke="#8a5a35" stroke-width="12" stroke-linecap="round"/>'
  +f'<path d="M58 80 C56 46 92 30 124 32 C158 34 178 56 176 86 C175 104 160 112 130 112 L84 112 C66 112 59 98 58 80 Z" fill="#8a5a35" {S}/>'
  +''.join(f'<path d="M{x} {y} q4 8 0 16" fill="none" stroke="#5e3a1f" stroke-width="3" stroke-linecap="round"/>' for x,y in [(100,44),(122,40),(144,46),(162,60),(112,70),(136,66),(156,84)])
  +f'<path d="M44 92 C30 112 28 134 42 144 C50 150 58 142 52 134" fill="none" stroke="{O}" stroke-width="20" stroke-linecap="round"/>'
  +f'<path d="M44 92 C30 112 28 134 42 144 C50 150 58 142 52 134" fill="none" stroke="#8a5a35" stroke-width="12" stroke-linecap="round"/>'
  +f'<circle cx="58" cy="70" r="30" fill="#8a5a35" {S}/><path d="M64 46 C80 40 92 54 86 72 C80 84 66 80 66 70 Z" fill="#7a4c2b" {S}/>'
  +f'<path d="M50 92 C46 118 64 136 92 130" fill="none" stroke="{O}" stroke-width="12" stroke-linecap="round"/>'
  +f'<path d="M50 92 C46 118 64 136 92 130" fill="none" stroke="#fff8e6" stroke-width="6" stroke-linecap="round"/>'
  +f'<circle cx="48" cy="66" r="4.5" fill="{O}"/><path d="M44 38 q6 -10 12 -2 q6 -10 12 0" fill="none" stroke="#5e3a1f" stroke-width="3" stroke-linecap="round"/>')
D['grotschildering']=(f'<path d="M14 40 C30 18 80 22 104 16 C140 10 180 20 190 48 C198 76 186 120 192 140 C170 152 120 146 96 150 C60 154 24 152 10 136 C4 104 2 66 14 40 Z" fill="#dcc29a" {S}/>'
  +f'<path d="M30 44 l14 4 M150 128 l18 -4 M168 40 l10 8" stroke="#b89a6e" stroke-width="4" stroke-linecap="round"/>'
  # a bison in red earth paint
  +f'<path d="M48 92 C46 70 66 60 92 62 C116 64 130 72 132 88 C134 102 120 108 100 108 L66 108 C54 108 48 102 48 92 Z" fill="#b5452b"/>'
  +f'<path d="M46 82 C36 78 30 86 34 96 C38 104 48 102 50 96 Z" fill="#b5452b"/><path d="M38 78 C34 68 40 64 46 70 M50 74 C52 64 58 64 58 72" fill="none" stroke="#b5452b" stroke-width="4" stroke-linecap="round"/>'
  +f'<path d="M64 106 L60 128 M78 108 L78 130 M112 106 L114 128 M124 102 L130 124" stroke="#b5452b" stroke-width="6" stroke-linecap="round"/>'
  +f'<path d="M132 86 C142 88 146 98 140 106" fill="none" stroke="#b5452b" stroke-width="4" stroke-linecap="round"/>'
  # a hand print
  +f'<g fill="#7a3a22"><ellipse cx="160" cy="76" rx="13" ry="15"/>'
  +''.join(f'<rect x="{x-3.5}" y="{y}" width="7" height="20" rx="3.5" transform="rotate({r} {x} {y+20})"/>' for x,y,r in [(150,48,-12),(157,44,-4),(164,44,4),(171,48,12)])
  +f'<rect x="141" y="72" width="7" height="18" rx="3.5" transform="rotate(-50 145 88)"/></g>')
D['zwaard']=(f'<path d="M150 18 L166 22 L70 128 L58 118 Z" fill="{STEEL}" {S}/><path d="M160 22 L66 124" stroke="#e6ebf0" stroke-width="3"/>'
  +f'<path d="M44 104 L78 138" stroke="{O}" stroke-width="14" stroke-linecap="round"/><path d="M44 104 L78 138" stroke="#c9a227" stroke-width="8" stroke-linecap="round"/>'
  +f'<path d="M58 124 L40 142" stroke="{O}" stroke-width="12" stroke-linecap="round"/><path d="M58 124 L40 142" stroke="#8a5a35" stroke-width="6" stroke-linecap="round"/>'
  +f'<circle cx="36" cy="146" r="7" fill="#c9a227" {S}/>'
  +f'<path d="M96 40 L172 40 L172 84 C172 118 134 144 134 144 C134 144 96 118 96 84 Z" fill="#d9534f" {S}/>'
  +f'<path d="M134 46 L134 136 M102 76 L166 76" stroke="#ffd23f" stroke-width="10"/>'
  +f'<path d="M96 40 L172 40 L172 84 C172 118 134 144 134 144 C134 144 96 118 96 84 Z" fill="none" {S}/>')
D['kroon']=(f'<path d="M36 116 L28 50 L68 82 L100 34 L132 82 L172 50 L164 116 Z" fill="#ffd23f" {S}/>'
  +f'<rect x="34" y="110" width="132" height="30" rx="6" fill="#f2b51c" {S}/>'
  +f'<circle cx="28" cy="46" r="8" fill="#ffd23f" {S}/><circle cx="100" cy="30" r="8" fill="#ffd23f" {S}/><circle cx="172" cy="46" r="8" fill="#ffd23f" {S}/>'
  +f'<circle cx="64" cy="125" r="7" fill="#2d7ff9" {S}/><circle cx="100" cy="125" r="8" fill="#d9534f" {S}/><circle cx="136" cy="125" r="7" fill="#1fa553" {S}/>'
  +f'<circle cx="100" cy="80" r="7" fill="#d9534f" {S}/>')
D['draaitelefoon']=(f'<path d="M36 144 L54 84 L146 84 L164 144 Z" fill="#d9534f" {S}/>'
  +f'<path d="M26 72 C24 50 46 42 60 54 L140 54 C154 42 176 50 174 72 L152 80 C148 70 140 68 132 72 L68 72 C60 68 52 70 48 80 Z" fill="#b93a35" {S}/>'
  +f'<circle cx="100" cy="116" r="24" fill="#fff" {S}/>'
  +''.join(f'<circle cx="{100+15*math.cos(a):.1f}" cy="{116+15*math.sin(a):.1f}" r="3.6" fill="none" stroke="{O}" stroke-width="2.2"/>' for a in [math.radians(-60+i*30) for i in range(10)])
  +f'<circle cx="100" cy="116" r="5" fill="{O}"/>'
  +f'<path d="M164 136 c10 0 10 -8 18 -8 c-8 0 -8 -8 0 -8 c-8 0 -8 -8 0 -8" fill="none" stroke="{O}" stroke-width="3" stroke-linecap="round"/>')
D['tv']=(f'<path d="M100 36 L70 6 M100 36 L134 10" stroke="{O}" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="6" r="4" fill="{O}"/><circle cx="134" cy="10" r="4" fill="{O}"/>'
  +f'<rect x="26" y="36" width="148" height="104" rx="14" fill="#a8743f" {S}/>'
  +f'<rect x="38" y="48" width="100" height="80" rx="16" fill="#c9ced3" {S}/>'
  +f'<circle cx="88" cy="74" r="12" fill="#7d858c"/><path d="M66 120 C66 98 110 98 110 120 Z" fill="#7d858c"/>'
  +f'<path d="M44 60 L60 56 M44 112 L62 110" stroke="#e8ebee" stroke-width="3" stroke-linecap="round"/>'
  +f'<circle cx="156" cy="66" r="8" fill="#e8d9b8" {S}/><circle cx="156" cy="94" r="8" fill="#e8d9b8" {S}/>'
  +f'<path d="M48 140 L42 154 M152 140 L158 154" stroke="{O}" stroke-width="6" stroke-linecap="round"/>')
D['smartphone']=(f'<rect x="64" y="10" width="72" height="140" rx="14" fill="{O}" {S}/>'
  +f'<rect x="71" y="24" width="58" height="108" rx="5" fill="#7cc4f5"/>'
  +''.join(f'<rect x="{77+c*17}" y="{32+r*18}" width="12" height="12" rx="3" fill="{col}"/>' for r,row in enumerate([['#ffd23f','#d9534f','#1fa553'],['#8b5cf6','#ff8a1f','#fff'],['#1fa553','#2d7ff9','#ffd23f'],['#fff','#d9534f','#8b5cf6']]) for c,col in enumerate(row))
  +f'<rect x="88" y="138" width="24" height="5" rx="2.5" fill="#9aa3ad"/><rect x="92" y="16" width="16" height="3" rx="1.5" fill="#9aa3ad"/>')
D['step']=(f'<path d="M134 128 L122 32" stroke="{O}" stroke-width="12" stroke-linecap="round"/><path d="M134 128 L122 32" stroke="#9aa3ad" stroke-width="6" stroke-linecap="round"/>'
  +f'<path d="M104 30 L144 26" stroke="{O}" stroke-width="10" stroke-linecap="round"/><path d="M104 30 L144 26" stroke="#3a3330" stroke-width="5" stroke-linecap="round"/>'
  +f'<rect x="30" y="118" width="110" height="16" rx="8" fill="#1fa5a0" {S}/>'
  +f'<rect x="120" y="52" width="10" height="16" rx="3" fill="#ffd23f" stroke="{O}" stroke-width="2.5" transform="rotate(-7 125 60)"/>'
  +f'<circle cx="38" cy="138" r="15" fill="{O}"/><circle cx="38" cy="138" r="6" fill="#ccc"/><circle cx="148" cy="138" r="15" fill="{O}"/><circle cx="148" cy="138" r="6" fill="#ccc"/>'
  +f'<path d="M150 70 l-10 16 h9 l-6 14" fill="none" stroke="#ffd23f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>')

# --- the times (right): a person or a building a child knows ---
def person(cx,top,tunic,hair='',extra=''):
    '''a little figure: head at (cx, top+14), body below, feet at top+92'''
    return (f'<path d="M{cx-9} {top+64} L{cx-12} {top+92} M{cx+9} {top+64} L{cx+12} {top+92}" stroke="{O}" stroke-width="6" stroke-linecap="round"/>'
      +f'<path d="M{cx-18} {top+66} L{cx-14} {top+32} C{cx-10} {top+26} {cx+10} {top+26} {cx+14} {top+32} L{cx+18} {top+66} Z" fill="{tunic}" {S}/>'
      +f'<circle cx="{cx}" cy="{top+14}" r="13" fill="{SKIN}" {S}/>'+hair
      +f'<circle cx="{cx-4}" cy="{top+13}" r="2" fill="{O}"/><circle cx="{cx+5}" cy="{top+13}" r="2" fill="{O}"/>'
      +f'<path d="M{cx-4} {top+19} q4 4 8 0" fill="none" stroke="{O}" stroke-width="2" stroke-linecap="round"/>'+extra)
D['t_holbewoners']=(f'<path d="M0 152 C4 64 40 30 82 30 C120 30 146 64 150 152 Z" fill="{ROCK}" {S}/>'
  +f'<path d="M34 152 C36 106 54 86 76 86 C98 86 112 106 114 152 Z" fill="#3a3330" {S}/>'
  +f'<path d="M30 58 L42 64 M118 56 L106 66 M78 42 L86 50" stroke="{ROCKD}" stroke-width="4" stroke-linecap="round"/>'
  +f'<path d="M56 150 L90 138 M56 138 L90 150" stroke="#8a5a35" stroke-width="7" stroke-linecap="round"/>'
  +f'<path d="M73 144 C60 132 64 118 70 108 C72 118 76 120 78 114 C84 124 86 136 73 144 Z" fill="#f05a28"/><path d="M73 144 C68 136 70 128 74 122 C78 130 80 138 73 144 Z" fill="#ffd23f"/>'
  +f'<path d="M140 150 L160 150" stroke="{O}" stroke-width="0"/>'
  +person(160,58,'#c47a3a',hair=f'<path d="M146 70 C142 52 156 46 168 50 C178 52 178 64 174 70 C172 60 160 58 152 62 C150 66 148 68 146 70 Z" fill="{HAIR}" {S}/>',
     extra=''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="#8a4f22"/>' for x,y in [(154,100),(166,96),(160,112),(170,114)])
       +f'<path d="M176 108 L192 70" stroke="{O}" stroke-width="10" stroke-linecap="round"/><path d="M176 108 L192 70" stroke="#a8743f" stroke-width="5" stroke-linecap="round"/><circle cx="192" cy="68" r="8" fill="#a8743f" {S}/>'))
D['t_egyptenaren']=(f'<circle cx="168" cy="30" r="14" fill="#ffd23f" {S}/>'
  +f'<path d="M0 150 L200 150" stroke="#e9c27a" stroke-width="10"/>'
  +sub('piramide',-14,10,.9)+sub('farao',100,66,.56))
D['t_ridders']=(f'<path d="M20 152 L20 40 L60 40 L60 70 L140 70 L140 40 L180 40 L180 152 Z" fill="{ROCK}" {S}/>'
  +''.join(f'<rect x="{x}" y="28" width="12" height="14" fill="{ROCK}" {S}/>' for x in (20,34,48,140,154,168))
  +''.join(f'<rect x="{x}" y="58" width="12" height="14" fill="{ROCK}" {S}/>' for x in (66,84,102,120))
  +f'<rect x="34" y="60" width="12" height="20" rx="6" fill="#3a3330"/><rect x="154" y="60" width="12" height="20" rx="6" fill="#3a3330"/>'
  +f'<path d="M40 40 L40 12 M160 40 L160 12" {S}/><path d="M40 12 L58 18 L40 24 Z M160 12 L178 18 L160 24 Z" fill="#d9534f" {S}/>'
  # the knight in front
  +f'<path d="M92 128 L88 152 M108 128 L112 152" stroke="{O}" stroke-width="9" stroke-linecap="round"/><path d="M92 128 L88 152 M108 128 L112 152" stroke="{STEEL}" stroke-width="5" stroke-linecap="round"/>'
  +f'<path d="M80 132 L84 96 C88 88 112 88 116 96 L120 132 Z" fill="{STEEL}" {S}/>'
  +f'<path d="M86 92 C84 70 116 70 114 92 Z" fill="{STEEL}" {S}/><path d="M90 84 L110 84" stroke="{O}" stroke-width="4" stroke-linecap="round"/>'
  +f'<path d="M100 72 C104 62 114 58 120 62 C114 64 108 68 104 74 Z" fill="#d9534f" {S}/>'
  +f'<path d="M122 120 L144 72" stroke="{O}" stroke-width="7" stroke-linecap="round"/><path d="M122 120 L144 72" stroke="#e6ebf0" stroke-width="3" stroke-linecap="round"/><path d="M114 114 L128 120" stroke="#c9a227" stroke-width="6" stroke-linecap="round"/>'
  +f'<path d="M62 100 L90 100 L90 118 C90 132 76 140 76 140 C76 140 62 132 62 118 Z" fill="#2d7ff9" {S}/><path d="M76 102 L76 136 M64 114 L88 114" stroke="#ffd23f" stroke-width="5"/>')
D['t_opa_oma']=(f'<circle cx="58" cy="18" r="11" fill="#d7dbe0" {S}/><circle cx="40" cy="8" r="8" fill="#d7dbe0" {S}/><circle cx="76" cy="10" r="7" fill="#d7dbe0" {S}/>'
  +f'<path d="M0 150 L200 150" stroke="{O}" stroke-width="5"/>'+''.join(f'<path d="M{x} 150 l0 6" stroke="{O}" stroke-width="4"/>' for x in range(10,200,24))
  +f'<path d="M48 34 L72 34 L66 62 L54 62 Z" fill="#3a3330" {S}/>'
  +f'<rect x="40" y="60" width="96" height="58" rx="22" fill="#3a3330" {S}/><path d="M66 60 L66 118 M98 60 L98 118" stroke="#c9a227" stroke-width="4"/>'
  +f'<rect x="126" y="36" width="58" height="82" rx="6" fill="#d9534f" {S}/><rect x="118" y="28" width="74" height="12" rx="4" fill="#3a3330" {S}/>'
  +f'<rect x="138" y="50" width="34" height="28" rx="4" fill="#bfe1f0" {S}/>'
  +f'<path d="M40 104 L20 132 L40 132 Z" fill="#c9a227" {S}/>'
  +f'<circle cx="64" cy="128" r="16" fill="#d9534f" {S}/><circle cx="104" cy="128" r="16" fill="#d9534f" {S}/><circle cx="160" cy="130" r="13" fill="#d9534f" {S}/>'
  +f'<path d="M64 128 L104 128" stroke="{O}" stroke-width="5" stroke-linecap="round"/><circle cx="64" cy="128" r="4" fill="{O}"/><circle cx="104" cy="128" r="4" fill="{O}"/><circle cx="160" cy="130" r="4" fill="{O}"/>')
D['t_nu']=(f'<rect x="8" y="14" width="64" height="70" rx="6" fill="#bfe1f0" {S}/><path d="M40 14 L40 84 M8 49 L72 49" stroke="{O}" stroke-width="3"/>'
  +f'<path d="M136 34 C136 20 160 16 166 30" fill="none" stroke="{O}" stroke-width="0"/>'
  +f'<path d="M84 150 L86 128 M116 150 L114 128" stroke="{O}" stroke-width="8" stroke-linecap="round"/><path d="M84 150 L86 128 M116 150 L114 128" stroke="#2d7ff9" stroke-width="4" stroke-linecap="round"/>'
  +f'<path d="M74 132 L78 82 C84 72 116 72 122 82 L126 132 Z" fill="#1fa553" {S}/>'
  +f'<circle cx="100" cy="50" r="24" fill="{SKIN}" {S}/>'
  +f'<path d="M76 48 C72 22 96 16 110 22 C124 26 128 40 124 50 C118 40 106 34 92 36 C84 38 80 42 76 48 Z" fill="#c9862f" {S}/>'
  +f'<circle cx="92" cy="52" r="3" fill="{O}"/><circle cx="108" cy="52" r="3" fill="{O}"/><path d="M92 62 q8 7 16 0" fill="none" stroke="{O}" stroke-width="3" stroke-linecap="round"/>'
  +f'<rect x="72" y="92" width="56" height="40" rx="6" fill="{O}" {S}/><rect x="77" y="97" width="46" height="30" rx="3" fill="#7cc4f5"/>'
  +f'<circle cx="92" cy="110" r="6" fill="#ffd23f"/><path d="M104 118 l8 -12 l8 12 Z" fill="#1fa553"/>'
  +f'<circle cx="70" cy="112" r="7" fill="{SKIN}" {S}/><circle cx="130" cy="112" r="7" fill="{SKIN}" {S}/>')

G='#5aa84a';GD='#3f8a35'
D['tyrannosaurus']=(f'<path d="M92 108 L86 146 L102 146 M118 106 L122 146 L138 146" fill="none" stroke="{O}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>'
  +f'<path d="M92 108 L86 146 L102 146 M118 106 L122 146 L138 146" fill="none" stroke="{G}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>'
  +f'<path d="M4 98 C30 92 50 70 80 64 C104 59 124 62 134 72 L142 92 C138 112 112 118 90 116 C64 114 40 106 4 98 Z" fill="{G}" {S}/>'
  +f'<path d="M120 72 C122 52 126 36 140 30 L178 28 C190 28 196 36 194 46 L194 56 C194 62 188 66 180 66 L160 66 L156 72 C152 82 146 88 138 92 Z" fill="{G}" {S}/>'
  +f'<path d="M158 52 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6" fill="#fff" stroke="{O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M152 52 L194 52" stroke="{O}" stroke-width="3"/>'
  +f'<circle cx="166" cy="40" r="6" fill="#fff" {S}/><circle cx="167" cy="40" r="2.6" fill="{O}"/><circle cx="188" cy="36" r="2" fill="{O}"/>'
  +f'<path d="M140 86 L152 94 M152 94 l6 -3 M152 94 l3 6" fill="none" stroke="{O}" stroke-width="5" stroke-linecap="round"/>'
  +''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="{GD}"/>' for x,y in [(70,76),(92,70),(112,72),(56,88)]))
D['dino-ei']=(f'<ellipse cx="100" cy="134" rx="74" ry="18" fill="#c9984a" {S}/>'
  +''.join(f'<path d="M{x} {126+(x%3)*4} l18 -6" stroke="#8a5a35" stroke-width="3" stroke-linecap="round"/>' for x in range(40,160,16))
  +f'<path d="M100 18 C140 18 158 76 152 102 C146 126 124 134 100 134 C76 134 54 126 48 102 C42 76 60 18 100 18 Z" fill="#f3ead0" {S}/>'
  +''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*0.8:.1f}" fill="#8fbf6a"/>' for x,y,r in [(80,90,8),(118,100,10),(98,116,6),(126,72,6),(70,112,5)])
  +f'<path d="M66 58 L80 50 L88 62 L100 48 L110 60 L122 50 L134 58" fill="none" stroke="{O}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>')
D['t_dinosaurussen']=( # wider than the 200x160 box on purpose: the time tiles are wide, the sides show too
  f'<path d="M190 120 L224 40 L244 40 L278 120 Z" fill="#8a6b5a" {S}/><path d="M224 40 L244 40 L238 56 L232 48 L228 58 Z" fill="#f05a28" {S}/>'
  +f'<circle cx="230" cy="22" r="10" fill="#c9c2bb" {S}/><circle cx="248" cy="12" r="8" fill="#c9c2bb" {S}/>'
  +f'<path d="M-80 120 L280 120" stroke="#a5c96a" stroke-width="6"/>'
  +f'<path d="M-40 118 C-40 96 -34 82 -24 72" fill="none" stroke="{GD}" stroke-width="4" stroke-linecap="round"/>'
  +''.join(f'<path d="M{-34+k*2} {106-k*8} l-10 -4 M{-34+k*2} {106-k*8} l9 -6" stroke="{GD}" stroke-width="4" stroke-linecap="round"/>' for k in range(4))
  +f'<path d="M120 170 C140 130 190 126 290 128 L290 170 Z" fill="#9fd3ef"/>'
  +sub('krokodil',150,70,.55)
  # a long neck dinosaur, big: the star of the picture
  +'<g transform="translate(-26 -40) scale(1.36)">'
  +f'<path d="M48 104 L46 120 M62 106 L62 120 M90 106 L90 120 M104 104 L106 120" stroke="{O}" stroke-width="13" stroke-linecap="round"/>'
  +f'<path d="M48 104 L46 120 M62 106 L62 120 M90 106 L90 120 M104 104 L106 120" stroke="#7fbf5a" stroke-width="7" stroke-linecap="round"/>'
  +f'<path d="M2 102 C20 100 30 82 56 78 C80 74 104 76 112 86 C120 70 122 40 128 24 C130 16 144 14 148 22 C150 28 144 30 138 30 C132 52 132 80 124 96 C116 108 96 110 76 108 C50 106 24 108 2 102 Z" fill="#7fbf5a" {S}/>'
  +''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="#5fa040"/>' for x,y in [(50,88),(70,84),(90,86),(62,96)])
  +f'<circle cx="141" cy="21" r="2.4" fill="{O}"/></g>')

# the times, oldest first: drawing, name (one or two lines), how long ago, tile colour
TIMES=[('t_dinosaurussen',['Dinosaurussen'],'66 miljoen jaar geleden','#e6f2d3'),
       ('t_holbewoners',['Holbewoners'],'40.000 jaar geleden','#efe3d0'),
       ('t_egyptenaren',['Egyptenaren'],'4500 jaar geleden','#fff1c2'),
       ('t_ridders',['Ridders'],'700 jaar geleden','#dcecff'),
       ('t_opa_oma',['Toen opa en oma','klein waren'],'60 jaar geleden','#f1e2ff'),
       ('t_nu',['Nu'],'vandaag','#d6f4f1')]
# the things row by row (left, right), never two of the same time in one row; the number is the time
THINGS=[('tyrannosaurus',0),('tv',4),('kroon',3),('mummie',2),('smartphone',5),('grotschildering',1),
        ('dino-ei',0),('zwaard',3),('mammoet',1),('step',5),('hieroglief',2),('draaitelefoon',4)]

def wanneer(svg,js):
    o=[];X0,Y0,X1,Y1,bg=panel('#fdf3e3')
    head(o,'Wanneer was dat?','Wat hoort bij welke tijd?',bg);o.append('</g>')
    top,bot=250,Y1-22;n=len(THINGS)//2;rowh=(bot-top)/n
    B=[];ans={}
    # the things: two columns, all on the same paper colour, so the colour gives nothing away
    tw,th=250,rowh-50
    for i,(nm,t) in enumerate(THINGS):
        r,c=divmod(i,2);x=88+c*(tw+28);y=top+r*rowh+(rowh-th)/2
        tile(o,x,y,tw,th,nm,'#fff7e8',(-1.5,1.2,1,-1.2,-.8,1.5,1.3,-1,.9,-1.4,1.1,-.9)[i]);B.append([1,x-12,y-12,tw+24,th+24]);ans[i]=len(THINGS)+t
    # a time line between them: long ago at the top, now at the bottom
    ax=742
    o.append(f'<text x="{ax}" y="{top+14}" text-anchor="middle" {F} font-size="26" fill="#8a7a66">lang</text><text x="{ax}" y="{top+44}" text-anchor="middle" {F} font-size="26" fill="#8a7a66">geleden</text>')
    o.append(f'<path d="M{ax} {top+64} L{ax} {Y1-80}" stroke="#c9b48f" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/>')
    o.append(f'<path d="M{ax-18} {Y1-92} L{ax} {Y1-66} L{ax+18} {Y1-92}" fill="none" stroke="#c9b48f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>')
    o.append(f'<text x="{ax}" y="{Y1-30}" text-anchor="middle" {F} font-size="26" fill="#8a7a66">nu</text>')
    # the times: a picture, its name and how long ago under it; the box holds all three. Spread evenly over the height.
    pw,ph,LH,YH=300,138,32,28
    hs=[ph+12+LH*len(lab)+YH for _,lab,_,_ in TIMES];gap=(bot-top-sum(hs))/len(TIMES);y=top+gap/2
    for i,((nm,lab,ago,col),bh) in enumerate(zip(TIMES,hs)):
        x=W-88-pw
        tile(o,x,y,pw,ph,nm,col,(1,-1,.8,-.8,1,-1)[i])
        for j,l in enumerate(lab):
            o.append(f'<text x="{x+pw/2}" y="{y+ph+38+j*LH}" text-anchor="middle" {F} font-size="30" font-weight="bold" fill="{O}">{l}</text>')
        o.append(f'<text x="{x+pw/2}" y="{y+ph+36+LH*len(lab)}" text-anchor="middle" {F} font-size="{22 if len(ago)>20 else 25}" fill="#7a5a3a">{ago}</text>')
        B.append([2,x-12,y-12,pw+24,bh+16]);y+=bh+gap
    foot(o);open(svg,'w').write('\n'.join(o))
    json.dump({'k':'connect','p':1,'keep':2,'w':W,'h':H,'s':B,'ans':ans},open(js,'w'))

if __name__=='__main__':
    d=sys.argv[1];wanneer(d+'/wanneer.svg',d+'/wanneer.json')

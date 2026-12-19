# The old Demir sheet "wereldkaart" (Verbergen, with labels): a real world map, landscape A4 at 150 dpi.
# Since KLIM-44 (December 2026) the Wereldkaart is a map to point at (kaart.py draws it); the sheet itself is no longer on the site,
# but its svg (voorbeelden/bron/wereldkaart.svg) stays: kaart.py reads the land shapes from it, because the Natural Earth files are not kept.
# Map data: Natural Earth (naturalearthdata.com), public domain: ne_110m_admin_0_countries, ne_110m_lakes and
# ne_50m_rivers_lake_centerlines as GeoJSON (github.com/nvkelso/natural-earth-vector, folder geojson). The data is not kept here.
# Not part of the site (see .assetsignore). From the repo folder:
#   python3 -I voorbeelden/bron/wereldkaart.py <folder with the three .geojson files> voorbeelden/bron
# then run kaart.py again (it does not need the boxes in wereldkaart.json any more).
import sys,json
src,out=sys.argv[1],sys.argv[2]
W,H=1754,1240
F='font-family="Andika, Fredoka, sans-serif"';O='#1d2b3a'
MX,MY,MW=57,232,1640;K=MW/360;LAT0,LAT1=84,-90;MH=(LAT0-LAT1)*K
X=lambda lon:MX+(lon+180)*K
Y=lambda lat:MY+(LAT0-min(LAT0,lat))*K
COL={'North America':'#f4a259','South America':'#8bc34a','Europe':'#a594f0','Africa':'#f7d154',
     'Asia':'#4fb6a8','Oceania':'#ec8fc3','Antarctica':'#f4f8fb'}
WATER='#a9d8f5'

def ring(r):return 'M'+' L'.join(f'{X(x):.1f} {Y(y):.1f}' for x,y in r)+'Z'
def polys(g):return g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
def lines(g):return g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]

o=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',f'<rect width="{W}" height="{H}" fill="#fffdf8"/>',
   f'<text x="{W/2}" y="88" text-anchor="middle" {F} font-size="60" font-weight="bold" fill="{O}">De wereldkaart</text>',
   f'<text x="{W/2}" y="136" text-anchor="middle" {F} font-size="32" fill="#5a6b7d">Wat zit eronder?</text>',
   f'<defs><clipPath id="map"><rect x="{MX}" y="{MY}" width="{MW}" height="{MH:.0f}" rx="30"/></clipPath>',
   f'<clipPath id="eu"><rect x="0" y="0" width="{X(60):.1f}" height="{H}"/></clipPath><clipPath id="as"><rect x="{X(60):.1f}" y="0" width="{W}" height="{H}"/></clipPath></defs>',
   f'<g clip-path="url(#map)"><rect x="{MX}" y="{MY}" width="{MW}" height="{MH:.0f}" fill="{WATER}"/>']
ST=f'stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"'
belgium=''
for f in json.load(open(src+'/ne_110m_admin_0_countries.geojson'))['features']:
    p=f['properties'];c=p['CONTINENT'];name=p['NAME']
    if c not in COL:continue
    for poly in polys(f['geometry']):
        d=''.join(ring(r) for r in poly);lon=sum(x for x,_ in poly[0])/len(poly[0])
        col=COL['South America'] if name=='France' and lon<-20 else COL[c]   # French Guiana lies in South America
        if name=='Russia':   # Europe up to the Ural (about 60° east), Asia beyond it
            o.append(f'<path d="{d}" fill="{COL["Europe"]}" {ST} clip-path="url(#eu)"/><path d="{d}" fill="{COL["Asia"]}" {ST} clip-path="url(#as)"/>')
        elif c=='Antarctica':o.append(f'<path d="{d}" fill="{col}" stroke="#c9d6e3" stroke-width="2"/>')
        else:o.append(f'<path d="{d}" fill="{col}" {ST}/>')
        if name=='Belgium':belgium+=f'<path d="{d}" fill="#e53935" stroke="{O}" stroke-width="2"/>'
for f in json.load(open(src+'/ne_110m_lakes.geojson'))['features']:
    for poly in polys(f['geometry']):o.append(f'<path d="{"".join(ring(r) for r in poly)}" fill="{WATER}"/>')
for f in json.load(open(src+'/ne_50m_rivers_lake_centerlines.geojson'))['features']:
    if f['properties'].get('name') in ('Nile','Amazonas'):
        for l in lines(f['geometry']):o.append(f'<path d="M{" L".join(f"{X(x):.1f} {Y(y):.1f}" for x,y in l)}" fill="none" stroke="#1b6fd8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')
o.append(belgium)
ex,ey=X(86.925),Y(27.988)   # Mount Everest
o.append(f'<path d="M{ex-20:.1f} {ey+14:.1f} L{ex:.1f} {ey-20:.1f} L{ex+20:.1f} {ey+14:.1f} Z" fill="#8a7f74" stroke="{O}" stroke-width="3" stroke-linejoin="round"/>'
         f'<path d="M{ex-8:.1f} {ey-6:.1f} L{ex:.1f} {ey-20:.1f} L{ex+8:.1f} {ey-6:.1f} L{ex+3:.1f} {ey-9:.1f} L{ex:.1f} {ey-5:.1f} L{ex-3:.1f} {ey-9:.1f} Z" fill="#fff"/>')
o.append('</g>')
o.append(f'<rect x="{MX}" y="{MY}" width="{MW}" height="{MH:.0f}" rx="30" fill="none" stroke="{O}" stroke-width="6"/>')

# labels: the boxes are what Verbergen hides. (text, box centre lon/lat or page x/y, point it names or None)
B=[]
def label(t,cx,cy,to=None,size=40,dot=True):
    bw=len(t)*size*.52+44;bh=size+30;x=cx-bw/2;y=cy-bh/2
    if to:
        tx,ty=to;o.append(f'<line x1="{cx:.1f}" y1="{cy:.1f}" x2="{tx:.1f}" y2="{ty:.1f}" stroke="{O}" stroke-width="3.5"/>'+(f'<circle cx="{tx:.1f}" cy="{ty:.1f}" r="7" fill="{O}"/>' if dot else ''))
    o.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{bw:.1f}" height="{bh}" rx="12" fill="#fff" stroke="{O}" stroke-width="4"/>')
    o.append(f'<text x="{cx:.1f}" y="{cy+size*.36:.1f}" text-anchor="middle" {F} font-size="{size}" fill="{O}">{t}</text>')
    B.append([1,round(x-6,1),round(y-6,1),round(bw+12,1),bh+12])
cx=X(0)
label('Noordpool',cx,186,(cx,MY))
label('Zuidpool',cx,MY+MH+52,(cx,MY+MH))
for t,lon,lat in [('Noord-Amerika',-100,47),('Zuid-Amerika',-60,-24),('Europa',32,57),('Afrika',12,6),('Azië',100,62),('Oceanië',134,-25),('Antarctica',-60,-80)]:
    label(t,X(lon),Y(lat))
# Belgium is tiny: a red ring around it, the line stops at the ring
bx,by=X(4.6),Y(50.6);o.append(f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="15" fill="none" stroke="#e53935" stroke-width="4"/>')
label('België',X(-32),Y(46),(bx-15,by+3),dot=False)
label('de Nijl',X(62),Y(14),(X(32.6),Y(19)))
label('de Amazone',X(-112),Y(-8),(X(-62),Y(-3.3)))
label('Mount Everest',X(75),Y(39),(ex-8,ey-14),dot=False)
o.append(f'<g transform="translate(120 {H-40}) scale(2.6)">'
  '<ellipse cx="-10" cy="-10" rx="7.5" ry="6" fill="#a8432b"/><circle cx="-2.4" cy="-9.4" r="1.8" fill="#8a3420"/><ellipse cx="2.4" cy="-10.4" rx="4.6" ry="3.8" fill="#a8432b"/>'
  '<g stroke="#5a2416" stroke-width="1.5" stroke-linecap="round"><line x1="-2" y1="-8" x2="-6" y2="0"/><line x1="2" y1="-8" x2="1" y2="0"/><line x1="5" y1="-8" x2="8" y2="0"/></g>'
  '<g fill="none" stroke="#5a2416" stroke-width="1.2" stroke-linecap="round"><path d="M9,-20 Q7,-26 3,-28"/><path d="M12,-20 Q14,-27 18,-28"/></g>'
  '<circle cx="11" cy="-15" r="6.4" fill="#b84d31"/><circle cx="13" cy="-16.6" r="2.5" fill="#fff"/><circle cx="13.7" cy="-16.4" r="1.4" fill="#1d2b3a"/>'
  '<path d="M13.4,-12.6 Q15.4,-11.2 16.8,-13" fill="none" stroke="#1d2b3a" stroke-width="1" stroke-linecap="round"/></g>')
o.append(f'<text x="{W/2}" y="{H-22}" text-anchor="middle" {F} font-size="22" fill="#9aa3ad">Huiswerk Konijn · Demir · kaart: Natural Earth (vrij te gebruiken)</text></svg>')
open(out+'/wereldkaart.svg','w').write('\n'.join(o));json.dump({'k':'hide','w':W,'h':H,'s':B},open(out+'/wereldkaart.json','w'))

# Drawings in a 200x160 box (from the first KlimSlim example sheet), outline colour O.
O='#1d2b3a'
S=f'stroke="{O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'
D={
'jas':f'''<path d="M70 30 L100 22 L130 30 L165 55 L158 95 L140 88 L140 150 L60 150 L60 88 L42 95 L35 55 Z" fill="#4f7cac" {S}/>
<path d="M85 26 L100 50 L115 26" fill="#e9eef4" {S}/><line x1="100" y1="50" x2="100" y2="150" {S}/>
<circle cx="110" cy="75" r="4" fill="{O}"/><circle cx="110" cy="100" r="4" fill="{O}"/><circle cx="110" cy="125" r="4" fill="{O}"/>
<rect x="68" y="105" width="22" height="18" rx="3" fill="#3d6590" {S}/>''',
'vos':f'''<path d="M140 100 C175 100 195 70 180 45 C178 70 165 85 135 88 Z" fill="#e8823a" {S}/>
<path d="M180 45 C190 55 190 68 184 76 C178 66 176 56 180 45 Z" fill="#fff" {S}/>
<ellipse cx="110" cy="100" rx="42" ry="24" fill="#e8823a" {S}/>
<path d="M85 115 L85 148 M100 120 L100 148 M125 120 L125 148 M138 114 L138 148" {S}/>
<path d="M50 40 L60 72 L40 70 Z" fill="#e8823a" {S}/><path d="M90 40 L80 72 L100 70 Z" fill="#e8823a" {S}/>
<path d="M38 68 C45 60 95 60 102 68 C104 85 85 100 70 112 C55 100 36 85 38 68 Z" fill="#e8823a" {S}/>
<path d="M52 92 C60 98 80 98 88 92 C82 104 76 108 70 112 C64 108 58 104 52 92 Z" fill="#fff"/>
<circle cx="70" cy="110" r="5" fill="{O}"/><circle cx="56" cy="80" r="4.5" fill="{O}"/><circle cx="84" cy="80" r="4.5" fill="{O}"/>''',
'wiel':f'''<circle cx="100" cy="85" r="65" fill="none" stroke="{O}" stroke-width="12"/>
<circle cx="100" cy="85" r="57" fill="#f3f3f3" stroke="#888" stroke-width="3"/>'''+''.join(f'<line x1="100" y1="85" x2="{100+55*__import__("math").cos(k*0.5236):.1f}" y2="{85+55*__import__("math").sin(k*0.5236):.1f}" stroke="#777" stroke-width="2.5"/>' for k in range(12))+f'''
<circle cx="100" cy="85" r="10" fill="#999" {S}/>''',
'vis':f'''<path d="M40 80 C70 35 130 35 150 80 C130 125 70 125 40 80 Z" fill="#5fa8d3" {S}/>
<path d="M148 80 L185 50 L180 110 Z" fill="#5fa8d3" {S}/>
<circle cx="70" cy="72" r="7" fill="#fff" {S}/><circle cx="71" cy="73" r="3" fill="{O}"/>
<path d="M100 50 C110 70 110 90 100 110" stroke="{O}" stroke-width="3" fill="none"/>
<circle cx="30" cy="50" r="6" fill="none" stroke="#5fa8d3" stroke-width="3"/><circle cx="22" cy="30" r="4" fill="none" stroke="#5fa8d3" stroke-width="3"/>''',
'zon':f'''<circle cx="100" cy="80" r="40" fill="#f6c445" {S}/>'''+''.join(f'<line x1="{100+52*__import__("math").cos(k*0.7854):.1f}" y1="{80+52*__import__("math").sin(k*0.7854):.1f}" x2="{100+72*__import__("math").cos(k*0.7854):.1f}" y2="{80+72*__import__("math").sin(k*0.7854):.1f}" stroke="#e0a800" stroke-width="7" stroke-linecap="round"/>' for k in range(8))+f'''
<circle cx="86" cy="72" r="4" fill="{O}"/><circle cx="114" cy="72" r="4" fill="{O}"/>
<path d="M84 92 C95 102 105 102 116 92" stroke="{O}" stroke-width="4" fill="none" stroke-linecap="round"/>''',
'boom':f'''<rect x="88" y="95" width="24" height="55" fill="#8d6346" {S}/>
<circle cx="100" cy="65" r="45" fill="#6aa84f" {S}/>
<circle cx="65" cy="85" r="28" fill="#6aa84f" {S}/><circle cx="135" cy="85" r="28" fill="#6aa84f" {S}/>
<circle cx="85" cy="55" r="6" fill="#d9534f"/><circle cx="118" cy="70" r="6" fill="#d9534f"/><circle cx="70" cy="90" r="6" fill="#d9534f"/><circle cx="135" cy="92" r="6" fill="#d9534f"/>''',
'maan':f'''<path d="M120 20 C70 30 60 120 125 140 C80 150 40 115 45 75 C50 40 85 18 120 20 Z" fill="#f3e9a5" {S}/>
<path d="M155 35 l4 9 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1 Z" fill="#f6c445" stroke="{O}" stroke-width="2"/>
<circle cx="160" cy="105" r="4" fill="#f6c445"/><circle cx="25" cy="30" r="4" fill="#f6c445"/>''',
'kip':f'''<ellipse cx="100" cy="95" rx="55" ry="40" fill="#fafafa" {S}/>
<path d="M140 80 C150 50 135 30 120 40 C112 55 120 70 130 78 Z" fill="#fafafa" {S}/>
<path d="M122 38 C125 25 135 25 138 33 C142 26 150 30 146 40 Z" fill="#d9534f" {S}/>
<path d="M138 50 L156 56 L138 62 Z" fill="#f6c445" {S}/><circle cx="130" cy="50" r="3.5" fill="{O}"/>
<path d="M48 80 C30 70 30 100 48 100" fill="#fafafa" {S}/>
<path d="M75 95 C90 110 110 108 115 95" stroke="{O}" stroke-width="3" fill="none"/>
<path d="M90 135 L90 150 L80 155 M110 135 L110 150 L120 155" stroke="#e0a800" stroke-width="4" fill="none" stroke-linecap="round"/>''',
'huis':f'''<rect x="45" y="70" width="110" height="80" fill="#f2d7a7" {S}/>
<path d="M30 75 L100 20 L170 75 Z" fill="#c0504d" {S}/>
<rect x="88" y="105" width="26" height="45" fill="#8d6346" {S}/>
<rect x="58" y="88" width="22" height="22" fill="#bfe1f0" {S}/><rect x="122" y="88" width="22" height="22" fill="#bfe1f0" {S}/>
<rect x="130" y="30" width="14" height="28" fill="#8d6346" {S}/>''',
}

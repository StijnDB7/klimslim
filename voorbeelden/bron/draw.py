# Drawings in a 200x160 box (from the first example sheet), outline colour O.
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
# Drawings for the harder sheets (December 2026): Verbinden (look-alike words) and Benoemen (clusters, two syllables).
import math as _m
D.update({
'boot':f'''<path d="M106 26 L106 104" {S}/><path d="M110 30 L162 96 L110 96 Z" fill="#fff" {S}/><path d="M102 40 L60 96 L102 96 Z" fill="#ffd23f" {S}/>
<path d="M106 24 L130 30 L106 36 Z" fill="#d9534f" {S}/>
<path d="M22 104 L178 104 L158 134 L42 134 Z" fill="#d9534f" {S}/><circle cx="70" cy="118" r="5" fill="#fff" {S}/><circle cx="100" cy="118" r="5" fill="#fff" {S}/><circle cx="130" cy="118" r="5" fill="#fff" {S}/>
<path d="M6 146 C30 138 50 152 76 144 C100 136 124 152 150 144 C170 138 186 148 196 144" fill="none" stroke="#5fb4e6" stroke-width="6" stroke-linecap="round"/>''',
'beer':f'''<circle cx="70" cy="30" r="15" fill="#9a6338" {S}/><circle cx="130" cy="30" r="15" fill="#9a6338" {S}/><circle cx="70" cy="30" r="7" fill="#d9b08a"/><circle cx="130" cy="30" r="7" fill="#d9b08a"/>
<ellipse cx="100" cy="116" rx="46" ry="36" fill="#9a6338" {S}/><ellipse cx="100" cy="122" rx="26" ry="22" fill="#d9b08a"/>
<ellipse cx="56" cy="106" rx="12" ry="22" transform="rotate(25 56 106)" fill="#9a6338" {S}/><ellipse cx="144" cy="106" rx="12" ry="22" transform="rotate(-25 144 106)" fill="#9a6338" {S}/>
<ellipse cx="72" cy="148" rx="20" ry="10" fill="#9a6338" {S}/><ellipse cx="128" cy="148" rx="20" ry="10" fill="#9a6338" {S}/>
<circle cx="100" cy="60" r="36" fill="#9a6338" {S}/><ellipse cx="100" cy="74" rx="17" ry="13" fill="#d9b08a" {S}/>
<ellipse cx="100" cy="67" rx="7" ry="5" fill="{O}"/><path d="M100 72 L100 79 M92 80 C96 84 104 84 108 80" fill="none" stroke="{O}" stroke-width="3" stroke-linecap="round"/>
<circle cx="86" cy="52" r="4.5" fill="{O}"/><circle cx="114" cy="52" r="4.5" fill="{O}"/>''',
'peer':f'''<path d="M100 32 C86 32 82 44 82 56 C82 72 58 84 56 112 C54 140 78 152 100 152 C122 152 146 140 144 112 C142 84 118 72 118 56 C118 44 114 32 100 32 Z" fill="#c9d65a" {S}/>
<path d="M76 104 C72 118 76 132 88 138" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>
<path d="M100 34 C100 24 104 16 110 10" fill="none" stroke="#8d6346" stroke-width="6" stroke-linecap="round"/>
<path d="M106 20 C118 6 140 8 148 16 C136 28 118 28 106 20 Z" fill="#6aa84f" {S}/>''',
'schoen':f'''<path d="M28 128 L30 66 C30 58 38 54 46 56 L72 62 C78 78 98 88 124 92 L160 98 C178 102 188 112 188 128 Z" fill="#2d7ff9" {S}/>
<path d="M30 66 C40 70 58 70 72 62" fill="none" {S}/>
<rect x="22" y="124" width="172" height="18" rx="9" fill="#fff" {S}/>
<path d="M78 70 L66 84 M90 78 L78 92 M102 84 L92 96" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<path d="M150 100 C160 104 168 112 170 122" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>''',
'strik':f'''<path d="M92 86 L68 146 L82 138 L90 152 L104 92 Z" fill="#e8508a" {S}/><path d="M108 86 L132 146 L118 138 L110 152 L96 92 Z" fill="#e8508a" {S}/>
<path d="M100 76 C72 36 24 36 24 76 C24 116 72 116 100 76 Z" fill="#e8508a" {S}/><path d="M100 76 C128 36 176 36 176 76 C176 116 128 116 100 76 Z" fill="#e8508a" {S}/>
<path d="M90 76 C72 58 48 54 40 70" fill="none" stroke="#b8336a" stroke-width="4" stroke-linecap="round"/><path d="M110 76 C128 58 152 54 160 70" fill="none" stroke="#b8336a" stroke-width="4" stroke-linecap="round"/>
<rect x="86" y="62" width="28" height="30" rx="10" fill="#f06ea0" {S}/>''',
'konijn':f'''<ellipse cx="82" cy="40" rx="12" ry="34" transform="rotate(-12 82 40)" fill="#ece8e2" {S}/><ellipse cx="118" cy="40" rx="12" ry="34" transform="rotate(12 118 40)" fill="#ece8e2" {S}/>
<ellipse cx="82" cy="42" rx="5" ry="24" transform="rotate(-12 82 42)" fill="#f4b6c8"/><ellipse cx="118" cy="42" rx="5" ry="24" transform="rotate(12 118 42)" fill="#f4b6c8"/>
<ellipse cx="100" cy="126" rx="40" ry="30" fill="#ece8e2" {S}/>
<ellipse cx="76" cy="150" rx="18" ry="8" fill="#ece8e2" {S}/><ellipse cx="124" cy="150" rx="18" ry="8" fill="#ece8e2" {S}/>
<circle cx="100" cy="88" r="30" fill="#ece8e2" {S}/>
<circle cx="89" cy="82" r="4.5" fill="{O}"/><circle cx="111" cy="82" r="4.5" fill="{O}"/>
<path d="M95 94 L105 94 L100 100 Z" fill="#e8508a" stroke="{O}" stroke-width="2" stroke-linejoin="round"/>
<rect x="95" y="101" width="10" height="9" rx="2" fill="#fff" stroke="{O}" stroke-width="2"/><line x1="100" y1="101" x2="100" y2="110" stroke="{O}" stroke-width="1.5"/>
<path d="M88 98 L62 92 M88 102 L62 106 M112 98 L138 92 M112 102 L138 106" stroke="{O}" stroke-width="2" stroke-linecap="round"/>''',
'lepel':f'''<g transform="rotate(-38 100 80)"><rect x="93" y="70" width="14" height="92" rx="7" fill="#c7d0d9" {S}/>
<ellipse cx="100" cy="40" rx="26" ry="36" fill="#c7d0d9" {S}/><ellipse cx="100" cy="42" rx="16" ry="25" fill="#e6ebf0"/>
<path d="M92 26 C88 34 88 46 92 54" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>''',
'muis':f'''<path d="M150 116 C178 116 186 136 170 146 C156 154 140 146 150 136" fill="none" stroke="#f08aa8" stroke-width="5" stroke-linecap="round"/>
<path d="M60 134 L56 146 M112 134 L116 146" stroke="{O}" stroke-width="4" stroke-linecap="round"/>
<path d="M14 120 C28 96 60 70 100 70 C138 70 160 96 158 120 C158 130 150 134 140 134 L40 134 C24 134 10 128 14 120 Z" fill="#a9b0b8" {S}/>
<circle cx="72" cy="66" r="21" fill="#a9b0b8" {S}/><circle cx="72" cy="66" r="12" fill="#f4b6c8"/>
<circle cx="14" cy="120" r="6" fill="#e8508a" {S}/><circle cx="44" cy="104" r="4.5" fill="{O}"/>
<path d="M24 116 L4 104 M24 122 L4 130" stroke="{O}" stroke-width="2" stroke-linecap="round"/>''',
'slak':f'''<path d="M18 136 C18 122 40 120 70 120 L150 120 C170 120 180 128 186 136 Z" fill="#e6c98a" {S}/>
<path d="M34 124 C30 108 30 96 36 84" fill="none" stroke="{O}" stroke-width="4" stroke-linecap="round"/><path d="M44 124 C44 108 48 98 56 88" fill="none" stroke="{O}" stroke-width="4" stroke-linecap="round"/>
<circle cx="36" cy="82" r="6" fill="{O}"/><circle cx="57" cy="86" r="6" fill="{O}"/>
<path d="M22 126 C20 112 30 104 44 106 C54 108 60 116 60 126 Z" fill="#e6c98a" {S}/><circle cx="36" cy="118" r="3" fill="{O}"/>
<circle cx="116" cy="86" r="44" fill="#d98a3a" {S}/>
<path d="M116 86 C116 80 124 80 124 87 C124 96 108 96 108 86 C108 72 132 72 132 88 C132 106 100 106 100 86 C100 62 140 62 140 88 C140 116 92 116 92 86 C92 60 130 50 148 68" fill="none" stroke="{O}" stroke-width="4" stroke-linecap="round"/>''',
'slang':f'''<path d="M30 128 C30 100 70 100 70 128 C70 150 110 150 110 120 C110 90 150 88 150 60" fill="none" stroke="{O}" stroke-width="26" stroke-linecap="round"/>
<path d="M30 128 C30 100 70 100 70 128 C70 150 110 150 110 120 C110 90 150 88 150 60" fill="none" stroke="#5aa84a" stroke-width="18" stroke-linecap="round"/>
<path d="M30 128 C30 100 70 100 70 128 C70 150 110 150 110 120 C110 90 150 88 150 60" fill="none" stroke="#ffd23f" stroke-width="5" stroke-dasharray="6 14" stroke-linecap="round"/>
<path d="M160 36 L174 30 M174 30 L182 24 M174 30 L184 32" stroke="#d9534f" stroke-width="3" stroke-linecap="round" fill="none"/>
<ellipse cx="152" cy="48" rx="20" ry="15" transform="rotate(-25 152 48)" fill="#5aa84a" {S}/>
<circle cx="150" cy="40" r="4.5" fill="#fff" stroke="{O}" stroke-width="2"/><circle cx="151" cy="40" r="2.2" fill="{O}"/>''',
'spin':(f'<path d="M100 4 L100 60" stroke="#9aa3ad" stroke-width="2.5"/>'
  +''.join(f'<path d="M{100+s*20} {88+dy} Q{100+s*(48+k)} {68+dy*1.6} {100+s*(70+k)} {96+dy*2.2}" fill="none" stroke="{O}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' for s in (-1,1) for dy,k in ((-10,0),(0,8),(10,6),(20,-4)))
  +f'<ellipse cx="100" cy="104" rx="30" ry="28" fill="#3b3b4f" {S}/><circle cx="100" cy="70" r="18" fill="#3b3b4f" {S}/>'
  +f'<circle cx="93" cy="68" r="5.5" fill="#fff"/><circle cx="107" cy="68" r="5.5" fill="#fff"/><circle cx="94" cy="69" r="2.6" fill="{O}"/><circle cx="108" cy="69" r="2.6" fill="{O}"/>'),
'sneeuwpop':f'''<circle cx="100" cy="120" r="34" fill="#fff" {S}/><circle cx="100" cy="72" r="24" fill="#fff" {S}/><circle cx="100" cy="36" r="18" fill="#fff" {S}/>
<path d="M78 72 L46 52 M54 57 L46 46 M122 72 L154 52 M146 57 L154 46" stroke="#8d6346" stroke-width="4" stroke-linecap="round"/>
<path d="M80 52 C92 58 108 58 120 52 L122 62 C108 68 92 68 78 62 Z" fill="#d9534f" {S}/><path d="M110 62 L116 84 L104 84 Z" fill="#d9534f" {S}/>
<rect x="84" y="2" width="32" height="20" rx="2" fill="{O}"/><rect x="76" y="20" width="48" height="6" rx="2" fill="{O}"/>
<circle cx="93" cy="34" r="3" fill="{O}"/><circle cx="107" cy="34" r="3" fill="{O}"/><path d="M100 38 L116 42 L100 44 Z" fill="#f08a24" stroke="{O}" stroke-width="2" stroke-linejoin="round"/>
<circle cx="100" cy="76" r="3.5" fill="{O}"/><circle cx="100" cy="110" r="3.5" fill="{O}"/><circle cx="100" cy="126" r="3.5" fill="{O}"/>''',
'trein':f'''<path d="M8 146 L192 146" stroke="#8d6346" stroke-width="6" stroke-linecap="round"/>
<path d="M10 128 L10 62 C10 54 16 50 24 50 L98 50 L98 128 Z" fill="#2d7ff9" {S}/>
<path d="M104 128 L104 50 L150 50 C176 50 192 76 192 104 L192 128 Z" fill="#d9534f" {S}/>
<path d="M150 58 C168 60 180 76 184 96 L150 96 Z" fill="#bfe1f0" {S}/><rect x="112" y="62" width="28" height="26" rx="4" fill="#bfe1f0" {S}/>
<rect x="20" y="62" width="30" height="26" rx="4" fill="#bfe1f0" {S}/><rect x="60" y="62" width="30" height="26" rx="4" fill="#bfe1f0" {S}/>
<path d="M10 108 L98 108 M104 108 L192 108" stroke="#fff" stroke-width="5"/>
<circle cx="32" cy="132" r="10" fill="#5a6b7d" {S}/><circle cx="76" cy="132" r="10" fill="#5a6b7d" {S}/><circle cx="126" cy="132" r="10" fill="#5a6b7d" {S}/><circle cx="170" cy="132" r="10" fill="#5a6b7d" {S}/>
<circle cx="184" cy="116" r="4" fill="#ffd23f" stroke="{O}" stroke-width="2"/>''',
'eekhoorn':f'''<path d="M110 140 C150 150 186 120 180 80 C176 46 150 30 130 38 C116 44 116 62 130 66 C150 70 156 92 140 108 C128 120 112 124 110 140 Z" fill="#c8642a" {S}/>
<path d="M140 52 C156 54 166 70 164 88" fill="none" stroke="#e8955a" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="84" cy="146" rx="15" ry="7" fill="#c8642a" {S}/><ellipse cx="114" cy="146" rx="15" ry="7" fill="#c8642a" {S}/>
<ellipse cx="98" cy="112" rx="28" ry="34" fill="#c8642a" {S}/><ellipse cx="92" cy="118" rx="14" ry="22" fill="#f2d7a7"/>
<path d="M64 46 L60 22 L80 40 Z" fill="#c8642a" {S}/><path d="M88 42 L98 20 L102 46 Z" fill="#c8642a" {S}/>
<ellipse cx="58" cy="72" rx="13" ry="10" fill="#c8642a" {S}/><circle cx="82" cy="62" r="25" fill="#c8642a" {S}/><ellipse cx="62" cy="72" rx="10" ry="7" fill="#c8642a"/>
<circle cx="46" cy="72" r="4" fill="{O}"/><circle cx="76" cy="56" r="5" fill="{O}"/>
<ellipse cx="66" cy="104" rx="13" ry="11" fill="#8d6346" {S}/><path d="M55 98 C60 89 72 89 77 98 Z" fill="#5e3f26" {S}/>
<ellipse cx="76" cy="110" rx="9" ry="7" fill="#c8642a" {S}/>''',
'paraplu':f'''<path d="M20 84 C24 40 60 20 100 20 C140 20 176 40 180 84 C168 76 152 76 140 84 C128 76 112 76 100 84 C88 76 72 76 60 84 C48 76 32 76 20 84 Z" fill="#8b5cf6" {S}/>
<path d="M100 20 C84 40 78 62 80 82 M100 20 C116 40 122 62 120 82" fill="none" stroke="{O}" stroke-width="3"/>
<path d="M100 14 L100 22" {S}/><path d="M100 84 L100 136 C100 152 76 152 76 136" fill="none" stroke="{O}" stroke-width="7" stroke-linecap="round"/>
<path d="M30 112 C26 120 34 124 34 118 C34 114 32 112 30 106 Z M160 104 C156 112 164 116 164 110 C164 106 162 104 160 98 Z M146 140 C142 148 150 152 150 146 C150 142 148 140 146 134 Z" fill="#5fb4e6" stroke="#3b8fc4" stroke-width="2"/>''',
'wortel':f'''<path d="M100 40 C94 22 84 12 70 8 M100 40 C100 22 104 10 112 2 M100 40 C108 26 122 18 136 18" fill="none" stroke="#4f9a3a" stroke-width="10" stroke-linecap="round"/>
<path d="M100 40 C94 22 84 12 70 8 M100 40 C100 22 104 10 112 2 M100 40 C108 26 122 18 136 18" fill="none" stroke="#6ec24f" stroke-width="5" stroke-linecap="round"/>
<path d="M80 44 C90 36 112 36 120 44 C124 70 110 120 102 154 C100 158 98 158 97 154 C90 120 76 70 80 44 Z" fill="#f08a24" {S}/>
<path d="M86 64 L96 66 M106 84 L114 82 M90 102 L98 104 M104 122 L108 120" stroke="{O}" stroke-width="3" stroke-linecap="round"/>''',
'sleutel':f'''<circle cx="52" cy="80" r="36" fill="#ffd23f" {S}/><circle cx="52" cy="80" r="15" fill="#fffdf8" {S}/>
<rect x="84" y="72" width="100" height="16" rx="4" fill="#ffd23f" {S}/>
<path d="M150 86 L150 118 L162 118 L162 104 L170 104 L170 118 L182 118 L182 86" fill="#ffd23f" {S}/>
<path d="M90 76 L178 76" stroke="#fff3b0" stroke-width="3" stroke-linecap="round"/>''',
'schaar':f'''<g transform="translate(6 -2) scale(.94)"><path d="M96 88 L176 22 C182 18 188 24 182 30 L108 98 Z" fill="#c7d0d9" {S}/>
<path d="M104 88 L182 138 C186 142 180 148 174 144 L94 100 Z" fill="#c7d0d9" {S}/>
<circle cx="100" cy="94" r="5" fill="#5a6b7d" {S}/>
<path d="M96 88 C86 80 74 72 62 66" fill="none" stroke="{O}" stroke-width="12" stroke-linecap="round"/><path d="M96 88 C86 80 74 72 62 66" fill="none" stroke="#d9534f" stroke-width="6" stroke-linecap="round"/>
<path d="M94 100 C84 106 72 114 62 120" fill="none" stroke="{O}" stroke-width="12" stroke-linecap="round"/><path d="M94 100 C84 106 72 114 62 120" fill="none" stroke="#d9534f" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="42" cy="54" rx="26" ry="20" transform="rotate(25 42 54)" fill="none" stroke="{O}" stroke-width="18"/><ellipse cx="42" cy="54" rx="26" ry="20" transform="rotate(25 42 54)" fill="none" stroke="#d9534f" stroke-width="10"/>
<ellipse cx="42" cy="132" rx="26" ry="20" transform="rotate(-25 42 132)" fill="none" stroke="{O}" stroke-width="18"/><ellipse cx="42" cy="132" rx="26" ry="20" transform="rotate(-25 42 132)" fill="none" stroke="#d9534f" stroke-width="10"/></g>''',
})

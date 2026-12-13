/* All games and their help, in one place: the home page, the help page and every "?" pop-up are built from it.
   To add a game or change its help: edit GAMES below. Each game has
     group  'lezen', 'foto' or 'demir': the section on the home page
     tag    a short line, the tooltip of its sign on the home page
     href, color, icon   where it opens and how it looks (color: a token from base.css; icon: text or an <svg>)
     name   shown as the title
     intro  one sentence: what is it
     steps  what you do, in order (short sentences)
     tip    for the parent (optional)
   Write **word** for bold. The same text is used by the "?" pop-up (Help.open('letters'))
   and by the help page (hulp.html, Help.page(element)). */
window.Help = (() => {
  const GAMES = {
    klimslim: {
      name: 'Hoe werkt KlimSlim?',
      intro: 'Oefen samen met je kind: je kind leest, rekent of benoemt, en jij zegt of het klopt.',
      steps: [
        'Kies een spel op de startpagina.',
        'Je kind antwoordt hardop. Jij tikt **Juist** of **Fout**.',
        'Bij Juist springt het konijn (of klimt het mannetje) een stap verder, bij Fout gaat het een stapje terug.',
        'Aan de finish is het feest!'
      ],
      tip: 'Kies op de startpagina de beloning: het konijn of het mannetje op de heuvel. Alles blijft op dit toestel. Alleen als je zelf op **Delen** tikt, gaat die oefening versleuteld online (30 dagen), zodat iemand anders ze met de link kan openen.'
    },
    letters: {
      group: 'lezen', tag: 'Letters en klanken',
      href: 'letters.html', color: 'var(--g1)', icon: 'b d',
      name: 'Letters',
      intro: 'Letters en klanken herkennen.',
      steps: [
        'Tik op de kaart. Hij draait en stopt op een letter of klank.',
        'Je kind zegt de klank.',
        'Tik **Juist** of **Fout**. Daarna draait de kaart vanzelf verder.'
      ],
      tip: 'Bij het tandwiel kies je welke letters en klanken meedoen (bv. b d, of ij ei), klein of hoofdletter, en hoeveel stappen tot de finish. Elke letter komt eerst één keer voor hij terugkomt. Dezelfde letters gelden ook voor **Woorden maken**. Met **Delen** onderaan stuur je dezelfde oefening naar iemand anders.'
    },
    woorden: {
      group: 'lezen', tag: 'Woorden lezen',
      href: 'woorden.html', color: 'var(--yes)', icon: 'aa',
      name: 'Woorden',
      intro: 'Korte woorden lezen.',
      steps: [
        'Tik op de kaart. Er verschijnt een woord.',
        'Je kind leest het woord voor.',
        'Tik **Juist** of **Fout**.'
      ],
      tip: 'Standaard staat **Woorden maken** aan: bij het tandwiel duid je de letters en klanken aan die je kind al kent en hoe lang de woorden mogen zijn. KlimSlim zoekt dan echte woorden met alleen die letters, de bekendste eerst. Duw lang op een letter die er zeker in moet (★), bv. de nieuwe letter van deze week. Met meer ★-letters heeft elk woord er minstens één, en een paar woorden hebben ze allemaal. Het zijn dezelfde letters als bij **Letters**: kies ze op één plek. Liever je eigen woorden? Kies **Eigen woorden** en typ ze. Met **Delen** onderaan stuur je dezelfde oefening naar iemand anders.'
    },
    rekenen: {
      group: 'lezen', tag: 'Sommen en tafels',
      href: 'rekenen.html', color: 'var(--pur)', icon: '1+2',
      name: 'Rekenen',
      intro: 'Sommen en tafels.',
      steps: [
        'Tik op de kaart. Er verschijnt een som.',
        'Je kind zegt de uitkomst.',
        'Tik **Juist** of **Fout**.'
      ],
      tip: 'Bij het tandwiel kies je +, −, × of ÷. Voor + en − kies je één getal, bv. 7: KlimSlim maakt er sommen mee (3 + 4 = 7, 7 − 2 = 5), soms met een gat (3 + □ = 7) en soms met 5 of 6 als herhaling. Voor × en ÷ kies je de tafels. Zet **Toon het antwoord klein** aan als je zelf even wil spieken. Met **Delen** onderaan stuur je dezelfde sommen naar iemand anders.'
    },
    verbinden: {
      group: 'foto', tag: 'Wat hoort bij elkaar?',
      href: 'verbind.html', color: 'var(--g2)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="7" r="3"/><circle cx="18" cy="17" r="3"/><path d="M8.5 9 Q12 16 15.5 15"/></svg>',
      name: 'Verbinden', example: 'verbind',
      intro: 'Op een werkblad zoeken wat bij elkaar hoort, bv. een plaatje en zijn woord.',
      steps: [
        'Neem met je toestel een foto van het werkblad en kies ze in KlimSlim. Sleep de hoekjes rond het werkblad om bij te snijden (of tik **Niet bijsnijden**). Met **Foto\'s** voeg je later nog foto\'s toe.',
        'Duid groep 1 aan (bv. de plaatjes) en dan groep 2 (bv. de woorden). Met **Raad** toont KlimSlim de gevonden vakjes: tik ze aan. Met **Tekenen** trek je zelf een cirkel. Iets verkeerd? Tik erop en dan op het rode kruisje.',
        'Tik **Start**. Links staan de plaatjes in de volgorde van het werkblad, rechts door elkaar. Je kind bladert met de pijltjes tot de twee plaatjes in beeld bij elkaar horen.',
        'Tik **Juist** of **Fout**. Bij Juist verdwijnt het paar.',
        'Heeft een groep er minder (bv. 2 woorden voor 6 plaatjes)? Dan blijft die groep staan, want één ding past bij meer dan één. Je bent klaar als de grootste groep op is.'
      ],
      tip: 'KlimSlim weet zelf niet wat juist is: jij beslist. Met **Alle plaatjes** en **Alle vakjes** kies je alles in één tik. Kleine dingen? Zoom in met twee vingers of met **+**. Een andere ouder of de school wil dezelfde oefening? Tik **Delen** en stuur de link: wie hem opent, kan meteen spelen.'
    },
    benoemen: {
      group: 'foto', tag: 'Hoe heet dit?',
      href: 'verbind.html?m=name', color: 'var(--pink)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H10l-4 4v-4H4z"/><path d="M8 10h8M8 13h5"/></svg>',
      name: 'Benoemen', example: 'prentjes',
      intro: 'Zeggen hoe iets heet.',
      steps: [
        'Neem met je toestel een foto van het werkblad en kies ze in KlimSlim. Sleep de hoekjes rond het werkblad om bij te snijden.',
        'Duid de dingen aan die je kind moet benoemen: tik ze aan met **Raad**, of omcirkel ze met **Tekenen**. Iets verkeerd? Tik erop en dan op het rode kruisje.',
        'Tik **Start**. Eén voor één verschijnt een stukje van de foto. Je kind zegt hoe het heet.',
        'Tik **Juist** of **Fout**. Wat fout was, komt later nog eens terug.'
      ],
      tip: 'Kent je kind iets al goed? Tik **Ken ik al, weglaten**: het doet dan niet meer mee. Met **Gekende terugzetten** haal je het terug. Een andere ouder of de school wil dezelfde oefening? Tik **Delen** en stuur de link: wie hem opent, kan meteen spelen.'
    },
    verbergen: {
      group: 'foto', tag: 'Wat zit eronder?',
      href: 'verbind.html?m=hide', color: 'var(--teal)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9.6 9.6a2.4 2.4 0 1 1 3.3 2.2c-.6.3-.9.8-.9 1.4"/><circle cx="12" cy="16.3" r=".4" fill="#fff"/></svg>',
      name: 'Verbergen', example: 'zonnestelsel',
      intro: 'Raden wat er verstopt zit op het werkblad.',
      steps: [
        'Neem met je toestel een foto van het werkblad en kies ze in KlimSlim. Sleep de hoekjes rond het werkblad om bij te snijden.',
        'Duid de stukjes aan die verstopt moeten worden, bv. met **Raad** en dan **Alle vakjes** voor alle woorden (nog eens tikken haalt ze weer weg). Iets verkeerd? Tik erop en dan op het rode kruisje.',
        'Tik **Start**. KlimSlim zoomt in op een verstopt stukje, telkens een ander (paars, met een vraagteken), met de foto eromheen. Je kind zegt wat eronder zit; tik erop om te kijken als je wilt, dat hoeft niet. Tik nog eens om het weer te verstoppen. Met **Hele foto** zie je het hele werkblad.',
        'Tik **Juist**: het stukje gaat open (als het nog dicht was) en KlimSlim gaat naar het volgende stukje. **Fout**: het gaat weer dicht en komt op het einde nog eens terug.',
        'Sleep met je vinger om de foto te verschuiven, knijp of tik **+** en **−** om te zoomen. Klopt een vakje niet? Tik **Aanpassen**: sleep om een nieuw vakje te tekenen, of tik op een vakje en dan op het rode kruisje.'
      ],
      tip: 'Leuk om woorden te verstoppen onder de plaatjes: je kind kijkt naar het plaatje en zegt het woord. Een andere ouder of de school wil dezelfde oefening? Tik **Delen** en stuur de link: wie hem opent, kan meteen spelen.'
    },
    /* Demir de mier: our own sheets for the derde kleuterklas (demir/doelen.md), already marked; they play with the ant */
    egypte: {
      group: 'demir', tag: 'Prentjes uit het oude Egypte',
      href: 'verbind.html?voorbeeld=egypte', color: 'var(--g2)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19L12 5l9 14z"/><path d="M7.6 12.2h8.8M5.3 15.8h13.4"/></svg>',
      name: 'Egypte', example: 'egypte',
      intro: 'Prentjes uit het oude Egypte benoemen: de piramide, de farao, de kameel, de Nijlboot ...',
      steps: [
        'Het werkblad is al klaar: tik **Start**.',
        'Eén voor één verschijnt een prentje. Je kind zegt hoe het heet.',
        'Tik **Juist** of **Fout**. Bij Juist legt Demir de mier een steen op haar piramide.'
      ],
      tip: 'Uit de doelen voor de derde kleuterklas: de Nijl, de piramides, de farao, de boer. Vertel er gerust iets bij: wie werd in een piramide begraven? Waarom varen er boten op de Nijl?'
    },
    'toen-en-nu': {
      group: 'demir', tag: 'Vroeger en nu verbinden',
      href: 'verbind.html?voorbeeld=toen-en-nu', color: 'var(--pur)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10M7 20h10"/><path d="M8 4c0 5 8 5.5 8 8s-8 3-8 8M16 4c0 5-8 5.5-8 8s8 3 8 8"/></svg>',
      name: 'Toen en nu', example: 'toen-en-nu',
      intro: 'Wat gebruikten mensen vroeger, en wat gebruiken we nu?',
      steps: [
        'Het werkblad is al klaar: tik **Start**.',
        'Links staat iets van vroeger (toen), rechts iets van nu. Je kind bladert met de pijltjes tot de twee bij elkaar horen.',
        'Tik **Juist** of **Fout**. Bij Juist legt Demir de mier een steen op haar piramide.'
      ],
      tip: 'Praat erover: vroeger woonden mensen in een grot, nu in een huis. Vuur gaf licht, nu een lamp. Papyrus werd een boek, hiërogliefen werden letters. Een kameel of een auto om te reizen; jagen met een speer of naar de winkel.'
    },
    wereldkaart: {
      group: 'demir', tag: 'Werelddelen, polen, rivieren',
      href: 'verbind.html?voorbeeld=wereldkaart', color: 'var(--g1)', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c-3.2 3-3.2 14 0 17M12 3.5c3.2 3 3.2 14 0 17"/></svg>',
      name: 'Wereldkaart', example: 'wereldkaart',
      intro: 'De echte wereldkaart: de werelddelen, de Noordpool en de Zuidpool, België, de Nijl, de Amazone en de Mount Everest.',
      steps: [
        'Het werkblad is al klaar: tik **Start**.',
        'KlimSlim zoomt in op een verstopt woord. Je kind zegt wat eronder zit. Tik erop om te kijken.',
        'Tik **Juist** of **Fout**. Bij Juist legt Demir de mier een steen op haar piramide.'
      ],
      tip: 'Elk werelddeel heeft zijn eigen kleur. België is heel klein: zoek samen het rode rondje. Waar is het koud (de polen), waar is het warm? Heb je thuis een wereldbol? Zoek er dezelfde dingen op.'
    }
  };

  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const rich = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const body = g => `<p class="hIntro">${rich(g.intro)}</p>
    <ol class="hSteps">${g.steps.map(s => `<li><span>${rich(s)}</span></li>`).join('')}</ol>
    ${g.example ? `<a class="hEx" href="verbind.html?voorbeeld=${g.example}"><img src="voorbeelden/${g.example}-klein.jpg" alt="" loading="lazy" width="66" height="93"><span><b>Probeer dit voorbeeld</b>Een werkblad om te testen, alles is al aangeduid.</span></a>` : ''}
    ${g.tip ? `<p class="hTip"><b>Tip voor de ouder</b>${rich(g.tip)}</p>` : ''}`;

  /* The pop-up never leaves the page: a game page may hold work that only lives in memory
     (photos and circles in Verbinden, a round half done), so "all games" is a list inside the sheet. */
  let sheet = null, back = null;
  const $s = sel => sheet.querySelector(sel);
  function build() {
    sheet = document.createElement('div');
    sheet.className = 'sheet'; sheet.id = 'helpSheet';
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'helpTitle');
    sheet.innerHTML = `<div class="panel help"><button class="hBack" data-all hidden>‹ Alle spelletjes</button>
      <h2 id="helpTitle" tabindex="-1"></h2><div id="helpBody"></div>
      <button class="done" data-close>Ik snap het</button>
      <button class="hAll" data-all>Alle spelletjes uitgelegd</button></div>`;
    sheet.addEventListener('click', e => {
      if (e.target === sheet || e.target.closest('[data-close]')) close();
      else if (e.target.closest('[data-all]')) list();
      else { const b = e.target.closest('[data-game]'); if (b) show(b.dataset.game, true) }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) close() });
    document.body.appendChild(sheet);
  }
  /* fromList: opened from the list, so offer a way back to it */
  function show(id, fromList) {
    const g = GAMES[id] || GAMES.klimslim;
    $s('#helpTitle').textContent = g.name;
    $s('#helpBody').innerHTML = body(g);
    $s('.hBack').hidden = !fromList; $s('.hAll').hidden = fromList;
    $s('.panel').scrollTop = 0;
    (fromList ? $s('#helpTitle') : $s('[data-close]')).focus();
  }
  function list() {
    $s('#helpTitle').textContent = 'Alle spelletjes';
    $s('#helpBody').innerHTML = `<div class="hList">${Object.entries(GAMES).map(([id, g]) =>
      `<button class="hRow" data-game="${id}"><span class="ic" style="background:${g.color || 'var(--g1)'}">${g.icon || '?'}</span>
        <span class="t"><b>${esc(g.name)}</b><span>${rich(g.intro)}</span></span></button>`).join('')}</div>`;
    $s('.hBack').hidden = true; $s('.hAll').hidden = true;
    $s('.panel').scrollTop = 0;
    $s('#helpTitle').focus();
  }
  function open(id) {
    if (!sheet) build();
    if (!sheet.classList.contains('on')) back = document.activeElement;
    sheet.classList.add('on');
    show(id, false);
  }
  function close() { sheet.classList.remove('on'); if (back && back.focus) back.focus() }
  /* the home page: one wooden sign per game in a group (its help is behind the "?" inside the game) */
  function tiles(el, group) {
    el.innerHTML = Object.entries(GAMES).filter(([, g]) => g.group === group).map(([id, g]) =>
      `<a class="sign" href="${g.href}" title="${esc(g.tag)}"><span class="board"><span class="ic" style="background:${g.color}">${g.icon}</span><b>${esc(g.name)}</b></span><span class="post"></span></a>`).join('');
  }
  /* the help page, part 1: every game in one line, with a button to play it */
  function overview(el) {
    el.innerHTML = Object.entries(GAMES).filter(([, g]) => g.href).map(([id, g]) =>
      `<div class="card ovRow"><span class="ovIc" style="background:${g.color}">${g.icon}</span>
        <span class="ovTxt"><b>${esc(g.name)}</b><span>${rich(g.intro)}</span><a href="#${id}">Hoe werkt het?</a></span>
        <a class="ovGo" href="${g.href}">Spelen</a></div>`).join('');
  }
  /* the help page: every game, in the order above */
  function page(el) {
    el.innerHTML = Object.entries(GAMES).map(([id, g]) =>
      `<section class="card hCard" id="${id}"><h2>${esc(g.name)}</h2>${body(g)}</section>`).join('');
  }
  /* any element with data-help="id" opens that help */
  document.addEventListener('click', e => { const b = e.target.closest('[data-help]'); if (b) { e.preventDefault(); open(b.dataset.help) } });
  /* "Terug" (href="./"): when we came from home, go back in history instead of loading home again,
     so the browser shows the page it kept (no reload, no flash, the scene where it was).
     The same block is in help.js and saves.js (bewaard.html loads only saves.js); defaultPrevented stops a double back. */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="./"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    let ref; try { ref = new URL(document.referrer) } catch (x) { return }
    const home = new URL('./', location.href);
    if (ref.origin !== home.origin || ref.pathname !== home.pathname || history.length < 2) return;
    e.preventDefault(); history.back();
  });
  return { open, page, overview, tiles, GAMES };
})();

// Webwijk: 3D-portfolio van HG Webdesign
(() => {
const BASIS = document.currentScript && document.currentScript.src ? new URL('.', document.currentScript.src).href : '';
{
// ---------- Inhoud: komt straks uit het Webflow CMS ----------
const PLEKKEN = [
  { id:'reeborghesch', naam:'De Reeborghesch', kort:'Reeborghesch', naar:'De Reeborghesch', onder:'Gebouwd in 2025 met Webflow, vernieuwd in 2026', bord:[-33,9.4,0], kijk:[-30,2.6,3],
    groet:'Rustig hier, h\u00e8? Kijk gerust rond.', site:'dereeborghesch.nl',
    meer:'wijngaard-de-reeborghesch',
    html:'<p>In het buurtschap Kotten, buiten Winterswijk, lag 24 jaar lang een wijngaard met een eigen wijnmakerij. De wijngaarden zijn gerooid en maken nu plaats voor natuur. Op het erf staat ook een vakantiewoning.</p><p>In 2025 bouwde ik de website over de wijngaard en de wijnmakerij. In 2026 stapte de klant over op de huidige website, met nieuwe teksten, een nieuw menu, video\u2019s van het erf en een vernieuwd blog.</p>' },
  { id:'filmhuis', naam:'Filmhuis Winterswijk', kort:'Filmhuis', naar:'het filmhuis', onder:'Gebouwd in 2023 met Webflow', bord:[-21.8,8.8,-22], kijk:[-19.6,2.6,-21.4], hoek:.98,
    groet:'Sst, de film begint zo.', site:'filmhuiswinterswijk.nl',
    meer:'filmhuiswinterswijk-in-webflow',
    html:'<p>Het filmhuis draait roadmovies, documentaires en drama\u2019s in bioscoop Skopein.</p><p>De oude website in Drupal was aan vernieuwing toe en vroeg veel onderhoud. Ik bouwde hem opnieuw in Webflow. Nu is hij sneller en makkelijker bij te houden.</p>' },
  { id:'folkers', naam:'Folkers Houtbewerker', kort:'Folkers', naar:'de werkplaats van Folkers', onder:'Gebouwd in 2019 met Webflow', bord:[-15,7.4,14], kijk:[-13.4,2.2,14.6],
    groet:'Ruik je dat? Vers gezaagd hout.', site:'folkershoutbewerker.nl',
    meer:'folkers-houtbewerker-website-webflow',
    html:'<p>In het Woold bij Winterswijk restaureert Folkers oude meubels en maakt hij nieuwe tafels en stoelen, van hout uit de buurt.</p><p>De website moest rust en eenvoud uitstralen. Daarom heeft hij geen database, maar is hij wel snel op tablet en telefoon.</p>' },
  { id:'prinsen', naam:'Administratiekantoor Prinsen', kort:'Prinsen', naar:'administratiekantoor Prinsen', onder:'Gebouwd in 2018 met Adobe Muse', bord:[13,9.6,-44], kijk:[11,2.6,-40.5],
    groet:'Neem je bonnetjes maar mee.', site:'administratiekantoorprinsen.nl',
    meer:'administratiekantoor-prinsen',
    html:'<p>Administratiekantoor Prinsen zit in een groot vrijstaand huis aan de rand van Winterswijk. Ondernemers kunnen er terecht voor hun administratie, jaarrekening en belastingaangifte.</p><p>Ik maakte er een zakelijke website voor die op elk beeldscherm goed werkt.</p>' },
  { id:'galerie', naam:'Galerie', naar:'de galerie', onder:'Nog meer websites', bord:[22.6,9.4,-19], kijk:[22.7,3,-15.5],
    groet:'Kijk maar rustig rond.', html:'<p>Niet elke website heeft een eigen huis in het dorp. Deze vijf hangen in de galerie.</p>',
    werken:[
      { naam:'Evaq Pro Line', site:'evaq-pro-line.nl', beeld:BASIS+'werk/evaq.jpg', meer:'evacuatie-matras', met:'Webflow, 2019', zin:'Kleine website over een zorgmatras waarmee \u00e9\u00e9n persoon iemand veilig kan evacueren.' },
      { naam:'Roos Matrassen', site:'roos-matrassen.nl', beeld:BASIS+'werk/roos.jpg', meer:'roos-matrassen', met:'Webflow, 2018', zin:'Productpagina van \u00e9\u00e9n pagina. Bestellen doe je in de webshop.' },
      { naam:'AchterhoekScootmobiel', site:'achterhoekscootmobiel.nl', beeld:BASIS+'werk/scootmobiel.jpg', meer:'achterhoekscootmobiel', met:'Webflow, 2018 en 2026', zin:'Website van \u00e9\u00e9n pagina over scootmobielen, in 2026 helemaal opnieuw opgebouwd.' },
      { naam:'Arc en Ciel', site:'arcenciel.nl', beeld:BASIS+'werk/arcenciel.jpg', meer:'arc-en-ciel', met:'Webflow, 2020', zin:'Website over langer zelfstandig thuis wonen, met steeds nieuws en productinformatie.' },
      { naam:'Zorghulpmiddelenonline', site:'zorghulpmiddelenonline.nl', beeld:BASIS+'werk/zorghulpmiddelen.jpg', meer:'zorghulpmiddelenonline', met:'Lightspeed, 2018', zin:'Webshop voor zorghulpmiddelen. Ik verzorgde de opmaak, de advertenties en een deel van de teksten.' }
    ] },
  { id:'tcv', naam:'TCV Installatietechniek', kort:'TCV', naar:'de werkplaats van TCV', onder:'Gebouwd in 2021 met Webflow', bord:[17.5,8,2.5], kijk:[17.6,2.4,5],
    groet:'Lekkage? Hier weten ze raad.', site:'tcvinstallatietechniek.nl',
    meer:'tcv-installatietechniek',
    html:'<p>TCV uit Winterswijk installeert en onderhoudt onder meer cv-ketels, airco\u2019s, zonnepanelen en elektra.</p><p>De oude WordPress-site had een webshop die niet meer nodig was, en vroeg steeds om updates en licenties. Ik verving hem door een eenvoudige website die TCV zelf bijhoudt.</p>' },
  { id:'station', naam:'Station', onder:'Tijdreis naar 1991', bord:[6.6,8.8,19.2], kijk:[2.2,2.6,20.5],
    groet:'De trein staat al onder stoom.',
    html:'<p>Deze trein rijdt terug in de tijd, naar 1991. In dat jaar verschenen de eerste websites. Daarna reis je langs 35 jaar websites maken, tot nu.</p>',
    reizen:[{ naam:'1991', pad:'webflow-webpages/tijdlijn-webdesign', zin:'Tijdlijn van webdesign', aan:'De eerste websites verschijnen. Vanaf hier loop je de tijdlijn door.' }] }
];
// Wandelroutes: elke knoop wijst naar de vorige, het plein is het begin
const KNOPEN = { plein:[0,3], b1:[-3,4,'plein'], b2:[-10.5,4.4,'b1'], reeborghesch:[-25.2,4.6,'b2'], m1:[8,-2,'plein'], m2:[15.4,-5.4,'m1'], galerie:[20.3,-11.9,'m2'], folkers:[-8.2,16.2,'s1'],
  w1:[7,8,'plein'], tcv:[16.2,11,'w1'], s1:[-.5,12,'plein'], station:[0,20.4,'s1'] };
// Ronde zones waar geen bomen mogen groeien
const BOTS = [[12,-45,9.5],[17,-38,4.5],[5,-40,4],[11,-36,3.5],[-15,14,6.2],[19.5,-19.2,4.1],[22.3,-19.2,4.1],[26.1,-19.4,3.5],[14.3,2.5,3.7],[17.5,2.5,3.7],[20.8,2.5,3.7],[20.8,7.9,1.7],[13,7.6,1.1],[6.6,19.2,3.3],[11,19.2,2.9],[14.5,19.2,2.9],[18,19.2,3],[3.2,-2.6,1.8]];

// De kerk: plek en draaiing, met de voorkant naar het dorp. Aan beide lange zijden ligt een plein.
const KERK = [-1, -24.5, 1.36], opKerk = (x, z) => [KERK[0]+x*Math.cos(KERK[2])+z*Math.sin(KERK[2]), KERK[1]-x*Math.sin(KERK[2])+z*Math.cos(KERK[2])];
const PRI = [11.4, -42.4, .1], opPri = (x, z) => [PRI[0]+x*Math.cos(PRI[2])+z*Math.sin(PRI[2]), PRI[1]-x*Math.sin(PRI[2])+z*Math.cos(PRI[2])];
KNOPEN.poort = [...opPri(-2.8, 9.6), 'markt']; KNOPEN.prinsen = [...opPri(-2.6, 3.4), 'poort'];
KNOPEN.hoekje = [...opKerk(-12.9, -9.6), 'markt']; KNOPEN.filmhuis = [...opKerk(-5.2, -11.7), 'hoekje'];
for (const x of [-12, -8.6, -5, -1.6]) BOTS.push([...opKerk(x, -20), 3.7]);
KNOPEN.markt = [...opKerk(-9.8, 0), 'plein']; KNOPEN.noord = [...opKerk(-2, -5.7), 'markt']; KNOPEN.zuid = [...opKerk(-2, 6), 'markt'];
const KRAMEN = [[-9.5,-8.6,0],[-5.4,-8.6,1],[-1.3,-8.6,2],[2.8,-8.6,0],[6.9,-8.6,1]];
for (const [x, m] of [[-4.6,3.1],[-.8,3.8],[3,3.8],[6.6,4]]) BOTS.push([...opKerk(x, 0), m]);
for (const [x, z] of KRAMEN) BOTS.push([...opKerk(x, z), 1.7]);
// Het dorp staat in een eigen blok (shadow DOM), zodat de opmaak van de website en die van het dorp elkaar niet raken.
// <div data-webwijk="heel"> vult het hele scherm; <div data-webwijk> past zich in op een pagina.
const gast = document.querySelector('[data-webwijk]'), INGEBED = gast.dataset.webwijk !== 'heel', wortel = gast.attachShadow({ mode:'open' });
wortel.innerHTML = `<style>
#doos{position:absolute;inset:0;overflow:hidden;container-type:size;color-scheme:light dark;--letter:Overpass,"Trebuchet MS",sans-serif;--kop:var(--letter);--knop:var(--sign);--sky:light-dark(#bfe0ee,#1b2b4a);--card:light-dark(#fff,#14213a);--ink:light-dark(#17233b,#eef3fb);--soft:light-dark(#46536b,#b9c6dc);--sign:#0b4ea2;--brick:#b5402b}
*{box-sizing:border-box;min-width:0}
:host{display:block;position:relative;isolation:isolate;overflow:hidden}
#doos{background:var(--sky);color:var(--ink);font:16px/1.55 var(--letter);text-align:left;letter-spacing:normal}
button,.knop{font:600 16px/1.2 var(--letter);cursor:pointer;min-height:44px}
:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
#wereld{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}
.bord{background:var(--sign);color:#fff;border:2px solid #fff;border-radius:7px;box-shadow:0 0 0 2px var(--sign),0 5px 12px #0003}
header{position:absolute;left:18px;top:18px;padding:9px 18px 6px}
header:hover{background:#0a3f84}#overzicht{all:unset;font:inherit;cursor:pointer}#overzicht::after{content:"";position:absolute;inset:-2px;border-radius:7px}#overzicht:focus-visible::after{outline:3px solid #ffd23f;outline-offset:2px}
.naam{margin:0;font-size:32px;line-height:1.05;font-weight:800}
header p{margin:2px 0 0;font-size:14px}
#labels .bord{position:absolute;left:0;top:0;padding:8px 14px 5px;white-space:nowrap}
#labels .bord:hover{background:#0a3f84}
#praat{position:absolute;left:0;top:0;background:#fff;color:#17233b;padding:8px 14px 6px;border-radius:14px;max-width:240px;pointer-events:none;box-shadow:0 5px 14px #0003;font-weight:600;line-height:1.3;text-align:center}
#praat:empty{display:none}
nav{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:4px;padding:5px;background:var(--card);border-radius:14px;box-shadow:0 6px 20px #0003;max-width:calc(100cqw - 24px);width:max-content;overflow-x:auto;scrollbar-width:none}
nav button{flex:none;border:0;border-radius:10px;padding:4px 16px 1px;background:none;color:var(--ink)}
nav button:hover{background:light-dark(#e4edf8,#233555)}
nav button[aria-current=true]{background:var(--sign);color:#fff}
#seizoen,#daglicht{position:absolute;left:16px;top:104px;display:flex;gap:2px;padding:4px;background:var(--card);border-radius:12px;box-shadow:0 4px 12px #0003}
#daglicht{top:162px}#seizoen[hidden],#daglicht[hidden]{display:none}header,#overzicht{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
#seizoen button,#daglicht button{border:0;border-radius:9px;padding:3px 12px 0;background:none;color:var(--ink);font-size:15px}
#seizoen button:hover,#daglicht button:hover{background:light-dark(#e4edf8,#233555)}#seizoen button[aria-pressed=true],#daglicht button[aria-pressed=true]{background:var(--sign);color:#fff}
#zoom{position:absolute;right:18px;top:18px;display:grid;gap:6px}
#zoom button{width:44px;border:0;border-radius:10px;background:var(--card);color:var(--ink);font-size:22px;box-shadow:0 4px 12px #0003}
#pagina{position:absolute;right:0;top:0;bottom:0;width:min(42cqw,460px);background:var(--card);padding:38px 34px;overflow:auto;box-shadow:-8px 0 30px #0003;transition:transform .45s cubic-bezier(.2,.8,.2,1),visibility .45s}
#pagina[inert]{transform:translateX(105%);visibility:hidden}
#pagina:focus{outline:none}
@container(min-width:701px){#doos:has(#pagina:not([inert])) nav{left:calc((100% - min(42cqw,460px))/2);max-width:calc(100cqw - min(42cqw,460px) - 24px)}#doos:has(#pagina:not([inert])) #zoom{visibility:hidden}}
#pagina h2{font-family:var(--kop);font-size:36px;line-height:1.05;margin:0 0 6px;font-weight:800}
#pagina .onder{color:light-dark(var(--brick),#ff9a80);font-weight:600;margin:0 0 18px}
#pagina ul{padding-left:20px}
.werk{margin:22px 0 0}.werk img{display:block;width:100%;height:auto;padding:10px;background:#fff;border:9px solid #2a2320;box-shadow:0 7px 16px #0004}
.werk h3{margin:14px 0 2px;font-size:20px;line-height:1.2}.werk p{margin:0 0 10px}.werk .met{margin:0 0 4px;font-weight:600;font-size:15px;color:light-dark(var(--brick),#ff9a80)}.paar{display:flex;flex-wrap:wrap;gap:8px}
#pagina .rij{position:sticky;bottom:-38px;z-index:1;background:var(--card);margin-inline:-34px;padding:12px 34px 16px}
.vertrek{background:#0b2f66;color:#fff;border-radius:12px;padding:16px 8px 8px;margin-top:20px}.vertrek h3{display:flex;justify-content:space-between;margin:0;padding:0 12px 8px;font-size:22px;line-height:1.2;color:#ffd21f}.vertrek h3 span{font-size:15px;align-self:end}
#pagina .vertrek ul{list-style:none;margin:0;padding:0}.vertrek li{border-top:1px solid #ffffff2e}.vertrek a{display:grid;grid-template-columns:1fr 28px;column-gap:12px;padding:12px 12px 9px;color:#fff;text-decoration:none;border-radius:8px;line-height:1.3}.vertrek a:hover{background:#ffffff1f}.vertrek a:focus-visible{outline:3px solid #ffd21f;outline-offset:-3px}.vertrek a strong{font-size:18px}.vertrek a span{grid-column:1;font-size:15px;color:#d5e2f5}.vertrek a b{grid-column:2;grid-row:1/3;align-self:center;text-align:center;background:#fff;color:#0b2f66;border-radius:5px;padding:4px 0 1px}
#jaar{position:absolute;left:50%;top:14%;transform:translateX(-50%);font:800 clamp(56px,14cqw,132px)/1 var(--letter);font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 3px 0 #0b2f66,0 6px 22px #0b2f6699;pointer-events:none}#jaar[hidden]{display:none}#overslaan{position:absolute;left:50%;bottom:88px;transform:translateX(-50%);box-shadow:0 5px 14px #0003}#overslaan[hidden]{display:none}#stoom .halte{font-weight:600;color:var(--soft);margin-bottom:4px}
#pagina small{display:block;color:var(--soft);font-size:14px;margin-top:22px}
.knop{display:inline-flex;align-items:center;border:0;border-radius:10px;padding:5px 20px 2px;background:var(--knop);color:#fff;text-decoration:none}
.knop.licht{background:light-dark(#e4edf8,#233555);color:var(--ink)}
.rij{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
#stoom{position:absolute;inset:0;background:light-dark(#f4f8fa,#0f1a30);opacity:0;visibility:hidden;transition:opacity .9s,visibility .9s;display:grid;place-items:center;padding:24px;text-align:center}
#stoom.aan{opacity:1;visibility:visible}
#stoom h2{font-size:clamp(32px,6cqw,52px);line-height:1.05;margin:0 0 10px}
#stoom p{max-width:46ch;margin:0 auto}#stoom .rij{justify-content:center}
#laden{position:absolute;inset:0;display:grid;place-items:center;font-weight:600;pointer-events:none}
@container(max-width:700px){.naam{font-size:24px}header{left:14px;top:14px;padding:7px 13px 4px}
nav button{padding:4px 9px 1px;font-size:15px}#seizoen{left:12px;top:88px}#daglicht{left:12px;top:144px}#seizoen button,#daglicht button{padding:3px 9px 0;font-size:14px}#doos:has(#pagina:not([inert])) :is(#seizoen,#daglicht){visibility:hidden}#labels .bord{font-size:14px;padding:6px 10px 3px}
#pagina{width:auto;left:0;top:auto;max-height:56%;border-radius:20px 20px 0 0;padding:24px 20px}#pagina[inert]{transform:translateY(105%)}#pagina h2{font-size:32px}#pagina .rij{bottom:-24px;margin-inline:-20px;padding-inline:20px}}
/* ingebed op een pagina van de website: lettertypen, kleuren en knoppen van hgwebdesign.nl */
#doos.ingebed{color-scheme:light;--letter:"Inter Variablefont Opsz Wght",Inter,Arial,sans-serif;--kop:Fraunces,Georgia,serif;--ink:#24302d;--soft:#55635f;--knop:#1e5d52;--brick:#b45309}
.ingebed #wereld{touch-action:pan-y}
.ingebed :focus-visible{outline-color:#1c4c69}.ingebed #wereld:focus-visible{outline-offset:-4px}
.ingebed :is(#pagina h2,.werk h3,#stoom h2){color:#1c4c69;font-weight:600}.ingebed :is(.werk h3,.vertrek h3,#stoom h2){font-family:var(--kop)}.ingebed .vertrek h3{font-weight:600}
.ingebed .knop{border-radius:999px;padding:4px 20px}.ingebed .knop:hover{background:#174a41}.ingebed .knop.licht{background:#eef4f2;color:#1c4c69}.ingebed .knop.licht:hover{background:#dde9e5}
.ingebed header{padding:8px 18px}.ingebed .naam{font-size:28px;font-weight:700}.ingebed #labels .bord{padding:7px 14px;font-size:15px}.ingebed #praat{padding:8px 14px}
.ingebed nav button{padding:4px 14px;font-size:15px}.ingebed nav button:hover{background:#eef4f2}.ingebed #seizoen button,.ingebed #daglicht button{padding:3px 12px}
.ingebed .vertrek a{padding:11px 12px}.ingebed .vertrek a strong{font-size:17px}.ingebed .vertrek a b{padding:3px 0}
@container(max-width:700px){.ingebed .naam{font-size:22px}.ingebed header{padding:6px 13px}.ingebed #labels .bord{font-size:13px;padding:6px 10px}.ingebed nav button{padding:4px 9px;font-size:14px}}
</style><div id="doos"${INGEBED ? ' class="ingebed"' : ''}>
<canvas id="wereld" aria-label="3D-dorp. Gebruik het menu onderaan om een plek te bezoeken, of de pijltjestoetsen om te lopen." tabindex="0"></canvas>
<div id="laden">Het dorp wordt opgebouwd…</div>
<header class="bord"><p class="naam"><button id="overzicht" aria-pressed="false" aria-describedby="borduitleg">Webwijk</button></p><p id="borduitleg">Toon het hele dorp</p></header>
<div id="seizoen" hidden role="group" aria-label="Kies een seizoen"></div>
<div id="daglicht" hidden role="group" aria-label="Kies het licht: nu, dag of nacht"></div>
<div id="labels"></div><div id="praat" role="status"></div>
<div id="zoom"><button id="dichter" aria-label="Dichterbij">+</button><button id="verder" aria-label="Verder weg">−</button></div>
<nav id="menu" aria-label="Plekken in het dorp"></nav>
<section id="pagina" inert tabindex="-1" aria-label="Over deze plek"></section>
<div id="jaar" aria-hidden="true" hidden></div>
<button class="knop" id="overslaan" hidden>Rit overslaan</button>
<div id="stoom" inert><div><p class="halte">Aangekomen in</p><h2 id="stoomtitel"></h2><p id="stoomzin"></p><div class="rij"><a class="knop" id="openreis" href="https://www.hgwebdesign.nl" target="_blank" rel="noopener">Bekijk de tijdlijn</a><button class="knop licht" id="terugreis">Terug naar het dorp</button></div></div></div>
</div>`;
const $ = id => wortel.getElementById(id), T = window.THREE, doos = $('doos');
const praat = $('praat'), pagina = $('pagina'), stoomvlak = $('stoom'), canvas = $('wereld');
const rustig = matchMedia('(prefers-reduced-motion:reduce)').matches;
let r;
try { r = new T.WebGLRenderer({ canvas, antialias:true }); }
catch (e) { $('laden').textContent = 'Je browser kan het 3D-dorp niet tonen. Kies hieronder een plek.'; }

let huidig = null, open = null, route = [], doel = null, reis = null;
$('menu').innerHTML = PLEKKEN.map(p => `<button data-plek="${p.id}">${p.kort || p.naam}</button>`).join('');
$('labels').innerHTML = PLEKKEN.map(p => `<button class="bord" tabindex="-1" aria-hidden="true" data-naam="${p.naam}" data-kort="${p.kort || p.naam}" data-plek="${p.id}">${p.naam}</button>`).join('');
wortel.addEventListener('click', e => { const b = e.target.closest('[data-plek]'); if (b) gaNaar(b.dataset.plek); });

// Op de eigen website opent de bestemming vanzelf in hetzelfde venster; elders verschijnt een knop
const EIGEN = /(^|\.)hgwebdesign\.nl$|(^|\.)hg-webdesign\.webflow\.io$/.test(location.hostname);
const SITE = EIGEN ? '/' : 'https://www.hgwebdesign.nl/', PROJECT = SITE+'portfolio-hg-webdesign/', TAB = EIGEN ? '' : ' target="_blank" rel="noopener"';
function toon(id) {
  const p = PLEKKEN.find(p => p.id === id); open = p; huidig = id;
  pagina.innerHTML = `<h2>${p.naam}</h2><p class="onder">${p.onder}</p>${p.html}${(p.werken || []).map(w => `<figure class="werk"><img src="${w.beeld}" alt="Schermafbeelding van de website van ${w.naam}" loading="lazy"><figcaption><h3>${w.naam}</h3><p class="met">${w.met}</p><p>${w.zin}</p><div class="paar"><a class="knop" href="${PROJECT}${w.meer}"${TAB} aria-label="Lees over de website van ${w.naam}">Lees meer</a><a class="knop licht" href="https://www.${w.site}" target="_blank" rel="noopener" aria-label="Bekijk de website van ${w.naam}">Bekijk de website</a></div></figcaption></figure>`).join('')}${p.reizen ? `<div class="vertrek"><h3>Vertrek <span>Spoor</span></h3><ul>${p.reizen.map((b, i) => `<li><a href="${SITE}${b.pad}" data-reis="${i}"${TAB}><strong>${b.naam}</strong><span>${b.zin}</span><b aria-hidden="true">1</b></a></li>`).join('')}</ul></div>` : ''}<div class="rij">${p.site ? `<a class="knop" href="${PROJECT}${p.meer}"${TAB} aria-label="Lees over de website van ${p.naam}">Lees meer</a><a class="knop licht" href="https://www.${p.site}" target="_blank" rel="noopener">Bekijk de website</a>` : ''}<button class="knop licht" id="dicht">Verder wandelen</button></div>`;
  pagina.inert = false; pagina.scrollTop = 0; pagina.focus({ preventScroll:true });
  $('dicht').onclick = () => { sluit(); zeg('Waar gaan we nu heen?'); canvas.focus({ preventScroll:true }); };
  if (p.reizen && r) for (const a of pagina.querySelectorAll('[data-reis]')) a.onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); vertrek(p.reizen[a.dataset.reis]); };
  zeg(p.groet); markeer(id);
}
function sluit() { open = null; pagina.inert = true; markeer(null); }
function markeer(id) { for (const b of $('menu').children) { b.setAttribute('aria-current', b.dataset.plek === id); if (b.dataset.plek === id) $('menu').scrollTo({ left:b.offsetLeft-60, behavior:'smooth' }); } }
let zegTijd = 0, zoekPad = () => [], overzicht = () => {};
function zeg(t) { praat.textContent = t; zegTijd = 5; }


function gaNaar(id) {
  if (!r) return toon(id);
  if (reis) return;
  sluit(); markeer(id);
  overzicht(false);
  const [x, z] = KNOPEN[id];
  if (rustig) { gids.position.set(x, 0, z); return toon(id); }
  if (Math.hypot(x-gids.position.x, z-gids.position.z) < .6) return toon(id);
  route = zoekPad(gids.position.x, gids.position.z, x, z); if (!route.length) { doel = null; return toon(id); } doel = id;
  zeg(`Loop maar mee naar ${PLEKKEN.find(p => p.id === id).naar || (id === 'station' ? 'het station' : 'de ' + id)}.`);
}

if (r) {
// ---------- Basis ----------
r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
var scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 2, 480), klok = new T.Clock(), gids = new T.Group();
scene.fog = new T.Fog(0xbfe0ee, 85, 185);
const hemi = new T.HemisphereLight(0xffffff, 0x6f8a4a, 1.7), zon = new T.DirectionalLight(0xfff0d0, 2.6);
zon.castShadow = true; zon.shadow.mapSize.set(2048, 2048); zon.shadow.bias = -.0006; zon.shadow.normalBias = .05;
Object.assign(zon.shadow.camera, { left:-48, right:48, top:48, bottom:-48, near:5, far:150 });
scene.add(hemi, zon, zon.target);
let zaad = 7; const rnd = () => (zaad = zaad*16807 % 2147483647) / 2147483647;
const m4_ = () => new T.Matrix4();
const mat = (c, o) => new T.MeshLambertMaterial({ color:c, ...o });
// Seizoenen: 0 voorjaar, 1 zomer, 2 najaar, 3 winter
const wissel = [], bloeiers = []; // materialen die van kleur wisselen; voorwerpen die alleen in voorjaar en zomer bloeien
const seizoenskleur = (m, voorjaar, najaar, winter) => { wissel.push({ m, k:[voorjaar, m.color.getHex(), najaar, winter].map(c => new T.Color(c)), van:new T.Color() }); return m; };
function doek(w, h, f, rx, ry) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4; return t; }
const steen = (basis, tinten) => mat(0xffffff, { map:doek(128, 128, (g, w) => { g.fillStyle = basis; g.fillRect(0, 0, w, w);
  for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { g.fillStyle = tinten[rnd()*tinten.length|0]; g.fillRect(x*32+(y%2)*16+1, y*16+1, 30, 14); } }, 1, 1) });
const pannen = (a, b) => mat(0xffffff, { map:doek(64, 64, g => { g.fillStyle = a; g.fillRect(0, 0, 64, 64); g.fillStyle = b; for (let y = 0; y < 4; y++) { g.fillRect(0, y*16, 64, 4); g.fillRect((y%2)*16, y*16, 3, 16); g.fillRect((y%2)*16+32, y*16, 3, 16); } }, .8, .8), side:T.DoubleSide });
const M = { bak:steen('#c79a83', ['#a5482f','#b0523a','#98402a','#ab4d35']), bak2:steen('#cfae97', ['#b8664a','#c07355','#ad5c42']),
  rood:pannen('#b9553a','#93402b'), grijs:pannen('#59606a','#454b55'), wit:mat(0xf6f3ea), groen:mat(0x1f6b45), hout:mat(0x7a5636), donker:mat(0x3a3330),
  raam:mat(0x7fa3b5, { emissive:0xffc45e, emissiveIntensity:0 }), zand:mat(0xe3cc98), steen:mat(0xb9b3a6), ijzer:mat(0x4a4f57), oever:mat(0x6d9a45), lamp:mat(0xfff1cc, { emissive:0xffc766, emissiveIntensity:0 }), rood2:mat(0xc8321f), nok:mat(0x7d3a2a), zandsteen:steen('#8f8674', ['#b7ac95','#aaa08a','#9d9480','#c0b69f']), nis:mat(0x857c6a), zandlicht:mat(0xc9bea5), rond:steen('#c79a83', ['#a5482f','#b0523a','#98402a','#ab4d35']), stbak:steen('#a98570', ['#87432f','#7c3b2a','#924a35','#81402e']), geelsteen:mat(0xd9b777), lei:mat(0x4f5a68), geel:mat(0xf2b134), zwart:mat(0x24262b) };
M.rond.map.repeat.set(7, 1.6); M.zandsteen.map.repeat.set(1, 1);
function mesh(geo, m, x=0, y=0, z=0, ouder=scene) { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; ouder.add(o); return o; }
const blok = (w, h, d, m, x, y, z, o) => mesh(new T.BoxGeometry(w, h, d), m, x, y, z, o);
const buis = (a, b, h, n, m, x, y, z, o) => mesh(new T.CylinderGeometry(a, b, h, n), m, x, y, z, o);

// ---------- Landschap ----------
const gras = mesh(new T.CircleGeometry(190, 48), seizoenskleur(mat(0x86b552), 0x90c850, 0x96a84e, 0x9aa88a)); gras.rotation.x = -Math.PI/2; gras.castShadow = false;
const paden = []; // punten op zandpaden: daar loopt de gids het liefst
function lint(pts, b, y, m) { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], 0, p[1]))), n = pts.length*14, v = [], ix = [];
  for (let i = 0; i <= n; i++) { const p = c.getPoint(i/n), t = c.getTangent(i/n); paden.push([p.x, p.z]); v.push(p.x-t.z*b/2, y, p.z+t.x*b/2, p.x+t.z*b/2, y, p.z-t.x*b/2); if (i < n) ix.push(i*2, i*2+1, i*2+2, i*2+1, i*2+3, i*2+2); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals();
  m.side = T.DoubleSide; const o = mesh(g, m); o.castShadow = false; return o; }
// akkers en weiden
[[-34,18.6,34,7,0x9dc45f],[-44,-8,22,26,0x9dc45f],[42,15.5,20,10,0xc9d36a,1],[44,-18,26,24,0x74a647],[-24,-52,34,20,0xe0c25a,1],[16,-66,38,20,0x93bf58],[-16,48,40,24,0x7bae4b],[34,50,38,26,0xd3bd58,1]].forEach(([x,z,w,d,c,rijen]) => {
  const akker = rijen ? [0xf0d83c, 0x8d6c4a, 0x9a8266] : [0x9ed058, 0xa5b055, 0xa3ae92], v = mesh(new T.PlaneGeometry(w, d), seizoenskleur(mat(c), ...akker), x, .03, z), rug = rijen && seizoenskleur(mat(new T.Color(c).multiplyScalar(.9)), 0xdcc22c, 0x755738, 0x7d6850); v.rotation.x = -Math.PI/2; v.castShadow = false;
  if (rijen) for (let i = 1; i < w/1.6; i++) { const s = blok(.7, .28, d-1, rug, x-w/2+i*1.6, .14, z); s.castShadow = false; } });
// paden en plein
const P = k => KNOPEN[k].slice(0, 2);
lint([P('plein'),P('b1'),P('b2'),[-18,6],P('reeborghesch')], 2.2, .06, M.zand);
lint([[0,-4],[-1.5,-8],[-3.4,-12.5]], 2.6, .062, M.zand);
lint([P('m2'),[18.6,-7.8],[20.1,-12.5]], 2, .062, M.zand); lint([P('s1'),[-4,14.6],P('folkers')], 2, .062, M.zand); lint([[7.8,-30.4],opPri(-2.8,10),opPri(-2.8,7),opPri(-2.8,2)], 2.4, .058, M.zand);
lint([P('plein'),P('m1'),P('m2'),[30,-5],[70,-7]], 2.2, .065, M.zand);
lint([P('plein'),P('w1'),P('tcv'),[30,10],[70,6]], 2.2, .07, M.zand);
lint([P('plein'),P('s1'),P('station')], 2.2, .075, M.zand);
const plein = mesh(new T.CircleGeometry(5.6, 32), M.steen, 0, .09, .6); plein.rotation.x = -Math.PI/2; plein.castShadow = false;
const kl = mesh(new T.RingGeometry(3.4, 3.7, 32), M.bak2, 0, .1, .6); kl.rotation.x = -Math.PI/2; kl.castShadow = false;

// ---------- Gebouwen ----------
function gebouw(x, z, plek) { const g = new T.Group(); g.position.set(x, 0, z); g.userData.plek = plek; scene.add(g); return g; }
function huis(g, w, h, nok, d, muur, dak, over=.5) {
  const s = new T.Shape([[-w/2,0],[w/2,0],[w/2,h],[0,h+nok],[-w/2,h]].map(p => new T.Vector2(...p)));
  mesh(new T.ExtrudeGeometry(s, { depth:d, bevelEnabled:false }), muur, 0, 0, -d/2, g);
  const a = Math.atan2(nok, w/2), l = Math.hypot(nok, w/2)+over;
  for (const k of [-1, 1]) { const p = new T.PlaneGeometry(d+over*1.6, l), uv = p.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)*d, uv.getY(i)*l);
    const o = blok(l, .22, d+over*1.6, dak.map ? M.zwart : dak, k*(l/2*Math.cos(a)), h+nok-l/2*Math.sin(a)+.1, 0, g); o.rotation.z = -k*a;
    const t = mesh(p, dak, 0, .12, 0, o); t.rotation.set(-Math.PI/2, 0, Math.PI/2); }
  blok(.3, .2, d+over*1.6, dak.map && dak !== M.grijs && !dak.zwart ? M.nok : M.ijzer, 0, h+nok+.22, 0, g).castShadow = false; }
function raam(g, x, y, z, w=.9, h=1.2, luik=true, zij=0) { const o = new T.Group(); o.position.set(x, y, z); o.rotation.y = zij; g.add(o);
  blok(w+.2, h+.2, .12, M.wit, 0, 0, 0, o); blok(w, h, .14, M.raam, 0, 0, .02, o); blok(.07, h, .18, M.wit, 0, 0, .02, o); blok(w, .07, .18, M.wit, 0, h*.12, .02, o);
  if (luik) for (const s of [-1, 1]) { blok(.42, h+.1, .1, M.groen, s*(w/2+.34), 0, .03, o); const r1 = blok(.2, .2, .13, M.wit, s*(w/2+.34), 0, .03, o); r1.rotation.z = Math.PI/4; } }
// boogvorm: rond (station) of spits (kerk)
function boogvlak(g, x, y, z, w, h, spits, m, dik=.12, zij=0) { const s = new T.Shape(), k = w/2, b = h-(spits ? w*.9 : k); s.moveTo(-k, 0); s.lineTo(k, 0); s.lineTo(k, b);
  if (spits) { s.quadraticCurveTo(k, b+w*.55, 0, h); s.quadraticCurveTo(-k, b+w*.55, -k, b); } else s.absarc(0, b, k, 0, Math.PI, false);
  const o = mesh(new T.ExtrudeGeometry(s, { depth:dik, bevelEnabled:false, curveSegments:8 }), m, x, y, z, g); o.rotation.y = zij; return o; }
function boograam(g, x, y, z, w, h, spits, rand, zij=0) { const o = new T.Group(); o.position.set(x, y, z); o.rotation.y = zij; g.add(o);
  boogvlak(o, 0, -.08, 0, w+.36, h+.28, spits, rand, .07); boogvlak(o, 0, 0, 0, w+.1, h+.06, spits, M.wit, .1); boogvlak(o, 0, .06, 0, w-.06, h-.08, spits, M.raam, .13);
  blok(.06, h-.15, .05, M.wit, 0, h/2, .13, o); for (const f of [.33, .62]) blok(w-.08, .06, .05, M.wit, 0, h*f, .13, o); }
// witte houten sierlijst langs een topgevel
function sierlijst(g, w, h, nok, z) { const a = Math.atan2(nok, w/2), l = Math.hypot(nok, w/2)+.45;
  for (const k of [-1, 1]) { const o = new T.Group(); o.position.set(0, h+nok+.02, z); o.rotation.z = -k*a; g.add(o); blok(l, .34, .12, M.wit, k*l/2, -.08, 0, o); for (let i = .35; i < l; i += .36) { const t = blok(.2, .2, .1, M.wit, k*i, -.27, 0, o); t.rotation.z = Math.PI/4; } }
  blok(.13, 1.5, .13, M.wit, 0, h+nok-.1, z+.03, g); blok(w*.34, .12, .12, M.wit, 0, h+nok*.62, z, g); }
function deel(g, x, z, draai=0) { const o = new T.Group(); o.position.set(x, 0, z); o.rotation.y = draai; g.add(o); return o; }
function deur(g, x, z, w=1.1, h=2.1, m=M.groen) { blok(w+.24, h+.14, .14, M.wit, x, h/2, z, g); blok(w, h, .18, m, x, h/2, z+.02, g); }
function pijp(g, x, y, z) { blok(.7, 1.6, .7, M.bak, x, y, z, g); blok(.86, .18, .86, M.steen, x, y+.8, z, g); }
// De Reeborghesch: huis Boomkamp met oranje zijvleugel, serre, siertuin en bosrand
const REE = [-33, 0, .35], opRee = (x, z) => [REE[0]+x*Math.cos(REE[2])+z*Math.sin(REE[2]), REE[1]-x*Math.sin(REE[2])+z*Math.cos(REE[2])];
{ const g = gebouw(REE[0], REE[1], 'reeborghesch'); g.rotation.y = REE[2];
  const steenrood = steen('#a87f70', ['#8f3b31','#9a4438','#863529','#a04a3d']), oranje = pannen('#e07a3f','#b85a2b'), bruin = mat(0x5e2a22), haag = mat(0x5f9438), grind = mat(0xe9e2d2), gazon = mat(0x93bd55);
  huis(deel(g, 0, -5), 6.8, 2.6, 4.7, 10, steenrood, M.grijs, .35);
  huis(deel(g, -6.9, -4.6, Math.PI/2), 6.6, 2.3, 3.9, 7.4, steenrood, oranje, .55);
  // dakkapel
  blok(4.6, 1.5, 2.6, bruin, -6.6, 4.25, -3.2, g); blok(5, .16, 3, M.wit, -6.6, 5.05, -3.1, g); for (const x of [-7.9, -5.3]) { blok(1.6, 1, .1, M.wit, x, 4.3, -1.87, g); for (const k of [-.38, .38]) blok(.66, .84, .12, M.raam, x+k, 4.3, -1.85, g); }
  // voorgevel met naam
  const kozijn = (x, y, w, h, m) => { blok(w+.22, h+.22, .12, m, x, y, .03, g); blok(w, h, .14, M.raam, x, y, .06, g); blok(.07, h, .18, m, x, y, .06, g); };
  blok(.62, .95, .12, M.wit, 0, 5.75, .03, g); blok(.42, .75, .14, M.raam, 0, 5.75, .06, g); kozijn(.1, 3.35, 1.5, 1.3, M.wit); kozijn(-1.5, 1.35, 1.25, 1.3, bruin);
  const naam = mesh(new T.PlaneGeometry(3.3, .55), new T.MeshLambertMaterial({ transparent:true, map:doek(512, 86, (c, w) => { c.font = '800 74px Overpass, Arial, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#4a201a'; c.fillText('BOOMKAMP', w/2+4, 71, 490); c.fillStyle = '#f1ebe0'; c.fillText('BOOMKAMP', w/2, 67, 490); }, 1, 1) }), 0, 4.72, .06, g); naam.castShadow = false;
  blok(1, 2.1, .14, M.wit, 1.15, 1.05, .04, g); blok(.7, 1.1, .16, M.raam, 1.15, 1.4, .06, g); pijp(g, 1.7, 6.9, -3.2); pijp(g, -.4, 7.6, -7.6);
  // serre
  { const v = deel(g, 4, -.6); blok(4.2, .6, 4.4, steenrood, 0, .3, 0, v); blok(4, 1.5, 4.2, (M.serre = mat(0xbfd9de, { emissive:0xffc45e, emissiveIntensity:0, transparent:true, opacity:.55 })), 0, 1.35, 0, v);
    for (let i = 0; i < 5; i++) for (const q of [-1, 1]) { blok(.1, 1.6, .1, M.wit, -2.05+i*1.025, 1.35, q*2.15, v); blok(.1, 1.6, .1, M.wit, q*2.05, 1.35, -2.15+i*1.075, v); }
    blok(4.4, .16, 4.6, M.wit, 0, 2.2, 0, v); const d = mesh(new T.ConeGeometry(3.15, 1, 4), mat(0xe8ecec), 0, 2.75, 0, v); d.rotation.y = Math.PI/4; }
  // vleugel: tuindeuren en terras
  for (const x of [-9.4, -7.6, -4.6]) { blok(1.2, 1.7, .1, bruin, x, 1.05, -1.25, g); blok(1, 1.5, .14, M.raam, x, 1.05, -1.24, g); } blok(.95, 2, .12, M.wit, -6.1, 1, -1.22, g); blok(.65, 1.2, .16, M.raam, -6.1, 1.25, -1.21, g);
  const terras = blok(6.6, .08, 3.6, M.steen, -7, .06, .8, g); terras.castShadow = false;
  buis(.05, .05, 2.6, 6, M.hout, -7, 1.3, 1, g); mesh(new T.ConeGeometry(1.6, .65, 8), mat(0xf4ede2), -7, 2.55, 1, g); buis(1.62, 1.62, .14, 8, M.rood2, -7, 2.2, 1, g); buis(.65, .65, .08, 12, M.wit, -7, .85, 1, g); for (let j = 0; j < 4; j++) blok(.42, .5, .42, M.hout, -7+Math.cos(j*1.57+.8)*1.1, .3, 1+Math.sin(j*1.57+.8)*1.1, g);
  // siertuin: ronde grindpaden, buxushagen en borders
  const plat = (geo, m, x, y, z) => { const o = mesh(geo, m, x, y, z, g); o.rotation.x = -Math.PI/2; o.castShadow = false; return o; };
  plat(new T.CircleGeometry(5.6, 36), gazon, -2, .05, 8.2); plat(new T.RingGeometry(1.5, 2.2, 32), grind, -2, .08, 8.2); plat(new T.PlaneGeometry(1, 5), grind, 1, .07, 2.6);
  for (let i = 0; i < 40; i++) { const h = i/40*Math.PI*2; if (Math.abs(Math.sin(h*2)) < .2) continue; const o = blok(.62, .75, .62, haag, -2+Math.cos(h)*3.9, .38, 8.2+Math.sin(h)*3.9, g); o.rotation.y = -h; }
  for (let i = 0; i < 22; i++) { const h = Math.PI*(.02+i/22*.96); if (i === 10 || i === 11) continue; const o = blok(.85, .85, .7, haag, -2+Math.cos(h)*5.7, .42, 8.2+Math.sin(h)*5.7, g); o.rotation.y = -h+Math.PI/2; }
  seizoenskleur(gazon, 0x98cc55, 0x9fae52, 0xa3ae92);
  const bloem = [0xd8439a, 0xf2f0f7, 0x9a6bd1, 0xf2b134, 0xd9482f].map(k => mat(k)), bol = (x, z, s, m, y = s*.6) => { const o = mesh(new T.IcosahedronGeometry(s, 0), m, x, y, z, g); if (bloem.includes(m)) bloeiers.push(o); return o; };
  for (let i = 0; i < 16; i++) { const h = i*.9; bol(-2+Math.cos(h)*(.3+i%3*.4), 8.2+Math.sin(h)*(.3+i%3*.4), .24, bloem[i%5], .3); }
  for (let i = 0; i < 12; i++) bol(-3.4+i*.32, .75+(i%2)*.3, .26, i%3 ? haag : bloem[i%5]); [[4.7,12.5,1.1],[5.9,11.6,.9],[3.6,13.3,.8]].forEach(p => bol(...p, mat(0xc9cf3a))); [[-10.6,4.6,.8],[-9.4,5.6,.65],[6.8,3.4,.7]].forEach(p => bol(...p, haag));
  for (const [x, z, m] of [[0,-2.6,4],[0,-7,4],[-7,-4.6,4.2],[4,-.6,2.9],[-2,8.2,1.6]]) BOTS.push([...opRee(x, z), m]);
  // bloemrijke weide op de plek van de oude wijngaard, met hekpalen
  plat(new T.PlaneGeometry(13, 15), seizoenskleur(mat(0xa9cc62), 0xa4d45c, 0xaeb060, 0xa3ae92), -20, .05, -1); const bl = new T.InstancedMesh(new T.IcosahedronGeometry(.13, 0), new T.MeshLambertMaterial(), 260), mm = new T.Matrix4(), kk = new T.Color();
  for (let i = 0; i < 260; i++) { bl.setMatrixAt(i, mm.makeTranslation(-20+(rnd()-.5)*12.6, .22, -1+(rnd()-.5)*14.6)); bl.setColorAt(i, kk.setHex([0xffffff,0xf5d547,0xd8439a,0x8f7be0,0xe5533c][rnd()*5|0])); } bl.frustumCulled = false; g.add(bl); bloeiers.push(bl);
  for (let i = 0; i <= 8; i++) blok(.12, .9, .12, M.hout, -26.4+i*1.6, .45, 6.6, g); for (const y of [.45, .8]) blok(12.9, .07, .06, M.hout, -20, y, 6.6, g);
  // treurwilgen achter het huis
  for (const [x, z, q] of [[-13.4,-9.5,1.1],[-9.6,-13,1.25]]) { const w = deel(g, x, z); w.scale.setScalar(q); buis(.3, .45, 3, 7, M.hout, 0, 1.5, 0, w); const blad = seizoenskleur(new T.MeshLambertMaterial({ color:0xa9c65a, flatShading:true }), 0xc3dc6a, 0xd9b53e, 0xb08f55), k = mesh(new T.IcosahedronGeometry(2.3, 1), blad, 0, 4.6, 0, w); k.scale.y = .75;
    for (let i = 0; i < 13; i++) { const h = i/13*6.283, o = mesh(new T.ConeGeometry(.62, 3.5+(i%3)*.5, 5), blad, Math.cos(h)*1.95, 2.9, Math.sin(h)*1.95, w); o.rotation.set(Math.PI, h, 0); } }
}
// galerie voor de overige websites: een eigen ontwerp met witte vlakken, zwarte lijnen en primaire kleuren
{ const g = gebouw(22.5, -19, 'galerie'), V = 3.6;
  const K = { w:mat(0xf7f5ef), g:mat(0xc9ccd0), z:mat(0x17181b), r:mat(0xd0281f), b:mat(0x1d4aa0), y:mat(0xf4c21c), o:M.raam, d:mat(0xb98a4a, { emissive:0xffc97a, emissiveIntensity:.45 }) };
  // vlakken: [links, rechts, onder, boven, kleur]
  const compositie = (o, cellen) => cellen.forEach(([a, c, e, f, k]) => { blok(c-a, f-e, .1, K[k], (a+c)/2, (e+f)/2, 0, o);
    for (const y of [e, f]) blok(c-a+.13, .13, .2, K.z, (a+c)/2, y, .02, o); for (const x of [a, c]) blok(.13, f-e+.13, .2, K.z, x, (e+f)/2, .02, o); });
  blok(7, 6, 7, K.w, -1.6, 3, 0, g); blok(4, 4.4, 5.6, K.w, 3.8, 2.2, -.5, g);
  compositie(deel(g, -1.6, V-.06), [[-3.5,-2.1,0,2.7,'o'],[-2.1,-.1,0,2.7,'d'],[-.1,3.5,0,.7,'w'],[-.1,2.3,.7,2.7,'o'],[2.3,3.5,.7,2.7,'b'],[-3.5,-1.2,2.7,3.5,'w'],[-1.2,3.5,2.7,3.5,'g'],[-3.5,-2.6,3.5,6,'y'],[-2.6,.6,3.5,6,'o'],[.6,3.5,3.5,4.4,'w'],[.6,2.2,4.4,6,'w'],[2.2,3.5,4.4,6,'r']]);
  compositie(deel(g, 3.8, 2.36), [[-1.9,.6,0,1.5,'w'],[-1.9,-.9,1.5,4.4,'r'],[-.9,.6,1.5,4.4,'o'],[.6,2,0,3.2,'o'],[.6,2,3.2,4.4,'y']]);
  compositie(deel(g, 5.86, -.5, Math.PI/2), [[-2.8,-.6,0,1.2,'w'],[-2.8,-.6,1.2,4.4,'o'],[-.6,1,0,4.4,'w'],[1,2.8,0,2.2,'b'],[1,2.8,2.2,4.4,'w']]);
  compositie(deel(g, -5.16, 0, -Math.PI/2), [[-3.5,-1,0,3.6,'w'],[-3.5,-1,3.6,6,'r'],[-1,1.6,0,6,'o'],[1.6,3.5,0,1.8,'y'],[1.6,3.5,1.8,6,'w']]);
  // platte daken die uitsteken, luifel en balkon
  blok(7.9, .22, 8, K.w, -1.4, 6.12, .15, g); blok(7.94, .08, 8.04, K.z, -1.4, 6, .15, g); blok(4.7, .2, 6.6, K.g, 3.9, 4.5, -.4, g); blok(1.7, .5, 1.7, K.g, -2.6, 6.45, -1.6, g); blok(1.2, 1.1, 1.2, K.w, .4, 6.7, -2, g);
  blok(3.4, .16, 1.7, K.w, -2.6, 2.86, V+.8, g); blok(3.4, .2, .1, K.r, -2.6, 2.86, V+1.66, g); blok(.13, 2.8, .13, K.z, -4.1, 1.4, V+1.5, g); blok(.13, 2.8, .13, K.y, -1.1, 1.4, V+1.5, g);
  for (const y of [4.95, 5.3]) blok(4.4, .07, .07, K.z, 3.8, y, 2.7, g); for (const x of [1.7, 3.1, 4.5, 5.9]) blok(.07, .85, .07, K.z, x, 4.95, 2.7, g);
  // naambord
  const naam = doek(1024, 210, (c, w, h) => { c.fillStyle = '#f7f5ef'; c.fillRect(0, 0, w, h); c.fillStyle = '#d0281f'; c.fillRect(0, 0, 96, 130); c.fillStyle = '#f4c21c'; c.fillRect(0, 130, 96, 80); c.fillStyle = '#1d4aa0'; c.fillRect(948, 90, 76, 120); c.fillStyle = '#17181b'; for (const r of [[96, 0, 12, h], [936, 0, 12, h], [0, 124, 96, 12], [936, 84, 88, 12], [0, 0, w, 10], [0, h-10, w, 10]]) c.fillRect(...r); c.font = '800 142px Overpass, Arial, sans-serif'; c.textAlign = 'center'; c.fillText('GALERIE', 522, 158, 780); }, 1, 1);
  blok(5.7, 1.22, .14, K.z, -1.5, 6.85, V+.35, g); mesh(new T.PlaneGeometry(5.55, 1.1), mat(0xffffff, { map:naam, emissive:0xffffff, emissiveMap:naam, emissiveIntensity:.25 }), -1.5, 6.85, V+.44, g).castShadow = false;
  // plein met schildersezels: eigen schilderijtjes van het dorp
  const vloer = mesh(new T.PlaneGeometry(13, 4), mat(0xd9d5cb), .2, .058, V+1.9, g); vloer.rotation.x = -Math.PI/2; vloer.castShadow = false;
  const schilder = [
    c => { c.fillStyle = '#bfe0ee'; c.fillRect(0, 0, 128, 96); c.fillStyle = '#86b552'; c.fillRect(0, 62, 128, 34); c.fillStyle = '#7d3a2a'; c.fillRect(38, 44, 22, 28); c.fillRect(60, 52, 34, 20); c.fillStyle = '#4f5a68'; c.beginPath(); c.moveTo(36, 44); c.lineTo(49, 8); c.lineTo(62, 44); c.fill(); c.fillRect(60, 46, 36, 8); },
    c => { c.fillStyle = '#f2b67a'; c.fillRect(0, 0, 128, 96); c.fillStyle = '#c8321f'; c.beginPath(); c.arc(92, 34, 16, 0, 7); c.fill(); c.fillStyle = '#33506b'; c.fillRect(0, 70, 128, 26); c.strokeStyle = '#22303f'; c.lineWidth = 6; c.beginPath(); c.moveTo(44, 80); c.lineTo(44, 46); c.moveTo(44, 62); c.lineTo(24, 38); c.moveTo(44, 54); c.lineTo(66, 28); c.moveTo(44, 48); c.lineTo(40, 18); c.stroke(); },
    c => { c.fillStyle = '#e8eef1'; c.fillRect(0, 0, 128, 96); c.fillStyle = '#58a9c9'; c.fillRect(0, 74, 128, 22); c.fillStyle = '#7d92a8'; c.beginPath(); c.ellipse(58, 50, 26, 13, .2, 0, 7); c.fill(); c.strokeStyle = '#7d92a8'; c.lineWidth = 6; c.beginPath(); c.moveTo(78, 46); c.quadraticCurveTo(96, 34, 86, 18); c.stroke(); c.strokeStyle = '#f08a24'; c.lineWidth = 4; c.beginPath(); c.moveTo(86, 18); c.lineTo(112, 20); c.moveTo(54, 62); c.lineTo(54, 86); c.moveTo(64, 62); c.lineTo(64, 86); c.stroke(); }];
  [[1.1, 2.5, .15], [3.3, 2.1, -.1], [5.3, 1.7, -.35]].forEach(([x, z, h], i) => { const e = deel(g, x, V+z, h); for (const k of [-1, 1]) { const p = blok(.09, 2.3, .09, M.hout, k*.42, 1.12, .05, e); p.rotation.z = k*.16; } const s = blok(.09, 2.2, .09, M.hout, 0, 1, -.45, e); s.rotation.x = .4; blok(1.3, .09, .22, M.hout, 0, .72, .16, e);
    const d = deel(e, 0, .16); d.position.y = 1.32; d.rotation.x = -.14; blok(1.5, 1.14, .08, M.hout, 0, 0, 0, d); mesh(new T.PlaneGeometry(1.36, 1), mat(0xffffff, { map:doek(128, 96, schilder[i], 1, 1) }), 0, 0, .05, d).castShadow = false; });
  // gestapelde kleurblokken als beeld
  [[-5.6,.45,.9,'w'],[-5.5,1.25,.7,'b'],[-5.65,1.88,.55,'y'],[-5.55,2.38,.42,'r']].forEach(([x, y, m, k], i) => { blok(m, m, m, K[k], x, y, V+1.9, g).rotation.y = i*.3; });
}
// administratiekantoor Prinsen: vrijstaand huis met oprit, hagen en carport aan de rand van het dorp
{ const g = gebouw(PRI[0], PRI[1], 'prinsen'); g.rotation.y = PRI[2];
  const muur = steen('#e6d8c9', ['#e0bfa9','#d6b19a','#e6c9b5','#dab8a2']), dak = pannen('#34363d','#202228'), _ = dak.zwart = true, plint = mat(0x4b4f55), luik = mat(0x2a2d33), haag = mat(0x5f9438), oprit = steen('#96705f', ['#a8604a','#b26a52','#9c5743','#ad6650']);
  const vlak = (w, d, m, x, y, z) => { const o = mesh(new T.PlaneGeometry(w, d), m, x, y, z, g); o.rotation.x = -Math.PI/2; o.castShadow = false; const uv = o.geometry.attributes.uv; if (m.map) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)*w, uv.getY(i)*d); return o; };
  vlak(16.6, 17.4, seizoenskleur(mat(0x9cc858), 0x9cd05a, 0xa9ad60, 0xa3ae92), -.7, .05, -.6);
  vlak(4, 10, oprit, -2.8, .07, 5); vlak(8.2, 3.4, oprit, -4.7, .075, .9); vlak(3.6, 5.4, oprit, -7, .075, -3.2);
  // voorhuis met de hoge puntgevel, zijvleugel met dakkapel
  const v = deel(g, 2.9, -3.6); huis(v, 6.2, 2.7, 4.2, 7.2, muur, dak, .12); blok(6.3, .5, 7.3, plint, 2.9, .25, -3.6, g);
  const w = deel(g, -2.1, -3.9, Math.PI/2); huis(w, 6, 2.7, 3.2, 4.6, muur, dak, .12); blok(4.7, .5, 6.1, plint, -2.05, .25, -3.9, g);
  { const a = Math.atan2(3.2, 3), l = Math.hypot(3.2, 3)+.15; for (const k of [-1, 1]) { const o = blok(.16, .34, l, M.wit, -4.52, 5.9-l/2*Math.sin(a)+.08, -3.9+k*l/2*Math.cos(a), g); o.rotation.x = k*a; } }
  blok(.95, 1.5, .8, muur, 2.9, 7.25, -.42, g); blok(1.15, .16, 1, M.steen, 2.9, 8.02, -.42, g);
  // ramen en luiken in de puntgevel
  blok(.55, .8, .1, M.wit, 2.9, 5.75, .03, g); blok(.35, .6, .12, M.raam, 2.9, 5.75, .05, g);
  for (const x of [1.75, 4.05]) { blok(.95, 1.35, .1, M.wit, x, 3.75, .03, g); blok(.8, 1.2, .12, M.raam, x, 3.75, .05, g); blok(.05, 1.2, .14, M.wit, x, 3.75, .05, g); blok(1.1, .1, .22, plint, x, 3.03, .06, g);
    blok(.95, 1.85, .1, M.wit, x, 1.45, .03, g); blok(.8, 1.7, .12, M.raam, x, 1.45, .05, g); blok(.05, 1.7, .14, M.wit, x, 1.45, .05, g); for (const k of [-1, 1]) blok(.46, 1.85, .1, luik, x+k*.72, 1.45, .07, g); }
  // voordeur, raam en dakkapel in de zijvleugel
  blok(1.7, 2.35, .12, M.wit, -1.25, 1.17, -.88, g); blok(.95, 2.1, .14, luik, -1.1, 1.05, -.86, g); blok(.3, .6, .16, M.raam, -1.1, 1.5, -.85, g); blok(.24, 1.9, .14, M.raam, -1.86, 1.15, -.86, g); blok(1.9, .12, .8, M.steen, -1.25, .1, -.5, g); blok(1.9, .1, .75, M.wit, -1.25, 2.42, -.6, g);
  raam(g, -3.3, 1.55, -.88, 1, 1.05, false);
  const k = deel(g, -2.5, -2.05); k.position.y = 3.35; huis(k, 1.5, 1.15, .5, 2.1, M.wit, M.grijs, .14); blok(.95, .85, .12, M.raam, 0, .62, 1.05, k); blok(.06, .85, .14, M.wit, 0, .62, 1.06, k);
  raam(g, 6.02, 1.55, -2.2, 1.1, 1.2, false, Math.PI/2); raam(g, 6.02, 1.55, -5, 1.1, 1.2, false, Math.PI/2);
  // carport met auto
  blok(4.1, .3, 5.6, M.wit, -6.6, 2.65, -3, g); for (const z of [-.5, -5.5]) blok(.18, 2.55, .18, M.wit, -8.4, 1.27, z, g); blok(.18, 2.55, .18, M.wit, -4.85, 1.27, -.5, g);
  { const a = deel(g, -6.6, -2.6); blok(1.7, .62, 3.7, luik, 0, .68, 0, a); blok(1.45, .55, 2, M.raam, 0, 1.22, -.25, a); blok(1.38, .1, 1.7, luik, 0, 1.53, -.25, a); for (const x of [-.8, .8]) for (const z of [-1.15, 1.15]) { const o = buis(.34, .34, .2, 12, M.zwart, x, .36, z, a); o.rotation.z = Math.PI/2; } for (const x of [-.55, .55]) blok(.36, .16, .06, M.wit, x, .78, 1.86, a); }
  // gemetselde pilaren en hagen
  for (const x of [-5.15, -.45]) { blok(.8, 1.5, .8, muur, x, .75, 8, g); blok(.86, .45, .86, plint, x, .22, 8, g); blok(1, .16, 1, plint, x, 1.56, 8, g); }
  const heg = (a, b, x, z) => blok(a, 1.05, b, haag, x, .52, z, g); heg(3.2, .8, -7.2, 8); heg(7.4, .8, 3.7, 8); heg(.8, 16.4, 7.4, .2); heg(.8, 6, -8.8, 5.4);
  // naambord op het gazon
  const t = doek(640, 190, (c, w, h) => { c.fillStyle = '#fffdf7'; c.fillRect(0, 0, w, h); c.fillStyle = '#a8b51f'; c.fillRect(0, h-14, w, 14); c.textAlign = 'center'; c.fillStyle = '#9c2a22'; c.font = 'italic 700 96px Georgia, serif'; c.fillText('Prinsen', w/2, 92); c.fillStyle = '#3d3a36'; c.font = '600 50px Overpass, Arial, sans-serif'; c.fillText('administratiekantoor', w/2, 152); }, 1, 1);
  { const b = deel(g, 2.6, 6.2); for (const x of [-1.45, 1.45]) blok(.12, 2.3, .12, M.wit, x, 1.15, 0, b); blok(3.1, .95, .1, M.wit, 0, 1.85, 0, b); mesh(new T.PlaneGeometry(3, .89), mat(0xffffff, { map:t, emissive:0xffffff, emissiveMap:t, emissiveIntensity:.2 }), 0, 1.85, .06, b).castShadow = false; }
  // knipoog: ordners op een bankje, en een lieveheersbeestje
  blok(1.5, .1, .5, M.hout, 2.9, .5, .75, g); for (const x of [2.3, 3.5]) blok(.1, .5, .45, M.hout, x, .25, .75, g); [0xc3202b, 0x2a5aa8, 0xa8b51f, 0xf2b134].forEach((q, i) => blok(.19, .6, .44, mat(q), 2.5+i*.22, .85, .75, g));
  { const b = deel(g, -.45, 8, -.3); b.position.y = 1.76; mesh(new T.SphereGeometry(.24, 12, 8), mat(0xd8301f), 0, 0, 0, b).scale.set(1, .75, 1.15); mesh(new T.SphereGeometry(.13, 8, 6), M.donker, 0, -.02, .26, b); blok(.03, .02, .5, M.donker, 0, .175, 0, b); for (const [x, y, z] of [[.12,.12,.1],[-.12,.12,.1],[.14,.1,-.1],[-.14,.1,-.1]]) mesh(new T.SphereGeometry(.045, 6, 5), M.donker, x, y, z, b); } }
// werkplaats van Folkers Houtbewerker: zwart geteerde schuur op een bakstenen voet
{ const g = gebouw(-15, 14, 'folkers'), V = 4.5; g.rotation.y = 1.1;
  const teer = mat(0xffffff, { map:doek(64, 64, c => { c.fillStyle = '#2b2725'; c.fillRect(0, 0, 64, 64); for (let i = 0; i < 4; i++) { c.fillStyle = ['#35302d','#241f1e','#3a3431','#2a2523'][i]; c.fillRect(i*16+1, 0, 14, 64); } }, 1.1, 1) }), creme = mat(0xead9a8), blank = mat(0xd9ab6a), balk = mat(0xb98a55), bruin = mat(0x4b352a), golf = mat(0x90938f), bast = mat(0x6a4c36), kops = mat(0xe0bd85);
  huis(g, 8, 2.5, 2.1, 9, teer, golf, .6); blok(8.1, .95, 9.1, M.bak, 0, .475, 0, g);
  blok(6.9, .36, .12, balk, 0, 2.72, V+.02, g); for (const y of [2.5, 2.93]) blok(y < 2.6 ? 8 : 6.4, .1, .16, bruin, 0, y, V+.03, g); for (const x of [-2.2, -.8, .8, 2.2]) blok(.1, .4, .16, bruin, x, 2.72, V+.03, g);
  const kozijn = (x, y, w, h, vakken=1) => { blok(w+.24, h+.24, .14, creme, x, y, V+.03, g); blok(w, h, .16, M.raam, x, y, V+.05, g); for (let i = 1; i < vakken; i++) blok(.1, h, .2, creme, x-w/2+i*w/vakken, y, V+.05, g); };
  kozijn(-2, 1.75, 2.5, 1.15, 2); kozijn(0, 3.42, 1.5, .72, 2); kozijn(3, 1.75, .7, .9); blok(1, 2.05, .14, bruin, 1.1, 1.03, V+.04, g); blok(.07, .3, .1, M.ijzer, 1.45, 1.1, V+.13, g);
  // schuifdeur aan de zijkant
  { const z = deel(g, -4.05, 1.7, -Math.PI/2); blok(4.6, .12, .16, M.ijzer, .8, 2.42, .05, z); blok(2.3, 2.3, .14, blank, 0, 1.2, .06, z); for (let i = -2; i < 3; i++) blok(.03, 2.3, .16, balk, i*.45, 1.2, .06, z); for (const x of [-3.6, -5]) { blok(.95, .8, .1, creme, x, 1.75, .02, z); blok(.75, .6, .12, M.raam, x, 1.75, .03, z); } }
  // kachelpijp, pergola en houten kist
  buis(.16, .16, 2.6, 10, M.zwart, 1.4, 5, -1.2, g); buis(.26, .26, .12, 10, M.zwart, 1.4, 6.35, -1.2, g);
  for (const x of [2, 4.6]) { blok(.14, .16, 3.2, bruin, x, 2.55, V+1.6, g); blok(.14, 2.5, .14, bruin, x, 1.25, V+3, g); } blok(3.2, .14, .14, bruin, 3.3, 2.7, V+3, g); blok(.9, 1.2, .8, blank, 4.9, .6, 3.4, g);
  // stammen, drogend plankhout, zaagbok, krukje en tafel
  const stam = (x, y, z, r, l, h) => { const o = deel(g, x, z, h); o.position.y = y; const c = buis(r, r*1.06, l, 9, bast, 0, 0, 0, o); c.rotation.z = Math.PI/2; for (const k of [-1, 1]) { const e = buis(r*.86, r*.86, .05, 9, kops, k*l/2, 0, 0, o); e.rotation.z = Math.PI/2; } };
  [[0,.42,0],[0,.42,.86],[0,1.12,.43]].forEach(([, y, z]) => stam(-7.1, y, -3.6+z, .42, 3.6, Math.PI/2+.08));
  for (let i = 0; i < 7; i++) { blok(1.3, .1, 3, i%2 ? blank : kops, -5.9, .28+i*.2, -2.6+(i%2)*.06, g); for (const z of [-1.1, 0, 1.1]) blok(1.3, .09, .09, bruin, -5.9, .18+i*.2, -2.6+z, g); } blok(1.7, .06, 3.4, golf, -5.9, 1.68, -2.6, g);
  { const b = deel(g, -6, 4.2, .5); for (const x of [-.5, .5]) for (const k of [-1, 1]) { const p = blok(.09, 1.25, .09, balk, x, .55, 0, b); p.rotation.x = k*.6; } } stam(-6, .92, 4.2, .19, 1.9, .5);
  { const k = deel(g, -4.8, 3.6); buis(.32, .3, .12, 10, blank, 0, .62, 0, k); for (let i = 0; i < 3; i++) { const p = blok(.07, .62, .07, balk, Math.cos(i*2.1)*.2, .3, Math.sin(i*2.1)*.2, k); p.rotation.z = -Math.cos(i*2.1)*.2; p.rotation.x = Math.sin(i*2.1)*.2; } }
  // naambord van een ruwe plank
  { const n = deel(g, -3.6, 6.7, -.68); for (const x of [-1.2, 1.2]) blok(.13, 1.5, .13, bruin, x, .75, 0, n); blok(3.3, .92, .12, balk, 0, 1.25, .04, n); const t = doek(512, 136, (c, w, h) => { c.fillStyle = '#ecd6a4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9bd84'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 14+i*24); c.quadraticCurveTo(w/2, 4+i*24+(i%2)*18, w, 14+i*24); c.stroke(); } c.fillStyle = '#2b2725'; c.textAlign = 'center'; c.font = '800 68px Overpass, Arial, sans-serif'; c.fillText('FOLKERS', w/2, 68); c.font = '600 40px Overpass, Arial, sans-serif'; c.fillText('houtbewerker', w/2, 114); }, 1, 1); mesh(new T.PlaneGeometry(3.16, .8), mat(0xffffff, { map:t }), 0, 1.25, .11, n).castShadow = false; }
  const erf = mesh(new T.PlaneGeometry(9.5, 5), mat(0xc9b48c), -.6, .052, V+1.8, g); erf.rotation.x = -Math.PI/2; erf.castShadow = false; }
// schapen onder de eik
const dieren = [];
for (const [x, z, h] of [[-22.2,20.4,.6],[-28,19.6,2.4],[-24.5,21,4]]) { const w = deel(scene, x, z, h), wol = mat(0xf1ece0); dieren.push(w); for (const [a, b, c, r] of [[0,.72,0,.46],[-.35,.7,0,.4],[.3,.76,0,.38]]) mesh(new T.IcosahedronGeometry(r, 1), wol, a, b, c, w); blok(.34, .3, .26, M.donker, .72, .86, 0, w); for (const a of [-.3, .3]) for (const c of [-.17, .17]) blok(.09, .4, .09, M.donker, a, .2, c, w); }
// werkplaats van TCV Installatietechniek, in het blauw, rood en wit van het bedrijf
const waaiers = [];
{ const g = gebouw(17.5, 2.5, 'tcv'), V = 3.5, blauw = mat(0x23286b), rood = mat(0xc8102e), koper = mat(0xc9763f), geel = mat(0xf0b81f), paneel = mat(0x1d2c55), beton = mat(0xc3c0b8), licht = mat(0x9a8a70, { emissive:0xffdf9a, emissiveIntensity:.35 });
  const golf = mat(0xffffff, { map:doek(64, 8, c => { c.fillStyle = '#e4e7ea'; c.fillRect(0, 0, 64, 8); c.fillStyle = '#c9cdd3'; for (let i = 0; i < 4; i++) c.fillRect(i*16, 0, 5, 8); }, .7, 1) });
  huis(deel(g, 0, 0, Math.PI/2), 7, 3.9, 1.7, 10, golf, mat(0x6b727c), .4);
  blok(10.08, .8, 7.08, M.bak, 0, .4, 0, g); blok(10.1, .26, 7.1, blauw, 0, 3.55, 0, g); blok(10.1, .1, 7.12, rood, 0, 3.32, 0, g);
  // zonnepanelen op het dakvlak aan de voorkant
  { const d = deel(g, 0, 1.55); d.position.y = 5.08; d.rotation.x = .452; for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { blok(1.42, .08, 1.36, M.wit, -3.75+i*1.5, .1, -.95+j*1.45, d); blok(1.32, .1, 1.26, paneel, -3.75+i*1.5, .11, -.95+j*1.45, d); for (const k of [-.33, 0, .33]) blok(.025, .11, 1.26, mat(0x6f86b8), -3.75+i*1.5+k, .115, -.95+j*1.45, d).castShadow = false; } }
  // naambord op de dakrand
  const bordje = doek(1024, 150, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#23286b'; c.fillRect(0, h-16, w, 16); c.font = '800 104px Overpass, Arial, sans-serif'; c.fillStyle = '#c8102e'; c.fillText('TCV', 34, 106); c.font = '700 74px Overpass, Arial, sans-serif'; c.fillStyle = '#23286b'; c.fillText('Installatietechniek', 268, 102, 730); }, 1, 1);
  blok(7.2, 1.12, .12, blauw, 0, 4.65, V+.42, g); mesh(new T.PlaneGeometry(7.05, 1), mat(0xffffff, { map:bordje, emissive:0xffffff, emissiveMap:bordje, emissiveIntensity:.25 }), 0, 4.65, V+.5, g).castShadow = false; for (const x of [-3, 3]) blok(.1, 1, .5, M.ijzer, x, 4.3, V+.2, g);
  // open werkplaatsdeur met werkbank, ketel en leidingen
  blok(3.1, 3.1, .1, M.wit, -2.9, 1.55, V+.05, g); blok(2.8, 2.9, .12, licht, -2.9, 1.45, V+.06, g); blok(2.9, .42, .3, blauw, -2.9, 2.95, V+.15, g);
  blok(1.5, .12, .5, M.hout, -3.4, .95, V+.35, g); for (const x of [-4, -2.8]) blok(.1, .9, .4, M.hout, x, .45, V+.35, g); blok(.7, 1, .3, M.wit, -2.05, 1.75, V+.2, g); blok(.3, .12, .32, rood, -2.05, 1.5, V+.21, g); for (const x of [-2.25, -2.05, -1.85]) buis(.035, .035, 1.1, 6, koper, x, .7, V+.3, g);
  blok(.5, .3, .3, rood, -3.7, 1.16, V+.35, g); blok(.35, .22, .25, blauw, -3.1, 1.12, V+.35, g);
  // gesloten deur, kantoor en buitenunits
  blok(2.6, 3, .1, M.wit, .3, 1.5, V+.05, g); blok(2.35, 2.85, .12, blauw, .3, 1.42, V+.06, g); for (let i = 1; i < 6; i++) blok(2.35, .04, .15, mat(0x3d4490), .3, i*.48, V+.06, g); blok(1.7, .4, .14, M.raam, .3, 2.15, V+.07, g);
  blok(1.05, 2.2, .12, M.wit, 2.45, 1.1, V+.05, g); blok(.8, 1.95, .14, rood, 2.45, 1, V+.06, g); blok(.5, .7, .16, M.raam, 2.45, 1.45, V+.06, g); raam(g, 3.95, 1.75, V+.03, 1.4, 1.2, false);
  raam(g, 5.05, 1.9, -1, 1.6, 1, false, Math.PI/2); raam(g, 5.05, 1.9, 1.6, 1.6, 1, false, Math.PI/2);
  const unit = (x, z, h) => { const u = deel(g, x, z, h); blok(1.1, .95, .5, M.wit, 0, .62, 0, u); blok(.9, .12, .4, M.ijzer, 0, .08, 0, u); const k = buis(.36, .36, .05, 18, M.zwart, -.1, .64, .26, u); k.rotation.x = Math.PI/2; const w = deel(u, -.1, .3); w.position.y = .64; for (let i = 0; i < 3; i++) { const b = blok(.13, .62, .03, M.ijzer, 0, 0, 0, w); b.rotation.z = i*Math.PI/3; } waaiers.push(w); };
  unit(5.5, 3, Math.PI/2); unit(5.5, .3, Math.PI/2);
  // rek met koperen en grijze buizen
  for (const z of [-1.6, 1.6]) { blok(.1, 1.7, .1, blauw, -5.35, .85, z, g); blok(.1, 1.7, .1, blauw, -6.15, .85, z, g); for (const y of [.35, .95, 1.5]) blok(.9, .08, .08, blauw, -5.75, y, z, g); }
  for (let i = 0; i < 9; i++) { const p = buis(.1, .1, 4.4, 8, [koper, M.ijzer, geel][i/3|0], -6+(i%3)*.25, .5+(i/3|0)*.57, 0, g); p.rotation.x = Math.PI/2; }
  const vloer = mesh(new T.PlaneGeometry(12.4, 4.2), beton, 0, .055, V+2, g); vloer.rotation.x = -Math.PI/2; vloer.castShadow = false;
  // witte bus met ladder
  { const b = deel(g, 3.4, 5.5, -.12); blok(3, 1.55, 1.55, M.wit, -.35, 1.2, 0, b); blok(1.05, .85, 1.5, M.wit, 1.6, .85, 0, b); const r1 = blok(.09, .85, 1.35, M.raam, 1.28, 1.52, 0, b); r1.rotation.z = .5; blok(.6, .5, 1.58, M.raam, .78, 1.5, 0, b);
    blok(3.02, .13, 1.58, blauw, -.35, .72, 0, b); blok(3.02, .07, 1.58, rood, -.35, .58, 0, b); blok(.1, .22, 1.5, M.zwart, 2.12, .5, 0, b); for (const z of [-.55, .55]) blok(.06, .18, .26, geel, 2.14, .8, z, b);
    for (const x of [-1.2, 1.35]) for (const z of [-.75, .75]) { const w = buis(.36, .36, .2, 14, M.zwart, x, .36, z, b); w.rotation.x = Math.PI/2; const n = buis(.16, .16, .22, 10, M.steen, x, .36, z, b); n.rotation.x = Math.PI/2; }
    const t = doek(256, 96, (c, w, h) => { c.fillStyle = '#f6f3ea'; c.fillRect(0, 0, w, h); c.font = '800 92px Overpass, Arial, sans-serif'; c.fillStyle = '#c8102e'; c.fillText('TCV', 36, 82); }, 1, 1); mesh(new T.PlaneGeometry(1.5, .55), mat(0xffffff, { map:t }), -.85, 1.42, .785, b).castShadow = false;
    for (const z of [-.25, .25]) blok(2.8, .07, .07, M.steen, -.3, 2.16, z, b); for (let i = 0; i < 8; i++) blok(.06, .05, .5, M.steen, -1.55+i*.36, 2.16, 0, b); }
  // gele rioolwagen met slanghaspel
  { const b = deel(g, -4.5, 5.1, .2); blok(1.9, .95, 1.1, geel, 0, .95, 0, b); blok(1.92, .16, 1.12, M.zwart, 0, .5, 0, b); blok(1.1, .08, .1, M.zwart, 1.4, .5, 0, b); const h = mesh(new T.TorusGeometry(.3, .11, 8, 16), rood, -.3, 1.72, 0, b); h.rotation.y = .5; for (const z of [-.6, .6]) { const w = buis(.3, .3, .16, 14, M.zwart, -.1, .3, z, b); w.rotation.x = Math.PI/2; } }
}
// kerk, naar de Jacobskerk in Winterswijk
const ke = gebouw(KERK[0], KERK[1]); ke.rotation.y = KERK[2];
huis(deel(ke, 1.8, 0, Math.PI/2), 6.6, 4, 4.3, 8.6, M.bak, M.grijs, .35);
buis(3.45, 3.45, 4, 8, M.rond, 6.1, 2, 0, ke).rotation.y = Math.PI/8; buis(.05, 3.85, 4.2, 8, M.lei, 6.1, 6.05, 0, ke).rotation.y = Math.PI/8;
for (const x of [-.6, 1.8, 4.2]) { boograam(ke, x, 1, 3.3, 1.15, 2.7, true, M.zandsteen); boograam(ke, x, 1, -3.3, 1.15, 2.7, true, M.zandsteen, Math.PI); }
for (const x of [-1.8, .6, 3, 5.3]) for (const k of [-1, 1]) { blok(.5, 3, .8, M.bak, x, 1.5, k*3.55, ke); const d = blok(.6, .14, 1.05, M.zandsteen, x, 3.1, k*3.52, ke); d.rotation.x = k*.5; }
for (const h of [Math.PI/4, Math.PI/2]) boograam(ke, 6.1+Math.sin(h)*3.17, 1, Math.cos(h)*3.17, 1.05, 2.6, true, M.zandsteen, h);
blok(9, .16, .2, M.zandsteen, 1.8, .7, 3.36, ke).castShadow = false;
const to = deel(ke, -4.6, 0); // toren in drie geledingen
[[3.9,4.2,0],[3.7,3.6,4.2],[3.5,3.8,7.8]].forEach(([w, h, y]) => { blok(w, h, w, M.zandsteen, 0, y+h/2, 0, to); blok(w+.25, .18, w+.25, M.nis, 0, y+h, 0, to); });
for (let k = 0; k < 4; k++) { const z = deel(to, 0, 0, k*Math.PI/2);
  if (k !== 3) boogvlak(z, 0, .6, 1.94, 1.5, 3.1, true, M.nis, .05); for (const x of [-.8, .8]) boogvlak(z, x, 4.6, 1.84, .95, 2.8, true, M.nis, .05);
  boogvlak(z, 0, 8.1, 1.74, 1.7, 3.2, true, M.nis, .05); boogvlak(z, 0, 8.25, 1.75, 1.25, 2.85, true, M.donker, .07); for (let i = 0; i < 5; i++) blok(1.1, .1, .16, M.zandsteen, 0, 8.6+i*.42, 1.84, z);
  // wijzerplaat in een kapelletje aan de voet van de spits
  const top = mesh(new T.ConeGeometry(1.05, 1.5, 4), M.lei, 0, 13.7, 1.25, z); top.rotation.y = Math.PI/4; blok(1.35, 1.4, .9, M.lei, 0, 12.4, 1.3, z);
  const wp = buis(.56, .56, .08, 20, M.zwart, 0, 12.45, 1.78, z); wp.rotation.x = Math.PI/2; const ring = mesh(new T.TorusGeometry(.54, .05, 6, 24), M.geel, 0, 12.45, 1.83, z); ring.castShadow = false; blok(.07, .42, .05, M.geel, 0, 12.6, 1.85, z); blok(.3, .07, .05, M.geel, .12, 12.45, 1.85, z); }
{ const v = mesh(new T.CylinderGeometry(1.35, 2.62, 1.9, 4), M.lei, 0, 12.6, 0, to); v.rotation.y = Math.PI/4; buis(.04, 1.5, 7.6, 8, M.lei, 0, 17.1, 0, to).rotation.y = Math.PI/8; }
buis(.05, .05, 1.5, 5, M.geel, 0, 21.4, 0, to); blok(.7, .08, .08, M.geel, 0, 21.5, 0, to); blok(.6, .36, .06, M.geel, 0, 22.2, 0, to);
{ // voorkant: dubbele ingang met raam erboven, samen in een hoge nis
  const v = deel(to, 0, 0, -Math.PI/2); boogvlak(v, 0, 0, 1.94, 2.9, 4.05, true, M.zandlicht, .1); boogvlak(v, 0, 0, 1.94, 2.5, 3.8, true, M.nis, .14); boogvlak(v, 0, 0, 1.94, 2.2, 3.6, true, M.zandlicht, .18);
  for (const x of [-.52, .52]) { boogvlak(v, x, 0, 1.94, .86, 1.85, true, M.groen, .24); blok(.05, 1.35, .04, M.zwart, x, .75, 2.2, v); blok(.09, .09, .06, M.geel, x+.12, .85, 2.21, v); }
  boogvlak(v, 0, 2, 1.94, 1.35, 1.4, true, M.raam, .22); for (const x of [-.25, .25]) blok(.06, 1.1, .06, M.wit, x, 2.5, 2.17, v);
  blok(3.2, .16, 1.1, M.steen, 0, .08, 2.6, v); blok(2.8, .16, .7, M.steen, 0, .24, 2.35, v); }
buis(.72, .72, 5.2, 8, M.rond, -2, 2.6, 1.9, to); buis(.03, .9, 2.2, 8, M.lei, -2, 6.3, 1.9, to); // traptorentje
// de Markt: plein aan beide zijden en voor de kerk
{ const klinkers = mat(0xffffff, { map:doek(128, 128, g => { g.fillStyle = '#b59a86'; g.fillRect(0, 0, 128, 128); const c = ['#c4a793','#bd9e89','#c9af9b','#b89782']; for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { g.fillStyle = c[rnd()*4|0]; g.fillRect(x*32+(y%2)*16+1, y*16+1, 30, 14); } }, 9, 9) });
  klinkers.userData.dun = .5;
  const v = mesh(new T.PlaneGeometry(24, 25), klinkers, -2, .1, -1, ke), rand = mesh(new T.PlaneGeometry(24.9, 25.9), M.steen, -2, .08, -1, ke); for (const o of [v, rand]) { o.rotation.x = -Math.PI/2; o.castShadow = false; }
  const doekje = ['#c8321f','#1f6b45','#0b4ea2'].map(k => mat(0xffffff, { map:doek(64, 16, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 16); g.fillStyle = k; for (let i = 0; i < 4; i++) g.fillRect(i*16, 0, 8, 16); }, 1, 1), side:T.DoubleSide }));
  const waar = [0xe2632b, 0x79a63c, 0xf2b134, 0xb3322a, 0xe7d9a8].map(k => mat(k));
  KRAMEN.forEach(([x, z, k]) => { const m = deel(ke, x, z); for (const a of [-1.4, 1.4]) for (const b of [-.8, .8]) blok(.08, 2.1, .08, M.wit, a, 1.05, b, m); blok(3, .8, 1.5, M.hout, 0, .5, 0, m);
    for (const q of [-1, 1]) { const t = mesh(new T.PlaneGeometry(3.3, 1.25), doekje[k], 0, 2.38, q*.52, m); t.rotation.x = q*(-Math.PI/2+.5); }
    for (let i = 0; i < 10; i++) mesh(new T.IcosahedronGeometry(.2, 0), waar[(i+k)%5], -1.2+(i%5)*.6, 1, i < 5 ? -.35 : .35, m); });
  // terras met parasols
  [[-9,6],[-5.5,9],[-1.5,6.6],[2.2,9]].forEach(([x, z], i) => { const m = deel(ke, x, z); buis(.6, .6, .08, 12, M.wit, 0, .85, 0, m); buis(.05, .05, 2.7, 6, M.hout, 0, 1.35, 0, m); mesh(new T.ConeGeometry(1.35, .6, 8), i%2 ? M.geel : M.rood2, 0, 2.6, 0, m); for (let j = 0; j < 4; j++) blok(.42, .5, .42, M.hout, Math.cos(j*1.57+.8)*1.05, .3, Math.sin(j*1.57+.8)*1.05, m); });
  for (const [x, z] of [[-12.5,-5],[-12.5,5],[-3,10.6],[7,10.6],[-3,-5.4],[6,-5.4]]) { buis(.05, .07, 2.9, 6, M.zwart, x, 1.5, z, ke); mesh(new T.SphereGeometry(.2, 8, 6), M.lamp, x, 3.05, z, ke); } }
// Filmhuis Winterswijk in bioscoop Skopein, met de voorkant naar de kerk
{ const g = gebouw(...opKerk(-6.8, -20), 'filmhuis'); g.rotation.y = KERK[2]; const V = 3.5;
  const gevel = steen('#b3a18b', ['#a58c70','#ae957a','#9c8369','#b49c82']), antraciet = mat(0x5d5753), fries = mat(0x6f7b8c), goud = mat(0xd9b25f, { emissive:0xd9a040, emissiveIntensity:.25 }), warm = mat(0x8a4a22, { emissive:0xffa648, emissiveIntensity:.55 }), roze = mat(0xe9b7a0, { emissive:0xe08a60, emissiveIntensity:.18, transparent:true, opacity:.92 });
  gevel.map.repeat.set(6, 3.5); blok(15, 6.4, 7, gevel, 0, 3.2, 0, g); blok(15.1, 3.1, .3, antraciet, 0, 1.55, V, g); blok(14.6, .2, 6.6, M.ijzer, 0, 6.5, -.1, g);
  blok(15.3, .8, .4, fries, 0, 6.6, V, g); blok(6.6, 1.3, .44, fries, .8, 6.95, V, g); blok(6.9, .14, .6, M.wit, .8, 7.62, V, g); for (const x of [-5.1, 5.9]) blok(x < 0 ? 5.1 : 3.5, .12, .56, M.wit, x, 7.02, V, g);
  for (const x of [-7.5, 7.5]) blok(.35, .7, 7, fries, x, 6.6, 0, g); blok(1.6, 1, 1.6, M.steen, -3.5, 7, -1.5, g); pijp(g, 5.4, 7.2, -2);
  // erker en hoge ramen
  blok(2.6, 2.3, 1, M.wit, -4.7, 4.85, V+.45, g); blok(2.9, .18, 1.3, fries, -4.7, 6.05, V+.45, g); for (const x of [-.78, 0, .78]) blok(.62, 1.5, .1, M.raam, -4.7+x, 5, V+.93, g); for (const x of [-1, 1]) blok(.1, 1.5, .7, M.raam, -4.7+x*1.28, 5, V+.45, g);
  for (const x of [-1.9, .2, 2.3, 4.4, 6.3]) raam(g, x, 4.95, V+.03, .9, 1.7, false);
  // luifel met roze glaspanelen en gouden letters
  { const l = deel(g, 0, V+.95); l.position.y = 3.3; l.rotation.x = .08; blok(15, .08, 1.7, roze, 0, 0, 0, l); for (let i = 0; i <= 16; i++) blok(.07, .16, 1.75, M.zwart, -7.5+i*.9375, 0, 0, l); for (const z of [-.3, .3]) blok(15, .13, .05, M.zwart, 0, 0, z, l); blok(15.1, .24, .1, M.zwart, 0, 0, .87, l); }
  const bordje = doek(1024, 200, (c, w, h) => { c.fillStyle = '#4a4542'; c.fillRect(0, 0, w, h); c.fillStyle = '#e9c778'; c.textAlign = 'center'; c.font = '700 112px Overpass, Arial, sans-serif'; [...'BIOSCOOP'].forEach((t, i) => c.fillText(t, 134+i*108, 116)); c.font = '600 42px Overpass, Arial, sans-serif'; [...'SKOPEIN'].forEach((t, i) => c.fillText(t, 359+i*51, 176)); }, 1, 1);
  blok(7, 1.36, .14, antraciet, 1.9, 3.98, V+1.84, g); mesh(new T.PlaneGeometry(6.9, 1.3), mat(0xffffff, { map:bordje, emissive:0xffffff, emissiveMap:bordje, emissiveIntensity:.35 }), 1.9, 3.98, V+1.93, g).castShadow = false;
  // etalages, open deuren en de ronde muur
  for (const x of [-6.4, -4.5, -2.6]) { blok(1.7, 2.1, .1, M.zwart, x, 1.45, V+.14, g); blok(1.5, 1.9, .12, M.raam, x, 1.45, V+.16, g); }
  blok(4.4, 2.75, .1, M.zwart, 1.6, 1.38, V+.14, g); blok(2, 2.4, .12, warm, 1.6, 1.2, V+.16, g); for (const x of [-.05, 3.25]) blok(.75, 2.4, .12, M.raam, x, 1.25, V+.16, g);
  for (const [x, h] of [[.6, -1.1], [2.6, 1.1]]) { const d = deel(g, x, V+.2, h); const k = h < 0 ? 1 : -1; blok(1, 2.4, .08, M.zwart, 0, 1.2, .1, d); blok(.72, 1.9, .1, M.raam, 0, 1.3, .1, d); blok(.05, .7, .16, goud, k*.38, 1.15, .1, d); }
  boogvlak(g, 4.9, 0, V+.1, 1.5, 2, false, antraciet, 1.1); blok(1.5, .22, 1, M.steen, 6.5, .11, V+.55, g); blok(1.5, .22, .6, M.steen, 6.5, .33, V+.4, g); blok(1.1, 2, .12, M.zwart, 6.5, 1.4, V+.14, g);
  for (const x of [-.7, 4.05, 7.2]) { blok(.1, .1, .4, goud, x, 2.75, V+.3, g); mesh(new T.SphereGeometry(.17, 8, 6), M.lamp, x, 2.6, V+.55, g); }
  // rode loper, gouden paaltjes, plantenbak en het straatje
  const straat = mesh(new T.PlaneGeometry(17.5, 3.4), mat(0xb06a55), 0, .07, V+1.65, g); straat.rotation.x = -Math.PI/2; straat.castShadow = false;
  blok(1.9, .05, 3.2, M.rood2, 1.6, .12, V+1.75, g).castShadow = false;
  for (const x of [.4, 2.8]) { for (const z of [1.7, 3.1]) { buis(.05, .05, 1, 8, goud, x, .55, V+z, g); mesh(new T.SphereGeometry(.1, 8, 6), goud, x, 1.1, V+z, g); buis(.2, .22, .08, 12, goud, x, .12, V+z, g); } const t = mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(x, .98, V+1.7), new T.Vector3(x, .5, V+2.4), new T.Vector3(x, .98, V+3.1)), 8, .045, 6), M.zwart, 0, 0, 0, g); t.castShadow = false; }
  for (const x of [-5.45, -3.5]) { blok(.8, .6, .6, mat(0xd8d2c6), x, .35, V+1, g); for (const k of [-.2, .2]) mesh(new T.IcosahedronGeometry(.36, 0), M.oever, x+k, .95, V+1, g); }
  blok(.95, 1.35, .06, goud, -1.35, 1.6, V+.2, g); blok(.8, 1.18, .08, M.rood2, -1.35, 1.6, V+.2, g);
}
// station (naar station Winterswijk) en spoor
const st = gebouw(0, 19.2, 'station');
huis(deel(st, 13, 0, Math.PI/2), 4, 2.6, 1.3, 10, M.stbak, M.grijs, .4);
const hal = deel(st, 6.6, .1); huis(hal, 5, 5, 1.7, 4.6, M.stbak, M.grijs, .5); sierlijst(hal, 5, 5, 1.7, 2.75);
const vl = deel(st, 17.4, .1); huis(vl, 5, 2.9, 1.7, 4.6, M.stbak, M.grijs, .5); sierlijst(vl, 5, 2.9, 1.7, 2.75);
for (const x of [-1.4, 0, 1.4]) { boograam(vl, x, .75, 2.3, .85, 1.95, false, M.geelsteen); boograam(hal, x, 3.05, 2.3, .75, 1.6, false, M.geelsteen); }
for (const x of [-1.5, 1.5]) boograam(hal, x, .75, 2.3, .8, 1.6, false, M.geelsteen);
boogvlak(hal, 0, 0, 2.3, 1.5, 2.5, false, M.geelsteen, .07); boogvlak(hal, 0, 0, 2.3, 1.15, 2.3, false, M.groen, .13);
for (const x of [10.3, 11.8, 13.3]) boograam(st, x, .75, 2, .75, 1.55, false, M.geelsteen);
for (const [g, y] of [[vl, 3.35], [hal, 5.35]]) { const o = buis(.3, .3, .1, 16, M.geelsteen, 0, y, 2.33, g); o.rotation.x = Math.PI/2; const q = buis(.2, .2, .14, 16, M.raam, 0, y, 2.33, g); q.rotation.x = Math.PI/2; }
for (const [g, w] of [[vl, 5.06], [hal, 5.06]]) { blok(w, .16, 4.7, M.geelsteen, 0, .55, 0, g); } blok(5.06, .16, 4.7, M.geelsteen, 0, 2.82, 0, hal);
for (const z of [-1, 1]) { boograam(vl, 2.5, .75, z, .8, 1.7, false, M.geelsteen, Math.PI/2); boograam(hal, 2.5, 3.4, z, .7, 1.3, false, M.geelsteen, Math.PI/2); }
pijp(st, 5.2, 6.9, -1); pijp(st, 11.3, 4.3, -.9); pijp(st, 16.2, 4.9, -1.2);
const naam = mesh(new T.PlaneGeometry(3.4, .6), mat(0xffffff, { map:doek(512, 90, (g, w, h) => { g.fillStyle = '#0b4ea2'; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 6; g.strokeRect(6, 6, w-12, h-12); g.font = '700 58px Overpass, Arial, sans-serif'; g.textAlign = 'center'; g.fillText('Webwijk', w/2, 66); }, 1, 1) }), 11.9, 1.95, 4.25, st); for (const x of [10.4, 13.4]) blok(.1, 2, .1, M.wit, x, 1.2, 4.2, st);
for (const x of [2.8, 9.2, 15.2, 20.6]) { buis(.05, .07, 2.9, 6, M.zwart, x, 1.85, 4.3, st); mesh(new T.SphereGeometry(.2, 8, 6), M.lamp, x, 3.4, 4.3, st); }
blok(31, .4, 1.9, M.steen, 7, .2, 22.7).userData.plek = 'station'; blok(31, .05, .2, M.wit, 7, .43, 23.5);
// vertrekbord op het perron
{ const b = deel(st, -3.6, 3.1, .22), t = doek(512, 288, (c, w, h) => { c.fillStyle = '#0b2f66'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd21f'; c.font = '800 54px Overpass, Arial, sans-serif'; c.fillText('Vertrek', 28, 62); c.fillStyle = '#ffffff'; c.font = '800 118px Overpass, Arial, sans-serif'; c.fillText('1991', 24, 186); c.fillText('1', w-86, 186); c.font = '600 40px Overpass, Arial, sans-serif'; c.fillText('Tijdlijn van webdesign', 28, 250); }, 1, 1);
  for (const x of [-1.5, 1.5]) buis(.07, .09, 4.1, 8, M.zwart, x, 2.3, 0, b); blok(3.6, 2.1, .16, M.wit, 0, 3.5, 0, b); mesh(new T.PlaneGeometry(3.44, 1.94), mat(0xffffff, { map:t, emissive:0xffffff, emissiveMap:t, emissiveIntensity:.35 }), 0, 3.5, .09, b).castShadow = false; }
for (const z of [25, 26.4]) blok(300, .14, .14, M.ijzer, 0, .3, z); blok(300, .16, 3, mat(0x9a9183), 0, .08, 25.7).castShadow = false;
const bi = new T.InstancedMesh(new T.BoxGeometry(.4, .12, 2.4), M.hout, 230), m4 = new T.Matrix4(); for (let i = 0; i < 230; i++) bi.setMatrixAt(i, m4.makeTranslation(-149+i*1.3, .2, 25.7)); bi.receiveShadow = true; scene.add(bi);

// ---------- Trein ----------
const trein = new T.Group(), HALTE = 4; trein.position.set(HALTE, .35, 25.7); trein.userData.plek = 'station'; scene.add(trein); const wielen = [];
// Dezelfde trein als in de tijdreis. Alle vaste delen worden per materiaal samengevoegd, zodat al dat detail weinig rekenwerk kost.
const treinLicht = new T.MeshBasicMaterial({ vertexColors:true }); // het interieur: overdag gedempt, 's avonds warm verlicht
function maakTrein(tr, glas, lampglas) {
  const lak = new T.MeshLambertMaterial({ vertexColors:true, flatShading:true }), mat = c => ({ m:lak, k:new T.Color(c) }), glans = c => ({ m:treinLicht, k:new T.Color(c) });
  const V = { rood:mat(0xa83226), zwart:mat(0x20252b), groen:mat(0x1e5d52), messing:mat(0xe0a63c), wit:mat(0xf1ead9), ijzer:mat(0x4a545c), hout:mat(0x6b4630), koraal:mat(0xcd6657), room:mat(0xf3e6c4), glas:{ m:glas }, lamp:{ m:lampglas } };
  const vorm = (geo, v, x, y, z, o) => { const e = new T.Mesh(geo, v.m); e.position.set(x, y, z); e.userData.k = v.k; o.add(e); return e; };
  const blok = (w, h, d, v, x, y, z, o) => vorm(new T.BoxGeometry(w, h, d), v, x, y, z, o), buis = (a, b, h, n, v, x, y, z, o) => vorm(new T.CylinderGeometry(a, b, h, n), v, x, y, z, o), bol = (s, v, x, y, z, o, n=1) => vorm(new T.IcosahedronGeometry(s, n), v, x, y, z, o);
  const groep = (o, x=0, y=0, z=0) => { const g = new T.Group(); g.position.set(x, y, z); o.add(g); return g; };
  const samen = o => { o.updateMatrixWorld(true); const terug = o.matrixWorld.clone().invert(), per = new Map(), m4 = new T.Matrix4(); o.traverse(e => { if (e.isMesh) per.set(e.material, [...(per.get(e.material) || []), e]); }); o.clear();
    for (const [m, es] of per) { const uit = { position:[], normal:[] }; if (m.vertexColors) uit.color = []; if (m.map) uit.uv = [];
      for (const e of es) { const g = e.geometry.index ? e.geometry.toNonIndexed() : e.geometry; g.applyMatrix4(m4.multiplyMatrices(terug, e.matrixWorld)); for (const n in uit) if (n !== 'color') for (const v of g.attributes[n].array) uit[n].push(v); if (uit.color) for (let i = 0; i < g.attributes.position.count; i++) uit.color.push(e.userData.k.r, e.userData.k.g, e.userData.k.b); }
      const g = new T.BufferGeometry(); for (const n in uit) g.setAttribute(n, new T.Float32BufferAttribute(uit[n], n === 'uv' ? 2 : 3)); const e = new T.Mesh(g, m); e.castShadow = !m.map && m !== treinLicht; e.receiveShadow = m !== treinLicht; o.add(e); } };
  const wiel = (x, s) => { for (const z of [-.75, .75]) { const w = groep(tr, x, s, z); w.rotation.x = Math.PI/2; buis(s, s, .16, 18, V.zwart, 0, 0, 0, w); buis(s*.8, s*.8, .17, 18, V.rood, 0, 0, 0, w); for (let i = 0; i < 3; i++) blok(s*1.7, .19, .07, V.zwart, 0, 0, 0, w).rotation.y = i*Math.PI/3; buis(s*.2, s*.2, .22, 10, V.messing, 0, 0, 0, w); samen(w); wielen.push([w, s]); } };
  const ring = (r, x, y, d, v, o, n=24) => { const e = buis(r, r, d, n, v, x, y, 0, o); e.rotation.z = Math.PI/2; return e; };
  const lijst = (x, y, w, h, z, o, v=V.messing, d=.025) => { for (const s of [-1, 1]) { blok(w, d, .02, v, x, y+s*h/2, z, o); blok(d, h, .02, v, x+s*w/2, y, z, o); } };
  const tongewelf = (r, x, y, d, v, o) => { const e = vorm(new T.CylinderGeometry(r, r, d, 14, 1, false, 0, Math.PI), v, x, y, 0, o); e.rotation.z = Math.PI/2; return e; }; // halfrond dak
  const platen = {}, bordje = (w, h, x, y, z, o, tekst, ach, kl, m=60) => vorm(new T.PlaneGeometry(w, h), platen[tekst] ??= { m:new T.MeshLambertMaterial({ map:doek(Math.round(w/h*96), 96, (c, W, H) => { c.fillStyle = ach; c.fillRect(0, 0, W, H); c.strokeStyle = c.fillStyle = kl; c.lineWidth = 5; c.strokeRect(6, 6, W-12, H-12); c.textAlign = 'center'; c.font = `700 ${m}px Georgia, serif`; c.fillText(tekst, W/2, 48+m*.36); }, 1, 1) }) }, x, y, z, o);
  const kanten = (o, f) => { for (const achter of [false, true]) { const g = groep(o); if (achter) g.rotation.y = Math.PI; f(g, achter); } };

  // locomotief
  { const l = groep(tr, 3.6); blok(5, .3, 1.7, V.rood, 0, .85, 0, l); blok(5, .03, 1.74, V.messing, 0, .99, 0, l); blok(3.3, .06, 1.9, V.zwart, .85, 1.1, 0, l);
    ring(.72, .62, 1.8, 2.9, V.groen, l); for (const x of [-.6, .05, .75, 1.45]) ring(.737, x, 1.8, .06, V.messing, l); ring(.76, 2.2, 1.8, .55, V.zwart, l); ring(.785, 1.94, 1.8, .05, V.ijzer, l); ring(.62, 2.5, 1.8, .06, V.ijzer, l); ring(.12, 2.56, 1.8, .06, V.messing, l); for (const q of [-.35, .35]) blok(.05, .06, .9, V.zwart, 2.55, 1.8+q, 0, l);
    for (let i = 0; i < 12; i++) { const a = i*Math.PI/6; bol(.03, V.ijzer, 2.49, 1.8+Math.sin(a)*.69, Math.cos(a)*.69, l, 0); }
    // schoorsteen, stoomdom, veiligheidsklep en fluit
    buis(.24, .2, .8, 14, V.zwart, 1.7, 2.82, 0, l); buis(.34, .24, .2, 14, V.zwart, 1.7, 3.26, 0, l); buis(.355, .355, .06, 14, V.messing, 1.7, 3.36, 0, l); buis(.3, .36, .1, 14, V.zwart, 1.7, 2.5, 0, l);
    buis(.27, .3, .3, 16, V.messing, .42, 2.6, 0, l); bol(.27, V.messing, .42, 2.74, 0, l, 2).scale.y = .8; buis(.33, .36, .07, 16, V.messing, .42, 2.48, 0, l);
    buis(.2, .22, .26, 12, V.groen, 1.1, 2.6, 0, l); bol(.2, V.groen, 1.1, 2.72, 0, l, 1).scale.y = .6; for (const z of [-.1, .1]) buis(.05, .05, .32, 8, V.messing, -.35, 2.66, z, l); buis(.045, .07, .14, 8, V.messing, -.62, 2.9, .3, l); buis(.02, .02, .4, 6, V.messing, -.62, 2.68, .3, l);
    for (const s of [-1, 1]) { ring(.022, .85, 2.12, 3, V.messing, l, 6).position.z = s*.76; for (const x of [-.5, .3, 1.1, 1.9]) blok(.05, .05, .14, V.messing, x, 2.12, s*.71, l); ring(.035, .95, 1.5, 2.3, V.koraal, l, 6).position.z = s*.75; // leuning en leiding
      for (const x of [0, 1.4]) { const b = new T.CylinderGeometry(.46, .46, .2, 18, 1, false, 0, Math.PI); b.rotateX(Math.PI/2); vorm(b, V.groen, x, 1.12, s*.83, l).rotation.z = Math.PI/2; vorm(new T.TorusGeometry(.46, .022, 5, 18, Math.PI), V.messing, x, 1.12, s*.94, l); }
      blok(.62, .42, .28, V.zwart, 2.05, .84, s*.86, l); blok(.64, .05, .3, V.messing, 2.05, .98, s*.86, l); buis(.13, .13, .3, 12, V.ijzer, 2.68, .95, s*.55, l).rotation.z = Math.PI/2; }
    // machinistenhuis: open ramen met warm licht erin
    blok(1.6, 1, 1.8, V.groen, -1.6, 1.5, 0, l); blok(1.6, .22, 1.8, V.groen, -1.6, 2.9, 0, l); for (const x of [-2.34, -1.6, -.86]) for (const z of [-.85, .85]) blok(.13, .85, .1, V.groen, x, 2.4, z, l); blok(1.56, .82, .04, glans(0x9a5a2c), -1.6, 2.4, -.8, l); blok(.5, .05, .05, V.messing, -1.2, 2.2, -.5, l);
    for (const [r, x, y, d, v] of [[.16, -1.4, 2.45, .05, V.messing], [.12, -1.4, 2.45, .07, V.wit], [.13, -1.85, 2.5, .05, V.koraal]]) ring(r, x, y, d, v, l, 14).rotation.set(Math.PI/2, 0, 0);
    kanten(l, (g, achter) => { const s = achter ? -1 : 1; bordje(1.05, .24, s*.75, 1.8, .755, g, 'DE REIGER', '#7a2a1c', '#f0c55c', 54); for (const x of [-1.97, -1.23]) lijst(s*x, 2.4, .6, .74, .905, g); lijst(-1.6*s, 1.5, 1.36, .74, .91, g); bordje(.72, .3, -1.6*s, 1.5, .915, g, '1991', '#1e5d52', '#f0c55c', 66); lijst(-2.92*s, 1.45, .58, .8, .86, g); });
    tongewelf(1.02, -1.62, 3.0, 2, V.zwart, l).scale.set(.3, 1, 1.04); blok(2.02, .06, 2.14, V.ijzer, -1.62, 2.99, 0, l); blok(.6, .1, .5, V.ijzer, -1.7, 3.32, 0, l);
    // lantaarns en kolen
    for (const [y, z] of [[2.62, 0], [1.2, .55], [1.2, -.55]]) { ring(.15, 2.52, y, .26, V.zwart, l, 12).position.z = z; ring(.11, 2.67, y, .04, V.lamp, l, 12).position.z = z; }
    blok(.78, 1.1, 1.7, V.groen, -2.92, 1.45, 0, l); blok(.84, .06, 1.76, V.messing, -2.92, 2.01, 0, l); for (let i = 0; i < 16; i++) bol(.13+(i*7%16)*.0055, V.zwart, -3.18+(i%4)*.17, 2.06+(i*5%16)*.0075, -.6+(i>>2)*.4, l, 0);
    samen(l); for (const x of [-1.6, 0, 1.4]) wiel(3.6+x, .5); }

  // wagons: van voren kijk je door de ramen naar binnen
  const wand = glans(0xc98a4c), vloer = glans(0x6b4026), bank = glans(0x2f6b57), bank2 = glans(0x3f8268), gordijn = glans(0xa8493c), rek = glans(0xe2b35c), lampje = glans(0xffe2a8);
  [-2.2, -7.6].forEach((x, i) => { const w = groep(tr, x), ramen = i ? [-1.7, -.57, .56, 1.69] : [-1.7, -.57, 1.69];
    blok(4.9, .2, 1.7, V.zwart, 0, .8, 0, w); blok(4.8, .06, 1.7, vloer, 0, .92, 0, w); blok(4.7, 1.94, .03, wand, 0, 1.88, -.78, w); blok(4.7, .04, 1.6, glans(0xe0b57a), 0, 2.81, 0, w); blok(4.7, .8, .04, glans(0x7a4526), 0, 1.32, -.76, w); for (const s of [-1, 1]) { blok(.08, 1, 1.8, V.rood, s*2.37, 1.4, 0, w); blok(.08, .95, 1.8, V.room, s*2.37, 2.35, 0, w); }
    // binnen: banken, bagagerek met koffers, tafeltjes met lampjes
    (i ? [-2, -1.13, -.9, 0, .2, 1.13, 1.35, 2.1] : [-2, -1.13, -.9, -.1, 1.35, 2.1]).forEach((q, n) => { blok(.12, .95, 1.1, n%2 ? bank : bank2, q, 1.6, -.15, w); blok(.13, .1, .5, rek, q, 2.1, -.15, w); }); blok(4.6, .03, .4, rek, 0, 2.48, -.55, w);
    ramen.forEach((q, n) => { blok(.34, .16, .24, n%2 ? gordijn : vloer, q-.12, 2.58, -.52, w); if (n%2) blok(.2, .12, .2, bank2, q+.2, 2.56, -.52, w); buis(.05, .1, .1, 8, lampje, q+.12, 2.16, .55, w); buis(.012, .012, .16, 5, rek, q+.12, 2.04, .55, w); blok(.42, .03, .3, vloer, q+.05, 1.96, .55, w); });
    // buitenkant, aan twee kanten: aan de perronkant zit gewoon glas
    kanten(w, (g, achter) => { const stuk = (a, b, y, h, v, d=.08) => blok(b-a, h, d, v, (a+b)/2, y, .86, g), s_ = achter ? -1 : 1, rr = ramen.map(q => q*s_).sort((a, b) => a-b), dx = .56*s_;
      for (const [a, b] of i ? [[-2.4, 2.4]] : achter ? [[-2.4, -1.06], [-.06, 2.4]] : [[-2.4, .06], [1.06, 2.4]]) { stuk(a, b, 1.42, .98, V.rood); stuk(a, b, 1.93, .07, V.room, .1); stuk(a, b, 1.88, .03, V.messing, .12); stuk(a, b, .95, .05, V.messing, .11); }
      stuk(-2.4, 2.4, 2.75, .16, V.room); let van = -2.4; for (const [q, h] of [...rr.map(q => [q, .39]), ...(i ? [] : [[dx, .5]])].sort((a, b) => a[0]-b[0])) { stuk(van, q-h, 2.32, .75, V.room); van = q+h; } stuk(van, 2.4, 2.32, .75, V.room);
      for (const q of rr) { lijst(q, 2.32, .78, .72, .91, g, V.hout, .05); blok(.76, .025, .03, V.hout, q, 2.5, .89, g); lijst(q, 1.41, .92, .7, .908, g); if (achter) blok(.78, .75, .03, V.glas, q, 2.32, .855, g); else { for (const s of [-1, 1]) { blok(.1, .66, .03, gordijn, q+s*.33, 2.32, .84, g); blok(.05, .66, .035, gordijn, q+s*.25, 2.34, .83, g); } blok(.76, .08, .035, gordijn, q, 2.63, .85, g); } }
      bordje(.3, .4, 1.69*s_, 1.41, .915, g, i ? '2' : '1', '#a83226', '#f0c55c', 74); if (i) return;
      bordje(.76, .3, -1.7*s_, 1.41, .915, g, 'Nu - 1991', '#f3ecdc', '#1f2a2e', 50); blok(1.1, .08, .3, V.ijzer, dx, .76, 1, g); for (const s of [-.58, .58]) blok(.035, .9, .05, V.messing, dx+s, 1.75, .95, g);
      const deur = groep(g, dx, 1.9, .87); blok(1, 1.9, .07, V.groen, 0, 0, 0, deur); blok(.52, .62, .08, V.glas, 0, .43, 0, deur); lijst(0, .43, .54, .64, .045, deur, V.messing, .035); blok(.5, .025, .09, V.hout, 0, .58, 0, deur); lijst(0, -.46, .72, .7, .04, deur); blok(.05, .2, .08, V.messing, .4, .02, .05, deur); });
    // dak met lichtkap en luchtkokers
    tongewelf(1.03, 0, 2.86, 5.06, V.ijzer, w).scale.set(.27, 1, 1); blok(5.1, .07, 2.12, V.zwart, 0, 2.86, 0, w); blok(5.1, .025, 2.15, V.messing, 0, 2.83, 0, w); blok(4.1, .26, .86, V.room, 0, 3.17, 0, w); blok(4.3, .06, 1.02, V.ijzer, 0, 3.32, 0, w); for (let q = -1.75; q < 2; q += .5) for (const s of [-1, 1]) blok(.32, .13, .02, V.glas, q, 3.19, s*.44, w); for (const q of [-1.3, 0, 1.3]) { buis(.07, .07, .14, 8, V.zwart, q, 3.41, 0, w); buis(.13, .13, .04, 8, V.zwart, q, 3.49, 0, w); }
    // buffers, harmonica tussen de wagons en sluitlichten
    for (const s of [-1, 1]) for (const z of [-.55, .55]) buis(.12, .12, .2, 10, V.ijzer, s*2.52, .95, z, w).rotation.z = Math.PI/2;
    if (!i) for (let q = 0; q < 5; q++) blok(.06, 1.75-(q%2)*.12, 1.3-(q%2)*.14, V.zwart, -2.95+q*.115, 1.85, 0, w); else for (const z of [-.7, .7]) { blok(.16, .2, .18, V.zwart, -2.46, 1.25, z, w); blok(.03, .12, .12, glans(0xff4a3a), -2.55, 1.25, z, w); }
    samen(w); wiel(x-1.5, .36); wiel(x+1.5, .36); }); }
maakTrein(trein, M.raam, M.lamp);
const wolken = []; for (let i = 0; i < 26; i++) { const o = mesh(new T.IcosahedronGeometry(.5, 1), new T.MeshLambertMaterial({ color:0xffffff, transparent:true, opacity:0 })); o.castShadow = o.receiveShadow = false; o.userData.t = 9; wolken.push(o); } let pw = 0, pt = 0;
const puf = (x, y, z, s) => { const o = wolken[pw++ % wolken.length]; o.position.set(x, y, z); o.userData.t = 0; o.userData.s = s; };

// ---------- Bomen, houtwallen, koeien ----------
const opMarkt = (x, z, m) => { const X = x-KERK[0], Z = z-KERK[1], c = Math.cos(KERK[2]), q = Math.sin(KERK[2]), lx = X*c-Z*q, lz = X*q+Z*c; return lx > -14-m && lx < 10+m && lz > -13.5-m && lz < 11.5+m; };
const opErf = (x, z) => { const X = x-REE[0], Z = z-REE[1], c = Math.cos(REE[2]), q = Math.sin(REE[2]), lx = X*c-Z*q, lz = X*q+Z*c; return lx > -28 && lx < 13 && lz > -17 && lz < 15.5; };
const vrij = (x, z, m) => !opMarkt(x, z, .6) && !opErf(x, z) && Math.abs(z-25) > 5 && !BOTS.some(b => Math.hypot(x-b[0], z-b[1]) < b[2]+m) && !Object.keys(KNOPEN).some(k => { const a = KNOPEN[k], b = KNOPEN[a[2]] || a, dx = b[0]-a[0], dz = b[1]-a[1], t = Math.max(0, Math.min(1, ((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz || 1))); return Math.hypot(x-a[0]-t*dx, z-a[1]-t*dz) < 2.8; });
const bomen = []; const boom = (x, z, s) => vrij(x, z, 1.6) && bomen.push([x, z, s]);
[[10,-12],[9,3],[28,-20]].forEach(p => boom(p[0], p[1], 1+rnd()*.35));
[[-56,14,-26,14.5],[-40,-38,-6,-40],[35,-33,35,-13],[26,6,55,6],[-4,-54.5,32,-54],[-26,46,20,46],[-60,-26,-34,-24],[-50,38,-12,62]].forEach(([a,b,c,d]) => { const n = Math.hypot(c-a, d-b)/3.1; for (let i = 0; i <= n; i++) boom(a+(c-a)*i/n+rnd(), b+(d-b)*i/n+rnd(), .75+rnd()*.5); });
for (let i = 0; i < 190; i++) { const h = rnd()*7, q = 62+rnd()*85; boom(Math.cos(h)*q, Math.sin(h)*q, 1+rnd()*.8); }
for (let i = 0; i < 26; i++) { const h = 2.75+i/25*3.55, q = 17.5+(i%3)*2.6, p = opRee(-1+Math.cos(h)*q*(Math.cos(h) < 0 ? 1.65 : .95), -2+Math.sin(h)*q), m = 1.25+rnd()*.55; if (!(p[0] > -29 && p[1] > -27) && !opMarkt(...p, 2) && !BOTS.some(b => Math.hypot(p[0]-b[0], p[1]-b[1]) < b[2]+1.6)) bomen.push([...p, m]); }
for (const [x, z, m] of [[7.6,1.6,.85],[8.8,-4,1],[-13.6,3.4,1.15],[-12.2,9.6,.95]]) bomen.push([...opRee(x, z), m]);
bomen.push([-25, 17.2, 2, 'eik']); // de oude eik bij Folkers
const st1 = new T.InstancedMesh(new T.CylinderGeometry(.2, .32, 2.4, 6), M.hout, bomen.length+7), kr = new T.InstancedMesh(new T.IcosahedronGeometry(1.5, 1), new T.MeshLambertMaterial({ flatShading:true }), (bomen.length+7)*3), q0 = new T.Quaternion(), kleur = new T.Color(), tinten = [0x4c8a35,0x5d9a3b,0x3f7a36,0x79a63c,0xa9a23a];
bomen.push([3.2, -2.6, 1.25, 'eik']); for (const [x, z] of [[-11.5,9.8],[-7,10.4],[4.6,6.2],[8.8,-11.8]]) bomen.push([...opKerk(x, z), .72]); // pleinbomen en de grote eik
st1.count = bomen.length; kr.count = bomen.length*3;
// takken: zichtbaar als het blad valt
const takvorm = (() => { const p = [], n = [], tak = (a, b, r1, r2) => { const d = new T.Vector3().subVectors(b, a), c = new T.CylinderGeometry(r2, r1, d.length(), 4, 1, true).toNonIndexed(); c.translate(0, d.length()/2, 0); c.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize())); c.translate(a.x, a.y, a.z); p.push(...c.attributes.position.array); n.push(...c.attributes.normal.array); }, V3 = (x, y, z) => new T.Vector3(x, y, z);
  tak(V3(0, 2, 0), V3(.1, 4.5, 0), .19, .05);
  for (let i = 0; i < 8; i++) { const h = i*2.4, y = 1.9+i*.27, l = 1.75-i*.1, e = V3(Math.cos(h)*l, y+1.15, Math.sin(h)*l), m = V3(Math.cos(h)*l*.5, y+.52, Math.sin(h)*l*.5); tak(V3(0, y, 0), e, .1, .03); for (const k of [-.75, .75]) tak(m, V3(m.x+Math.cos(h+k)*.75, m.y+.8, m.z+Math.sin(h+k)*.75), .05, .02); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g; })();
const takken = new T.InstancedMesh(takvorm, seizoenskleur(mat(0x7a5636), 0x7a5636, 0x6b4c33, 0x5f4a3a), bomen.length), kroon = [];
const HERFST = [0xd9822b, 0xc2491d, 0xe0a92e, 0xb3532a, 0xcf9a2c, 0x9c7a30], BLOESEM = [0xf4a9c6, 0xfbdde8, 0xf7c3d6, 0xfff3f6], LENTE = [0x8fca4c, 0x9fd45a, 0x7fbf49];
bomen.forEach(([x,z,s,soort], i) => { st1.setMatrixAt(i, m4.compose(new T.Vector3(x, 1.1*s, z), q0, new T.Vector3(s, s, s))); const c = tinten[rnd()*tinten.length|0], a = rnd()*6;
  takken.setMatrixAt(i, m4.compose(new T.Vector3(x, 0, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), a), new T.Vector3(s, s, s)));
  // vaste keuze per boom, zodat elk seizoen er steeds hetzelfde uitziet
  const lot = (i*7919)%100, den = Math.hypot(x, z) > 45 && lot < 16, bloesem = !den && !soort && lot%5 < 2, kaal = !den && !soort && lot%4 === 0;
  const k4 = den ? [0x35694a, 0x35694a, 0x35694a, 0x2f5d43] : [(bloesem ? BLOESEM : LENTE)[i%(bloesem ? 4 : 3)], c, HERFST[(i*5)%6], 0x8a7a66], maat = [bloesem ? .94 : .88, 1, kaal ? 0 : .9, den ? 1 : 0];
  [[0,3.5,0,1.15],[1,2.8,.3,.85],[-.9,2.9,-.4,.9]].forEach(([dx,dy,dz,k]) => { const X = dx*Math.cos(a)-dz*Math.sin(a), Z = dx*Math.sin(a)+dz*Math.cos(a), licht = .92+rnd()*.16; q0.setFromEuler(new T.Euler(rnd(), rnd()*6, 0));
    kroon.push({ p:new T.Vector3(x+X*s, dy*s, z+Z*s), q:q0.clone(), s:s*k, kleuren:k4.map(h => new T.Color(h).multiplyScalar(licht)), maat, van:new T.Color(), nu:new T.Color(), vm:1, nm:1 }); }); q0.identity(); });
[st1, kr, takken].forEach(o => { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; scene.add(o); });
buis(1.6, 1.6, .16, 8, M.wit, 3.2, .62, -2.6); buis(1.4, 1.4, .5, 8, M.hout, 3.2, .3, -2.6);
const koeien = [[-37,18,1],[-43,20,3],[-29,19.5,5],[36,-13,2],[40,-19,.4]].map(([x,z,a], i) => { const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = a; scene.add(g); const v = i%2 ? mat(0x8f3f25) : M.zwart;
  blok(1.9, 1, .9, M.wit, 0, 1.2, 0, g); blok(.8, 1.03, .93, v, -.35, 1.21, 0, g); blok(.35, .6, .94, v, .75, 1.35, 0, g); for (const p of [-.7, .7]) for (const s of [-.3, .3]) blok(.2, .8, .2, M.wit, p, .4, s, g);
  const k = new T.Group(); k.position.set(1.15, 1.45, 0); g.add(k); blok(.7, .5, .5, v, .15, 0, 0, k); blok(.25, .36, .42, mat(0xe7b7a5), .5, -.06, 0, k); return k; });
for (const [x, z] of [[33,13],[37,11]]) { const b = buis(.9, .9, 1.4, 14, mat(0xe2bd57), x, .9, z); b.rotation.z = Math.PI/2; b.rotation.y = rnd()*3; }

// ---------- De reiger ----------
scene.add(gids); gids.position.set(0, 0, 3); const lijf = new T.Group(); gids.add(lijf); const veer = mat(0x8fa0b3), licht = mat(0xe9edf0), snavel = mat(0xf08a24);
const ei = (m, x, y, z, a, b, c, o=lijf) => { const e = mesh(new T.SphereGeometry(1, 14, 10), m, x, y, z, o); e.scale.set(a, b, c); return e; };
ei(veer, 0, 1.75, -.1, .46, .45, .85).rotation.x = -.25; ei(licht, 0, 1.7, .3, .36, .42, .5); for (const s of [-1, 1]) ei(mat(0x5d6c80), s*.4, 1.8, -.25, .12, .34, .78).rotation.x = -.25;
const nek = new T.CatmullRomCurve3([[0,1.9,.55],[0,2.35,.85],[0,2.75,.6],[0,3.2,.5],[0,3.5,.68]].map(p => new T.Vector3(...p))); mesh(new T.TubeGeometry(nek, 18, .15, 8), licht, 0, 0, 0, lijf);
const kop = new T.Group(); kop.position.set(0, 3.55, .75); lijf.add(kop); ei(licht, 0, 0, 0, .21, .21, .32, kop); const sn = mesh(new T.ConeGeometry(.1, .95, 8), snavel, 0, -.04, .72, kop); sn.rotation.x = Math.PI/2;
const kuif = ei(M.zwart, 0, .14, -.22, .1, .08, .5, kop); kuif.rotation.x = .25; for (const s of [-1, 1]) ei(M.zwart, s*.19, .05, .12, .045, .05, .05, kop);
const das = mesh(new T.TorusGeometry(.2, .1, 8, 14), M.rood2, 0, 2.95, .54, lijf); das.rotation.x = Math.PI/2; const punt = mesh(new T.ConeGeometry(.2, .5, 4), M.rood2, 0, 2.65, .78, lijf); punt.rotation.x = Math.PI;
const poten = [-.18, .18].map(x => { const p = new T.Group(); p.position.set(x, 1.45, 0); gids.add(p); buis(.05, .05, 1.45, 6, snavel, 0, -.72, 0, p); blok(.2, .06, .46, snavel, 0, -1.42, .12, p); return p; });
gids.scale.setScalar(.95);
// lantaarntje voor in het donker
const lampion = new T.Group(); lampion.position.set(0, -.1, .98); kop.add(lampion); buis(.012, .012, .22, 4, M.zwart, 0, -.1, 0, lampion); buis(.1, .1, .22, 6, new T.MeshBasicMaterial({ color:0xffd88a }), 0, -.32, 0, lampion); mesh(new T.ConeGeometry(.15, .12, 6), M.zwart, 0, -.16, 0, lampion); buis(.13, .13, .04, 6, M.zwart, 0, -.45, 0, lampion); lampion.children.forEach(o => o.castShadow = false);
const gidsLicht = new T.PointLight(0xffbe73, 0, 13, 1.4); gidsLicht.position.set(0, 2.9, 1.9); gids.add(gidsLicht);

// ---------- Verlichting: lantaarnpalen en gevellampen ----------
const lichtPunt = [], gevelLicht = []; // [x, y, z, hoogte van de grond] en [positie, draaiing, breedte, hoogte, sterkte]
{ const plekken = [], vol = (x, z) => opMarkt(x, z, 1) || Math.hypot(x-9.5, z+34) < 4 || z > 18.5 || Math.hypot(x, z) > 52 || BOTS.some(b => Math.hypot(x-b[0], z-b[1]) < b[2]+.4) || bomen.some(b => Math.hypot(x-b[0], z-b[1]) < 1.5) || plekken.some(p => Math.hypot(x-p[0], z-p[1]) < 8) || paden.some(p => Math.hypot(x-p[0], z-p[1]) < 1.7);
  const paal = (x, z) => { plekken.push([x, z]); const g = new T.Group(); g.position.set(x, 0, z); scene.add(g); buis(.17, .22, .5, 8, M.zwart, 0, .25, 0, g); buis(.06, .08, 3, 7, M.zwart, 0, 1.7, 0, g); blok(.62, .06, .06, M.zwart, 0, 2.75, 0, g); buis(.2, .12, .5, 6, M.lamp, 0, 3.42, 0, g); mesh(new T.ConeGeometry(.3, .28, 6), M.zwart, 0, 3.8, 0, g); buis(.14, .14, .06, 6, M.zwart, 0, 3.17, 0, g); lichtPunt.push([x, 3.42, z, .14]); };
  paal(-5.2, -2.2); paal(-3, 6.9);
  for (let i = 1; i < paden.length-1; i += 2) { const [x, z] = paden[i], dx = paden[i+1][0]-paden[i-1][0], dz = paden[i+1][1]-paden[i-1][1], l = Math.hypot(dx, dz); if (!l || l > 4) continue; for (const k of i%4 === 1 ? [1, -1] : [-1, 1]) { const px = x-dz/l*k*1.95, pz = z+dx/l*k*1.95; if (!vol(px, pz)) { paal(px, pz); break; } } }
  scene.updateMatrixWorld(true); const v = new T.Vector3(), huisVan = id => scene.children.find(o => o.userData.plek === id);
  // lampen die er al stonden: op de Markt, het perron en bij het filmhuis
  const bestaand = (g, lijst, grond) => lijst.forEach(p => { g.localToWorld(v.set(...p)); lichtPunt.push([v.x, v.y, v.z, grond]); });
  bestaand(ke, [[-12.5,3.05,-5],[-12.5,3.05,5],[-3,3.05,10.6],[7,3.05,10.6],[-3,3.05,-5.4],[6,3.05,-5.4]], .16); bestaand(huisVan('station'), [2.8,9.2,15.2,20.6].map(x => [x, 3.4, 4.3]), .47); bestaand(huisVan('filmhuis'), [-.7,4.05,7.2].map(x => [x, 2.6, 4.05]), .16);
  // lampen aan de gevels
  const wand = (g, x, y, z, draai = 0, breed = 2.6, hoog = 2.9, sterk = 1) => { const l = deel(g, x, z, draai); l.position.y = y; blok(.09, .3, .08, M.zwart, 0, 0, .03, l); blok(.06, .06, .26, M.zwart, 0, .12, .14, l); buis(.11, .08, .26, 6, M.lamp, 0, -.04, .27, l); mesh(new T.ConeGeometry(.17, .13, 6), M.zwart, 0, .15, .27, l); l.updateWorldMatrix(true, false); l.localToWorld(v.set(0, 0, .3)); lichtPunt.push([v.x, v.y, v.z, .15]); l.localToWorld(v.set(0, -.55, .09)); gevelLicht.push([v.clone(), g.rotation.y+draai, breed, hoog, sterk]); };
  const r = huisVan('reeborghesch'); wand(r, .42, 2.35, .06); wand(r, -6.1, 2.15, -1.2); wand(r, -3.45, 2.1, -1.2);
  const pr = huisVan('prinsen'); wand(pr, -.1, 2.0, -.86); wand(pr, 2.9, 2.35, .04);
  const f = huisVan('folkers'); wand(f, 1.95, 2.2, 4.58); wand(f, -4.1, 2.15, 3.35, -Math.PI/2);
  const t = huisVan('tcv'); wand(t, 1.68, 2.35, 3.6); wand(t, 3.05, 2.6, 3.6); wand(t, -1.15, 2.75, 3.6);
  const a = huisVan('galerie'); wand(a, -4.75, 2.45, 3.66); wand(a, 1.85, 3.12, 3.66); wand(a, 5.55, 3.75, 2.46);
  const st_ = huisVan('station'); wand(st_, 5.55, 2.35, 2.5); wand(st_, 7.65, 2.35, 2.5); wand(st_, 14.4, 2.2, 2.1); wand(st_, 17.4, 3.0, 2.55);
  wand(ke, -6.72, 2.1, -1.62, -Math.PI/2); wand(ke, -6.72, 2.1, 1.62, -Math.PI/2);
  // schijnwerpers op de kerktoren en het schip
  const schijn = (x, y, z, draai, b, h, k) => { ke.localToWorld(v.set(x, y, z)); gevelLicht.push([v.clone(), KERK[2]+draai, b, h, k, 1]); }; schijn(-6.78, 6.1, 0, -Math.PI/2, 4, 11.8, .85); schijn(-4.6, 6.1, 2.2, 0, 4, 11.8, .75); schijn(-4.6, 6.1, -2.2, Math.PI, 4, 11.8, .75); schijn(1.8, 2.2, 3.98, 0, 9, 4.2, .5); schijn(1.8, 2.2, -3.98, Math.PI, 9, 4.2, .5);
}
const lichtStof = [], vlek = (n, tekenen, kleurtje, sterk) => { const o = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color:kleurtje, map:doek(128, 128, tekenen, 1, 1), transparent:true, opacity:0, blending:T.AdditiveBlending, depthWrite:false, fog:false, side:T.DoubleSide }), n); o.frustumCulled = false; o.renderOrder = 2; scene.add(o); lichtStof.push([o, sterk]); return o; };
{ const rond = c => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.25, '#aaa'); g.addColorStop(.6, '#333'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }, omlaag = c => { const g = c.createRadialGradient(64, 26, 0, 64, 40, 74); g.addColorStop(0, '#fff'); g.addColorStop(.3, '#999'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }, omhoog = c => { const g = c.createLinearGradient(0, 128, 0, 0); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#999'); g.addColorStop(1, '#111'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); };
  const e = new T.Euler(), q = new T.Quaternion(), p = new T.Vector3(), z = new T.Vector3(), zet_ = (o, i, k) => { o.setColorAt(i, new T.Color(k, k, k)); };
  const grond = vlek(lichtPunt.length, rond, 0xffb765, .62); lichtPunt.forEach(([x, y, zz, h], i) => { const m = y > 3 ? 10 : 5.5; grond.setMatrixAt(i, m4_().compose(p.set(x, h+.01, zz), q.setFromEuler(e.set(-Math.PI/2, 0, 0)), z.set(m, m, 1))); zet_(grond, i, y > 3 ? 1 : .7); });
  for (const op of [0, 1]) { const lijst = gevelLicht.filter(g => !!g[5] === !!op), o = vlek(lijst.length, op ? omhoog : omlaag, op ? 0xffd9a0 : 0xffb765, op ? .6 : .75); lijst.forEach(([v, d, b, h, k], i) => { o.setMatrixAt(i, m4_().compose(v, q.setFromEuler(e.set(0, d, 0)), z.set(b, h, 1))); zet_(o, i, k); }); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(lichtPunt.flatMap(l => l.slice(0, 3)), 3)); const gloed = new T.Points(g, new T.PointsMaterial({ color:0xffcf88, size:2.3, map:doek(128, 128, rond, 1, 1), transparent:true, opacity:0, blending:T.AdditiveBlending, depthWrite:false, fog:false })); gloed.frustumCulled = false; gloed.renderOrder = 3; scene.add(gloed); lichtStof.push([gloed, .85]); }

// ---------- Kerst: van 15 december tot en met 5 januari ----------
const vandaag = new Date(), kerstMaand = vandaag.getMonth(), kerstDag = vandaag.getDate(), isKerst = (kerstMaand === 11 && kerstDag >= 15) || (kerstMaand === 0 && kerstDag <= 5);
const kerstWens = kerstMaand === 0 ? 'Gelukkig nieuwjaar!' : kerstDag < 27 ? 'Vrolijk kerstfeest!' : 'Fijne feestdagen!';
const kerst = [], lampjes = [[], []]; let lichtA, lichtB;
if (isKerst) {
  const K = { groen:mat(0x1f5a38), rood:mat(0xc3202b), goud:mat(0xe7b93c, { emissive:0xc98a1a, emissiveIntensity:.35 }), wit:mat(0xf7f5f0), blauw:mat(0x2a5aa8), wortel:mat(0xf08a24) }; K.groen.userData.dun = .3;
  const bij = o => { kerst.push(o); return o; }, huisVan = id => scene.children.find(o => o.userData.plek === id);
  scene.updateMatrixWorld(true);
  // lichtsnoer langs een reeks punten; zak = hoe ver het snoer doorhangt
  const snoer = (g, punten, zak = 0, stap = .52) => { for (let i = 0; i < punten.length-1; i++) { const a = new T.Vector3(...punten[i]), b = new T.Vector3(...punten[i+1]), n = Math.max(2, Math.round(a.distanceTo(b)/stap)); for (let j = 0; j < n; j++) { const t = j/n, v = a.clone().lerp(b, t); v.y -= zak*4*t*(1-t); lampjes[(i+j)%2].push(g ? g.localToWorld(v) : v); } } };
  const gevel = (g, x, z, w, h, nok, over) => { const a = Math.atan2(nok, w/2), l = Math.hypot(nok, w/2)+over; snoer(g, [[x-l*Math.cos(a), h+nok-l*Math.sin(a), z], [x, h+nok, z], [x+l*Math.cos(a), h+nok-l*Math.sin(a), z]]); };
  const krans = (g, x, y, z, r = .34, draai = 0) => { const k = bij(deel(g, x, z, draai)); k.position.y = y; mesh(new T.TorusGeometry(r, r*.32, 6, 14), K.groen, 0, 0, 0, k); for (let i = 0; i < 7; i++) mesh(new T.SphereGeometry(r*.17, 6, 5), i%2 ? K.goud : K.rood, Math.cos(i*.9)*r, Math.sin(i*.9)*r, r*.3, k); for (const q of [-1, 1]) { const s = blok(r*.62, r*.36, r*.16, K.rood, q*r*.34, -r, r*.34, k); s.rotation.z = q*.45; } };
  // grote kerstboom op het grasveld bij het kerkplein
  { const b = bij(new T.Group()); b.position.set(-9.5, 0, -7.5); b.scale.setScalar(1.35); scene.add(b); b.updateMatrixWorld(true); buis(.28, .34, 1.1, 8, M.hout, 0, .5, 0, b); buis(.75, .6, .6, 10, K.rood, 0, .32, 0, b);
    [[2.15,2.7,2.1],[1.75,2.4,3.6],[1.32,2.1,4.95],[.85,1.7,6.2]].forEach(([r, h, y], i) => { const c = mesh(new T.ConeGeometry(r, h, 11), K.groen, 0, y, 0, b); c.rotation.y = i*.4; });
    for (let i = 0; i < 46; i++) { const t = i/46, h = i*2.4, y = 1.25+t*5.2, r = 1.95*(1-t*.86); const o = mesh(new T.SphereGeometry(.14, 8, 6), [K.rood, K.goud, K.wit, K.blauw][i%4], Math.cos(h)*r, y, Math.sin(h)*r, b); o.castShadow = false; }
    const spiraal = []; for (let i = 0; i <= 90; i++) { const t = i/90, h = t*6*Math.PI*2; spiraal.push([Math.cos(h)*2.1*(1-t*.88), 1.25+t*5.7, Math.sin(h)*2.1*(1-t*.88)]); } snoer(b, spiraal, 0, .36);
    const ster = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i%2 ? .24 : .58, h = i*Math.PI/5+Math.PI/2; ster[i ? 'lineTo' : 'moveTo'](Math.cos(h)*r, Math.sin(h)*r); } const st = mesh(new T.ExtrudeGeometry(ster, { depth:.14, bevelEnabled:false }), mat(0xffd84a, { emissive:0xffc420, emissiveIntensity:.8 }), 0, 7.45, 0, b); st.rotation.y = .4;
    [[1.5,1.5,.6,K.rood,K.goud],[.7,2,.5,K.blauw,K.wit],[-1,1.8,.7,K.goud,K.rood],[1.95,.6,.45,K.wit,K.rood],[-1.8,1,.45,K.groen,K.goud]].forEach(([x, z, m, p, l], i) => { const c = deel(b, x, z, i*.5); blok(m, m*.8, m, p, 0, m*.4, 0, c); blok(m+.03, m*.82, m*.16, l, 0, m*.4, 0, c); blok(m*.16, m*.82, m+.03, l, 0, m*.4, 0, c); for (const q of [-1, 1]) { const s = blok(m*.36, m*.12, m*.2, l, q*m*.17, m*.88, 0, c); s.rotation.z = q*.5; } }); }
  // lichtjes langs de daken
  gevel(huisVan('reeborghesch'), 0, .42, 6.8, 2.6, 4.7, .35); snoer(huisVan('reeborghesch'), [[-10.6,2.35,-.95],[-3.5,2.35,-.95]]);
  snoer(huisVan('filmhuis'), [[-7.6,3.3,5.45],[7.6,3.3,5.45]]); snoer(huisVan('filmhuis'), [[-7.6,7.15,3.8],[-2.5,7.15,3.8],[-2.5,7.75,3.85],[4.2,7.75,3.85],[4.2,7.15,3.8],[7.6,7.15,3.8]]);
  gevel(huisVan('prinsen'), 2.9, .2, 6.2, 2.85, 4.2, .1); snoer(huisVan('prinsen'), [[-4.4,2.75,-.7],[-.2,2.75,-.7]]); krans(huisVan('prinsen'), -1.1, 1.5, -.72, .27);
  gevel(huisVan('folkers'), 0, 5.05, 8, 2.6, 2.1, .6); snoer(huisVan('tcv'), [[-5.35,3.85,4],[5.35,3.85,4]]);
  snoer(huisVan('galerie'), [[-5.4,6.02,4.3],[2.6,6.02,4.3]]); snoer(huisVan('galerie'), [[1.7,4.5,3.05],[6.3,4.5,3.05]]);
  gevel(huisVan('station'), 6.6, 3.05, 5, 5.05, 1.7, .5); gevel(huisVan('station'), 17.4, 3.05, 5, 2.95, 1.7, .5); snoer(huisVan('station'), [[9.4,2.75,2.5],[14.7,2.75,2.5]]);
  for (const [x, z] of KRAMEN) for (const q of [-1, 1]) snoer(ke, [[x-1.65,2.12,z+q*1.1],[x+1.65,2.12,z+q*1.1]], .12, .42);
  snoer(ke, [[-3,3.15,10.6],[7,3.15,10.6]], .5); snoer(ke, [[-3,3.15,-5.4],[6,3.15,-5.4]], .5);
  // kransen
  krans(ke, -6.85, 2.2, 0, .5, -Math.PI/2); krans(huisVan('folkers'), 1.1, 1.55, 4.64, .3); krans(huisVan('reeborghesch'), 1.15, 1.75, .16, .28); krans(huisVan('tcv'), 2.45, 1.75, 3.66, .28); krans(huisVan('station'), 6.6, 2.9, 2.5, .36); krans(huisVan('galerie'), -2.6, 3.4, 4.5, .4); krans(trein, 6.2, 1.8, 0, .42, Math.PI/2);
  // sneeuwpop
  { const p = bij(new T.Group()); p.position.set(5.6, 0, 4.4); p.rotation.y = .3; scene.add(p); for (const [y, r] of [[.72,.85],[1.85,.6],[2.72,.42]]) mesh(new T.IcosahedronGeometry(r, 2), K.wit, 0, y, 0, p); const n = mesh(new T.ConeGeometry(.08, .5, 7), K.wortel, 0, 2.72, .6, p); n.rotation.x = Math.PI/2; for (const x of [-.15, .15]) mesh(new T.SphereGeometry(.055, 6, 5), M.donker, x, 2.86, .37, p); for (const y of [1.65, 1.95, 2.2]) mesh(new T.SphereGeometry(.06, 6, 5), M.donker, 0, y, .57, p);
    buis(.5, .5, .07, 14, M.donker, 0, 3.05, 0, p); buis(.32, .34, .5, 14, M.donker, 0, 3.32, 0, p); buis(.35, .35, .12, 14, K.rood, 0, 3.14, 0, p); const d = mesh(new T.TorusGeometry(.38, .11, 6, 14), K.rood, 0, 2.36, 0, p); d.rotation.x = Math.PI/2; blok(.2, .7, .1, K.rood, .24, 2, .52, p); for (const q of [-1, 1]) { const t = buis(.035, .05, 1.1, 5, M.hout, q*.95, 2.1, 0, p); t.rotation.z = -q*1; } }
  // kerstmuts voor de reiger
  { const m = bij(new T.Group()); m.position.set(0, .13, -.02); m.rotation.x = -.35; kop.add(m); const r = mesh(new T.TorusGeometry(.2, .075, 7, 14), K.wit, 0, 0, 0, m); r.rotation.x = Math.PI/2; mesh(new T.ConeGeometry(.21, .5, 10), K.rood, 0, .25, 0, m); const t = mesh(new T.ConeGeometry(.12, .36, 8), K.rood, 0, .47, -.14, m); t.rotation.x = -1.25; mesh(new T.SphereGeometry(.1, 8, 6), K.wit, 0, .5, -.34, m); }
  // alle lampjes samen in twee groepen, die om en om twinkelen
  const maak = (lijst, kleuren) => { const o = bij(new T.InstancedMesh(new T.IcosahedronGeometry(.12, 0), new T.MeshBasicMaterial(), lijst.length)), k = new T.Color(), f = new T.Matrix4(); lijst.forEach((v, i) => { o.setMatrixAt(i, f.makeTranslation(v.x, v.y, v.z)); o.setColorAt(i, k.setHex(kleuren[i%kleuren.length])); }); o.frustumCulled = false; scene.add(o); return o; };
  lichtA = maak(lampjes[0], [0xffd978, 0xffc14d]); lichtB = maak(lampjes[1], [0xffe7a8, 0xff6a4d, 0xffd978, 0x7fd0ff]);
}

// ---------- Schild: waar mag de gids lopen? ----------
// Elk voorwerp in het dorp krijgt vanzelf een schild. Een nieuw gebouw hoeft dus nergens te worden aangemeld.
const VAK = .5, RIJ = 252, NUL = -63, dicht = new Uint8Array(RIJ*RIJ), kost = new Float32Array(RIJ*RIJ).fill(1.8);
const vak = x => Math.max(0, Math.min(RIJ-1, Math.round((x-NUL)/VAK))), plek = i => i*VAK+NUL;
const isVrij = (x, z) => !dicht[vak(z)*RIJ+vak(x)];
{ const rond = (x, z, m, f) => { for (let j = vak(z-m); j <= vak(z+m); j++) for (let i = vak(x-m); i <= vak(x+m); i++) if (Math.hypot(plek(i)-x, plek(j)-z) <= m) f(j*RIJ+i); };
  scene.updateMatrixWorld(true); const doos = new T.Box3(), eigen = new T.Box3(), inv = new T.Matrix4(), pt = new T.Vector3(), sch = new T.Vector3(), overslaan = new Set([gids, trein, gras, ...wolken]);
  const bekijk = o => { if (overslaan.has(o)) return; for (const k of o.children) bekijk(k); if (!o.isMesh || o.isInstancedMesh) return;
    o.geometry.computeBoundingBox(); eigen.copy(o.geometry.boundingBox); doos.copy(eigen).applyMatrix4(o.matrixWorld);
    if (doos.max.y < .5 || doos.min.y > 3.6) return; // te laag om over te struikelen, of boven zijn hoofd
    const groot = Math.max(doos.max.x-doos.min.x, doos.max.z-doos.min.z), afstand = groot > 2 ? 1.3 : .7; sch.setFromMatrixScale(o.matrixWorld);
    eigen.min.x -= afstand/sch.x; eigen.min.y -= afstand/sch.y; eigen.min.z -= afstand/sch.z; eigen.max.x += afstand/sch.x; eigen.max.y += afstand/sch.y; eigen.max.z += afstand/sch.z; inv.copy(o.matrixWorld).invert();
    const y0 = Math.max(.3, doos.min.y), y1 = Math.min(3.6, doos.max.y);
    for (let j = vak(doos.min.z-afstand); j <= vak(doos.max.z+afstand); j++) for (let i = vak(doos.min.x-afstand); i <= vak(doos.max.x+afstand); i++) { const n = j*RIJ+i; if (dicht[n]) continue;
      for (let k = 0; k <= 6; k++) if (eigen.containsPoint(pt.set(plek(i), y0+(y1-y0)*k/6, plek(j)).applyMatrix4(inv))) { dicht[n] = 1; break; } } };
  scene.children.forEach(bekijk);
  for (const [x, z, m] of bomen) rond(x, z, 1.65*m+.5, n => dicht[n] = 1);
  for (let j = 0; j < RIJ; j++) for (let i = 0; i < RIJ; i++) { const x = plek(i), z = plek(j), n = j*RIJ+i; if (z > 23.2 || Math.hypot(x, z) > 58) dicht[n] = 1; if (opMarkt(x, z, 0) || Math.hypot(x, z-.6) < 5.6) kost[n] = 1; }
  for (const [x, z] of paden) rond(x, z, .9, n => kost[n] = 1); }
// dichtstbijzijnde vrije vakje
function vrijVak(x, z) { const a = vak(x), b = vak(z); for (let r = 0; r < 40; r++) { let best = -1, bd = 1e9; for (let j = b-r; j <= b+r; j++) for (let i = a-r; i <= a+r; i++) { if (Math.max(Math.abs(i-a), Math.abs(j-b)) !== r || i < 0 || j < 0 || i >= RIJ || j >= RIJ || dicht[j*RIJ+i]) continue; const d = Math.hypot(plek(i)-x, plek(j)-z); if (d < bd) { bd = d; best = j*RIJ+i; } } if (best >= 0) return best; } return b*RIJ+a; }
// kortste route om alles heen, met voorkeur voor paden en pleinen (A*)
zoekPad = (ax, az, bx, bz) => {
  const start = vrijVak(ax, az), eind = vrijVak(bx, bz), ei = eind%RIJ, ej = eind/RIJ|0, g = new Float32Array(RIJ*RIJ).fill(1e9), van = new Int32Array(RIJ*RIJ).fill(-1), klaar = new Uint8Array(RIJ*RIJ), hoop = [];
  const h = n => { const x = Math.abs(n%RIJ-ei), y = Math.abs((n/RIJ|0)-ej); return Math.max(x, y)+.414*Math.min(x, y); };
  const erbij = (f, n) => { let i = hoop.push([f, n])-1; while (i) { const p = i-1 >> 1; if (hoop[p][0] <= hoop[i][0]) break; [hoop[p], hoop[i]] = [hoop[i], hoop[p]]; i = p; } };
  const eraf = () => { const t = hoop[0], l = hoop.pop(); if (hoop.length) { hoop[0] = l; let i = 0; for (;;) { let k = 2*i+1; if (k >= hoop.length) break; if (k+1 < hoop.length && hoop[k+1][0] < hoop[k][0]) k++; if (hoop[i][0] <= hoop[k][0]) break; [hoop[i], hoop[k]] = [hoop[k], hoop[i]]; i = k; } } return t[1]; };
  g[start] = 0; erbij(h(start), start); let beste = start;
  while (hoop.length) { const n = eraf(); if (klaar[n]) continue; klaar[n] = 1; if (h(n) < h(beste)) beste = n; if (n === eind) break; const i = n%RIJ, j = n/RIJ|0;
    for (let dj = -1; dj < 2; dj++) for (let di = -1; di < 2; di++) { const x = i+di, y = j+dj, m = y*RIJ+x; if (!(di || dj) || x < 0 || y < 0 || x >= RIJ || y >= RIJ || dicht[m] || (di && dj && (dicht[j*RIJ+x] || dicht[y*RIJ+i]))) continue; const c = g[n]+(di && dj ? 1.414 : 1)*kost[m]; if (c < g[m]) { g[m] = c; van[m] = n; erbij(c+h(m), m); } } }
  const keten = []; for (let n = beste; n >= 0; n = van[n]) keten.unshift(n);
  // bochten gladstrijken, zolang de rechte lijn vrij is en niet over het gras afsnijdt
  const recht = (a, b) => { const x = plek(a%RIJ), z = plek(a/RIJ|0), dx = plek(b%RIJ)-x, dz = plek(b/RIJ|0)-z, l = Math.hypot(dx, dz), s = Math.ceil(l/.2); let c = 0; for (let i = 1; i <= s; i++) { const n = vak(z+dz*i/s)*RIJ+vak(x+dx*i/s); if (dicht[n]) return false; c += kost[n]*l/s/VAK; } return c <= (g[b]-g[a])*1.03+.5; };
  const uit = []; let i = 0; while (i < keten.length-1) { let k = Math.min(keten.length-1, i+90); while (k > i+1 && !recht(keten[i], keten[k])) k--; uit.push([plek(keten[k]%RIJ), plek(keten[k]/RIJ|0)]); i = k; }
  return uit; };

// ---------- Seizoenen ----------
const strooi = (geo, n, kleuren, y, plekOk, maat) => { const o = new T.InstancedMesh(geo, new T.MeshLambertMaterial(), n), e = new T.Euler(), q = new T.Quaternion(), v = new T.Vector3(), sv = new T.Vector3(); let i = 0, w = 0; while (i < n && w++ < n*30) { const p = plekOk(); if (!p) continue; const m = maat*(.75+rnd()*.6); o.setMatrixAt(i, m4.compose(v.set(p[0], y, p[1]), q.setFromEuler(e.set(0, rnd()*6, 0)), sv.set(m, m, m))); o.setColorAt(i++, kleur.setHex(kleuren[rnd()*kleuren.length|0])); } o.count = i; o.receiveShadow = true; o.frustumCulled = false; scene.add(o); return o; };
const wegvan = (x, z) => !opMarkt(x, z, .5) && Math.hypot(x, z-.6) > 6 && !(z > 20.5 && z < 28) && !paden.some(p => Math.hypot(p[0]-x, p[1]-z) < 1.4);
// voorjaar: narcissen, tulpen en krokussen in groepjes langs paden en in het gras
const plukken = []; while (plukken.length < 75) { const p = plukken.length < 45 ? paden[rnd()*paden.length|0] : [rnd()*80-45, rnd()*62-40], h = rnd()*6.3, x = p[0]+Math.cos(h)*2.6, z = p[1]+Math.sin(h)*2.6; if (Math.hypot(x, z) < 52 && wegvan(x, z) && isVrij(x, z)) plukken.push([x, z, [0xffd21f, 0xf04b3c, 0xffffff, 0xf58ac0, 0x8d62d9, 0xff9a2e][plukken.length%6]]); }
const steeltjes = strooi(new T.ConeGeometry(.05, .5, 4), 900, [0x5fa03a], .25, (() => { let i = 0; return () => { const p = plukken[i++%plukken.length]; return [p[0]+(rnd()-.5)*2, p[1]+(rnd()-.5)*2]; }; })(), 1);
const lentebloem = new T.InstancedMesh(new T.OctahedronGeometry(.17), new T.MeshLambertMaterial(), 900); { const v = new T.Vector3(); for (let i = 0; i < steeltjes.count; i++) { steeltjes.getMatrixAt(i, m4); v.setFromMatrixPosition(m4); lentebloem.setMatrixAt(i, m4.makeTranslation(v.x, .55, v.z)); lentebloem.setColorAt(i, kleur.setHex(plukken[i%plukken.length][2])); } lentebloem.count = steeltjes.count; lentebloem.frustumCulled = false; scene.add(lentebloem); }
// najaar: gevallen blad onder de bomen
const bladgrond = strooi(new T.CircleGeometry(.2, 5).rotateX(-Math.PI/2), 2600, HERFST, .125, () => { const b = bomen[rnd()*bomen.length|0], h = rnd()*6.3, r = Math.sqrt(rnd())*3.4*b[2], x = b[0]+Math.cos(h)*r, z = b[1]+Math.sin(h)*r; return Math.hypot(x, z) < 75 && !(z > 21 && z < 28) ? [x, z] : null; }, 1);
// wat er door de lucht valt: bloesem, blad of sneeuw
const VAL = [{ n:70, v:1.1, w:1.4, m:.34, k:BLOESEM }, { n:0, v:1, w:1, m:.3, k:[0xffffff] }, { n:130, v:1.7, w:1.6, m:.5, k:HERFST }, { n:1000, v:3.1, w:.7, m:.5, k:[0xffffff] }];
const vlok = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ size:.36, vertexColors:true, transparent:true, depthWrite:false, map:doek(32, 32, c => { const g = c.createRadialGradient(16, 16, 2, 16, 16, 15); g.addColorStop(0, '#fff'); g.addColorStop(.6, '#fffd'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.fillRect(0, 0, 32, 32); }, 1, 1) }));
{ const p = new Float32Array(3000), c = new Float32Array(3000); for (let i = 0; i < 1000; i++) { p[i*3] = rnd()*100-50; p[i*3+1] = rnd()*44; p[i*3+2] = rnd()*90-45; } vlok.geometry.setAttribute('position', new T.BufferAttribute(p, 3)); vlok.geometry.setAttribute('color', new T.BufferAttribute(c, 3)); vlok.frustumCulled = false; scene.add(vlok); }
// sneeuw ligt vanzelf op alles wat naar boven wijst: daken, hagen, takken, parasols
const uSneeuw = { value:0 }; dieren.push(gids, ...koeien.map(k => k.parent)); const warm = new Set(); dieren.forEach(d => d.traverse(o => { if (o.isMesh) warm.add(o.material = o.material.clone()); })); for (const w of wolken) warm.add(w.material);
const dun = new Map([[M.zand, .6], [M.steen, .55], [M.raam, 0], [M.lamp, 0]]);
{ const gehad = new Set(); scene.traverse(o => { const m = o.material; if (!m || !m.isMeshLambertMaterial || gehad.has(m) || warm.has(m)) return; gehad.add(m); const sterk = m.userData.dun ?? dun.get(m) ?? (o === lentebloem || o === bladgrond || o === steeltjes ? 0 : 1); if (!sterk) return;
  m.onBeforeCompile = sh => { sh.uniforms.uSneeuw = uSneeuw; sh.vertexShader = 'varying float vOp;\n'+sh.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 snN = objectNormal;\n#ifdef USE_INSTANCING\nsnN = mat3(instanceMatrix)*snN;\n#endif\nvOp = normalize(mat3(modelMatrix)*snN).y;');
    sh.fragmentShader = 'uniform float uSneeuw;\nvarying float vOp;\n'+sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.86,.94), uSneeuw*'+sterk.toFixed(2)+'*smoothstep(.3,.62,'+(m === M.zand ? 'abs(vOp)' : 'vOp')+'));'); };
  m.customProgramCacheKey = () => 'sneeuw'+sterk+(m === M.zand); m.needsUpdate = true; }); }
const maand = new Date().getMonth(); let seizoen = maand < 2 || maand === 11 ? 3 : maand < 5 ? 0 : maand < 8 ? 1 : 2, sneeuwVan = 0, menging = 1;
const NAMEN = ['Voorjaar', 'Zomer', 'Najaar', 'Winter'], GROET = ['Voorjaar! Alles staat in bloei.', 'Zomer! Lekker over de markt slenteren.', 'Najaar. Hoor je het blad ritselen?', 'Winter! Brr, mijn poten worden koud.'];
$('seizoen').innerHTML = NAMEN.map((n, i) => `<button data-seizoen="${i}">${n}</button>`).join('');
$('seizoen').onclick = e => { const b = e.target.closest('[data-seizoen]'); if (b && +b.dataset.seizoen !== seizoen) { zetSeizoen(+b.dataset.seizoen); if (!open && !reis && !totaal) zeg(GROET[seizoen]); } };
function zetSeizoen(n, meteen = rustig) { seizoen = n; for (const b of $('seizoen').children) b.setAttribute('aria-pressed', +b.dataset.seizoen === n);
  for (const w of wissel) w.van.copy(w.m.color); for (const k of kroon) { k.van.copy(k.nu); k.vm = k.nm; } sneeuwVan = uSneeuw.value; menging = 0;
  const groei = n < 2; bloeiers.forEach(o => o.visible = groei); steeltjes.visible = lentebloem.visible = n === 0; bladgrond.visible = n === 2; takken.visible = true; koeien.forEach(k => k.parent.visible = n !== 3); kerst.forEach(o => o.visible = n === 3); GROET[3] = isKerst ? kerstWens+' De lichtjes branden.' : GROET[3];
  const f = VAL[n], c = vlok.geometry.attributes.color; vlok.visible = f.n > 0 && !rustig; vlok.geometry.setDrawRange(0, f.n); vlok.material.size = f.m; for (let i = 0; i < f.n; i++) { kleur.setHex(f.k[i%f.k.length]); c.setXYZ(i, kleur.r, kleur.g, kleur.b); } c.needsUpdate = true;
  licht_(); meng(meteen ? 1 : .001); }
function meng(t) { menging = t; const e = t*t*(3-2*t); for (const w of wissel) w.m.color.lerpColors(w.van, w.k[seizoen], e); uSneeuw.value = sneeuwVan+((seizoen === 3 ? 1 : 0)-sneeuwVan)*e; const sv = new T.Vector3();
  kroon.forEach((k, i) => { k.nu.lerpColors(k.van, k.kleuren[seizoen], e); k.nm = k.vm+(k.maat[seizoen]-k.vm)*e; const g = Math.max(.001, k.nm)*k.s; kr.setMatrixAt(i, m4.compose(k.p, k.q, sv.set(g, g*.92, g))); kr.setColorAt(i, k.nu); }); kr.instanceMatrix.needsUpdate = kr.instanceColor.needsUpdate = true; if (t >= 1) takken.visible = seizoen > 1; }
function dwarrel(dt) { const f = VAL[seizoen], p = vlok.geometry.attributes.position; if (!vlok.visible) return; const t = stap.t; for (let i = 0; i < f.n; i++) { let y = p.getY(i)-f.v*dt*(.7+(i%7)*.09), x = p.getX(i)+Math.sin(t*1.3+i)*f.w*dt+.5*dt, z = p.getZ(i)+Math.cos(t*.9+i*1.7)*f.w*dt; if (y < 0) y += 44; if (x-kijk.x > 50) x -= 100; if (x-kijk.x < -50) x += 100; if (z-kijk.z > 45) z -= 90; if (z-kijk.z < -45) z += 90; p.setXYZ(i, x, y, z); } p.needsUpdate = true; }

// ---------- Dag en nacht: volgt de echte zon in Winterswijk ----------
// per seizoen: lucht overdag, zonkleur, zonkracht, hemellicht, weerkaatsing van de grond
const LUCHT = [[0xc4e6f3, 0xfff3dc, 2.5, 1.75, 0x7fa04e], [0xbfe0ee, 0xfff0d0, 2.6, 1.7, 0x6f8a4a], [0xdcdcd2, 0xffd9a6, 2.5, 1.5, 0x8a7446], [0xd5e2ec, 0xfff2e2, 1.9, 1.75, 0xb9c6d6]];
// zonsopkomst en zonsondergang, berekend uit de datum en de ligging
function zonTijden(d, breedte = 51.97, lengte = 6.72) { const g = Math.PI/180, sin = x => Math.sin(x*g), cos = x => Math.cos(x*g), n = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12)/864e5-10957.5), js = n-lengte/360, m = (357.5291+.98560028*js)%360, l = (m+1.9148*sin(m)+.02*sin(2*m)+.0003*sin(3*m)+282.9372)%360, jt = js+.0053*sin(m)-.0069*sin(2*l), dec = Math.asin(sin(l)*sin(23.44)), w = Math.acos((sin(-.833)-sin(breedte)*Math.sin(dec))/(cos(breedte)*Math.cos(dec)))/g, ms = j => (j+10957.5)*864e5; return { op:ms(jt-w/360), onder:ms(jt+w/360) }; }
const glad = (a, b, x) => { const t = Math.max(0, Math.min(1, (x-a)/(b-a))); return t*t*(3-2*t); }, MIN = 6e4;
// een half uur voor zonsondergang gaan de lampen aan en begint het daglicht te doven; 's ochtends andersom
function stand(nu = Date.now()) { const { op, onder } = zonTijden(new Date(nu)), avond = nu > (op+onder)/2; return { avond, op, onder, donker:avond ? glad(onder-30*MIN, onder+40*MIN, nu) : 1-glad(op-40*MIN, op+30*MIN, nu), lamp:nu >= onder-30*MIN || nu <= op+30*MIN ? 1 : 0 }; }
let modus = 'nu', donker = 0, lamp = 0, avondkant = true, klokTijd = 0; const zonRicht = new T.Vector3(-34, 52, 26), kA = new T.Color(), kB = new T.Color(), borden = []; scene.traverse(o => { if (o.material?.emissiveMap) borden.push([o.material, o.material.emissiveIntensity]); });
function licht_() { const [lucht, zk, zs, hs, gk] = LUCHT[seizoen], n = donker, sneeuw = seizoen === 3;
  if (n < .5) kA.setHex(lucht).lerp(kB.setHex(avondkant ? 0xeba679 : 0xf2bfa0), glad(0, .5, n)*.85); else kA.setHex(lucht).lerp(kB.setHex(avondkant ? 0xeba679 : 0xf2bfa0), .85).lerp(kB.setHex(sneeuw ? 0x17233f : 0x101a30), glad(.5, 1, n));
  scene.background = (scene.background || new T.Color()).copy(kA); scene.fog.color.copy(kA);
  hemi.color.setHex(0xffffff).lerp(kB.setHex(0x7f98dc), n); hemi.groundColor.setHex(gk).lerp(kB.setHex(0x1c2745), n); hemi.intensity = hs+((sneeuw ? .62 : .8)-hs)*n;
  if (n < .72) { zon.color.setHex(zk).lerp(kB.setHex(0xff9a55), glad(0, .5, n)); zon.intensity = zs*(1-glad(.05, .72, n)); const k = glad(0, .7, n), s = avondkant ? -1 : 1; zonRicht.set(-34+(s < 0 ? -16 : 88)*k, 52-37*k, 26-8*k); }
  else { zon.color.setHex(0x9db4f0); zon.intensity = (sneeuw ? .42 : .6)*glad(.72, 1, n); zonRicht.set(30, 50, 22); }
  M.raam.emissiveIntensity = Math.max(lamp*1.1, sneeuw ? .25 : 0); M.serre.emissiveIntensity = lamp*.5; gidsLicht.intensity = lamp*glad(.1, .8, n)*16; lampion.visible = lamp > .5; M.lamp.emissiveIntensity = lamp*1.6; treinLicht.color.setScalar(.62+.38*lamp);
  const kracht = lamp*(.25+.75*glad(0, .6, n)); for (const [o, k] of lichtStof) { o.material.opacity = k*kracht; o.visible = kracht > .01; } for (const [m, basis] of borden) m.emissiveIntensity = basis+(.85-basis)*lamp*n; }
const uur = ms => new Date(ms).toLocaleTimeString('nl-NL', { hour:'2-digit', minute:'2-digit', timeZone:'Europe/Amsterdam' });
function zetModus(m) { modus = m; klokTijd = 0; for (const b of $('daglicht').children) b.setAttribute('aria-pressed', b.dataset.licht === m); if (rustig) ritme(99); }
function ritme(dt) { klokTijd -= dt; if (klokTijd < 0) { klokTijd = 5; ritme.doel = stand(); } const d = ritme.doel, wilD = modus === 'nu' ? d.donker : modus === 'nacht' ? 1 : 0, wilL = modus === 'nu' ? d.lamp : modus === 'nacht' ? 1 : 0; if (donker === wilD && lamp === wilL) return;
  avondkant = modus === 'nu' ? d.avond : modus === 'nacht'; const v = dt/7; donker += Math.max(-v, Math.min(v, wilD-donker)); if (wilL || donker < .12) lamp += Math.max(-dt/1.2, Math.min(dt/1.2, wilL-lamp)); licht_(); }
$('daglicht').innerHTML = [['nu', 'Nu'], ['dag', 'Dag'], ['nacht', 'Nacht']].map(([k, n]) => `<button data-licht="${k}">${n}</button>`).join('');
$('daglicht').onclick = e => { const b = e.target.closest('[data-licht]'); if (!b) return; zetModus(b.dataset.licht); if (open || reis || totaal) return; const { op, onder, avond } = stand(); zeg(modus === 'nu' ? (avond && Date.now() > onder ? `De zon komt morgen rond ${uur(op)} weer op.` : `De zon gaat vandaag om ${uur(onder)} onder. De lampen gaan om ${uur(onder-30*MIN)} aan.`) : modus === 'nacht' ? 'De lampen gaan aan. Gezellig!' : 'Goedemorgen! Het licht is terug.'); };

// ---------- Bediening ----------
let terug = null, los = null, hoek = .42, hoogte = .6, afstand = 82, afst = rustig ? 82 : 125, schuif = [0, 0]; const kijk = new T.Vector3(1, 1.5, 3), toets = {}, wijs = new Map(); let gesleept = 0, knijp = 0, B = 1, H = 1;
let totaal = false; const bord = $('overzicht'), borduitleg = $('borduitleg');
overzicht = aan => { if (aan === totaal) return; totaal = aan; bord.setAttribute('aria-pressed', aan); borduitleg.textContent = aan ? 'Terug naar de reiger' : 'Toon het hele dorp'; if (aan) { sluit(); praat.textContent = ''; } };
// Seizoen en licht volgen vanzelf de datum en de tijd. De twee proefmenu's zijn verborgen: houd het bord een seconde ingedrukt om ze te tonen of te verbergen.
let houd = 0, gehouden = false; const bordvlak = bord.closest('header');
bordvlak.addEventListener('pointerdown', e => { gehouden = false; clearTimeout(houd); if (e.button) return; houd = setTimeout(() => { gehouden = true; const uit = !$('seizoen').hidden; $('seizoen').hidden = $('daglicht').hidden = uit; }, 900); });
for (const n of ['pointerup', 'pointerleave', 'pointercancel']) bordvlak.addEventListener(n, () => clearTimeout(houd));
bordvlak.addEventListener('contextmenu', e => e.preventDefault());
bord.onclick = () => { if (gehouden) { gehouden = false; return; } if (!reis) overzicht(!totaal); };
const zoom = f => { if (totaal) { if (f < 1) overzicht(false); return; } afstand = Math.max(20, Math.min(95, afstand*f)); }; $('dichter').onclick = () => zoom(.8); $('verder').onclick = () => zoom(1.25);
canvas.addEventListener('wheel', e => { if (INGEBED && !e.ctrlKey) return; e.preventDefault(); // op een pagina scrolt het wiel de pagina
  zoom(Math.exp(e.deltaY*.001)); }, { passive:false });
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); wijs.set(e.pointerId, [e.clientX, e.clientY]); if (wijs.size === 1) gesleept = 0; knijp = 0; });
canvas.addEventListener('pointermove', e => { const v = wijs.get(e.pointerId); if (!v) return; const dx = e.clientX-v[0], dy = e.clientY-v[1]; wijs.set(e.pointerId, [e.clientX, e.clientY]);
  if (wijs.size === 2) { const [a, b] = [...wijs.values()], d = Math.hypot(a[0]-b[0], a[1]-b[1]); if (knijp) zoom(knijp/d); knijp = d; gesleept = 99; return; }
  gesleept += Math.abs(dx)+Math.abs(dy); if (gesleept > 7) { terug = null; los = open; hoek -= dx*.005; hoogte = Math.max(.3, Math.min(1.2, hoogte+dy*.004)); } });
const straal = new T.Raycaster(), vlak = new T.Plane(new T.Vector3(0, 1, 0), 0);
canvas.addEventListener('pointercancel', e => wijs.delete(e.pointerId));
canvas.addEventListener('pointerup', e => { wijs.delete(e.pointerId); if (gesleept > 7 || wijs.size || reis) return;
  const vak = canvas.getBoundingClientRect(); straal.setFromCamera(new T.Vector2((e.clientX-vak.left)/B*2-1, 1-(e.clientY-vak.top)/H*2), cam); const raak = straal.intersectObjects(scene.children.filter(o => o.userData.plek), true)[0];
  if (raak) { let o = raak.object; while (!o.userData.plek) o = o.parent; return gaNaar(o.userData.plek); }
  const p = straal.ray.intersectPlane(vlak, new T.Vector3()); if (p) { sluit(); overzicht(false); doel = null; route = zoekPad(gids.position.x, gids.position.z, p.x, p.z); if (rustig && route.length) { const [x, z] = route.pop(); gids.position.set(x, 0, z); route = []; } } });
const TK = { ArrowUp:[0,-1], w:[0,-1], ArrowDown:[0,1], s:[0,1], ArrowLeft:[-1,0], a:[-1,0], ArrowRight:[1,0], d:[1,0] };
(INGEBED ? wortel : window).addEventListener('keydown', e => { if (e.key === 'Escape' && open) return $('dicht').click(); if (e.key === 'Escape' && totaal) return overzicht(false); if (TK[e.key] && !open && (!INGEBED || e.target === canvas) && !e.ctrlKey && !e.metaKey) { toets[e.key] = 1; e.preventDefault(); } });
addEventListener('keyup', e => delete toets[e.key]); addEventListener('blur', () => { for (const k in toets) delete toets[k]; });

// ---------- Treinreis ----------
var vertrek = b => { sluit(); reis = { t:0, v:0, uit:true, naar:b }; route = []; praat.textContent = ''; gids.visible = false; $('stoomtitel').textContent = b.naam; $('stoomzin').textContent = b.aan; $('openreis').href = SITE+b.pad; $('openreis').textContent = 'Bekijk de tijdlijn'; if (rustig) return aankomst(); $('jaar').textContent = new Date().getFullYear(); $('jaar').hidden = false; $('overslaan').hidden = false; $('overslaan').focus({ preventScroll:true }); };
$('overslaan').onclick = () => { if (reis && reis.uit && !reis.klaar) aankomst(); };
function aankomst() { $('overslaan').hidden = $('jaar').hidden = true; stoomvlak.classList.add('aan'); stoomvlak.inert = false; reis.klaar = true; $('openreis').focus({ preventScroll:true }); if (EIGEN) setTimeout(() => location.assign($('openreis').href), rustig ? 0 : 700); }
addEventListener('pageshow', e => { if (e.persisted && reis && reis.klaar) $('terugreis').click(); }); // terug via de browserknop
$('terugreis').onclick = () => { stoomvlak.classList.remove('aan'); stoomvlak.inert = true; reis = { t:0, uit:false }; trein.position.x = HALTE-75; kijk.x = HALTE-75; if (rustig) thuis(); };
function thuis() { trein.position.x = HALTE; reis = null; gids.visible = true; gids.position.set(0, 0, 20.4); kijk.set(0, 1.5, 20); huidig = 'station'; zeg('Welkom terug in het heden!'); canvas.focus({ preventScroll:true }); }

function maat() { B = doos.clientWidth || 1; H = doos.clientHeight || 1; r.setSize(B, H, false); cam.aspect = B/H; cam.updateProjectionMatrix(); }
const maatKijker = new ResizeObserver(maat); maatKijker.observe(doos); maat();
const v3 = new T.Vector3(), lab = PLEKKEN.map(p => [$('labels').querySelector(`[data-plek=${p.id}]`), p]); let fase = 0;
function zet(el, x, y, z) { v3.set(x, y, z).project(cam); let X = (v3.x+1)/2*B; const Y = (1-v3.y)/2*H, rand = el !== praat && Math.abs(X-B/2) > B/2-45, ok = v3.z < 1 && (el === praat ? X > 0 && X < B : true) && Y > 40 && Y < H-85 && !(Y < 125 && (X < 270 || X > B-115)) && !(Y < 228 && X < (Y < 175 ? 400 : 260)); el.style.visibility = ok ? 'visible' : 'hidden'; if (el !== praat) { const n = B < 700 ? el.dataset.kort : el.dataset.naam, t = !rand ? n : X < B/2 ? '\u2039 '+n : n+' \u203a'; if (el.textContent !== t) el.textContent = t; }
  if (ok) { const h = el.offsetWidth/2+10; X = Math.max(h, Math.min(B-h, X)); } if (ok) el.style.transform = `translate(${X}px,${Y}px) translate(-50%,-100%)`; }

// ---------- Elke beeldstap ----------
function stap(dt, teken = true) {
  const t = stap.t = (stap.t || 0)+dt; if (!rustig) { for (const w of waaiers) w.rotation.z -= dt*7; }
  koeien.forEach((k, i) => k.rotation.z = rustig ? 0 : -.35+.35*Math.sin(t*.5+i*2));
  if (lichtA && !rustig) { lichtA.material.color.setScalar(.8+.2*Math.sin(t*2.2)); lichtB.material.color.setScalar(.8-.2*Math.sin(t*2.2)); }
  ritme(dt);
  if (menging < 1) meng(Math.min(1, menging+dt/1.3)); dwarrel(dt);
  // lopen
  const p = gids.position; let dx = 0, dz = 0, loopt = false;
  for (const k in toets) { dx += TK[k][0]; dz += TK[k][1]; }
  if (!reis && (dx || dz)) { overzicht(false); route = []; doel = null; markeer(null); const c = Math.cos(hoek), s = Math.sin(hoek); [dx, dz] = [dx*c+dz*s, -dx*s+dz*c]; }
  else if (!reis && route.length) { dx = route[0][0]-p.x; dz = route[0][1]-p.z; if (Math.hypot(dx, dz) < .04) { route.shift(); dx = dz = 0; if (!route.length && doel) { const d = doel; doel = null; toon(d); } } }
  const l = Math.hypot(dx, dz);
  if (l > .01) { loopt = true; const v = Math.min(dt*8.5, route.length ? l : 9), nx = p.x+dx/l*v, nz = p.z+dz/l*v;
    if (route.length || isVrij(nx, nz)) { p.x = nx; p.z = nz; } else if (isVrij(nx, p.z)) p.x = nx; else if (isVrij(p.x, nz)) p.z = nz; else loopt = false;
    let da = Math.atan2(dx, dz)-gids.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); gids.rotation.y += da*Math.min(1, dt*9); }
  else if (!reis) { let da = (open ? .9 : hoek)-gids.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); gids.rotation.y += da*Math.min(1, dt*3); }
  p.y += ((p.z > 21.7 ? .4 : .08)-p.y)*Math.min(1, dt*12);
  fase += dt*(loopt ? 10 : 0); const zw = loopt ? Math.sin(fase)*.65 : 0; poten[0].rotation.x += (zw-poten[0].rotation.x)*.5; poten[1].rotation.x += (-zw-poten[1].rotation.x)*.5;
  lijf.position.y = loopt ? Math.abs(Math.sin(fase))*.12 : rustig ? 0 : Math.sin(t*1.7)*.03; kop.rotation.y = loopt || rustig ? 0 : Math.sin(t*.8)*.4; kop.position.z = .75+(loopt ? Math.sin(fase*2)*.08 : 0);
  // trein
  if (reis && !reis.klaar) { reis.t += dt; const x0 = trein.position.x;
    if (reis.uit) { trein.position.x = HALTE+Math.max(0, reis.t-.8)**2*2.1; const nu = new Date().getFullYear(), deel_ = Math.min(1, Math.max(0, (reis.t-1)/4.6)); $('jaar').textContent = Math.round(nu-(nu-1991)*deel_); if (reis.t > 6.2) aankomst(); }
    else { const k = Math.min(1, reis.t/5); trein.position.x = HALTE-75*(1-k)**2; if (k === 1) thuis(); }
    for (const [w, s] of wielen) w.rotation.y -= (trein.position.x-x0)/s; }
  if (!rustig) { pt -= dt; if (pt < 0) { pt = reis ? .11 : .7; puf(trein.position.x+5.3, 4, 25.7, reis ? 1.5 : .8); if (!reis) puf(-15.4, 6.6, 12.2, .55); } }
  for (const o of wolken) { const u = o.userData; u.t += dt; o.visible = u.t < 2.8; o.position.y += dt*1.5; o.position.x += dt*.35; o.scale.setScalar((.6+u.t*.8)*(u.s || 1)); o.material.opacity = Math.max(0, .8-u.t*.29); }
  // camera
  const wil = open && open.hoek != null && los !== open ? open.hoek : null; if (!open) los = null;
  if (wil != null) { terug ??= hoek; hoek += Math.atan2(Math.sin(wil-hoek), Math.cos(wil-hoek))*Math.min(1, dt*2.4); }
  else if (terug != null && !(open && los === open)) { const v = Math.atan2(Math.sin(terug-hoek), Math.cos(terug-hoek)); hoek += v*Math.min(1, dt*2.4); if (Math.abs(v) < .01) terug = null; }
  const staand = B < 700, tg = Math.tan(17*Math.PI/180), d = totaal ? Math.min(245, Math.max(41/(tg*B/H), 116)) : (open ? 30 : reis ? 40 : afstand)*(staand ? 1.3 : 1); afst += (d-afst)*Math.min(1, dt*2.2);
  if (totaal) v3.set(-6.5, 1, -4); else if (reis) v3.set(trein.position.x+1, 2, 24); else if (open) v3.set(...open.kijk); else v3.set(p.x-Math.max(0, afstand-40)*.24, 1.6, p.z-1-Math.max(0, afstand-40)*.44); kijk.lerp(v3, Math.min(1, dt*(reis ? 6 : 3.2)));
  cam.position.set(kijk.x+Math.sin(hoek)*Math.cos(hoogte)*afst, kijk.y+Math.sin(hoogte)*afst, kijk.z+Math.cos(hoek)*Math.cos(hoogte)*afst); cam.lookAt(kijk);
  const sx = open && !staand ? Math.min(B*.42, 460)/2 : 0, sy = open && staand ? H*.26 : 0; schuif[0] += (sx-schuif[0])*Math.min(1, dt*4); schuif[1] += (sy-schuif[1])*Math.min(1, dt*4); cam.setViewOffset(B, H, schuif[0], schuif[1], B, H); cam.updateMatrixWorld();
  scene.fog.near = afst*1.15; scene.fog.far = afst*1.15+100;
  zon.target.position.copy(kijk); zon.position.copy(kijk).add(zonRicht);
  for (const [el, q] of lab) if (reis || open) el.style.visibility = 'hidden'; else zet(el, ...q.bord);
  if (zegTijd > 0 && (zegTijd -= dt) <= 0) praat.textContent = ''; if (praat.textContent && !reis) zet(praat, p.x, p.y+4.6, p.z);
  if (teken) r.render(scene, cam);
}
for (const k of kroon) k.nu.copy(k.kleuren[seizoen]); { const d = ritme.doel = stand(); donker = d.donker; lamp = d.lamp; avondkant = d.avond; klokTijd = 5; } zetModus('nu'); zetSeizoen(seizoen, true); $('laden').remove();
// op een pagina begint het dorp in hetzelfde beeld als de afbeelding die er al stond
if (INGEBED) { afst = afstand*(B < 700 ? 1.3 : 1); kijk.set(gids.position.x-(afstand-40)*.24, 1.6, gids.position.z-1-(afstand-40)*.44); }
 zeg(`${isKerst ? kerstWens : 'Moi!'} Tik op een bord of huis, dan loop ik met je mee.`); zegTijd = 9; stap(.016);
// buiten beeld staat het dorp stil: dat spaart de accu
let inBeeld = true, gemeld = false; new IntersectionObserver(l => { inBeeld = l[l.length-1].isIntersecting; }).observe(gast);
window.dorp = { stand, zonTijden, zetModus, isKerst, zetSeizoen, isVrij, gids, gaNaar, vertrek, stap, lus:true };
r.setAnimationLoop(() => { const dt = Math.min(klok.getDelta(), .05); if (!window.dorp.lus || !inBeeld) return; stap(dt); if (!gemeld) { gemeld = true; gast.dispatchEvent(new CustomEvent('webwijk-klaar', { bubbles:true })); } });
}
}
})();

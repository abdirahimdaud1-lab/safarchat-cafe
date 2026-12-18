/* Product illustrations drawn as SVG: brand paper cups, iced cups, frappés, smoothies, bottles, pastries, cakes and sandwiches. */
'use strict';

let artN = 0;
const xl = y => 30 + 6 * (y - 24) / 68;
const trap = (y1, y2, i = 0) => { const a = xl(y1) + i, b = xl(y2) + i; return `${a},${y1} ${100 - a},${y1} ${100 - b},${y2} ${b},${y2}`; };
/* Hot paper cups from the brand showcase: plain cup, white lid, free-standing camel head (no circle).
   Keys match the art codes stored with each product (e.g. 'hot:green'). */
const CUPS = {
  green:{ body:'#0C361F', logo:'#F5F0E6' },                      // dark green cup · off-white logo
  brown:{ body:'#3A2318', logo:'#D9C4A0' },                      // dark brown cup · beige logo
  sand:{ body:'#E2D3B5', logo:'#0C361F' },                       // beige cup · dark green logo
  milk:{ body:'#FBFAF7', logo:'#0C361F', edge:true },            // white cup · dark green logo
  clay:{ body:'#FBFAF7', logo:'#3A2318', edge:true },            // white cup · dark brown logo
  gold:{ body:'#FBFAF7', logo:'#0C361F', edge:true, band:'#C9AE7E' } // banded cup · beige bands
};
/* Camel head at (x, y) with width w; dark green or off-white depending on what's behind it. */
const camelMark = (x, y, w, color) => `<use href="#camel" x="${x}" y="${y}" width="${w}" height="${(w * 348 / 398).toFixed(2)}" color="${color}"/>`;
const isDark = hex => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) < 140; };
const markOn = hex => isDark(hex) ? '#F5F0E6' : '#0C361F';
const PLATE = '<ellipse cx="50" cy="82" rx="45" ry="11" fill="#fff" stroke="#E6DAC6"/><ellipse cx="50" cy="81" rx="33" ry="7" fill="#F5F0E6"/>';
const SHADOW = '<ellipse cx="50" cy="94" rx="22" ry="3" fill="#3A2318" opacity=".12"/>';

function artHot(c){
  const k = CUPS[c] || CUPS.green;
  const edge = k.edge ? 'stroke="#E2DCD1" stroke-width=".8"' : '';
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${SHADOW}
  <g class="steam" fill="none" stroke="#B9A88F" stroke-width="2" stroke-linecap="round"><path d="M42 10c-3-3 3-5 0-9"/><path d="M50 10c-3-3 3-5 0-9"/><path d="M58 10c-3-3 3-5 0-9"/></g>
  <path d="M27 27 L73 27 L66.5 92 L33.5 92 Z" fill="${k.body}" ${edge}/>
  ${k.band ? `<path d="M27 27 L73 27 L72.6 31 L27.4 31Z" fill="${k.band}"/><path d="M33.1 86 L66.9 86 L66.5 92 L33.5 92Z" fill="${k.band}"/>` : ''}
  <path d="M33.5 89.5 L66.5 89.5 L66.5 92 L33.5 92Z" fill="#000" opacity=".06"/>
  <path d="M27 27 L34 27 L37.5 92 L33.5 92Z" fill="#000" opacity=".08"/>
  <path d="M58 27 L64 27 L61 92 L57 92Z" fill="#fff" opacity=".08"/>
  <path d="M73 27 L66 27 L62.8 92 L66.5 92Z" fill="#000" opacity=".1"/>
  <rect x="25" y="26.5" width="50" height="2.4" rx="1.2" fill="#E6E0D5"/>
  <rect x="23.5" y="20.5" width="53" height="7.5" rx="3.75" fill="#FFFFFF" stroke="#D9D2C5" stroke-width=".8"/>
  <path d="M28.5 20.8 L30.8 13.2 Q31.3 11.6 33.2 11.6 L66.8 11.6 Q68.7 11.6 69.2 13.2 L71.5 20.8Z" fill="#FFFFFF" stroke="#D9D2C5" stroke-width=".8"/>
  <path d="M30.2 17.6 H69.8" stroke="#ECE6DC" stroke-width="1.1"/>
  <rect x="55.5" y="13.4" width="9" height="2.4" rx="1.2" fill="#D3CBBE"/>
  ${camelMark(36, 43, 28, k.logo)}</svg>`;
}
function artIced(b, t, ice = true){
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${SHADOW}
  <polygon points="${trap(34,91,1.6)}" fill="${t}"/>
  <polygon points="${trap(60,91,1.6)}" fill="${b}"/>
  <path d="M${xl(60)+1.6} 60 Q50 54 ${100-xl(60)-1.6} 60" fill="${b}" opacity=".55"/>
  ${ice ? '<g fill="#fff" opacity=".5" stroke="#fff" stroke-opacity=".8"><rect x="37" y="37" width="11" height="11" rx="2.5" transform="rotate(-14 42 42)"/><rect x="51" y="41" width="11" height="11" rx="2.5" transform="rotate(10 56 46)"/><rect x="42" y="50" width="10" height="10" rx="2.5" transform="rotate(24 47 55)"/></g>' : ''}
  <rect x="55" y="1" width="4.5" height="46" rx="2.2" fill="#0C361F" transform="rotate(11 57 24)"/>
  <polygon points="${trap(24,92)}" fill="#fff" fill-opacity=".16" stroke="#3A2318" stroke-opacity=".22" stroke-width="1.2"/>
  <polygon points="33,28 36.5,28 39.5,88 36.5,88" fill="#fff" opacity=".35"/>
  <rect x="25.5" y="19" width="49" height="7" rx="3.5" fill="#fff" stroke="#D9D2C5" stroke-width=".8"/>
  ${camelMark(40.5, 64, 19, markOn(b))}</svg>`;
}
function artFrappe(c, d){
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${SHADOW}
  <polygon points="${trap(36,91,1.6)}" fill="${c}"/>
  <path d="M38 48 q4 4 8 0 t8 0 t8 0" stroke="${d}" stroke-width="2" fill="none" opacity=".6"/>
  <path d="M38 62 q4 4 8 0 t8 0 t8 0" stroke="${d}" stroke-width="2" fill="none" opacity=".45"/>
  <rect x="53" y="0" width="6" height="44" rx="3" fill="#0C361F" transform="rotate(9 56 22)"/>
  <g fill="#FFFBF2" stroke="#EADCC2" stroke-width=".8"><circle cx="38" cy="31" r="8"/><circle cx="62" cy="31" r="8"/><circle cx="50" cy="27" r="10"/><circle cx="44" cy="22" r="6.5"/><circle cx="56" cy="21" r="6"/></g>
  <path d="M38 24 l6 6 l5 -9 l5 9 l6 -7" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M27 34 Q50 4 73 34" fill="#fff" fill-opacity=".22" stroke="#3A2318" stroke-opacity=".18" stroke-width="1"/>
  <polygon points="${trap(34,92)}" fill="#fff" fill-opacity=".14" stroke="#3A2318" stroke-opacity=".22" stroke-width="1.2"/>
  <polygon points="33,38 36.5,38 39.5,88 36.5,88" fill="#fff" opacity=".3"/>
  ${camelMark(40.5, 65, 19, markOn(c))}</svg>`;
}
function artSmoothie(c, f){
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${SHADOW}
  <polygon points="${trap(30,91,1.6)}" fill="${c}"/>
  <path d="M33 40 Q50 36 67 40" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/>
  <rect x="44" y="2" width="5" height="44" rx="2.5" fill="#B8862F" transform="rotate(-10 46 24)"/>
  <polygon points="${trap(24,92)}" fill="#fff" fill-opacity=".14" stroke="#3A2318" stroke-opacity=".22" stroke-width="1.2"/>
  <polygon points="33,30 36.5,30 39.5,88 36.5,88" fill="#fff" opacity=".3"/>
  <circle cx="70" cy="25" r="10" fill="${f}"/><circle cx="70" cy="25" r="7" fill="#fff" opacity=".35"/><path d="M70 18v14M63 25h14M65 20l10 10M75 20 65 30" stroke="${f}" stroke-width=".8"/>
  ${camelMark(40.5, 64, 19, markOn(c))}</svg>`;
}
const BOTTLES = {
  w300:{liq:'#D6ECF7',cap:'#2A6FB0',lab:'#fff',txt:'300ml',tc:'#2A6FB0',short:1},
  dasani:{liq:'#D6ECF7',cap:'#1F4FA0',lab:'#1F4FA0',txt:'DASANI',tc:'#fff'},
  w350:{liq:'#D6ECF7',cap:'#2A8FC7',lab:'#E8F4FB',txt:'350ml',tc:'#1F5F8A'},
  sprite:{liq:'#C4E6B0',cap:'#0B7A3A',lab:'#0B7A3A',txt:'Sprite',tc:'#F6E04B'},
  fanta:{liq:'#F39A1F',cap:'#1D4AA0',lab:'#1D4AA0',txt:'Fanta',tc:'#F7B23B'},
  spark:{liq:'#E3F1F6',cap:'#7A8C99',lab:'#0C361F',txt:'Sparkling',tc:'#F5F0E6'},
  oj:{liq:'#F6A623',cap:'#0C361F',lab:'#F5F0E6',txt:'Fresh OJ',tc:'#0C361F'}
};
function artBottle(k){
  if (k === 'cola') return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${SHADOW}
    <rect x="33" y="16" width="34" height="76" rx="6" fill="#C8102E"/><ellipse cx="50" cy="17" rx="17" ry="4" fill="#C9CDD2"/><ellipse cx="50" cy="17" rx="12" ry="2.5" fill="#A9AEB4"/>
    <rect x="33" y="84" width="34" height="5" fill="#A00D25"/><rect x="36" y="22" width="5" height="60" rx="2.5" fill="#fff" opacity=".2"/>
    <text x="50" y="57" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="11" fill="#fff">Cola</text>
    <path d="M36 64 Q50 58 64 66" stroke="#fff" stroke-width="1.6" fill="none"/></svg>`;
  const b = BOTTLES[k] || BOTTLES.w300, top = b.short ? 22 : 8;
  const fs = b.txt.length > 7 ? 6.5 : 8;
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${SHADOW}
  <path d="M44 ${top+8} h12 v6 q0 4 7 9 q4 4 4 10 v${84-top-33} q0 6 -6 6 h-22 q-6 0 -6 -6 v-${84-top-33} q0 -6 4 -10 q7 -5 7 -9z" fill="${b.liq}" fill-opacity=".85" stroke="#3A2318" stroke-opacity=".2"/>
  <rect x="43" y="${top}" width="14" height="9" rx="2" fill="${b.cap}"/>
  <rect x="33" y="52" width="34" height="20" fill="${b.lab}" stroke="#3A2318" stroke-opacity=".08"/>
  <text x="50" y="${64.5}" text-anchor="middle" font-family="Jost,sans-serif" font-weight="700" font-size="${fs}" letter-spacing=".5" fill="${b.tc}">${b.txt}</text>
  <rect x="36" y="${top+30}" width="4" height="40" rx="2" fill="#fff" opacity=".45"/></svg>`;
}
/* Food drawings, made for the two-tone stamp tiles: M = body tone, K = dark accents, white = gaps. */
function artFood(k){
  const M = '#C9A070', K = '#3A2A1A', W = '#FFFFFF';
  let g = '';
  switch(k){
    case 'croissant': case 'eggcroissant':
      g = `${k === 'eggcroissant' ? `<ellipse cx="50" cy="63" rx="30" ry="6" fill="${K}"/>` : ''}
      <g fill="${M}" stroke="${W}" stroke-width="2.4" stroke-linejoin="round">
        <ellipse cx="19" cy="66" rx="9" ry="5.5" transform="rotate(38 19 66)"/><ellipse cx="81" cy="66" rx="9" ry="5.5" transform="rotate(-38 81 66)"/>
        <ellipse cx="31" cy="57" rx="11.5" ry="9" transform="rotate(30 31 57)"/><ellipse cx="69" cy="57" rx="11.5" ry="9" transform="rotate(-30 69 57)"/>
        <ellipse cx="50" cy="52" rx="14" ry="14"/></g>`; break;
    case 'painchoc':
      g = `<rect x="17" y="58" width="8" height="10" rx="2" fill="${K}"/><rect x="75" y="58" width="8" height="10" rx="2" fill="${K}"/>
      <rect x="21" y="48" width="58" height="30" rx="12" fill="${M}"/><path d="M35 49v28M50 48v30M65 49v28" stroke="${W}" stroke-width="2.4"/>`; break;
    case 'malawax':
      g = `<g fill="${M}" stroke="${W}" stroke-width="2.4"><ellipse cx="50" cy="72" rx="34" ry="9"/><ellipse cx="50" cy="64" rx="33" ry="9"/><ellipse cx="50" cy="56" rx="32" ry="9"/><ellipse cx="50" cy="48" rx="31" ry="9"/></g>
      <path d="M30 47 Q50 38 70 47 Q68 52 64 51 L63 60 Q61 63 59 60 L58 52 Q46 55 40 52 L39 58 Q37 61 35 58 L34 51 Q31 51 30 47Z" fill="${K}"/>`; break;
    case 'sambuusa':
      g = `<g fill="${M}" stroke="${W}" stroke-width="2.6" stroke-linejoin="round"><polygon points="12,78 42,78 27,48"/><polygon points="58,78 88,78 73,48"/><polygon points="32,82 68,82 50,40"/></g>
      <path d="M50 46 L44 78M50 46 L56 78" stroke="${W}" stroke-width="1.6"/>`; break;
    case 'kackac':
      g = `<g fill="${M}" stroke="${W}" stroke-width="2.4"><rect x="20" y="56" width="22" height="20" rx="6" transform="rotate(-12 31 66)"/><rect x="58" y="56" width="22" height="20" rx="6" transform="rotate(14 69 66)"/><rect x="38" y="46" width="24" height="22" rx="7"/><rect x="39" y="63" width="22" height="18" rx="6" transform="rotate(6 50 72)"/></g>
      <g fill="${W}"><circle cx="45" cy="54" r="1.4"/><circle cx="54" cy="58" r="1.4"/><circle cx="28" cy="63" r="1.4"/><circle cx="70" cy="62" r="1.4"/><circle cx="48" cy="73" r="1.4"/></g>`; break;
    case 'roll':
      g = `<circle cx="50" cy="60" r="27" fill="${M}"/><path d="M50 60 m-3 0 a3 3 0 1 1 6 0 a8 8 0 1 1 -16 0 a13 13 0 1 1 26 0 a18 18 0 1 1 -36 0" stroke="${W}" stroke-width="3" fill="none"/>
      <path d="M28 49 Q38 42 45 50 Q52 57 60 48 Q67 41 73 50" stroke="${K}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`; break;
    case 'muffin':
      g = `<polygon points="30,62 70,62 64,86 36,86" fill="${K}"/><path d="M37 63l2 23M44 63l1 23M50 63v23M56 63l-1 23M63 63l-2 23" stroke="${W}" stroke-width="1.6"/>
      <path d="M25 64 Q25 34 50 34 Q75 34 75 64Z" fill="${M}" stroke="${W}" stroke-width="2.4"/><g fill="${K}"><ellipse cx="41" cy="48" rx="3.4" ry="2.4"/><ellipse cx="57" cy="44" rx="3.4" ry="2.4"/><ellipse cx="62" cy="55" rx="3.4" ry="2.4"/><ellipse cx="47" cy="57" rx="3.4" ry="2.4"/></g>`; break;
    case 'xalwo':
      g = `<g fill="${K}" stroke="${W}" stroke-width="2.4"><rect x="22" y="55" width="22" height="22" rx="4" transform="rotate(45 33 66)"/><rect x="56" y="55" width="22" height="22" rx="4" transform="rotate(45 67 66)"/><rect x="39" y="44" width="22" height="22" rx="4" transform="rotate(45 50 55)"/></g>
      <g fill="${M}"><circle cx="50" cy="55" r="2"/><circle cx="33" cy="66" r="2"/><circle cx="67" cy="66" r="2"/></g>`; break;
    case 'bun':
      g = `<circle cx="50" cy="60" r="26" fill="${M}"/><path d="M30 54 Q50 34 70 54 M27 65 Q50 47 73 65 M34 77 Q50 61 66 77" stroke="${W}" stroke-width="3" fill="none"/>
      <g fill="${K}"><circle cx="43" cy="49" r="2"/><circle cx="57" cy="52" r="2"/><circle cx="47" cy="61" r="2"/><circle cx="59" cy="65" r="2"/><circle cx="39" cy="69" r="2"/></g>`; break;
    case 'wrap': case 'wrap2':
      g = `<rect x="12" y="40" width="52" height="28" rx="14" fill="${M}" stroke="${W}" stroke-width="2.4" transform="rotate(-10 38 54)"/>
      <rect x="30" y="56" width="50" height="28" rx="14" fill="${M}" stroke="${W}" stroke-width="2.4"/>
      <ellipse cx="78" cy="70" rx="10" ry="14" fill="${W}" stroke="${M}" stroke-width="3"/>
      <g fill="${K}"><circle cx="76" cy="64" r="3.4"/><circle cx="81" cy="71" r="3.2"/></g><circle cx="75" cy="76" r="3" fill="${M}"/>`; break;
    case 'sand': case 'sand2': case 'sand3': {
      const id = 'cl' + (++artN);
      g = `<polygon points="46,80 88,80 74,40" fill="${M}" stroke="${W}" stroke-width="2.4" stroke-linejoin="round"/>
      <defs><clipPath id="${id}"><polygon points="12,80 58,80 35,32"/></clipPath></defs>
      <g clip-path="url(#${id})"><rect x="0" y="20" width="70" height="70" fill="${M}"/>
        <rect x="0" y="52" width="70" height="2" fill="${W}"/><rect x="0" y="54" width="70" height="5" fill="${K}"/><rect x="0" y="59" width="70" height="2" fill="${W}"/>
        <rect x="0" y="61" width="70" height="4" fill="${M}"/><rect x="0" y="65" width="70" height="2" fill="${W}"/><rect x="0" y="67" width="70" height="4" fill="${K}"/><rect x="0" y="71" width="70" height="2" fill="${W}"/></g>
      <polygon points="12,80 58,80 35,32" fill="none" stroke="${W}" stroke-width="2.4" stroke-linejoin="round"/>`; break; }
  }
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${PLATE}${g}</svg>`;
}
function artCake(s, c, t){
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${PLATE}
  <polygon points="22,52 78,52 64,36" fill="${t}"/>
  <rect x="22" y="52" width="56" height="28" fill="${s}"/>
  <rect x="22" y="52" width="56" height="4" fill="${t}"/>
  <rect x="22" y="62" width="56" height="4" fill="${c}"/>
  <rect x="22" y="71" width="56" height="3.5" fill="${c}"/>
  <path d="M22 52 L64 36 L78 52" fill="none" stroke="#3A2318" stroke-opacity=".12"/>
  <circle cx="58" cy="40" r="5" fill="#fff" stroke="#E6DAC6"/><circle cx="58" cy="35.5" r="3.2" fill="#B3263E"/>
  <rect x="22" y="52" width="56" height="28" fill="none" stroke="#3A2318" stroke-opacity=".12"/></svg>`;
}
/* One-colour "stamp" tiles for food and bottled drinks, in the brand palette (like the one-colour
   stamp in the brand guide). The drawing is turned into two tones by the SVG filters in index.html. */
const TILE = {
  pastry:{ bg:'#E2D3B5', ink:'#0C361F' }, cakes:{ bg:'#3A2318', ink:'#E2D3B5' },
  sandwiches:{ bg:'#0C361F', ink:'#F5F0E6' }, bottled:{ bg:'#EFE7D8', ink:'#3A2318' }
};
function tile(kind, drawing){
  const t = TILE[kind];
  const body = drawing.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(PLATE, '');
  return `<svg class="art tile" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${t.bg}"/>
  <g ${kind === 'bottled' ? '' : `filter="url(#duo-${kind})"`} transform="translate(5 1) scale(.9)">${body}</g>
  <use href="#camel" x="72" y="76" width="22" height="19.3" color="${t.ink}" opacity=".18"/></svg>`;
}
const SANDWICH_SHAPES = ['wrap','wrap2','sand','sand2','sand3','eggcroissant'];
/* Picture for a product (or a bare art code): its real photo if there is one, else the branded cup
   photo for its art code, else a drawing. */
function art(x){
  const p = x && typeof x === 'object' ? x : null, spec = p ? p.art : x;
  if (p && typeof COLD_CUPS !== 'undefined' && COLD_CUPS.has(p.id)) return `<img class="art cold" src="assets/cold/${p.id}.webp" alt="" loading="lazy" decoding="async">`;
  if (p && typeof PRODUCT_PHOTOS !== 'undefined' && PRODUCT_PHOTOS.has(p.id)) return `<img class="art photo" src="assets/photos/${p.id}.jpg" alt="" loading="lazy" decoding="async">`;
  if (typeof PHOTOS !== 'undefined' && PHOTOS[spec]) return `<img class="art photo" src="assets/cups/${PHOTOS[spec]}" alt="" loading="lazy" decoding="async">`;
  const [t, a, b] = spec.split(':');
  if (t === 'hot') return artHot(a);
  if (t === 'iced') return artIced(a, b);
  if (t === 'frappe') return artFrappe(a, b);
  if (t === 'smoothie') return artSmoothie(a, b);
  if (t === 'bottle') return tile('bottled', artBottle(a));
  if (t === 'can') return tile('bottled', artBottle('cola'));
  if (t === 'food') return tile(SANDWICH_SHAPES.includes(a) ? 'sandwiches' : 'pastry', artFood(a));
  if (t === 'cake') { const p = spec.split(':'); return tile('cakes', artCake(p[1], p[2], p[3])); }
  return '';
}

/* SafarChat packaging cut-outs (transparent HD WebP, from the Packaging Collection PDF).
   pk('bag-m') → <img src="assets/pack/bag-m.webp">. Full list in assets/pack/. */
const PACK_MODE = { store:'bag-m', car:'carrier', delivery:'wrap-carrier' };
const PACK_SUB = { hotcoffee:'cup-m', hottea:'sticker-cup', icedcoffee:'cold:ic2', icedtea:'cold:it3', matcha:'cold:mt3', refreshers:'cold:rf1', frappes:'cold:fr1', smoothies:'cold:sm2', bottled:'bags', pastry:'sweet-bags', cakes:'cake-box', sandwiches:'sandwich-bags' };
/* What each drink is served in (product sheet "Served in"). */
const PACK_DRINK = {
  hot:['sleeve-cup', 'Our double-wall cup', 'with a kraft sleeve, lid and a birch stirrer', 'lid-green'],
  cold:['iced-m', 'Our clear SafarChat cup', 'with a dome or flat lid and a paper straw', 'straws'],
  bottle:['bags', 'Chilled, in our kraft bag', 'with a SafarChat napkin', 'napkins']
};
/* Gift bundles and boxes: pick the packaging they go out in. */
function giftPack(name, sub){
  const n = name.toLowerCase();
  if (/cake|slice|basbousa|sweet table|birthday box/.test(n)) return 'cake-boxes';
  if (/bean|coffee lover|hamper|golden|dates|journey/.test(n)) return 'coffee-bags';
  if (/frapp|party|round|team|\(4\)|\(5\)|for four|for two/.test(n)) return 'wrap-carrier';
  if (/sambuusa|malawax|pastr|treat|break/.test(n)) return 'pastry-box';
  if (/spice|xalwo|kit/.test(n)) return 'bags';
  return sub === 'boxes' ? 'bags' : 'carrier';
}
const PACK_FOOD = { pastry:['sweet-bags','Our kraft sweet bag', 'pastry-box', 'or a pastry box for 3+'], cakes:['cake-box','Our window cake box', 'cutlery', 'with a fork and napkin'], sandwiches:['sandwich-bags','Our greaseproof sandwich bag', 'cutlery', 'with napkins on the side'] };
function pk(name, cls = 'pk', alt = ''){
  const src = name.startsWith('cold:') ? `assets/cold/${name.slice(5)}.webp` : `assets/pack/${name}.webp`;
  return `<img class="${cls}" src="${src}" alt="${alt}" loading="lazy" decoding="async" draggable="false">`;
}

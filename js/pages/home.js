/* Home tab: greeting, Star balance with reward tiers, featured, ads slider, how-to-order, discover, "Made for You". */
'use strict';

const ADS = [
  { pid:'ic4', eye:'New arrival', title:'Saffron Iced Latte', sub:'Golden saffron, cold milk and a double shot.', bg:'linear-gradient(135deg,#B8862F,#8A6216)' },
  { pid:'mt3', eye:'New signature', title:'Camel Milk Matcha', sub:'Grassy matcha layered over cold camel milk.', bg:'linear-gradient(135deg,#1E5E3A,#0C361F)' },
  { pid:'fr5', eye:'Limited edition', title:'Cardamom Date Frappé', sub:'Medjool dates, cardamom and espresso, blended.', bg:'linear-gradient(135deg,#9A4A2C,#6B2F1A)' },
  { pid:'pa3', eye:'Breakfast', title:'Malawax & Shaah', sub:'Warm honey malawax with a cup of Shaah Cadays.', bg:'linear-gradient(135deg,#5C3D2C,#3A2318)' }
];
function starCardHTML(){
  const nt = nextTier(), prevT = [0,100,200,300,500,1000].filter(t => t <= S.stars).pop() || 0;
  const pct = Math.min(100, ((S.stars - prevT) / (nt - prevT)) * 100);
  const tiers = [
    [100,'Any handcrafted drink + pastry','e.g. Camel Milk Latte & Malawax'],
    [200,'Breakfast for two','2 drinks, 2 pastries'],
    [300,'A whole cake slice box','Any 6 cake slices'],
    [500,'Coffee lover gift box','Qaxwo beans 250g + SafarChat mug']
  ];
  return `<div class="stars-card">
    <div class="sc-row"><div><div class="eyebrow" style="color:var(--sand)">Star balance</div>
      <div class="sc-bal num" style="margin-top:8px">${I.star}<span>${S.stars}</span></div>
      <div class="sc-sub">Worth ${money(S.stars * STAR_USD)} · 100★ = $8.00</div></div>
      <button class="btn btn-milk btn-sm" data-act="tab" data-tab="rewards">Rewards</button></div>
    <div class="prog"><i style="width:${pct}%"></i></div>
    <div class="prog-l num"><span>${S.stars}★</span><span>${nt - S.stars}★ more for ${money(nt * STAR_USD)} off</span></div>
    <button class="tier-tog" data-act="tiers" aria-expanded="${ui.tiersOpen}">What can my Stars get? ${I.chevD}</button>
    <div class="tiers" ${ui.tiersOpen ? '' : 'hidden'}>
      ${tiers.map(([s, t, e]) => { const ok = S.stars >= s; return `<div class="tier ${ok?'ok':''}"><div class="tier-st num">${s}<small>STARS</small></div>
        <div><b>${t}</b><p>${e}</p><p>${ok ? '<span class="pill pill-gold">Available now</span>' : `<span class="pill pill-grey">${s - S.stars}★ more</span>`}</p></div>
        <div class="tier-v num">${money(s * STAR_USD)}<br><small style="font-weight:400;font-size:11px;color:var(--muted)">off</small></div></div>`; }).join('')}
    </div></div>`;
}
function R_home(){
  const el = $('#s-home'); const d = new Date();
  const last = S.orders[0];
  el.innerHTML = `<div class="gut">
    <div class="home-top">
      <div class="greet"><h1><span class="js-greet">${greeting(d)}</span>,<br>${esc(S.user.name.split(' ')[0] || 'friend')}</h1>
        <div class="loc">${I.pin}<span>${esc(place())}</span><span aria-hidden="true">·</span><span class="js-clock num">${d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})}</span></div></div>
      ${topBtns()}
    </div>
    ${starCardHTML()}

    <div class="sec"><div class="sec-hd"><h2>Featured</h2><button class="link" data-act="tab" data-tab="order">Full menu</button></div>
      <div class="hscroll">
        <button class="menu-card" data-act="tab" data-tab="order"><div><h3>MENU</h3><p class="serif" style="font-size:15px;color:var(--sand)">A Better Journey in Every Cup</p><p>${PRODUCTS.length} drinks &amp; bites</p></div>${pk('coffee-bags', 'mc-bags')}<span class="arrow">${I.arrowR}</span></button>
        ${FEATURED.map(id => { const p = PBY[id]; return `<button class="feat-card" data-act="prodOrder" data-id="${id}"><div class="fa">${art(p)}</div><div class="fb"><b>${esc(p.name)}</b><span class="num">${money(p.price)}</span></div></button>`; }).join('')}
      </div>
      <div class="svc">
        <button data-act="startMode" data-mode="store">${pk(PACK_MODE.store)}Store Pickup</button>
        <button data-act="startMode" data-mode="car">${pk(PACK_MODE.car)}Car Pickup</button>
        <button data-act="startMode" data-mode="delivery">${pk(PACK_MODE.delivery)}Nearby Delivery</button>
      </div>
    </div>

    ${last ? `<div class="sec"><div class="sec-hd"><h2>Order again</h2><button class="link" data-act="myOrders">My orders</button></div>
      <div class="reorder"><div class="ra">${art(PBY[last.lines[0][0]])}</div><div class="t"><b>${esc(last.items.map(i => i.name).join(', '))}</b><span>${fmtDate(last.t)} · ${money(last.total)}</span></div><button class="btn btn-green btn-sm" data-act="reorder" data-id="${last.id}">Reorder</button></div></div>` : ''}

    <div class="sec ads"><div class="ad-track" id="adTrack">
      ${ADS.map(a => `<div class="ad" style="background:${a.bg}"><div><div class="eyebrow">${a.eye}</div><h3>${a.title}</h3><p>${a.sub}</p><button class="btn btn-milk" data-act="prodOrder" data-id="${a.pid}">Order Now</button></div><div class="ad-art">${art(PBY[a.pid])}</div></div>`).join('')}
    </div><div class="ad-dots" id="adDots">${ADS.map((_, i) => `<i class="${i===0?'on':''}"></i>`).join('')}</div></div>

    <div class="sec"><div class="sec-hd"><h2>How to order</h2></div>
      <div class="steps">
        <div class="step"><span class="n">1</span><div class="si">${pk('cups')}</div><b>Place your order</b><p>Pick drinks &amp; bites in the app</p></div>
        <div class="step"><span class="n">2</span><div class="si">${pk('bags')}</div><b>Pick up your order</b><p>In store, at your car or delivered</p></div>
        <div class="step"><span class="n">3</span><div class="si">${pk('sleeve-cup')}</div><b>Enjoy it with pleasure</b><p>And collect Stars every time</p></div>
      </div></div>

    <div class="sec"><div class="discover">
      <div><div class="eyebrow">Discover</div><h3>Discover your new<span class="serif">Camel Milk Matcha</span></h3><p>Ceremonial matcha poured over cold, creamy camel milk. Light, earthy and very Somali.</p><button class="btn btn-green btn-sm" data-act="prodOrder" data-id="mt3">Try it · ${money(PBY.mt3.price)}</button></div>
      <div class="d-art">${art(PBY.mt3)}</div></div></div>
  </div>

  <div class="made">
    <img class="made-photo" src="assets/cups/trio-green.jpg" alt="SafarChat Café cups in large, medium and small" loading="lazy">
    <div class="gut"><h2>Made for You</h2><p class="serif" style="font-size:20px;color:var(--sand);margin-top:4px">A Better Journey in Every Cup</p>
    <div class="rule">MOGADISHU</div><p class="slogan">SafarChat Café · Somali Tea &amp; Coffee House</p></div>
  </div>`;
  setupAds();
}

let adTimer;
function setupAds(){
  const tr = $('#adTrack'); if (!tr) return;
  const dots = $$('#adDots i');
  const sync = () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); ui.adIdx = i; dots.forEach((d, k) => d.classList.toggle('on', k === i)); };
  tr.addEventListener('scroll', () => { clearTimeout(tr._s); tr._s = setTimeout(sync, 60); }, { passive:true });
  let paused = false;
  tr.addEventListener('touchstart', () => paused = true, { passive:true });
  tr.addEventListener('touchend', () => setTimeout(() => paused = false, 4000), { passive:true });
  clearInterval(adTimer);
  adTimer = setInterval(() => {
    if (paused || ui.tab !== 'home' || stack.length || !document.body.contains(tr)) return;
    const n = (ui.adIdx + 1) % ADS.length;
    tr.scrollTo({ left:n * tr.clientWidth, behavior:'smooth' });
  }, 4200);
}

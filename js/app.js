(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const P = window.VELO.products, BY = Object.fromEntries(P.map(p => [p.id, p]));
  const st = { q: '', cat: 'all', sort: 'def', shown: 24 };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => n.toLocaleString('en-US').replace(/,/g, ' ') + ' ' + t('cur');
  const svg = p => window.VELO.img(p.cat, p.hue);
  const src = p => p.photo || svg(p);
  const fb = p => p.photo ? ' data-fb="' + svg(p).replace(/"/g, '&quot;') + '"' : '';
  const sv = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const ld = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  // ---------- Toast & modal ----------
  let tt; function toast(m, err) { const e = $('#toast'); e.textContent = m; e.className = 'on' + (err ? ' err' : ''); clearTimeout(tt); tt = setTimeout(() => { e.className = ''; }, 3200); }
  const M = $('#modal'), MB = $('#mbody'); let view = null;
  function show(fn, wide) { view = fn; MB.innerHTML = fn(); $('.box', M).classList.toggle('wide', !!wide); M.classList.add('on'); document.body.style.overflow = 'hidden'; }
  function close() { view = null; M.classList.remove('on'); MB.innerHTML = ''; document.body.style.overflow = ''; }
  function refresh() { if (view) MB.innerHTML = view(); }

  // ---------- Cards ----------
  function card(p) {
    return '<article class="card"><div class="imgw">' + (p.disc ? '<span class="badge">-' + p.disc + '%</span>' : '') + (p.isNew ? '<span class="badge nw">NEW</span>' : '') +
      '<img loading="lazy" src="' + src(p) + '"' + fb(p) + ' alt="' + esc(p.name) + '" width="400" height="260"></div><div class="cb"><small>' + esc(p.brand) + ' · ' + t('cat_' + p.cat) + '</small><h3>' + esc(p.name) + '</h3>' +
      '<p class="ds">' + t('d_' + p.cat) + '</p><ul class="sp"><li>' + t('frame') + ': ' + t('fr_' + p.frame) + '</li><li>' + t('wheel') + ': ' + p.wheel + '"</li><li>' + t('speeds') + ': ' + p.speeds + '</li></ul>' +
      '<div class="pr"><b>' + fmt(p.price) + '</b>' + (p.old ? '<s>' + fmt(p.old) + '</s>' : '') + '</div><div class="stk' + (p.stock ? '' : ' no') + '">' + (p.stock ? t('stock_n', { n: p.stock }) : t('out')) + '</div>' +
      '<div class="btns"><button class="btn gh sm" data-act="detail" data-id="' + p.id + '">' + t('details') + '</button><button class="btn gh sm" data-act="add" data-id="' + p.id + '">' + t('add') + '</button><button class="btn sm" data-act="buy" data-id="' + p.id + '">' + t('order') + '</button></div></div></article>';
  }
  const grid = (id, list) => { $(id).innerHTML = list.map(card).join(''); };

  function filtered() {
    const q = st.q.trim().toLowerCase();
    let l = P.filter(p => (st.cat === 'all' || p.cat === st.cat) && (!q || (p.name + ' ' + p.brand + ' ' + p.model).toLowerCase().includes(q)));
    if (st.sort === 'asc') l.sort((a, b) => a.price - b.price);
    else if (st.sort === 'desc') l.sort((a, b) => b.price - a.price);
    else if (st.sort === 'pop') l.sort((a, b) => b.sold - a.sold);
    else if (st.sort === 'new') l = l.filter(p => p.isNew);
    else if (st.sort === 'sale') l = l.filter(p => p.disc).sort((a, b) => b.disc - a.disc);
    return l;
  }
  function renderCatalog() {
    const l = filtered();
    $('#cnt').textContent = t('found', { n: l.length });
    $('#grid').innerHTML = l.length ? l.slice(0, st.shown).map(card).join('') : '<p class="empty">' + t('nothing') + '</p>';
    $('#more').style.display = l.length > st.shown ? '' : 'none';
  }
  function renderStatic() {
    const cs = window.VELO.cats;
    $('#catg').innerHTML = cs.map(c => { const p = P.find(x => x.cat === c); return '<button class="cc" data-act="goto" data-cat="' + c + '"><img loading="lazy" src="' + svg(p) + '" alt="" width="200" height="130">' + t('cat_' + c) + '</button>'; }).join('');
    $('#cat').innerHTML = '<option value="all">' + t('all') + '</option>' + cs.map(c => '<option value="' + c + '">' + t('cat_' + c) + '</option>').join('');
    $('#sort').innerHTML = ['def', 'asc', 'desc', 'pop', 'new', 'sale'].map(s => '<option value="' + s + '">' + t('sort_' + s) + '</option>').join('');
    $('#cat').value = st.cat; $('#sort').value = st.sort;
    const brands = Array.from(new Set(P.map(p => p.brand))).sort();
    $('#brands').innerHTML = brands.map(b => '<button data-act="brand" data-b="' + esc(b) + '">' + esc(b) + '</button>').join('');
    grid('#best', P.slice().sort((a, b) => b.sold - a.sold).slice(0, 8));
    grid('#newg', P.filter(p => p.isNew).slice(0, 8));
    grid('#saleg', P.filter(p => p.disc).sort((a, b) => b.disc - a.disc).slice(0, 8));
  }

  // ---------- Carousel ----------
  const SL = [['road', 150, 'hero1_t', 'hero1_s', 'all'], ['mtb', 25, 'hero2_t', 'hero2_s', 'mtb'], ['ebike', 200, 'hero3_t', 'hero3_s', 'ebike']];
  let ci = 0, ctimer;
  function renderCar() {
    $('#slides').innerHTML = SL.map(s => '<div class="sl"><div><h1>' + t(s[2]) + '</h1><p>' + t(s[3]) + '</p><button class="btn" data-act="goto" data-cat="' + s[4] + '">' + t('shop') + '</button></div><img src="' + window.VELO.img(s[0], s[1]) + '" alt="" width="460" height="300"></div>').join('');
    $('#dots').innerHTML = SL.map((_, i) => '<button data-act="dot" data-i="' + i + '" aria-label="' + (i + 1) + '"></button>').join('');
    go(ci);
  }
  function go(i) { ci = (i + SL.length) % SL.length; $('#slides').style.transform = 'translateX(-' + ci * 100 + '%)'; Array.from($('#dots').children).forEach((d, k) => d.classList.toggle('on', k === ci)); }
  function auto() { clearInterval(ctimer); ctimer = setInterval(() => go(ci + 1), 5500); }
  (function swipe() { let x0 = null; const c = $('#car'); c.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); c.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go(ci + (dx < 0 ? 1 : -1)); auto(); } }); })();

  // ---------- Header state ----------
  function upd() {
    $('#cc').textContent = Cart.count();
    const u = Auth.user(); $('#authb').textContent = u ? t('hello') + ', ' + u.first : t('register');
    document.documentElement.dataset.theme = ld('vs_theme') === 'dark' ? 'dark' : 'light';
    $('#themeb').textContent = document.documentElement.dataset.theme === 'dark' ? '☀️' : '🌙';
  }
  function renderAll() { Lang.apply(); renderStatic(); renderCatalog(); renderCar(); upd(); $('#lang').value = Lang.get(); if (view) refresh(); }

  // ---------- Views ----------
  const head = h => '<h3>' + h + '</h3>';
  function cartView() {
    const it = Cart.items(); if (!it.length) return head(t('cart_title')) + '<p class="empty">' + t('cart_empty') + '</p>';
    return head(t('cart_title')) + it.map(i => '<div class="ci"><img src="' + src(i.p) + '"' + fb(i.p) + ' alt="" width="64" height="42"><div><b>' + esc(i.p.name) + '</b><small>' + fmt(i.p.price) + '</small></div><div class="qty"><button data-act="dec" data-id="' + i.p.id + '" aria-label="-">−</button><span>' + i.qty + '</span><button data-act="inc" data-id="' + i.p.id + '" aria-label="+">+</button></div><button class="x" data-act="del" data-id="' + i.p.id + '" aria-label="Delete">✕</button></div>').join('') +
      '<div class="tot"><span>' + t('total') + '</span><b>' + fmt(Cart.total()) + '</b></div><div class="btns"><button class="btn gh" data-act="clear">' + t('clear') + '</button><button class="btn" data-act="checkout">' + t('checkout') + '</button></div>';
  }
  function checkoutView() {
    const it = Cart.items(), u = Auth.user() || {};
    return head(t('order_title')) + it.map(i => '<div class="ci" style="grid-template-columns:1fr auto auto"><b>' + esc(i.p.name) + '</b><span>' + t('qty') + ': ' + i.qty + '</span><b>' + fmt(i.p.price * i.qty) + '</b></div>').join('') +
      '<div class="tot"><span>' + t('total') + '</span><b>' + fmt(Cart.total()) + '</b></div><form class="fm" id="ofm" novalidate>' +
      '<label>' + t('f_name') + '<input name="name" required maxlength="80" autocomplete="name" value="' + esc(((u.first || '') + ' ' + (u.last || '')).trim()) + '"></label>' +
      '<label>' + t('f_phone') + '<input name="phone" type="tel" required placeholder="+998 90 123 45 67" autocomplete="tel" value="' + esc(u.phone || '') + '"></label>' +
      '<label>' + t('f_addr') + '<input name="addr" required maxlength="200" autocomplete="street-address"></label>' +
      '<label>' + t('f_comment') + '<textarea name="comment" rows="2" maxlength="500"></textarea></label><button class="btn" type="submit">' + t('confirm') + '</button></form>';
  }
  let authTab = 'reg';
  function authView() {
    const u = Auth.user();
    if (u) return head(t('hello') + ', ' + esc(u.first)) + '<p class="empty">' + esc(u.email) + '</p><button class="btn" data-act="logout">' + t('logout') + '</button>';
    const f = (n, l, ty, ac) => '<label>' + t(l) + '<input name="' + n + '" type="' + (ty || 'text') + '" required autocomplete="' + (ac || 'off') + '"></label>';
    return '<div class="tabs"><button class="btn sm' + (authTab === 'reg' ? '' : ' gh') + '" data-act="tab" data-tab="reg">' + t('reg_title') + '</button><button class="btn sm' + (authTab === 'log' ? '' : ' gh') + '" data-act="tab" data-tab="log">' + t('login_title') + '</button></div>' +
      (authTab === 'reg' ? '<form class="fm" id="rfm" novalidate>' + f('first', 'first', 'text', 'given-name') + f('last', 'last', 'text', 'family-name') + f('phone', 'f_phone', 'tel', 'tel') + f('email', 'email', 'email', 'email') + f('pass', 'pass', 'password', 'new-password') + f('pass2', 'pass2', 'password', 'new-password') + '<button class="btn" type="submit">' + t('reg_title') + '</button></form>'
        : '<form class="fm" id="lfm" novalidate>' + f('email', 'email', 'email', 'email') + f('pass', 'pass', 'password', 'current-password') + '<button class="btn" type="submit">' + t('login_title') + '</button></form>');
  }
  const detailView = id => () => {
    const p = BY[id];
    return '<div class="dg"><div><img src="' + src(p) + '"' + fb(p) + ' alt="' + esc(p.name) + '" style="border-radius:12px;width:100%"></div><div><h3>' + esc(p.name) + '</h3><p class="ds">' + t('d_' + p.cat) + '</p><table class="spec">' +
      [['brand', esc(p.brand)], ['model', esc(p.model)], ['type', t('cat_' + p.cat)], ['frame', t('fr_' + p.frame)], ['wheel', p.wheel + '"'], ['speeds', p.speeds]].map(r => '<tr><td>' + t(r[0]) + '</td><td>' + r[1] + '</td></tr>').join('') + '</table>' +
      '<div class="pr"><b>' + fmt(p.price) + '</b>' + (p.old ? '<s>' + fmt(p.old) + '</s> <span class="badge" style="position:static">-' + p.disc + '%</span>' : '') + '</div><div class="stk' + (p.stock ? '' : ' no') + '">' + (p.stock ? t('stock_n', { n: p.stock }) : t('out')) + '</div>' +
      '<div class="btns"><button class="btn gh" data-act="add" data-id="' + p.id + '">' + t('add') + '</button><button class="btn" data-act="buy" data-id="' + p.id + '">' + t('order') + '</button></div></div></div>';
  };

  // ---------- Actions ----------
  function add(id) { const p = BY[id]; if (!p || !p.stock) return toast(t('added_no'), 1) || false; Cart.add(id, 1); upd(); toast(t('added')); return true; }
  const toCatalog = () => { document.body.classList.remove('menu'); $('#catalog').scrollIntoView({ behavior: 'smooth' }); };
  const A = {
    search() { toCatalog(); setTimeout(() => $('#q').focus(), 400); }, cart() { show(cartView); }, theme() { sv('vs_theme', document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); upd(); },
    auth() { authTab = 'reg'; show(authView); }, burger() { document.body.classList.toggle('menu'); }, close, prev() { go(ci - 1); auto(); }, next() { go(ci + 1); auto(); }, dot(d) { go(+d.dataset.i); auto(); },
    more() { st.shown += 24; renderCatalog(); }, add(d) { add(d.dataset.id); }, detail(d) { show(detailView(d.dataset.id), true); },
    buy(d) { if (add(d.dataset.id)) { show(checkoutView); } },
    inc(d) { Cart.set(d.dataset.id, Cart.qty(d.dataset.id) + 1); upd(); refresh(); }, dec(d) { Cart.set(d.dataset.id, Cart.qty(d.dataset.id) - 1); upd(); refresh(); },
    del(d) { Cart.remove(d.dataset.id); upd(); refresh(); }, clear() { Cart.clear(); upd(); refresh(); }, checkout() { if (Cart.count()) show(checkoutView); },
    goto(d) { st.cat = d.dataset.cat; st.q = ''; st.sort = 'def'; st.shown = 24; $('#q').value = ''; $('#cat').value = st.cat; $('#sort').value = 'def'; renderCatalog(); toCatalog(); },
    brand(d) { st.q = d.dataset.b; st.cat = 'all'; st.shown = 24; $('#q').value = st.q; $('#cat').value = 'all'; renderCatalog(); toCatalog(); },
    tab(d) { authTab = d.dataset.tab; refresh(); }, logout() { Auth.logout(); upd(); close(); toast(t('bye')); }
  };
  document.addEventListener('click', e => {
    if (e.target === M) return close();
    const d = e.target.closest('[data-act]'); if (d && A[d.dataset.act]) A[d.dataset.act](d);
    if (e.target.closest('#menu a')) document.body.classList.remove('menu');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('error', e => { const i = e.target; if (i && i.tagName === 'IMG' && i.dataset.fb) { const f = i.dataset.fb; delete i.dataset.fb; i.src = f; } }, true);
  $('#lang').addEventListener('change', e => { Lang.set(e.target.value); renderAll(); });
  $('#q').addEventListener('input', e => { st.q = e.target.value; st.shown = 24; renderCatalog(); });
  $('#cat').addEventListener('change', e => { st.cat = e.target.value; st.shown = 24; renderCatalog(); });
  $('#sort').addEventListener('change', e => { st.sort = e.target.value; st.shown = 24; renderCatalog(); });

  async function sendOrder(f) {
    const d = Object.fromEntries(new FormData(f)), phone = Auth.phone(d.phone), btn = f.querySelector('button[type=submit]');
    if (d.name.trim().length < 2 || d.addr.trim().length < 5) return toast(t('err_fill'), 1);
    if (!phone) return toast(t('err_phone'), 1);
    if (!Cart.count()) return toast(t('cart_empty'), 1);
    btn.disabled = true;
    try {
      const r = await fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: d.name.trim(), phone, address: d.addr.trim(), comment: (d.comment || '').trim(), items: Cart.items().map(i => ({ id: i.p.id, qty: i.qty })) }) });
      if (r.ok) { Cart.clear(); close(); upd(); toast(t('ok_order')); }
      else toast(r.status === 429 ? t('err_rate') : r.status === 400 ? t('err_fill') : t('err_srv'), 1);
    } catch (e) { toast(t('err_net'), 1); } finally { btn.disabled = false; }
  }
  document.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f));
    if (f.id === 'ofm') return sendOrder(f);
    if (f.id === 'rfm') { const r = await Auth.register(d); if (r) return toast(t(r), 1); upd(); close(); toast(t('ok_reg')); }
    if (f.id === 'lfm') { const r = await Auth.login(d.email, d.pass); if (r) return toast(t(r), 1); upd(); close(); toast(t('ok_login')); }
  });

  renderAll(); auto();
})();

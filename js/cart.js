(function () {
  'use strict';
  const K = 'vs_cart', byId = Object.fromEntries(window.VELO.products.map(p => [p.id, p]));
  let data = {};
  try { const r = JSON.parse(localStorage.getItem(K)); if (r && typeof r === 'object') data = r; } catch (e) { data = {}; }
  Object.keys(data).forEach(id => { if (!byId[id] || !(data[id] >= 1)) delete data[id]; });
  const save = () => { try { localStorage.setItem(K, JSON.stringify(data)); } catch (e) { } };
  window.Cart = {
    add(id, q) { if (!byId[id]) return false; data[id] = Math.min(99, (data[id] || 0) + (q || 1)); save(); return true; },
    set(id, q) { if (!data[id]) return; data[id] = Math.max(1, Math.min(99, q)); save(); },
    remove(id) { delete data[id]; save(); },
    clear() { data = {}; save(); },
    items() { return Object.keys(data).map(id => ({ p: byId[id], qty: data[id] })); },
    count() { return Object.values(data).reduce((a, b) => a + b, 0); },
    total() { return this.items().reduce((a, i) => a + i.p.price * i.qty, 0); },
    qty(id) { return data[id] || 0; }
  };
})();
